import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { createQuizFeedbackToken, verifyQuizFeedbackToken } from "./quiz";

describe("Quiz feedback progression token", () => {
  const originalSecret = process.env.SUPABASE_SECRET_KEY;
  const originalServiceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

  afterEach(() => {
    if (originalSecret === undefined) delete process.env.SUPABASE_SECRET_KEY;
    else process.env.SUPABASE_SECRET_KEY = originalSecret;
    if (originalServiceRole === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    else process.env.SUPABASE_SERVICE_ROLE_KEY = originalServiceRole;
  });

  it("binds a token to one student, topic, attempt and question", () => {
    process.env.SUPABASE_SECRET_KEY = "test-only-signing-secret";
    const token = createQuizFeedbackToken("student-1", 28, 0, 0);
    expect(verifyQuizFeedbackToken(token, "student-1", 28, 0, 0)).toBe(true);
    expect(verifyQuizFeedbackToken(token, "student-1", 28, 0, 1)).toBe(false);
    expect(verifyQuizFeedbackToken(token, "student-2", 28, 0, 0)).toBe(false);
    expect(verifyQuizFeedbackToken(token, "student-1", 29, 0, 0)).toBe(false);
    expect(verifyQuizFeedbackToken(token, "student-1", 28, 1, 0)).toBe(false);
  });

  it("rejects tampered tokens", () => {
    process.env.SUPABASE_SECRET_KEY = "test-only-signing-secret";
    const token = createQuizFeedbackToken("student-1", 28, 0, 0);
    expect(verifyQuizFeedbackToken(token + "x", "student-1", 28, 0, 0)).toBe(false);
  });

  it("fails closed when no server signing key is configured", () => {
    delete process.env.SUPABASE_SECRET_KEY;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    expect(() => createQuizFeedbackToken("student-1", 28, 0, 0)).toThrow(/signing key/i);
  });
});
