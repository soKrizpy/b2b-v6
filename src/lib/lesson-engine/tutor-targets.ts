export type TutorMeetingTopicRef = {
  topic_id: number | null;
};

export type PublishedTutorTopicRef = {
  id: number | string;
};

/**
 * Keep Tutor report meetings only when their topic is currently published.
 * This mirrors the detail endpoint's published-topic authorization boundary.
 */
export function keepMeetingsWithPublishedTopics<T extends TutorMeetingTopicRef>(
  meetings: T[],
  topics: PublishedTutorTopicRef[],
): T[] {
  const publishedTopicIds = new Set(topics.map((topic) => Number(topic.id)));
  return meetings.filter((meeting) =>
    meeting.topic_id !== null && publishedTopicIds.has(Number(meeting.topic_id))
  );
}
