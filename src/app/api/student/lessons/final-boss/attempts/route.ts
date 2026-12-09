import { NextResponse } from "next/server";
import { AuthorizationError, requireStudent } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { getStudentFinalBoss, BEGIN_TO_SCRATCH_ASSESSMENT_ID, FINAL_BOSS_QUESTION_COUNT } from "@/lib/lesson-engine/final-boss";
import { FINAL_BOSS_MAX_ATTEMPTS } from "@/lib/constants/curriculum";
import { scoreFinalBossAnswers } from "@/lib/lesson-engine/final-boss-scoring";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 2048);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireStudent();
    const finalBoss = await getStudentFinalBoss(user.id);
    if (!finalBoss.unlocked) return json(403, { error: "Final Boss belum terbuka. Selesaikan seluruh 16 topik terlebih dahulu." });
    if (finalBoss.questions.length !== FINAL_BOSS_QUESTION_COUNT) return json(503, { error: "Materi Final Boss belum siap." });

    const body = parsed.value as { answers?: unknown } | null;
    if (!Array.isArray(body?.answers) || body.answers.length !== FINAL_BOSS_QUESTION_COUNT ||
        body.answers.some((answer) => !Number.isInteger(answer) || Number(answer) < 0 || Number(answer) > 3)) {
      return json(400, { error: "Jawab seluruh 20 pertanyaan sebelum mengirim ujian." });
    }
    if (finalBoss.attempts.length >= FINAL_BOSS_MAX_ATTEMPTS) return json(409, { error: "Kedua kesempatan Final Boss sudah digunakan." });

    const admin = createSupabaseAdminClient();
    const { data: keyRows, error: keyError } = await admin.from("module_assessment_questions")
      .select("id,correct_option")
      .eq("assessment_id", BEGIN_TO_SCRATCH_ASSESSMENT_ID)
      .order("order_index", { ascending: true });
    if (keyError || !keyRows || keyRows.length !== FINAL_BOSS_QUESTION_COUNT) {
      return json(503, { error: "Kunci jawaban Final Boss belum dapat diverifikasi." });
    }

    const answerIndexes = body.answers as number[];
    const { correctCount, score } = scoreFinalBossAnswers(keyRows.map((row) => String(row.correct_option)), answerIndexes);
    const previousBest = finalBoss.attempts.reduce((best, attempt) => Math.max(best, attempt.bestScore), 0);
    const bestScore = Math.max(previousBest, score);
    const attemptNumber = finalBoss.attempts.length + 1;
    const answers = Object.fromEntries(keyRows.map((row, index) => [
      String(row.id),
      ["A", "B", "C", "D"][answerIndexes[index]],
    ]));

    const { data: saved, error: saveError } = await admin.from("module_assessment_attempts")
      .insert({
        student_id: user.id,
        assessment_id: BEGIN_TO_SCRATCH_ASSESSMENT_ID,
        attempt_number: attemptNumber,
        score,
        best_score: bestScore,
        total_questions: FINAL_BOSS_QUESTION_COUNT,
        correct_count: correctCount,
        answers,
      })
      .select("attempt_number,score,best_score,correct_count,submitted_at")
      .single();

    if (saveError) {
      if (saveError.code === "23505") return json(409, { error: "Percobaan ini sudah tersimpan. Muat ulang halaman untuk melihat hasilnya." });
      return json(503, { error: "Hasil Final Boss belum dapat disimpan." });
    }

    return json(200, {
      success: true,
      attemptNumber: Number(saved.attempt_number),
      score: Number(saved.score),
      bestScore: Number(saved.best_score),
      correctCount: Number(saved.correct_count),
      submittedAt: String(saved.submitted_at),
    });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses siswa diperlukan." });
    return json(503, { error: "Layanan Final Boss sementara tidak tersedia." });
  }
}
