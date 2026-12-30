import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

const ratingKeys = ["participation", "problem_solving", "understanding", "creativity", "independence"] as const;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request, context: { params: Promise<{ meetingId: string; studentId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 8000);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireAdmin();
    const params = await context.params;
    const meetingId = Number(params.meetingId);
    const studentId = params.studentId;
    if (!Number.isSafeInteger(meetingId) || meetingId <= 0 || !uuidPattern.test(studentId)) {
      return json(400, { error: "Identitas sesi atau siswa tidak valid." });
    }
    const body = parsed.value as Record<string, unknown> | null;
    const rawEvaluation = body?.evaluation && typeof body.evaluation === "object"
      ? body.evaluation as Record<string, unknown> : {};
    const evaluation: Record<string, number> = {};
    for (const key of ratingKeys) {
      const value = rawEvaluation[key];
      if (!Number.isInteger(value) || Number(value) < 1 || Number(value) > 5) {
        return json(400, { error: "Lengkapi kelima rating dengan nilai 1–5." });
      }
      evaluation[key] = Number(value);
    }
    if (Object.keys(rawEvaluation).length !== ratingKeys.length) {
      return json(400, { error: "Lima rating wajib diisi dan tidak boleh ada nilai tambahan." });
    }
    const tutorNote = typeof body?.tutorNote === "string" ? body.tutorNote.trim() : "";
    if (!tutorNote || tutorNote.length > 2000) {
      return json(400, { error: "Catatan Tutor wajib diisi (maksimal 2.000 karakter)." });
    }

    const admin = createSupabaseAdminClient();
    const { data, error } = await admin.rpc("admin_submit_session_report_backup", {
      p_actor_admin_id: user.id,
      p_meeting_id: meetingId,
      p_student_id: studentId,
      p_evaluation: evaluation,
      p_tutor_note: tutorNote,
    });
    if (error) {
      const reason = String(error.message ?? "");
      if (/backup_not_yet_available|report_already_submitted|five_valid_ratings_required|tutor_note_required|published_topic_and_active_module_required|active_student_module_enrollment_required|meeting_or_original_tutor_unavailable|meeting_not_reportable|student_not_in_meeting|admin_required/.test(reason)) {
        return json(409, { error: reason === "backup_not_yet_available"
          ? "Backup baru dapat dikirim setelah kelas berjalan 10 menit."
          : reason === "report_already_submitted"
            ? "Laporan sudah terkirim dan tidak dapat dikirim ulang."
            : "Laporan tidak memenuhi syarat Backup Admin. Muat ulang halaman dan periksa data sesi." });
      }
      return json(503, { error: "Layanan Backup Admin belum tersedia. Pastikan migrasi telah ditinjau dan diterapkan oleh pemilik." });
    }
    return json(200, { success: true, ...(data && typeof data === "object" ? data as Record<string, unknown> : {}) });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan Backup Admin sementara tidak tersedia." });
  }
}
