export type SequentialTopicAccessStatus = "Selesai" | "Terbuka (Otomatis)" | "Terbuka (Manual)" | "Terkunci";
export type SequentialTopicState = "locked" | "available" | "in_progress" | "completed";

export type SequentialTopicAccess = {
  topicId: number;
  status: SequentialTopicAccessStatus;
  state: SequentialTopicState;
  released: boolean;
};

/**
 * The single source of truth for sequential topic access.
 * Topics must be the module's published topics; ordering is normalized here.
 * Explicit meeting/admin_release events override the sequential gate.
 */
export function resolveSequentialTopicAccess(input: {
  topics: Array<{ id: number; orderIndex: number }>;
  completedTopicIds: Iterable<number>;
  manuallyReleasedTopicIds: Iterable<number>;
  inProgressTopicIds?: Iterable<number>;
  moduleActive?: boolean;
}): SequentialTopicAccess[] {
  const completed = new Set(input.completedTopicIds);
  const manual = new Set(input.manuallyReleasedTopicIds);
  const inProgress = new Set(input.inProgressTopicIds ?? []);
  const topics = [...input.topics].sort((a, b) => a.orderIndex - b.orderIndex || a.id - b.id);
  let previousCompleted = false;

  return topics.map((topic, index) => {
    const isCompleted = completed.has(topic.id);
    const isManual = manual.has(topic.id);
    const isAutomatic = index === 0 || previousCompleted;
    const released = input.moduleActive !== false && (isCompleted || isManual || isAutomatic);
    const status: SequentialTopicAccessStatus = !released
      ? "Terkunci"
      : isCompleted
        ? "Selesai"
        : isManual
          ? "Terbuka (Manual)"
          : "Terbuka (Otomatis)";
    const state: SequentialTopicState = !released
      ? "locked"
      : isCompleted
        ? "completed"
        : inProgress.has(topic.id)
          ? "in_progress"
          : "available";
    previousCompleted = isCompleted;
    return { topicId: topic.id, status, state, released };
  });
}
