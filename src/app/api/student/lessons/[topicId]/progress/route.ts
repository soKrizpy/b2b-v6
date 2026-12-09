import { NextResponse } from "next/server";
import { requireStudent, AuthorizationError } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { getReleasedBeginToScratchTopicIds, LESSON_STAGE_KEYS } from "@/lib/lesson-engine/student";
import { readJsonBody } from "@/lib/security/read-json-body";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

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
    if (!(await getReleasedBeginToScratchTopicIds(user.id)).includes(topicId)) {
      return json(404, { error: "Materi tidak tersedia untuk akun ini." });
    }

    const body = parsed.value as { stageKey?: unknown; status?: unknown; checkAnswers?: unknown } | null;
    const stageKey = typeof body?.stageKey === "string" ? body.stageKey : "";
    const status = typeof body?.status === "string" ? body.status : "";
    if (!LESSON_STAGE_KEYS.includes(stageKey as (typeof LESSON_STAGE_KEYS)[number]) ||
        !["completed", "skipped", "in_progress"].includes(status)) {
      return json(400, { error: "Tahap atau status tidak valid." });
    }
    if (status === "skipped" && stageKey !== "challenge") {
      return json(400, { error: "Hanya Challenge yang boleh dilewati." });
    }
    const checkAnswers = stageKey === "check" && status === "completed" ? body?.checkAnswers : undefined;
    if (stageKey === "check" && status === "completed" &&
        (!Array.isArray(checkAnswers) || checkAnswers.length !== 3 ||
         checkAnswers.some((answer) => typeof answer !== "string" || !answer.trim() || answer.length > 2000))) {
      return json(400, { error: "Jawab ketiga pertanyaan Cek Pemahaman sebelum melanjutkan." });
    }

    const admin = createSupabaseAdminClient();
    const operational = isOperationalLessonEngineEnabled();
    const { data: current, error: currentError } = await admin
      .from(operational ? "lesson_engine_student_topic_stage_progress" : "stage3_test_student_topic_stage_progress")
      .select("stage_key,status,check_answers")
      .eq("student_id", user.id).eq("topic_id", topicId);
    if (currentError) return json(503, { error: "Progres belum dapat diverifikasi." });

    const currentRows = current ?? [];
    const currentStage = currentRows.find((row) => row.stage_key === stageKey);
    if (currentStage?.status === "completed" || currentStage?.status === "skipped") {
      const needsCheckAnswerBackfill = stageKey === "check" && status === "completed" &&
        Array.isArray(checkAnswers) && checkAnswers.length === 3 &&
        (!Array.isArray(currentStage.check_answers) || currentStage.check_answers.length !== 3);
      if (!needsCheckAnswerBackfill) {
        return json(200, { success: true, unchanged: true, status: currentStage.status });
      }
    }

    const index = LESSON_STAGE_KEYS.indexOf(stageKey as (typeof LESSON_STAGE_KEYS)[number]);
    if (index > 0) {
      const previous = LESSON_STAGE_KEYS[index - 1];
      const previousRow = currentRows.find((row) => row.stage_key === previous);
      if (!previousRow || !["completed", "skipped"].includes(previousRow.status)) {
        return json(409, { error: "Selesaikan tahap sebelumnya terlebih dahulu." });
      }
    }

    if (stageKey === "submission" && status === "completed") {
      const { data: submission, error: submissionError } = await admin
        .from(operational ? "lesson_engine_topic_submissions" : "stage3_test_student_topic_submissions")
        .select("id").eq("student_id", user.id).eq("topic_id", topicId).maybeSingle();
      if (submissionError || !submission) {
        return json(409, { error: "Kumpulkan proyek utama sebelum menyelesaikan tahap ini." });
      }
    }

    const now = new Date().toISOString();
    const { error: saveError } = await admin
      .from(operational ? "lesson_engine_student_topic_stage_progress" : "stage3_test_student_topic_stage_progress")
      .upsert({
        student_id: user.id,
        topic_id: topicId,
        stage_key: stageKey,
        status,
        ...(stageKey === "check" && status === "completed" ? { check_answers: checkAnswers } : {}),
        completed_at: status === "completed" || status === "skipped" ? now : null,
        updated_at: now,
      }, { onConflict: "student_id,topic_id,stage_key" });
    if (saveError) return json(503, { error: "Progres belum dapat disimpan." });
    return json(200, { success: true, status });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses siswa diperlukan." });
    return json(503, { error: "Layanan Lesson Engine sementara tidak tersedia." });
  }
}
