import { NextResponse } from "next/server";
import { requireTeacher, AuthorizationError } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";
import { getTutorReportDetail } from "@/lib/lesson-engine/tutor";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function PUT(request: Request, context: { params: Promise<{ meetingId: string; studentId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json(415, { error: "Format permintaan tidak didukung." });
  const parsed = await readJsonBody(request, 12000);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireTeacher();
    const params = await context.params;
    const meetingId = Number(params.meetingId);
    const studentId = params.studentId;
    if (!Number.isSafeInteger(meetingId) || meetingId <= 0 || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(studentId)) {
      return json(400, { error: "Identitas sesi atau siswa tidak valid." });
    }

    const detail = await getTutorReportDetail(user.id, meetingId, studentId);
    if (!detail) return json(404, { error: "Sesi atau siswa tidak tersedia untuk akun Tutor ini." });
    const body = parsed.value as Record<string, unknown> | null;
    const fields = ["taughtContent", "strengths", "difficulties", "feedback", "nextPractice"] as const;
    const values: Record<string, string> = {};
    for (const field of fields) {
      const value = typeof body?.[field] === "string" ? (body[field] as string).trim() : "";
      if (value.length > 4000) return json(400, { error: "Salah satu bagian laporan terlalu panjang." });
      values[field] = value;
    }
    const competencies = Array.isArray(body?.competencies)
      ? body.competencies.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean).slice(0, 20)
      : [];
    if (competencies.some((item) => item.length > 200)) return json(400, { error: "Kompetensi terlalu panjang." });
    const ratingKeys = ["participation", "problem_solving", "understanding", "creativity", "independence"] as const;
    const rawEvaluation = body?.evaluation && typeof body.evaluation === "object"
      ? body.evaluation as Record<string, unknown>
      : {};
    const evaluation: Record<string, number> = {};
    for (const key of ratingKeys) {
      const value = rawEvaluation[key];
      if (value !== undefined && (!Number.isInteger(value) || Number(value) < 1 || Number(value) > 5)) {
        return json(400, { error: "Setiap rating harus bernilai 1 sampai 5 bintang." });
      }
      if (value !== undefined) evaluation[key] = Number(value);
    }
    const tutorNote = typeof body?.tutorNote === "string" ? body.tutorNote.trim() : "";
    if (tutorNote.length > 2000) return json(400, { error: "Tutor's Note maksimal 2.000 karakter." });

    const admin = createSupabaseAdminClient();
    const existing = detail.report as { id: string; version: number } | null;
    const now = new Date().toISOString();
    const operational = isOperationalLessonEngineEnabled();
    const { data: module, error: moduleError } = await admin.from("modules").select("title")
      .eq("id", detail.topic.moduleId).eq("is_active", true).maybeSingle();
    if (moduleError || !module?.title || module.title !== detail.module.title) {
      return json(503, { error: "Metadata modul laporan belum dapat diverifikasi." });
    }
    const payload = operational ? {
      student_id: studentId,
      tutor_id: user.id,
      meeting_id: meetingId,
      session_date: detail.meeting.date.slice(0, 10),
      topic: detail.topic.title,
      module_name: module.title,
      topic_id: detail.topic.id,
      activities: values.taughtContent,
      achievements: values.strengths,
      difficulties: values.difficulties,
      solutions: values.feedback,
      parent_recommendations: values.nextPractice,
      competencies: { items: competencies },
      taught_content: values.taughtContent,
      strengths: values.strengths,
      feedback: values.feedback,
      next_practice: values.nextPractice,
      evaluation,
      tutor_note: tutorNote,
      status: "draft",
      version: Number(existing?.version ?? 0) + 1,
      updated_at: now,
      submitted_at: null,
    } : {
      student_id: studentId,
      tutor_id: user.id,
      meeting_id: meetingId,
      topic_id: detail.topic.id,
      taught_content: values.taughtContent,
      competencies: { items: competencies },
      evaluation,
      tutor_note: tutorNote,
      strengths: values.strengths,
      difficulties: values.difficulties,
      feedback: values.feedback,
      next_practice: values.nextPractice,
      status: "draft",
      version: Number(existing?.version ?? 0) + 1,
      updated_at: now,
      submitted_at: null,
    };
    const result = operational
      ? existing
        ? await admin.from("session_reports").update(payload as never)
            .eq("id", existing.id).eq("tutor_id", user.id).select("id").maybeSingle()
        : await admin.from("session_reports").insert(payload as never).select("id").maybeSingle()
      : existing
        ? await admin.from("stage3_test_session_reports").update(payload as never)
            .eq("id", existing.id).eq("tutor_id", user.id).select("id").maybeSingle()
        : await admin.from("stage3_test_session_reports").insert(payload as never).select("id").maybeSingle();
    if (result.error) return json(503, { error: "Draft laporan belum dapat disimpan." });
    if (!result.data) return json(409, { error: "Laporan tidak lagi dapat diubah oleh Tutor ini. Muat ulang halaman." });
    return json(200, { success: true, status: "draft", version: payload.version });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Tutor diperlukan." });
    return json(503, { error: "Layanan laporan tutor sementara tidak tersedia." });
  }
}
