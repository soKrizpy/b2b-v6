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

const context = { params: Promise.resolve({ topicId: "28" }) };
const request = () => new Request("https://preview.example.test/api/admin/lessons/28", {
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
      data: table === "topics" ? { id: 28, module_id: 11, title: "Topik 1", status: "published" } : null,
      error: null,
    });
    query.then = (resolve: (value: unknown) => unknown) => Promise.resolve({
      count: used && table === "lesson_engine_topic_release_events" ? 1 : 0,
      error: null,
    }).then(resolve);
    return query;
  });
  mocks.createSupabaseAdminClient.mockReturnValue({ from });
  return { from, update, remove };
}

describe("DELETE Admin lesson topic", () => {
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

  it("archives a topic with learning history instead of deleting it", async () => {
    const { update, remove } = setupDatabase({ used: true });
    const response = await DELETE(request(), context);
    expect(response.status).toBe(200);
    expect((await response.json()).action).toBe("archived");
    expect(update).toHaveBeenCalledWith({ status: "archived" });
    expect(remove).not.toHaveBeenCalled();
  });

  it("permanently deletes only an unreferenced topic", async () => {
    const { update, remove } = setupDatabase();
    const response = await DELETE(request(), context);
    expect(response.status).toBe(200);
    expect((await response.json()).action).toBe("deleted");
    expect(remove).toHaveBeenCalled();
    expect(update).not.toHaveBeenCalled();
  });
});
