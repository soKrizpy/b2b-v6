import { BEGIN_TO_SCRATCH_TOTAL_TOPICS } from "@/lib/constants/curriculum";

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
  expectedTopics = BEGIN_TO_SCRATCH_TOTAL_TOPICS,
): boolean {
  return states.length === expectedTopics && states.every((state) => state === "completed");
}
