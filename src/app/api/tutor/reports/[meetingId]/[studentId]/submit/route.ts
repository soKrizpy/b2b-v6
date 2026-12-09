import { NextResponse } from "next/server";
import { requireTeacher, AuthorizationError } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { getTutorReportDetail } from "@/lib/lesson-engine/tutor";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(request: Request, context: { params: Promise<{ meetingId: string; studentId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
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
    if (!detail.submission || !["submitted", "resubmitted"].includes(String(detail.submission.status))) {
      return json(409, { error: "Siswa harus mengumpulkan proyek utama sebelum laporan dapat dikirim." });
    }
    const existing = detail.report as {
      id: string; status: string; version: number;
      evaluation?: Record<string, unknown>; tutor_note?: string;
    } | null;
    if (!existing) return json(409, { error: "Simpan draft laporan terlebih dahulu." });
    const ratingKeys = ["participation", "problem_solving", "understanding", "creativity", "independence"] as const;
    const evaluation = existing.evaluation ?? {};
    if (ratingKeys.some((key) => !Number.isInteger(evaluation[key]) || Number(evaluation[key]) < 1 || Number(evaluation[key]) > 5)) {
      return json(409, { error: "Lengkapi kelima rating bintang sebelum mengirim laporan." });
    }
    if (!existing.tutor_note?.trim()) {
      return json(409, { error: "Tutor's Note wajib diisi dengan kalimat positif berdasarkan pengamatan tutor." });
    }
    if (existing.status === "submitted") return json(200, { success: true, unchanged: true, status: "submitted" });

    const admin = createSupabaseAdminClient();
    const now = new Date().toISOString();
    const reportTable = isOperationalLessonEngineEnabled() ? "session_reports" : "stage3_test_session_reports";
    const { data: updated, error } = await admin.from(reportTable)
      .update({ status: "submitted", submitted_at: now, updated_at: now, version: Number(existing.version) + 1 })
      .eq("id", existing.id).eq("tutor_id", user.id).eq("student_id", studentId)
      .eq("topic_id", detail.topic.id).select("id").maybeSingle();
    if (error) return json(503, { error: "Laporan belum dapat dikirim." });
    if (!updated) return json(409, { error: "Laporan tidak lagi dapat dikirim oleh Tutor ini. Muat ulang halaman." });
    return json(200, { success: true, status: "submitted", version: Number(existing.version) + 1 });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Tutor diperlukan." });
    return json(503, { error: "Layanan laporan tutor sementara tidak tersedia." });
  }
}
