import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  loadMpinKeyring,
  rewrapStudentMpinDek,
  type MpinEnvelopeV1,
} from "@/lib/security/mpin-envelope";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PAGE_SIZE = 100;
const MAX_RECORDS = 10_000;

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Pragma: "no-cache",
    },
  });
}

/**
 * Rewraps existing per-student DEKs under the active KEK. MPIN ciphertext
 * and plaintext are never read or changed. The operation is resumable:
 * rows already using the active key are skipped on subsequent runs.
 */
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return json(403, { error: "Permintaan lintas situs ditolak." });
  }

  try {
    const { user } = await requireAdmin();
    if (process.env.MPIN_V5_ADMIN_ENABLED !== "true") {
      return json(503, { error: "Pengelolaan MPIN v5 belum diaktifkan." });
    }

    const keyring = loadMpinKeyring();
    const admin = createSupabaseAdminClient();
    let cursor: string | null = null;
    let scanned = 0;
    let rewrapped = 0;
    let alreadyCurrent = 0;

    for (let page = 0; page < MAX_RECORDS / PAGE_SIZE; page += 1) {
      const listResponse: { data: unknown; error: unknown } = await admin.rpc("admin_list_student_mpin_envelopes_v5", {
        p_after: cursor,
        p_limit: PAGE_SIZE,
      });
      if (listResponse.error || !Array.isArray(listResponse.data)) {
        return json(503, {
          error: "Rotasi kunci MPIN gagal mengambil daftar kredensial.",
          scanned,
          rewrapped,
          alreadyCurrent,
          partial: scanned > 0,
        });
      }
      const rows: unknown[] = listResponse.data;
      if (rows.length === 0) break;

      for (const rawRow of rows) {
        const row = rawRow as { student_id?: unknown; envelope?: unknown };
        if (
          typeof row.student_id !== "string" ||
          !row.envelope ||
          typeof row.envelope !== "object"
        ) {
          return json(503, {
            error: "Rotasi kunci MPIN menemukan data kredensial yang tidak valid.",
            scanned,
            rewrapped,
            alreadyCurrent,
            partial: scanned > 0,
          });
        }

        const studentId: string = row.student_id;
        const envelope: MpinEnvelopeV1 = row.envelope as MpinEnvelopeV1;
        scanned += 1;
        cursor = studentId;

        if (envelope.keyId === keyring.activeKeyId) {
          alreadyCurrent += 1;
          continue;
        }

        let nextEnvelope: MpinEnvelopeV1;
        try {
          nextEnvelope = rewrapStudentMpinDek({
            studentId,
            envelope,
            keyring,
          });
        } catch {
          return json(503, {
            error: "Rotasi kunci MPIN dihentikan karena kredensial tidak dapat dibuka.",
            scanned,
            rewrapped,
            alreadyCurrent,
            partial: scanned > 0,
          });
        }

        const updateResponse: { data: unknown; error: unknown } = await admin.rpc(
          "admin_rewrap_student_mpin_v5",
          {
            p_student_id: studentId,
            p_actor_id: user.id,
            p_expected_envelope: envelope,
            p_envelope: nextEnvelope,
          },
        );

        if (updateResponse.error || updateResponse.data !== true) {
          return json(503, {
            error: "Rotasi kunci MPIN tidak dapat menyimpan hasil rewrap.",
            scanned,
            rewrapped,
            alreadyCurrent,
            partial: scanned > 0,
          });
        }
        rewrapped += 1;

        if (scanned >= MAX_RECORDS) {
          return json(413, {
            error: "Batas aman rotasi tercapai; jalankan kembali untuk melanjutkan.",
            scanned,
            rewrapped,
            alreadyCurrent,
            partial: true,
          });
        }
      }

      if (rows.length < PAGE_SIZE) break;
    }

    return json(200, {
      success: true,
      scanned,
      rewrapped,
      alreadyCurrent,
      activeKeyId: keyring.activeKeyId,
    });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return json(error.status, { error: error.message });
    }
    return json(503, { error: "Rotasi kunci MPIN belum dapat dijalankan." });
  }
}
