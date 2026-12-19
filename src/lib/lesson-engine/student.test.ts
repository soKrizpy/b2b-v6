import { describe, expect, it } from "vitest";
import { sanitizeStudentLessonContent } from "./sanitize";

describe("student Lesson Engine content boundary", () => {
  it("keeps lesson, practice, challenge and manual project material while stripping answer keys", () => {
    const safe = sanitizeStudentLessonContent({
      learningPath: [
        { type: "lesson", title: "Konsep", content: "Materi aman" },
        { type: "practice", title: "Latihan", options: ["A", "B", "C", "D"], correctOption: 2,
          nested: { answer_index: 1, explanation: "Penjelasan aman" } },
      ],
      challenge: [{ title: "Tantangan", instructions: "Buat proyek", correct_answer: "secret" }],
      project: { title: "Proyek", instructions: "Buat game", correctOption: 2 },
      quiz: [{ question: "Quiz rahasia", answer_index: 3 }],
      legacyQuiz: [{ correct_option: 2 }], estimatedDurationMinutes: 45,
    });
    expect(safe).toEqual({
      learningPath: [
        { type: "lesson", title: "Konsep", content: "Materi aman" },
        { type: "practice", title: "Latihan", options: ["A", "B", "C", "D"], nested: { explanation: "Penjelasan aman" } },
      ],
      challenge: [{ title: "Tantangan", instructions: "Buat proyek" }],
      project: { title: "Proyek", instructions: "Buat game" },
      estimatedDurationMinutes: 45,
      introduction: null, objectives: [], review: null, completion: null,
    });
    expect(JSON.stringify(safe)).not.toMatch(/answer_index|correctOption|correct_answer|correct_option|Quiz rahasia/i);
  });

  it("does not expose formal Quiz or legacy Quiz even when present in source content", () => {
    const safe = sanitizeStudentLessonContent({ learningPath: [], challenge: [], quiz: [{ question: "Formal Quiz" }], legacyQuiz: [{ question: "Legacy Quiz" }] });
    expect(safe).not.toHaveProperty("quiz");
    expect(safe).not.toHaveProperty("legacyQuiz");
  });

  it("preserves ordinary learning text and returns empty arrays for absent sections", () => {
    expect(sanitizeStudentLessonContent({ title: "Aman" })).toEqual({
      learningPath: [], challenge: [], project: null, estimatedDurationMinutes: null,
      introduction: null, objectives: [], review: null, completion: null,
    });
  });
});
