import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  encryptStudentMpin,
  loadMpinKeyring,
} from "@/lib/security/mpin-envelope";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Pragma: "no-cache",
    },
  });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ studentId: string }> },
) {
  if (!isSameOriginRequest(request)) {
    return json(403, { error: "Permintaan lintas situs ditolak." });
  }

  try {
    const { user } = await requireAdmin();
    if (process.env.MPIN_V5_ADMIN_ENABLED !== "true") {
      return json(503, { error: "Pengelolaan MPIN v5 belum diaktifkan." });
    }
    const { studentId } = await context.params;

    if (!UUID_PATTERN.test(studentId)) {
      return json(400, { error: "ID siswa tidak valid." });
    }

    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (!Number.isFinite(contentLength) || contentLength > 1024) {
      return json(413, { error: "Ukuran permintaan terlalu besar." });
    }

    const parsedBody = await readJsonBody(request, 1024);
    if (!parsedBody.ok) {
      return parsedBody.reason === "too_large"
        ? json(413, { error: "Ukuran permintaan terlalu besar." })
        : json(400, { error: "Permintaan perubahan MPIN tidak valid." });
    }
    const body = parsedBody.value;

    const mpin = (body as { mpin?: unknown } | null)?.mpin;
    if (typeof mpin !== "string" || !/^\d{6}$/.test(mpin)) {
      return json(400, { error: "MPIN harus tepat enam digit angka." });
    }

    const envelope = encryptStudentMpin({
      studentId,
      mpin,
      keyring: loadMpinKeyring(),
    });

    const admin = createSupabaseAdminClient();
    // The database function must re-check the actor's trusted role and
    // atomically upsert the envelope plus a secret-free update audit event.
    const { data, error } = await admin.rpc("admin_update_student_mpin_v5", {
      p_student_id: studentId,
      p_actor_id: user.id,
      p_envelope: envelope,
    });

    if (error) {
      return json(503, { error: "MPIN belum dapat disimpan. Silakan coba lagi." });
    }
    if (data !== true) {
      return json(404, { error: "Siswa tidak ditemukan atau MPIN tidak dapat disimpan." });
    }

    return json(200, { success: true, studentId });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return json(error.status, { error: error.message });
    }
    return json(503, { error: "MPIN belum dapat disimpan. Silakan coba lagi." });
  }
}
