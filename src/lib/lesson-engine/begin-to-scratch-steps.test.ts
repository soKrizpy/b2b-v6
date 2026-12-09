import { describe, expect, it } from "vitest";
import { getAuthoredBeginToScratchTopic } from "./begin-to-scratch-steps";

describe("Begin to Scratch authored lesson pack", () => {
  it("contains all 16 ordered topics with the agreed 10–20 node structure", () => {
    const allIds = new Set<string>();

    for (let order = 1; order <= 16; order += 1) {
      const topic = getAuthoredBeginToScratchTopic(order);
      expect(topic, `topic order ${order}`).not.toBeNull();
      if (!topic) continue;

      expect(topic.materials).toHaveLength(3);
      expect(topic.practice).toHaveLength(6);
      expect(topic.check).toHaveLength(3);

      const nodeIds = [
        ...topic.materials.map((node) => node.id),
        ...topic.practice.map((node) => node.id),
      ];
      expect(new Set(nodeIds).size).toBe(nodeIds.length);
      for (const id of nodeIds) {
        expect(allIds.has(id), `duplicate node id: ${id}`).toBe(false);
        allIds.add(id);
      }

      const totalNodes = 1 + topic.materials.length + topic.practice.length + 1 + 1 + 1;
      expect(totalNodes).toBeGreaterThanOrEqual(10);
      expect(totalNodes).toBeLessThanOrEqual(20);

      expect(topic.practice[3]?.title).toMatch(/Kode Lengkap/i);
      expect(topic.practice[3]?.code?.trim().length).toBeGreaterThan(0);
      expect(topic.practice[0]?.options?.length).toBeGreaterThan(0);
      expect(topic.practice[1]?.options?.length).toBeGreaterThan(0);
      expect(topic.practice[4]?.options?.length).toBeGreaterThan(0);

      for (const question of topic.check) {
        expect(question.question.trim().length).toBeGreaterThan(10);
        expect(question.guidance.trim().length).toBeGreaterThan(20);
      }
    }

    expect(allIds.size).toBe(16 * 9);
  });

  it("returns null for order values outside the 16-topic curriculum", () => {
    expect(getAuthoredBeginToScratchTopic(0)).toBeNull();
    expect(getAuthoredBeginToScratchTopic(17)).toBeNull();
    expect(getAuthoredBeginToScratchTopic(1.5)).toBeNull();
  });
});
