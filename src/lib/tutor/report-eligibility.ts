export type TutorReportTopicEligibility = { id: number; moduleId: number; published: boolean };
export function canOpenTutorReport(
  meeting: { moduleId: number | null; topicId: number | null },
  studentId: string,
  topics: readonly TutorReportTopicEligibility[],
  activeModuleIds: ReadonlySet<number>,
  activeEnrollmentKeys: ReadonlySet<string>,
): boolean {
  if (!studentId || meeting.topicId === null) return false;
  const topic = topics.find((candidate) => candidate.id === meeting.topicId);
  if (!topic || !topic.published) return false;
  if (meeting.moduleId !== null && meeting.moduleId !== topic.moduleId) return false;
  return activeModuleIds.has(topic.moduleId) && activeEnrollmentKeys.has(studentId + ":" + topic.moduleId);
}
