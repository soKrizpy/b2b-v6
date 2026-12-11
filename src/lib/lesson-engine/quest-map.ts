import "server-only";

import { getStudentEnrolledModules } from "@/lib/student/enrolled-modules";
import { BEGIN_TO_SCRATCH_MODULE_ID } from "@/lib/constants/curriculum";
import { canUnlockFinalBoss, type QuestNodeState } from "@/lib/lesson-engine/quest-map-state";

export type StudentQuestNode = {
  id: number;
  orderIndex: number;
  title: string;
  engineTopicId: string;
  state: QuestNodeState;
  stageCount: number;
};

/** Builds a map from the student's selected enrollment; no curriculum ID is assumed. */
export async function getStudentQuestMap(studentId: string, moduleId?: number) {
  if (!studentId.trim()) throw new Error("Student identity is required.");
  const enrolled = await getStudentEnrolledModules(studentId);
  const selected = (moduleId ? enrolled.find((item) => Number(item.id) === moduleId) : null)
    ?? enrolled.find((item) => item.status === "active")
    ?? enrolled[0]
    ?? null;
  const nodes: StudentQuestNode[] = (selected?.topics ?? []).map((topic) => ({
    id: topic.id,
    orderIndex: topic.orderIndex,
    title: topic.title,
    engineTopicId: "",
    state: topic.state,
    stageCount: 0,
  }));
  const activeModule = selected?.status === "active";
  const finalBossUnlocked = activeModule && Number(selected?.id) === BEGIN_TO_SCRATCH_MODULE_ID
    && canUnlockFinalBoss(nodes.map((node) => node.state));
  return {
    module: selected ? { id: Number(selected.id), title: selected.title, is_active: selected.status === "active" } : null,
    activeModule,
    nodes,
    finalBossUnlocked,
    completedCount: nodes.filter((node) => node.state === "completed").length,
    availableCount: nodes.filter((node) => node.state === "available").length,
    inProgressCount: nodes.filter((node) => node.state === "in_progress").length,
  };
}
