import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(), requireStudent: vi.fn(), released: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
}));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireStudent: mocks.requireStudent,
  AuthorizationError: class AuthorizationError extends Error { status: number; constructor(status = 403) { super("Not authorized"); this.status = status; } },
}));
vi.mock("@/lib/lesson-engine/student", () => ({ getReleasedTopicIdsForTopic: mocks.released }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));

const context = { params: Promise.resolve({ topicId: "28" }) };
const request = (body: unknown) => new Request("https://preview.example.test/api/student/lessons/28/submission", {
  method: "POST", headers: { origin: "https://preview.example.test", "content-type": "application/json" }, body: JSON.stringify(body),
});
function makeQuery(data: unknown) {
  const query: any = { select: () => query, eq: () => query, then: (resolve: (value: unknown) => unknown) => Promise.resolve(resolve({ data, error: null })) };
  return query;
}

describe("Student project submission endpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-a" } });
    mocks.released.mockResolvedValue([28]);
    const rpc = vi.fn().mockResolvedValue({ data: { success: true, version: 2, submission_version_id: "223e4567-e89b-42d3-a456-426614174000" }, error: null });
    mocks.createSupabaseAdminClient.mockReturnValue({
      from: () => makeQuery([
        { stage_key: "brief", status: "completed" }, { stage_key: "materials", status: "completed" },
        { stage_key: "practice", status: "completed" }, { stage_key: "check", status: "completed" },
        { stage_key: "challenge", status: "skipped" },
      ]),
      rpc,
    });
  });

  it("rejects an empty project", async () => {
    const response = await POST(request({ submissionUrl: "", submissionNote: "" }), context);
    expect(response.status).toBe(400);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("requires the project topic to be released to the student", async () => {
    mocks.released.mockResolvedValue([]);
    const response = await POST(request({ submissionNote: "My project" }), context);
    expect(response.status).toBe(404);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("persists the next version and returns its immutable version id", async () => {
    const response = await POST(request({ submissionUrl: "https://scratch.mit.edu/projects/123", submissionNote: "Revisi kedua" }), context);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body).toMatchObject({ success: true, version: 2, resubmitted: true, submissionVersionId: "223e4567-e89b-42d3-a456-426614174000" });
  });
});

describe("Student project submission error mapping", () => {
  function withRpcError(message: string, code?: string) {
    const rpc = vi.fn().mockResolvedValue({ data: null, error: { message, code } });
    mocks.createSupabaseAdminClient.mockReturnValue({
      from: () => makeQuery([
        { stage_key: "brief", status: "completed" }, { stage_key: "materials", status: "completed" },
        { stage_key: "practice", status: "completed" }, { stage_key: "check", status: "completed" },
        { stage_key: "challenge", status: "skipped" },
      ]),
      rpc,
    });
  }
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-a" } });
    mocks.released.mockResolvedValue([28]);
  });

  it("returns 400 for invalid project input from the database", async () => {
    withRpcError("Invalid project URL");
    const response = await POST(request({ submissionUrl: "https://scratch.mit.edu/projects/1", submissionNote: "x" }), context);
    expect(response.status).toBe(400);
  });

  it("returns 409 when the topic is not published, not a server error", async () => {
    withRpcError("Topic is not published");
    const response = await POST(request({ submissionNote: "x" }), context);
    expect(response.status).toBe(409);
    expect((await response.json()).error).toBe("Topik ini belum diterbitkan.");
  });

  it("returns 403 when the database reports the topic was not released to this student", async () => {
    withRpcError("Topic has not been released to this student");
    const response = await POST(request({ submissionNote: "x" }), context);
    expect(response.status).toBe(403);
  });

  it("returns 409 when stages are incomplete at the database layer", async () => {
    withRpcError("Required lesson stages are incomplete");
    const response = await POST(request({ submissionNote: "x" }), context);
    expect(response.status).toBe(409);
  });

  it("keeps a revision-rule rejection as 409", async () => {
    withRpcError("A revision can only be submitted after a tutor requests changes");
    const response = await POST(request({ submissionNote: "x" }), context);
    expect(response.status).toBe(409);
  });

  it("returns 503 with a safe message for unknown database failures and does not leak detail", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    withRpcError("relation \"public.secret_table\" does not exist", "42P01");
    const response = await POST(request({ submissionNote: "x" }), context);
    const body = await response.json();
    expect(response.status).toBe(503);
    expect(JSON.stringify(body)).not.toContain("secret_table");
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
