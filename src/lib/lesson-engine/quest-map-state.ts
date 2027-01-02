export type QuestNodeState = "locked" | "available" | "in_progress" | "completed";

export function resolveQuestNodeState(input: {
  released: boolean;
  stageCount?: number;
  hasSubmission?: boolean;
  completed?: boolean;
}): QuestNodeState {
  if (!input.released) return "locked";
  if (input.completed === true) return "completed";
  if ((input.stageCount ?? 0) > 0 || input.hasSubmission === true) return "in_progress";
  return "available";
}

export function canUnlockFinalBoss(
  states: QuestNodeState[],
  expectedTopics = states.length,
): boolean {
  return expectedTopics > 0 && states.length === expectedTopics && states.every((state) => state === "completed");
}
