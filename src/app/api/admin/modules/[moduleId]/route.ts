import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

const MODULE_REFERENCE_TABLES = [
  "certificates",
  "enrollments",
  "meetings",
  "module_assessments",
  "student_assessment_unlocks",
  "student_modules",
  "topics",
] as const;

export async function DELETE(request: Request, context: { params: Promise<{ moduleId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  try {
    await requireAdmin();
    const moduleId = Number((await context.params).moduleId);
    if (!Number.isSafeInteger(moduleId) || moduleId <= 0) return json(400, { error: "Modul tidak valid." });

    const admin = createSupabaseAdminClient();
    const { data: module, error: readError } = await admin.from("modules")
      .select("id,title,is_active").eq("id", moduleId).maybeSingle();
    if (readError) return json(503, { error: "Modul belum dapat diverifikasi." });
    if (!module) return json(404, { error: "Modul tidak ditemukan." });

    const checks = await Promise.all(MODULE_REFERENCE_TABLES.map(async (table) => {
      const { count, error } = await admin.from(table).select("module_id", { count: "exact", head: true }).eq("module_id", moduleId);
      return { table, count: count ?? 0, error };
    }));
    if (checks.some((check) => check.error)) return json(503, { error: "Relasi modul belum dapat diperiksa. Tidak ada data yang diubah." });

    const usedBy = checks.filter((check) => check.count > 0).map((check) => check.table);
    if (usedBy.length) {
      const { error } = await admin.from("modules").update({ is_active: false }).eq("id", moduleId);
      if (error) return json(503, { error: "Modul memiliki data terkait dan belum dapat diarsipkan." });
      return json(200, {
        success: true,
        action: "archived",
        message: "Modul masih memiliki topik, pendaftaran siswa, jadwal, atau riwayat. Modul dinonaktifkan tanpa menghapus data terkait.",
      });
    }

    const { error } = await admin.from("modules").delete().eq("id", moduleId);
    if (error) return json(409, { error: "Modul belum dapat dihapus. Periksa kembali relasi database." });
    return json(200, { success: true, action: "deleted", message: "Modul kosong berhasil dihapus permanen." });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan pengelolaan modul sementara tidak tersedia." });
  }
}
