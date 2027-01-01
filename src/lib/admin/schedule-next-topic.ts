import type { EnrolledModuleTopic } from "@/lib/student/enrolled-modules";

export function getNextIncompletePublishedTopic(
  topics: readonly EnrolledModuleTopic[],
): EnrolledModuleTopic | null {
  return [...topics]
    .filter(topic => topic.state !== "completed")
    .sort((a, b) => a.orderIndex - b.orderIndex || a.id - b.id)[0] ?? null;
}
