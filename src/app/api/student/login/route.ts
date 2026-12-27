import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { readJsonBody } from "@/lib/security/read-json-body";
import {
  decryptStudentMpin,
  loadMpinKeyring,
  type MpinEnvelopeV1,
} from "@/lib/security/mpin-envelope";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GENERIC_LOGIN_ERROR =
  "Nomor WhatsApp atau MPIN tidak sesuai, atau login sedang dibatasi.";
const SERVICE_ERROR = "Layanan login siswa sementara tidak tersedia.";

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" },
  });
}

type LegacyStudentSession = {
  access_token?: unknown;
  refresh_token?: unknown;
  user?: { id?: unknown } | null;
};

type V5LoginReservation = {
  student_id?: unknown;
  envelope?: unknown;
  allowed?: unknown;
};

function constantTimeMpinEqual(expected: string, supplied: string): boolean {
  const left = Buffer.from(expected, "ascii");
  const right = Buffer.from(supplied, "ascii");
  return left.length === right.length && timingSafeEqual(left, right);
}

async function legacyLogin(phone: string, mpin: string) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.functions.invoke("student-mpin-login", {
    body: { phone, mpin },
  });

  if (error) {
    const status = (error as { context?: { status?: number } }).context?.status;
    return typeof status !== "number" || status >= 500
      ? json(503, { error: SERVICE_ERROR })
      : json(401, { error: GENERIC_LOGIN_ERROR });
  }

  const session = (data as { session?: LegacyStudentSession } | null)?.session;
  if (
    typeof session?.access_token !== "string" ||
    typeof session.refresh_token !== "string" ||
    typeof session.user?.id !== "string"
  ) {
    return json(503, { error: SERVICE_ERROR });
  }

  const { data: authData, error: sessionError } = await supabase.auth.setSession({
    access_token: session.access_token,
    refresh_token: session.refresh_token,
  });

  if (sessionError || !authData.user) {
    return json(401, { error: GENERIC_LOGIN_ERROR });
  }
  if (authData.user.id !== session.user.id) {
    await supabase.auth.signOut();
    return json(401, { error: GENERIC_LOGIN_ERROR });
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", authData.user.id)
    .maybeSingle();

  if (profileError || profile?.role !== "student") {
    await supabase.auth.signOut();
    return json(401, { error: GENERIC_LOGIN_ERROR });
  }

  return json(200, { success: true, user: { id: authData.user.id } });
}

