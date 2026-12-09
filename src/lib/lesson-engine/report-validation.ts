export const TUTOR_RATING_KEYS = [
  "participation",
  "problem_solving",
  "understanding",
  "creativity",
  "independence",
] as const;

export type TutorEvaluation = Record<(typeof TUTOR_RATING_KEYS)[number], number>;

export function isCompleteTutorEvaluation(value: unknown): value is TutorEvaluation {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const evaluation = value as Record<string, unknown>;
  return TUTOR_RATING_KEYS.every((key) =>
    Number.isInteger(evaluation[key]) &&
    Number(evaluation[key]) >= 1 &&
    Number(evaluation[key]) <= 5
  );
}

export function isCompleteTutorReport(report: {
  status?: unknown;
  evaluation?: unknown;
  tutor_note?: unknown;
} | null | undefined): boolean {
  return Boolean(
    report &&
    report.status === "submitted" &&
    isCompleteTutorEvaluation(report.evaluation) &&
    typeof report.tutor_note === "string" &&
    report.tutor_note.trim().length > 0
  );
}
