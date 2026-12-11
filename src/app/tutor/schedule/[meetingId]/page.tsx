import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import TutorScheduleEditForm from "./edit-form";

export const dynamic = "force-dynamic";

export default async function TutorScheduleEditPage({ params }: { params: Promise<{ meetingId: string }> }) {
  let user;
  try { ({ user } = await requireTeacher()); }
  catch (error) { if (error instanceof AuthorizationError) redirect("/tutor/login"); throw error; }

  const { meetingId: rawId } = await params;
  const meetingId = Number(rawId);
  if (!Number.isSafeInteger(meetingId) || meetingId <= 0) notFound();

  const admin = createSupabaseAdminClient();
  const [{ data: meeting, error: meetingError }, { data: topicRows, error: topicsError }] = await Promise.all([
    admin.from("meetings")
      .select("id,title,meeting_date,duration_minutes,completion_status,version,link_url,topic_id")
      .eq("id", meetingId).eq("teacher_id", user.id).is("deleted_at", null).maybeSingle(),
    admin.from("topics").select("id,title,module_id")
      .eq("status", "published").not("published_at", "is", null).order("order_index", { ascending: true }),
  ]);
  if (meetingError || topicsError) throw new Error("Jadwal belum dapat dimuat.");
  if (!meeting || meeting.completion_status !== "scheduled") notFound();

  const moduleIds = [...new Set((topicRows ?? []).map(topic => Number(topic.module_id)))];
  const { data: modules, error: modulesError } = moduleIds.length
    ? await admin.from("modules").select("id,title").in("id", moduleIds).eq("is_active", true)
    : { data: [], error: null };
  if (modulesError) throw new Error("Daftar topik belum dapat dimuat.");

  const moduleNames = new Map((modules ?? []).map(module => [Number(module.id), module.title]));
  const topics = (topicRows ?? []).filter(topic => moduleNames.has(Number(topic.module_id))).map(topic => ({
    id: Number(topic.id),
    title: topic.title?.trim() || "Topik tanpa judul",
    moduleTitle: moduleNames.get(Number(topic.module_id)) || "Modul",
  }));

  const { data: attendance, error: attendanceError } = await admin.from("meeting_students")
    .select("student_id").eq("meeting_id", meetingId).not("attendance_recorded_at", "is", null).limit(1);
  if (attendanceError) throw new Error("Status presensi belum dapat diverifikasi.");
  if (attendance?.length) notFound();

  return <main className="page tutor-dashboard">
    <Link href="/tutor" prefetch className="tutor-class-back">← Kembali ke Dashboard</Link>
    <header className="tutor-dashboard-header">
      <div><p className="mpin-eyebrow">BITS2BYTES · TUTOR WORKSPACE</p><h1>Edit jadwal kelas</h1>
        <p>Perubahan hanya berlaku untuk kelas yang menjadi tanggung jawab Anda.</p></div>
    </header>
    <TutorScheduleEditForm meeting={{
      id: Number(meeting.id), version: Number(meeting.version), title: meeting.title,
      meetingDate: meeting.meeting_date, durationMinutes: Number(meeting.duration_minutes),
      linkUrl: meeting.link_url, topicId: meeting.topic_id == null ? null : Number(meeting.topic_id),
    }} topics={topics} />
  </main>;
}
