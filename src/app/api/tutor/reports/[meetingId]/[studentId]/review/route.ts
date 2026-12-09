import { NextResponse } from "next/server";
import { requireTeacher, AuthorizationError } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { BEGIN_TO_SCRATCH_MODULE_ID } from "@/lib/constants/curriculum";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(
  request: Request,
  context: { params: Promise<{ meetingId: string; studentId: string }> },
) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 8192);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireTeacher();
    const { meetingId: rawMeetingId, studentId } = await context.params;
    const meetingId = Number(rawMeetingId);
    if (!Number.isSafeInteger(meetingId) || meetingId <= 0 ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(studentId)) {
      return json(400, { error: "Identitas sesi atau siswa tidak valid." });
    }

    // Keep the write path lean. The RPC below validates Tutor assignment,
    // student attendance, submitted report, latest version and uniqueness
    // transactionally before inserting the review.
    const admin = createSupabaseAdminClient();
    const { data: meeting, error: meetingError } = await admin.from("meetings")
      .select("id,topic_id").eq("id", meetingId).eq("teacher_id", user.id)
      .eq("module_id", BEGIN_TO_SCRATCH_MODULE_ID).is("deleted_at", null).maybeSingle();
    if (meetingError) return json(503, { error: "Sesi Tutor belum dapat diverifikasi." });
    const topicId = Number(meeting?.topic_id);
    if (!meeting || !Number.isSafeInteger(topicId) || topicId <= 0) {
      return json(404, { error: "Sesi atau siswa tidak tersedia untuk akun Tutor ini." });
    }

    const body = parsed.value as { submissionVersionId?: unknown; decision?: unknown; feedback?: unknown } | null;
    const submissionVersionId = typeof body?.submissionVersionId === "string" ? body.submissionVersionId : "";
    const decision = body?.decision;
    const feedback = typeof body?.feedback === "string" ? body.feedback.trim() : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submissionVersionId) ||
        !["approved", "revision_requested"].includes(String(decision)) ||
        feedback.length < 5 || feedback.length > 3000) {
      return json(400, { error: "Pilih keputusan dan tulis umpan balik minimal 5 karakter." });
    }

    const rpcName = isOperationalLessonEngineEnabled() ? "lesson_engine_review_project" : "stage4_test_review_project";
    const { data, error } = await admin.rpc(rpcName, {
      p_tutor_id: user.id,
      p_meeting_id: meetingId,
      p_student_id: studentId,
      p_topic_id: topicId,
      p_submission_version_id: submissionVersionId,
      p_decision: decision,
      p_feedback: feedback,
    });
    if (error) {
      if (/already been reviewed|Only the latest|not assigned|not found|Submit the tutor session report/i.test(error.message ?? "")) {
        return json(409, { error: "Proyek tidak lagi dapat ditinjau. Muat ulang antrean Tutor." });
      }
      return json(503, { error: "Keputusan review belum dapat disimpan." });
    }
    return json(200, { success: true, decision: data?.decision });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Tutor diperlukan." });
    return json(503, { error: "Layanan review proyek sementara tidak tersedia." });
  }
}
