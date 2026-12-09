import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  encryptStudentMpin: vi.fn(),
  decryptStudentMpin: vi.fn(),
  loadMpinKeyring: vi.fn(),
}));

vi.mock("@/lib/auth/require-admin", () => ({
  AuthorizationError: class AuthorizationError extends Error {
    status: 401 | 403;
    constructor(message: string, status: 401 | 403) {
      super(message);
      this.status = status;
    }
  },
  requireAdmin: mocks.requireAdmin,
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/security/mpin-envelope", () => ({
  encryptStudentMpin: mocks.encryptStudentMpin,
  decryptStudentMpin: mocks.decryptStudentMpin,
  loadMpinKeyring: mocks.loadMpinKeyring,
}));

import { PUT } from "./route";
import { POST as reveal } from "./reveal/route";

const ADMIN_ID = "00000000-0000-4000-8000-000000000001";
const STUDENT_ID = "00000000-0000-4000-8000-000000000002";
const ENVELOPE = {
  version: 1,
  algorithm: "A256GCM",
  aadVersion: 1,
  keyId: "k1",
  wrappedDek: { nonce: "AA==", ciphertext: "AA==", tag: "AA==" },
  data: { nonce: "AA==", ciphertext: "AA==", tag: "AA==" },
};
const UPDATE_URL = "https://bits2bytes.vercel.app/api/admin/students/" + STUDENT_ID + "/mpin";
const REVEAL_URL = "https://bits2bytes.vercel.app/api/admin/students/" + STUDENT_ID + "/mpin/reveal";

function request(url: string, method: "PUT" | "POST", body?: string, headers: Record<string, string> = {}) {
  return new Request(url, {
    method,
    headers: { origin: "https://bits2bytes.vercel.app", ...(body ? { "content-type": "application/json" } : {}), ...headers },
    ...(body ? { body } : {}),
  });
}

function setup(rpcResult: { data: unknown; error: unknown } = { data: true, error: null }) {
  const rpc = vi.fn().mockResolvedValue(rpcResult);
  mocks.requireAdmin.mockResolvedValue({ user: { id: ADMIN_ID } });
  mocks.createSupabaseAdminClient.mockReturnValue({ rpc });
  mocks.encryptStudentMpin.mockReturnValue(ENVELOPE);
  mocks.decryptStudentMpin.mockReturnValue("123456");
  mocks.loadMpinKeyring.mockReturnValue({ activeKeyId: "k1", keys: {} });
  return { rpc };
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("MPIN_V5_ADMIN_ENABLED", "true");
});
afterEach(() => vi.unstubAllEnvs());

describe("Admin MPIN Route Handlers", () => {
  it("keeps Admin MPIN APIs disabled until the dedicated rollout flag is enabled", async () => {
    vi.stubEnv("MPIN_V5_ADMIN_ENABLED", "false");
    setup();
    const update = await PUT(
      request(UPDATE_URL, "PUT", JSON.stringify({ mpin: "123456" })),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );
    const revealResponse = await reveal(
      request(REVEAL_URL, "POST"),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );
    expect(update.status).toBe(503);
    expect(revealResponse.status).toBe(503);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("updates an MPIN through the protected RPC and returns metadata only", async () => {
    const fakes = setup();
    const response = await PUT(
      request(UPDATE_URL, "PUT", JSON.stringify({ mpin: "123456" })),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ success: true, studentId: STUDENT_ID });
    expect(JSON.stringify(body)).not.toContain("123456");
    expect(fakes.rpc).toHaveBeenCalledWith("admin_update_student_mpin_v5", {
      p_student_id: STUDENT_ID,
      p_actor_id: ADMIN_ID,
      p_envelope: ENVELOPE,
    });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("rejects cross-origin MPIN updates before authorization or database access", async () => {
    setup();
    const response = await PUT(
      request(UPDATE_URL, "PUT", JSON.stringify({ mpin: "123456" }), {
        origin: "https://attacker.example",
      }),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );

    expect(response.status).toBe(403);
    expect(mocks.requireAdmin).not.toHaveBeenCalled();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("rejects invalid MPIN and oversized body before encryption or RPC", async () => {
    setup();
    const invalid = await PUT(
      request(UPDATE_URL, "PUT", JSON.stringify({ mpin: "12ab56" })),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );
    const oversized = await PUT(
      request(UPDATE_URL, "PUT", "{}", { "content-length": "2048" }),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );
    const chunked = await PUT(
      request(
        UPDATE_URL,
        "PUT",
        JSON.stringify({ mpin: "123456", padding: "x".repeat(2048) }),
      ),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );

    expect(invalid.status).toBe(400);
    expect(oversized.status).toBe(413);
    expect(chunked.status).toBe(413);
    expect(mocks.encryptStudentMpin).not.toHaveBeenCalled();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("maps a rejected database update to not found without claiming success", async () => {
    setup({ data: false, error: null });
    const response = await PUT(
      request(UPDATE_URL, "PUT", JSON.stringify({ mpin: "123456" })),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );

    expect(response.status).toBe(404);
    expect((await response.json()).success).toBeUndefined();
  });

  it("reveals MPIN only after Admin authorization and server-side decryption", async () => {
    const fakes = setup({
      data: [{ envelope: ENVELOPE }],
      error: null,
    });
    const response = await reveal(
      request(REVEAL_URL, "POST"),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ success: true, studentId: STUDENT_ID, mpin: "123456" });
    expect(fakes.rpc).toHaveBeenCalledWith("admin_reveal_student_mpin_v5", {
      p_student_id: STUDENT_ID,
      p_actor_id: ADMIN_ID,
    });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("rejects cross-origin reveal requests", async () => {
    setup();
    const response = await reveal(
      request(REVEAL_URL, "POST", undefined, { origin: "https://attacker.example" }),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );

    expect(response.status).toBe(403);
    expect(mocks.requireAdmin).not.toHaveBeenCalled();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("does not reveal when the database returns no envelope", async () => {
    setup({ data: [], error: null });
    const response = await reveal(
      request(REVEAL_URL, "POST"),
      { params: Promise.resolve({ studentId: STUDENT_ID }) },
    );

    expect(response.status).toBe(404);
    expect(mocks.decryptStudentMpin).not.toHaveBeenCalled();
  });
});
