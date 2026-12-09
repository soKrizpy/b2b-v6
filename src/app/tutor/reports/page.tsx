import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { getTutorReportTargets } from "@/lib/lesson-engine/tutor";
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
  const targets = meetingId ? allTargets.filter((target) => target.meetingId === meetingId) : allTargets;
  return (
    <main className="page tutor-reports-page">
      <header className="tutor-reports-header">
        <div>
          <p className="mpin-eyebrow">BITS2BYTES · AREA TUTOR</p>
          <h1>{meetingId ? "Laporan Kelas #" + meetingId : "Laporan Sesi"}</h1>
          <p>Proyek dari siswa yang kamu bimbing dan sesi Begin to Scratch akan muncul di sini.</p>
        </div>
        {meetingId && <Link href="/tutor/reports" prefetch className="mpin-button mpin-button-secondary">Semua laporan</Link>}
      </header>
      {targets.length === 0 ? (
        <section className="tutor-reports-empty">
          <h2>{meetingId ? "Belum ada laporan untuk kelas ini" : "Belum ada proyek atau sesi"}</h2>
          <p>{meetingId ? "Pastikan kelas memiliki siswa dan topik Lesson Engine yang sudah dipublikasikan." : "Proyek yang sudah dikumpulkan oleh siswa bimbinganmu dan sesi Begin to Scratch akan muncul di sini."}</p>
        </section>
      ) : (
        <TutorEvaluationWorkspace targets={targets} />
      )}
    </main>
  );
}
