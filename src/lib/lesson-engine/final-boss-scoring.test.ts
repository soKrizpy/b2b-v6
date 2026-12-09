import { describe, expect, it } from "vitest";
import { scoreFinalBossAnswers } from "@/lib/lesson-engine/final-boss-scoring";

describe("scoreFinalBossAnswers", () => {
  it("scores twenty answers", () => {
    const keys = Array.from({ length: 20 }, (_, index) => ["A", "B", "C", "D"][index % 4]);
    const answers = keys.map((key) => ["A", "B", "C", "D"].indexOf(key));
    answers[0] = 3;
    expect(scoreFinalBossAnswers(keys, answers)).toEqual({ correctCount: 19, score: 95 });
  });

  it("rejects incomplete or out-of-range answers", () => {
    expect(() => scoreFinalBossAnswers(Array(20).fill("A"), Array(19).fill(0))).toThrow();
    expect(() => scoreFinalBossAnswers(Array(20).fill("A"), [...Array(19).fill(0), 4])).toThrow();
  });
});
