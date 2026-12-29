import { describe, expect, it } from "vitest";
import { hasIncompleteStudentReports, normalizeStudentSessionReportStatus } from "./session-report-status";

describe("session report status", () => {
  it("treats absent report rows as missing, drafts as incomplete, and submitted as complete", () => {
    expect(normalizeStudentSessionReportStatus(undefined)).toBe("missing");
    expect(normalizeStudentSessionReportStatus("draft")).toBe("draft");
    expect(normalizeStudentSessionReportStatus("submitted")).toBe("submitted");
    expect(normalizeStudentSessionReportStatus("unexpected")).toBe("missing");
  });

  it("flags a session when at least one linked student has no submitted report", () => {
    expect(hasIncompleteStudentReports(["a", "b"], new Map([["a", "submitted"]]))).toBe(true);
    expect(hasIncompleteStudentReports(["a", "b"], new Map([["a", "submitted"], ["b", "draft"]]))).toBe(true);
    expect(hasIncompleteStudentReports(["a", "b"], new Map([["a", "submitted"], ["b", "submitted"]]))).toBe(false);
    expect(hasIncompleteStudentReports([], new Map())).toBe(false);
  });
});
