import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireStudent: vi.fn(),
  getStudentFinalBoss: vi.fn(),
  createSupabaseAdminClient: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireStudent: mocks.requireStudent,
  AuthorizationError: class AuthorizationError extends Error {
    status: number;
    constructor(status = 403) { super("Not authorized"); this.status = status; }
  },
}));
vi.mock("@/lib/lesson-engine/final-boss", () => ({
  getStudentFinalBoss: mocks.getStudentFinalBoss,
  SCRATCH_BEGINNER_ASSESSMENT_ID: 2,
  FINAL_BOSS_QUESTION_COUNT: 20,
}));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: mocks.createSupabaseAdminClient }));

const questions = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  questionText: `Question ${index + 1}`,
  options: ["A", "B", "C", "D"] as [string, string, string, string],
}));
const emptyAttempts: never[] = [];
const answers = Array(20).fill(0);

function request(body: unknown = { answers }, contentType = "application/json") {
  return new Request("https://preview.example.test/api/student/lessons/final-boss/attempts", {
    method: "POST",
    headers: { origin: "https://preview.example.test", "content-type": contentType },
    body: JSON.stringify(body),
  });
}

function setupDatabase(options: { keyError?: boolean; saveError?: { code?: string } | null } = {}) {
  const insert = vi.fn(() => query);
  const single = vi.fn().mockResolvedValue({
    data: {
      attempt_number: 1, score: 100, best_score: 100, correct_count: 20,
      submitted_at: "2026-12-08T10:00:00.000Z",
    },
    error: options.saveError ?? null,
  });
  const query: Record<string, any> = {};
  query.select = vi.fn(() => query);
  query.eq = vi.fn(() => query);
  query.order = vi.fn().mockResolvedValue({
    data: options.keyError ? null : Array.from({ length: 20 }, (_, index) => ({ id: index + 1, correct_option: "A" })),
    error: options.keyError ? new Error("read failed") : null,
  });
  query.insert = insert;
  query.single = single;
  mocks.createSupabaseAdminClient.mockReturnValue({ from: vi.fn(() => query) });
  return { insert, single };
}

describe("POST Final Boss attempts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-a" } });
    mocks.getStudentFinalBoss.mockResolvedValue({ unlocked: true, assessmentId: 2, questions, attempts: emptyAttempts });
  });

  it("rejects cross-origin requests before authentication", async () => {
    mocks.sameOrigin.mockReturnValue(false);
    const response = await POST(request());
    expect(response.status).toBe(403);
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("rejects non-JSON requests", async () => {
    const response = await POST(request({ answers }, "text/plain"));
    expect(response.status).toBe(415);
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("rejects incomplete and out-of-range answers before database writes", async () => {
    const incomplete = await POST(request({ answers: answers.slice(1) }));
    const invalid = await POST(request({ answers: [...answers.slice(1), 4] }));
    expect(incomplete.status).toBe(400);
    expect(invalid.status).toBe(400);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("requires the server-computed Final Boss gate", async () => {
    mocks.getStudentFinalBoss.mockResolvedValue({ unlocked: false, questions: [], attempts: [] });
    const response = await POST(request());
    expect(response.status).toBe(403);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("blocks a third attempt before reading or writing the answer key", async () => {
    mocks.getStudentFinalBoss.mockResolvedValue({
      unlocked: true, assessmentId: 2, questions, attempts: [{}, {}],
    });
    const response = await POST(request());
    expect(response.status).toBe(409);
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();
  });

  it("scores on the server and stores only the selected answer letters", async () => {
    const { insert } = setupDatabase();
    const response = await POST(request());
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body).toMatchObject({ success: true, attemptNumber: 1, score: 100, bestScore: 100, correctCount: 20 });
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({
      student_id: "student-a",
      assessment_id: 2,
      attempt_number: 1,
      score: 100,
      best_score: 100,
      total_questions: 20,
      correct_count: 20,
      answers: Object.fromEntries(Array.from({ length: 20 }, (_, index) => [String(index + 1), "A"])),
    }));
    expect(body).not.toHaveProperty("answers");
  });

  it("returns conflict when a concurrent submission already claimed the attempt number", async () => {
    setupDatabase({ saveError: { code: "23505" } });
    const response = await POST(request());
    expect(response.status).toBe(409);
  });

  it("fails closed when the answer key cannot be loaded", async () => {
    setupDatabase({ keyError: true });
    const response = await POST(request());
    expect(response.status).toBe(503);
  });
});
