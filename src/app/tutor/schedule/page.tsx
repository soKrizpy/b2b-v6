import { redirect } from "next/navigation";
import Link from "next/link";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { canOpenTutorReport } from "@/lib/tutor/report-eligibility";
import TutorScheduleCardActions from "../tutor-schedule-card-actions";

export const dynamic = "force-dynamic";

function jakartaToday() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export default async function TutorSchedulePage() {
  let user;
  try {
    ({ user } = await requireTeacher());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/tutor/login");
    throw error;
  }

  const today = jakartaToday();
  const admin = createSupabaseAdminClient();
  const { data: meetings, error: meetingError } = await admin
    .from("meetings")
    .select("id,title,meeting_date,duration_minutes,completion_status,module_id,topic_id,version,link_url")
    .eq("teacher_id", user.id)
    .is("deleted_at", null)
    .gte("meeting_date", today + "T00:00:00+07:00")
    .not("completion_status", "in", '("cancelled","soft_deleted")')
    .order("meeting_date", { ascending: true })
    .limit(100);

  if (meetingError) throw new Error("Unable to load tutor schedule.");

  const rows = meetings ?? [];
  const meetingIds = rows.map((meeting) => Number(meeting.id));
  const { data: attendees, error: attendeeError } = meetingIds.length
    ? await admin.from("meeting_students").select("meeting_id,student_id,attendance_recorded_at").in("meeting_id", meetingIds)
    : { data: [], error: null };
  if (attendeeError) throw new Error("Unable to load tutor schedule participants.");

  const attendeeStudentIds = [...new Set((attendees ?? []).map((row) => String(row.student_id)))];
  const topicIds = [...new Set(rows.map((meeting) => meeting.topic_id == null ? null : Number(meeting.topic_id)).filter((id): id is number => id !== null))];
  const [{ data: students, error: studentError }, { data: topics, error: topicError }] = await Promise.all([
    attendeeStudentIds.length ? admin.from("profiles").select("id,full_name").in("id", attendeeStudentIds) : Promise.resolve({ data: [], error: null }),
    topicIds.length ? admin.from("topics").select("id,module_id,status,published_at").in("id", topicIds) : Promise.resolve({ data: [], error: null }),
  ]);
  if (studentError) throw new Error("Unable to load tutor student names.");
  if (topicError) throw new Error("Unable to verify Tutor report topics.");
  const reportTopics = (topics ?? []).map((topic) => ({ id: Number(topic.id), moduleId: Number(topic.module_id), published: topic.status === "published" && Boolean(topic.published_at) }));
  const reportModuleIds = [...new Set(reportTopics.map((topic) => topic.moduleId))];
  const [{ data: activeModules, error: activeModuleError }, { data: activeEnrollments, error: enrollmentError }] = await Promise.all([
    reportModuleIds.length ? admin.from("modules").select("id").in("id", reportModuleIds).eq("is_active", true) : Promise.resolve({ data: [], error: null }),
    reportModuleIds.length && attendeeStudentIds.length ? admin.from("student_modules").select("student_id,module_id").in("student_id", attendeeStudentIds).in("module_id", reportModuleIds).eq("status", "active") : Promise.resolve({ data: [], error: null }),
  ]);
  if (activeModuleError || enrollmentError) throw new Error("Unable to verify Tutor report enrollment.");
  const activeModuleIds = new Set((activeModules ?? []).map((module) => Number(module.id)));
  const activeEnrollmentKeys = new Set((activeEnrollments ?? []).map((row) => String(row.student_id) + ":" + String(row.module_id)));
  const studentNames = new Map((students ?? []).map((student) => [student.id, student.full_name?.trim() || "Siswa"]));
  const attendeesByMeeting = new Map<number, Array<{ id: string; name: string }>>();
  const attendanceMeetingIds = new Set<number>();
  for (const attendee of attendees ?? []) {
    const meetingId = Number(attendee.meeting_id);
    const studentId = String(attendee.student_id);
    const list = attendeesByMeeting.get(meetingId) ?? [];
    list.push({ id: studentId, name: studentNames.get(studentId) ?? "Siswa" });
    attendeesByMeeting.set(meetingId, list);
    if (attendee.attendance_recorded_at) attendanceMeetingIds.add(meetingId);
  }

  return (
    <main className="page tutor-dashboard">
      <header className="tutor-dashboard-header">
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · RUANG TUTOR</p>
          <h1>Jadwal Mengajar</h1>
          <p>Semua kelas mendatang yang ditugaskan kepada akun Tutor ini.</p>
        </div>
        <Link href="/tutor" prefetch className="mpin-button">Kembali ke Beranda</Link>
      </header>

      <section className="tutor-dashboard-section" aria-labelledby="tutor-upcoming-schedule">
        <div className="tutor-dashboard-section-heading">
          <div><p className="mpin-eyebrow">Agenda · Mulai {new Date(today + "T00:00:00+07:00").toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" })}</p><h2 id="tutor-upcoming-schedule">Jadwal mendatang</h2></div>
          <span>{rows.length} kelas</span>
        </div>
        {rows.length === 0 ? (
          <div className="tutor-dashboard-empty">Belum ada jadwal mendatang untuk akun Tutor ini.</div>
        ) : (
          <div className="tutor-dashboard-class-list">
            {rows.map((meeting) => {
              const meetingStudents = attendeesByMeeting.get(Number(meeting.id)) ?? [];
              const canReport = meetingStudents.some((student) => canOpenTutorReport({ moduleId: meeting.module_id == null ? null : Number(meeting.module_id), topicId: meeting.topic_id == null ? null : Number(meeting.topic_id) }, student.id, reportTopics, activeModuleIds, activeEnrollmentKeys));
              return (
                <article className="tutor-dashboard-class" key={meeting.id}>
                  <div className="tutor-dashboard-class-date">
                    <strong>{new Date(meeting.meeting_date).toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" })}</strong>
                    <span>WIB</span>
                  </div>
                  <div className="tutor-dashboard-class-info">
                    <h3>{meeting.title}</h3>
                    <p>{new Date(meeting.meeting_date).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", weekday: "long", day: "2-digit", month: "long", year: "numeric" })} · {meeting.duration_minutes} menit</p>
                    <small>{meetingStudents.length ? meetingStudents.map((student) => student.name).join(", ") : "Belum ada siswa ditambahkan"}</small>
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
                      hasAttendance={attendanceMeetingIds.has(Number(meeting.id))}
                      linkUrl={meeting.link_url}
                      topicId={meeting.topic_id == null ? null : Number(meeting.topic_id)}
                    />
                    {canReport && meetingStudents.length > 0 ? (
                      <div className="tutor-dashboard-class-buttons">
                        {meetingStudents.filter((student) => canOpenTutorReport(
                          { moduleId: meeting.module_id == null ? null : Number(meeting.module_id), topicId: meeting.topic_id == null ? null : Number(meeting.topic_id) },
                          student.id,
                          reportTopics,
                          activeModuleIds,
                          activeEnrollmentKeys,
                        )).map((student) => (
                          <Link key={student.id} href={"/tutor/reports/" + meeting.id + "/" + student.id} prefetch className="mpin-button">
                            Buka Laporan · {student.name}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}
        {rows.length === 100 ? <p className="tutor-dashboard-note">Menampilkan maksimal 100 kelas mendatang.</p> : null}
      </section>
    </main>
  );
}
