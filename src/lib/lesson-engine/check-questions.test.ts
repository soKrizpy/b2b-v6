import { describe, expect, it } from "vitest";
import { getTopicCheckQuestion, TOPIC_CHECK_QUESTIONS } from "./check-questions";

describe("Scratch Beginner formative checks", () => {
  it("provides exactly one two-option question for each of the 16 topics", () => {
    expect(TOPIC_CHECK_QUESTIONS).toHaveLength(16);
    for (const question of TOPIC_CHECK_QUESTIONS) {
      expect(question.question.trim()).not.toBe("");
      expect(question.options).toHaveLength(2);
      expect(question.options.map((option) => option.id)).toEqual(["A", "B"]);
      expect(question.options.some((option) => option.id === question.correctOption)).toBe(true);
      expect(question.correctFeedback.trim()).not.toBe("");
      expect(question.incorrectFeedback.trim()).not.toBe("");
    }
  });

  it("maps database topic order to the matching legacy Scratch question", () => {
    expect(getTopicCheckQuestion(0)?.question).toContain("menjalankan proyek");
    expect(getTopicCheckQuestion(15)?.question).toContain("proyek akhir");
    expect(getTopicCheckQuestion(-1)).toBeNull();
    expect(getTopicCheckQuestion(16)).toBeNull();
  });

  it("prefers a valid module-authored A/B check over the Scratch fallback", () => {
    const authored = {
      question: "Apa fungsi Designer?",
      options: [{ id: "A", label: "Menyusun tampilan" }, { id: "B", label: "Menyusun logika" }],
      correctOption: "A",
      correctFeedback: "Betul! Designer digunakan untuk menyusun tampilan.",
      incorrectFeedback: "Belum tepat. Blocks digunakan untuk menyusun logika.",
    };
    expect(getTopicCheckQuestion(0, authored, false)).toEqual(authored);
    expect(getTopicCheckQuestion(0, authored)?.question).toBe("Apa fungsi Designer?");
  });

  it("does not fall back to Scratch questions for another module when its check is missing or invalid", () => {
    expect(getTopicCheckQuestion(0, undefined, false)).toBeNull();
    expect(getTopicCheckQuestion(0, { question: "Tidak lengkap" }, false)).toBeNull();
  });
});
