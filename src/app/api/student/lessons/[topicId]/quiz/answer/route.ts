import { NextResponse } from "next/server";
import { requireStudent, AuthorizationError } from "@/lib/auth/require-admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { getStudentQuizAnswerFeedback } from "@/lib/lesson-engine/quiz";
import { QUIZ_OPTION_COUNT, QUIZ_QUESTION_COUNT } from "@/lib/constants/curriculum";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(request: Request, context: { params: Promise<{ topicId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 1024);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireStudent();
    const { topicId: rawTopicId } = await context.params;
    const topicId = Number(rawTopicId);
    const body = parsed.value as { questionIndex?: unknown; answerIndex?: unknown; feedbackToken?: unknown } | null;
    if (!Number.isSafeInteger(topicId) || topicId <= 0 ||
        !Number.isSafeInteger(body?.questionIndex) || Number(body?.questionIndex) < 0 || Number(body?.questionIndex) >= QUIZ_QUESTION_COUNT ||
        !Number.isSafeInteger(body?.answerIndex) || Number(body?.answerIndex) < 0 || Number(body?.answerIndex) >= QUIZ_OPTION_COUNT ||
        typeof body?.feedbackToken !== "string" || body.feedbackToken.length > 2048) {
      return json(400, { error: "Pilih satu jawaban untuk pertanyaan ini." });
    }

    const feedback = await getStudentQuizAnswerFeedback(
      user.id, topicId, Number(body?.questionIndex), Number(body?.answerIndex), body.feedbackToken,
    );
    if (!feedback) return json(409, { error: "Quiz belum tersedia atau kesempatan sudah habis." });
    return json(200, { success: true, feedback });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses siswa diperlukan." });
    return json(503, { error: "Layanan Quiz sementara tidak tersedia." });
  }
}
