# Agent Instructions — Bits2Bytes v6

Read this file and `README.md` before every task. README is the project authority; this file defines the operational routine. This repository is `soKrizpy/b2b-v6`; do not apply old-repository assumptions without verification.


## FINAL MPIN POLICY — IMMUTABLE UNLESS OWNER EXPLICITLY REVISES IT

**The current MPIN rules are final. Do not change, reinterpret, weaken, expand, replace, or introduce new MPIN rules or behavior.** This applies to every AI agent, developer, branch, environment, and deployment.

- Treat the existing MPIN policy and the owner's latest explicit decisions as the sole governing rules. Do not revive superseded v5 plans or historical approvals.
- Do not make unsolicited MPIN improvements, experiments, redesigns, migrations, security-model changes, UI changes, or configuration changes.
- Do not alter these written MPIN rules or their priority/order as part of another task.
- Only the owner may explicitly request a specific revision to the MPIN policy itself. Until such a request is given, preserve the rules verbatim and stop if a task conflicts with them.

## OWNER-ONLY MPIN CHANGE FREEZE — 2026-12-25 (HIGHEST PRIORITY)

**MPIN is strictly off-limits unless the owner gives a new, explicit, operation-specific written instruction.** This rule supersedes every older MPIN/v5 decision, implementation note, migration plan, rollout flag instruction, and historical approval anywhere in this repository.

- Do not create, edit, refactor, enable, disable, remove, migrate, reset, regenerate, reveal, decrypt, re-encrypt, rewrap, hash, compare, back up, restore, rotate, or otherwise operate on MPIN functionality, credentials, secrets, keys, envelopes, hashes, login flows, APIs, RPCs, database objects/data, environment variables, or deployment settings.
- Do not perform MPIN experiments, diagnostics that access credential material, test-account changes, feature-flag changes, source changes, SQL/migrations, deploys, or rollbacks on your own initiative.
- Do not infer permission from old approvals, prior conversations, a request about another feature, or the mere availability of credentials/backups. A new instruction must state the exact MPIN operation being authorized.
- If an unrelated task touches MPIN or could affect student login/credentials, stop before making that change and report the conflict. Do not work around the restriction.
- Preserve all existing student MPINs, hashes, encrypted envelopes, keys/backups, Auth identities, login behavior, and related data exactly as found. No deletion or cleanup.
- This freeze applies to every agent, branch, environment, Preview, Production, and the shared Supabase project. Documentation may be updated to preserve this rule; MPIN implementation/configuration/data may not.
- If the owner's request is ambiguous, ask one concise question and make no MPIN change. A request to work on an unrelated feature is never permission to touch MPIN or reinterpret this policy.


## Mandatory AI agent responsibility boundaries

Read `docs/AI_AGENT_RESPONSIBILITIES.md` before every task. **ChatGPT owns CURRICULUM + UI/UX and, following the owner's explicit written approval on 2026-12-25, INTERNAL Bits2Bytes curriculum integration: application-level read/query paths, content-contract mapping, Admin module visibility/editor presentation, and wiring authored content into the existing Lesson Engine. This permission does not require or authorize any external MIT App Inventor connection. The primary development agent continues to own database/Supabase objects and operations, Auth/security, secrets/environment, Vercel/infrastructure, CI/CD, and cross-layer security/authorization. ChatGPT may read through existing application data contracts but must not mutate Supabase or create/change schema, tables, columns, rows, SQL, migrations, RPCs, triggers, RLS, Storage, seeds, backups, or student data. MPIN remains absolutely frozen under the owner-only rule above. No new module ID may be guessed. No deployment, merge, or GitHub sync without separate explicit authorization. If required data objects or security/authorization changes are missing, prepare a specification and stop at that boundary; never use mock/localStorage fallback. The owner may revise this division in writing.


## Before changing anything

The v5-era notes retained in `docs/` are historical source material. Current v6 code, migrations, branch state, and fresh verification take precedence over any old v5 status or deployment claim.
1. Confirm repository and active branch. Only `main` and `preview` may exist.
2. All implementation work belongs on `preview`. Never create another branch.
3. Inspect Git status, recent commits, and affected files. Preserve uncommitted work.
4. Read relevant files in `docs/`; check `docs/AI_HANDOFF.md` and `docs/DECISION_LOG.md`.
5. For database/auth work, read `docs/AUTH_AND_MPIN.md` and `docs/DATABASE_MAP.md`.
6. For a task with risk to user data, credentials, production, or schema, first produce a read-only audit and plan. Wait for explicit approval before destructive or irreversible action.

