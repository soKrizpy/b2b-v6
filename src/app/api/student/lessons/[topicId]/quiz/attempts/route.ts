import { NextResponse } from "next/server";
import { requireStudent, AuthorizationError } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { getQuizAttemptSnapshot, getStudentQuizData } from "@/lib/lesson-engine/quiz";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { QUIZ_MAX_ATTEMPTS, QUIZ_OPTION_COUNT, QUIZ_QUESTION_COUNT } from "@/lib/constants/curriculum";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(request: Request, context: { params: Promise<{ topicId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 2048);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireStudent();
    const { topicId: rawTopicId } = await context.params;
    const topicId = Number(rawTopicId);
    if (!Number.isSafeInteger(topicId) || topicId <= 0) return json(400, { error: "Topik tidak valid." });

    const quiz = await getStudentQuizData(user.id, topicId);
    if (!quiz) return json(404, { error: "Quiz belum tersedia untuk akun ini." });
    if (quiz.attemptCount >= QUIZ_MAX_ATTEMPTS) return json(409, { error: "Kesempatan Quiz sudah habis." });

    const body = parsed.value as { answers?: unknown } | null;
    if (!Array.isArray(body?.answers) || body.answers.length !== QUIZ_QUESTION_COUNT ||
        body.answers.some((answer) => !Number.isInteger(answer) || Number(answer) < 0 || Number(answer) >= QUIZ_OPTION_COUNT)) {
      return json(400, { error: "Jawab kelima pertanyaan dengan memilih satu opsi." });
    }

    const admin = createSupabaseAdminClient();
    const rpcName = isOperationalLessonEngineEnabled() ? "lesson_engine_submit_quiz_attempt" : "stage3_test_submit_quiz_attempt";
    const { data, error } = await admin.rpc(rpcName, {
      p_student_id: user.id,
      p_topic_id: topicId,
      p_answers: body.answers,
    });
    if (error) {
      if (/Maximum of two Quiz attempts/i.test(error.message)) return json(409, { error: "Kesempatan Quiz sudah habis." });
      if (/Tutor report|Main project|Topic has not been released|Topic is not published/i.test(error.message)) {
        return json(409, { error: "Syarat Quiz belum terpenuhi. Periksa pengumpulan proyek dan laporan tutor." });
      }
      return json(503, { error: "Jawaban Quiz belum dapat disimpan." });
    }

    const result = data as { attemptId?: string; attemptNumber?: number; score?: number; bestScore?: number };
    if (!result?.attemptId) return json(503, { error: "Hasil Quiz belum dapat diverifikasi." });
    const snapshot = await getQuizAttemptSnapshot(user.id, result.attemptId);
    const refreshedQuiz = await getStudentQuizData(user.id, topicId);
    if (!snapshot) return json(503, { error: "Snapshot hasil Quiz belum dapat dibaca." });

    return json(200, {
      success: true,
      attemptNumber: result.attemptNumber,
      score: result.score,
      bestScore: result.bestScore,
      nextFeedbackToken: refreshedQuiz?.feedbackToken ?? null,
      result: snapshot,
    });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses siswa diperlukan." });
    return json(503, { error: "Layanan Quiz sementara tidak tersedia." });
  }
}
