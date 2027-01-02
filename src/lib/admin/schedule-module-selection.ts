export function filterScheduleTopics<T extends { moduleId: number }>(
  topics: T[], moduleId: string | number | null | undefined,
): T[] {
  if (moduleId === null || moduleId === undefined || moduleId === "") return [];
  const selectedModuleId = Number(moduleId);
  if (!Number.isSafeInteger(selectedModuleId) || selectedModuleId <= 0) return [];
  return topics.filter(topic => topic.moduleId === selectedModuleId);
}
export function resolveScheduleModuleId(input: {
  explicitModuleId: number | null; topicModuleId: number | null;
}): number | null {
  return input.explicitModuleId ?? input.topicModuleId;
}
