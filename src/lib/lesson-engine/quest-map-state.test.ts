import { describe, expect, it } from "vitest";
import { canUnlockFinalBoss, resolveQuestNodeState } from "./quest-map-state";

describe("Quest Map node state", () => {
  it("keeps unreleased topics locked", () => {
    expect(resolveQuestNodeState({ released: false, completed: true, stageCount: 6 })).toBe("locked");
  });
  it("marks released untouched topics available", () => {
    expect(resolveQuestNodeState({ released: true })).toBe("available");
  });
  it("marks lesson activity and submission as in progress", () => {
    expect(resolveQuestNodeState({ released: true, stageCount: 1 })).toBe("in_progress");
    expect(resolveQuestNodeState({ released: true, hasSubmission: true })).toBe("in_progress");
  });
  it("marks a topic complete only when the server confirms all required stages and Tutor evaluation", () => {
    expect(resolveQuestNodeState({ released: true, completed: true, stageCount: 5 })).toBe("completed");
    expect(resolveQuestNodeState({ released: true, completed: false, stageCount: 5, hasSubmission: true })).toBe("in_progress");
  });
});

describe("Quest Map Final Boss gate", () => {
  it("uses the published topic count supplied for each module", () => {
    expect(canUnlockFinalBoss(Array(16).fill("completed"), 16)).toBe(true);
    expect(canUnlockFinalBoss(Array(8).fill("completed"), 8)).toBe(true);
    expect(canUnlockFinalBoss(Array(3).fill("completed"), 3)).toBe(true);
    expect(canUnlockFinalBoss(Array(7).fill("completed"), 8)).toBe(false);
    expect(canUnlockFinalBoss([...Array(7).fill("completed"), "in_progress"], 8)).toBe(false);
  });
});
