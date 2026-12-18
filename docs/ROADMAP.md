# Roadmap — Current Product Direction (2026-12-16)

## Curriculum scope

The only active curriculum is **Scratch Beginner — 16 Topik** (Supabase module ID 29). It is exactly 16 topics and 16 learning meetings. See [Curriculum Authority](CURRICULUM_AUTHORITY.md) for the verified structure and strict authoring rules.

Scratch Intermediate and Scratch Advance are deferred. No other module curriculum should be created, imported, assigned, or displayed until the owner explicitly reopens that work.

## Product and engineering work

Continue improving the existing Bits2Bytes v6 platform around the active Scratch Beginner experience:

- Student Quest Map and topic workspace.
- Tutor topic release, class sessions, and session reports.
- Formal topic quizzes and the 20-question Final Boss.
- Parent Hub progress and reporting.
- Admin curriculum editing, scheduling, and operations.
- Reliability, performance, accessibility, and responsive UI.

## Change controls

- Active repository: `soKrizpy/b2b-v6`; development branch: `preview`.
- Preserve the existing Vercel project/domain and Supabase project.
- Do not merge to `main`, deploy Production, or change Supabase/Auth/MPIN without explicit owner approval.
- Read [AGENTS.md](../AGENTS.md), [README.md](../README.md), and [Curriculum Authority](CURRICULUM_AUTHORITY.md) before relevant work.
- Update the curriculum authority whenever the owner approves a curriculum change.
