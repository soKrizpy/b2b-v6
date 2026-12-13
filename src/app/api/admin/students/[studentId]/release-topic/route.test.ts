import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(), requireAdmin: vi.fn(), createSupabaseAdminClient: vi.fn(), operational: vi.fn(),
}));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mocks.requireAdmin,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));
vi.mock("@/lib/lesson-engine/storage", () => ({ isOperationalLessonEngineEnabled: mocks.operational }));

const studentId = "11111111-1111-4111-8111-111111111111";
const context = { params: Promise.resolve({ studentId }) };
const makeRequest = (body: unknown = { topicId: 28 }) => new Request("https://preview.example.test/api/admin/students/test/release-topic", {
  method: "POST", headers: { origin: "https://preview.example.test", "content-type": "application/json" }, body: JSON.stringify(body),
});
function setup({ student = true, topic = true, module = true, enrollment = true } = {}) {
  const upsert = vi.fn().mockResolvedValue({ error: null });
  const from = vi.fn((table: string) => {
    const query: Record<string, any> = {};
    for (const method of ["select", "eq", "not"]) query[method] = vi.fn(() => query);
    query.maybeSingle = vi.fn().mockResolvedValue({
      data: table === "profiles" ? (student ? { id: studentId, role: "student" } : null)
        : table === "topics" ? (topic ? { id: 28, module_id: 29, title: "Animasi" } : null)
          : table === "modules" ? (module ? { id: 29, is_active: true } : null)
            : table === "student_modules" ? (enrollment ? { student_id: studentId } : null) : null,
      error: null,
    });
    query.upsert = upsert;
    return query;
  });
  mocks.createSupabaseAdminClient.mockReturnValue({ from });
  return { from, upsert };
}
describe("POST Admin student topic release", () => {
  beforeEach(() => {
    vi.clearAllMocks(); mocks.sameOrigin.mockReturnValue(true);
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } }); mocks.operational.mockReturnValue(false);
  });
  it("rejects cross-origin requests before authentication", async () => {
    mocks.sameOrigin.mockReturnValue(false);
    expect((await POST(makeRequest(), context)).status).toBe(403);
    expect(mocks.requireAdmin).not.toHaveBeenCalled();
  });
  it("writes a stable, idempotent Admin release for an active module enrollment", async () => {
    const { from, upsert } = setup();
    const response = await POST(makeRequest(), context);
    expect(response.status).toBe(200);
    expect((await response.json()).success).toBe(true);
    expect(from).toHaveBeenCalledWith("profiles");
    expect(from).toHaveBeenCalledWith("topics");
    expect(upsert).toHaveBeenCalledWith(expect.objectContaining({
      student_id: studentId, topic_id: 28, release_source: "admin_release",
      source_ref: `admin:${studentId}:28`, released_by: "admin-1",
    }), { onConflict: "student_id,topic_id,release_source,source_ref", ignoreDuplicates: true });
  });
  it("rejects an unpublished or missing topic", async () => {
    const { upsert } = setup({ topic: false });
    expect((await POST(makeRequest(), context)).status).toBe(404);
    expect(upsert).not.toHaveBeenCalled();
  });
  it("rejects a paused module or inactive student enrollment", async () => {
    setup({ module: false });
    expect((await POST(makeRequest(), context)).status).toBe(409);
    setup({ enrollment: false });
    expect((await POST(makeRequest(), context)).status).toBe(409);
  });
});
