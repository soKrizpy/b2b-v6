import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { createQuizFeedbackToken, isQuizFeedbackCurrent, verifyQuizFeedbackToken } from "./quiz";

describe("Quiz feedback progression token", () => {
  it("rejects feedback from an older published question even when it was previously marked correct", () => {
    const currentQuestion = {
      options: [
        "Hapus semua sprite di proyek lalu mulai ulang dari awal",
        "Ubah nama panggung menjadi nama sprite Bola",
        "Tekan tombol stop dua kali berturut-turut tanpa jeda",
        "Pilih sprite Bola lalu susun skrip di area skrip",
      ],
      answer_index: 3,
      explanation: "Pilih sprite Bola terlebih dahulu agar skrip dipasang pada sprite tersebut.",
    };
    const staleFeedback = {
      isCorrect: true,
      correctAnswer: "Agar program menjalankan aksi sesuai alur yang dirancang",
      explanation: "Urutan blok menentukan urutan aksi yang dilakukan oleh skrip.",
    };

    expect(isQuizFeedbackCurrent(staleFeedback, currentQuestion, 0)).toBe(false);
    expect(isQuizFeedbackCurrent({
      isCorrect: true,
      correctAnswer: currentQuestion.options[3],
      explanation: currentQuestion.explanation,
    }, currentQuestion, 3)).toBe(true);
  });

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
    const token = createQuizFeedbackToken("student-1", 28, 0, 0, "quiz-v1");
    expect(verifyQuizFeedbackToken(token, "student-1", 28, 0, 0, "quiz-v1")).toBe(true);
    expect(verifyQuizFeedbackToken(token, "student-1", 28, 0, 1, "quiz-v1")).toBe(false);
    expect(verifyQuizFeedbackToken(token, "student-2", 28, 0, 0, "quiz-v1")).toBe(false);
    expect(verifyQuizFeedbackToken(token, "student-1", 29, 0, 0, "quiz-v1")).toBe(false);
    expect(verifyQuizFeedbackToken(token, "student-1", 28, 1, 0, "quiz-v1")).toBe(false);
    expect(verifyQuizFeedbackToken(token, "student-1", 28, 0, 0, "quiz-v2")).toBe(false);
  });

  it("rejects tampered tokens", () => {
    process.env.SUPABASE_SECRET_KEY = "test-only-signing-secret";
    const token = createQuizFeedbackToken("student-1", 28, 0, 0, "quiz-v1");
    expect(verifyQuizFeedbackToken(token + "x", "student-1", 28, 0, 0, "quiz-v1")).toBe(false);
  });

  it("fails closed when no server signing key is configured", () => {
    delete process.env.SUPABASE_SECRET_KEY;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    expect(() => createQuizFeedbackToken("student-1", 28, 0, 0, "quiz-v1")).toThrow(/signing key/i);
  });
});
