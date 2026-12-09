import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireStaff: vi.fn(),
  AuthorizationError: class AuthorizationError extends Error {
    status: number;
    constructor(status: number) { super("authorization failed"); this.status = status; }
  },
}));

vi.mock("@/lib/auth/require-admin", () => ({
  requireStaff: mocks.requireStaff,
  AuthorizationError: mocks.AuthorizationError,
}));

import { GET } from "./route";

beforeEach(() => vi.clearAllMocks());

describe("GET /api/staff/session", () => {
  it("routes a verified Tutor to the Tutor dashboard", async () => {
    mocks.requireStaff.mockResolvedValue({
      user: { id: "teacher-1" },
      profile: { role: "teacher", full_name: "Tutor QA" },
    });
    const response = await GET();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      success: true, userId: "teacher-1", role: "teacher", destination: "/tutor",
    });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("routes a verified Admin to Overview after the same login", async () => {
    mocks.requireStaff.mockResolvedValue({
      user: { id: "admin-1" },
      profile: { role: "admin", full_name: "Admin QA" },
    });
    const response = await GET();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      success: true, userId: "admin-1", role: "admin", destination: "/admin",
    });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("rejects students and other non-staff accounts", async () => {
    mocks.requireStaff.mockRejectedValue(new mocks.AuthorizationError(403));
    const response = await GET();
    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({
      error: "Akun ini tidak memiliki akses Tutor atau Admin.",
    });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("fails closed if role verification is unavailable", async () => {
    mocks.requireStaff.mockRejectedValue(new Error("private database detail"));
    const response = await GET();
    expect(response.status).toBe(503);
    expect(JSON.stringify(await response.json())).not.toContain("private database detail");
  });
});
