import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireAdmin: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  loadMpinKeyring: vi.fn(),
  encryptTutorPassword: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mocks.requireAdmin,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));
vi.mock("@/lib/security/mpin-envelope", () => ({ loadMpinKeyring: mocks.loadMpinKeyring }));
vi.mock("@/lib/security/tutor-password-envelope", () => ({ encryptTutorPassword: mocks.encryptTutorPassword }));

const request = () => new Request("https://preview.example.test/api/admin/tutors", {
  method: "POST",
  headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify({ fullName: "Tutor Test", email: "tutor@example.test", password: "StrongPassword123!" }),
});

describe("POST /api/admin/tutors", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.TUTOR_PASSWORD_V1_ENABLED = "true";
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
    mocks.loadMpinKeyring.mockReturnValue({ activeKeyId: "k1", keys: {} });
  });

  it("returns 409 for duplicate email errors and 503 for infrastructure errors", async () => {
    const createUser = vi.fn()
      .mockResolvedValueOnce({ data: { user: null }, error: { status: 422, message: "User already registered" } })
      .mockResolvedValueOnce({ data: { user: null }, error: { status: 500, message: "Database timeout" } });
    mocks.createSupabaseAdminClient.mockReturnValue({ auth: { admin: { createUser } } });

    expect((await POST(request())).status).toBe(409);
    expect((await POST(request())).status).toBe(503);
  });
});