async function v5Login(phone: string, suppliedMpin: string) {
  // Validate the keyring before reserving an attempt so a deployment
  // configuration error cannot consume a student's login attempts.
  const keyring = loadMpinKeyring();
  const admin = createSupabaseAdminClient();

  const { data, error } = await admin.rpc("begin_student_mpin_login_v5", {
    p_phone: phone,
  });
  if (error) return json(503, { error: SERVICE_ERROR });

  const reservations = (Array.isArray(data) ? data : data ? [data] : []) as V5LoginReservation[];
  const candidates = reservations.filter((candidate) =>
    candidate.allowed === true &&
    typeof candidate.student_id === "string" &&
    !!candidate.envelope &&
    typeof candidate.envelope === "object"
  );

  if (candidates.length === 0) {
    // Keep legacy bcrypt verification only for students who have not yet
    // received a recoverable encrypted credential. Never fall back when the
    // phone is unknown, locked, or any sibling already has an envelope.
    const hasUnenrolledStudent = reservations.some((candidate) =>
      typeof candidate.student_id === "string" &&
      candidate.envelope == null &&
      candidate.allowed === false
    );
    if (hasUnenrolledStudent) {
      const legacyResponse = await legacyLogin(phone, suppliedMpin);
      const { error: finishError } = await admin.rpc("finish_student_mpin_login_v5", {
        p_phone: phone,
        p_success: legacyResponse.status === 200,
      });
      return finishError
        ? json(503, { error: SERVICE_ERROR })
        : legacyResponse;
    }
    if (reservations.length > 0) {
      await admin.rpc("finish_student_mpin_login_v5", {
        p_phone: phone,
        p_success: false,
      });
    }
    return json(401, { error: GENERIC_LOGIN_ERROR });
  }

  const matchingStudentIds: string[] = [];
  try {
    for (const candidate of candidates) {
      const expectedMpin = decryptStudentMpin({
        studentId: candidate.student_id as string,
        envelope: candidate.envelope as MpinEnvelopeV1,
        keyring,
      });
      if (constantTimeMpinEqual(expectedMpin, suppliedMpin)) {
        matchingStudentIds.push(candidate.student_id as string);
      }
    }
  } catch {
    await admin.rpc("finish_student_mpin_login_v5", {
      p_phone: phone,
      p_success: false,
    });
    return json(503, { error: SERVICE_ERROR });
  }

  // Each sibling must have a distinct MPIN. If none or more than one match,
  // fail closed rather than selecting an arbitrary child account.
  if (matchingStudentIds.length !== 1) {
    const { error: finishError } = await admin.rpc("finish_student_mpin_login_v5", {
      p_phone: phone,
      p_success: false,
    });
    return finishError
      ? json(503, { error: SERVICE_ERROR })
      : json(401, { error: GENERIC_LOGIN_ERROR });
  }

  // Clear the attempt counter only after exactly one encrypted MPIN matched.
  const { error: finishError } = await admin.rpc("finish_student_mpin_login_v5", {
    p_phone: phone,
    p_success: true,
  });
  if (finishError) return json(503, { error: SERVICE_ERROR });

  const studentId = matchingStudentIds[0];
  const { data: authUserData, error: authUserError } =
    await admin.auth.admin.getUserById(studentId);
  const authUser = authUserData?.user;
  if (
    authUserError ||
    !authUser ||
    authUser.id !== studentId ||
    typeof authUser.email !== "string" ||
    !authUser.email ||
    !authUser.email_confirmed_at ||
    (authUser.banned_until && Date.parse(authUser.banned_until) > Date.now())
  ) {
    return json(503, { error: SERVICE_ERROR });
  }

  // Generate a one-time token server-side (no email is sent), then exchange
  // it through the request-scoped SSR client so only HttpOnly SSR cookies
  // carry the resulting session. Neither token nor session leaves this route.
  const { data: linkData, error: linkError } =
    await admin.auth.admin.generateLink({
      type: "magiclink",
      email: authUser.email,
    });
  const tokenHash = linkData?.properties?.hashed_token;
  if (linkError || typeof tokenHash !== "string" || !tokenHash) {
    return json(503, { error: SERVICE_ERROR });
  }

  const supabase = await createSupabaseServerClient();
  const { data: verified, error: verifyError } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type: "magiclink",
  });

  if (verifyError || !verified.user || !verified.session) {
    return json(401, { error: GENERIC_LOGIN_ERROR });
  }
  if (verified.user.id !== studentId) {
    await supabase.auth.signOut();
    return json(401, { error: GENERIC_LOGIN_ERROR });
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", studentId)
    .maybeSingle();

  if (profileError || profile?.role !== "student") {
    await supabase.auth.signOut();
    return json(401, { error: GENERIC_LOGIN_ERROR });
  }

  return json(200, { success: true, user: { id: studentId } });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "Format permintaan login tidak didukung." });
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (!Number.isFinite(contentLength) || contentLength < 0 || contentLength > 1024) {
    return json(413, { error: "Ukuran permintaan terlalu besar." });
  }

  const parsedBody = await readJsonBody(request, 1024);
  if (!parsedBody.ok) {
    return parsedBody.reason === "too_large"
      ? json(413, { error: "Ukuran permintaan terlalu besar." })
      : json(400, { error: "Permintaan login tidak valid." });
  }

  const input = parsedBody.value as { phone?: unknown; mpin?: unknown } | null;
  const phone = typeof input?.phone === "string" ? input.phone.trim() : "";
  const mpin = typeof input?.mpin === "string" ? input.mpin : "";
  if (!/^[0-9+()\s.-]{10,24}$/.test(phone) || !/^\d{6}$/.test(mpin)) {
    return json(400, { error: "Nomor WhatsApp atau MPIN tidak valid." });
  }

  try {
    // Keep the deployed bcrypt verifier as the default until a separately
    // tested rollout enables v5 and students have been safely enrolled.
    if (process.env.MPIN_V5_LOGIN_ENABLED !== "true") {
      return await legacyLogin(phone, mpin);
    }
    return await v5Login(phone, mpin);
  } catch {
    return json(503, { error: SERVICE_ERROR });
  }
}
