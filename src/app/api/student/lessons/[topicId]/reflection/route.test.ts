import { beforeEach, describe, expect, it, vi } from "vitest";
import { PUT } from "./route";
import { getReleasedTopicIdsForTopic } from "@/lib/lesson-engine/student";

const mocks = vi.hoisted(() => ({ sameOrigin: vi.fn(), requireStudent: vi.fn(), createSupabaseAdminClient: vi.fn(), upsert: vi.fn() }));
vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireStudent: mocks.requireStudent,
  AuthorizationError: class AuthorizationError extends Error { status: number; constructor(status = 403) { super("Not authorized"); this.status = status; } },
}));
vi.mock("@/lib/lesson-engine/student", () => ({ getReleasedTopicIdsForTopic: vi.fn() }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));

const context = { params: Promise.resolve({ topicId: "29" }) };
function request(body: unknown) {
  return new Request("https://preview.example.test/api/student/lessons/29/reflection", {
    method: "PUT", headers: { "content-type": "application/json", origin: "https://preview.example.test" }, body: JSON.stringify(body),
  });
}
describe("PUT student topic reflection", () => {
  beforeEach(() => {
    vi.clearAllMocks(); vi.stubEnv("LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED", "true");
    mocks.sameOrigin.mockReturnValue(true); mocks.requireStudent.mockResolvedValue({ user: { id: "student-a" } });
    vi.mocked(getReleasedTopicIdsForTopic).mockResolvedValue([29]); mocks.upsert.mockResolvedValue({ error: null });
    mocks.createSupabaseAdminClient.mockReturnValue({ from: vi.fn(() => ({ upsert: mocks.upsert })) });
  });
  it("saves all answers against the authenticated student, never a client-supplied student ID", async () => {
    const response = await PUT(request({ learnedToday: "Aku belajar sprite.", favoritePart: "Membuatnya bergerak.", difficultPart: "", studentId: "student-b" }), context);
    expect(response.status).toBe(200);
    expect(mocks.upsert).toHaveBeenCalledWith(expect.objectContaining({
      student_id: "student-a", topic_id: 29, learned_today: "Aku belajar sprite.", favorite_part: "Membuatnya bergerak.", difficult_part: "",
    }), { onConflict: "student_id,topic_id" });
    expect(JSON.stringify(mocks.upsert.mock.calls[0][0])).not.toContain("student-b");
    vi.unstubAllEnvs();
  });
  it("rejects answers above 2,000 characters before database access", async () => {
    const response = await PUT(request({ learnedToday: "x".repeat(2001), favoritePart: "", difficultPart: "" }), context);
    expect(response.status).toBe(400); expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled(); vi.unstubAllEnvs();
  });
  it("rejects a topic not released to the signed-in student", async () => {
    vi.mocked(getReleasedTopicIdsForTopic).mockResolvedValue([]);
    const response = await PUT(request({ learnedToday: "", favoritePart: "", difficultPart: "" }), context);
    expect(response.status).toBe(404); expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled(); vi.unstubAllEnvs();
  });
  it("does not write when the operational schema is unavailable", async () => {
    vi.stubEnv("LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED", "false");
    const response = await PUT(request({ learnedToday: "", favoritePart: "", difficultPart: "" }), context);
    expect(response.status).toBe(503); expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled(); vi.unstubAllEnvs();
  });
});
