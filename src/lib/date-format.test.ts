import { describe, expect, it } from "vitest";
import { formatJakartaDate, formatJakartaDateTime } from "./date-format";

describe("Jakarta date formatting", () => {
  it("pins UTC timestamps to Asia/Jakarta calendar dates across SSR and client", () => {
    // 20:30 UTC on Dec 11 is 03:30 WIB on Dec 12.
    expect(formatJakartaDate("2026-12-11T20:30:00.000Z")).toContain("12/12/2026");
    expect(formatJakartaDateTime("2026-12-11T20:30:00.000Z")).toContain("12/12/2026");
  });

  it("keeps reports submitted between 00:00 and 06:59 WIB on the correct Jakarta date", () => {
    // 17:00 UTC is 00:00 WIB the next calendar day.
    expect(formatJakartaDate("2026-12-11T17:00:00.000Z")).toContain("12/12/2026");
    // 23:59 UTC is 06:59 WIB the next calendar day.
    expect(formatJakartaDate("2026-12-11T23:59:00.000Z")).toContain("12/12/2026");
  });

  it("handles invalid dates gracefully", () => {
    expect(formatJakartaDate("invalid-date")).toBe("Tanggal tidak tersedia");
    expect(formatJakartaDateTime("invalid-date")).toBe("Tanggal tidak tersedia");
  });
});
