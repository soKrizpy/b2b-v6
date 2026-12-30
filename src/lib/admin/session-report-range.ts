export type AdminSessionReportRange = "7d" | "30d" | "month" | "all";

export const ADMIN_SESSION_REPORT_RANGE_OPTIONS: Array<{
  value: AdminSessionReportRange;
  label: string;
}> = [
  { value: "7d", label: "7 hari terakhir" },
  { value: "30d", label: "30 hari terakhir" },
  { value: "month", label: "Bulan ini" },
  { value: "all", label: "Semua riwayat" },
];

export function normalizeAdminSessionReportRange(value: string | undefined): AdminSessionReportRange {
  return value === "30d" || value === "month" || value === "all" || value === "7d" ? value : "7d";
}

export function getAdminSessionReportWindow(
  range: AdminSessionReportRange,
  now: Date,
): { from: string | null; to: string; label: string } {
  const to = now.toISOString();
  if (range === "all") return { from: null, to, label: "Semua riwayat" };

  if (range === "7d" || range === "30d") {
    const days = range === "7d" ? 7 : 30;
    return {
      from: new Date(now.getTime() - days * 24 * 60 * 60 * 1000).toISOString(),
      to,
      label: range === "7d" ? "7 hari terakhir" : "30 hari terakhir",
    };
  }

  // Derive the calendar month in Jakarta, then convert its local midnight to UTC.
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(now);
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const jakartaMonthStartUtc = Date.UTC(year, month - 1, 1) - 7 * 60 * 60 * 1000;
  return {
    from: new Date(jakartaMonthStartUtc).toISOString(),
    to,
    label: "Bulan ini",
  };
}
