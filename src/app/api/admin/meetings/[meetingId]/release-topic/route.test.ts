import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireAdmin: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
  operational: vi.fn(),
}));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mocks.requireAdmin,
  AuthorizationError: class AuthorizationError extends Error { status = 403; },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));
vi.mock("@/lib/lesson-engine/storage", () => ({ isOperationalLessonEngineEnabled: mocks.operational }));

const context = { params: Promise.resolve({ meetingId: "101" }) };
const request = () => new Request("https://preview.example.test/api/admin/meetings/101/release-topic", {
  method: "POST",
  headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify({}),
});

function setupDatabase({ attendees = ["student-a", "student-b"], active = ["student-a"] } = {}) {
  const upsert = vi.fn().mockResolvedValue({ error: null });
  const from = vi.fn((table: string) => {
    const query: Record<string, any> = {};
    for (const method of ["select", "eq", "is", "not", "in"]) query[method] = vi.fn(() => query);
    query.maybeSingle = vi.fn().mockResolvedValue({
      data: table === "meetings" ? { id: 101, module_id: 29, topic_id: 28, completion_status: "scheduled" }
        : table === "topics" ? { id: 28, module_id: 29 }
          : table === "modules" ? { id: 29, is_active: true } : null,
      error: null,
    });
    query.then = (resolve: (value: unknown) => unknown) => Promise.resolve({
      data: table === "meeting_students" ? attendees.map(student_id => ({ student_id }))
        : table === "student_modules" ? active.map(student_id => ({ student_id })) : [],
      error: null,
    }).then(resolve);
    query.upsert = upsert;
    return query;
  });
  mocks.createSupabaseAdminClient.mockReturnValue({ from });
  return { from, upsert };
}

describe("POST Admin meeting topic release", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireAdmin.mockResolvedValue({ user: { id: "admin-1" } });
    mocks.operational.mockReturnValue(false);
  });

  it("rejects cross-origin requests", async () => {
    mocks.sameOrigin.mockReturnValue(false);
    const response = await POST(request(), context);
    expect(response.status).toBe(403);
    expect(mocks.requireAdmin).not.toHaveBeenCalled();
  });

  it("releases only active-enrolled attendees using a meeting-scoped idempotent write", async () => {
    const { from, upsert } = setupDatabase();
    const response = await POST(request(), context);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.releasedStudents).toBe(1);
    expect(from).toHaveBeenCalledWith("meeting_students");
    expect(from).toHaveBeenCalledWith("student_modules");
    expect(upsert).toHaveBeenCalledWith([expect.objectContaining({
      student_id: "student-a", topic_id: 28, release_source: "meeting",
      source_ref: "meeting:101", released_by: "admin-1",
    })], { onConflict: "student_id,topic_id,release_source,source_ref", ignoreDuplicates: true });
  });

  it("does not write release events when no attendees have active enrollment", async () => {
    const { upsert } = setupDatabase({ active: [] });
    const response = await POST(request(), context);
    expect(response.status).toBe(200);
    expect((await response.json()).releasedStudents).toBe(0);
    expect(upsert).not.toHaveBeenCalled();
  });
});
