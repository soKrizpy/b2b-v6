import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireStudent: vi.fn(),
  getStudentQuizData: vi.fn(),
  getQuizAttemptSnapshot: vi.fn(),
  rpc: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({
  isSameOriginRequest: mocks.sameOrigin,
}));
vi.mock("@/lib/auth/require-admin", () => ({
  requireStudent: mocks.requireStudent,
  AuthorizationError: class AuthorizationError extends Error {
    status: number;
    constructor(status = 403) {
      super("Not authorized");
      this.status = status;
    }
  },
}));
vi.mock("@/lib/lesson-engine/quiz", () => ({
  getStudentQuizData: mocks.getStudentQuizData,
  getQuizAttemptSnapshot: mocks.getQuizAttemptSnapshot,
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));

function request(body?: string, contentType = "application/json") {
  return new Request("https://preview.example.test/api/student/lessons/28/quiz/attempts", {
    method: "POST",
    headers: contentType ? { "content-type": contentType, origin: "https://preview.example.test" } : {},
    body,
  });
}

const context = { params: Promise.resolve({ topicId: "28" }) };

describe("POST student Quiz attempts route negative cases", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-a" } });
    mocks.getStudentQuizData.mockResolvedValue({ attemptCount: 0 });
    mocks.createSupabaseAdminClient.mockReturnValue({
      rpc: mocks.rpc,
    });
  });

  it("rejects cross-origin requests before authentication or database access", async () => {
    mocks.sameOrigin.mockReturnValue(false);

    const response = await POST(request(JSON.stringify({ answers: [0, 1, 2, 3, 0] })), context);

    expect(response.status).toBe(403);
    expect(mocks.requireStudent).not.toHaveBeenCalled();
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("rejects a non-JSON request before authentication", async () => {
    const response = await POST(request("answers=0,1,2,3,0", "text/plain"), context);

    expect(response.status).toBe(415);
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON without calling the scoring RPC", async () => {
    const response = await POST(request("{"), context);

    expect(response.status).toBe(400);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("rejects an incomplete answer set", async () => {
    const response = await POST(request(JSON.stringify({ answers: [0, 1, 2, 3] })), context);

    expect(response.status).toBe(400);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("rejects answer indexes outside the four-option range", async () => {
    const response = await POST(request(JSON.stringify({ answers: [0, 1, 2, 3, 4] })), context);

    expect(response.status).toBe(400);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("blocks a third attempt before the database write", async () => {
    mocks.getStudentQuizData.mockResolvedValue({ attemptCount: 2 });

    const response = await POST(request(JSON.stringify({ answers: [0, 1, 2, 3, 0] })), context);

    expect(response.status).toBe(409);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});
