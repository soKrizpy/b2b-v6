import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { getTutorReportTargets } from "@/lib/lesson-engine/tutor";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import TutorEvaluationWorkspace from "./report-workspace";

export const dynamic = "force-dynamic";

export default async function TutorReportsPage({ searchParams }: { searchParams?: Promise<{ meetingId?: string }> }) {
  let user;
  try {
    ({ user } = await requireTeacher());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/tutor/login");
    throw error;
  }

  const params = await searchParams;
  const rawMeetingId = params?.meetingId ?? "";
  const meetingId = /^\d+$/.test(rawMeetingId) ? Number(rawMeetingId) : null;
  const allTargets = await getTutorReportTargets(user.id);
  const admin = createSupabaseAdminClient();
  const { data: meetingContext, error: meetingContextError } = meetingId
    ? await admin.from("meetings").select("title,meeting_date,topic_id").eq("id", meetingId).eq("teacher_id", user.id).is("deleted_at", null).maybeSingle()
    : { data: null, error: null };
  if (meetingContextError) throw new Error("Unable to load tutor meeting details.");
  const targets = meetingId ? allTargets.filter((target) => target.meetingId === meetingId) : allTargets;
  const reportTargets = targets.filter((target) => target.meetingId !== null);
  const missingCount = reportTargets.filter((target) => target.reportStatus !== "submitted" && target.reportStatus !== "draft").length;
  const draftCount = reportTargets.filter((target) => target.reportStatus === "draft").length;
  const notSubmittedTargets = reportTargets.filter((target) => target.reportStatus !== "submitted");
  const notSubmittedCount = notSubmittedTargets.length;
  const notSubmittedMeetingCount = new Set(notSubmittedTargets.map((target) => target.meetingId)).size;
  return (
    <main className="page tutor-reports-page">
      <header className="tutor-reports-header">
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · RUANG TUTOR</p>
          <h1>{meetingId ? meetingContext?.title || "Laporan Sesi" : "Laporan Sesi"}</h1>
          <p>Kelola laporan sesi setiap peserta dan review proyek siswa bimbinganmu.</p>
          {meetingId && reportTargets.length === 0 ? <p className="tutor-report-summary" role="status">Belum ada peserta yang memenuhi syarat laporan untuk sesi ini. Pastikan topik sudah dipublikasikan dan peserta memiliki enrollment modul aktif.</p> : <p className="tutor-report-summary" role="status"><strong>{notSubmittedCount} peserta</strong> dari {notSubmittedMeetingCount} pertemuan belum mengirim laporan · {missingCount} belum dibuat · {draftCount} draft tersimpan</p>}
        </div>
        {meetingId && <Link href="/tutor/reports" prefetch className="mpin-button mpin-button-secondary">Semua laporan</Link>}
      </header>
      {targets.length === 0 ? (
        <section className="tutor-reports-empty">
          <h2>{meetingId ? "Belum ada laporan untuk kelas ini" : "Belum ada proyek atau sesi"}</h2>
          <p>{meetingId ? "Sesi ini belum memiliki peserta yang memenuhi syarat laporan. Periksa topik terbit dan enrollment modul aktif setiap peserta." : "Proyek yang dikumpulkan siswa bimbinganmu dan sesi belajar yang sudah berlangsung akan muncul di sini."}</p>
        </section>
      ) : (
        <TutorEvaluationWorkspace targets={targets} />
      )}
    </main>
  );
}
