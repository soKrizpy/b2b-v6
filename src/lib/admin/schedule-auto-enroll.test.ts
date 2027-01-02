import { describe, expect, it } from "vitest";
import { shouldAutoEnrollModule } from "./schedule-auto-enroll";

describe("shouldAutoEnrollModule", () => {
  it("skips enrollment when the selected topic belongs to the active module", () => {
    expect(shouldAutoEnrollModule({ topicModuleId: 29, activeModuleId: 29, enabled: true })).toBe(false);
  });

  it("switches modules when the topic differs and auto-enroll is enabled", () => {
    expect(shouldAutoEnrollModule({ topicModuleId: 32, activeModuleId: 29, enabled: true })).toBe(true);
  });

  it("skips a module switch when the Admin opts out", () => {
    expect(shouldAutoEnrollModule({ topicModuleId: 32, activeModuleId: 29, enabled: false })).toBe(false);
  });

  it("skips enrollment when no topic is selected", () => {
    expect(shouldAutoEnrollModule({ topicModuleId: null, activeModuleId: 29, enabled: true })).toBe(false);
  });

  it("enrolls a student who does not yet have an active module", () => {
    expect(shouldAutoEnrollModule({ topicModuleId: 29, activeModuleId: null, enabled: true })).toBe(true);
  });
});
