# Bits2Bytes v6 — Project Authority

Scratch Beginner code examples use Scratch-category colors for standalone and nested reporter blocks. Random reporters such as `(pilih acak (1) sampai (10))` stay colored inside their parent block, and a `pergi ke x: ...` command followed by `y: ...` is rendered as one Motion block. Sprite labels and explanatory context remain plain text; copied source code is unchanged.

> **Current curriculum authority:** [docs/CURRICULUM_AUTHORITY.md](docs/CURRICULUM_AUTHORITY.md). Scratch Beginner (module 29) remains the default active Student curriculum. Scratch Intermediate (module 32) and Scratch Advance (SMP) have approved content-preparation scope; this does not activate them for students.

## Project and infrastructure

- Repository: `soKrizpy/b2b-v6`.
- Work branch: `preview`; Production branch: `main`.
- Existing Vercel project: `bits2bytes`; preserve `https://bits2bytes.vercel.app`.
- Existing Supabase project: `enfqoofluceqrlcjemfu`. Never create or relink a replacement project.
- No merge to `main`, Production deployment, Vercel relink, or domain change without explicit owner approval.

## Curriculum authority

- Read [Curriculum Authority](docs/CURRICULUM_AUTHORITY.md) before any curriculum work.
- **Scratch Beginner — module 29:** 16 topics/meetings; 12 learning nodes/topic; one A/B Cek Pemahaman; Refleksi after Cek; five formal Quiz questions/topic with four options; 20-question Final Boss. Runtime source of truth is Supabase module 29. Preserve its IDs, content, keys, progress, and assessment records.
- **Scratch Intermediate — module 32:** 16 published topics, visible to Admin for editorial management. Its Admin visibility does not assign students or change progress.
- **Scratch Advance — SMP:** preparation approved on 2026-12-24. Follow the complete Module 29 learning and assessment system without inventing new rules. Blueprint: [SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md](docs/SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md).
- Advance and Intermediate preparation documents are editorial drafts, not runtime activation. No database, enrollment, assignment, student progress, or Production change is implied.
- Formal Quiz standard: 5 questions/topic, 4 options/question, maximum 2 attempts; server-side RPCs remain authoritative. Across Advance's 80 questions, balance correct answers A/B/C/D at 20 each. Final Boss: 20 questions, 5 correct answers per option.

## AI agent boundaries

- Read `AGENTS.md` and [AI Agent Responsibilities](docs/AI_AGENT_RESPONSIBILITIES.md).
- Google AI Studio is UI/UX-only; it must not modify Supabase, backend, Auth/MPIN, secrets, infrastructure, CI secrets, or deployments.
- The primary development agent owns backend, integrations, database, Auth/security, and infrastructure. Sensitive operations still require explicit owner approval.

## Quality and change policy

- Use the shared Student Lesson Workspace and existing workflow stages; do not create module-specific UI forks or new assessment mechanics.
- Read [Testing and E2E Policy](docs/v6/TESTING_AND_E2E_POLICY.md) for behavior changes.
- Inspect the current Preview branch and exact commit before modifying files.
- Prefer coherent Preview changes and report actual CI/deployment results; never infer success.
- Update README, AI handoff, and curriculum authority when relevant.
- Keep the existing database backup schema `backup_curriculum_cleanup_20261216`; do not restore or delete it without owner approval.

For the current handoff, read [docs/AI_HANDOFF.md](docs/AI_HANDOFF.md).
