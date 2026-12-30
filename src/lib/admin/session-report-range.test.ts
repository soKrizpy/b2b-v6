import { describe, expect, it } from "vitest";
import {
  getAdminSessionReportWindow,
  normalizeAdminSessionReportRange,
} from "./session-report-range";

describe("Admin session report date range", () => {
  const now = new Date("2026-12-30T09:00:00.000Z");

  it("uses rolling seven-day and thirty-day timestamp windows", () => {
    expect(getAdminSessionReportWindow("7d", now)).toEqual({
      from: "2026-12-23T09:00:00.000Z",
      to: "2026-12-30T09:00:00.000Z",
      label: "7 hari terakhir",
    });
    expect(getAdminSessionReportWindow("30d", now)).toEqual({
      from: "2026-11-30T09:00:00.000Z",
      to: "2026-12-30T09:00:00.000Z",
      label: "30 hari terakhir",
    });
  });

  it("starts the current month at midnight in Asia/Jakarta, converted to UTC", () => {
    expect(getAdminSessionReportWindow("month", now)).toEqual({
      from: "2026-11-30T17:00:00.000Z",
      to: "2026-12-30T09:00:00.000Z",
      label: "Bulan ini",
    });
  });

  it("keeps all-history unbounded and defaults invalid query values to seven days", () => {
    expect(getAdminSessionReportWindow("all", now)).toEqual({
      from: null,
      to: "2026-12-30T09:00:00.000Z",
      label: "Semua riwayat",
    });
    expect(normalizeAdminSessionReportRange(undefined)).toBe("7d");
    expect(normalizeAdminSessionReportRange("unexpected")).toBe("7d");
    expect(normalizeAdminSessionReportRange("all")).toBe("all");
  });
});
