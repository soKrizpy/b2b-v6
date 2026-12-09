import "server-only";

/**
 * Enable only after all operational Lesson Engine migrations are applied to the
 * existing Supabase project. Enable in Preview only; keep Production disabled
 * until a separate production rollout is approved.
 */
export function isOperationalLessonEngineEnabled(): boolean {
  return process.env.LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED === "true";
}
