import { describe, expect, it } from "vitest";
import { keepMeetingsWithPublishedTopics } from "./tutor-targets";

describe("Tutor report meeting topic filter", () => {
  it("keeps only meetings whose topic is published", () => {
    const meetings = [
      { id: 1, topic_id: 28 },
      { id: 2, topic_id: 29 },
      { id: 3, topic_id: 30 },
    ];

    expect(keepMeetingsWithPublishedTopics(meetings, [{ id: 28 }, { id: 30 }])).toEqual([
      { id: 1, topic_id: 28 },
      { id: 3, topic_id: 30 },
    ]);
  });

  it("rejects null topic ids and an empty published-topic set", () => {
    expect(keepMeetingsWithPublishedTopics(
      [{ id: 1, topic_id: null }, { id: 2, topic_id: 28 }],
      [],
    )).toEqual([]);
  });

  it("normalizes numeric database ids", () => {
    expect(keepMeetingsWithPublishedTopics(
      [{ id: 1, topic_id: 28 }],
      [{ id: "28" }],
    )).toEqual([{ id: 1, topic_id: 28 }]);
  });
});
