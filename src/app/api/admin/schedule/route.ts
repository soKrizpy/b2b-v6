import { NextResponse } from "next/server";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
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

function validMeetingLink(value: unknown) {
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

function validPayload(body: Body) {
  return typeof body.title === "string" && body.title.trim().length >= 3 && body.title.trim().length <= 120
    && typeof body.meetingDate === "string" && !Number.isNaN(Date.parse(body.meetingDate))
    && Number.isSafeInteger(body.durationMinutes) && Number(body.durationMinutes) >= 15 && Number(body.durationMinutes) <= 240
    && typeof body.tutorId === "string" && /^[0-9a-f-]{36}$/i.test(body.tutorId)
    && Array.isArray(body.studentIds) && body.studentIds.length >= 1 && body.studentIds.length <= 20
    && body.studentIds.every((id) => typeof id === "string" && /^[0-9a-f-]{36}$/i.test(id))
    && new Set(body.studentIds).size === body.studentIds.length
    && validMeetingLink(body.linkUrl) && validTopicId(body.topicId);
}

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
  if (error.code === "42501") return json(403, { error: "Akses Admin diperlukan." });
  if (error.code === "P0002") return json(404, { error: "Jadwal tidak ditemukan." });
  if (error.code === "40001") return json(409, { error: "Jadwal berubah sejak dibuka. Muat ulang kalender sebelum mencoba lagi." });
  if (error.code === "55000") {
    return json(409, {
      error: error.message?.toLowerCase().includes("attendance")
        ? "Jadwal dengan presensi tercatat tidak dapat diedit atau dihapus."
        : "Hanya jadwal berstatus Terjadwal yang dapat diubah.",
    });
  }
  if (error.code === "23P01") {
    const date = error.message?.match(/[0-9]{4}-[0-9]{2}-[0-9]{2}/)?.[0];
    return json(409, { error: date ? `Bentrok jadwal pada ${date}. Tidak ada sesi yang dibuat; pilih tanggal mulai lain atau kurangi jumlah pertemuan.` : "Jadwal Tutor atau salah satu siswa bentrok. Tidak ada sesi yang dibuat." });
  }
  if (error.code === "22023") return json(400, { error: "Periksa judul, tanggal mulai, jumlah pertemuan (2–52), durasi, Tutor, topik, dan link pertemuan." });
  return json(503, { error: "Jadwal belum dapat disimpan. Coba lagi." });
}

function rpcScheduleFields(body: Body) {
  return {
    p_title: (body.title as string).trim(),
    p_meeting_date: body.meetingDate,
    p_duration_minutes: body.durationMinutes,
    p_teacher_id: body.tutorId,
    p_student_ids: body.studentIds,
    p_link_url: typeof body.linkUrl === "string" ? body.linkUrl.trim() || null : null,
    p_topic_id: body.topicId == null ? null : body.topicId,
  };
}

export async function POST(request: Request) {
  const parsed = await parse(request);
  if (parsed.response) return parsed.response;
  const body = parsed.body!;
  if (!validPayload(body)) return json(400, { error: "Lengkapi judul, tanggal, durasi, Tutor, dan 1–20 siswa." });
  try {
    const supabase = await createSupabaseServerClient();
    await requireAdmin(supabase);
    const seriesCount = body.seriesCount ?? 1;
    if (!Number.isSafeInteger(seriesCount) || Number(seriesCount) < 1 || Number(seriesCount) > 52) {
      return json(400, { error: "Jumlah pertemuan harus 1–52." });
    }
    if (Number(seriesCount) > 1) {
      const fields = rpcScheduleFields(body);
      const { data, error } = await supabase.rpc("admin_create_weekly_group_series", {
        p_title: fields.p_title,
        p_start_at: fields.p_meeting_date,
        p_session_count: Number(seriesCount),
        p_duration_minutes: fields.p_duration_minutes,
        p_teacher_id: fields.p_teacher_id,
        p_student_ids: fields.p_student_ids,
        p_link_url: fields.p_link_url,
        p_topic_id: fields.p_topic_id,
      });
      if (error) return mapError(error);
      return json(200, { success: true, series: data });
    }
    const { data, error } = await supabase.rpc("admin_create_scheduled_meeting", rpcScheduleFields(body));
    if (error) return mapError(error);
    return json(200, { success: true, meeting: data });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return json(error.status, {
        error: error.status === 401
          ? "Sesi login sudah berakhir. Buka login Admin di tab baru, masuk kembali, lalu ulangi penyimpanan."
          : "Akses Admin diperlukan.",
      });
    }
    return json(503, { error: "Layanan jadwal sementara tidak tersedia." });
  }
}

export async function PATCH(request: Request) {
  const parsed = await parse(request);
  if (parsed.response) return parsed.response;
  const body = parsed.body!;
  if (!Number.isSafeInteger(body.meetingId) || Number(body.meetingId) <= 0
    || !Number.isSafeInteger(body.expectedVersion) || Number(body.expectedVersion) <= 0
    || !validPayload(body)) {
    return json(400, { error: "Data perubahan jadwal tidak valid." });
  }
  try {
    const supabase = await createSupabaseServerClient();
    await requireAdmin(supabase);
    const { data, error } = await supabase.rpc("admin_update_scheduled_meeting", {
      p_meeting_id: body.meetingId,
      p_expected_version: body.expectedVersion,
      ...rpcScheduleFields(body),
    });
    if (error) return mapError(error);
    return json(200, { success: true, meeting: data });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return json(error.status, {
        error: error.status === 401
          ? "Sesi login sudah berakhir. Buka login Admin di tab baru, masuk kembali, lalu ulangi penyimpanan."
          : "Akses Admin diperlukan.",
      });
    }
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
    await requireAdmin(supabase);
    const { data, error } = await supabase.rpc("admin_delete_scheduled_meeting", {
      p_meeting_id: body.meetingId,
      p_expected_version: body.expectedVersion,
    });
    if (error) return mapError(error);
    return json(200, { success: true, meeting: data });
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return json(error.status, {
        error: error.status === 401
          ? "Sesi login sudah berakhir. Buka login Admin di tab baru, masuk kembali, lalu ulangi penyimpanan."
          : "Akses Admin diperlukan.",
      });
    }
    return json(503, { error: "Layanan jadwal sementara tidak tersedia." });
  }
}
