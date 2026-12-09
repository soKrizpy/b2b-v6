// Keep feature-flagged production integrations opt-in during unit tests,
// even when Preview deployment environment variables are inherited by Vercel.
process.env.LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED = "false";
