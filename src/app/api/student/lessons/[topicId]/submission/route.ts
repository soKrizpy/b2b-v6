import { NextResponse } from "next/server";
import { requireStudent, AuthorizationError } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { getReleasedTopicIdsForTopic } from "@/lib/lesson-engine/student";
import { readJsonBody } from "@/lib/security/read-json-body";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" } });

export async function POST(request: Request, context: { params: Promise<{ topicId: string }> }) {
  if (!isSameOriginRequest(request)) return json(403, { error: "Permintaan lintas situs ditolak." });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan tidak didukung." });
  }
  const parsed = await readJsonBody(request, 8192);
  if (!parsed.ok) return json(parsed.reason === "too_large" ? 413 : 400, { error: "Permintaan tidak valid." });

  try {
    const { user } = await requireStudent();
    const { topicId: rawTopicId } = await context.params;
    const topicId = Number(rawTopicId);
    if (!Number.isSafeInteger(topicId) || topicId <= 0) return json(400, { error: "Topik tidak valid." });
    if (!(await getReleasedTopicIdsForTopic(user.id, topicId)).includes(topicId)) {
      return json(404, { error: "Materi tidak tersedia untuk akun ini." });
    }

    const body = parsed.value as { submissionUrl?: unknown; submissionNote?: unknown } | null;
    const submissionUrl = typeof body?.submissionUrl === "string" ? body.submissionUrl.trim() : "";
    const submissionNote = typeof body?.submissionNote === "string" ? body.submissionNote.trim() : "";
    if (submissionUrl.length > 2048 || submissionNote.length > 5000 || (!submissionUrl && !submissionNote)) {
      return json(400, { error: "Isi pengumpulan tidak valid. Masukkan tautan atau catatan proyek." });
    }
    if (submissionUrl) {
      try {
        const parsedUrl = new URL(submissionUrl);
        if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new Error("Invalid protocol");
      } catch {
        return json(400, { error: "Tautan proyek harus menggunakan alamat HTTPS atau HTTP yang valid." });
      }
    }

    const admin = createSupabaseAdminClient();
    const operational = isOperationalLessonEngineEnabled();
    const { data: stages, error: stagesError } = await admin
      .from(operational ? "lesson_engine_student_topic_stage_progress" : "stage3_test_student_topic_stage_progress")
      .select("stage_key,status")
      .eq("student_id", user.id).eq("topic_id", topicId);
    if (stagesError) return json(503, { error: "Progres belum dapat diverifikasi." });
    const required = ["brief", "materials", "practice", "check"];
    if (!required.every((key) => (stages ?? []).some((row) => row.stage_key === key && row.status === "completed"))) {
      return json(409, { error: "Selesaikan Brief, Materials, Practice, dan Check sebelum mengumpulkan proyek." });
    }
    const challengeDone = (stages ?? []).some((row) =>
      row.stage_key === "challenge" && ["completed", "skipped"].includes(row.status)
    );
    if (!challengeDone) {
      return json(409, { error: "Selesaikan atau lewati Challenge opsional sebelum mengumpulkan proyek." });
    }

    const { data: result, error } = await admin.rpc(operational ? "lesson_engine_submit_project" : "stage4_test_submit_project", {
      p_student_id: user.id,
      p_topic_id: topicId,
      p_submission_url: submissionUrl || null,
      p_submission_note: submissionNote || null,
    });
    if (error) {
      const message = error.message ?? "";
      // Validation rejections from the database are business rules, not outages.
      // Map them to specific, student-safe responses; never echo database detail.
      if (message.includes("Invalid project")) {
        return json(400, { error: "Data proyek tidak valid. Periksa tautan dan catatanmu." });
      }
      if (message.includes("Topic is not published")) {
        return json(409, { error: "Topik ini belum diterbitkan." });
      }
      if (message.includes("has not been released")) {
        return json(403, { error: "Topik ini belum dibuka untuk akunmu. Hubungi Tutor." });
      }
      if (message.includes("stages are incomplete")) {
        return json(409, { error: "Selesaikan Brief, Materials, Practice, dan Check sebelum mengumpulkan proyek." });
      }
      if (message.includes("revision can only be submitted")) {
        return json(409, { error: "Proyek masih menunggu peninjauan Tutor atau belum diminta revisi." });
      }
      if (message.includes("history is not initialized") || message.includes("projection is not initialized")) {
        return json(409, { error: "Riwayat proyek belum siap. Hubungi Tutor atau Admin." });
      }
      // Unknown failure: keep details in the server log only.
      console.error("[lesson-engine] project submission RPC failed", { code: error.code ?? null, message });
      return json(503, { error: "Proyek belum dapat disimpan. Silakan coba kembali." });
    }
    return json(200, {
      success: true,
      version: Number(result?.version ?? 1),
      submissionVersionId: typeof result?.submission_version_id === "string" ? result.submission_version_id : null,
      resubmitted: Number(result?.version ?? 1) > 1,
    });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses siswa diperlukan." });
    return json(503, { error: "Layanan pengumpulan proyek sementara tidak tersedia." });
  }
}
