import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(), requireTeacher: vi.fn(), createSupabaseAdminClient: vi.fn(),
}));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireTeacher: mocks.requireTeacher,
  AuthorizationError: class AuthorizationError extends Error {
    status: number;
    constructor(status = 403) { super("Not authorized"); this.status = status; }
  },
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));

const studentId = "123e4567-e89b-42d3-a456-426614174000";
const versionId = "223e4567-e89b-42d3-a456-426614174000";
const context = { params: Promise.resolve({ meetingId: "101", studentId }) };
const request = (body: unknown) => new Request("https://preview.example.test/api/tutor/reports/101/student/review", {
  method: "POST", headers: { origin: "https://preview.example.test", "content-type": "application/json" },
  body: JSON.stringify(body),
});

function setup(options: { meeting?: unknown; rpcError?: string } = {}) {
  const rpc = vi.fn().mockResolvedValue(options.rpcError
    ? { data: null, error: { message: options.rpcError } }
    : { data: { success: true, decision: "revision_requested" }, error: null });
  const query: any = {
    select: () => query, eq: () => query, is: () => query,
    maybeSingle: vi.fn().mockResolvedValue({
      data: options.meeting === undefined ? { id: 101, topic_id: 28 } : options.meeting,
      error: null,
    }),
  };
  mocks.createSupabaseAdminClient.mockReturnValue({ from: () => query, rpc });
  return { rpc, query };
}

describe("Tutor project review endpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireTeacher.mockResolvedValue({ user: { id: "tutor-a" } });
  });

  it("rejects cross-origin requests before authentication", async () => {
    mocks.sameOrigin.mockReturnValue(false);
    const response = await POST(request({}), context);
    expect(response.status).toBe(403);
    expect(mocks.requireTeacher).not.toHaveBeenCalled();
  });

  it("requires a Tutor-owned module meeting", async () => {
    setup({ meeting: null });
    const response = await POST(request({
      submissionVersionId: versionId, decision: "approved", feedback: "Karya sudah sesuai.",
    }), context);
    expect(response.status).toBe(404);
  });

  it("requires an allowed decision and constructive feedback", async () => {
    const { rpc } = setup();
    const response = await POST(request({
      submissionVersionId: versionId, decision: "approved", feedback: "ok",
    }), context);
    expect(response.status).toBe(400);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("persists a revision request using the transactional RPC", async () => {
    const { rpc, query } = setup();
    const response = await POST(request({
      submissionVersionId: versionId, decision: "revision_requested",
      feedback: "Coba perbaiki urutan blok agar karakter berhenti tepat di garis akhir.",
    }), context);
    expect(response.status).toBe(200);
    expect(query.maybeSingle).toHaveBeenCalledOnce();
    expect(rpc).toHaveBeenCalledWith("stage4_test_review_project", expect.objectContaining({
      p_tutor_id: "tutor-a", p_meeting_id: 101, p_student_id: studentId,
      p_topic_id: 28, p_submission_version_id: versionId, p_decision: "revision_requested",
    }));
  });

  it("returns conflict when the session report has not been submitted", async () => {
    const { rpc } = setup({ rpcError: "Submit the tutor session report before reviewing the project" });
    const response = await POST(request({
      submissionVersionId: versionId, decision: "approved", feedback: "Karya sudah sesuai tujuan.",
    }), context);
    expect(response.status).toBe(409);
    expect(rpc).toHaveBeenCalledOnce();
  });

  it("returns conflict when a submission version has already been reviewed", async () => {
    setup({ rpcError: "This submission version has already been reviewed" });
    const response = await POST(request({
      submissionVersionId: versionId, decision: "approved", feedback: "Karya sudah sesuai tujuan.",
    }), context);
    expect(response.status).toBe(409);
  });
});
