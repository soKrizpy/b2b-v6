import { beforeEach, describe, expect, it, vi } from "vitest";
import { PUT } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireAdmin: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  encryptTutorPassword: vi.fn(),
  decryptTutorPassword: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mocks.requireAdmin,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));
vi.mock("@/lib/security/tutor-password-envelope", () => ({
  encryptTutorPassword: mocks.encryptTutorPassword,
  decryptTutorPassword: mocks.decryptTutorPassword,
}));

const tutorId = "10000000-0000-4000-8000-000000000004";
const context = { params: Promise.resolve({ tutorId }) };
const request = (password: string) => new Request(`https://preview.example.test/api/admin/tutors/${tutorId}/password`, {
  method: "PUT",
  headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify({ password }),
});

describe("PUT /api/admin/tutors/[tutorId]/password", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.TUTOR_PASSWORD_V1_ENABLED = "true";
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
    mocks.encryptTutorPassword.mockReturnValue({ version: 1, algorithm: "A256GCM", aadVersion: 1, keyId: "k2" });
  });

  it("allows resetting password even when an existing old envelope cannot be decrypted", async () => {
    const oldEnvelope = { version: 1, algorithm: "A256GCM", aadVersion: 1, keyId: "retired-key" };
    mocks.decryptTutorPassword.mockImplementation(() => {
      throw new Error("Encryption key unavailable.");
    });
    const rpc = vi.fn(async (name: string) => {
      if (name === "admin_reveal_tutor_password_v1") return { data: [{ envelope: oldEnvelope }], error: null };
      if (name === "admin_update_tutor_password_v1") return { data: true, error: null };
      return { data: null, error: null };
    });
    const updateUserById = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseAdminClient.mockReturnValue({ rpc, auth: { admin: { updateUserById } } });

    const response = await PUT(request("NewStrongPass123!"), context);
    expect(response.status).toBe(200);
    expect(mocks.decryptTutorPassword).not.toHaveBeenCalled();
    expect(updateUserById).toHaveBeenCalledWith(tutorId, { password: "NewStrongPass123!" });
  });
});
