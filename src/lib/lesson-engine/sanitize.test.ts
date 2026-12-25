import { describe, expect, it } from "vitest";
import { removeLessonAnswerKeys, sanitizeStudentLessonContent } from "./sanitize";

describe("student lesson answer-key sanitization", () => {
  it("removes answer-key fields recursively without removing lesson instructions", () => {
    const input = {
      learningPath: [{
        title: "Latihan", options: ["A", "B"], correctOption: 1,
        nested: { answer_index: 0, explanation: "Tetap boleh ditampilkan jika memang materi." },
      }],
      challenge: [{ prompt: "Coba lagi", correct_answer: "rahasia" }],
    };
    expect(removeLessonAnswerKeys(input)).toEqual({
      learningPath: [{ title: "Latihan", options: ["A", "B"], nested: { explanation: "Tetap boleh ditampilkan jika memang materi." } }],
      challenge: [{ prompt: "Coba lagi" }],
    });
  });

  it("returns only student-safe fields and strips answer keys from a manual project", () => {
    expect(sanitizeStudentLessonContent({
      learningPath: [{ title: "Materi", answerIndex: 2 }],
      challenge: [{ title: "Tantangan", correctAnswer: "secret" }],
      project: { title: "Game", description: "Buat game", instructions: "Langkah", correct_answer: "private" },
      estimatedDurationMinutes: 30, quiz: [{ answer_index: 3 }], internalNotes: "not for students",
      formativeCheck: {
        question: "Apa fungsi Designer?",
        options: [{ id: "A", label: "Tampilan" }, { id: "B", label: "Logika" }],
        correctOption: "A", correctFeedback: "Betul", incorrectFeedback: "Coba lagi",
        internalNotes: "must not be exposed",
      },
    })).toEqual({
      learningPath: [{ title: "Materi" }],
      challenge: [{ title: "Tantangan" }],
      project: { title: "Game", description: "Buat game", instructions: "Langkah" },
      formativeCheck: {
        question: "Apa fungsi Designer?",
        options: [{ id: "A", label: "Tampilan" }, { id: "B", label: "Logika" }],
        correctOption: "A", correctFeedback: "Betul", incorrectFeedback: "Coba lagi",
      },
      estimatedDurationMinutes: 30,
      introduction: null, objectives: [], review: null, completion: null,
    });
  });
});
