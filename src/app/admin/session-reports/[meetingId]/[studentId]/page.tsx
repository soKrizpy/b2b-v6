import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { getTutorReportDetail } from "@/lib/lesson-engine/tutor";
import AdminBackupReportForm from "./backup-form";

export const dynamic = "force-dynamic";

export default async function AdminBackupReportPage({ params }: { params: Promise<{ meetingId: string; studentId: string }> }) {
  try { await requireAdmin(); }
  catch (error) {
    if (error instanceof AuthorizationError) redirect("/admin/login");
    throw error;
  }
  if (!isOperationalLessonEngineEnabled()) notFound();
  const { meetingId: rawMeetingId, studentId } = await params;
  const meetingId = Number(rawMeetingId);
  if (!Number.isSafeInteger(meetingId) || meetingId <= 0) notFound();

  const admin = createSupabaseAdminClient();
  const { data: meeting, error } = await admin.from("meetings")
    .select("id,teacher_id,meeting_date,completion_status")
    .eq("id", meetingId).is("deleted_at", null).maybeSingle();
  if (error || !meeting?.teacher_id) notFound();
  const [{ data: tutor }, detail] = await Promise.all([
    admin.from("profiles").select("full_name").eq("id", meeting.teacher_id).maybeSingle(),
    getTutorReportDetail(String(meeting.teacher_id), meetingId, studentId),
  ]);
  if (!detail) notFound();
  if ((detail.report as { status?: string } | null)?.status === "submitted") {
    return <main className="page admin-operations"><section className="admin-schedule-form-card">
      <h1>Laporan terkirim</h1><p>Laporan untuk {detail.student.name} sudah terkirim. Tidak ada tindakan Backup yang dapat dilakukan.</p>
    </section></main>;
  }
  const startedAt = Date.parse(String(meeting.meeting_date));
  if (!Number.isFinite(startedAt) || Date.now() < startedAt + 10 * 60 * 1000) {
    return <main className="page admin-operations"><section className="admin-schedule-form-card">
      <h1>Backup belum tersedia</h1><p>Isi Laporan (Backup) baru tersedia setelah kelas berjalan minimal 10 menit.</p>
    </section></main>;
  }
  return <main className="page admin-operations">
    <AdminBackupReportForm
      meetingId={meetingId}
      studentId={studentId}
      studentName={detail.student.name}
      meetingTitle={detail.meeting.title}
      topicTitle={detail.topic.title}
      originalTutorName={String(tutor?.full_name ?? "Tutor sesi")}
      initialEvaluation={(detail.report as { evaluation?: Record<string, unknown> } | null)?.evaluation}
      initialTutorNote={(detail.report as { tutor_note?: string } | null)?.tutor_note}
    />
  </main>;
}
