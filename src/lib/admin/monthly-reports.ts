import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export type MonthlySessionReport = {
  meetingId: number; date: string; meetingTitle: string; topicTitle: string; tutorName: string;
  taughtContent: string; strengths: string; difficulties: string; feedback: string;
  nextPractice: string; tutorNote: string; evaluation: Record<string, number>;
};
export type MonthlyReportStudent = {
  studentId: string; studentName: string; tutorId: string; period: string;
  sessions: MonthlySessionReport[];
  evaluation: {
    rating: string | null; summary: string; strengths: string; nextGoals: string;
    status: string; version: number; publishedVersion: number | null;
  } | null;
};
function monthRange(period: string) {
  const [year, month] = period.split("-").map(Number);
  return {
    start: new Date(Date.UTC(year, month - 1, 1) - 7 * 60 * 60 * 1000).toISOString(),
    end: new Date(Date.UTC(year, month, 1) - 7 * 60 * 60 * 1000).toISOString(),
  };
}
export async function getMonthlyReportWorkspace(period: string): Promise<MonthlyReportStudent[]> {
  const admin = createSupabaseAdminClient();
  const range = monthRange(period);
  const { data: meetings, error: meetingError } = await admin.from("meetings")
    .select("id,meeting_date,title").eq("completion_status", "selesai").is("deleted_at", null)
    .gte("meeting_date", range.start).lt("meeting_date", range.end)
    .order("meeting_date", { ascending: true }).limit(1000);
  if (meetingError || !meetings) throw new Error("Unable to load monthly report meetings.");
  const meetingIds = meetings.map((row) => Number(row.id));
  if (!meetingIds.length) return [];
  const operational = isOperationalLessonEngineEnabled();
  const reportResult = operational
    ? await admin.from("session_reports")
        .select("student_id,tutor_id,meeting_id,topic_id,taught_content,strengths,difficulties,feedback,next_practice,tutor_note,evaluation,submitted_at,activities,achievements,solutions,parent_recommendations")
        .in("meeting_id", meetingIds).eq("status", "submitted")
        .order("submitted_at", { ascending: true }).limit(2000)
    : await admin.from("stage3_test_session_reports")
        .select("student_id,tutor_id,meeting_id,topic_id,taught_content,strengths,difficulties,feedback,next_practice,tutor_note,evaluation,submitted_at")
        .in("meeting_id", meetingIds).eq("status", "submitted")
        .order("submitted_at", { ascending: true }).limit(2000);
  if (reportResult.error || !reportResult.data) throw new Error("Unable to load submitted tutor reports.");
  const reports = reportResult.data as unknown as Array<Record<string, unknown>>;
  if (!reports.length) return [];
  const studentIds = [...new Set(reports.map((row) => String(row.student_id)))];
  const tutorIds = [...new Set(reports.map((row) => String(row.tutor_id)))];
  const topicIds = [...new Set(reports.map((row) => Number(row.topic_id)))];
  const [studentsResult, profilesResult, topicsResult, publishedResult, draftsResult] = await Promise.all([
    admin.from("students").select("id,full_name").in("id", studentIds),
    admin.from("profiles").select("id,full_name").in("id", tutorIds),
    admin.from("topics").select("id,title").in("id", topicIds),
    admin.from("monthly_evaluations").select("student_id,rating,summary,strengths,next_goals,status,version")
      .in("student_id", studentIds).eq("period", period).eq("status", "published"),
    admin.from("monthly_evaluation_drafts").select("student_id,rating,summary,strengths,next_goals,version")
      .in("student_id", studentIds).eq("period", period),
  ]);
  if (studentsResult.error || profilesResult.error || topicsResult.error || publishedResult.error || draftsResult.error
    || !studentsResult.data || !profilesResult.data || !topicsResult.data || !publishedResult.data || !draftsResult.data) {
    throw new Error("Unable to load monthly report references.");
  }
  const meetingById = new Map(meetings.map((row) => [Number(row.id), row]));
  const studentById = new Map(studentsResult.data.map((row) => [row.id, row]));
  const tutorById = new Map(profilesResult.data.map((row) => [row.id, row]));
  const topicById = new Map(topicsResult.data.map((row) => [Number(row.id), row]));
  const publishedByStudent = new Map(publishedResult.data.map((row) => [row.student_id, row]));
  const draftByStudent = new Map(draftsResult.data.map((row) => [row.student_id, row]));
  const grouped = new Map<string, MonthlyReportStudent>();
  for (const report of reports) {
    const studentId = String(report.student_id);
    const meeting = meetingById.get(Number(report.meeting_id));
    if (!meeting) continue;
    const tutorId = String(report.tutor_id);
    const group: MonthlyReportStudent = grouped.get(studentId) ?? {
      studentId, studentName: studentById.get(studentId)?.full_name?.trim() || "Siswa",
      tutorId, period, sessions: [], evaluation: null,
    };
    group.tutorId = tutorId;
    const raw = report.evaluation && typeof report.evaluation === "object" ? report.evaluation as Record<string, unknown> : {};
    const evaluation: Record<string, number> = {};
    for (const key of ["participation", "problem_solving", "understanding", "creativity", "independence"]) {
      const value = Number(raw[key]);
      if (Number.isInteger(value) && value >= 1 && value <= 5) evaluation[key] = value;
    }
    group.sessions.push({
      meetingId: Number(report.meeting_id), date: String(meeting.meeting_date),
      meetingTitle: String(meeting.title ?? "Sesi belajar"),
      topicTitle: String(topicById.get(Number(report.topic_id))?.title ?? "Topik belajar"),
      tutorName: tutorById.get(tutorId)?.full_name?.trim() || "Tutor",
      taughtContent: String(report.taught_content ?? report.activities ?? ""), strengths: String(report.strengths ?? report.achievements ?? ""),
      difficulties: String(report.difficulties ?? ""), feedback: String(report.feedback ?? report.solutions ?? ""),
      nextPractice: String(report.next_practice ?? report.parent_recommendations ?? ""), tutorNote: String(report.tutor_note ?? ""), evaluation,
    });
    grouped.set(studentId, group);
  }
  for (const [studentId, group] of grouped) {
    const published = publishedByStudent.get(studentId);
    const draft = draftByStudent.get(studentId);
    const active = draft ?? published;
    group.evaluation = active ? {
      rating: active.rating, summary: active.summary, strengths: active.strengths,
      nextGoals: active.next_goals, status: draft ? "draft" : "published",
      version: Number(active.version), publishedVersion: published ? Number(published.version) : null,
    } : null;
  }
  return [...grouped.values()].sort((a, b) => a.studentName.localeCompare(b.studentName, "id"));
}
