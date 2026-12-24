# AI Handoff — Current State

## Read first

1. `AGENTS.md`
2. `README.md`
3. `docs/CURRICULUM_AUTHORITY.md` for curriculum work
4. `docs/CURRICULUM_COMPLETION_RUNBOOK.md` for runtime curriculum integration and acceptance criteria
5. `docs/AI_AGENT_RESPONSIBILITIES.md`
6. Relevant feature contracts and `docs/v6/TESTING_AND_E2E_POLICY.md`

## Current curriculum state

- Scratch Beginner module 29 is the default active Student curriculum and remains runtime source of truth.
- Scratch Intermediate module 32 has 16 published topics and Admin editorial visibility; this does not assign students or change progress.
- Scratch Advance preparation for SMP was approved on 2026-12-24. Its blueprint is `docs/SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md`.
- Advance follows the complete Module 29 standard: 16 topics/meetings; 12 learning nodes/topic; same Project Brief four-field shape; main project + optional bonus; one A/B Cek Pemahaman; one Refleksi after Cek with the same three prompts; 5 formal Quiz questions/topic with four options and balanced A/B/C/D keys across 80 questions; and a 20-question Final Boss with five keys per option.
- Do not invent workflow stages, scoring, gates, attempt rules, or progress behavior. Reuse the shared Lesson Engine and Student Workspace.
- Advance content must extend beyond Intermediate rather than repeat its topics with new labels.
- Blueprint preparation does not create runtime module/topic IDs, database rows, enrollments, assignments, progress, Quiz/Final Boss records, or certificates.

## Scope and safety

- Work on `preview`; do not merge `main` or deploy Production without explicit owner approval.
- Do not modify module 29 runtime data while preparing other curriculum drafts.
- No database/schema/Auth/MPIN/API/backend/environment/deployment changes are part of blueprint or content authoring.
- Follow `docs/AI_AGENT_RESPONSIBILITIES.md`; do not exceed assigned scope.

## Quality requirements

- Each Advance topic has 12 meaningful nodes, concrete project instructions, valid Scratch 3.0 examples, observable outcomes, repeatable tests, and likely-error diagnosis.
- Use age-appropriate Indonesian for SMP: direct, respectful, technically accurate, and not childish.
- Quiz explanations must teach reasoning; correct-answer options must not systematically be the longest.
- Validate code against Scratch 3.0. Never claim editor execution or student testing unless performed.
- Keep content in batches of four topics (1–4, 5–8, 9–12, 13–16), then prepare and audit Final Boss after topic content is complete.

## Deployment and repository

- Repository: `soKrizpy/b2b-v6`.
- Existing Vercel project: `bits2bytes`.
- Existing Supabase project: `enfqoofluceqrlcjemfu`.
- Preview-only workflow. Report exact CI and deployment evidence; no Production release without approval.
