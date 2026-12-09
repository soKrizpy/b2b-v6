import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, {
  status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" },
});
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json(415, { error: "Format permintaan tidak didukung." });
  const parsed = await readJsonBody(request, 1024);
  if (!parsed.ok || !parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value)) return json(400, { error: "Invoice tidak valid." });
  const invoiceId = (parsed.value as Record<string, unknown>).invoiceId;
  if (typeof invoiceId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(invoiceId)) return json(400, { error: "Invoice tidak valid." });
  try {
    await requireAdmin();
    const session = await createSupabaseServerClient();
    const { data, error } = await session.rpc("admin_mark_invoice_paid", { p_invoice_id: invoiceId });
    if (error) {
      if (error.code === "42501") return json(403, { error: "Akses Admin diperlukan." });
      if (error.code === "P0002") return json(404, { error: "Invoice tidak ditemukan." });
      if (error.code === "55000") return json(409, { error: "Hanya invoice yang sudah dibagikan yang dapat ditandai lunas." });
      return json(503, { error: "Status invoice belum dapat diperbarui." });
    }
    return json(200, { success: true, result: data });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan invoice sementara tidak tersedia." });
  }
}
