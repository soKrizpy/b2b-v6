import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { hasIncompleteStudentReports, normalizeStudentSessionReportStatus } from "@/lib/admin/session-report-status";
import {
  getAdminSessionReportWindow,
  type AdminSessionReportRange,
} from "@/lib/admin/session-report-range";
import { getAdminReportBackupBlockReason } from "@/lib/admin/session-report-backup";
import { getStudentEnrolledModules } from "@/lib/student/enrolled-modules";
import { getNextIncompletePublishedTopic } from "@/lib/admin/schedule-next-topic";

export type SchedulePerson = { id: string; name: string };
export type ScheduleTopic = { id: number; title: string; moduleTitle: string; moduleId: number };
export type ScheduleModule = { id: number; title: string };
export type StudentScheduleDefault = { moduleId: string; moduleTitle: string; topicId: string | null; topicTitle: string | null };

export type ScheduleCalendarEvent = {
  id: number; title: string; meetingDate: string; durationMinutes: number;
  teacherId: string | null; tutorName: string; studentIds: string[]; studentNames: string[];
  topicId: number | null; topicTitle: string | null; moduleId: number | null; linkUrl: string | null;
  status: string | null; version: number; hasAttendance: boolean;
  studentReportStatuses: Array<{ studentId: string; studentName: string; status: "missing" | "draft" | "submitted"; backupAvailable: boolean; backupBlockReason: string | null }>;
  reportStatusVisible: boolean;
};

