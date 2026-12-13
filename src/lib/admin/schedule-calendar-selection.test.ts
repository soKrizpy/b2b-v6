import { describe, expect, it } from "vitest";
import { getDefaultSelectedScheduleDate } from "./schedule-calendar-selection";
describe("getDefaultSelectedScheduleDate", () => {
  const now = new Date("2026-12-12T06:00:00.000Z");
  it("keeps today's Jakarta date in the current month", () => expect(getDefaultSelectedScheduleDate("2026-12", now)).toBe("2026-12-12"));
  it("selects the first day when navigating to another month", () => {
    expect(getDefaultSelectedScheduleDate("2027-01", now)).toBe("2027-01-01");
    expect(getDefaultSelectedScheduleDate("2026-11", now)).toBe("2026-11-01");
  });
});