## Non-negotiable safety
- Never change, reset, regenerate, expose, or migrate student MPINs without explicit approval.
- Never expose Supabase service-role secrets to client code.
- Never use mock/demo/localStorage fallback as production truth.
- Enforce role, ownership, validation, and authorization on the server and with RLS.
- Never modify the legacy Supabase project, Auth users, student data, functions, triggers, policies, or Storage without explicit approval.
- Never relink Vercel or alter the production domain/environment without explicit approval.
- Never delete files or overwrite user work as a shortcut.
- Never claim a test, build, deployment, or migration passed unless its result was observed.

## Git rules
- `main` is the stable baseline.
- `preview` is the only development branch.
- No feature/AI/experiment branches.
- No force push, reset, rebase rewrite, merge to main, or production deploy without explicit approval.
- Report branch and commit SHA before and after work.

## Implementation routine
1. Restate the exact scope and acceptance criteria.
2. Inspect existing implementation before designing a replacement.
3. Make the smallest coherent change.
4. Add/update tests for behavior and failure paths.
5. Run targeted tests, typecheck, lint, and build as applicable.
6. Review the diff for secrets, accidental data changes, and unrelated edits.
7. Update docs and AI handoff.
8. Report changed files, commands/results, known gaps, branch, and commit SHA.

## Cross-agent handoff
Any AI may continue work, but must read repository docs rather than relying on chat memory. Keep `docs/AI_HANDOFF.md` factual and current. Record decisions in `docs/DECISION_LOG.md`. If two instructions conflict, stop and ask the project owner; do not silently choose a risky interpretation.

## Communication
Use clear Indonesian for user-facing explanations. Be concise but specific. Do not ask the user to repeat facts already recorded.


## Historical MPIN v5 implementation notes — superseded

The following historical MPIN v5 implementation decisions are retained only for traceability. They are NOT authorization to change MPIN. The OWNER-ONLY MPIN CHANGE FREEZE above takes precedence. Do not act on these notes unless the owner gives a new, explicit, operation-specific written instruction.


## Mandatory E2E quality gate
- Before every task, read `docs/v6/TESTING_AND_E2E_POLICY.md` in addition to the relevant feature docs.
- For user-visible or cross-role behavior changes, add/update and run the relevant Playwright E2E scenarios; run `npm run test:e2e` where the configured environment permits.
- Check GitHub Actions for the exact latest `preview` commit. Report PASS/FAIL/SKIPPED/BLOCKED honestly; missing secrets do not turn skipped authenticated tests into a pass.
- Do not declare work complete/release-ready while relevant E2E is failing or its skipped/blocked status is undisclosed. Follow the full test and reporting policy in the linked document.


## Current repository authority and supersession — 2026-12-14
- The active application repository is soKrizpy/b2b-v6. The older bits2bytes-v5 repository is historical and must not be used as the deployment source for the current Vercel project.
- Preserve the existing Vercel project bits2bytes, its linkage to soKrizpy/b2b-v6, the production domain https://bits2bytes.vercel.app, and the existing Supabase project ref enfqoofluceqrlcjemfu.
- The current production workspace supports Light and Dark only. Four-gemstone/violet directions in older notes are historical and superseded by docs/v6/DESIGN-SYSTEM.md.
- Owner authorization on 2026-12-14 is scoped only to release PR #11 (preview to main) and its resulting Production promotion after the exact PR-head CI and Preview deployment are verified. This does not authorize future releases, Vercel relinking, Supabase changes, Auth/MPIN changes, or student-data mutations.
- Older no-merge/no-deploy notes in dated handoffs remain historical records. They do not block this one explicitly approved release, but remain the default rule for all future releases unless the owner approves again.


## Sole active curriculum — mandatory
- Before any curriculum task, read `docs/CURRICULUM_AUTHORITY.md`. It is the single source of truth.
- Only `Scratch Beginner — 16 Topik` (Supabase module ID 29) exists as an active curriculum. It has 16 topics = 16 meetings; never use a 12-meeting JSON or old Begin to Scratch drafts.
- Scratch Intermediate and Scratch Advance are deferred. Do not create/import other modules without explicit owner approval.
- Old curriculum audit/draft files removed from active documentation are not to be reconstructed from chat history. Preserve module 29 topic IDs, ordering, content, quiz keys, Final Boss, and student progress.
- The Supabase backup schema `backup_curriculum_cleanup_20261216` is recovery-only. Do not restore or delete it without explicit owner approval.
