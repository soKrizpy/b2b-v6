import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";

export type AdminOverviewSummary = {
  weeklySessions: number;
  unpaidInvoices: number;
  incompleteReports: number;
};

export function jakartaWeekRange(now = new Date()): { startIso: string; endIso: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const year = Number(parts.find((part) => part.type === "year")?.value ?? "2026");
  const month = Number(parts.find((part) => part.type === "month")?.value ?? "1");
  const day = Number(parts.find((part) => part.type === "day")?.value ?? "1");

  const jakartaDateUtc = new Date(Date.UTC(year, month - 1, day));
  const weekdayMon0 = (jakartaDateUtc.getUTCDay() + 6) % 7;
  const mondayUtcMs = Date.UTC(year, month - 1, day - weekdayMon0) - 7 * 60 * 60 * 1000;
  const nextMondayUtcMs = mondayUtcMs + 7 * 24 * 60 * 60 * 1000;

  return {
    startIso: new Date(mondayUtcMs).toISOString(),
    endIso: new Date(nextMondayUtcMs - 1).toISOString(),
  };
}

export async function getAdminOverviewSummary(): Promise<AdminOverviewSummary> {
  const admin = createSupabaseAdminClient();
  const { startIso, endIso } = jakartaWeekRange();
  const sessionReportsTable = isOperationalLessonEngineEnabled()
    ? "session_reports"
    : "stage3_test_session_reports";

  const [weeklyResult, unpaidResult, monthlyResult, sessionReportResult] = await Promise.all([
    admin
      .from("meetings")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null)
      .gte("meeting_date", startIso)
      .lte("meeting_date", endIso)
      .not("completion_status", "in", '("cancelled","soft_deleted")'),
    admin
      .from("invoices")
      .select("id", { count: "exact", head: true })
      .neq("status", "paid"),
    admin
      .from("monthly_evaluations")
      .select("id", { count: "exact", head: true })
      .neq("status", "published"),
    admin
      .from(sessionReportsTable)
      .select("id", { count: "exact", head: true })
      .neq("status", "submitted"),
  ]);

  if (
    weeklyResult.error ||
    unpaidResult.error ||
    monthlyResult.error ||
    sessionReportResult.error
  ) {
    throw new Error("Unable to load admin overview summary.");
  }

  return {
    weeklySessions: weeklyResult.count ?? 0,
    unpaidInvoices: unpaidResult.count ?? 0,
    incompleteReports: (monthlyResult.count ?? 0) + (sessionReportResult.count ?? 0),
  };
}
