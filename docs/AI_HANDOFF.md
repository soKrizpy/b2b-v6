# AI Handoff — Current State (2026-12-16)

## Read first

1. `AGENTS.md`
2. `README.md`
3. `docs/CURRICULUM_AUTHORITY.md` for any curriculum work
4. `docs/AI_AGENT_RESPONSIBILITIES.md`
5. Relevant feature contracts and `docs/v6/TESTING_AND_E2E_POLICY.md`

## Current curriculum — authoritative

- The only active curriculum is **Scratch Beginner — 16 Topik**, Supabase module ID `29`.
- It contains exactly **16 topics = 16 learning meetings**. Never call it a 12-meeting or 12-topic module.
- Verified after cleanup: 16/16 topics published; 12 learning nodes per topic; 5 formal quiz questions per topic (80 total); Final Boss has 20 questions.
- Audience is kelas kecil, including kelas 1 SD. Keep concepts, wording, projects, and assessment simple.
- Runtime content is stored in Supabase module 29. Preserve topic IDs/order, `engine_topic_id`, lesson content, quiz keys, Final Boss, and student progress.
- No other curriculum module remains in Supabase. Do not create or import another module.
- Scratch Intermediate and Scratch Advance are deferred. Do not author their blueprints/content unless the owner reopens that scope.
- Do not use `scratch-beginner-12-pertemuan.json` or old Begin to Scratch drafts.

## Supabase cleanup completed

- Database: existing project `enfqoofluceqrlcjemfu`.
- Only module 29 remains.
- Other module records and related topics, assignments/enrollments, progress, quizzes/challenges, assessment records, and certificates were removed after explicit owner approval.
- Existing meeting/schedule rows were preserved but detached from removed module/topic IDs.
- Backup snapshot: schema `backup_curriculum_cleanup_20261216`. Keep it; it is for recovery only and must not be treated as active data.
- Append-only history triggers were restored and verified after the cleanup.

## Repository and deployment boundaries

- Active repo: `soKrizpy/b2b-v6`.
- Work on `preview`; do not merge to `main` or deploy Production without new explicit approval.
- Preserve Vercel project `bits2bytes`, Production URL `https://bits2bytes.vercel.app`, and existing Supabase project.
- Avoid repeated builds/deployments. Group related changes and inspect CI/Preview evidence for the exact commit.

## Agent responsibility

- Google AI Studio: UI/UX only.
- Primary development agent: application logic, backend, integrations, database, Auth/security, secrets/infrastructure.
- Follow `docs/AI_AGENT_RESPONSIBILITIES.md`; no agent may exceed its assigned scope.

## Important implementation caution

Some legacy source identifiers/files may still contain the old “Begin to Scratch” naming for compatibility. They do not represent a second database module. Before changing or removing any such code, inspect all imports, tests, RPCs, and migrations; make a coherent tested refactor rather than deleting files blindly. The database module 29 remains the sole runtime curriculum authority.
