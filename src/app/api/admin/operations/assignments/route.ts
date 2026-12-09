import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

async function readBody(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return null;
  const parsed = await readJsonBody(request, 4096);
  return parsed.ok && parsed.value && typeof parsed.value === "object"
    ? parsed.value as Record<string, unknown>
    : null;
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  const body = await readBody(request);
  if (!body) return json(400, { error: "Data penugasan tidak valid." });

  try {
    await requireAdmin();
    const tutorId = typeof body.tutorId === "string" ? body.tutorId : "";
    const studentId = typeof body.studentId === "string" ? body.studentId : "";
    if (!UUID.test(tutorId) || !UUID.test(studentId)) return json(400, { error: "Tutor dan siswa harus dipilih." });
    const session = await createSupabaseServerClient();
    const { data, error } = await session.from("tutor_student_assignments")
      .insert({ tutor_id: tutorId, student_id: studentId, status: "active" })
      .select("id").maybeSingle();
    if (error) {
      if (error.code === "23505") return json(409, { error: "Siswa sudah memiliki Tutor aktif. Akhiri penugasan lama terlebih dahulu." });
      if (error.code === "23514") return json(400, { error: "Pastikan akun Tutor dan siswa memiliki role yang sesuai." });
      return json(503, { error: "Penugasan belum dapat disimpan." });
    }
    if (!data) return json(409, { error: "Penugasan tidak berhasil dibuat." });
    return json(201, { success: true, id: data.id });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan penugasan sementara tidak tersedia." });
  }
}

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  const body = await readBody(request);
  if (!body) return json(400, { error: "Data penugasan tidak valid." });

  try {
    await requireAdmin();
    const assignmentId = typeof body.assignmentId === "string" ? body.assignmentId : "";
    if (!UUID.test(assignmentId)) return json(400, { error: "Identitas penugasan tidak valid." });
    const session = await createSupabaseServerClient();
    const { data, error } = await session.from("tutor_student_assignments")
      .update({ status: "inactive" })
      .eq("id", assignmentId).eq("status", "active")
      .select("id").maybeSingle();
    if (error) return json(503, { error: "Penugasan belum dapat diakhiri." });
    if (!data) return json(409, { error: "Penugasan sudah tidak aktif atau tidak ditemukan." });
    return json(200, { success: true, id: data.id });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan penugasan sementara tidak tersedia." });
  }
}
