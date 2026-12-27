import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseServerClient: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  loadMpinKeyring: vi.fn(),
  decryptStudentMpin: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/security/mpin-envelope", () => ({
  loadMpinKeyring: mocks.loadMpinKeyring,
  decryptStudentMpin: mocks.decryptStudentMpin,
}));

import { POST } from "./route";

const STUDENT_ID = "00000000-0000-4000-8000-000000000002";
const ENVELOPE = {
  version: 1, algorithm: "A256GCM", aadVersion: 1, keyId: "test-key",
  wrappedDek: { nonce: "AA==", ciphertext: "AA==", tag: "AA==" },
  data: { nonce: "AA==", ciphertext: "AA==", tag: "AA==" },
};
const SESSION = { access_token: "access-token-secret", refresh_token: "refresh-token-secret" };
const AUTH_USER = {
  id: STUDENT_ID,
  email: "student@example.test",
  email_confirmed_at: "2026-01-01T00:00:00.000Z",
  banned_until: null,
};

function makeRequest(phone = "081234567890", mpin = "123456", headers: Record<string, string> = {}) {
  return new Request("https://bits2bytes.vercel.app/api/student/login", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify({ phone, mpin }),
  });
}

function setupLegacy(options: { role?: string; invokeError?: unknown; session?: unknown } = {}) {
  const invoke = vi.fn().mockResolvedValue({
    data: { session: options.session ?? { ...SESSION, user: { id: STUDENT_ID } } },
    error: options.invokeError ?? null,
  });
  const setSession = vi.fn().mockResolvedValue({
    data: { user: { id: STUDENT_ID } }, error: null,
  });
  const signOut = vi.fn().mockResolvedValue({ error: null });
  const maybeSingle = vi.fn().mockResolvedValue({
    data: { role: options.role ?? "student" }, error: null,
  });
  const eq = vi.fn().mockReturnValue({ maybeSingle });
  const select = vi.fn().mockReturnValue({ eq });
  const from = vi.fn().mockReturnValue({ select });
  mocks.createSupabaseServerClient.mockResolvedValue({
    functions: { invoke }, auth: { setSession, signOut }, from,
  });
  return { invoke, setSession, signOut, from };
}

function setupV5(options: {
  reservation?: unknown;
  expectedMpin?: string;
  profileRole?: string;
  authUser?: unknown;
  verifyUserId?: string;
  verifyError?: unknown;
  keyringError?: Error;
} = {}) {
  const reservation = options.reservation ?? [{
    student_id: STUDENT_ID, envelope: ENVELOPE, allowed: true,
  }];
  const rpc = vi.fn(async (name: string) => {
    if (name === "begin_student_mpin_login_v5") return { data: reservation, error: null };
    return { data: null, error: null };
  });
  const getUserById = vi.fn().mockResolvedValue({
    data: { user: options.authUser ?? AUTH_USER }, error: null,
  });
  const generateLink = vi.fn().mockResolvedValue({
    data: { properties: { hashed_token: "one-time-hash" } }, error: null,
  });
  mocks.createSupabaseAdminClient.mockReturnValue({
    rpc,
    auth: { admin: { getUserById, generateLink } },
  });

  const verifyOtp = vi.fn().mockResolvedValue({
    data: {
      user: { id: options.verifyUserId ?? STUDENT_ID },
      session: SESSION,
    },
    error: options.verifyError ?? null,
  });
  const signOut = vi.fn().mockResolvedValue({ error: null });
  const maybeSingle = vi.fn().mockResolvedValue({
    data: { role: options.profileRole ?? "student" }, error: null,
  });
  const eq = vi.fn().mockReturnValue({ maybeSingle });
  const select = vi.fn().mockReturnValue({ eq });
  const from = vi.fn().mockReturnValue({ select });
  mocks.createSupabaseServerClient.mockResolvedValue({
    auth: { verifyOtp, signOut }, from,
  });

  mocks.loadMpinKeyring.mockImplementation(() => {
    if (options.keyringError) throw options.keyringError;
    return { activeKeyId: "test-key", keys: {} };
  });
  mocks.decryptStudentMpin.mockReturnValue(options.expectedMpin ?? "123456");

  return { rpc, getUserById, generateLink, verifyOtp, signOut, from };
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "false");
  mocks.loadMpinKeyring.mockReturnValue({ activeKeyId: "test-key", keys: {} });
  mocks.decryptStudentMpin.mockReturnValue("123456");
});
afterEach(() => vi.unstubAllEnvs());

