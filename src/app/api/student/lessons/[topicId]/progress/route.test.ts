import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";
import { getReleasedBeginToScratchTopicIds } from "@/lib/lesson-engine/student";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireStudent: vi.fn(),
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
vi.mock("@/lib/lesson-engine/student", () => ({
  getReleasedBeginToScratchTopicIds: vi.fn(),
  LESSON_STAGE_KEYS: ["brief", "materials", "practice", "check", "challenge", "submission"],
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));

const context = { params: Promise.resolve({ topicId: "28" }) };
function request(body?: string, contentType = "application/json") {
  return new Request("https://preview.example.test/api/student/lessons/28/progress", {
    method: "POST",
    headers: contentType ? { "content-type": contentType, origin: "https://preview.example.test" } : {},
    body,
  });
}

describe("POST student lesson progress route negative cases", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-a" } });
    vi.mocked(getReleasedBeginToScratchTopicIds).mockResolvedValue([28]);
  });

  it("rejects cross-origin requests before authentication", async () => {
    mocks.sameOrigin.mockReturnValue(false);

    const response = await POST(request(JSON.stringify({ stageKey: "brief", status: "completed" })), context);

    expect(response.status).toBe(403);
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("rejects a non-JSON request before authentication", async () => {
    const response = await POST(request("stageKey=brief", "text/plain"), context);

    expect(response.status).toBe(415);
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON before database access", async () => {
    const response = await POST(request("{"), context);

    expect(response.status).toBe(400);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("requires all three open-ended Check Understanding answers before completion", async () => {
    const response = await POST(request(JSON.stringify({ stageKey: "check", status: "completed", checkAnswers: ["Jawaban 1", " ", "Jawaban 3"] })), context);
    expect(response.status).toBe(400);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("rejects Check Understanding completion without saved answers", async () => {
    const response = await POST(request(JSON.stringify({ stageKey: "check", status: "completed" })), context);
    expect(response.status).toBe(400);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });


  it("writes progress to operational tables when the rollout flag is enabled", async () => {
    vi.stubEnv("LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED", "true");
    const query = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      upsert: vi.fn().mockReturnThis(),
      then: (resolve: (value: { data: unknown[]; error: null }) => unknown) =>
        Promise.resolve(resolve({ data: [], error: null })),
    };
    const from = vi.fn().mockReturnValue(query);
    mocks.createSupabaseAdminClient.mockReturnValue({ from });

    const response = await POST(
      request(JSON.stringify({ stageKey: "brief", status: "completed" })),
      context,
    );

    expect(response.status).toBe(200);
    expect(from).toHaveBeenCalledWith("lesson_engine_student_topic_stage_progress");
    expect(query.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        student_id: "student-a",
        topic_id: 28,
        stage_key: "brief",
        status: "completed",
      }),
      { onConflict: "student_id,topic_id,stage_key" },
    );
    vi.unstubAllEnvs();
  });

  it("rejects invalid topic identifiers before database access", async () => {
    const response = await POST(request(JSON.stringify({ stageKey: "brief", status: "completed" })), {
      params: Promise.resolve({ topicId: "0" }),
    });

    expect(response.status).toBe(400);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });
});
