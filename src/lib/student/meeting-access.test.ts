import { describe, expect, it } from "vitest";
import { getMeetingAccessState } from "./meeting-access";

describe("getMeetingAccessState", () => {
  const start = Date.parse("2026-12-10T10:00:00.000Z");
  const meetingDate = new Date(start).toISOString();

  it("keeps the countdown until ten minutes before the scheduled start", () => {
    expect(getMeetingAccessState(meetingDate, start - 10 * 60 * 1000 - 1))
      .toEqual({ kind: "countdown", opensAt: start - 10 * 60 * 1000 });
  });

  it("opens the meeting exactly ten minutes before start", () => {
    expect(getMeetingAccessState(meetingDate, start - 10 * 60 * 1000)).toEqual({ kind: "join" });
    expect(getMeetingAccessState(meetingDate, start)).toEqual({ kind: "join" });
  });

  it("marks the meeting finished exactly seventy minutes after start", () => {
    expect(getMeetingAccessState(meetingDate, start + 70 * 60 * 1000 - 1)).toEqual({ kind: "join" });
    expect(getMeetingAccessState(meetingDate, start + 70 * 60 * 1000)).toEqual({ kind: "finished" });
  });
});
