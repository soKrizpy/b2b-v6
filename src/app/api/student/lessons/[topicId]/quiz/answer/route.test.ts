import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const mocks = vi.hoisted(() => ({
  sameOrigin: vi.fn(),
  requireStudent: vi.fn(),
  getStudentQuizAnswerFeedback: vi.fn(),
}));

vi.mock("@/lib/security/request-origin", () => ({ isSameOriginRequest: mocks.sameOrigin }));
vi.mock("@/lib/auth/require-admin", () => ({
  requireStudent: mocks.requireStudent,
  AuthorizationError: class AuthorizationError extends Error {
    status: number;
    constructor(status = 403) { super("Not authorized"); this.status = status; }
  },
}));
vi.mock("@/lib/lesson-engine/quiz", () => ({
  getStudentQuizAnswerFeedback: mocks.getStudentQuizAnswerFeedback,
}));

function request(body: unknown, contentType = "application/json") {
  return new Request("https://preview.example.test/api/student/lessons/28/quiz/answer", {
    method: "POST",
    headers: { "content-type": contentType, origin: "https://preview.example.test" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}
const context = { params: Promise.resolve({ topicId: "28" }) };

describe("POST student Quiz single-answer feedback", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.sameOrigin.mockReturnValue(true);
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-a" } });
    mocks.getStudentQuizAnswerFeedback.mockResolvedValue({
      isCorrect: false, correctAnswer: "B", explanation: "Penjelasan singkat.", nextToken: "next-token",
    });
  });

  it("returns feedback for only the submitted question", async () => {
    const response = await POST(request({ questionIndex: 0, answerIndex: 1, feedbackToken: "signed-token" }), context);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.feedback).toEqual({
      isCorrect: false, correctAnswer: "B", explanation: "Penjelasan singkat.", nextToken: "next-token",
    });
    expect(mocks.getStudentQuizAnswerFeedback).toHaveBeenCalledWith("student-a", 28, 0, 1, "signed-token");
  });

  it("rejects an invalid question or answer index", async () => {
    const response = await POST(request({ questionIndex: 5, answerIndex: 4, feedbackToken: "signed-token" }), context);
    expect(response.status).toBe(400);
    expect(mocks.getStudentQuizAnswerFeedback).not.toHaveBeenCalled();
  });

  it("rejects cross-origin requests", async () => {
    mocks.sameOrigin.mockReturnValue(false);
    const response = await POST(request({ questionIndex: 0, answerIndex: 1 }), context);
    expect(response.status).toBe(403);
    expect(mocks.requireStudent).not.toHaveBeenCalled();
  });

  it("does not return feedback when the quiz is unavailable", async () => {
    mocks.getStudentQuizAnswerFeedback.mockResolvedValue(null);
    const response = await POST(request({ questionIndex: 0, answerIndex: 1, feedbackToken: "signed-token" }), context);
    expect(response.status).toBe(409);
  });
});
