import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  createSupabaseServerClient: vi.fn(),
  isSameOriginRequest: vi.fn(),
  readJsonBody: vi.fn(),
  insert: vi.fn(),
  update: vi.fn(),
  eq: vi.fn(),
  select: vi.fn(),
  maybeSingle: vi.fn(),
  from: vi.fn(),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireAdmin: mocks.requireAdmin };
});
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: mocks.createSupabaseServerClient }));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.isSameOriginRequest }));
vi.mock("@/lib/security/read-json-body", () => ({ readJsonBody: mocks.readJsonBody }));

import { PATCH, POST } from "./route";

const request = (method: string) => new Request("https://example.test/api/admin/operations/assignments", {
  method, headers: { origin: "https://example.test", "content-type": "application/json" }, body: "{}",
});

beforeEach(() => {
  vi.clearAllMocks();
  mocks.isSameOriginRequest.mockReturnValue(true);
  mocks.readJsonBody.mockResolvedValue({ ok: true, value: { tutorId: "11111111-1111-4111-8111-111111111111", studentId: "22222222-2222-4222-8222-222222222222", assignmentId: "33333333-3333-4333-8333-333333333333" } });
  mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  mocks.maybeSingle.mockResolvedValue({ data: { id: "assignment-1" }, error: null });
  mocks.select.mockReturnValue({ maybeSingle: mocks.maybeSingle });
  mocks.eq.mockReturnValue({ eq: mocks.eq, select: mocks.select });
  mocks.insert.mockReturnValue({ select: mocks.select });
  mocks.update.mockReturnValue({ eq: mocks.eq });
  mocks.from.mockReturnValue({ insert: mocks.insert, update: mocks.update });
  mocks.createSupabaseServerClient.mockResolvedValue({ from: mocks.from });
});

describe("Admin assignment write routes", () => {
  it("rejects cross-origin writes before authentication", async () => {
    mocks.isSameOriginRequest.mockReturnValue(false);
    const response = await POST(request("POST"));
    expect(response.status).toBe(403);
    expect(mocks.requireAdmin).not.toHaveBeenCalled();
  });
  it("requires verified Admin before creating an assignment", async () => {
    mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Forbidden", 403));
    const response = await POST(request("POST"));
    expect(response.status).toBe(403);
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });
  it("creates an assignment through the authenticated SSR client", async () => {
    const response = await POST(request("POST"));
    expect(response.status).toBe(201);
    expect(mocks.insert).toHaveBeenCalledWith({
      tutor_id: "11111111-1111-4111-8111-111111111111",
      student_id: "22222222-2222-4222-8222-222222222222",
      status: "active",
    });
  });
  it("ends only an active assignment and keeps the history row", async () => {
    const response = await PATCH(request("PATCH"));
    expect(response.status).toBe(200);
    expect(mocks.update).toHaveBeenCalledWith({ status: "inactive" });
    expect(mocks.eq).toHaveBeenCalledWith("status", "active");
  });
});
