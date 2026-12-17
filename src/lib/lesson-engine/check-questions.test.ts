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

  it("maps database topic order to the matching question", () => {
    expect(getTopicCheckQuestion(0)?.question).toContain("menjalankan proyek");
    expect(getTopicCheckQuestion(15)?.question).toContain("proyek akhir");
    expect(getTopicCheckQuestion(-1)).toBeNull();
    expect(getTopicCheckQuestion(16)).toBeNull();
  });
});
