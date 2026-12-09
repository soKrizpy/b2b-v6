export const MONTHLY_REPORT_RATINGS = [
  "Sangat baik", "Baik", "Berkembang sesuai proses", "Membutuhkan pendampingan lebih lanjut",
] as const;
export type MonthlyReportInput = {
  studentId: string; monthYear: string; summary: string; strengths: string; nextGoals: string;
  rating: string | null; action: "draft" | "publish";
};
export function parseMonthlyReportInput(value: unknown): MonthlyReportInput | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  if (typeof row.studentId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(row.studentId)) return null;
  if (typeof row.monthYear !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(row.monthYear)) return null;
  if (typeof row.summary !== "string" || row.summary.length > 5000
    || typeof row.strengths !== "string" || row.strengths.length > 3000
    || typeof row.nextGoals !== "string" || row.nextGoals.length > 3000) return null;
  if (row.rating !== null && (typeof row.rating !== "string" || !MONTHLY_REPORT_RATINGS.includes(row.rating as typeof MONTHLY_REPORT_RATINGS[number]))) return null;
  if (row.action !== "draft" && row.action !== "publish") return null;
  const input: MonthlyReportInput = {
    studentId: row.studentId, monthYear: row.monthYear, summary: row.summary.trim(),
    strengths: row.strengths.trim(), nextGoals: row.nextGoals.trim(),
    rating: row.rating as string | null, action: row.action,
  };
  if (input.action === "publish" && (input.summary.length < 20 || input.strengths.length < 10 || input.nextGoals.length < 10 || !input.rating)) return null;
  return input;
}
