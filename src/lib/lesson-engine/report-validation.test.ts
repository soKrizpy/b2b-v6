import { describe, expect, it } from "vitest";
import { isCompleteTutorEvaluation, isCompleteTutorReport } from "./report-validation";

const completeEvaluation = {
  participation: 5,
  problem_solving: 4,
  understanding: 3,
  creativity: 4,
  independence: 5,
};

describe("Tutor Session Report validation", () => {
  it("accepts exactly five independent integer ratings from one to five", () => {
    expect(isCompleteTutorEvaluation(completeEvaluation)).toBe(true);
  });

  it("rejects a missing rating", () => {
    const { independence: _independence, ...incomplete } = completeEvaluation;
    expect(isCompleteTutorEvaluation(incomplete)).toBe(false);
  });

  it("rejects a rating outside the 1-to-5 range", () => {
    expect(isCompleteTutorEvaluation({ ...completeEvaluation, creativity: 0 })).toBe(false);
    expect(isCompleteTutorEvaluation({ ...completeEvaluation, creativity: 5.5 })).toBe(false);
    expect(isCompleteTutorEvaluation({ ...completeEvaluation, creativity: "5" })).toBe(false);
  });

  it("rejects a report unless status, ratings, and positive note are all present", () => {
    expect(isCompleteTutorReport({
      status: "submitted", evaluation: completeEvaluation, tutor_note: "Terus semangat!",
    })).toBe(true);
    expect(isCompleteTutorReport({
      status: "submitted", evaluation: {}, tutor_note: "",
    })).toBe(false);
    expect(isCompleteTutorReport({
      status: "draft", evaluation: completeEvaluation, tutor_note: "Terus semangat!",
    })).toBe(false);
    expect(isCompleteTutorReport({
      status: "submitted", evaluation: completeEvaluation, tutor_note: "   ",
    })).toBe(false);
  });
});
