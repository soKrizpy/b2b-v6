import { NextResponse } from "next/server";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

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
    const allStudents = body?.allStudents === true;
    const studentId = typeof body?.studentId === "string" ? body.studentId : "";
    if (!Number.isSafeInteger(meetingId) || meetingId <= 0 || (!allStudents && !UUID.test(studentId))) {
      return json(400, { error: "Identitas kelas atau siswa tidak valid." });
    }

    const admin = createSupabaseAdminClient();
    const { data: meeting, error: meetingError } = await admin.from("meetings")
      .select("id,module_id,topic_id,completion_status")
      .eq("id", meetingId).eq("teacher_id", user.id).is("deleted_at", null).maybeSingle();
    if (meetingError) return json(503, { error: "Kelas belum dapat diverifikasi." });
    if (!meeting || !meeting.topic_id ||
        ["cancelled", "soft_deleted"].includes(String(meeting.completion_status))) {
      return json(404, { error: "Topik tidak tersedia untuk kelas ini." });
    }

    const [{ data: attendees, error: attendeeError }, { data: topic, error: topicError }, { data: module, error: moduleError }] =
      await Promise.all([
        admin.from("meeting_students").select("student_id").eq("meeting_id", meetingId),
        admin.from("topics").select("id,module_id").eq("id", meeting.topic_id)
          .eq("status", "published").not("published_at", "is", null).maybeSingle(),
        admin.from("modules").select("id,is_active")
          .eq("id", meeting.module_id ?? -1).maybeSingle(),
      ]);
    if (attendeeError || topicError || moduleError) return json(503, { error: "Akses topik belum dapat diverifikasi." });
    const moduleId = topic ? Number(topic.module_id) : 0;
    const moduleIsValid = Boolean(topic && (!meeting.module_id || Number(meeting.module_id) === moduleId));
    const activeModule = moduleIsValid
      ? await admin.from("modules").select("id,is_active").eq("id", moduleId).maybeSingle()
      : { data: null, error: null };
    if (activeModule.error) return json(503, { error: "Modul kelas belum dapat diverifikasi." });
    if (!topic || !moduleIsValid || activeModule.data?.is_active !== true) return json(404, { error: "Topik tidak tersedia untuk kelas ini." });

    const attendeeIds = [...new Set((attendees ?? []).map((row) => String(row.student_id)))];
    const requestedIds = allStudents ? attendeeIds : [studentId];
    if (!allStudents && !attendeeIds.includes(studentId)) {
      return json(404, { error: "Siswa bukan peserta kelas ini." });
    }
    if (requestedIds.length === 0) {
      return json(200, { success: true, releasedStudents: 0, message: "Topik dibuka untuk Tutor. Belum ada siswa di kelas ini." });
    }

    const { data: assignments, error: assignmentError } = await admin.from("student_modules")
      .select("student_id").in("student_id", requestedIds)
      .eq("module_id", moduleId).eq("status", "active");
    if (assignmentError) return json(503, { error: "Akses modul siswa belum dapat diverifikasi." });
    const activeStudentIds = new Set((assignments ?? []).map((row) => String(row.student_id)));
    const eligibleIds = requestedIds.filter((id) => activeStudentIds.has(id));
    if (!allStudents && eligibleIds.length === 0) {
      return json(404, { error: "Siswa belum memiliki assignment modul aktif untuk topik ini." });
    }
    if (eligibleIds.length === 0) {
      return json(200, { success: true, releasedStudents: 0, message: "Topik dibuka untuk Tutor. Tidak ada peserta dengan modul aktif untuk menerima rilis." });
    }

    const table = isOperationalLessonEngineEnabled()
      ? "lesson_engine_topic_release_events"
      : "stage3_test_topic_release_events";
    const releaseRows = eligibleIds.map((id) => ({
      student_id: id,
      topic_id: Number(meeting.topic_id),
      release_source: "meeting",
      source_ref: `tutor:${meetingId}`,
      released_by: user.id,
      released_at: new Date().toISOString(),
    }));
    const { error } = await admin.from(table).upsert(releaseRows, {
      onConflict: "student_id,topic_id,release_source,source_ref",
      ignoreDuplicates: true,
    });
    if (error) return json(503, { error: "Topik belum dapat dibuka. Coba lagi nanti." });
    return json(200, {
      success: true,
      releasedStudents: eligibleIds.length,
      message: allStudents
        ? `Topik berhasil dibuka untuk ${eligibleIds.length} siswa yang memenuhi syarat di kelas ini.`
        : "Topik berhasil dibuka untuk siswa.",
    });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Tutor diperlukan." });
    return json(503, { error: "Layanan pembukaan topik sementara tidak tersedia." });
  }
}
