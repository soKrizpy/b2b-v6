import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(request: Request, context: { params: Promise<{ meetingId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 1024);
  if (!parsed.ok || !parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value)) {
    return json(parsed.ok ? 400 : parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });
  }

  try {
    const { user } = await requireAdmin();
    const { meetingId: rawMeetingId } = await context.params;
    const meetingId = Number(rawMeetingId);
    if (!Number.isSafeInteger(meetingId) || meetingId <= 0) return json(400, { error: "Identitas kelas tidak valid." });

    const admin = createSupabaseAdminClient();
    const { data: meeting, error: meetingError } = await admin.from("meetings")
      .select("id,module_id,topic_id,completion_status")
      .eq("id", meetingId).is("deleted_at", null).maybeSingle();
    if (meetingError) return json(503, { error: "Kelas belum dapat diverifikasi." });
    if (!meeting || !meeting.topic_id || ["cancelled", "soft_deleted"].includes(String(meeting.completion_status))) {
      return json(404, { error: "Topik tidak tersedia untuk kelas ini." });
    }

    const [{ data: attendees, error: attendeeError }, { data: topic, error: topicError }] = await Promise.all([
      admin.from("meeting_students").select("student_id").eq("meeting_id", meetingId),
      admin.from("topics").select("id,module_id").eq("id", meeting.topic_id)
        .eq("status", "published").not("published_at", "is", null).maybeSingle(),
    ]);
    if (attendeeError || topicError) return json(503, { error: "Akses topik belum dapat diverifikasi." });

    const moduleId = topic ? Number(topic.module_id) : 0;
    const moduleIsValid = Boolean(topic && (!meeting.module_id || Number(meeting.module_id) === moduleId));
    const activeModule = moduleIsValid
      ? await admin.from("modules").select("id,is_active").eq("id", moduleId).maybeSingle()
      : { data: null, error: null };
    if (activeModule.error) return json(503, { error: "Modul kelas belum dapat diverifikasi." });
    if (!topic || !moduleIsValid || activeModule.data?.is_active !== true) {
      return json(404, { error: "Topik tidak tersedia untuk kelas ini." });
    }

    const attendeeIds = [...new Set((attendees ?? []).map((row) => String(row.student_id)))];
    if (!attendeeIds.length) {
      return json(200, { success: true, releasedStudents: 0, message: "Materi dibuka. Belum ada siswa di kelas ini." });
    }
    const { data: assignments, error: assignmentError } = await admin.from("student_modules")
      .select("student_id").in("student_id", attendeeIds).eq("module_id", moduleId).eq("status", "active");
    if (assignmentError) return json(503, { error: "Akses modul siswa belum dapat diverifikasi." });

    const activeIds = new Set((assignments ?? []).map((row) => String(row.student_id)));
    const eligibleIds = attendeeIds.filter((id) => activeIds.has(id));
    if (!eligibleIds.length) {
      return json(200, { success: true, releasedStudents: 0, message: "Materi dibuka. Tidak ada peserta dengan enrollment aktif untuk menerima rilis." });
    }

    const table = isOperationalLessonEngineEnabled()
      ? "lesson_engine_topic_release_events"
      : "stage3_test_topic_release_events";
    const rows = eligibleIds.map((studentId) => ({
      student_id: studentId,
      topic_id: Number(meeting.topic_id),
      release_source: "meeting",
      source_ref: `meeting:${meetingId}`,
      released_by: user.id,
      released_at: new Date().toISOString(),
    }));
    const { error } = await admin.from(table).upsert(rows, {
      onConflict: "student_id,topic_id,release_source,source_ref",
      ignoreDuplicates: true,
    });
    if (error) return json(503, { error: "Topik belum dapat dirilis. Coba lagi nanti." });
    return json(200, {
      success: true,
      releasedStudents: eligibleIds.length,
      message: `Topik berhasil dirilis untuk ${eligibleIds.length} siswa yang memenuhi syarat di kelas ini.`,
    });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Admin diperlukan." });
    return json(503, { error: "Layanan rilis topik sementara tidak tersedia." });
  }
}
