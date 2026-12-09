import { NextResponse } from "next/server";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { BEGIN_TO_SCRATCH_MODULE_ID } from "@/lib/lesson-engine/student";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request, context: { params: Promise<{ meetingId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 1024);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireTeacher();
    const { meetingId: rawMeetingId } = await context.params;
    const meetingId = Number(rawMeetingId);
    const body = parsed.value as Record<string, unknown> | null;
    const studentId = typeof body?.studentId === "string" ? body.studentId : "";
    if (!Number.isSafeInteger(meetingId) || meetingId <= 0 || !UUID.test(studentId)) {
      return json(400, { error: "Identitas kelas atau siswa tidak valid." });
    }

    const admin = createSupabaseAdminClient();
    const { data: meeting, error: meetingError } = await admin.from("meetings")
      .select("id,module_id,topic_id,completion_status")
      .eq("id", meetingId).eq("teacher_id", user.id).is("deleted_at", null).maybeSingle();
    if (meetingError) return json(503, { error: "Kelas belum dapat diverifikasi." });
    if (!meeting || Number(meeting.module_id) !== BEGIN_TO_SCRATCH_MODULE_ID || !meeting.topic_id ||
        ["cancelled", "soft_deleted"].includes(String(meeting.completion_status))) {
      return json(404, { error: "Topik tidak tersedia untuk kelas ini." });
    }

    const [{ data: attendee, error: attendeeError }, { data: topic, error: topicError }, { data: module, error: moduleError }, { data: assignment, error: assignmentError }] =
      await Promise.all([
        admin.from("meeting_students").select("student_id")
          .eq("meeting_id", meetingId).eq("student_id", studentId).maybeSingle(),
        admin.from("topics").select("id").eq("id", meeting.topic_id)
          .eq("module_id", BEGIN_TO_SCRATCH_MODULE_ID).eq("status", "published")
          .not("published_at", "is", null).maybeSingle(),
        admin.from("modules").select("id,is_active")
          .eq("id", BEGIN_TO_SCRATCH_MODULE_ID).maybeSingle(),
        admin.from("student_modules").select("id")
          .eq("student_id", studentId).eq("module_id", BEGIN_TO_SCRATCH_MODULE_ID)
          .eq("status", "active").limit(1).maybeSingle(),
      ]);
    if (attendeeError || topicError || moduleError || assignmentError) return json(503, { error: "Akses topik belum dapat diverifikasi." });
    if (!attendee || !topic || module?.is_active !== true || !assignment) {
      return json(404, { error: "Siswa atau topik tidak tersedia untuk kelas ini." });
    }

    const table = isOperationalLessonEngineEnabled()
      ? "lesson_engine_topic_release_events"
      : "stage3_test_topic_release_events";
    const { error } = await admin.from(table).upsert({
      student_id: studentId,
      topic_id: Number(meeting.topic_id),
      release_source: "meeting",
      source_ref: `tutor:${meetingId}`,
      released_by: user.id,
      released_at: new Date().toISOString(),
    }, { onConflict: "student_id,topic_id,release_source,source_ref", ignoreDuplicates: true });
    if (error) return json(503, { error: "Topik belum dapat dibuka. Coba lagi nanti." });
    return json(200, { success: true, message: "Topik berhasil dibuka untuk siswa." });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Tutor diperlukan." });
    return json(503, { error: "Layanan pembukaan topik sementara tidak tersedia." });
  }
}
