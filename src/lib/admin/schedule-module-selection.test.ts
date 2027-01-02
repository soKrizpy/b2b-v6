import { describe, expect, it } from "vitest";
import { shouldAutoEnrollModule } from "./schedule-auto-enroll";
import { filterScheduleTopics, resolveScheduleModuleId } from "./schedule-module-selection";
const topics = [
  { id: 1, moduleId: 29, title: "Scratch 1" },
  { id: 2, moduleId: 29, title: "Scratch 2" },
  { id: 3, moduleId: 30, title: "Python 1" },
];
describe("schedule module selection and auto-enrollment", () => {
  it("uses explicit module_id when topic_id is omitted", () => {
    expect(resolveScheduleModuleId({ explicitModuleId: 29, topicModuleId: null })).toBe(29);
  });
  it("uses explicit module_id when topic_id is supplied for the same module", () => {
    expect(resolveScheduleModuleId({ explicitModuleId: 30, topicModuleId: 30 })).toBe(30);
  });
  it("falls back to the topic module when only topic_id is supplied", () => {
    expect(resolveScheduleModuleId({ explicitModuleId: null, topicModuleId: 29 })).toBe(29);
  });
  it("returns null when neither module_id nor topic_id is supplied", () => {
    expect(resolveScheduleModuleId({ explicitModuleId: null, topicModuleId: null })).toBeNull();
  });
  it("auto-enrolls for an explicit module when enabled", () => {
    expect(shouldAutoEnrollModule({ topicModuleId: 29, activeModuleId: 30, enabled: true })).toBe(true);
  });
  it("does not auto-enroll when disabled", () => {
    expect(shouldAutoEnrollModule({ topicModuleId: 29, activeModuleId: 30, enabled: false })).toBe(false);
  });
  it("filters topics to the selected module only", () => {
    expect(filterScheduleTopics(topics, "29")).toEqual(topics.slice(0, 2));
    expect(filterScheduleTopics(topics, "30")).toEqual([topics[2]]);
  });
  it("returns no topics before a valid module is selected", () => {
    expect(filterScheduleTopics(topics, "")).toEqual([]);
    expect(filterScheduleTopics(topics, "invalid")).toEqual([]);
  });
});
