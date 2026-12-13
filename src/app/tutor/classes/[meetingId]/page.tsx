import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import ReleaseTopicButton from "./release-topic-button";
import StudentModuleControls from "./student-module-controls";

export const dynamic = "force-dynamic";

export default async function TutorClassPage({ params }: { params: Promise<{ meetingId: string }> }) {
  let user;
  try { ({ user } = await requireTeacher()); }
  catch (error) { if (error instanceof AuthorizationError) redirect("/tutor/login"); throw error; }

  const { meetingId: rawId } = await params;
  const meetingId = Number(rawId);
  if (!Number.isSafeInteger(meetingId) || meetingId <= 0) notFound();

  const admin = createSupabaseAdminClient();
  const { data: meeting, error: meetingError } = await admin.from("meetings")
    .select("id,title,meeting_date,duration_minutes,completion_status,module_id,topic_id")
    .eq("id", meetingId).eq("teacher_id", user.id).is("deleted_at", null).maybeSingle();
  if (meetingError) throw new Error("Unable to load tutor class.");
  if (!meeting || ["cancelled", "soft_deleted"].includes(String(meeting.completion_status))) notFound();

  const { data: attendees, error: attendeeError } = await admin.from("meeting_students").select("student_id").eq("meeting_id", meetingId);
  if (attendeeError) throw new Error("Unable to load class participants.");
  const studentIds = [...new Set((attendees ?? []).map((row) => String(row.student_id)))];
  const { data: selectedTopic, error: selectedTopicError } = meeting.topic_id
    ? await admin.from("topics").select("id,title,module_id").eq("id", meeting.topic_id)
      .eq("status", "published").not("published_at", "is", null).maybeSingle()
    : { data: null, error: null };
  const topicModuleId = selectedTopic ? Number(selectedTopic.module_id) : 0;
  const moduleConsistent = Boolean(selectedTopic && (!meeting.module_id || Number(meeting.module_id) === topicModuleId));
  const { data: activeModule, error: activeModuleError } = moduleConsistent
    ? await admin.from("modules").select("id").eq("id", topicModuleId).eq("is_active", true).maybeSingle()
    : { data: null, error: null };
  const canReport = Boolean(selectedTopic && moduleConsistent && activeModule && meeting.topic_id);
  if (selectedTopicError || activeModuleError) throw new Error("Unable to load class topic.");
  const releaseTable = isOperationalLessonEngineEnabled()
    ? "lesson_engine_topic_release_events"
    : "stage3_test_topic_release_events";
  const [
    { data: students, error: studentError },
    { data: publishedModules, error: modulesError },
    { data: moduleAssignments, error: assignmentsError },
    { data: releaseEvents, error: releaseError },
  ] = await Promise.all([
    studentIds.length ? admin.from("profiles").select("id,full_name").in("id", studentIds) : Promise.resolve({ data: [], error: null }),
    admin.from("modules").select("id,title").eq("is_active", true).order("title", { ascending: true }),
    studentIds.length ? admin.from("student_modules").select("student_id,module_id,status").in("student_id", studentIds) : Promise.resolve({ data: [], error: null }),
    canReport && studentIds.length && meeting.topic_id
      ? admin.from(releaseTable).select("student_id").eq("topic_id", Number(meeting.topic_id)).eq("release_source", "meeting").in("source_ref", [`meeting:${meetingId}`, `tutor:${meetingId}`]).in("student_id", studentIds)
      : Promise.resolve({ data: [], error: null }),
  ]);
  if (studentError || modulesError || assignmentsError || releaseError) throw new Error("Unable to load class student module assignments.");

  const names = new Map((students ?? []).map((student) => [student.id, student.full_name?.trim() || "Siswa"]));
  const releasedStudentIds = new Set((releaseEvents ?? []).map((row) => String(row.student_id)));
  const statusByStudent = new Map<string, Map<string, "active" | "paused">>();
  for (const assignment of moduleAssignments ?? []) {
    const statuses = statusByStudent.get(String(assignment.student_id)) ?? new Map<string, "active" | "paused">();
    statuses.set(String(assignment.module_id), assignment.status === "active" ? "active" : "paused");
    statusByStudent.set(String(assignment.student_id), statuses);
  }
  const eligibleStudentIds = studentIds.filter((studentId) => canReport && statusByStudent.get(studentId)?.get(String(topicModuleId)) === "active");
  const allEligibleReleased = eligibleStudentIds.length > 0 && eligibleStudentIds.every((studentId) => releasedStudentIds.has(studentId));

  return <main className="page tutor-class-page">
    <Link href="/tutor" prefetch className="tutor-class-back">← Kembali ke Dashboard</Link>
    <header className="tutor-class-header">
      <p className="mpin-eyebrow">BITS2BYTES · RUANG KELAS</p>
      <h1>{meeting.title}</h1>
      <p>{new Date(meeting.meeting_date).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "full", timeStyle: "short" })} WIB · {meeting.duration_minutes} menit</p>
      <span className="tutor-class-status">{meeting.completion_status === "selesai" ? "Selesai" : "Terjadwal"}</span>
    </header>
    <section className="tutor-class-roster" id="topik">
      <div className="tutor-dashboard-section-heading">
        <div><p className="mpin-eyebrow">TOPIK & PESERTA KELAS</p><h2>{selectedTopic?.title ?? "Daftar siswa"}</h2></div><span>{studentIds.length} siswa</span>
      </div>
      {selectedTopic ? <p className="tutor-dashboard-note">Klik Buka Topik untuk membuka materi di tab baru sekaligus merilisnya kepada seluruh siswa dengan enrollment modul aktif.</p> : <p className="tutor-dashboard-note">Belum ada topik yang dipilih untuk kelas ini.</p>}
      {selectedTopic ? <div className="tutor-class-topic-actions"><Link href={"/tutor/lessons/" + selectedTopic.id + "/preview"} className="mpin-button">Preview Topik</Link>{canReport ? <ReleaseTopicButton meetingId={meetingId} initialReleased={allEligibleReleased} /> : null}</div> : null}
      {studentIds.length === 0 ? <div className="tutor-dashboard-empty">Belum ada siswa yang ditambahkan ke kelas ini.</div> : <div className="tutor-class-student-list">
        {studentIds.map((studentId) => {
          const hasActiveEnrollment = Boolean(canReport && statusByStudent.get(studentId)?.get(String(topicModuleId)) === "active");
          return <article className="tutor-class-student" key={studentId}>
            <strong>{names.get(studentId) ?? "Siswa"}</strong>
            <StudentModuleControls meetingId={meetingId} studentId={studentId} modules={(publishedModules ?? []).map((module) => ({
              id: String(module.id), title: String(module.title), status: statusByStudent.get(studentId)?.get(String(module.id)) ?? null,
            }))} />
            {hasActiveEnrollment ? <Link href={"/tutor/reports/" + meetingId + "/" + studentId} prefetch className="mpin-button">Buat / Submit Laporan</Link>
              : <span className="tutor-class-report-note">{canReport ? "Siswa belum memiliki enrollment modul aktif." : "Admin perlu mengaitkan jadwal ini dengan modul dan topik terbit terlebih dahulu."}</span>}
          </article>;
        })}
      </div>}
    </section>
    {!canReport && <p className="tutor-dashboard-note">Ruang kelas ini menampilkan peserta dan jadwal. Laporan tersedia setelah Admin mengaitkan jadwal dengan modul dan topik terbit.</p>}
  </main>;
}