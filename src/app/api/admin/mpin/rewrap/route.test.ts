import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  loadMpinKeyring: vi.fn(),
  rewrapStudentMpinDek: vi.fn(),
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
  loadMpinKeyring: mocks.loadMpinKeyring,
  rewrapStudentMpinDek: mocks.rewrapStudentMpinDek,
}));

import { POST } from "./route";

const ADMIN_ID = "00000000-0000-4000-8000-000000000001";
const STUDENT_A = "00000000-0000-4000-8000-000000000002";
const STUDENT_B = "00000000-0000-4000-8000-000000000003";
const OLD_ENVELOPE = { version: 1, algorithm: "A256GCM", aadVersion: 1, keyId: "old-key" };
const CURRENT_ENVELOPE = { version: 1, algorithm: "A256GCM", aadVersion: 1, keyId: "new-key" };
const REWRAPPED_ENVELOPE = { ...OLD_ENVELOPE, keyId: "new-key" };

function request(origin = "https://bits2bytes.vercel.app") {
  return new Request("https://bits2bytes.vercel.app/api/admin/mpin/rewrap", {
    method: "POST",
    headers: { origin },
  });
}

function setup(rpcImplementation: (name: string, args: Record<string, unknown>) => unknown) {
  const rpc = vi.fn(async (name: string, args: Record<string, unknown>) => {
    const result = rpcImplementation(name, args) as { data: unknown; error: unknown };
    return result;
  });
  mocks.requireAdmin.mockResolvedValue({ user: { id: ADMIN_ID } });
  mocks.createSupabaseAdminClient.mockReturnValue({ rpc });
  mocks.loadMpinKeyring.mockReturnValue({ activeKeyId: "new-key", keys: {} });
  mocks.rewrapStudentMpinDek.mockReturnValue(REWRAPPED_ENVELOPE);
  return { rpc };
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("MPIN_V5_ADMIN_ENABLED", "true");
});
afterEach(() => vi.unstubAllEnvs());

describe("POST /api/admin/mpin/rewrap", () => {
  it("rewraps old DEKs, skips current envelopes, and never returns envelope data", async () => {
    const fakes = setup((name, args) => {
      if (name === "admin_list_student_mpin_envelopes_v5") {
        return {
          data: [
            { student_id: STUDENT_A, envelope: OLD_ENVELOPE },
            { student_id: STUDENT_B, envelope: CURRENT_ENVELOPE },
          ],
          error: null,
        };
      }
      if (name === "admin_rewrap_student_mpin_v5") return { data: true, error: null };
      throw new Error("unexpected RPC");
    });

    const response = await POST(request());
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body).toEqual({
      success: true, scanned: 2, rewrapped: 1, alreadyCurrent: 1, activeKeyId: "new-key",
    });
    expect(JSON.stringify(body)).not.toContain("ciphertext");
    expect(fakes.rpc).toHaveBeenCalledWith("admin_rewrap_student_mpin_v5", {
      p_student_id: STUDENT_A,
      p_actor_id: ADMIN_ID,
      p_expected_envelope: OLD_ENVELOPE,
      p_envelope: REWRAPPED_ENVELOPE,
    });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("is idempotent when every envelope already uses the active key", async () => {
    setup((name) => {
      if (name === "admin_list_student_mpin_envelopes_v5") {
        return { data: [{ student_id: STUDENT_A, envelope: CURRENT_ENVELOPE }], error: null };
      }
      throw new Error("no rewrap expected");
    });
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      success: true, scanned: 1, rewrapped: 0, alreadyCurrent: 1,
    });
  });

  it("reports partial progress without leaking key material when an RPC fails", async () => {
    setup((name) => {
      if (name === "admin_list_student_mpin_envelopes_v5") {
        return { data: [{ student_id: STUDENT_A, envelope: OLD_ENVELOPE }], error: null };
      }
      return { data: null, error: new Error("database secret") };
    });
    const response = await POST(request());
    const body = await response.json();
    expect(response.status).toBe(503);
    expect(body.partial).toBe(true);
    expect(JSON.stringify(body)).not.toContain("database secret");
    expect(JSON.stringify(body)).not.toContain("old-key");
  });

  it("stops safely when the source envelope changed during rotation", async () => {
    setup((name) => {
      if (name === "admin_list_student_mpin_envelopes_v5") {
        return { data: [{ student_id: STUDENT_A, envelope: OLD_ENVELOPE }], error: null };
      }
      return { data: false, error: null };
    });
    const response = await POST(request());
    const body = await response.json();
    expect(response.status).toBe(503);
    expect(body.partial).toBe(true);
    expect(body.rewrapped).toBe(0);
  });

  it("rejects cross-origin calls before Admin authorization or database access", async () => {
    setup(() => ({ data: [], error: null }));
    const response = await POST(request("https://attacker.example"));
    expect(response.status).toBe(403);
    expect(mocks.requireAdmin).not.toHaveBeenCalled();
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("keeps the rewrap operation disabled until Admin MPIN rollout is enabled", async () => {
    vi.stubEnv("MPIN_V5_ADMIN_ENABLED", "false");
    setup(() => ({ data: [], error: null }));
    const response = await POST(request());
    expect(response.status).toBe(503);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });
});
