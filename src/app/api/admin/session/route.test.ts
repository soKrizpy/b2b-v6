import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  AuthorizationError: class AuthorizationError extends Error {
    status: number;
    constructor(status: number) { super("authorization failed"); this.status = status; }
  },
}));

vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mocks.requireAdmin,
  AuthorizationError: mocks.AuthorizationError,
}));

import { GET } from "./route";

beforeEach(() => vi.clearAllMocks());

describe("GET /api/admin/session", () => {
  it("returns the verified Admin identity without cache", async () => {
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
    const response = await GET();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true, userId: "admin-1" });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("preserves the unauthenticated status from the role guard", async () => {
    mocks.requireAdmin.mockRejectedValue(new mocks.AuthorizationError(401));
    const response = await GET();
    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ error: "Akun ini tidak memiliki akses Admin." });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("rejects an authenticated non-Admin role", async () => {
    mocks.requireAdmin.mockRejectedValue(new mocks.AuthorizationError(403));
    const response = await GET();
    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({ error: "Akun ini tidak memiliki akses Admin." });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("fails closed when role verification is unavailable", async () => {
    mocks.requireAdmin.mockRejectedValue(new Error("private database detail"));
    const response = await GET();
    expect(response.status).toBe(503);
    expect(JSON.stringify(await response.json())).not.toContain("private database detail");
    expect(response.headers.get("cache-control")).toContain("no-store");
  });
});
