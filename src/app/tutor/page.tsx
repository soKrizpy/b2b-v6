import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import TutorScheduleCardActions from "./tutor-schedule-card-actions";
import { StudioEmptyIllustration } from "@/components/ui/studio-illustrations";

export const dynamic = "force-dynamic";

function formatJakartaDate(ymd: string): string {
  return new Date(ymd + "T00:00:00+07:00").toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric",
  });
}

function jakartaToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export default async function TutorHomePage() {
  let user;
  let profile;
  try {
    ({ user, profile } = await requireTeacher());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/tutor/login");
    throw error;
  }

  const today = jakartaToday();
  const todayLabel = formatJakartaDate(today);
  const admin = createSupabaseAdminClient();
  const reportTable = isOperationalLessonEngineEnabled() ? "session_reports" : "stage3_test_session_reports";
  const [assignmentCount, meetingResult] = await Promise.all([
    admin.from("tutor_student_assignments").select("student_id", { count: "exact", head: true })
      .eq("tutor_id", user.id).eq("status", "active").is("ended_at", null),
    admin.from("meetings").select("id,title,meeting_date,duration_minutes,completion_status,module_id,topic_id,version,link_url", { count: "exact" })
      .eq("teacher_id", user.id).is("deleted_at", null)
      .gte("meeting_date", today + "T00:00:00+07:00").lte("meeting_date", today + "T23:59:59.999+07:00")
      .not("completion_status", "in", '("cancelled","soft_deleted")')
      .order("meeting_date", { ascending: true }).limit(50),
  ]);
  if (assignmentCount.error || meetingResult.error) throw new Error("Unable to load tutor dashboard.");

  const meetings = meetingResult.data ?? [];
  const meetingIds = meetings.map((meeting) => Number(meeting.id));
  const topicIds = [...new Set(meetings.map((meeting) => Number(meeting.topic_id)).filter(Number.isSafeInteger))];
  const { data: meetingTopics, error: meetingTopicsError } = topicIds.length
    ? await admin.from("topics").select("id,module_id,status,published_at").in("id", topicIds)
    : { data: [], error: null };
  if (meetingTopicsError) throw new Error("Unable to load Tutor class topics.");
  const topicById = new Map((meetingTopics ?? []).map((topic) => [Number(topic.id), topic]));
  const topicModuleIds = [...new Set((meetingTopics ?? []).map((topic) => Number(topic.module_id)).filter(Number.isSafeInteger))];
  const { data: activeModules, error: activeModulesError } = topicModuleIds.length
    ? await admin.from("modules").select("id").in("id", topicModuleIds).eq("is_active", true)
    : { data: [], error: null };
  if (activeModulesError) throw new Error("Unable to verify Tutor class modules.");
  const activeModuleIds = new Set((activeModules ?? []).map((module) => Number(module.id)));
  const [{ data: attendees, error: attendeeError }, { data: reports, error: reportError }, { data: attendanceRows, error: attendanceError }] = await Promise.all([
    meetingIds.length
      ? admin.from("meeting_students").select("meeting_id,student_id").in("meeting_id", meetingIds)
      : Promise.resolve({ data: [], error: null }),
    meetingIds.length
      ? admin.from(reportTable).select("meeting_id,student_id,status").in("meeting_id", meetingIds)
      : Promise.resolve({ data: [], error: null }),
    meetingIds.length
      ? admin.from("meeting_students").select("meeting_id").in("meeting_id", meetingIds).not("attendance_recorded_at", "is", null)
      : Promise.resolve({ data: [], error: null }),
  ]);
  if (attendeeError || reportError || attendanceError) throw new Error("Unable to load tutor class participants.");

  const studentIds = [...new Set((attendees ?? []).map((row) => String(row.student_id)))];
  const { data: students, error: studentError } = studentIds.length
    ? await admin.from("profiles").select("id,full_name").in("id", studentIds)
    : { data: [], error: null };
  if (studentError) throw new Error("Unable to load tutor student names.");

  const studentNames = new Map((students ?? []).map((student) => [student.id, student.full_name?.trim() || "Siswa"]));
  const reportStatusByKey = new Map(
    (reports ?? []).map((row) => [`${row.meeting_id}:${row.student_id}`, String(row.status ?? "missing")]),
  );

  const attendeesByMeeting = new Map<number, Array<{ id: string; name: string; reportStatus: string }>>();
  for (const attendee of attendees ?? []) {
    const meetingId = Number(attendee.meeting_id);
    const studentId = String(attendee.student_id);
    const rows = attendeesByMeeting.get(meetingId) ?? [];
    rows.push({
      id: studentId,
      name: studentNames.get(studentId) ?? "Siswa",
      reportStatus: reportStatusByKey.get(`${meetingId}:${studentId}`) ?? "missing",
    });
    attendeesByMeeting.set(meetingId, rows);
  }
  const attendanceMeetingIds = new Set((attendanceRows ?? []).map((row) => Number(row.meeting_id)));
  const classes = meetings.map((meeting) => {
    const topic = meeting.topic_id == null ? null : topicById.get(Number(meeting.topic_id));
    const topicModuleId = topic ? Number(topic.module_id) : null;
    const moduleConsistent = topicModuleId !== null && (!meeting.module_id || Number(meeting.module_id) === topicModuleId);
    return {
      ...meeting,
      module_id: moduleConsistent ? topicModuleId : null,
      topicReady: Boolean(topic && topic.status === "published" && topic.published_at && moduleConsistent && activeModuleIds.has(topicModuleId!)),
      reportBlockReason: meeting.topic_id == null
        ? "Topik kelas belum dipilih."
        : !topic
          ? "Topik kelas tidak ditemukan."
          : topic.status !== "published" || !topic.published_at
            ? "Topik belum dipublikasikan."
            : !moduleConsistent
              ? "Modul pada jadwal tidak sesuai dengan modul topik."
              : !activeModuleIds.has(topicModuleId!)
                ? "Modul topik belum aktif."
                : null,
      students: attendeesByMeeting.get(Number(meeting.id)) ?? [],
      hasAttendance: attendanceMeetingIds.has(Number(meeting.id)),
    };
  });

  const classModuleIds = [...new Set(classes.map((meeting) => Number(meeting.module_id)).filter(Number.isSafeInteger))];
  const classStudentIds = [...new Set(classes.flatMap((meeting) => meeting.students.map((student) => student.id)))];
  const { data: activeEnrollments, error: activeEnrollmentError } = classModuleIds.length && classStudentIds.length
    ? await admin.from("student_modules").select("student_id,module_id").in("student_id", classStudentIds).in("module_id", classModuleIds).eq("status", "active")
    : { data: [], error: null };
  if (activeEnrollmentError) throw new Error("Unable to verify student module enrollments.");
  const activeEnrollmentKeys = new Set((activeEnrollments ?? []).map((row) => `${row.student_id}:${row.module_id}`));
  const classesWithEligibility = classes.map((meeting) => ({
    ...meeting,
    students: meeting.students.map((student) => ({
      ...student,
      hasActiveEnrollment: Boolean(meeting.module_id && activeEnrollmentKeys.has(`${student.id}:${meeting.module_id}`)),
      reportBlockReason: meeting.reportBlockReason ?? (!meeting.module_id
        ? "Modul kelas belum tersedia."
        : !activeEnrollmentKeys.has(`${student.id}:${meeting.module_id}`)
          ? "Enrollment siswa pada modul ini belum aktif."
          : null),
    })),
  }));

  const studentsToAssess = classesWithEligibility.flatMap((meeting) => {
    const canReport = Boolean(meeting.topicReady && meeting.module_id && meeting.topic_id);
    return meeting.students
      .filter((student) => student.reportStatus !== "submitted")
      .map((student) => ({
        meetingId: Number(meeting.id),
        meetingTitle: String(meeting.title),
        meetingDate: String(meeting.meeting_date),
        studentId: student.id,
        studentName: student.name,
        reportStatus: student.reportStatus,
        canReport: canReport && student.hasActiveEnrollment,
      }));
  });

  return (
    <main className="page tutor-dashboard">
      <header className="tutor-dashboard-header tutor-dashboard-hero">
        <div className="tutor-dashboard-hero-copy">
          <p className="mpin-eyebrow">RUANG KERJA TUTOR · HARI INI</p>
          <h1>Halo, {profile.full_name?.trim() || "Tutor"}!</h1>
          <p>Selamat datang kembali. Berikut agenda mengajar dan hal yang perlu ditindaklanjuti hari ini.</p>
        </div>
        <div className="tutor-dashboard-hero-actions">
          <span className="tutor-dashboard-date">{todayLabel}</span>
          <Link href="/tutor/reports" prefetch className="mpin-button">Buka laporan sesi</Link>
        </div>
      </header>

      <section className="tutor-dashboard-metrics bento-grid-3" aria-label="Ringkasan aktivitas hari ini">
        <Link href="/tutor/reports" prefetch className="tutor-dashboard-metric">
          <span>Siswa bimbingan</span>
          <strong>{(assignmentCount.count ?? 0).toLocaleString("id-ID")}</strong>
          <small>Siswa aktif yang ditugaskan</small>
        </Link>
        <a href="#jadwal-tutor" className="tutor-dashboard-metric">
          <span>Kelas hari ini</span>
          <strong>{(meetingResult.count ?? classes.length).toLocaleString("id-ID")}</strong>
          <small>Sesi pada {todayLabel}</small>
        </a>
        <a href="#perlu-dinilai" className="tutor-dashboard-metric">
          <span>Perlu dinilai</span>
          <strong>{studentsToAssess.length.toLocaleString("id-ID")}</strong>
          <small>Peserta yang laporannya belum terkirim</small>
        </a>
      </section>

      <div className="tutor-dashboard-flow bento-grid-3"><section className="tutor-dashboard-section tutor-dashboard-agenda bento-span-2" id="jadwal-tutor">
        <div className="tutor-dashboard-section-heading">
          <div><p className="mpin-eyebrow">AGENDA · {todayLabel}</p><h2>Jadwal kelas hari ini</h2></div>
          <span>{(meetingResult.count ?? classes.length).toLocaleString("id-ID")} kelas</span>
        </div>
        {classes.length === 0 ? (
          <div className="tutor-dashboard-empty studio-empty-state">
            <StudioEmptyIllustration variant="schedule" />
            <p>Tidak ada jadwal mengajar untuk hari ini.</p>
          </div>
        ) : (
          <div className="tutor-dashboard-class-list">
            {classesWithEligibility.map((meeting) => (
              <article className="tutor-dashboard-class" key={meeting.id}>
                <div className="tutor-dashboard-class-date">
                  <strong>{new Date(meeting.meeting_date).toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" })}</strong>
                  <span>WIB</span>
                </div>
                <div className="tutor-dashboard-class-info">
                  <h3>{meeting.title}</h3>
                  <p>{new Date(meeting.meeting_date).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", weekday: "long", day: "2-digit", month: "long" })} · {meeting.duration_minutes} menit</p>
                  <small>{meeting.students.length ? meeting.students.map((student) => student.name).join(", ") : "Belum ada siswa ditambahkan"}</small>
                </div>
                <div className="tutor-dashboard-class-actions">
                  <span className={"tutor-dashboard-class-status" + (meeting.completion_status === "selesai" ? " is-complete" : "")}>
                    {meeting.completion_status === "selesai" ? "Selesai" : "Terjadwal"}
                  </span>
                  <TutorScheduleCardActions
                    meetingId={Number(meeting.id)}
                    version={Number(meeting.version)}
                    meetingDate={String(meeting.meeting_date)}
                    status={meeting.completion_status}
                    hasAttendance={meeting.hasAttendance}
                    linkUrl={meeting.link_url}
                    topicId={meeting.topic_id == null ? null : Number(meeting.topic_id)}
                  />
                  <div className="tutor-dashboard-class-buttons" aria-label="Status laporan sesi">
                    <strong>Laporan Sesi</strong>
                    {meeting.students.length === 0 ? (
                      <span className="tutor-class-report-note">Belum ada siswa pada pertemuan ini.</span>
                    ) : meeting.students.map((student) => (
                      <div className="tutor-class-report-item" key={student.id}>
                        <span className={"tutor-class-report-status" + (student.reportStatus === "submitted" ? " is-submitted" : student.reportStatus === "draft" ? " is-draft" : " is-missing")}>
                          {student.reportStatus === "submitted" ? "Terkirim" : student.reportStatus === "draft" ? "Draft" : "Belum Dilaporkan"} · {student.name}
                        </span>
                        {student.reportStatus === "submitted" ? (
                          <strong className="tutor-class-report-status is-submitted">Laporan terkirim</strong>
                        ) : student.reportBlockReason ? (
                          <small className="tutor-class-report-note">{student.reportBlockReason}</small>
                        ) : (
                          <Link href={"/tutor/reports/" + meeting.id + "/" + student.id} prefetch className="mpin-button">
                            {student.reportStatus === "draft" ? "Lanjutkan Laporan" : "Isi Laporan"}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        {(meetingResult.count ?? 0) > classes.length && (
          <p className="tutor-dashboard-note">Menampilkan {classes.length} dari {meetingResult.count} kelas hari ini.</p>
        )}
      </section>

      <section className="tutor-dashboard-section tutor-dashboard-pending" id="perlu-dinilai">
        <div className="tutor-dashboard-section-heading">
          <div><p className="mpin-eyebrow">TINDAK LANJUT SESI</p><h2>Siswa yang perlu dinilai</h2></div>
          <span>{studentsToAssess.length.toLocaleString("id-ID")} siswa</span>
        </div>
        {studentsToAssess.length === 0 ? (
          <div className="tutor-dashboard-empty studio-empty-state">
            <StudioEmptyIllustration variant="reports" />
            <p>Semua peserta kelas hari ini sudah memiliki laporan terkirim.</p>
          </div>
        ) : (
          <div className="tutor-dashboard-class-list">
            {studentsToAssess.map((item) => (
              <article className="tutor-dashboard-class" key={`${item.meetingId}-${item.studentId}`}>
                <div className="tutor-dashboard-class-date">
                  <strong>{new Date(item.meetingDate).toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" })}</strong>
                  <span>WIB</span>
                </div>
                <div className="tutor-dashboard-class-info">
                  <h3>{item.studentName}</h3>
                  <p>{item.meetingTitle}</p>
                  <small>Status laporan: {item.reportStatus === "draft" ? "Draft tersimpan" : "Belum Dilaporkan"}</small>
                </div>
                <div className="tutor-dashboard-class-actions">
                  <Link
                    href={item.canReport ? `/tutor/reports/${item.meetingId}/${item.studentId}` : `/tutor/classes/${item.meetingId}`}
                    prefetch
                    className="mpin-button"
                  >
                    {item.canReport ? "Nilai Sekarang" : "Buka Kelas"}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section></div>
    </main>
  );
}
