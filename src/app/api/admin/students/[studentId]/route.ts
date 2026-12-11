import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

async function bodyOf(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return null;
  const parsed = await readJsonBody(request, 4096);
  return parsed.ok && parsed.value && typeof parsed.value === "object" ? parsed.value as Record<string, unknown> : null;
}
async function authorizedStudent(studentId: string) {
  if (!UUID.test(studentId)) return null;
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin.from("profiles").select("id,role").eq("id", studentId).eq("role", "student").maybeSingle();
  if (error || !data) return null;
  return admin;
}

export async function PATCH(request: Request, context: { params: Promise<{ studentId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  const body = await bodyOf(request);
  if (!body) return json(400, { error: "Data siswa tidak valid." });
  try {
    await requireAdmin();
    const { studentId } = await context.params;
    const admin = await authorizedStudent(studentId);
    if (!admin) return json(404, { error: "Siswa tidak ditemukan." });
    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const grade = typeof body.grade === "string" ? body.grade.trim() : "";
    const whatsapp = typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    if (!fullName || fullName.length > 120 || grade.length > 80 || whatsapp.length > 32) return json(400, { error: "Nama, kelas, atau nomor WhatsApp tidak valid." });
    const [{ data: oldProfile, error: profileReadError }, { data: oldStudent, error: studentReadError }] = await Promise.all([
      admin.from("profiles").select("full_name").eq("id", studentId).maybeSingle(),
      admin.from("students").select("full_name,grade,whatsapp").eq("id", studentId).maybeSingle(),
    ]);
    if (profileReadError || studentReadError || !oldProfile || !oldStudent) return json(503, { error: "Data siswa belum dapat diperbarui." });
    const { error: profileUpdateError } = await admin.from("profiles").update({ full_name: fullName }).eq("id", studentId);
    if (profileUpdateError) return json(503, { error: "Nama siswa belum dapat diperbarui." });
    const { error: studentUpdateError } = await admin.from("students").update({ full_name: fullName, grade: grade || null, whatsapp: whatsapp || null }).eq("id", studentId);
    if (studentUpdateError) {
      await admin.from("profiles").update({ full_name: oldProfile.full_name }).eq("id", studentId);
      return json(503, { error: "Detail siswa gagal diperbarui. Perubahan nama dibatalkan." });
    }
    return json(200, { success: true });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Data siswa belum dapat diperbarui." });
  }
}

export async function POST(request: Request, context: { params: Promise<{ studentId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  const body = await bodyOf(request);
  if (!body) return json(400, { error: "Assignment modul tidak valid." });
  try {
    await requireAdmin();
    const { studentId } = await context.params;
    const admin = await authorizedStudent(studentId);
    if (!admin) return json(404, { error: "Siswa tidak ditemukan." });
    if (body.deactivateAll === true) {
      const { error } = await admin.from("student_modules").update({ status: "paused" }).eq("student_id", studentId);
      if (error) return json(503, { error: "Semua modul belum dapat di-pause." });
      return json(200, { success: true, locked: true });
    }
    const moduleId = Number(typeof body.moduleId === "string" || typeof body.moduleId === "number" ? body.moduleId : "");
    const status = body.status === "active" || body.status === "paused" ? body.status : null;
    if (!Number.isSafeInteger(moduleId) || moduleId < 1 || !status) return json(400, { error: "Modul dan status yang dipilih tidak valid." });
    const { data: module, error: moduleError } = await admin.from("modules").select("id").eq("id", moduleId).eq("is_active", true).maybeSingle();
    if (moduleError) return json(503, { error: "Modul belum dapat diperiksa." });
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
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Assignment modul belum dapat disimpan." });
  }
}