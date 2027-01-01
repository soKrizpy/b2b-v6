import { describe, expect, it } from "vitest";
import { getNextIncompletePublishedTopic } from "./schedule-next-topic";

describe("getNextIncompletePublishedTopic", () => {
  it("chooses the first incomplete published topic by order_index", () => {
    const result = getNextIncompletePublishedTopic([
      { id: 3, title: "Tiga", orderIndex: 3, state: "available" },
      { id: 1, title: "Satu", orderIndex: 1, state: "completed" },
      { id: 2, title: "Dua", orderIndex: 2, state: "locked" },
    ]);
    expect(result?.id).toBe(2);
  });
  it("returns null when all topics are complete or none are published", () => {
    expect(getNextIncompletePublishedTopic([
      { id: 1, title: "Satu", orderIndex: 1, state: "completed" },
    ])).toBeNull();
    expect(getNextIncompletePublishedTopic([])).toBeNull();
  });
});
