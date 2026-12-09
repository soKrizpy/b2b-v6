import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { BEGIN_TO_SCRATCH_MODULE_ID } from "@/lib/constants/curriculum";
import { getBeginToScratchTopicList } from "@/lib/lesson-engine/student";
import { canUnlockFinalBoss, resolveQuestNodeState, type QuestNodeState } from "@/lib/lesson-engine/quest-map-state";

export type StudentQuestNode = {
  id: number;
  orderIndex: number;
  title: string;
  engineTopicId: string;
  state: QuestNodeState;
  stageCount: number;
};

export async function getStudentQuestMap(studentId: string) {
  if (!studentId.trim()) throw new Error("Student identity is required.");

  const admin = createSupabaseAdminClient();
  const [learning, { data: curriculum, error: curriculumError }, { data: assignment, error: assignmentError }] =
    await Promise.all([
      getBeginToScratchTopicList(studentId),
      admin.from("topics")
        .select("id,title,order_index,engine_topic_id")
        .eq("module_id", BEGIN_TO_SCRATCH_MODULE_ID)
        .eq("status", "published")
        .not("published_at", "is", null)
        .order("order_index", { ascending: true }),
      admin.from("student_modules").select("id")
        .eq("student_id", studentId)
        .eq("module_id", BEGIN_TO_SCRATCH_MODULE_ID)
        .eq("status", "active")
        .limit(1)
        .maybeSingle(),
    ]);

  if (curriculumError || assignmentError) {
    throw new Error("Unable to load the student's Quest Map.");
  }

  const releasedById = new Map(learning.topics.map((topic) => [Number(topic.id), topic]));
  const nodes: StudentQuestNode[] = (curriculum ?? []).map((topic) => {
    const released = releasedById.get(Number(topic.id));
    const state = resolveQuestNodeState({
      released: Boolean(released),
      completed: released?.isCompleted,
      stageCount: released?.stageCount,
      hasSubmission: released?.hasSubmission,
    });
    return {
      id: Number(topic.id),
      orderIndex: Number(topic.order_index),
      title: String(topic.title),
      engineTopicId: String(topic.engine_topic_id),
      state,
      stageCount: released?.stageCount ?? 0,
    };
  });

  const activeModule = Boolean(assignment) && learning.module?.id === BEGIN_TO_SCRATCH_MODULE_ID && learning.module?.is_active === true;
  const finalBossUnlocked = activeModule && canUnlockFinalBoss(nodes.map((node) => node.state));

  return {
    module: learning.module,
    activeModule,
    nodes,
    finalBossUnlocked,
    completedCount: nodes.filter((node) => node.state === "completed").length,
    availableCount: nodes.filter((node) => node.state === "available").length,
    inProgressCount: nodes.filter((node) => node.state === "in_progress").length,
  };
}
