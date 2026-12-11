import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { BEGIN_TO_SCRATCH_MODULE_ID } from "@/lib/constants/curriculum";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function PATCH(request: Request, context: { params: Promise<{ topicId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 16_384);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });
  try {
    await requireAdmin();
    const topicId = Number((await context.params).topicId);
    if (!Number.isSafeInteger(topicId) || topicId <= 0) return json(400, { error: "Topik tidak valid." });
    const body = parsed.value as Record<string, unknown> | null;
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const description = typeof body?.description === "string" ? body.description.trim() : "";
    const project = body?.project && typeof body.project === "object" && !Array.isArray(body.project)
      ? body.project as Record<string, unknown> : {};
    const projectTitle = typeof project.title === "string" ? project.title.trim() : "";
    const projectDescription = typeof project.description === "string" ? project.description.trim() : "";
    const projectInstructions = typeof project.instructions === "string" ? project.instructions.trim() : "";
    const referenceUrl = typeof project.referenceUrl === "string" ? project.referenceUrl.trim() : "";
    if (!title || title.length > 160 || description.length > 3000 ||
        projectTitle.length > 160 || projectDescription.length > 3000 ||
        projectInstructions.length > 6000 || referenceUrl.length > 2048) {
      return json(400, { error: "Periksa judul dan batas panjang setiap kolom." });
    }
    if (referenceUrl) {
      try { const url = new URL(referenceUrl); if (!["http:", "https:"].includes(url.protocol)) throw new Error(); }
      catch { return json(400, { error: "Tautan referensi harus menggunakan http atau https." }); }
    }
    const admin = createSupabaseAdminClient();
    const { data: current, error: readError } = await admin.from("topics")
      .select("id,lesson_content").eq("id", topicId).eq("module_id", BEGIN_TO_SCRATCH_MODULE_ID).maybeSingle();
    if (readError) return json(503, { error: "Topik belum dapat dibaca." });
    if (!current) return json(404, { error: "Topik tidak ditemukan." });
    const existing = current.lesson_content && typeof current.lesson_content === "object"
      ? current.lesson_content as Record<string, unknown> : {};
    const lessonContent = { ...existing };
    if (projectTitle) {
      lessonContent.project = {
        title: projectTitle, description: projectDescription,
        instructions: projectInstructions, ...(referenceUrl ? { referenceUrl } : {}),
      };
    } else {
      delete lessonContent.project;
    }
    const { error: updateError } = await admin.from("topics").update({
      title, description: description || null, lesson_content: lessonContent,
    }).eq("id", topicId).eq("module_id", BEGIN_TO_SCRATCH_MODULE_ID);
    if (updateError) return json(503, { error: "Perubahan belum dapat disimpan." });
    return json(200, { success: true });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan pengelolaan materi sementara tidak tersedia." });
  }
}


const TOPIC_REFERENCE_TABLES = [
  "challenges",
  "lesson_engine_project_reviews",
  "lesson_engine_project_submissions",
  "lesson_engine_student_topic_stage_progress",
  "lesson_engine_topic_quiz_attempts",
  "lesson_engine_topic_quiz_feedback_progress",
  "lesson_engine_topic_release_events",
  "lesson_engine_topic_submissions",
  "meetings",
  "post_class_quiz_attempts",
  "quizzes",
  "session_reports",
  "stage3_test_session_reports",
  "stage3_test_student_topic_stage_progress",
  "stage3_test_student_topic_submissions",
  "stage3_test_topic_quiz_attempts",
  "stage3_test_topic_quiz_feedback_progress",
  "stage3_test_topic_release_events",
  "stage4_test_project_reviews",
  "stage4_test_project_submissions",
  "student_lesson_progress",
  "student_topic_stage_progress",
  "topic_progress",
  "topic_quiz_attempts",
] as const;

export async function DELETE(request: Request, context: { params: Promise<{ topicId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  try {
    await requireAdmin();
    const topicId = Number((await context.params).topicId);
    if (!Number.isSafeInteger(topicId) || topicId <= 0) return json(400, { error: "Topik tidak valid." });
    const admin = createSupabaseAdminClient();
    const { data: topic, error: readError } = await admin.from("topics")
      .select("id,module_id,title,status").eq("id", topicId).maybeSingle();
    if (readError) return json(503, { error: "Topik belum dapat diverifikasi." });
    if (!topic) return json(404, { error: "Topik tidak ditemukan." });

    const checks = await Promise.all(TOPIC_REFERENCE_TABLES.map(async (table) => {
      const { count, error } = await admin.from(table).select("topic_id", { count: "exact", head: true }).eq("topic_id", topicId);
      return { table, count: count ?? 0, error };
    }));
    if (checks.some((check) => check.error)) return json(503, { error: "Riwayat topik belum dapat diperiksa. Tidak ada data yang diubah." });

    const usedBy = checks.filter((check) => check.count > 0).map((check) => check.table);
    if (usedBy.length) {
      const { error } = await admin.from("topics").update({ status: "archived" }).eq("id", topicId);
      if (error) return json(503, { error: "Topik digunakan dalam riwayat belajar dan belum dapat diarsipkan." });
      return json(200, { success: true, action: "archived", message: "Topik memiliki riwayat atau relasi kelas, sehingga diarsipkan tanpa menghapus data." });
    }

    const { error } = await admin.from("topics").delete().eq("id", topicId);
    if (error) return json(409, { error: "Topik belum dapat dihapus. Periksa relasi data terlebih dahulu." });
    return json(200, { success: true, action: "deleted", message: "Topik kosong berhasil dihapus permanen." });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan pengelolaan topik sementara tidak tersedia." });
  }
}
