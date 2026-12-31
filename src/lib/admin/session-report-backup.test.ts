import { describe, expect, it } from "vitest";
import { getAdminReportBackupBlockReason, isAdminReportBackupTimeReached } from "./session-report-backup";

describe("Admin report backup time gate", () => {
  const start = new Date("2026-12-31T10:00:00.000Z");
  it("does not allow backup at minute nine", () => {
    expect(isAdminReportBackupTimeReached(start, new Date("2026-12-31T10:09:59.999Z"))).toBe(false);
    expect(getAdminReportBackupBlockReason({
      meetingDate: start, now: new Date("2026-12-31T10:09:59.999Z"),
      topicReady: true, hasActiveEnrollment: true,
    })).toContain("10 menit");
  });
  it("allows backup exactly at minute ten", () => {
    expect(isAdminReportBackupTimeReached(start, new Date("2026-12-31T10:10:00.000Z"))).toBe(true);
    expect(getAdminReportBackupBlockReason({
      meetingDate: start, now: new Date("2026-12-31T10:10:00.000Z"),
      topicReady: true, hasActiveEnrollment: true,
    })).toBeNull();
  });
  it("reports topic/module and enrollment blockers after the time gate", () => {
    const now = new Date("2026-12-31T10:11:00.000Z");
    expect(getAdminReportBackupBlockReason({ meetingDate: start, now, topicReady: false, hasActiveEnrollment: true }))
      .toContain("Topik");
    expect(getAdminReportBackupBlockReason({ meetingDate: start, now, topicReady: true, hasActiveEnrollment: false }))
      .toContain("Enrollment");
  });
});