describe("POST /api/student/login", () => {
  it("keeps the legacy verifier as the default rollout path", async () => {
    const fakes = setupLegacy();
    const response = await POST(makeRequest());
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body).toEqual({ success: true, user: { id: STUDENT_ID } });
    expect(fakes.invoke).toHaveBeenCalledWith("student-mpin-login", {
      body: { phone: "081234567890", mpin: "123456" },
    });
    expect(fakes.setSession).toHaveBeenCalledWith(SESSION);
    expect(JSON.stringify(body)).not.toMatch(/access_token|refresh_token|secret/i);
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("rejects legacy sessions whose trusted profile role is not student", async () => {
    const fakes = setupLegacy({ role: "teacher" });
    const response = await POST(makeRequest());
    expect(response.status).toBe(401);
    expect(fakes.signOut).toHaveBeenCalledTimes(1);
  });

  it("returns a generic legacy error for invalid credentials", async () => {
    const fakes = setupLegacy({ invokeError: { context: { status: 401 } } });
    const response = await POST(makeRequest("081234567890", "999999"));
    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({
      error: "Nomor WhatsApp atau MPIN tidak sesuai, atau login sedang dibatasi.",
    });
    expect(fakes.setSession).not.toHaveBeenCalled();
  });

  it("does not clear an existing session when legacy session exchange fails", async () => {
    const fakes = setupLegacy();
    fakes.setSession.mockResolvedValue({
      data: { user: null }, error: new Error("token exchange failed"),
    });
    const response = await POST(makeRequest());
    expect(response.status).toBe(401);
    expect(fakes.signOut).not.toHaveBeenCalled();
  });

  it("rejects malformed legacy sessions without setting cookies", async () => {
    const fakes = setupLegacy({ session: { access_token: "only-access-token" } });
    const response = await POST(makeRequest());
    expect(response.status).toBe(503);
    expect(fakes.setSession).not.toHaveBeenCalled();
  });

  it("returns service unavailable for legacy Edge Function failures", async () => {
    setupLegacy({ invokeError: { context: { status: 503 }, message: "internal" } });
    const response = await POST(makeRequest());
    expect(response.status).toBe(503);
    expect((await response.json()).error).toBe(
      "Layanan login siswa sementara tidak tersedia.",
    );
  });

  it("uses v5 envelope verification and exchanges a one-time Auth token into SSR cookies", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const fakes = setupV5();
    const response = await POST(makeRequest());
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toEqual({ success: true, user: { id: STUDENT_ID } });
    expect(fakes.rpc).toHaveBeenNthCalledWith(1, "begin_student_mpin_login_v5", {
      p_phone: "081234567890",
    });
    expect(fakes.rpc).toHaveBeenNthCalledWith(2, "finish_student_mpin_login_v5", {
      p_phone: "081234567890", p_success: true,
    });
    expect(fakes.getUserById).toHaveBeenCalledWith(STUDENT_ID);
    expect(fakes.generateLink).toHaveBeenCalledWith({
      type: "magiclink", email: AUTH_USER.email,
    });
    expect(fakes.verifyOtp).toHaveBeenCalledWith({
      token_hash: "one-time-hash", type: "magiclink",
    });
    expect(fakes.from).toHaveBeenCalledWith("profiles");
    expect(JSON.stringify(body)).not.toMatch(/token|secret/i);
  });

  it("selects the correct child when siblings share one WhatsApp number", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const firstStudent = "00000000-0000-4000-8000-000000000011";
    const secondStudent = "00000000-0000-4000-8000-000000000012";
    const fakes = setupV5({
      reservation: [
        { student_id: firstStudent, envelope: ENVELOPE, allowed: true },
        { student_id: secondStudent, envelope: ENVELOPE, allowed: true },
      ],
      authUser: { ...AUTH_USER, id: secondStudent },
      verifyUserId: secondStudent,
    });
    mocks.decryptStudentMpin.mockImplementation(({ studentId }: { studentId: string }) =>
      studentId === firstStudent ? "111111" : "123456"
    );

    const response = await POST(makeRequest("081234567890", "123456"));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true, user: { id: secondStudent } });
    expect(fakes.getUserById).toHaveBeenCalledWith(secondStudent);
    expect(fakes.rpc).toHaveBeenLastCalledWith("finish_student_mpin_login_v5", {
      p_phone: "081234567890", p_success: true,
    });
  });

  it("rejects a shared WhatsApp number when siblings have the same MPIN", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const firstStudent = "00000000-0000-4000-8000-000000000011";
    const secondStudent = "00000000-0000-4000-8000-000000000012";
    const fakes = setupV5({
      reservation: [
        { student_id: firstStudent, envelope: ENVELOPE, allowed: true },
        { student_id: secondStudent, envelope: ENVELOPE, allowed: true },
      ],
    });

    const response = await POST(makeRequest("081234567890", "123456"));
    expect(response.status).toBe(401);
    expect(fakes.rpc).toHaveBeenLastCalledWith("finish_student_mpin_login_v5", {
      p_phone: "081234567890", p_success: false,
    });
    expect(fakes.getUserById).not.toHaveBeenCalled();
    expect(fakes.generateLink).not.toHaveBeenCalled();
  });

  it("records an incorrect MPIN and returns a generic authentication error", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const fakes = setupV5({ expectedMpin: "654321" });
    const response = await POST(makeRequest());
    expect(response.status).toBe(401);
    expect(fakes.rpc).toHaveBeenLastCalledWith("finish_student_mpin_login_v5", {
      p_phone: "081234567890", p_success: false,
    });
    expect(fakes.generateLink).not.toHaveBeenCalled();
  });

  it("does not reserve an attempt when the server keyring is unavailable", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    mocks.loadMpinKeyring.mockImplementation(() => { throw new Error("missing key"); });
    const response = await POST(makeRequest());
    expect(response.status).toBe(503);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("uses legacy verification only when the matched student has no encrypted credential", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const v5 = setupV5({
      reservation: [{ student_id: STUDENT_ID, envelope: null, allowed: false }],
    });
    const legacy = setupLegacy();

    const response = await POST(makeRequest());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true, user: { id: STUDENT_ID } });
    expect(legacy.invoke).toHaveBeenCalledWith("student-mpin-login", {
      body: { phone: "081234567890", mpin: "123456" },
    });
    expect(v5.rpc).toHaveBeenLastCalledWith("finish_student_mpin_login_v5", {
      p_phone: "081234567890", p_success: true,
    });
  });

  it("rejects an unenrolled or locked account without disclosing which condition applied", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const fakes = setupV5({ reservation: [{ student_id: null, envelope: null, allowed: false }] });
    const response = await POST(makeRequest());
    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({
      error: "Nomor WhatsApp atau MPIN tidak sesuai, atau login sedang dibatasi.",
    });
    expect(fakes.generateLink).not.toHaveBeenCalled();
  });

  it("fails closed when the Auth account is missing or unconfirmed", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const fakes = setupV5({ authUser: { ...AUTH_USER, email_confirmed_at: null } });
    const response = await POST(makeRequest());
    expect(response.status).toBe(503);
    expect(fakes.rpc).toHaveBeenCalledWith("finish_student_mpin_login_v5", {
      p_phone: "081234567890", p_success: true,
    });
    expect(fakes.generateLink).not.toHaveBeenCalled();
  });

  it("blocks an Auth-banned student even when the MPIN is correct", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const fakes = setupV5({
      authUser: { ...AUTH_USER, banned_until: "2099-01-01T00:00:00.000Z" },
    });
    const response = await POST(makeRequest());
    expect(response.status).toBe(503);
    expect(fakes.getUserById).toHaveBeenCalledWith(STUDENT_ID);
    expect(fakes.generateLink).not.toHaveBeenCalled();
    expect(fakes.verifyOtp).not.toHaveBeenCalled();
  });

  it("does not clear an existing session when the v5 token exchange itself fails", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const fakes = setupV5({ verifyError: new Error("token exchange failed") });
    const response = await POST(makeRequest());
    expect(response.status).toBe(401);
    expect(fakes.signOut).not.toHaveBeenCalled();
  });

  it("rejects a session exchanged for a different Auth identity", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const fakes = setupV5({ verifyUserId: "00000000-0000-4000-8000-000000000003" });
    const response = await POST(makeRequest());
    expect(response.status).toBe(401);
    expect(fakes.signOut).toHaveBeenCalledTimes(1);
  });

  it("rejects a session when the trusted profile role is not student", async () => {
    vi.stubEnv("MPIN_V5_LOGIN_ENABLED", "true");
    const fakes = setupV5({ profileRole: "teacher" });
    const response = await POST(makeRequest());
    expect(response.status).toBe(401);
    expect(fakes.signOut).toHaveBeenCalledTimes(1);
  });

  it("rejects oversized and malformed requests before contacting Supabase", async () => {
    setupLegacy();
    const oversized = await POST(makeRequest("081234567890", "123456", { "content-length": "1025" }));
    const chunked = await POST(new Request("https://bits2bytes.vercel.app/api/student/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ phone: "081234567890", mpin: "123456", padding: "x".repeat(2048) }),
    }));
    const invalid = await POST(makeRequest("123", "12ab"));
    expect(oversized.status).toBe(413);
    expect(chunked.status).toBe(413);
    expect(invalid.status).toBe(400);
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });
});
