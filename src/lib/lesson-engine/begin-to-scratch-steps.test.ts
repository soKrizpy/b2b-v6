import { describe, expect, it } from "vitest";
import { getAuthoredBeginToScratchTopic } from "./begin-to-scratch-steps";

describe("Begin to Scratch authored lesson pack", () => {
  it("contains all 16 ordered topics with the agreed 10–20 node structure", () => {
    const allIds = new Set<string>();

    for (let order = 1; order <= 16; order += 1) {
      const topic = getAuthoredBeginToScratchTopic(order);
      expect(topic, `topic order ${order}`).not.toBeNull();
      if (!topic) continue;

      if (order === 1) {
        expect(topic.materials).toHaveLength(4);
        expect(topic.practice).toHaveLength(8);
      } else {
        expect(topic.materials).toHaveLength(3);
        expect(topic.practice).toHaveLength(6);
      }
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

      if (order === 1) {
        expect(topic.materials.map((node) => node.title)).toEqual(["Kenali Stage, sprite, dan titik awal", "Pahami blok yang akan dipakai", "Mengapa gerak perlu diulang?", "Arah dan pantulan di tepi Stage"]);
        expect(topic.practice[6]?.title).toMatch(/Uji dan Perbaiki/i);
        expect(topic.practice[7]?.title).toMatch(/Diagnosis kesalahan/i);
        expect(topic.practice[5]?.code).toContain("if on edge, bounce");
        expect(topic.practice[5]?.code).toContain("set rotation style [left-right]");
        expect(topic.practice.every((node) => node.content.trim().length >= 40)).toBe(true);
        expect(topic.materials.every((node) => node.content.trim().length >= 100)).toBe(true);
      } else {
        expect(topic.practice[3]?.title).toMatch(/Kode Lengkap/i);
      }
      expect((order === 1 ? topic.practice[5] : topic.practice[3])?.code?.trim().length).toBeGreaterThan(0);
      expect(topic.practice[0]?.options?.length).toBeGreaterThan(0);
      expect(topic.practice[1]?.options?.length).toBeGreaterThan(0);
      expect(topic.practice[4]?.options?.length).toBeGreaterThan(0);

      for (const question of topic.check) {
        expect(question.question.trim().length).toBeGreaterThan(10);
        expect(question.guidance.trim().length).toBeGreaterThan(20);
      }
    }

    expect(allIds.size).toBe((15 * 9) + 12);
  });

  it("returns null for order values outside the 16-topic curriculum", () => {
    expect(getAuthoredBeginToScratchTopic(0)).toBeNull();
    expect(getAuthoredBeginToScratchTopic(17)).toBeNull();
    expect(getAuthoredBeginToScratchTopic(1.5)).toBeNull();
  });
});
