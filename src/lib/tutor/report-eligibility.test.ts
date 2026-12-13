import { describe, expect, it } from "vitest";
import { canOpenTutorReport } from "./report-eligibility";
const topics = [{ id: 10, moduleId: 3, published: true }];
const activeModules = new Set([3]);
const activeEnrollments = new Set(["student-1:3"]);
const meeting = { moduleId: 3, topicId: 10 };
describe("canOpenTutorReport", () => {
  it("allows a published topic in an active module for an actively enrolled student", () => expect(canOpenTutorReport(meeting, "student-1", topics, activeModules, activeEnrollments)).toBe(true));
  it("hides report links for students without active enrollment", () => expect(canOpenTutorReport(meeting, "student-2", topics, activeModules, activeEnrollments)).toBe(false));
  it("hides report links when the module is inactive or the topic is unpublished", () => {
    expect(canOpenTutorReport(meeting, "student-1", topics, new Set(), activeEnrollments)).toBe(false);
    expect(canOpenTutorReport(meeting, "student-1", [{ ...topics[0], published: false }], activeModules, activeEnrollments)).toBe(false);
  });
  it("rejects a meeting whose module differs from its topic module", () => expect(canOpenTutorReport({ moduleId: 4, topicId: 10 }, "student-1", topics, activeModules, activeEnrollments)).toBe(false));
  it("supports meetings without a stored module id when topic and enrollment are valid", () => expect(canOpenTutorReport({ moduleId: null, topicId: 10 }, "student-1", topics, activeModules, activeEnrollments)).toBe(true));
});
