import { NextResponse } from "next/server";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });
export async function POST(request: Request, context: { params: Promise<{ studentId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json(415, { error: "Format permintaan tidak didukung." });
  const parsed = await readJsonBody(request, 1024);
  if (!parsed.ok || !parsed.value || typeof parsed.value !== "object") return json(400, { error: "Permintaan tidak valid." });
  try {
    const { user } = await requireTeacher();
    const { studentId } = await context.params;
    const body = parsed.value as Record<string, unknown>;
    const moduleId = Number(typeof body.moduleId === "string" ? body.moduleId : "");
    const status = body.status === "active" || body.status === "paused" ? body.status : null;
    if (!UUID.test(studentId) || !Number.isSafeInteger(moduleId) || moduleId < 1 || !status) return json(400, { error: "Siswa, modul, atau status tidak valid." });
    const admin = createSupabaseAdminClient();
    const [{ data: student, error: studentError }, { data: tutorAssignment, error: tutorError }, { data: module, error: moduleError }] = await Promise.all([
      admin.from("profiles").select("id,role").eq("id", studentId).eq("role", "student").maybeSingle(),
      admin.from("tutor_student_assignments").select("student_id").eq("student_id", studentId).eq("tutor_id", user.id).eq("status", "active").is("ended_at", null).maybeSingle(),
      admin.from("modules").select("id").eq("id", moduleId).eq("is_active", true).maybeSingle(),
    ]);
    if (studentError || tutorError || moduleError) return json(503, { error: "Akses modul belum dapat diverifikasi." });
    if (!student || !tutorAssignment) return json(403, { error: "Siswa bukan siswa bimbingan aktif Anda." });
    if (!module) return json(404, { error: "Modul tidak ditemukan atau belum dipublikasikan." });
    if (status === "active") {
      const { error } = await admin.from("student_modules").upsert({ student_id: studentId, module_id: moduleId, status: "active" }, { onConflict: "student_id,module_id" });
      if (error) return json(503, { error: "Modul belum dapat diaktifkan." });
    } else {
      const { data: assignment, error } = await admin.from("student_modules").update({ status: "paused" }).eq("student_id", studentId).eq("module_id", moduleId).select("id").maybeSingle();
      if (error) return json(503, { error: "Modul belum dapat di-pause." });
      if (!assignment) return json(404, { error: "Modul ini belum terdaftar pada siswa." });
    }
    return json(200, { success: true, moduleId, status });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Tutor diperlukan." });
    return json(503, { error: "Status modul belum dapat disimpan." });
  }
}