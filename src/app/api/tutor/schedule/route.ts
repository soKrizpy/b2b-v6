import { NextResponse } from "next/server";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSameOriginRequest } from "@/lib/security/request-origin";
import { readJsonBody } from "@/lib/security/read-json-body";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" },
  });

type Body = Record<string, unknown>;

async function parse(request: Request): Promise<{ body?: Body; response?: NextResponse }> {
  if (!isSameOriginRequest(request)) return { response: json(403, { error: "Permintaan lintas situs ditolak." }) };
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return { response: json(415, { error: "Format permintaan tidak didukung." }) };
  }
  const parsed = await readJsonBody(request, 8192);
  if (!parsed.ok || !parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value)) {
    return { response: json(parsed.ok ? 400 : parsed.reason === "too_large" ? 413 : 400, { error: "Data jadwal tidak valid." }) };
  }
  return { body: parsed.value as Body };
}

function mapError(error: { code?: string; message?: string }) {
  if (error.code === "42501") return json(403, { error: "Akses Tutor diperlukan." });
  if (error.code === "P0002") return json(404, { error: "Jadwal tidak ditemukan atau bukan milik Tutor ini." });
  if (error.code === "40001") return json(409, { error: "Jadwal berubah sejak dibuka. Muat ulang sebelum mencoba lagi." });
  if (error.code === "55000") {
    return json(409, {
      error: error.message?.toLowerCase().includes("attendance")
        ? "Jadwal dengan presensi tercatat tidak dapat diedit atau dihapus."
        : "Hanya jadwal berstatus Terjadwal yang dapat diubah.",
    });
  }
  if (error.code === "23P01") {
    return json(409, { error: "Jadwal Tutor atau salah satu siswa bentrok pada waktu tersebut." });
  }
  if (error.code === "22023") return json(400, { error: "Periksa judul, tanggal, durasi, topik, dan link pertemuan." });
  return json(503, { error: "Jadwal belum dapat diproses. Coba lagi." });
}

function validLink(value: unknown) {
  if (value === undefined || value === null || value === "") return true;
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const url = new URL(value.trim());
    return (url.protocol === "https:" || url.protocol === "http:")
      && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function validTopicId(value: unknown) {
  return value === undefined || value === null || (Number.isSafeInteger(value) && Number(value) > 0);
}

function validEditPayload(body: Body) {
  return Number.isSafeInteger(body.meetingId) && Number(body.meetingId) > 0
    && Number.isSafeInteger(body.expectedVersion) && Number(body.expectedVersion) > 0
    && typeof body.title === "string" && body.title.trim().length >= 3 && body.title.trim().length <= 120
    && typeof body.meetingDate === "string" && !Number.isNaN(Date.parse(body.meetingDate))
    && Number.isSafeInteger(body.durationMinutes) && Number(body.durationMinutes) >= 15 && Number(body.durationMinutes) <= 240
    && validLink(body.linkUrl) && validTopicId(body.topicId);
}

export async function PATCH(request: Request) {
  const parsed = await parse(request);
  if (parsed.response) return parsed.response;
  const body = parsed.body!;
  if (!validEditPayload(body)) return json(400, { error: "Data perubahan jadwal tidak valid." });

  try {
    const supabase = await createSupabaseServerClient();
    await requireTeacher(supabase);
    const { data, error } = await supabase.rpc("tutor_update_scheduled_meeting", {
      p_meeting_id: body.meetingId,
      p_expected_version: body.expectedVersion,
      p_title: (body.title as string).trim(),
      p_meeting_date: body.meetingDate,
      p_duration_minutes: body.durationMinutes,
      p_link_url: typeof body.linkUrl === "string" ? body.linkUrl.trim() || null : null,
      p_topic_id: body.topicId == null ? null : body.topicId,
    });
    if (error) return mapError(error);
    return json(200, { success: true, meeting: data });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Tutor diperlukan." });
    return json(503, { error: "Layanan jadwal sementara tidak tersedia." });
  }
}

export async function DELETE(request: Request) {
  const parsed = await parse(request);
  if (parsed.response) return parsed.response;
  const body = parsed.body!;
  if (!Number.isSafeInteger(body.meetingId) || Number(body.meetingId) <= 0
    || !Number.isSafeInteger(body.expectedVersion) || Number(body.expectedVersion) <= 0) {
    return json(400, { error: "Referensi jadwal tidak valid." });
  }

  try {
    const supabase = await createSupabaseServerClient();
    await requireTeacher(supabase);
    const { data, error } = await supabase.rpc("tutor_delete_scheduled_meeting", {
      p_meeting_id: body.meetingId,
      p_expected_version: body.expectedVersion,
    });
    if (error) return mapError(error);
    return json(200, { success: true, meeting: data });
  } catch (error) {
    if (error instanceof AuthorizationError) return json(error.status, { error: "Akses Tutor diperlukan." });
    return json(503, { error: "Layanan jadwal sementara tidak tersedia." });
  }
}
