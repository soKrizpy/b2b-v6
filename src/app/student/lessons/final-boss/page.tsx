import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { getStudentFinalBoss } from "@/lib/lesson-engine/final-boss";
import FinalBossRunner from "./final-boss-runner";

export const dynamic = "force-dynamic";

export default async function StudentFinalBossPage() {
  let user;
  try {
    ({ user } = await requireStudent());
  } catch (error) {
    if (error instanceof AuthorizationError) redirect("/student/login");
    throw error;
  }

  const finalBoss = await getStudentFinalBoss(user.id);
  if (!finalBoss.unlocked) redirect("/student/lessons");

  return (
    <main className="page student-final-boss">
      <Link className="student-final-boss-back" href="/student/lessons">← Kembali ke Scratch Forest</Link>
      <header className="student-final-boss-header">
        <p className="mpin-eyebrow">SCRATCH FOREST · TANTANGAN TERAKHIR</p>
        <h1><span aria-hidden="true">🏆 </span>{finalBoss.title}</h1>
        <p>Uji pemahamanmu dari seluruh petualangan Scratch Beginner. Jawab 20 pertanyaan dengan teliti. Kamu memiliki maksimal dua kesempatan.</p>
      </header>
      <FinalBossRunner title={finalBoss.title} questions={finalBoss.questions} initialAttempts={finalBoss.attempts} />
    </main>
  );
}
