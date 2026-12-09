import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json(415, { error: "Format permintaan tidak didukung." });
  const parsed = await readJsonBody(request, 1024);
  if (!parsed.ok || !parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value)) {
    return json(parsed.ok ? 400 : parsed.reason === "too_large" ? 413 : 400, { error: "Periode invoice tidak valid." });
  }
  const period = (parsed.value as Record<string, unknown>).monthYear;
  if (typeof period !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(period)) {
    return json(400, { error: "Pilih periode dengan format YYYY-MM." });
  }
  try {
    await requireAdmin();
    const session = await createSupabaseServerClient();
    const { data, error } = await session.rpc("admin_generate_monthly_draft_invoices", { p_month_year: period });
    if (error) {
      if (error.code === "42501") return json(403, { error: "Akses Admin diperlukan." });
      if (error.code === "22023") return json(400, { error: "Periode invoice tidak valid." });
      return json(503, { error: "Draft invoice belum dapat dibuat. Tidak ada perubahan parsial yang disimpan." });
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) return json(503, { error: "Respons pembuatan invoice tidak valid." });
    return json(200, { success: true, result: data });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan invoice sementara tidak tersedia." });
  }
}
