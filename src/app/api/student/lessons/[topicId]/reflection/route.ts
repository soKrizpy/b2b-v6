import { NextResponse } from "next/server";
import { requireStudent, AuthorizationError } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { getReleasedTopicIdsForTopic } from "@/lib/lesson-engine/student";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { parseTopicReflectionAnswers } from "@/lib/lesson-engine/reflection";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, {
  status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" },
});

export async function PUT(request: Request, context: { params: Promise<{ topicId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json(415, { error: "Format permintaan tidak didukung." });
  const parsed = await readJsonBody(request, 24000);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireStudent();
    const { topicId: rawTopicId } = await context.params;
    const topicId = Number(rawTopicId);
    if (!Number.isSafeInteger(topicId) || topicId <= 0) return json(400, { error: "Topik tidak valid." });
    if (!(await getReleasedTopicIdsForTopic(user.id, topicId)).includes(topicId)) return json(404, { error: "Materi tidak tersedia untuk akun ini." });
    if (!isOperationalLessonEngineEnabled()) return json(503, { error: "Penyimpanan refleksi belum tersedia pada lingkungan ini." });

    const validation = parseTopicReflectionAnswers(parsed.value);
    if (!validation.ok) return json(400, { error: validation.reason });
    const now = new Date().toISOString();
    const { error } = await createSupabaseAdminClient().from("lesson_engine_student_topic_reflections").upsert({
      student_id: user.id, topic_id: topicId,
      learned_today: validation.value.learnedToday,
      favorite_part: validation.value.favoritePart,
      difficult_part: validation.value.difficultPart,
      updated_at: now,
    }, { onConflict: "student_id,topic_id" });
    if (error) return json(503, { error: "Refleksi belum dapat disimpan. Coba lagi sebentar." });
    return json(200, { success: true, savedAt: now });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses siswa diperlukan." });
    return json(503, { error: "Layanan refleksi sementara tidak tersedia." });
  }
}