function validMonth(value: string) {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

export async function getAdminScheduleCalendar(month: string) {
  if (!validMonth(month)) throw new Error("Invalid calendar month.");
  const [year, monthNumber] = month.split("-").map(Number);
  const from = new Date(Date.UTC(year, monthNumber - 1, 1) - 7 * 60 * 60 * 1000).toISOString();
  const to = new Date(Date.UTC(year, monthNumber, 1) - 7 * 60 * 60 * 1000).toISOString();
  const admin = createSupabaseAdminClient();

  const [meetingsResult, peopleResult, topicsResult, modulesResult] = await Promise.all([
    admin.from("meetings").select("id,title,meeting_date,duration_minutes,teacher_id,completion_status,version,topic_id,module_id,link_url")
      .is("deleted_at", null).gte("meeting_date", from).lt("meeting_date", to)
      .order("meeting_date", { ascending: true }).limit(500),
    admin.from("profiles").select("id,full_name,role")
      .in("role", ["teacher", "student"]).order("full_name", { ascending: true }),
    admin.from("topics").select("id,title,module_id").eq("status", "published")
      .not("published_at", "is", null).order("order_index", { ascending: true }),
    admin.from("modules").select("id,title").eq("is_active", true).order("id", { ascending: true }),
  ]);
  if (meetingsResult.error || !meetingsResult.data) throw new Error("Unable to load calendar meetings.");
  if (peopleResult.error || !peopleResult.data) throw new Error("Unable to load calendar participants.");
  if (topicsResult.error || !topicsResult.data) throw new Error("Unable to load published topics.");
  if (modulesResult.error || !modulesResult.data) throw new Error("Unable to load active modules.");
  const activeModules = new Map(modulesResult.data.map((module) => [Number(module.id), module.title]));
  const topics: ScheduleTopic[] = topicsResult.data
    .filter((topic) => activeModules.has(Number(topic.module_id)))
    .map((topic) => ({
      id: Number(topic.id), title: topic.title?.trim() || "Topik tanpa judul",
      moduleTitle: activeModules.get(Number(topic.module_id)) || "Modul",
      moduleId: Number(topic.module_id),
    }));

  const tutors = peopleResult.data.filter((person) => person.role === "teacher")
    .map((person) => ({ id: person.id, name: person.full_name?.trim() || "Tutor tanpa nama" }));
  const students = peopleResult.data.filter((person) => person.role === "student")
    .map((person) => ({ id: person.id, name: person.full_name?.trim() || "Siswa tanpa nama" }));

  const studentScheduleDefaults: Record<string, StudentScheduleDefault | null> = {};
  await Promise.all(students.map(async student => {
    const enrolled = await getStudentEnrolledModules(student.id);
    const active = enrolled.filter(module => module.status === "active");
    const selected = active[0];
    const nextTopic = selected ? getNextIncompletePublishedTopic(selected.topics) : null;
    studentScheduleDefaults[student.id] = selected ? {
      moduleId: selected.id, moduleTitle: selected.title,
      topicId: nextTopic ? String(nextTopic.id) : null, topicTitle: nextTopic?.title ?? null,
    } : null;
  }));

  const ids = meetingsResult.data.map((meeting) => meeting.id);
  const operationalReportsReady = isOperationalLessonEngineEnabled();
  const reportTable = operationalReportsReady ? "session_reports" : "stage3_test_session_reports";
  const [links, attendance, reports] = ids.length ? await Promise.all([
    admin.from("meeting_students").select("meeting_id,student_id").in("meeting_id", ids),
    admin.from("meeting_students").select("meeting_id,attendance_recorded_at")
      .in("meeting_id", ids).not("attendance_recorded_at", "is", null),
    admin.from(reportTable).select("meeting_id,student_id,status").in("meeting_id", ids),
  ]) : [{ data: [], error: null }, { data: [], error: null }, { data: [], error: null }];
  if (links.error || attendance.error || reports.error) throw new Error("Unable to load calendar participants and report status.");

  const allStudentIds = [...new Set((links.data ?? []).map((row) => String(row.student_id)))];
  const enrollmentModuleIds = [...new Set(topicsResult.data
    .filter((topic) => activeModules.has(Number(topic.module_id)))
    .map((topic) => Number(topic.module_id)))];
  const { data: enrollments, error: enrollmentError } = allStudentIds.length && enrollmentModuleIds.length
    ? await admin.from("student_modules").select("student_id,module_id")
        .in("student_id", allStudentIds).in("module_id", enrollmentModuleIds).eq("status", "active")
    : { data: [], error: null };
  if (enrollmentError) throw new Error("Unable to verify student module enrollments.");
  const activeEnrollmentKeys = new Set((enrollments ?? []).map((row) => String(row.student_id) + ":" + String(row.module_id)));
  const topicById = new Map(topicsResult.data.map((topic) => [Number(topic.id), topic]));
  const now = new Date();

  const names = new Map(peopleResult.data.map((person) => [
    person.id, person.full_name?.trim() || "Nama belum tersedia",
  ]));
  const topicNames = new Map(topics.map((topic) => [topic.id, topic.title]));
  const studentsByMeeting = new Map<number, string[]>();
  for (const row of links.data ?? []) {
    const list = studentsByMeeting.get(row.meeting_id) ?? [];
    list.push(row.student_id);
    studentsByMeeting.set(row.meeting_id, list);
  }
  const withAttendance = new Set((attendance.data ?? []).map((row) => row.meeting_id));
  const reportStatusByKey = new Map((reports.data ?? []).map((row) => [String(row.meeting_id) + ":" + String(row.student_id), String(row.status ?? "missing")]));

  const events: ScheduleCalendarEvent[] = meetingsResult.data.map((meeting) => {
    const studentIds = studentsByMeeting.get(meeting.id) ?? [];
    const topicId = meeting.topic_id == null ? null : Number(meeting.topic_id);
    const topic = topicId === null ? null : topicById.get(topicId);
    const topicModuleId = topic ? Number(topic.module_id) : null;
    const topicReady = Boolean(topic && activeModules.has(topicModuleId!) &&
      (meeting.module_id == null || Number(meeting.module_id) === topicModuleId));
    return {
      id: meeting.id, title: meeting.title, meetingDate: meeting.meeting_date,
      durationMinutes: meeting.duration_minutes, teacherId: meeting.teacher_id,
      tutorName: meeting.teacher_id ? names.get(meeting.teacher_id) ?? "Tutor tidak ditemukan" : "Belum ditentukan",
      studentIds, studentNames: studentIds.map((id) => names.get(id) ?? "Siswa tidak ditemukan"),
      topicId, topicTitle: topicId ? topicNames.get(topicId) ?? null : null,
      moduleId: meeting.module_id == null ? topicModuleId : Number(meeting.module_id),
      linkUrl: meeting.link_url, status: meeting.completion_status, version: meeting.version,
      hasAttendance: withAttendance.has(meeting.id),
      reportStatusVisible: new Date(meeting.meeting_date).getTime() <= Date.now() && !["cancelled", "soft_deleted"].includes(String(meeting.completion_status ?? "")),
      studentReportStatuses: studentIds.map((studentId) => {
        const rawStatus = reportStatusByKey.get(String(meeting.id) + ":" + studentId);
        const status = normalizeStudentSessionReportStatus(rawStatus);
        const hasActiveEnrollment = Boolean(topicModuleId && activeEnrollmentKeys.has(studentId + ":" + topicModuleId));
        const backupBlockReason = status === "submitted" ? null : !operationalReportsReady
          ? "Penyimpanan laporan operasional belum aktif."
          : getAdminReportBackupBlockReason({
          meetingDate: String(meeting.meeting_date), now, topicReady, hasActiveEnrollment,
        });
        return {
          studentId, studentName: names.get(studentId) ?? "Siswa tidak ditemukan", status,
          backupAvailable: status !== "submitted" && backupBlockReason === null,
          backupBlockReason,
        };
      }),
    };
  });
  const scheduleModules: ScheduleModule[] = [...activeModules.entries()]
    .map(([id, title]) => ({ id, title }))
    .sort((a, b) => a.title.localeCompare(b.title, "id"));
  return { events, tutors, students, modules: scheduleModules, topics, studentScheduleDefaults };
}

export async function getAdminIncompleteSessionReportCount(
  now = new Date(),
  range: AdminSessionReportRange = "7d",
): Promise<number> {
  const admin = createSupabaseAdminClient();
  const reportTable = isOperationalLessonEngineEnabled() ? "session_reports" : "stage3_test_session_reports";
  const window = getAdminSessionReportWindow(range, now);
  const meetings: Array<{ id: number }> = [];
  const pageSize = 500;

  for (let offset = 0; ; offset += pageSize) {
    let query = admin.from("meetings").select("id")
      .is("deleted_at", null)
      .lte("meeting_date", window.to)
      .or("completion_status.is.null,completion_status.not.in.(cancelled,soft_deleted)");
    if (window.from) query = query.gte("meeting_date", window.from);
    const result = await query.order("meeting_date", { ascending: true })
      .range(offset, offset + pageSize - 1);
    if (result.error || !result.data) throw new Error("Unable to load past sessions for report summary.");
    meetings.push(...result.data);
    if (result.data.length < pageSize) break;
  }

  const meetingIds = meetings.map((meeting) => meeting.id);
  if (!meetingIds.length) return 0;
  const [links, reports] = await Promise.all([
    admin.from("meeting_students").select("meeting_id,student_id").in("meeting_id", meetingIds),
    admin.from(reportTable).select("meeting_id,student_id,status").in("meeting_id", meetingIds),
  ]);
  if (links.error || reports.error) throw new Error("Unable to load past session report statuses.");

  const studentsByMeeting = new Map<number, string[]>();
  for (const row of links.data ?? []) {
    const studentIds = studentsByMeeting.get(row.meeting_id) ?? [];
    studentIds.push(row.student_id);
    studentsByMeeting.set(row.meeting_id, studentIds);
  }
  const statusesByMeeting = new Map<number, Map<string, string>>();
  for (const row of reports.data ?? []) {
    const statuses = statusesByMeeting.get(row.meeting_id) ?? new Map<string, string>();
    statuses.set(row.student_id, String(row.status ?? "missing"));
    statusesByMeeting.set(row.meeting_id, statuses);
  }

  return meetings.reduce((count, meeting) => {
    const studentIds = studentsByMeeting.get(meeting.id) ?? [];
    return count + (hasIncompleteStudentReports(studentIds, statusesByMeeting.get(meeting.id) ?? new Map()) ? 1 : 0);
  }, 0);
}
