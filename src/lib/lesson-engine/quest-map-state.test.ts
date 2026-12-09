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
  it("requires exactly sixteen completed topics", () => {
    expect(canUnlockFinalBoss(Array(16).fill("completed"))).toBe(true);
    expect(canUnlockFinalBoss(Array(15).fill("completed"))).toBe(false);
    expect(canUnlockFinalBoss([...Array(15).fill("completed"), "in_progress"])).toBe(false);
    expect(canUnlockFinalBoss([...Array(16).fill("completed"), "completed"])).toBe(false);
  });
});
