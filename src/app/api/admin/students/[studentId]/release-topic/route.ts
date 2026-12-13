import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(request: Request, context: { params: Promise<{ studentId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json(415, { error: "Format permintaan tidak didukung." });
  const parsed = await readJsonBody(request, 1024);
  if (!parsed.ok || !parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value)) {
    return json(parsed.ok ? 400 : parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });
  }
  try {
    const { user } = await requireAdmin();
    const { studentId } = await context.params;
    const body = parsed.value as Record<string, unknown>;
    const topicId = Number(body.topicId);
    if (!UUID.test(studentId) || !Number.isSafeInteger(topicId) || topicId <= 0) return json(400, { error: "Identitas siswa atau topik tidak valid." });

    const admin = createSupabaseAdminClient();
    const [{ data: student, error: studentError }, { data: topic, error: topicError }] = await Promise.all([
      admin.from("profiles").select("id,role").eq("id", studentId).eq("role", "student").maybeSingle(),
      admin.from("topics").select("id,module_id,title").eq("id", topicId).eq("status", "published").not("published_at", "is", null).maybeSingle(),
    ]);
    if (studentError || topicError) return json(503, { error: "Siswa atau topik belum dapat diverifikasi." });
    if (!student) return json(404, { error: "Siswa tidak ditemukan." });
    if (!topic) return json(404, { error: "Topik tidak tersedia atau belum dipublikasikan." });

    const moduleId = Number(topic.module_id);
    const [{ data: module, error: moduleError }, { data: enrollment, error: enrollmentError }] = await Promise.all([
      admin.from("modules").select("id,is_active").eq("id", moduleId).maybeSingle(),
      admin.from("student_modules").select("student_id").eq("student_id", studentId).eq("module_id", moduleId).eq("status", "active").maybeSingle(),
    ]);
    if (moduleError || enrollmentError) return json(503, { error: "Status modul siswa belum dapat diverifikasi." });
    if (!module || module.is_active !== true) return json(409, { error: "Modul sedang tidak aktif." });
    if (!enrollment) return json(409, { error: "Siswa belum memiliki pendaftaran aktif pada modul ini." });

    const table = isOperationalLessonEngineEnabled() ? "lesson_engine_topic_release_events" : "stage3_test_topic_release_events";
    const { error } = await admin.from(table).upsert({
      student_id: studentId,
      topic_id: topicId,
      release_source: "admin_release",
      source_ref: `admin:${studentId}:${topicId}`,
      released_by: user.id,
      released_at: new Date().toISOString(),
    }, { onConflict: "student_id,topic_id,release_source,source_ref", ignoreDuplicates: true });
    if (error) return json(503, { error: "Topik belum dapat dibuka. Coba lagi nanti." });
    return json(200, { success: true, topicId, topicTitle: topic.title, message: "Topik berhasil dibuka untuk siswa." });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan pembukaan topik sementara tidak tersedia." });
  }
}
