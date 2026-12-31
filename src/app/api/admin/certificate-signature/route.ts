import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import {
  CERTIFICATE_SIGNATURE_BUCKET,
  CERTIFICATE_SIGNATURE_PATHS,
  getAdminCertificateSignatureUrl,
} from "@/lib/admin/certificate-signature";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const MAX_BYTES = 1024 * 1024;
const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" },
  });

function validImage(bytes: Uint8Array, mime: string): boolean {
  if (mime === "image/png") {
    return bytes.length >= 8 &&
      bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e &&
      bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a &&
      bytes[6] === 0x1a && bytes[7] === 0x0a;
  }
  if (mime === "image/webp") {
    return bytes.length >= 12 &&
      String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  }
  return false;
}

export async function GET() {
  try {
    await requireAdmin();
    return json(200, { signatureUrl: await getAdminCertificateSignatureUrl() });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Pratinjau tanda tangan belum tersedia." });
  }
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  try {
    await requireAdmin();
    const form = await request.formData();
    const candidate = form.get("signature");
    if (!(candidate instanceof File)) return json(400, { error: "Pilih file PNG atau WebP." });
    if (candidate.size < 1 || candidate.size > MAX_BYTES) {
      return json(413, { error: "Ukuran file harus lebih dari 0 dan maksimal 1 MB." });
    }
    if (candidate.type !== "image/png" && candidate.type !== "image/webp") {
      return json(415, { error: "Hanya file PNG atau WebP yang diperbolehkan." });
    }
    const bytes = new Uint8Array(await candidate.arrayBuffer());
    if (!validImage(bytes, candidate.type)) {
      return json(415, { error: "Isi file tidak cocok dengan format PNG/WebP." });
    }

    const admin = createSupabaseAdminClient();
    const path = candidate.type === "image/png" ? CERTIFICATE_SIGNATURE_PATHS[0] : CERTIFICATE_SIGNATURE_PATHS[1];
    const { error } = await admin.storage.from(CERTIFICATE_SIGNATURE_BUCKET).upload(path, bytes, {
      contentType: candidate.type,
      cacheControl: "3600",
      upsert: true,
    });
    if (error) return json(503, { error: "Tanda tangan gagal disimpan. Pastikan migrasi bucket sudah dijalankan." });

    const obsolete = CERTIFICATE_SIGNATURE_PATHS.filter((item) => item !== path);
    await admin.storage.from(CERTIFICATE_SIGNATURE_BUCKET).remove([...obsolete]);
    return json(200, { success: true, signatureUrl: await getAdminCertificateSignatureUrl() });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Tanda tangan belum dapat disimpan." });
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  try {
    await requireAdmin();
    const admin = createSupabaseAdminClient();
    const { error } = await admin.storage.from(CERTIFICATE_SIGNATURE_BUCKET).remove([...CERTIFICATE_SIGNATURE_PATHS]);
    if (error) return json(503, { error: "Tanda tangan belum dapat dihapus." });
    return json(200, { success: true, signatureUrl: null });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Tanda tangan belum dapat dihapus." });
  }
}
