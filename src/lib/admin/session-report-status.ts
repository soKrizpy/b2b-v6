export type StudentSessionReportStatus = "missing" | "draft" | "submitted";

export function normalizeStudentSessionReportStatus(rawStatus: string | undefined): StudentSessionReportStatus {
  if (rawStatus === "submitted") return "submitted";
  if (rawStatus === "draft") return "draft";
  return "missing";
}

export function hasIncompleteStudentReports(
  studentIds: string[],
  reportStatusByStudentId: ReadonlyMap<string, string>,
): boolean {
  return studentIds.some((studentId) =>
    normalizeStudentSessionReportStatus(reportStatusByStudentId.get(studentId)) !== "submitted"
  );
}
