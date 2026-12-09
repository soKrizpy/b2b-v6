import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  decryptStudentMpin,
  loadMpinKeyring,
  type MpinEnvelopeV1,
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

function extractEnvelope(value: unknown): MpinEnvelopeV1 | null {
  const row = Array.isArray(value) ? value[0] : value;
  if (!row || typeof row !== "object") return null;
  const candidate = row as { envelope?: unknown };
  if (!candidate.envelope || typeof candidate.envelope !== "object") return null;
  return candidate.envelope as MpinEnvelopeV1;
}

export async function POST(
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

    const admin = createSupabaseAdminClient();
    // This privileged RPC must atomically authorize the actor again against
    // profiles.role, append a secret-free reveal audit event, and return only
    // the encrypted envelope. It must never return plaintext or key material.
    const { data, error } = await admin.rpc("admin_reveal_student_mpin_v5", {
      p_student_id: studentId,
      p_actor_id: user.id,
    });

    if (error) {
      return json(404, { error: "MPIN siswa tidak tersedia atau akses ditolak." });
    }

    const envelope = extractEnvelope(data);
    if (!envelope) {
      return json(404, { error: "MPIN siswa tidak tersedia atau akses ditolak." });
    }

    const mpin = decryptStudentMpin({
      studentId,
      envelope,
      keyring: loadMpinKeyring(),
    });

    return json(200, { success: true, studentId, mpin });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return json(error.status, { error: error.message });
    }
    return json(503, { error: "MPIN tidak dapat ditampilkan saat ini." });
  }
}
