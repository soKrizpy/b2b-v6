import { beforeEach, describe, expect, it, vi } from "vitest";
import { DELETE } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireAdmin: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
}));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mocks.requireAdmin,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));

const context = { params: Promise.resolve({ moduleId: "11" }) };
const request = () => new Request("https://preview.example.test/api/admin/modules/11", {
  method: "DELETE", headers: { origin: "https://preview.example.test" },
});

function setupDatabase({ used = false } = {}) {
  const update = vi.fn();
  const remove = vi.fn();
  const from = vi.fn((table: string) => {
    const query: Record<string, any> = {};
    for (const method of ["select", "eq", "update", "delete"]) {
      query[method] = vi.fn((...args: unknown[]) => {
        if (method === "update") update(args[0]);
        if (method === "delete") remove();
        return query;
      });
    }
    query.maybeSingle = vi.fn().mockResolvedValue({
      data: table === "modules" ? { id: 11, title: "Begin to Scratch", is_active: true } : null,
      error: null,
    });
    query.then = (resolve: (value: unknown) => unknown) => Promise.resolve({
      count: used && table === "topics" ? 16 : 0,
      error: null,
    }).then(resolve);
    return query;
  });
  mocks.createSupabaseAdminClient.mockReturnValue({ from });
  return { from, update, remove };
}

describe("DELETE Admin module", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
  });

  it("rejects cross-origin requests", async () => {
    mocks.sameOrigin.mockReturnValue(false);
    const response = await DELETE(request(), context);
    expect(response.status).toBe(403);
    expect(mocks.requireAdmin).not.toHaveBeenCalled();
  });

  it("archives a module with topics or other references", async () => {
    const { update, remove } = setupDatabase({ used: true });
    const response = await DELETE(request(), context);
    expect(response.status).toBe(200);
    expect((await response.json()).action).toBe("archived");
    expect(update).toHaveBeenCalledWith({ is_active: false });
    expect(remove).not.toHaveBeenCalled();
  });

  it("permanently deletes only an empty unreferenced module", async () => {
    const { update, remove } = setupDatabase();
    const response = await DELETE(request(), context);
    expect(response.status).toBe(200);
    expect((await response.json()).action).toBe("deleted");
    expect(remove).toHaveBeenCalled();
    expect(update).not.toHaveBeenCalled();
  });
});
