## 2026-12-14 — Current v6 release checkpoint (authoritative)

- Active repository: soKrizpy/b2b-v6. Development branch: preview; production branch: main. The v5 repository is historical for the current Vercel project.
- Current Preview application baseline fa365374b08b755ea3b8f7554b44253b83f3105d is READY. GitHub Actions run #596 passed validate, Playwright E2E, and migration-smoke on that exact commit.
- Student dashboard polish in this checkpoint: blue Light hero, lime Dark hero, readable progress card, stable tagline/theme-control placement, and responsive workspace navigation.
- Student home performance: active-module lookup is lightweight and detailed progress is loaded once; the full enrolled-module helper remains for pages that require all modules.
- Latest main Supabase server-key precedence fix is synchronized into preview. No live Supabase migration/data change, Auth/MPIN change, or student-data mutation is included in this release.
- Release PR #11 targets main. The documentation commit will update its head; verify CI and Preview for the final exact PR head before merging.
- Owner authorization dated 2026-12-14 covers this one release and its Production promotion only. Earlier dated "pending" and "do not deploy/merge" notes remain historical records and are superseded for this release only.
- Do not infer a roadmap stage percentage from this release checkpoint; stage completion still follows its own acceptance criteria.

---

## 2026-12-14 — Owner-approved Light Blue / Dark Lime palette (preview)

- Light Mode primary is Blue `#1677E8`; secondary Teal `#087F78`; achievement Gold `#A77B13`.
- Dark Mode primary remains Lime `#B7E432`; secondary Teal `#31D3C4`; achievement Gold `#DEBA4A`.
- Neutral backgrounds, surfaces, text, and borders are documented in `docs/v6/DESIGN-SYSTEM.md`.
- Keep both semantic CSS token layers synchronized. Student hero, progress, and CTA follow the active mode tokens; legacy hardcoded purple overrides are removed.
- Visual-only scope; no layout, feature, data, Auth/MPIN, Supabase, `main`, or Production changes.

## 2026-12-13 — Roadmap status reconciliation

## 2026-12-13 — Project journey recap and current acceptance checklist

This is the consolidated status for the Bits2Bytes v6 work carried out from 2026-12-01 through 2026-12-13. Treat this dated checkpoint as the current summary; older inherited v5 notes below remain historical evidence and must not override newer v6 decisions.

### Guardrails still in force
- Active repository: `soKrizpy/b2b-v6`; development branch: `preview`; stable/production branch: `main`.
- Keep the existing Vercel project `bits2bytes`, production domain `https://bits2bytes.vercel.app`, and Supabase project ref `enfqoofluceqrlcjemfu`.
- No new Supabase/Vercel project, project relink, domain change, force-push, or production promotion without explicit owner approval.
- Preserve student accounts, Auth, MPIN, and existing data. Do not perform schema/data/Auth/MPIN changes without explicit approval.
- Update this documentation set after meaningful work. Verify the exact commit's CI and deployment; a green CI or READY deployment alone is not authenticated owner acceptance.

### Journey by date
- **Dec 1–2 — Protection and MPIN foundation:** audited the legacy environment and preserved the existing Supabase/Vercel/domain. Built the controlled AES-256-GCM MPIN envelope path, Admin/Tutor role guards, lockout/audit handling, backup/restore tooling, and isolated rollout controls. Preview scope passed its recorded CI and owner checks; production login rollout remained separately gated.
- **Dec 3–4 — Lesson Engine and submission loop:** completed the agreed six-stage Lesson Engine scope for Begin to Scratch, including saved progress/revisit, tutor report, two-attempt quiz gate, and isolated Stage 3/4 test persistence. Submission/review/revision history was accepted on Preview. Performance instrumentation was added after a measured `/student/lessons` TTFB around 6.2 seconds; optimization must follow measured traces rather than guesses.
- **Dec 5–6 — Parent Hub and quality follow-through:** implemented the read-only Parent Hub progress, Tutor evaluation, quiz, and project review history against isolated test tables. Its implementation is recorded as complete for the agreed scope, but end-to-end role, responsive, and owner acceptance were still tracked separately.
- **Dec 7–8 — Quest Map and user administration:** introduced the Scratch Forest/16-topic Quest Map, explicit Tutor release, locked/available/in-progress/completed states, repeatable topic access, Final Boss gating, and Admin Pengguna hub. Multi-module and one-active-module rules were progressively aligned. Some accessibility/keyboard and responsive acceptance remained open.
- **Dec 9 — v6 repository alignment:** established `soKrizpy/b2b-v6` as the active source while keeping only `main` and `preview`; preserved the existing Vercel project, domain, and Supabase project.
- **Dec 10 — Schedule operations:** consolidated Admin calendar and Tutor schedule behavior; added atomic weekly group-series creation using existing series fields and an approved additive RPC migration. Schedule conflicts must reject the whole series rather than silently skip dates.
- **Dec 11 — Topic access and hardening:** unified Admin/Tutor topic opening and explicit student release; made released topics repeatable without resetting progress. Hardened multi-module alignment, Tutor schedule conflict handling, and several Admin API inconsistencies. The owner also reconciled the previously identified multiple-active-module student records.
- **Dec 12 — Workspace visual system and operational fixes:** retired the four gemstone themes in favor of Light/Dark only; applied the owner-provided PlayHub visual direction; corrected Student hero gradients and translucent progress card; improved Admin calendar and Tutor schedule cards; fixed calendar date retention, Tutor report eligibility, and active-module progress denominator. The one-active-module invariant was implemented in source with disposable PostgreSQL coverage; apply/rollout status must follow the separately recorded owner-approved migration evidence.
- **Dec 13 — Learning content, staff preview, and lesson presentation:** hardened Supabase SSR refresh across protected APIs; rebuilt only Begin to Scratch topic 1 (Kucing Berjalan) to 4 material + 8 practice nodes; added Admin/Tutor read-only per-topic preview. Duolingo/MiMo-style slides were requested for the Student Workspace. The visual-only Student Workspace treatment did not meet the requirement: the owner reported that all nodes still appeared on one page. A separate actual one-node-at-a-time slide deck was implemented for the Admin/Tutor staff preview; do not confuse that with Student Workspace completion.

### Acceptance checklist — implementation versus owner verification

#### Confirmed implemented in Preview source
- [x] Preserve existing repo/infrastructure identity and two-branch workflow.
- [x] Controlled MPIN v5 foundation and Admin/Tutor authentication/authorization safeguards for the agreed Preview scope.
- [x] Lesson Engine six-stage flow, saved progress/revisit, tutor report and quiz gating for the agreed Stage 3 scope.
- [x] Project submission, tutor review, revision request, resubmission, and history-preserving evidence.
- [x] Quest Map with explicit tutor release and repeatable unlocked topic access.
- [x] Admin Pengguna hub and multi-module-aware source paths.
- [x] Admin calendar/Tutor schedule improvements and weekly group-series source workflow.
- [x] Light/Dark-only appearance direction; four gemstone selector retired.
- [x] Protected API SSR session-refresh hardening.
- [x] Begin to Scratch topic 1 authored-content pilot (12 learning nodes).
- [x] Admin and Tutor read-only topic preview routes.
- [x] Actual one-node-at-a-time slide navigation in the Admin/Tutor staff preview source.

#### Incomplete, pending, or not yet owner-accepted
- [ ] **Student Workspace slides — P0:** render exactly one learning node/step at a time. Previous/Next must change the actual node content; inactive nodes must not remain visible elsewhere in the page/DOM. The owner has explicitly reported the current Student Workspace still shows all nodes on one page. Do not mark this feature complete based on segmented progress styling or sticky navigation.
- [ ] Student Workspace slide acceptance on Preview: test all node types, previous/next, reload/resume, mobile layout, and completed-node revisit.
- [ ] Apply the same student slide interaction pattern to all modules, not only Begin to Scratch, without changing the server-side access/progress contract.
- [ ] Review and accept the rebuilt topic 1 in the actual Student Workspace before applying its editorial standard to topics 2–16. Topics 2–16 have not been rebuilt in this Dec 13 content pass.
- [ ] Authenticated owner acceptance for Admin/Tutor staff preview slide navigation and read-only behavior.
- [ ] Full cross-role Preview regression: Admin, Tutor, Student, Parent Hub; desktop/mobile; Light/Dark; accessibility/keyboard checks.
- [ ] Re-measure Student lesson route performance using the existing instrumentation and address only evidenced bottlenecks.
- [ ] Resolve any remaining Stage 5 keyboard/accessibility and responsive acceptance items.
- [ ] Finish Parent Hub authenticated ownership/role and responsive acceptance.
- [ ] Confirm operational rollout state for each approved migration/RPC and any owner-gated MPIN/Tutor-password setting before Production planning.
- [ ] Final end-to-end MVP acceptance: student login → learn → quiz → submit → tutor review/feedback → student sees feedback → Admin can monitor persisted progress.
- [ ] Production merge/deployment remains a separate explicit owner decision; do not infer approval from a Preview success.

### Latest verified checkpoint at time of this update
- Preview source commit: `c20e095485c90f680e92a949fbd74fea789180e1` — `Align staff slide test with the mission opening slide`.
- GitHub Actions push run: [49080319876](https://github.com/soKrizpy/b2b-v6/actions/runs/49080319876) — **success**. This is CI evidence, not proof of student slide UX acceptance.
- Vercel Preview deployment: `dpl_CWDZRkmeQAh2rf9wZ7LrHRmcPo3M`; URL: https://bits2bytes-rhpaf9g7l-sokrizpys-projects.vercel.app; state was **BUILDING** at the time checked. Do not ask the owner to test until it becomes READY.
- No `main` merge, Production promotion, or new Supabase mutation is part of this documentation update.

\n---\n\n## 2026-12-12 — Owner decision: replace gemstone themes with two appearance modes
- [x] Retire Ruby, Sapphire, Amethyst, and Emerald as selectable themes.
- [x] Keep one appearance control with Light and Dark only.
- [x] Light follows the supplied blue-ish reference: pale blue page, white surfaces, blue gradient primary, restrained yellow highlights.
- [x] Dark follows the supplied purple-ish reference: deep violet page/surfaces, violet gradient primary, restrained yellow highlights.
- [x] Persist only `bits2bytes-mode=light|dark`; clear the legacy `bits2bytes-theme` key.
- [ ] Verify both modes on Admin, Tutor, Student, Parent Hub, desktop, and mobile in authenticated Preview.
- **Scope:** visual preference only. No role permissions, learning flows, data, Supabase schema, `main`, or Production changes.

# Bits2Bytes v6 Roadmap

Work sequentially. Each stage requires explicit acceptance criteria and verified results before scope expands.

> **Provenance:** This roadmap was inherited from the v5 predecessor. The detailed stage notes and percentages below are historical v5 implementation records, not verified v6 completion status. Re-audit the current v6 source, database baseline, and acceptance evidence before carrying any stage status forward.

## Stage 0 — Audit and protect
- Inventory legacy repositories and the current v6 repository.
- Read-only audit of Supabase schema, Auth, MPIN, RLS, functions, triggers, Storage, and Edge Functions.
- Verify Vercel project, environment-variable names (never values), deployment state, and domain mapping.
- Document backup, recovery, and migration options.
- **Exit:** evidence-backed inventory and owner-approved protection plan; no destructive changes.

## Stage 1 — Project foundation
- Scaffold compatible Next.js App Router + React + strict TypeScript project.
- Establish lint, typecheck, test, and build commands.
- Configure Supabase server-only client and server-only secrets.
- Define role/authorization patterns and initial RLS strategy.
- Add environment example containing names only.
- **Exit:** reproducible local setup; checks pass; no demo auth fallback; secrets absent.

## Stage 2 — Admin and MPIN (complete on Preview; Production rollout remains gated)
- Implement AES-256-GCM envelope encryption, per-record random DEK, server-side KEK, versioned ciphertext, student-bound AAD, hardened keyring validation, and DEK rewrap primitive. (Source committed; crypto tests pass.)
- Add request-scoped Supabase SSR client and trusted server-side Admin role guard. (Source committed.)
- Preserve legacy student login by default. `POST /api/student/login` keeps the bcrypt Edge Function unless `MPIN_V5_LOGIN_ENABLED=true`; the gated v5 path reserves a persistent attempt, decrypts server-side, compares six digits with `timingSafeEqual`, and exchanges a server-generated one-time Auth token into SSR cookies. No Auth tokens are returned in JSON.
- Add additive migration for v5-isolated private lockout, credential/audit tables, Admin functions, and service_role-only public PostgREST wrappers. (Applied to approved Supabase production project on 2026-12-01; post-apply object/grant checks passed. Legacy `students.mpin` values remain unchanged.)
- Add Admin student list using verified non-secret fields only. Admin list links to the new MPIN management page.
- Add Admin MPIN reveal/update UI and server routes. Reveal auto-hides after 15 seconds; Admin endpoints require trusted Admin authorization, same-origin metadata, server-side encryption/decryption, and `MPIN_V5_ADMIN_ENABLED=true`.
- Separate Admin enrollment from student login rollout: `MPIN_V5_ADMIN_ENABLED` allows controlled enrollment first; `MPIN_V5_LOGIN_ENABLED` remains false until all required students are enrolled and tested.
- Add Admin Auth login and trusted role verification. Add Tutor Auth login, `/api/tutor/session`, trusted `profiles.role = teacher`, and a server-guarded Tutor landing page.
- Add streaming 1 KB body limits, generic public errors, constant-time MPIN comparison, same-origin guards, and route-level regression tests.
- Add encrypted keyring backup/restore utility using an independent 256-bit recovery key. (Implemented and tested. A ciphertext-only backup is stored at `ops/backups/mpin-kek-backup-2026-12-01.json`; in-memory restore verification matched the Preview keyring. Owner must store the separately provided recovery-key file offline.)
- CI run `46696644824` passed on commit `e2d551c7efe7ec19683c12be3ef73e75d4c901e5`: TypeScript, 68 unit tests across 10 files, production build, and PostgreSQL 17 smoke applying both MPIN migrations. The smoke exercises DEK rewrap, service-role grants, pagination, audit outcomes, and stale-envelope concurrency protection.
- Vercel project `bits2bytes` is now verified as linked to `soKrizpy/bits2bytes-v5` on `preview`; Preview builds are successful. The Preview environment currently has no `SUPABASE_SECRET_KEY`, while the privileged key is Production-only. No KEK, recovery key, MPIN v5 credentials, or student account changes have been made.
- Preserve all legacy Auth identities/passwords, bcrypt values, tables, functions, triggers, policies, Edge Functions, and data until the v5 transition is fully tested.
- **Exit: MET for controlled Preview scope (2026-12-02).** The approved Production migrations and read-only integrity/privilege checks are complete; required Preview key configuration, enrolled credential scope, security/CI checks, and owner browser acceptance have passed. The owner confirmed recovery-key custody and completed all six final Preview browser regression checks. Production login remains on the legacy path; Production rollout, Production deployment, and merge to `main` remain separately gated.

## Stage 3 — Lesson Engine (100% complete for owner-approved scope on Preview)
- First curriculum: **Begin to Scratch**, module ID `11`, 16 topics with stable `engine_topic_id` values.
- Reusable six-stage workspace is implemented: Brief, Materials, Practice, Check, optional Challenge, and required Submission.
- Current authored curriculum: 16 topics × 13 nodes = 208 nodes; each topic has 3 material nodes, 6 practice nodes, complete-code guidance, test/debug instructions, and 3 open-ended Uji Pemahaman questions with answer guidance.
- Formal Quiz remains separate: 5 questions × 4 options; exactly 2 attempts; server-side scoring and best-score aggregation; immutable snapshots; Quiz gate requires project evidence and a submitted Tutor report.
- Tutor report draft/submit and Student Parent Hub are implemented against the six isolated `stage3_test_*` tables. No primary progress/report/quiz table swap has been approved or performed.
- **Owner acceptance (2026-12-04): 100% for the agreed Stage 3 scope.** Admin topic/project editor and student project brief display were confirmed working by the owner on the latest Preview. Automated CI passed on commit `ac6140985b393edaba9dcbdb7f8286fb96729263`; Tokyo Vercel Function region alignment is deployed READY on Preview.
- **Scope adjustment:** the 16 authored `.sb3` project assets and Scratch runtime checklist are deferred by owner and are not blockers for Stage 3 closure. Admin can enter/edit project briefs manually. This does not claim the `.sb3` assets exist.
- **Exit met for agreed scope:** persistent Student progress and read-only revisit; required project evidence; same-student/topic Tutor report; Quiz lock/unlock; two immutable attempts and best score; Parent Hub; direct-read answer-key isolation; cross-role/API regression; owner Preview acceptance.
- Continue performance monitoring in every subsequent stage. Production, `main`, and legacy primary progress/report/quiz table swap remain gated.

## Stage 4 — Project submission and feedback (complete on Preview)
- Reuse the existing Stage 3 student submission and Tutor session-report flows; do not create a parallel upload or feedback path.
- Add an explicit project review decision: `approved` or `revision_requested`, with required constructive feedback and reviewer identity/timestamp.
- Only the assigned Tutor for the meeting/student/topic may review. Student may see the decision and feedback but cannot edit the review.
- Allow a student to submit a revised artifact after a revision request; preserve prior submissions/review history rather than overwriting evidence.
- Show review status and feedback in the Student lesson workspace and Tutor queue; keep Quiz release rules unchanged unless separately approved.
- Use isolated `stage4_test_*` persistence initially; do not swap to primary legacy tables.
- **Exit: MET (2026-12-04).** Submit → review → approve/request revision → resubmit → final decision is persisted and history-preserving; CI passed 169 unit tests, typecheck, production build, and migration smoke; owner confirmed all live Preview checks succeeded.

## Stage 5 — Student dashboard and Quest Map (active; implementation checkpoint 90%)

- Keep the Student home concise: greeting/progress hero plus up to three real upcoming class schedules.
- [x] Implement `/student/lessons` as **Quest Map**, not a generic list of lesson cards.
- [x] Begin to Scratch renders as one Scratch Forest island with 16 connected topic nodes; each node reflects server-derived Locked, Available, In Progress, or Completed state.
- [x] Reuse existing Lesson Engine server-side release/progress records. Tutor must explicitly release a topic; meeting time alone does not unlock it, and releasing one node never unlocks the next.
- [x] Completed topics remain revisitable. Completion requires Brief, Materials, Practice, Check, and Submission (each completed or intentionally skipped), a complete submitted Tutor report, and both allowed Quiz attempts.
- [x] Final Boss unlock is computed server-side only when exactly 16 nodes are complete and the module assignment/module are active. Student attempt flow has server-side answer-key scoring, two-attempt limit, best-score persistence, and duplicate-attempt conflict handling.
- [x] Student lesson workspace direct-URL access rechecks explicit Tutor release and active module assignment before reading workspace data. Progress, submissions, project versions, and reviews are queried using the authenticated student's ID and selected topic ID.
- [x] Regression tests authored for Quest Map state aggregation, component rendering/accessibility, explicit Tutor release filters and assignment/module gating, direct workspace authorization/student scoping, Final Boss gate/data scope, and Final Boss attempt API behavior.
- [x] Source review confirms mobile module grid collapses to one column at <=700px. Keyboard focus styling was strengthened in commit `33614ca7325601dead829b1b1df081c7ff1200e8`; however, the owner reported Tab/Enter navigation did not work in Preview, so keyboard acceptance is **failed/pending re-test**. Source inspection is not browser/device acceptance.
- **Checkpoint 2026-12-08: 90% implementation.** Preview deployment is READY; the authenticated Student Quest Map loaded with five assigned modules and 16 nodes. Owner manually confirmed that the module selector and Module Saya open/close interactions work. GitHub Actions CI and Preview build passed (329 tests across 67 files, typecheck, lint, and production build).
- Three additional regression suites were added: `student-release-access.test.ts`, `student-workspace-access.test.ts`, and `final-boss.test.ts`. The review also confirmed there is no jsdom or React Testing Library in the current package, so no new testing dependency was added solely for interactive tests.
- **Verification still pending:** keyboard focus and screen-reader checks, responsive desktop/mobile Preview review, and final owner acceptance. CI and Preview build have passed; the owner has manually accepted selector and Module Saya open/close interactions.
- Visual direction remains lightweight flat-shaded low-poly islands, connected winding path, bright fantasy adventure, and compatibility with Ruby/Sapphire/Amethyst/Emerald light/dark tokens. Continue optimizing LCP/rendering without heavy media.
- **Exit:** server-authorized release and access, correct state transitions, all 16 nodes and Final Boss gate, responsive/accessibility coverage, automated tests passing, and owner Preview acceptance.

## Stage 6 — Parent Hub (implementation complete; verification pending)
- Keep Parent Hub inside the authenticated Student Workspace, per owner-approved login/workspace agreement; do not create a separate Parent login or infer a parent-child relationship model.
- Present read-only learning progress, Tutor evaluation/note, Quiz best score and attempt history, plus immutable Stage 4 project versions and Tutor review decisions/feedback.
- Derive all student scoping from the trusted server session; never accept a client-supplied student ID as authorization.
- Keep project history queries bounded, parallel, and scoped to released topic IDs and the authenticated student. Use existing isolated `stage4_test_*` data; do not create new tables or migrate primary/legacy data without approval.
- Distinguish missing Tutor evaluation fields from an actual score of zero. Render only validated HTTP(S) project links.
- **Implementation: 100% for the agreed scope.** Progress, Quiz, Tutor evaluation/note, immutable project versions, and review decisions/feedback are implemented as read-only views. **Acceptance remains pending:** role/ownership tests, CI, responsive/accessibility review, Preview owner acceptance, and runtime performance measurement.

### Stage 6 implementation checkpoint — 2026-12-04
- Added project-version/review-history display to `/student/parent-hub`, using `stage4_test_project_submissions` and `stage4_test_project_reviews` with student and released-topic filters.
- Added a pure review-history mapper and unit tests for version association, pending reviews, and newest review selection.
- Added duration/count-only Parent Hub project-history instrumentation. Queries are bounded to the latest 100 submission/review rows; results are grouped by topic and ordered by version for display.
- Added top-level read-only progress counts for completed topics, projects waiting for Tutor reports, approved versions, and revision-requested versions. Clarified empty report state and treat out-of-range/missing Tutor ratings as `Belum dinilai`.
 - Added server-page tests for 401/403 rejection, session-derived student scoping, released-topic filtering, empty-topic query avoidance, and fail-closed behavior on project-history read errors.
 - Read-only privilege check confirmed both Stage 4 project tables have RLS enabled, no policies, no SELECT for `anon`/`authenticated`, and SELECT for `service_role`; Parent Hub uses the server-only admin client only after the Student role guard.
- Read-only live schema inspection confirmed the selected Stage 4 fields and unique review-per-version constraint. No database rows or schema were changed.
- Improved Tutor evaluation rendering so missing values display `Belum dinilai` rather than misleading zero stars; notes display even when some ratings are absent.
- Source changes are committed to `preview`; **no build, CI, deployment, or live browser verification has been run**. Stage 6 remains in progress and must not be marked 100% yet.

## Stage 7 — LMS operations

- Schedule, sessions, attendance, invoices, and certificates.
- Monthly Progress Report draft/publish flow and Gemini-based drafting are implemented; the Gemini API key is registered in Vercel Preview (secret value remains masked and runtime success is not yet verified).
- Invoice share tokens are signed, stored as hashes in `invoice_share_links`, and have a 30-day expiry.
- **2026-12-08 follow-up:** public report access now requires the presented token hash to match the active, unexpired registry row. Admin billing now has a same-origin, Admin-only revoke endpoint and a **Cabut Link** action. Reissuing a link replaces the previous registry hash, so the previous link becomes invalid.
- Added a route regression test for Admin invoice-link revocation. Tests, typecheck, CI, and Preview browser verification have **not** been run for this follow-up. No build/deploy, new DB migration, or Production/main change was made.
- Remaining: run tests/typecheck/CI when authorized; verify the applied Supabase follow-up migration exposes the expected RPC/table in the existing project; safely exercise Gemini runtime and issue/revoke/reissue invoice links in Preview; owner browser acceptance.
- **Exit:** operational records are correctly scoped and auditable, and the full Preview operational journey is verified.

## Stage 8 — Gamification and Cyber Pet
- XP, levels, streaks, badges, quests, rewards, and meaningful pet interactions.
- **Exit:** rewards derive from validated learning events and cannot be trivially forged client-side.

## Stage 9 — Hardening and release
- Security, RLS, accessibility, responsive UI, regression, performance, and deployment review.
- **Exit:** owner-approved release checklist and production deployment.

## Global MVP gate
The critical end-to-end journey is: student login → complete one topic → complete quiz → submit project → teacher feedback → student views feedback → Admin monitors persisted progress. Do not prioritize secondary features over this journey.


## Live status reconciliation — 2026-12-02

This snapshot supersedes older conflicting Stage 2 statements above:

- Both MPIN v5 migrations are recorded in the approved Production Supabase migration history: `20261201154316 / student_mpin_v5_envelope_and_audit` and `20261201165835 / student_mpin_v5_rewrap`.
- Live read-only database counts: 12 students, 5 v5 credentials, 7 students without v5 credentials, 12 non-null legacy MPIN fields, and 12 audit events (5 successful updates, 6 successful reveals, 1 failed reveal; zero rewrap events in this snapshot).
- Missing credential names: Farras Fauzan, Hami, Haufan, Kenzie, Nazmi, Rayyan, Zaky. Auth ban check showed only Kenzie currently banned; the other six were not currently banned. Auth ban state is not a complete business-status field, so reconcile operational status before deciding enrollment scope. Do not alter account status.
- Owner reports successful Admin/Tutor/student login on the currently active legacy login path and a successful Admin MPIN save. These reports do not constitute v5 student-login acceptance.
- `private.admin_deactivation_lock` has RLS disabled. Direct privilege checks show no SELECT/INSERT for `anon` or `authenticated`; keep as a separate defense-in-depth finding pending reviewed remediation.
- README commit `5d76c25bab5a6e0df6c7e437d227d0b8342846aa` passed CI run `46828720882` (migration smoke, TypeScript, unit tests, production build).

**Stage 2 remains incomplete.** Confirm enrollment scope, enroll all required active students, verify envelope/audit integrity, test v5 login and role/session boundaries, exercise lockout/deactivation and rewrap, then complete the final security/regression audit. Keep `MPIN_V5_LOGIN_ENABLED=false` until acceptance and owner approval.


## Enrollment scope confirmed — 2026-12-02 (latest)

This supersedes the earlier 5-credential / 7-missing snapshot above.

- Owner confirmed Farras Fauzan, Hami, Kenzie, and Nazmi are excluded from v5 enrollment.
- Haufan, Rayyan, and Zaky are in scope; owner reports enrollment complete. Read-only Production verification confirms all three have v5 credentials.
- Live counts: 12 students; 8 encrypted v5 credentials; 4 without credentials (the four excluded accounts); 18 audit events; 8 successful Admin updates; 0 successful rewrap events.
- Identity checks inspected credential presence only, not MPIN values or encrypted envelope contents. All 12 legacy MPIN fields remain preserved.
- CI run [46828999138](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46828999138) passed: typecheck, unit tests, production build, and PostgreSQL 17 disposable migration/RPC smoke.

**Stage 2 is not complete.** Next: exercise and verify the live DEK rewrap workflow, complete real v5 student login and session tests (including Joni), lockout/deactivation and Admin authorization tests, then run final security/regression audit. Keep `MPIN_V5_LOGIN_ENABLED=false` until all acceptance criteria pass and owner approves activation.


## Controlled live-test status — 2026-12-02 (latest)

- 8/8 enrolled credentials use the active KEK key ID `k2026-12-01`; no old-key envelope exists, so production DEK rewrap is not required now. The route and its idempotent/partial-failure/concurrency behavior passed unit and disposable PostgreSQL tests; no live rewrap was run.
- All 8 enrolled accounts have unique valid normalized contacts, confirmed Auth users, student role, and no active Auth ban. Four owner-excluded accounts remain unenrolled.
- Private MPIN credential/audit/lockout tables: RLS enabled; no direct table privileges for anon, authenticated, or service_role. Only service-role RPC wrappers are used.
- Preview-only controlled E2E gate is temporarily on: `MPIN_V5_LOGIN_ENABLED=true` for Vercel branch `preview`. Production configuration remains untouched and login stays on the legacy path there.
- Latest Preview deployment is READY: [open deployment](https://vercel.com/sokrizpys-projects/bits2bytes/3uXVwVyi1CaoXQo1qQmDf7cbbcmq), commit `a09cd9440708ef9fdaad3c68382385a3a8f53cff`. Test student login with Joni at https://bits2bytes-git-preview-sokrizpys-projects.vercel.app/student/login; do not send MPIN through chat.
- CI run [46832926543](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46832926543) passed TypeScript, unit tests, production build, and PostgreSQL 17 migration/RPC smoke.
- Separate outstanding items: owner confirmation that the recovery-key file is safely stored offline/password manager; actual live v5 student login/session check; final scoped regression review. Supabase Auth leaked-password protection is disabled (separate project-hardening item); Parent Hub SECURITY DEFINER advisor warning was inspected and its function checks authenticated student identity, role, and module assignment.

**Stage 2 is not yet 100%.** Keep Production login disabled and do not merge `main` or deploy Production. Complete the controlled Preview login check, verify recovery-key custody, then close Stage 2 only after final evidence review.


## Stage 2 — checkpoint operasional 2026-12-02

- **Bukti live yang dikonfirmasi pemilik:** Joni berhasil login melalui browser Preview dan halaman `/student` menampilkan sapaan Joni serta status sesi terverifikasi. Pemilik mengonfirmasi tampilan tetap tersedia setelah Ctrl+R.
- **Temuan dan perbaikan:** halaman siswa tidak memiliki kontrol logout. Branch `preview` kini menambahkan tombol Keluar dan `POST /api/student/logout`. Route memakai SSR Supabase, same-origin guard, `auth.signOut({ scope: "local" })`, respons no-store, dan pesan gagal generik. Tidak ada perubahan DB atau migrasi.
- **Regression tests ditambahkan:** local-session signout, cross-origin rejection, Supabase error, dan exception handling. Status CI/deployment masih pending pada saat catatan ini ditulis.
- **Belum boleh ditandai selesai:** menunggu CI hijau, Preview deployment READY, uji logout browser, verifikasi sesi tidak dapat mengakses `/student` setelah logout, pemeriksaan log tanpa rahasia, dan konfirmasi pemilik menyimpan recovery-key file secara offline.
- Tidak ada perubahan pada Production, Supabase Production, `main`, atau domain produksi.


## Logout Admin dan Tutor — 2026-12-02

- Menambahkan tombol Keluar pada halaman Admin (`/admin/students`) dan Tutor (`/tutor`).
- Keduanya menggunakan komponen sesi bersama dan endpoint `POST /api/session/logout`; endpoint memvalidasi same-origin dan memanggil Supabase SSR `auth.signOut({ scope: "local" })`, sehingga hanya sesi browser saat ini yang dicabut.
- Setelah logout berhasil, Admin diarahkan ke `/admin/login` dan Tutor ke `/tutor/login`. Kegagalan tidak mengklaim sukses dan ditampilkan dengan pesan aman.
- Pengujian route mencakup sign-out lokal, penolakan cross-origin, error Supabase, dan exception server. CI/deployment Preview dan pengujian browser Admin/Tutor masih menunggu; jangan tandai selesai sebelum semuanya lulus.
- Endpoint ini tidak mengubah data akun, MPIN, tabel, atau konfigurasi Production.


## Dashboard session-refresh and performance remediation — 2026-12-02 (latest)

- Preview runtime logs from deployment `7db875e493161cafff177f63a65aa8a23ff6dec3` showed 14 cookie-write errors on Admin/Tutor/MPIN routes and 5 runtime timeout events (up to 300 seconds) associated with Admin/MPIN requests. These observations explain a concrete server-side failure mode; they are not a complete browser performance benchmark.
- Root cause: Supabase SSR `auth.getUser()` can refresh an expiring session and call the SSR cookie adapter. In a Next.js Server Component, `cookies().set()` is not permitted. The previous adapter allowed this exception to escape, resulting in failed or stalled page requests.
- Commit [`6f74f4b`](https://github.com/soKrizpy/bits2bytes-v5/commit/6f74f4bf5791f5607a6c8e566a4bbef58a3f39de) adds `src/middleware.ts` for protected Admin/Tutor/Student routes. It refreshes Supabase sessions before rendering, propagates refreshed cookies to the downstream request and response, skips public login pages, and avoids an Auth round-trip when no session cookie exists.
- `src/lib/supabase/server.ts` now safely ignores cookie writes attempted from Server Components; Route Handlers and Server Actions retain normal cookie persistence. Page-level role authorization remains server-side and still checks the trusted `profiles.role`; middleware is not a substitute for role authorization.
- Added `src/middleware.test.ts`: refresh-cookie propagation, no-session fast path, and public-login bypass.
- GitHub Actions [run 46866789517](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46866789517) passed: TypeScript, unit tests, production build, and disposable PostgreSQL 17 migration/RPC smoke.
- Vercel Preview deployment [`dpl_4ApwnG6nTR1wXjx64LZaqBYgfwD9`](https://vercel.com/sokrizpys-projects/bits2bytes/4ApwnG6nTR1wXjx64LZaqBYgfwD9) is READY on branch `preview`. Production, Supabase schema/data, `main`, and the production domain were not changed.
- **Live browser performance acceptance remains pending.** The owner must compare first-load and refresh behavior for Admin, Tutor, and Student on the Preview branch URL, confirm sessions remain valid, and report whether Admin is responsive. After real page requests, inspect Preview runtime logs for recurrence of cookie-write errors or 300-second timeouts. Do not claim the overall dashboard performance issue is fully resolved until this live check passes; no numeric LCP/TTFB benchmark has yet been collected.


## Admin student-list performance optimization — 2026-12-02

- Inspection of the active `admin-list-users` Supabase Edge Function found an N+1 Auth lookup: it called `auth.admin.getUserById(profile.id)` once for every profile, although the Admin student-list page only renders student ID, display name, and WhatsApp contact.
- The Preview application no longer invokes that Edge Function for the student list. New server-only helper `src/lib/admin/list-students.ts` runs after the existing `requireAdmin()` trusted-role check, selects only student profiles, then fetches student details in one batched `IN` query. It does not read MPIN data or Auth user records.
- No Supabase Edge Function, database schema, production data, MPIN credential, login, logout, or Production environment was changed. The existing Edge Function remains untouched for other callers.
- Added `src/lib/admin/list-students.test.ts` covering batched query behavior, empty result handling, and both query-failure paths.
- Commit [`e801b0d`](https://github.com/soKrizpy/bits2bytes-v5/commit/e801b0d48d05ff29418be3ccbef8036f9ff72be7) is on `preview`.
- GitHub Actions [run 46868387861](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46868387861) passed: TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- Vercel Preview deployment [`dpl_GF1HUNH9joo1iy1iyE8h55ihfwxg`](https://vercel.com/sokrizpys-projects/bits2bytes/GF1HUNH9joo1iy1iyE8h55ihfwxg) is READY.
- **Live performance acceptance remains pending.** The owner must test the Admin student list on Preview, confirm all expected students and MPIN-management links remain present, and compare perceived initial-load and refresh speed. No numeric browser timing benchmark has yet been collected. Tutor and Student performance are still open items if they remain slow after this Admin optimization.


## Stage 2 — final technical security review — 2026-12-02 (latest)

This entry supersedes the older pending-status notes above where they conflict.

- Latest source commit: `b240374f1dbe3228a1a90c6f08c3c1e051191b2c` on `preview`.
- CI run [46871599075](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46871599075) passed both jobs: TypeScript, unit tests, Next.js production build, and PostgreSQL 17 migration/RPC smoke. The smoke verifies lockout attempt reservation/threshold behavior, audit outcomes, Admin RPC authorization, service-role-only grants, legacy MPIN isolation, DEK rewrap pagination/idempotency, and stale-envelope concurrency protection.
- Additional regression coverage: browser state-changing requests now fail closed when the `Origin` header is missing or malformed; foreign/cross-site origins are rejected. The v5 student login test now explicitly verifies an Auth-banned student cannot create a session even with the correct MPIN.
- Vercel Preview deployment [`dpl_8wqVUqzY1Nuz33iRsNzjHLUEjxRr`](https://vercel.com/sokrizpys-projects/bits2bytes/8wqVUqzY1Nuz33iRsNzjHLUEjxRr) is READY for commit `b240374`. The last 50-minute Preview runtime-log query returned no error/warning events; this is not a substitute for the owner's browser regression check.
- Owner-confirmed earlier browser tests: Joni's v5 student login succeeded and survived refresh; Admin, Tutor, and Student logout flows were reported working. The owner most recently reports the dashboards feel faster. No numeric LCP/TTFB benchmark has been collected.
- Read-only Production metadata check: 8 encrypted v5 credentials exist; all 8 use active KEK ID `k2026-12-01`; zero use a different key. A live DEK rewrap is not required for the current dataset. Audit totals: 8 successful updates, 13 successful reveals, 3 failed reveals; no rewrap event is expected because all envelopes already use the active key. No MPIN values or ciphertext payloads were read.
- Read-only privilege review: private MPIN credential, audit, and v5 lockout tables have RLS enabled and no direct grants to `anon`, `authenticated`, or `service_role`; private implementation functions are executable only by `postgres`; exposed public MPIN RPC wrappers are executable by `service_role` only.
- Existing project-wide advisor findings were reviewed, not silently changed: Supabase Auth leaked-password protection is disabled; `public.get_my_parent_hub_module(bigint)` is SECURITY DEFINER and executable by authenticated users, but its body checks `auth.uid()`, student role, and active module assignment before returning the caller's own module data. These are tracked as separate hardening items, not new Stage 2 code changes.
- Legacy `private.admin_deactivation_lock` still has RLS disabled, but the read-only privilege check found grants only for `postgres`; no access was granted to application roles. It remains a defense-in-depth finding. No production DDL or policy change was made.
- Production login remains on the legacy route; v5 login testing is confined to Preview. No Production Vercel setting, Supabase Auth setting, schema, account, MPIN, Edge Function, production domain, or `main` branch was changed during this review.

**Stage 2 is technically verified but not yet owner-closed.** Two owner-only acceptance items remain: (1) confirm the separately supplied recovery-key file is stored offline or in a password manager; and (2) perform a quick browser regression on the latest Preview build after the stricter Origin check, covering Admin MPIN reveal/update and all three logout flows. Do not mark Stage 2 100% until those confirmations are received. The residual project-wide advisor findings above remain separately documented and require separate approval if the owner wants them remediated.


## Stage 2 — final owner acceptance and closure — 2026-12-02

This is the authoritative Stage 2 status and supersedes older pending/incomplete statements in the chronological snapshots below.

- **Status: 100% complete for the controlled Preview scope.**
- Recovery-key custody: owner confirmed the separately supplied recovery-key file is stored safely.
- Owner completed all six final browser regression checks on the latest Preview build: Admin MPIN reveal/hide and auto-hide; Admin MPIN update using the existing value; Admin logout and protected-route denial; Tutor login/logout and protected-route denial; Joni student v5 login/logout and protected-route denial.
- CI run [46871599075](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46871599075) passed TypeScript, unit tests, Next.js production build, and PostgreSQL 17 migration/RPC smoke. Coverage includes lockout reservation/thresholds, audit outcomes, Admin RPC authorization, service-role-only grants, legacy MPIN isolation, and DEK rewrap pagination/idempotency/stale-envelope concurrency.
- Latest Preview deployment for this closure: [READY deployment](https://vercel.com/sokrizpys-projects/bits2bytes/A3ta7VihsKjQPxM5xoDabZxV3ic4), branch `preview`, source commit `3f51305bfe0f89351bdfc053621e1a9a7740e4d0`. The last 50-minute Preview runtime-log query returned no error/warning records.
- Production student login remains on the legacy route. This closure does not authorize Production flag changes, deployment, additional Supabase mutations, or merge to `main`.
- Separate project-wide findings remain tracked outside Stage 2: Supabase Auth leaked-password protection is disabled; the Parent Hub SECURITY DEFINER finding was reviewed and its function checks caller identity, student role, and active module assignment; `private.admin_deactivation_lock` has RLS disabled but grants only to postgres. No remediation was applied here.
- Owner reports dashboard responsiveness improved; no numeric LCP/TTFB benchmark was collected. Continue quantitative performance measurement as a separate follow-up, not as an open Stage 2 acceptance gate.

**Next: Stage 3 — Lesson Engine.**


## Stage 3 — Owner-confirmed Quiz and review-access rules — 2026-12-02

- Formal Quiz is limited to **two attempts per student/topic**. Preserve both immutable attempts and snapshots.
- Parent Hub reports the **best score** across attempts (maximum score for that student's topic), not the most recent score. If only one attempt exists, report that score. The aggregation must be server/database-derived and student/topic-scoped.
- Students may reopen materials for any topic previously released/available to them, including completed topics. Review is read-only and must not reset or mutate progress, submissions, tutor reports, Quiz attempts, snapshots, or Parent Hub results. It does not grant access to never-released topics.
- These rules are now part of the Stage 3 acceptance criteria in docs/LESSON_ENGINE_CONTRACT.md; no pass threshold or certificate policy is implied.


## Stage 3 progress checkpoint — 2026-12-02 (migration provenance reconciliation)

**Verified progress: 50% (5 of 10 preparation/implementation gates).** This measures completed audit/design gates, not delivered Lesson Engine functionality. No Lesson Engine UI or Stage 3 database implementation is claimed complete.

Completed:
1. Read-only application and curriculum audit, including the 16-topic Begin to Scratch identity map.
2. Owner-approved Lesson Engine contract: six-stage workspace, tutor-report Quiz gate, two Quiz attempts, Parent Hub best-score rule, and read-only review of previously released topics.
3. Read-only live database baseline and behavior audit, documented in [STAGE3_DB_BASELINE_AUDIT_2026-12-02.md](./STAGE3_DB_BASELINE_AUDIT_2026-12-02.md).
4. Exact read-only migration ledger reconciliation: current ledger has **71 records** (the Dec 1 audit's 69 was its earlier point-in-time count, before the two v5 MPIN migrations).
5. Cross-repository migration provenance map: **68/71** live records have candidate source files across `bits2bytes-v5/preview`, `b2b-v3/preview`, `b2b-v2/main` plus its release audit branch, and `my-lms/main`; **3 source files remain missing**. See [STAGE3_MIGRATION_SOURCE_RECONCILIATION_2026-12-02.md](./STAGE3_MIGRATION_SOURCE_RECONCILIATION_2026-12-02.md).

Current blockers before Stage 3 schema implementation:
- The complete historical migration baseline is still not reproducible: 3 source files are missing, and candidate matches do not prove byte-for-byte equivalence with SQL applied to the live database. Nine newly recovered historical files also contain known drift/caveats that require review.
- Stage completion currently couples formative Check to formal Quiz and permits skipping mandatory Submission.
- The Quiz save RPC trusts supplied score/snapshot and does not enforce the tutor-report gate.
- Authenticated users can directly select answer-bearing lesson content and legacy Quiz answer columns.
- Historical topic review currently depends on active release/assignment state; durable prior-release semantics must be implemented.

Next exit gate: recover or authoritatively snapshot the 3 missing migration sources, verify provenance and data-changing statements, create a schema-only baseline, then build/test it on disposable PostgreSQL 17. Only after that may additive Stage 3 migrations be prepared for review. No live Supabase DDL/DML, Production deployment/configuration change, or merge to `main` is authorized by this checkpoint.


## Stage 3 isolated Supabase test tables — 2026-12-02

Owner explicitly approved creating isolated test tables inside the existing Supabase project (no new Supabase project or paid branching). The following six additive tables now exist in `public`, all prefixed `stage3_test_`:

- `stage3_test_student_topic_stage_progress`
- `stage3_test_student_topic_submissions`
- `stage3_test_topic_release_events`
- `stage3_test_session_reports`
- `stage3_test_topic_quiz_attempts`
- `stage3_test_topic_quiz_attempt_snapshots`

Safety boundaries:
- No existing production table, row, function, policy, Auth account, or Edge Function was changed. New test tables reference existing student/topic/meeting/profile identities through foreign keys but hold their own independent records.
- RLS is enabled on all six tables. Direct table privileges are revoked from `anon` and `authenticated`; only trusted server-side `service_role` has table privileges. No public Data API client access is intended.
- Quiz attempts are limited to attempt numbers 1 and 2 per student/topic; attempt and snapshot rows reject UPDATE/DELETE to preserve test history.
- No test records have been seeded. Do not use real student-facing flows until server routes explicitly target the test tables and all authorization checks are in place.
- Migration source is tracked on `preview`: `supabase/migrations/20261202195100_stage3_lesson_engine_test_tables.sql` and `supabase/migrations/20261202195200_harden_stage3_test_trigger_search_path.sql`.
- Supabase migration application and post-apply checks succeeded. The initial trigger search-path advisor warning was corrected. The remaining RLS-no-policy informational findings for these tables are intentional: application roles have no grants; only service_role can access them. Existing unrelated advisor findings remain unchanged.

This isolated schema work does not close the migration-source reconciliation blocker for changes to existing core tables. Stage 3 feature delivery remains unimplemented; keep its roadmap percentage unchanged until Lesson Engine code and acceptance tests are delivered. Once the test flow is stable, prepare a separate reviewed migration that maps the proven behavior to the existing primary tables; do not rename/drop/swap production tables automatically.


## Stage 3 — first Lesson Engine vertical slice — 2026-12-02

Implementation has started on `preview` using the six isolated `stage3_test_*` tables. This is an initial student-side vertical slice, not completion of Stage 3.

Delivered in source:
- Server-side student role verification continues to use the existing `requireStudent()` guard and trusted `profiles.role`.
- First curriculum is module 11, Begin to Scratch. The student topic list is derived from the existing active assignment plus released past meetings; it also checks the isolated durable release-event table for prior access.
- New Student Lesson routes: `/student/lessons` and `/student/lessons/[topicId]`; Student home now links to the lesson list.
- One reusable six-stage client workspace: Brief, Materials, Practice, Check, Challenge, Submission.
- Formal Quiz is not rendered in the Lesson workspace. Check is a non-scored reflection.
- Student-facing content is loaded through the server-only Supabase admin client after verifying the student's own session and release status. The payload includes only learningPath/challenge content; answer-key fields are recursively stripped, and formal Quiz/legacyQuiz arrays are not returned.
- Stage progress writes use only the isolated test progress table. Server route enforces ordered completion; only Challenge may be skipped; Submission cannot be marked complete until a project record exists.
- Main project URL/note submissions write only to the isolated test submission table, require Brief/Materials/Practice/Check completion, validate URL and length, and update the student's existing topic row on resubmission.
- State-changing routes use same-origin checks, strict JSON parsing, trusted session role, server-derived student identity, and no-store responses.

Current source commits (all on `preview`):
- `5444866166848cc6964202e7bfb0b30bf4954e3c` — isolated server-side student lesson data access.
- `abb83e60becd33cd89c7f4513bca2c313f7d7399` — stage progress route.
- `ec017225f6d093a671ae410c3e03c9ee1087690a` — required project submission route.
- `c0529d06f1e4e18433c959c729e521cebc501cb7` — reusable six-stage workspace UI.
- `a2e76ad9c5f4378deaa91d4fb380226d7295488f` — released topic workspace route.
- `5d4c0c00a382158cf75b7ec340b7609cfd1fd19f` — Begin to Scratch topic list.
- `ebf1174d2e240c2cb8d0c65944070b0a0af761a7` — link Student home to Lesson Engine.

Verification status at this checkpoint:
- Vercel Preview deployment for `ebf1174` is building; no successful build result has yet been recorded.
- GitHub workflow-run lookup for this commit returned no workflow runs; do not claim CI passed.
- No browser acceptance test has been run yet.
- No test data was inserted into the six test tables.
- No production table, Auth account, MPIN flow, Production environment, or `main` branch was changed.

Known next work before calling this slice complete:
1. Wait for Preview build; fix any type/build errors.
2. Add unit and route tests for answer-key stripping, release authorization, stage ordering, Challenge skip, Submission prerequisite, same-origin rejection, and idempotent resubmission.
3. Add durable release-event capture for topics already released before an assignment/meeting is deactivated; currently the reader honors stored events, but event creation/backfill is not yet implemented.
4. Implement tutor report draft/submit against the isolated report table, with same student/topic and submitted project prerequisite.
5. Implement separate Quiz GET/submit against isolated attempts/snapshots, report gate, server-side scoring, two immutable attempts, and Parent Hub best-score aggregation.
6. Add regression checks and owner browser acceptance before raising the Stage 3 percentage.

Keep the roadmap Stage 3 percentage at **50%** until the vertical slice passes automated and browser verification and the remaining tutor/Quiz/Parent Hub scope is delivered. No switch to production tables or automatic table renaming is permitted; a reviewed migration must map the validated test behavior into the existing primary schema.


## Stage 3 — first Lesson Engine slice: verification and release history — 2026-12-02

- Student lesson content sanitizer was extracted into a pure module and has unit coverage for recursive removal of correctOption, answer_index, correct_answer, correct_option, and nested answer keys. The sanitizer returns only learningPath, challenge, and optional duration; it never returns quiz or legacyQuiz.
- Durable first-seen release capture is implemented: when a student opens the lesson list/workspace while the existing module assignment and past meeting are valid, the server records an idempotent meeting release event in stage3_test_topic_release_events. The event is retained for read-only review after later assignment/meeting deactivation. The event source is the exact meeting ID and has a unique key.
- The release-event unique constraint and non-null source reference were applied to the isolated test table and tracked in additive migrations. Supabase verification confirms all six test tables have RLS enabled; anon and authenticated cannot SELECT; only service_role can SELECT. The release-event table is empty until an authorized student opens a released topic.
- GitHub Actions run 46897918579 passed TypeScript, unit tests (including answer-key isolation tests), Next.js production build, and existing disposable PostgreSQL MPIN migration smoke: https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46897918579
- Vercel Preview deployment dpl_3C3CfQpEX57MhYf1cWwTv4kGwUrY is READY for commit ee0b50d on preview: https://vercel.com/sokrizpys-projects/bits2bytes/3C3CfQpEX57MhYf1cWwTv4kGwUrY
- Browser acceptance has not yet been performed by the owner. The first-slice UI is available at /student/lessons after Student login. The full Lesson Engine, Tutor Report, formal Quiz, and Parent Hub integration are not complete.
- No test rows have been seeded; no existing primary tables, MPIN/login/logout, Production settings, or main branch were changed.

Stage 3 remains at 50%. Remaining gates: Tutor Report draft/submit, Quiz report gate and trusted scoring with exactly two immutable attempts, Parent Hub best-score display, durable review regression tests, route-level authorization tests, and owner browser acceptance. Do not switch the application to primary tables until these gates pass and a separate migration is reviewed.


## Stage 3 — Tutor Report first slice — 2026-12-02

- Tutor dashboard now links to a report queue for past Begin to Scratch meetings owned by the signed-in Tutor. The queue lists only students associated with those meetings.
- Tutor report detail and API routes revalidate the signed-in account through the existing trusted profiles.role=teacher guard, verify meetings.teacher_id matches auth.uid(), and verify the student belongs to the meeting.
- Drafts and submissions are written only to stage3_test_session_reports. One row per meeting/student is preserved; saving an edit increments version and returns the report to draft, and submitting updates that same row.
- Tutor submission is blocked until the same student/topic has a submitted main-project record in stage3_test_student_topic_submissions. The server sets tutor_id, topic_id, student_id, meeting_id, version and timestamps; it does not trust client-supplied identities or status.
- Competencies are stored as a JSON object. Only published topics in module 11 are eligible.
- Latest source commit before this documentation note: 8c89b21a04d33af004fba6c2b65ded07812daa3e on preview. GitHub Actions run 46898640498 passed TypeScript, unit tests, Next.js production build and existing disposable PostgreSQL migration smoke: https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46898640498
- Vercel Preview deployment dpl_Eww7wTkrYXZugS1QMCxHCdozywf9 is READY: https://vercel.com/sokrizpys-projects/bits2bytes/Eww7wTkrYXZugS1QMCxHCdozywf9
- Owner browser acceptance remains pending. Tutor reports still do not unlock a working formal Quiz yet; the Quiz gate, server scoring, two immutable attempts and Parent Hub best-score view are the next implementation gates.

Stage 3 remains at 50%; this is an in-progress implementation checkpoint, not feature completion. No primary report, progress or Quiz table has been changed. No Production deployment/configuration, Auth account, MPIN/login/logout flow, or main branch was changed.


## Stage 3 — Student, Tutor, Quiz and Parent Hub vertical slice — 2026-12-02

### Implemented on preview
- Student Lesson Engine for Begin to Scratch module 11: released topic list and reusable six-stage workspace (Brief, Materials, Practice, Check, Challenge, Submission).
- Student lesson payload is server-authorized and strips answer-key fields recursively. Formal Quiz content is excluded from Lesson Workspace payloads.
- Student stage progress and required main-project evidence use only the isolated stage3_test_* tables. Challenge can be skipped; Submission cannot be skipped. Previously submitted project evidence is read-only on material revisit; identical retry is idempotent and changed content is rejected.
- First-seen release events are persisted idempotently from valid past student meetings so later assignment/meeting deactivation does not revoke read-only review access.
- Tutor dashboard has a report queue and per-student/per-meeting report form. Tutor identity and meeting ownership are revalidated server-side. Drafts and submit state use the isolated test report table; submit requires the same student's project evidence. Editing a submitted report returns it to draft and closes the Quiz gate until re-submitted.
- Formal Quiz is a separate route, unlocked only after project submission and a submitted tutor report. It displays exactly five questions/four options, requires answer review before submit, and allows exactly two attempts.
- Quiz score is computed server-side in SECURITY DEFINER RPC stage3_test_submit_quiz_attempt. An advisory transaction lock serializes attempts; attempt/snapshot rows are immutable; client-provided score/attempt number are not accepted. Correct answers/explanations are returned only after that attempt is persisted.
- Parent Hub is inside Student Workspace (no parent login) and shows each released topic's best score (MAX across attempts), both attempt scores, project/report state, and a link to reopen material.

### Verification
- Live Supabase quiz-content audit: all 16 published Begin to Scratch topics have exactly five Quiz questions; all 80 questions have exactly four options and valid answer_index values.
- Transactional RPC smoke test on the existing Supabase project: attempt 1 scored 100; attempt 2 scored 20; bestScore remained 100; attempt 3 was blocked; UPDATE of an attempt was blocked by the immutability trigger. The smoke test ran inside BEGIN/ROLLBACK. Follow-up counts confirmed zero rows remain in release events, submissions, reports, quiz attempts, and quiz snapshots.
- Supabase privilege verification: all six stage3_test_* tables have RLS enabled; anon/authenticated cannot SELECT; service_role can SELECT. Quiz RPC execute privilege is denied to anon/authenticated and granted only to service_role.
- GitHub Actions run 46899952434 passed TypeScript, unit tests, Next.js production build and the existing disposable PostgreSQL MPIN migration smoke: https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46899952434
- Vercel Preview deployment dpl_EYdhfKGKDSugWmapAWguULsBp3uz is READY for commit b3997b0: https://vercel.com/sokrizpys-projects/bits2bytes/EYdhfKGKDSugWmapAWguULsBp3uz
- Preview routes included in build: /student/lessons, /student/lessons/[topicId], /student/lessons/[topicId]/quiz, /student/parent-hub, /tutor/reports and /tutor/reports/[meetingId]/[studentId].
- Owner browser acceptance has not yet been performed. Do not describe the full feature as production-ready until student/tutor browser regression passes.

### Boundaries and remaining work
- Stage 3 roadmap percentage remains 50% pending owner browser acceptance and route-level negative tests. This is deliberately conservative; the implementation slice is present but not yet accepted in the browser.
- All application writes remain on the six isolated stage3_test_* tables. No existing primary progress/report/quiz table has been modified or swapped. No Production configuration/deployment, Auth account, MPIN/login/logout behavior, or main branch was changed.
- Next: owner browser acceptance with the approved student/tutor test accounts; verify topic release list, six-stage progress, project read-only revisit, tutor report draft/submit gate, two Quiz attempts, best-score Parent Hub, and access-denied cases. Then add route-level tests and plan a separately reviewed mapping migration from test tables to existing primary tables. Do not automatically rename or swap tables.


## Stage 3 — API negative tests and Preview build verification — 2026-12-02

- Added route-level negative tests for Student lesson progress (4 cases), Student Quiz attempt submission (6 cases), and Tutor report submission (5 cases): **15 new rejection-path tests**.
- The Preview build now runs `npm test` automatically through the `prebuild` lifecycle before `next build`, so Vercel Preview verifies the unit suite rather than only compiling the application.
- First test-enabled build exposed an incorrect relative import in the new Tutor test. The import was corrected; the subsequent Preview build passed **102 tests across 18 test files**.
- Next.js production build then compiled successfully, passed lint/type validation, generated all 7 static pages, and produced the Student Lesson, Quiz, Parent Hub, and Tutor Report routes.
- Latest Preview deployment: READY, commit `f622e8e28150593e72940c2d92c1be2ef7360221`, URL: https://bits2bytes-mgupx0eux-sokrizpys-projects.vercel.app
- The earlier failed test-enabled deployment is superseded by this passing deployment; no Production deployment was made.
- Route-level negative tests are now verified. **Stage 3 remains at 50%** until owner browser acceptance is completed on Preview. Required browser path: Student lesson access/review and project submission, Tutor report draft/submit, Quiz lock/unlock and two attempts, Parent Hub best score, and cross-account/unauthorized access checks.
- No changes to primary tables, Production settings, Auth accounts, MPIN/login/logout behavior, or `main`. All Lesson Engine application writes remain isolated to `stage3_test_*` tables.


## Stage 3 — Content rendering follow-up — 2026-12-03

- Fixed duplicate Challenge rendering for topics 11–16 by selecting the ordered learningPath node when available and falling back to the legacy challenge array for topics 1–10.
- Added de-duplication of repeated leading explanation paragraphs, preserving any distinct additional explanation.
- Six focused unit tests were added. Source commit: 22e1001237c65fb9fe9f9c3a79cc2b69ef14e400.
- Live curriculum content was audited read-only; no primary lesson or Quiz data was modified. Content authoring/revision remains pending review and explicit approval before primary-table writes.
- CI run and fresh Preview browser verification for this commit are pending. **Stage 3 remains 50%.**


## Stage 3 — Topic-specific sequential content, all 16 topics — 2026-12-03

- Added source-controlled authored content for Begin to Scratch topics 1–16: mission, concept notes, Scratch block examples, guided practice nodes, reflection prompts, optional challenge, and submission instructions.
- Student workspace now uses this authored content pack for each topic and displays it sequentially through the Step navigation.
- No curriculum database write or table swap. Runtime Scratch QA is still pending; the 106-case checklist has not been run. Verify live topic order indices before rollout.
- CI for source commit `d36c6fc1ab6275e5d8e7c8144f4cd8a32ca9aca97` was in progress when first checked; docs-only commits followed. Stage 3 remains **50%** pending CI completion, runtime QA, and owner Preview acceptance.
- No Vercel deployment, Production change, Supabase write, merge to `main`, or other infrastructure change.


## Stage 3 — Closure audit and final acceptance gates — 2026-12-04

### Verified on Preview/source
- Latest code commit: `978e64292a93a60e3ef10e60d368bbe42745054a`.
- GitHub Actions run #346 (`47169715974`) completed successfully: TypeScript, unit tests, Next.js production build, and disposable PostgreSQL MPIN migration smoke.
- Added source regression tests for the 16-topic/208-node content contract and recursive student answer-key sanitization.
- Live curriculum read-only audit: 16 published module-11 topics; all 16 have exactly five Quiz questions, each with four options and a valid answer index.
- Live test-table audit: all six `stage3_test_*` tables have RLS enabled; `anon` and `authenticated` have no table SELECT; `service_role` has the required server-side access. Quiz RPC execute is service_role-only.
- Quiz RPC definition verified: release + published topic + submitted project + submitted Tutor report gates; five questions/four options; server scoring; advisory lock; two-attempt cap; immutable attempt snapshots; best score via MAX.
- Test data currently present: 16 release events, 9 stage-progress rows, 1 project submission, 0 Tutor reports, 0 Quiz attempts, 0 snapshots. Existing test rows were preserved.

### Blockers that prevent a truthful 100% closure
1. **Primary answer-key direct-read exposure:** live read-only privilege checks confirm `authenticated` can SELECT `topics.lesson_content` and `quiz_questions.correct_option`. The application sanitizes server responses, but direct PostgREST access remains possible. Revoking/granularly replacing these primary-table grants can affect existing application flows, so no change was made without operation-specific owner approval.
2. **Tutor browser acceptance:** the Joni test account currently has no existing meeting for any topic in module 11. No fake meeting or primary-table test fixture was created. A valid Joni + Rifki Tutor meeting for a Begin to Scratch topic is needed to verify report draft/submit and the live Quiz gate.
3. **Scratch runtime QA:** the 106-case runtime checklist has not been executed in Scratch. Authored code guidance and CI are not proof that each Scratch project runs correctly.
4. **Preview deployment quota:** latest app-code Preview deployment remains READY at `https://bits2bytes-5o5at868y-sokrizpys-projects.vercel.app` (commit `47fa39e`). Later commits add regression tests/docs only. A fresh Vercel API deployment attempt was rejected by the team's free daily API deployment limit (>100; retry after 24 hours). No Production deployment was attempted.

### Safety boundary
- No primary lesson/progress/report/quiz table was changed or swapped.
- No main-branch update, Production deployment/configuration change, MPIN/Auth change, or fake meeting was made.
- Stage 3 remains at **80%** until the four acceptance gates above are resolved. Do not mark 100% based on CI alone.


## Koreksi acceptance Tutor–Siswa — 2026-12-04

Koreksi terhadap catatan Stage 3 sebelumnya yang menyebut Joni/Rifky: pasangan uji yang benar adalah **Joni (Student) — Dwi San (Tutor)**; keduanya akun dummy. Audit read-only menemukan assignment aktif Joni–Dwi San sudah ada. Tutor report target tidak mengambil daftar langsung dari assignment; ia memerlukan meeting module 11 yang valid. Belum ada meeting tersebut untuk pasangan ini. Jangan memindahkan assignment ke Rifky dan jangan membuat meeting palsu pada tabel utama. Browser acceptance menunggu meeting sah yang dibuat melalui workflow normal atau fixture terkontrol yang disetujui pemilik.


## 2026-12-04 — Stage 3 security and acceptance fixture update

- Owner approved the narrowly scoped primary-Supabase answer-key permission fix and one Joni–Dwi San dummy meeting fixture.
- Applied `20261204193000_restrict_lesson_answer_key_reads`: authenticated can read non-sensitive topic/quiz-question columns, but cannot directly read `topics.lesson_content` or `quiz_questions.correct_option`; service_role remains able to read both. RLS and unrelated grants were not changed.
- Created dummy meeting `589` for Joni–Dwi San, Begin to Scratch Topic 1. Attendance is recorded and status is `selesai` to make the Tutor report path testable. It is not a real class and must not be used for billing/operational reporting.
- No Tutor–Student assignment, paused module enrollment, MPIN, Auth, primary lesson content, quiz questions, Production, or `main` changes.
- Stage 3 remains **80%** until migration CI is checked, Tutor report/Student Quiz browser acceptance passes, and all 106 Scratch runtime cases are executed with evidence.


## 2026-12-04 — Stage 3 verification checkpoint

- CI run #364 passed `validate` and `migration-smoke`; Vercel Preview for commit `d51601b` is READY. Production untouched.
- Live audit confirms all 16 published topics have 10–12 learning nodes, five Quiz questions each, four options per question, and valid answer indexes (80/80).
- Transactional RPC test (rolled back) proved Quiz gating: no report = denied; draft report = denied; submitted report = allowed; exactly two attempts accepted; third rejected; immutable snapshots created; best score retained. Persistent test-table counts remain zero for Joni report/attempt/snapshot.
- Joni already has all six Stage 3 Topic 1 stages completed (Challenge skipped) and one submitted project in isolated test data. Dummy meeting 589 is ready for Dwi San's report form.
- Stage 3 working progress updated to **85%**. Remaining gates: actual Tutor report UI submit, Student Quiz UI and Parent Hub verification, and 106 Scratch runtime cases against real projects.

## 2026-12-04 — Tutor Session Report: five-star evaluation

- Tutor reports now use five separate 1–5 star ratings: Participation/Keaktifan, Problem Solving, Understanding/Pemahaman Materi, Creativity/Kreativitas, and Independence/Kemandirian. No combined average is calculated or displayed.
- Added `evaluation` (JSONB) and `tutor_note` fields to the isolated `stage3_test_session_reports` table via migration `20261204210000_add_tutor_star_evaluation.sql`; applied to the existing Supabase project. Existing report fields and Quiz gating are preserved.
- Tutor form saves draft ratings and Tutor's Note; submission is blocked until all five ratings are 1–5, the positive evidence-based Tutor's Note is filled, and the main project has been submitted.
- Parent Hub displays the latest submitted Tutor evaluation per topic and the Tutor's Note. Quiz remains two attempts maximum; best score remains unchanged.
- App changes are on `preview`; latest CI run #376 is pending at this checkpoint. Browser acceptance and final Preview verification are still required. No Production deployment, `main` merge, MPIN/Auth change, or unrelated primary data mutation.

## 2026-12-04 — Complete-report gate hardening

- Added shared validation for five required integer ratings (1–5) plus a non-empty Tutor's Note.
- Parent Hub no longer treats a malformed legacy `submitted` row as a completed Tutor report.
- Quiz access checks the complete report in application code and again inside `stage3_test_submit_quiz_attempt`, so a direct RPC call cannot bypass the report requirements.
- Applied migration `20261204220000_require_complete_tutor_report_for_quiz.sql` to the existing Supabase project.
- Transactional negative test against Joni/topic 28 rejected the pre-existing incomplete report; attempt count remained 0 after rollback.
- Existing meeting 589 report row was found with submitted status but empty ratings/note. It was deliberately left untouched; Tutor must complete and re-submit via the Preview UI.
- Stage 3 remains open pending browser acceptance and 106 Scratch runtime cases.

## 2026-12-04 — Quiz RPC live regression and fix

- Live Supabase RPC QA found a bigint-vs-integer JSON array index mismatch in the Quiz scoring function. Added and applied migration `20261204221000_fix_stage3_quiz_json_answer_index.sql` to cast the JSON answer index explicitly.
- Transactional test with a temporarily valid report accepted attempt 1 and attempt 2, rejected attempt 3, and rolled back. Persistent Joni/topic 28 attempt count remains 0.
- Incomplete report was rejected by the database gate. The pre-existing meeting 589 report row remains untouched because its ratings and Tutor's Note are empty.
- Latest Preview `8d290a8` is READY. CI #392 passed typecheck, 28 test files / 145 tests, production build, and migration-smoke.
- Remaining Stage 3 gates: actual Tutor → Student → Parent Hub browser acceptance, plus 106 Scratch runtime scenarios using executable project artifacts.

## Quiz interaction update — 2026-12-04

- Tutor report meeting 589 for Joni / Dwi San was verified complete: five valid ratings, status `submitted`, and non-empty Tutor's Note. Existing QA report row was not modified by the assistant.
- Formal Quiz UI changed from five questions on one page to one question per screen. Each **Kirim Jawaban** request receives server-side correctness feedback and explanation for that question only; student advances after reading it.
- After all five answers are reviewed, the student explicitly finishes the Quiz. The existing scoring RPC still records the attempt and enforces the two-attempt limit; Parent Hub continues to use the best score.
- Added authenticated, same-origin answer-feedback endpoint; it returns only the requested question's feedback and does not persist an attempt. Final attempt submission and immutable snapshot flow remain unchanged.
- CI and Preview deployment are pending for the latest commits. Browser verification of Joni's two attempts and Parent Hub best-score display remains outstanding. Scratch runtime QA remains deferred by owner request.
- Feedback endpoint now requires a server-signed HMAC progression token bound to student, topic, attempt count, and question index; token is advanced by the server after each answer. Signing uses the configured server-side Supabase secret/service-role key and fails closed if unavailable. Automated tests cover token binding and tampering.


## 2026-12-04 — Stage 3 current checkpoint (latest)

- CI run [#417](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47277383763) passed on Preview commit `23658451a68e00d013926a61b6d22e12a44914dd`: TypeScript, unit tests, Next.js production build, and PostgreSQL migration smoke.
- Live read-only check of the existing isolated Stage 3 QA records confirms meeting 589 report is submitted with all five ratings and a non-empty Tutor's Note; Joni/topic 28 project submission is submitted; two quiz attempts and two immutable snapshots exist. Scores are 40 and 100, so best score is 100/100 and both attempts are used. No test rows were modified during this audit.
- Parent Hub implementation reads the best score and shows both attempt history and the five Tutor ratings/Note. Database state is consistent with the expected report → two attempts → best-score flow; the rendered Parent Hub still needs browser confirmation.
- Latest source is commit `23658451a68e00d013926a61b6d22e12a44914dd`. Vercel API deployment for this exact SHA is blocked by the Free daily API deployment limit (more than 100 deployments; retry after 24 hours). The READY Preview card currently visible is commit `2832eb02aae9d9b2b7bc6af6d206aa5c5bc61b7d`, an ancestor that does not include the latest HMAC progression-token and final route-test changes. Do not represent it as the latest source deployment.
- Stage 3 working progress: **90%**. Remaining: deploy the latest SHA when Vercel quota resets; owner browser acceptance of one-question immediate feedback and Parent Hub; Scratch Runtime QA (106 cases) against actual executable `.sb3` projects. Scratch QA remains deferred by owner request and is not counted as passed.
- No Production deployment, main merge, Supabase project replacement, primary lesson data swap, MPIN/Auth changes, or unrelated account/assignment mutation.


## 2026-12-04 — Quiz progression hardening (in progress)

- Audit confirmed all 16 Begin to Scratch topics are published; all 16 have 10–12 learning nodes and five valid formal Quiz questions with four options and valid answer indexes.
- Found a refresh/replay weakness in stateless HMAC tokens: a page reload could issue a fresh question-0 token and allow repeating answer explanations before a formal attempt was submitted.
- Added migration `20261204230000_stage3_quiz_feedback_progress.sql` to create isolated `stage3_test_topic_quiz_feedback_progress` and server-only RPC `stage3_test_record_quiz_feedback`. Feedback answers and current question index are persisted per student/topic/attempt; stale or replayed question requests are rejected. Final scoring RPC now requires all five sequentially recorded answers to exactly match the submitted answer array.
- Quiz page resumes the saved question, answers, and last explanation after refresh. Second attempt gets its own progress row. Existing quiz attempts/snapshots and Parent Hub best-score logic are unchanged.
- Latest application commit `73559e2` passes TypeScript, unit tests, Next.js production build, and CI migration-smoke (run #427). The new Stage 3 SQL migration was syntax-checked transactionally, then applied to the existing Supabase project. Read-only verification confirms the isolated progress table exists with 0 rows; anon/authenticated cannot execute the feedback RPC, while service_role can.
- The scoring RPC has a compatibility path for the currently deployed older Preview when no progress row exists. The new app initializes a progress row before showing Quiz and before accepting final submission, so the sequential gate applies to the new flow. No primary data was modified.
- Stage 3 remains **90%** pending atomic migration+Preview rollout, live QA of sequential progress/replay rejection and reload recovery, browser acceptance, and the 106 Scratch runtime cases (still deferred by owner).


## Login UX update — 2026-12-04

- Login entry reduced to two tabs only: **Siswa** and **Tutor**.
- Student tab retains WhatsApp + six-digit MPIN login and redirects successful students to `/student`.
- Tutor tab is the shared staff entry for Tutor and Admin accounts. Server-side profile role verification routes `teacher` to `/tutor` and `admin` to `/admin/students`; non-staff roles are rejected. The tab itself never grants privileges.
- Legacy login URLs redirect to the corresponding tab (`/?tab=student` or `/?tab=staff`). Existing dashboard guards remain role-specific.
- CI run #449: TypeScript, unit tests, production build, and migration-smoke all passed. No Supabase schema or primary data changes were made. Preview rollout waits for Vercel quota recovery.


## 2026-12-04 — Cek Pemahaman persistence

- Student must enter all three open-ended Cek Pemahaman responses and open each answer guide before completing the stage. This remains a formative learning check, separate from the formal Quiz and its score/attempt limits.
- Responses are submitted to the server and stored in `stage3_test_student_topic_stage_progress.check_answers`; saved answers and guides are restored when reopening the lesson.
- API rejects missing, blank, malformed, or oversized answer sets. Data remains isolated to the Stage 3 test table.
- Migration `20261204093148_stage3_test_check_answers.sql` was applied to the existing Supabase project. Read-only verification confirmed the JSONB column/default and shape constraint.
- CI run [#472](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47307357423) passed typecheck, unit tests, production build, and the existing migration-smoke job.
- This closes the Cek Pemahaman persistence gap but does not close browser acceptance or Scratch runtime QA. Stage 3 remains 90%.


## 2026-12-04 — Legacy Check progress compatibility

- Live QA found one previously completed Check stage with an empty `check_answers` array because it predates the new persistence requirement.
- Workspace/API now permit a one-time backfill for a completed Check stage only when all three valid responses are supplied. Other completed stages remain immutable.
- The change is limited to Stage 3 test data. Latest CI for the compatibility fix is pending; do not count it as passed until the workflow completes.


## 2026-12-04 — Admin topic editor, manual projects, and CI verification

- Owner clarified that creating all 16 Scratch `.sb3` projects can be completed later. The immediate requirement is an Admin form to edit topic metadata and add/edit/remove project briefs manually.
- Added `/admin/lessons` for the 16 Begin to Scratch topics. Admin can edit topic title/description and project title, description, instructions, and optional HTTP(S) reference URL.
- Added same-origin, Admin-only PATCH API. It updates only the selected module-11 topic and preserves other `lesson_content` properties; it does not change student progress, submissions, reports, Quiz attempts, MPIN/Auth, or Production.
- Student lesson sanitization now exposes the project brief while recursively removing answer-key fields. Project brief is displayed in the student submission stage.
- Parallelized independent topic/assignment/module and release-history/meeting reads in the student release lookup. Added structured phase timing logs. This is a query-latency optimization candidate; no before/after production measurement is claimed.
- CI run [#488](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47310859436) passed: TypeScript, unit tests, Next.js production build, and disposable PostgreSQL migration-smoke (including MPIN schema/rewrap checks).
- Stage 3 remains **90%**. Remaining acceptance: deploy the current Preview after Vercel daily API quota recovers; verify Admin edit/save and student project visibility in browser; measure login-to-dashboard and student lesson timings from a fresh Preview. The 16 executable Scratch projects and their runtime QA are explicitly deferred by owner and are not a prerequisite for delivering the manual project-entry form.
- No Production deployment, `main` merge, new Supabase project, new migration, MPIN/Auth change, or primary student-progress mutation was made by this feature.


## 2026-12-04 — Function region aligned with Supabase

- Read-only project metadata confirms the existing Supabase database is in `ap-northeast-1` (Tokyo). Vercel runtime logs showed Next.js server functions executing in `iad1` (Washington, D.C.), adding cross-region latency to authenticated page and database requests.
- Added project-level Vercel Function region `hnd1` (Tokyo) to align compute with the existing Supabase region. This changes deployment configuration only; it creates no project, changes no Supabase data, and does not deploy Production.
- Expected benefit: shorter network distance for server-side Auth and database requests. This is a hypothesis until a new Preview deployment is ready and before/after timings are measured.
- Keep Stage 3 below 100% until fresh Preview deployment, student browser acceptance, and measured performance verification are complete.


## Owner acceptance and active work — 2026-12-04

- Stage 3 is closed at 100% for the owner-approved scope. The owner confirmed the Admin topic/project editor and Student project brief render correctly on Preview. CI run [47316371504](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47316371504) passed both `validate` and `migration-smoke`; Vercel Preview deployment `dpl_CW5N5hDdALWD4QbJksL8YF6TvjQo` is READY on commit `ac6140985b393edaba9dcbdb7f8286fb96729263`.
- Owner deferred creation of the 16 `.sb3` project artifacts. Manual project briefs are supported by Admin editor; `.sb3` files remain future content work, not a Stage 3 blocker.
- Stage 4 is now active. Its scope is explicit project review decision, feedback, revision request, resubmission with history, and final approval. Reuse existing Student submission and Tutor reporting flow; start with isolated `stage4_test_*` data.
- Performance remains a cross-stage requirement. Existing Vercel Functions are configured in Tokyo (`hnd1`) near Supabase (`ap-northeast-1`). Treat speed gains as unverified until fresh Preview request timings confirm them.
- No Production deployment, `main` merge, legacy table swap, student account/MPIN change, or E: drive access.


## Stage 4 implementation checkpoint — code complete, Preview acceptance pending (2026-12-04)

- Added migration `20261204120000_stage4_project_review_test_tables.sql` with isolated `stage4_test_project_submissions` and `stage4_test_project_reviews`; existing Stage 3 submissions are copied as version 1 so the review flow can start without losing existing test evidence.
- Submission and resubmission are handled by transactional `stage4_test_submit_project`. A new version is accepted only after the latest version has a Tutor `revision_requested` decision. Stage 3 submission row is retained as a compatibility/current-state projection.
- Added `stage4_test_review_project` and Tutor review API. It verifies assigned Tutor + meeting + student + topic, requires a submitted Tutor report, and records a single immutable review per submission version with required feedback.
- Both Stage 4 history tables are RLS-enabled, inaccessible to anon/authenticated, and writable only through service-role backend functions. Update/delete history triggers reject mutation.
- Student UI now shows latest decision/feedback and complete version history; resubmission is enabled only after `revision_requested`. Tutor report queue shows pending/approved/revision status, and Tutor report page records the review with required feedback.
- Added route tests for student submit and tutor review. CI run 494 on commit `8794334e7f10caf349114b78b827317770d7b9b5`: typecheck, unit tests, production build, and migration-smoke all passed. Both Stage 4 migrations are recorded in the existing Supabase project.
- Performance guard: new history queries are bounded (20 versions per detail page, 500 rows across the Tutor queue) and run in parallel. They are scoped to Lesson Workspace / Tutor Reports, not the Admin or Student dashboard shell. Measure actual Preview latency after deployment before claiming no regression.
- **Remaining exit gate:** exact Preview deployment and owner browser acceptance of submit → Tutor request revision → Student resubmit → Tutor approve, including role/authorization checks. Vercel deployment API returned HTTP 402 (`api-deployments-free-per-day`, retry after 24 hours), so no deployment exists for the final commit yet. Production and primary legacy tables remain untouched.


## Stage 4 audit hardening — 2026-12-04

- Read-only audit of the active Supabase project confirmed both Stage 4 tables have RLS enabled; anon and authenticated have no SELECT privilege; only service_role has table access and RPC execution. The active isolated tables contained 1 submission and 0 reviews at audit time.
- Student topic-release lookup was changed to start from the student's own meeting assignments and then fetch only meetings matching published topic IDs, with bounded result sets and timing/count instrumentation.
- Tutor review endpoint no longer loads the full Tutor report detail/history before writing. It reads the Tutor-owned meeting's topic, then the transactional RPC performs authoritative attendance, report, version, and uniqueness validation.
- Added Stage 4-specific disposable PostgreSQL migration smoke coverage. It tests backfill, RLS/grants, revision request, resubmission, approval, duplicate-review rejection, and immutable history. CI run #501 is pending; the migration smoke is not yet verified.
- Stage 4 remains implementation hardening in progress; Preview acceptance pending. Next gates: green CI #501, deploy exact Preview commit after Vercel quota recovers, browser-test the complete Student/Tutor cycle, and compare fresh runtime timings.
- The 500-row per-student meeting lookup cap should be checked against real data volume; if a student can exceed it, implement keyset/range pagination rather than silently raising the limit.


### Stage 4 audit checkpoint — 2026-12-04 (CI #504)

- Source branch: `preview`; audited head before this documentation update: `ceca2f7278431c79f80caf940585a907d10284d1`.
- CI run [#504](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47327168786) completed successfully: TypeScript typecheck, unit tests, Next.js production build, MPIN PostgreSQL smoke, and Stage 4 PostgreSQL smoke.
- Stage 4 smoke passed backfill of Stage 3 submission history, isolated Stage 4 migrations, RLS/privilege checks, revision request, resubmission, approval, duplicate-review rejection, and append-only submission history. The disposable CI fixture now models Supabase `service_role BYPASSRLS`; this does not change any live role.
- Current live Stage 4 persistence remains isolated to `stage4_test_project_submissions` and `stage4_test_project_reviews`. The two additive Stage 4 migrations were already applied to the existing Supabase project under the previously approved isolated-test-table scope. No primary/legacy table swap occurred.
- Student and Tutor routes have unit coverage. CI is not a substitute for real Supabase/PostgREST authorization or owner browser acceptance.
- **Preview deployment gate remains open:** Vercel API deployment creation was blocked by the free-plan daily deployment quota (HTTP 402; retry window reported as 24 hours). Do not retry before quota reset. No Production deployment, main merge, or Vercel relink was performed.
- **Performance audit (read-only Supabase snapshot, 2026-12-04):** `meeting_students` contains 540 links across 9 students with meetings; the maximum is 243 links for one student (p95 209.4). The current 500-row per-student cap is therefore above the observed maximum by ~2× and does not truncate the current dataset. Keep monitoring as data grows; if the count approaches 500, replace the cap with deterministic pagination or a selective joined query. The query currently has no explicit ordering, but all current per-student rows fit within the cap.
- **Runtime measurement:** no `b2b_perf` records or warnings/errors were present for the latest Preview deployment in the 30-minute inspection window. This indicates there had been no matching requests/logs in that window; it is not evidence of low latency or error-free runtime. Browser traffic and fresh measurements are still required.
- **Exit status:** automated source/SQL validation passed; Stage 4 is not 100% complete until the latest Preview deployment is READY and owner verifies Student submit → Tutor review → Student feedback → revision/resubmit → final decision using existing accounts.

## Stage 4 follow-up — submission-first Tutor queue and Student status refresh (2026-12-04)

- Tutor report queue now includes the latest Stage 4 project submission from every actively assigned student, even if no matching meeting exists yet. The orphan submission row is labeled **Menunggu sesi Tutor** and intentionally has no review/report action.
- Queue visibility is scoped to the Tutor's active `tutor_student_assignments`; existing meeting-attendee rows remain visible through their Tutor-owned meetings. Latest submission/review state is loaded in bounded batches (500 rows) and parallelized with student/topic/report reads.
- A submission-only row becomes actionable only after a matching Tutor-owned meeting and submitted session report exist. The existing detail route and transactional review RPC remain the authorization boundary; no direct review bypass was added.
- Student Lesson Workspace now refreshes server data every 20 seconds while open and on focus/visibility return. Updated server props synchronize the client-side project history and latest decision, so Tutor approval/revision feedback appears without requiring a manual page reload. Polling is limited to the active lesson workspace, not dashboard shells.
- No new migration or production/legacy table mutation. Existing Stage 4 isolated tables and current active Tutor assignments are reused. No account, MPIN, or auth changes.
- Validation and Preview deployment are still required before marking Stage 4 100%.


## Stage 4 closure and Stage 5 start — 2026-12-04

- Owner confirmed all live Preview checks for Stage 4 succeeded: Joni's submitted projects appear in Rifki's Tutor queue; Topik 1 remains Approved; revision/resubmission and Student status refresh work.
- Stage 4 is closed at 100% for the agreed Preview scope. Latest verified Preview source before Stage 5: `75f281a9a47a59ebfbc8deb9c53f7becce63ea8a`.
- Stage 5 initial 50% slice adds a data-backed Student Dashboard using released-topic/progress/report data. It shows topic completion progress, the next learning action, latest Tutor note, and completed-topic milestones.
- Dashboard profile and learning data are requested in parallel. No schema/table changes, new dependency, client polling, large media, or synthetic achievements are introduced.
- Runtime timing events are added for dashboard data loading and total server-page work. Browser LCP/TTFB and owner acceptance remain open.


## Authoritative roadmap reconciliation — 2026-12-04

- **Stage 4 — Project Submission & Feedback: 100% complete on Preview.** Owner confirmed all live checks: Joni's submitted projects appear in Rifki's Tutor queue, Topik 1 remains Approved, revision/resubmission works, and Student status refresh is correct. CI on the Stage 4 final source passed 169 tests, TypeScript, production build, and migration smoke.
- **Stage 5 — Student Dashboard: active, initial 50% implementation slice.** The `/student` page now displays real released-topic progress, next learning action, latest Tutor note, and completed-topic milestones.
- Stage 5 uses the existing Lesson Engine data path and parallel profile lookup. No new schema, table, dependency, polling, heavy media, or synthetic achievement records.
- Dashboard timing is recorded via `b2b_perf`; numeric browser LCP/TTFB and owner acceptance remain pending.


## Stage 5 CI and deployment checkpoint — 2026-12-04

- Stage 5 initial implementation commit: `354b000ba0fc40997d6fcabcab31408d8409f71b`.
- GitHub Actions [47342986857](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47342986857) passed: 173 unit tests in 33 files, TypeScript, production build, and disposable PostgreSQL MPIN/Stage 4 migration smoke.
- Vercel Preview deployment was not created because the project returned `build-rate-limit`. Do not claim browser acceptance or mark Stage 5 complete until the new commit is deployed and owner-tested.


### Stage 5 read-path optimization — 2026-12-04

- Scoped Student progress, submission, Tutor report, and Quiz attempt reads to the published Begin to Scratch topic IDs; empty curricula use a nonmatching sentinel so no unbounded student-history scan is issued.
- Replaced repeated per-topic scans of stage rows, submissions, reports, and attempts with one-pass Maps/Sets. Latest complete Tutor report is selected during the same pass; attempt ordering and visible output semantics remain unchanged.
- Topic-release history now selects meeting source references and skips already-recorded meeting release events before issuing the idempotent upsert. Valid historical releases are still returned, and missing meeting events are still persisted.
- Student Workspace coalesces focus/visibility/interval refresh triggers with a 15-second cooldown, preventing duplicate refresh requests when browser events fire together. The existing 20-second active-workspace refresh remains.
- No schema, migration, RLS, auth, account, MPIN, Production, or Vercel setting changes. No build or deployment was run. CI and runtime performance verification remain pending.

### Stage 5 dashboard query de-duplication — 2026-12-04

- The Student Dashboard now passes its already-fetched published topic IDs and module-active flag into the release-access lookup.
- This removes the second read of the same curriculum topics and module row for the dashboard request; the student-specific active enrollment check, release-history lookup, meeting-attendee lookup, and meeting validation remain server-side.
- Other callers retain the standalone release lookup behavior and still fetch their own curriculum/access context.
- No cache, schema, migration, RLS, auth, account, MPIN, or data mutation was introduced. Runtime impact is not yet measured; compare `release_curriculum_assignment_module` and `dashboard_data` timings after the new Preview deployment.

### Stage 5 follow-up — parallelize student enrollment and release-history reads (2026-12-04)

- When the dashboard supplies curriculum context, the student-specific active enrollment check now runs concurrently with the student's release-history and meeting-attendee reads rather than blocking their start.
- The enrollment result is still required before meeting-attendee records can authorize meeting-based release; meeting lookup remains gated by active enrollment and module state.
- Standalone Lesson Engine callers retain the existing three-way curriculum lookup and the same access rules.
- CI and runtime comparison are pending for this incremental change; no schema, cache, RLS, auth, account, MPIN, or Production change.

### Stage 5 release-check sequencing clarification — 2026-12-04

- The dashboard's active enrollment check and release-history query now start concurrently. The meeting-attendee query remains conditional and runs only after active enrollment is confirmed; meeting-based release authorization is therefore preserved.
- This is a narrow latency optimization, not a measured performance result. Validate via CI and a fresh Preview runtime trace.


### Stage 5 UX follow-up — second Quiz attempt (2026-12-04)

- After one saved Quiz attempt, Lesson Engine now reports `Quiz kesempatan kedua`; `Evaluasi selesai` is reserved for two saved attempts.
- Student Dashboard and lesson list both expose the second attempt as an actionable next step. The dashboard counts it as in progress, not completed.
- Dashboard copy distinguishes topics released/available from topics actually opened by the student.
- Added a regression test for the second-attempt summary. CI, Preview runtime, responsive browser review, and owner acceptance remain pending. No schema or data mutation.


### Stage 5 UX and accessibility follow-up — 2026-12-04

- CI run `47363213008` passed on the preceding Quiz-attempt fix: workflow completed successfully.
- Dashboard primary CTA now distinguishes no released topics (`Cek materi`) from all released topics completed (`Lihat semua materi`); completed material is explicitly described as reopenable.
- Added visible keyboard focus styling to Student Dashboard links. App-wide dark mode remains a separate design decision because a shared theme contract is not established.
- This source follow-up still requires CI, fresh Preview deployment, browser/keyboard acceptance, and runtime measurement. Stage 5 remains 50% until exit criteria are verified.

- Keyboard navigation audit extended the visible focus treatment to the logout button in addition to links.

- CTA fallback corrected after source review: unopened released topics retain `Mulai belajar`; `Lihat semua materi` appears only when all available topics are complete.


## Reconciliation and audit checkpoint — 2026-12-04

This section supersedes earlier Stage 5/6 status snapshots above where they conflict.

- **Stage 4:** 100% complete for the owner-approved Preview scope; live owner checks passed.
- **Stage 5:** implementation and source-level read-path optimization are present, but acceptance is still open. Required: latest Preview deployment, owner browser check, responsive/keyboard review, and browser LCP/TTFB measurement.
- **Stage 6:** agreed read-only Parent Hub implementation is complete. CI run [47372867952](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47372867952) passed on commit `a4084c84b83f1803614995eadc3832bc6e7294a9`, including typecheck, unit tests, disposable PostgreSQL migration smoke, and production build. **Stage 6 acceptance remains open** pending latest Preview/browser, accessibility/responsive, and runtime verification.
- Vercel deployment creation was blocked before a new deployment started by HTTP 402 `api-deployments-free-per-day`; do not interpret successful CI build as a Preview deployment.
- No Production deployment, merge to `main`, Vercel project/domain/environment change, MPIN/account change, or Supabase schema/data mutation occurred during this audit.

### Stage 5/6 audit findings
- Parent Hub is behind `requireStudent()`; the query scope uses the verified session user ID and released topic IDs. Stage 4 history reads are parallel and capped at 100 rows each. The server-only admin client is used only after the role guard, with explicit student/topic filters.
- Student Dashboard reads its profile and learning data in parallel. Lesson Engine read paths use published topic IDs, one-pass aggregation, and reuse dashboard curriculum context to avoid duplicate curriculum reads.
- Tutor report queue uses active assignment/meeting scoping and bounded batches; verify the 50-meeting/500-submission-review caps against real usage and introduce pagination only when needed.
- Admin student listing still requires two sequential reads (profiles then students by IDs). Keep it unchanged until the relationship contract is verified; avoid a speculative join.
- UI consistency gap: Parent Hub and Tutor Reports rely heavily on inline styles while Student Dashboard uses dedicated CSS classes. A shared token/layout contract and responsive/dark-mode decision are needed before refactor.
- Browser LCP/TTFB and visual acceptance are not established by server timing logs or CI.

### Stage 7 preparation — read-only scope
- Historical inventory lists existing `meetings`, `meeting_students`, `tutor_student_assignments`, `invoices`, `invoice_items`, `invoice_payments`, and `certificates`. Re-introspect exact current schema, foreign keys, indexes, RLS/policies, grants, functions, triggers, and status values before implementation.
- Map ownership and authorization for Admin, Tutor, Student, and Parent/guardian. Verify meeting attendance and tutor assignment cannot be client-forged.
- Treat invoice/payment records as financial data; define amount/currency/status/idempotency/audit rules before any write path. Do not assume a payment gateway exists.
- Define certificate eligibility, unique numbering, issuer, recipient identity, issuance date, and duplicate prevention.
- Prefer disposable tests and isolated test tables where approved. No legacy/primary table mutation or remote migration is authorized by this preparation.
- Stage 7 implementation has **not** started; this is discovery/specification only.

### Next acceptance gate
Wait for Vercel deployment quota recovery, deploy only to Preview when permitted, test Stage 5/6 in browser, measure LCP/TTFB under comparable conditions, and complete owner acceptance before closing either stage or expanding implementation scope.

## Stage 7 read-only audit checkpoint — 2026-12-04 (latest)

- Existing operational tables were re-introspected without writes: `meetings` (530 rows), `meeting_students` (540), `tutor_student_assignments` (7), `invoices` (27), `invoice_items` (43), `invoice_payments` (0), and `certificates` (2).
- RLS is enabled on all seven tables. Existing policies scope meeting access to Admin/owning Tutor/related Student; assignment management to Admin; invoice and invoice-item access to Admin and the relevant Student; payment access to Admin and relevant invoice Student; and certificate reads to the owning Student. Existing functions/triggers enforce meeting access, assignment validation, attendance-before-completion, actor stamping, and meeting lifecycle stamping.
- Reconciliation exceptions identified for investigation; no automatic repair was made: six invoices have status `paid` without corresponding payment rows; one active meeting has no `teacher_id`; one meeting has an empty `completion_status`.
- No rows, schema, grants, policies, functions, triggers, accounts, MPINs, or Vercel settings were changed during this audit. These findings are not authorization to backfill or mutate historical operational records.
- **Progress accounting:** read-only inventory/security audit and initial issue mapping are complete; implementation, disposable integration tests, UI acceptance, and performance verification remain outstanding. Stage 7 is therefore **50% overall (audit/specification 100%; implementation 0%)**, not feature-complete.
- Before implementation, inspect exact constraints/indexes and source routes, define safe reconciliation rules for the three exception classes, and build disposable tests. Use existing operational tables only after explicit write-scope approval; do not duplicate them.

## Stage 8 and avatar priority — owner decision (2026-12-04)

- Stage 8 Cyber Pet is explicitly deferred and must not block Stage 7.
- Pixel avatar and cosmetic customization are prioritized as a separate product workstream: avatar base, hair, clothing, accessories, color variants, and persistence. Do not assume pet mechanics, XP, quests, or rewards are prerequisites.
- No avatar implementation is claimed by this roadmap checkpoint; scope and acceptance criteria will be defined after the current Stage 7 priority is addressed.


### Stage 7 implementation checkpoint — 2026-12-04

- Added the first Admin Operations entry point at `/admin/operations` and linked it from the Admin student workspace.
- The overview uses server-side Admin authorization and a server-only privileged client; it fetches exact counts only (no student names, invoice contents, or meeting details) across existing operational tables.
- Added an authorization regression test for the Operations page. The page is intentionally read-only; no historical records or schema were changed.
- Next implementation milestones remain Meeting & Attendance, Tutor Assignment, Invoice & Payment, Certificates, then audit/security and full regression. Stage 7 is **in progress**, not complete. Build and Preview deployment verification are required before this checkpoint can be accepted.


### Stage 7 — Meeting & Attendance read-only milestone — 2026-12-04

- Added `/admin/operations/meetings` for the latest 50 non-deleted meetings, with bounded participant/attendance reads and tutor/student names resolved from profiles.
- Attendance display treats `attendance_recorded_at IS NULL` as **Belum dicatat**, even when the legacy default status is `absen`. Live audit found 454 rows with default `absen` and no explicit timestamp, and 77 `hadir` rows without a recorded timestamp; these must not be misrepresented as confirmed attendance.
- Meeting lifecycle values currently present: 437 `scheduled`, 85 `selesai`, 7 `terlewat`, and 1 NULL. No historical values were changed.
- The page remains read-only. Safe attendance writes require an atomic lock/recording path so an attendance entry cannot race with meeting completion; this is being resolved before enabling mutations.


### Stage 7 — Tutor Assignment implementation milestone — 2026-12-04

- Added Admin workspace for active and historical Tutor/student assignments, using the existing `tutor_student_assignments` table and profile role names.
- Admin can create an active assignment and end an active assignment without deleting its history. The existing database trigger validates Tutor/student roles, stamps `created_by` from the authenticated Admin session, and manages `ended_at`; the partial unique index prevents multiple active Tutors per student.
- Mutations use the authenticated Supabase SSR client (not service-role) so RLS and `auth.uid()` trigger behavior remain active. Endpoints enforce same-origin metadata, verified Admin role, UUID validation, and generic errors.
- Route/page authorization tests added. Build/CI verification is pending for this new milestone.



### Stage 7 — Atomic attendance recording enabled — 2026-12-05

- Added an Admin-only RPC for attendance writes. It validates the authenticated Admin against `profiles.role`, locks the attendance row first (matching the existing trigger lock order), then locks the parent meeting and accepts only `scheduled` sessions.
- The write sets `attendance_status`, derives `has_joined` (`hadir/telat = true`, `absen = false`), and stamps `attendance_recorded_by` plus `attendance_recorded_at` from the trusted server context. This explicitly records an absence even when the stored default was already `absen`.
- The exposed RPC is `SECURITY INVOKER`; its implementation is isolated in the non-exposed `private` schema as a narrowly scoped `SECURITY DEFINER` function. Anon/PUBLIC execute is revoked. Supabase security advisor no longer flags this new RPC; the remaining definer warning is an existing Parent Hub function.
- Admin UI/API integration added; CI verification pending.



### Stage 7 continuation — Billing visibility (2026-12-05)
- Added a read-only Admin Billing workspace showing invoice period, student, status, session items, recorded payment totals, and manual reconciliation flags.
- Existing six `paid` invoices without payment rows are surfaced as reconciliation exceptions; no automatic correction/backfill.
- Billing mutations are not yet enabled. Next: define atomic invoice lifecycle and payment-recording contracts, including partial payments, overpayment prevention, duplicate request protection, and audit actor/time.
- Current Stage 7 scope status: Tutor Assignment CRUD already present; Meeting Attendance write path implemented and CI/Preview ready (manual browser acceptance pending); Billing read-only implemented; Billing writes, Certificates, and final Audit/Security checks remain.



### Stage 7 verification checkpoint — 2026-12-05
- Preview `68afe1b`: typecheck passed; 212/212 tests passed across 42 files; production build passed.
- Disposable PostgreSQL migration smoke checks passed; Vercel Preview READY.
- Manual browser acceptance remains pending. Billing write operations, complete meeting lifecycle controls, Certificates, and final Audit/Security remain open.


### Stage 7 — Tariff policy and Admin configuration — 2026-12-05
- Owner confirmed per-student session tariffs are configured manually by Admin.
- Added Admin tariff editor at `/admin/operations/billing/tariffs`, linked from Billing workspace. It uses the existing `student_tariffs` table and existing RLS policies; no schema migration or new table.
- API enforces Admin role, same-origin, bounded JSON body, valid student UUID, positive integer IDR amount, and derives `updated_by` from the verified session. Existing invoices are not recalculated.
- Read-only schema check found zero configured tariff rows. No default tariff or assumed price was inserted.
- Billing eligibility decision: `hadir` and `telat` are billable; `absen` is excluded. For invoice generation, the meeting must also be finalized as `selesai`; scheduled or missed sessions must not be charged.
- Tariff UI/API tests added. CI and Preview verification pending.

### Stage 7 Billing — monthly draft generation (2026-12-05)
- Admin can choose a month and request draft invoice generation.
- Eligibility: meeting must be finalized `selesai`, not deleted, and in the selected Asia/Jakarta calendar month. `hadir` and `telat` are billable; `absen` is counted as a completed session but excluded from billable session items and totals.
- Tariff is manually configured per student. Missing tariffs are skipped; no price is invented.
- Uses the existing unique partial index on `(student_id, month_year)` as the final duplicate guard. Repeated/concurrent requests cannot create a second invoice for a student-period. Header and line items are written atomically; existing invoices are not modified.
- Existing invoice rows remain preserved, including historical `paid` rows without payment evidence. Live tariff table currently has zero rows, so no student can yet receive a generated invoice until Admin configures tariffs.
- Migration source and route tests added; CI/migration smoke/Preview verification pending.

### Stage 7 — Progress Report + invoice sharing and Lunas
- Admin can copy a signed, 90-day WhatsApp link. It opens published monthly Progress Report first, then invoice. Share is blocked until the report for the same student and month is published.
- Sharing a draft invoice issues it atomically (`draft` → `sent`) and stamps Admin actor/time. Already-sent/paid invoices are not modified.
- Admin can mark a sent invoice `Lunas` after confirming payment through WhatsApp. No partial-payment flow or invoice_payments record is created. Legacy paid-without-evidence rows remain flagged and untouched.
- Share token is HMAC-SHA256 signed and Preview-only secret is configured; Production is untouched. No new share-token table.

### Stage 7 Billing milestone (2026-12-05)
- Implemented and deployed to Preview: monthly draft generation, duplicate protection, published Progress Report + invoice WhatsApp link, and Admin manual Lunas confirmation.
- Additive RPC migration applied to the existing Supabase project. No new tables and no historical invoice/payment mutation.
- CI typecheck, unit tests, and billing migration smoke passed; CI production build pending at checkpoint while Vercel Preview deployment was READY.
- Awaiting manual browser acceptance. Tariffs and monthly reports are not yet configured/published in live data; no draft invoice or share link can be produced until those prerequisites are met.


### Stage 7 — Certificates registry and verification (2026-12-05)
- Added Admin-only read-only certificate registry at `/admin/operations/certificates`, linked from Operations Overview.
- Added public token-based verification page at `/verify/certificate/[token]`. It validates UUID format, looks up the exact verification token, returns not-found on invalid/missing/error, and exposes only certificate number, recipient name, module, score, tier, and issue date. The page is dynamic and noindex.
- No new tables, migration, certificate issuance, or historical data mutation.
- Existing issuance logic was inspected read-only: `private.record_student_module_assessment_attempt` checks active module enrollment, all 16 topics completed, exactly 20 Final Boss questions, one attempt, and stores the attempt + certificate in one transaction. It derives tiers server-side: `excellent` at 80+, `achievement` at 65–79, and `participant` below 65. Existing unique constraints protect certificate number, verification token, and one certificate per student/module.
- Live configuration finding: module 11 (Begin to Scratch) assessment has 0 questions; module 10 has 15; there are 0 assessment attempts and 2 historical manual certificates. The 20-question assessment prerequisite is not currently met for Begin to Scratch. Preserve the two historical rows.
- Remaining Stage 7 gaps: Admin meeting lifecycle actions (complete/missed/cancel with safe audit actor semantics), invoice Edit action (exact draft-editable fields not yet confirmed), final audit, and manual Preview acceptance.
- Status: implementation estimate 80%; not accepted/100%. No build requested or run manually. GitHub push triggered Actions run `47461231923` (pending at checkpoint; workflow includes production build); Vercel deployment `dpl_87Ebq3ofBaRCC6BUK2PcpUykbspX` was canceled while queued. No Supabase schema or row changes.


### Stage 7 — Draft invoice editing (2026-12-05)
- Admin can edit only invoices still in `draft`: select eligible finalized Hadir/Terlambat sessions, adjust the discount and additional charge in whole IDR, add a correction note, and optionally override the calculated total.
- Session line amounts keep the invoice's existing per-session tariff snapshot. Selecting sessions recalculates the billable session count and line items from operational records; changing the current student tariff does not rewrite an existing draft snapshot.
- A manual total that differs from the calculated subtotal requires a non-empty explanation. Amounts are non-negative bounded integers; the server validates the request and calls the existing Admin-only `update_draft_invoice` RPC.
- The RPC locks the invoice row and rejects any status other than `draft`; sent and paid invoices remain immutable. Actor/time are recorded using the authenticated Admin identity. No new migration, table, or invoice/payment row mutation was made during implementation.
- Live read-only audit found no invoice items with a NULL `meeting_id`; the existing edit RPC rebuilds line items only from selected eligible meeting IDs. Historical rows were not changed.
- Manual tests/build/deploy remain intentionally unrun at this checkpoint.


**Stage 7 status after Draft Edit implementation:** estimated 85% implementation complete; not accepted/100%. Source tests, build, deployment, and manual Preview acceptance remain pending by owner instruction. Remaining work includes safe Admin meeting lifecycle controls/actor audit, Begin to Scratch Final Boss configuration, and final security/performance review.


### Stage 7 — Admin meeting lifecycle & Final Boss readiness (2026-12-05)
- Admin meeting workspace now includes terminal actions for Selesai, Terlewat, and Dibatalkan. Completion relies on the existing database attendance gate; missed/cancelled actions require a reason. Every action confirms with the Admin and terminal states remain immutable.
- Added source migration for finalized_at, finalized_by, finalization_note, Admin-only atomic lifecycle RPC, and explicit actor/time stamping. Cancellation continues using the existing cancellation fields; soft-delete actor fields remain untouched.
- Added a separate idempotent seed migration for exactly 20 Begin to Scratch Final Boss questions (assessment 2/module 11). It refuses to overwrite partial content and verifies the final count. Existing assessment attempts and certificates are untouched.
- Read-only live audit found Begin to Scratch module 11 has 16 published topics, assessment 2, zero Final Boss questions, and zero assessment attempts. The migration is committed to source only; it has NOT been applied to the existing Supabase project. Remote schema/content mutation and live acceptance remain pending explicit operation approval.
- Manual tests/build/deploy remain intentionally unrun; Vercel Preview deployment is not started by this source checkpoint.

- Security hardening: the lifecycle trigger also blocks direct terminal-status updates by owner Tutors through existing meeting RLS policies; only a verified Admin actor may complete, mark missed, or cancel. Added an index for the new finalized_by foreign key.

- Audit attribution is now surfaced in the Admin workspace: invoice creator, issuer, and latest updater; certificate issuer; meeting finalizer/canceller; and the existing attendance recorder/time. Historical rows with null actors remain visibly un-attributed and are not backfilled.


### Stage 7 — audit checkpoint (2026-12-05)
- Source implementation now includes invoice Draft editing, Admin meeting lifecycle controls with actor/time attribution, certificate issuer attribution, invoice creator/issuer/updater attribution, and an idempotent 20-question Begin to Scratch Final Boss seed.
- Live Supabase remains unchanged by this checkpoint. Both new migrations are source-only; the remote migration ledger confirms neither migration has been applied. Current live assessment 2 still has zero questions and zero attempts.
- Supabase Advisor review: one existing SECURITY DEFINER warning on get_my_parent_hub_module was inspected; its body checks auth.uid as a student and active enrollment before returning that student's own progress, so it is retained intentionally. Leaked-password protection is disabled in Auth settings (not changed here). RLS-enabled/no-policy findings are private or Stage 3/4 test tables and remain deny-by-default. Existing unindexed-FK and unused-index findings are not broadly changed without workload evidence.
- Current Stage 7 source work is not declared operationally complete: apply/verify the two migrations, run the test suite/typecheck/build, deploy Preview when authorized, and perform Admin browser acceptance. All builds/deployments remain canceled per the no-build checkpoint.


## 2026-12-05 — Stage 7 authoritative checkpoint (Supabase migrations applied)

- Owner explicitly approved applying migrations to the existing Supabase project `enfqoofluceqrlcjemfu`; both migrations were applied successfully and recorded in migration history: `20261205100000_admin_meeting_lifecycle_controls.sql` and `20261205100100_seed_begin_to_scratch_final_boss.sql`.
- Read-only post-apply verification: all 3 meeting audit columns exist; `meetings_finalized_by_idx` and public `admin_transition_meeting` exist; authenticated EXECUTE is granted while anon/PUBLIC EXECUTE is denied; one lifecycle trigger is present. Final Boss assessment 2 contains exactly 20 questions with order indexes 1–20, valid A–D answer keys, and no incomplete rows.
- Historical safety checks: assessment attempts remain 0; certificate count remains 2; no meeting, invoice, MPIN, account, or historical certificate rows were changed by these migrations. No live meeting transition was executed as part of migration verification.
- Existing Supabase Advisor findings were reviewed and intentionally left unchanged outside scope: Parent Hub SECURITY DEFINER guard retained; Auth leaked-password protection remains an owner setting; deny-by-default no-policy tables and workload-dependent index findings were not altered.
- Latest source commit at checkpoint: `40257b523c4d7b351593675394ca20dd7f810fc5` on `preview`. The matching Vercel Preview deployment was canceled before build (deployment ID `dpl_49Z5Xs2AGXCdSLhhav57pUXtVQ3w`); GitHub Vercel status reflects that cancellation, not a completed build failure. Production was not touched.
- **Not 100% yet.** Source implementation and approved remote migrations are complete; automated tests/typecheck/build, a READY Preview deployment, and Admin browser acceptance remain unverified. No build or deploy was run in this checkpoint. Do not claim operational acceptance until those gates pass.


### Stage 7 acceptance gates still open
1. Source verification: targeted tests, full tests, typecheck, lint, and production build; record exact results.
2. Preview delivery: deploy only after explicit owner authorization; verify the deployment is READY and points to the intended `preview` commit.
3. Admin browser acceptance: invoice draft edit/immutable sent-paid behavior, copy-link + report-before-invoice flow, manual Lunas behavior, attendance recording and meeting terminal transitions, actor/time/reason audit, certificate registry/public verification, and Final Boss prerequisite.
4. Regression/security/performance review: verify Admin-only server authorization, RLS/RPC grants, no duplicate invoice generation, no unintended historical mutation, and no material performance regression.

Stage 7 must remain below 100% until every applicable gate above has recorded evidence. Stage 8 Cyber Pet/avatar remains deferred.


## 2026-12-05 — Stage 7 CI validation passed

- Commit `6457e514d97cde79ac5a20993c90f0ea577414b9`, branch `preview`.
- GitHub Actions run [#607](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47470991485) passed both jobs: `validate` (typecheck, unit tests, production build) and `migration-smoke` (MPIN, Stage 4, billing, Stage 7 migrations and smoke assertions on disposable PostgreSQL 17).
- Stage 7 assertions verify Admin transitions to selesai/terlewat/cancelled, actor/time attribution, terminal-state immutability, minimum reason validation, non-Admin rejection, and exactly 20 valid Final Boss questions after two seed executions.
- Automatic Vercel Preview deployment was canceled before publication. Production and live Supabase were not changed by this CI run.
- Remaining acceptance gates: a READY Preview deployment and Admin browser acceptance. Do not mark Stage 7 100% before both pass. Stage 8 remains deferred.


## 2026-12-05 — Stage 7 Monthly Report local AI decision
- Monthly report workflow: submitted Tutor reports are synthesized by month, Admin reviews, then explicitly saves/publishes; Parent-facing share page places report before invoice.
- AI is local-only via Ollama on the Admin computer (qwen2.5:3b), no paid/free external AI API and no server-side AI proxy. Setup: `docs/LOCAL_AI_OLLAMA.md`.
- CI #617 passed for the previous Gemini-gated implementation; local Ollama replacement is awaiting fresh CI and Preview deployment verification.
- Stage 7 remains below 100% until fresh CI, READY Preview, and Admin browser acceptance for operations workflows (meetings, attendance, assignments, billing/share/paid, monthly report, certificates, public verification) are recorded. Stage 8 Cyber Pet/avatar remains deferred.


## 2026-12-05 — Stage 7 CI #623 and Preview READY
- Local Ollama Monthly Report integration (qwen2.5:3b) passed GitHub Actions [#623](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47492179431): TypeScript, 260 unit tests, production build, and disposable PostgreSQL migration smoke.
- CI #621 exposed one incorrect fixture expectation in the new prompt test; corrected the expected topic label and strengthened the test to verify redaction. The corrected run #623 passed.
- Vercel Preview deployment `dpl_7S8kHMYUmwiphvoQcfXVSpBaCCEE` is READY for commit `7235ff1499516116b58d823f2884da25d7efd6dd`. Stable alias: https://bits2bytes-git-preview-sokrizpys-projects.vercel.app.
- Stage 7 is **implementation + CI + Preview READY**, but not yet 100%: Admin must complete browser acceptance for the monthly report/Ollama flow and remaining Operations workflows. Production, main, Supabase data/schema, and Stage 8 remain untouched.


## 2026-12-05 — Monthly Report AI switched to Gemini Free Tier
- Owner approved Gemini API Free Tier instead of local Ollama for a simpler Admin workflow.
- Server-side Interactions API, default model `gemini-3.8-flash`; no Paid Tier/billing. API key is server-only and Preview-only.
- Prompt excludes student/Tutor names and account IDs; known names in free-text fields are redacted. Google may use Free Tier content to improve products; `store:false` does not opt out of that policy.
- Admin review and explicit save/publish remain mandatory. Fresh CI, Preview deployment, and Admin browser verification for this switch are pending.
- No Production, `main`, Supabase schema/data, MPIN, or Stage 8 changes.


## 2026-12-05 — Gemini Free Tier implementation CI result
- GitHub Actions [#625](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47493203127) passed both jobs: TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- A new Vercel Preview deployment was attempted for the Gemini commit, but Vercel rejected deployment creation with HTTP 402 `api-deployments-free-per-day` and retry-after 24 hours. The previously READY Preview still points to the prior Ollama commit and does not contain the Gemini switch.
- Existing Vercel Preview `GEMINI_API_KEY` variable is present but empty. Owner must add a Google AI Studio key to Preview only; do not configure Production or enable billing.
- Stage 7 is not 100%: wait for the Vercel quota window, deploy the Gemini commit to Preview, then verify Admin browser generation using the configured Free Tier key.


## 2026-12-05 — Stage 7 operations hardening (source checkpoint)

- Owner approved one combined push to `preview`, one CI run, and cancellation of the automatic Vercel deployment. No Production/main change is authorized.
- Invoice share links use a DB-backed active-token registry. Reissuing replaces the previous hash; Admin can explicitly revoke the current link. Public pages require a valid HMAC token and a matching unexpired registry row. Only token hashes are stored.
- Monthly report Draft save and Publish use one database transaction through a service-role-only RPC after the API verifies the Admin session. Draft writes stay separate; Publish atomically replaces the published snapshot and removes the Draft.
- Meeting operations now provide 20-row pagination, status/date filters, and title/ID search with exact result counts. Historical meeting records/dates are not changed.
- Migration `20261205160000_stage7_operations_hardening.sql` is source-only; do not apply until separately approved. It creates the active share-token registry and atomic report RPC.
- Read-only Supabase snapshot before this commit: 530 non-deleted meetings (415 scheduled future); `monthly_evaluations` had 0 rows. No live data was changed.
- Vercel Preview audit: `INVOICE_SHARE_SECRET` exists but is empty; `GEMINI_API_KEY` was absent. Do not claim sharing or Gemini generation operational until secrets are configured in Preview only. Never request secrets in chat. Production untouched.
- Previous CI #630 passed before these source changes. Fresh CI and disposable migration smoke are required. The new migration has not been applied or live-tested.
- Stage 7 remains in progress pending fresh CI, approved application of both pending migrations in order, Preview secret setup, a READY Preview when quota permits, and Admin browser acceptance. Stage 8 Cyber Pet/avatar remains deferred.

## Stage 3/4 operational schema cutover — 2026-12-06

- Schema-first rollout is underway on `preview`; original `stage3_test_*` and `stage4_test_*` tables remain untouched as archives.
- Operational base migration creates `lesson_engine_*` release, progress, submission, quiz history, and project history tables; `session_reports` is extended additively.
- A follow-up migration adds per-question Quiz feedback progress. All new tables are RLS-enabled and client roles are denied direct access.
- First schema smoke CI #638 passed. A fresh combined CI run is required after the Quiz progress migration was added.
- No operational application paths have been switched yet. No migration has been applied to live Supabase. Next: operational RPCs for Quiz feedback/scoring, then safe Tutor/Student/Admin/Parent report and project cutover with full integration tests.

## Lesson Engine operational cutover — Phase 2 implementation

- Added operational Quiz feedback and scoring RPCs, restricted to service-role execution.
- Added disposable integration smoke coverage for report gate, project submission gate, sequential feedback, two attempts, immutable snapshots, and best-score selection.
- Application route cutover is intentionally pending until Tutor report and Student release/submission sources are moved in a coordinated change; mixed test/operational sources would incorrectly lock Quiz.
- Live Supabase remains untouched pending explicit migration approval.

## Lesson Engine operational schema + Quiz RPC checkpoint — 2026-12-06

- Phase 1 operational schema and Phase 2 Quiz RPC foundation are implemented on `preview`.
- CI #666 passed: typecheck, unit tests, production build, and disposable PostgreSQL migration/integration smoke.
- Two-attempt Quiz, sequential per-question feedback, snapshot persistence, Tutor report gate, project submission gate, and best-score behavior are covered in disposable DB tests.
- Application cutover has not started. Preview shares the existing Supabase project; therefore application reads/writes must not be switched until the additive operational migrations are explicitly approved and applied live.
- Existing Stage 3/4 test tables remain untouched archives; no historical data backfill is included in this migration set.

## Quiz scoring guard hardening — 2026-12-06

- Operational Quiz submission now requires all five sequential per-question feedback states. Direct scoring bypass is explicitly tested and rejected in disposable PostgreSQL.
- Live Supabase remains unchanged until the final CI check passes.

## Operational Lesson Engine migrations — applied 2026-12-05

- Three additive migrations are applied to the existing Supabase project and migration filenames match the recorded versions.
- Eight operational Lesson Engine tables and both Quiz RPCs verified live; RLS/service-role-only access confirmed.
- No data backfill. Existing Stage 3/4 test tables remain archives. App route cutover is still pending and must be coordinated across Tutor reports, Student lesson/release/submission/Quiz, project review, and Parent Report.

## Operational project RPC foundation — 2026-12-05

- Added service-role-only operational submit/review RPCs on `preview` with stage/release gates, Tutor report validation, serialized resubmission/review, and append-only history.
- CI #694 passed migration smoke, typecheck, unit tests, and production build.
- Fourth migration is prepared but not applied live; requires explicit approval. App cutover remains pending.

## Lesson Engine operational cutover — 60% milestone (2026-12-05)

- **Prepared on `preview`:** guarded operational application paths for Tutor reports, Student release/progress/workspace, project submission/review, Quiz feedback/scoring/snapshots, and Admin monthly report source.
- **Safety:** `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED=false` by default. App continues using test paths until the operational schema is live and verified. Test tables and historic data remain untouched.
- **CI #695 passed:** typecheck, unit tests, production build, and disposable PostgreSQL migration smoke for operational schema, Quiz RPCs, and project RPCs.
- **Remaining:** audit Parent Hub/report consumers and all test-table references; apply migrations to existing Supabase only with explicit approval; enable on Preview and verify full learning loop; then separately seek Production approval.
- **Parent/report source:** Parent Hub project history, shared monthly Progress Report, and Admin monthly-report eligibility now have guarded operational paths. New migration `20261205155338_lesson_engine_monthly_report_source_cutover.sql` switches the Admin save RPC away from archived test reports; its smoke assertion passes in CI.

## Final operational cutover audit — 2026-12-05

- Fixed remaining unguarded operational storage references for Student stage progress, historical release events, and Tutor report queue.
- Added operational Student progress route test.
- Added ten FK-covering indexes for operational Lesson Engine tables in migration `20261205155347_lesson_engine_operational_fk_indexes.sql`, with a PostgreSQL smoke test. CI applies it in the operational fixture.
- All six operational migrations are now applied and verified on the existing Supabase project. Migration filenames for the last three now match the exact versions recorded in remote migration history.
- CI #738 passed typecheck, unit tests, production build, and all disposable PostgreSQL migration smoke checks. Preview code deployment is READY at https://bits2bytes-jplq7r8pa-sokrizpys-projects.vercel.app (commit 9a09fab6).
- `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED=true` is configured for Vercel Preview branch only; Production remains untouched. Operational tables start empty; no historical test data was backfilled.
- CI #758 passed after isolating the operational flag from Vitest and aligning migration filenames with remote history. Flagged Preview deployment is READY at `https://bits2bytes-j0shn3kxq-sokrizpys-projects.vercel.app` (code commit `7adeff5`); Vercel build logs confirm key Tutor review, Parent Hub, and Student progress tests plus the Next.js build passed.
- Content audit: all 16 published Begin to Scratch topics have populated learning paths (10–12 nodes each) and quiz arrays. Operational reports, releases, and progress begin empty because archived test data was not backfilled.
- Authenticated Preview browser E2E remains before this cutover is 100%. Browser context was unavailable to this session. Production rollout requires separate approval.


## Stage UI/UX — audit and blueprint (2026-12-06)

- **Source audit: complete.** Findings and prioritized remediation: `docs/UI_UX_AUDIT_2026-12-06.md`.
- **Design blueprint: complete.** Role layouts, shared component contract, accessibility/performance constraints, and Ruby/Sapphire/Amethyst/Emerald × Light/Dark/System: `docs/UI_UX_BLUEPRINT.md`.
- **Rendered Preview visual audit: blocked/pending.** Browser access could not attach to the originating browser context. Actual screenshots, overflow, rendered contrast, and mobile behavior are not verified. Owner/browser review remains an acceptance gate.
- **Implementation: not started.** No application components, CSS, theme behavior, database, MPIN, or Production changed. The blueprint is not evidence that the UI has been redesigned.
- Next: inspect desktop/mobile Preview screenshots for Admin, Tutor, Student, and Parent Hub; then implement shared tokens/primitives and redesign Admin first, including measured performance.


## Stage UI/UX — Admin workspace tranche 1 (2026-12-06)

- Implemented shared Admin shell with desktop sidebar, topbar, responsive mobile navigation, and separate content region.
- Applied to `/admin/students` and `/admin/operations`; simplified student list to omit raw UUID and empty contact placeholder.
- Remaining: wrap nested Admin routes and login intentionally, redesign module-specific pages, then Tutor/Student/Parent layouts; complete visual, accessibility, responsive, performance, and browser acceptance. This tranche is not 100% complete.
- CI and Preview deployment verification are pending. No Production, Supabase, or MPIN changes.


## Admin navigation consolidation — 2026-12-06

- Moved the shared Admin shell to `src/app/admin/layout.tsx`, so all Admin routes (including nested student MPIN and Operations modules) inherit one consistent navigation frame.
- Removed duplicate page-level shells and page-specific logout/navigation controls from Student Management, Operations, and Lesson Management.
- Admin navigation and logout now live in one shared location; page content remains focused on its task.
- No changes to authorization checks, MPIN behavior/data, Supabase, or Production. CI and Preview verification pending.


## Tutor workspace layout — 2026-12-06

- Added shared responsive Tutor shell to all `/tutor` routes, with desktop sidebar and compact mobile navigation.
- Centralized Tutor logout. Existing role guards and report workflow untouched.
- Parent Hub remains unchanged; do not create or imply a new Parent login without an explicit product/auth decision.
- CI and Preview verification pending.


## Student learning-space layout — 2026-12-06

- Added shared responsive Student shell for all `/student` routes, with Home, Learning Materials, and Learning Summary navigation.
- Centralized logout; existing student guards, lesson progress, quiz attempts, and Parent Hub data behavior unchanged.
- Parent Hub remains inside the existing Student-authenticated route; no new Parent authentication was introduced.
- CI and Preview verification pending.


## Admin workspace refinement — 2026-12-06

- Operations Overview: live cards for today's classes using the Jakarta calendar date; clear no-class empty state; Tutor/student context and meeting status displayed.
- Materi & Proyek: Begin to Scratch is grouped into one Beginner module card with its existing topics inside.
- Meeting & Attendance: removed redundant page-level navigation/logout links in favor of the shared Admin shell.
- Automated checks and READY Preview deployment are pending; this refinement is not marked accepted until CI and browser review complete.


## Admin navigation correction — 2026-12-06

- Overview is a first-class item in the persistent Admin sidebar and the default landing page at `/admin`.
- Today's class cards and “Tidak ada kelas hari ini.” empty state appear on Overview only, not inside Operations.
- Operations is reserved for operational metrics and module navigation.
- Automated verification and Preview owner review pending.


## 2026-12-06 — Admin Schedule Calendar implementation

- Added a dedicated **Jadwal** item to the Admin sidebar and `/admin/schedule` monthly calendar with daily agenda.
- Create/edit/delete supports title, Jakarta date/time, duration, Tutor, and multiple students.
- Uses the existing meetings model; all writes are transactional Admin-only RPCs with version checks. Delete is soft-delete/archive only.
- Meetings with attendance recorded or terminal lifecycle status are protected from edits/deletion.
- Additive migration `20261206020207_admin_schedule_calendar_crud.sql` applied to the existing Supabase project. No historical rows were modified or hard-deleted.
- Automated CI, Preview deployment, and browser acceptance are pending; feature is not marked 100% yet.

- Security hardening follow-up: public schedule RPC wrappers are invoker-rights only; privileged implementations live in the private schema and re-check Admin role.

- Invoker-wrapper execution permissions were completed by granting authenticated EXECUTE only on private implementation functions that re-check the Admin role; anon/PUBLIC remain denied.


## 2026-12-06 — Admin Schedule audit follow-up

- Fixed calendar accessibility/edge-date behavior: dates belonging to adjacent months are disabled until that month is loaded; native button semantics and date labels are preserved.
- Source-level API/security review completed: same-origin + bounded JSON parsing, Admin authorization at route and RPC layers, input validation, version checks, attendance/final-state protection, and soft archive.
- Remaining acceptance: CI run #803, Preview deployment, and desktop/mobile browser review.
- Supabase Advisor follow-ups are tracked separately: review authenticated SECURITY DEFINER access on `get_my_parent_hub_module`, leaked-password protection setting, and RLS/no-policy findings table-by-table. Performance lint findings (unindexed FKs/unused indexes) require query-plan evidence before changes.
- No broad security-policy changes, index changes, Auth setting changes, MPIN changes, Production changes, or `main` changes were made.


## 2026-12-06 — Parent Hub release-gate security correction

- Corrected `get_my_parent_hub_module`: its SECURITY DEFINER topic query now mirrors the student-facing RLS release gate (published topic, active module, assigned student meeting due, not deleted/cancelled/soft-deleted).
- Restored the missing `student_lesson_progress` join used for lesson state and update timestamp.
- Applied migrations `20261206022815_align_parent_hub_topic_release_gate` and `20261206022912_fix_parent_hub_lesson_progress_join`; authenticated-context smoke test returned 5 released topics and rolled back.
- Keep the function SECURITY DEFINER because its read spans tables with intentionally restricted direct SELECT. Its explicit student identity/assignment checks, empty search_path, and anon/PUBLIC revoke are required. Advisor warning remains a tracked intentional exception.
- No broad RLS changes, student-data edits, MPIN changes, `main` updates, or Production deployment.


## 2026-12-06 — Supabase RLS lint triage

- Reviewed all 23 no-policy findings: RLS is enabled and direct `anon`/`authenticated` SELECT and INSERT grants are absent on the flagged tables. Keep these surfaces closed; avoid blanket policies/grants.
- Leaked Password Protection is a separate Auth configuration decision and remains unchanged pending explicit approval.
- Latest Preview Vercel check remains blocked by build-rate quota; CI/browser/Preview acceptance is still pending.


## 2026-12-06 — SECURITY DEFINER inventory

- Full catalog inventory: 62 functions (46 `private`, 16 `public`); none executable by `anon`.
- 15/16 public functions are not executable by authenticated; `get_my_parent_hub_module` is the only authenticated-callable public definer and is the intentional, guarded Student Parent Hub read.
- 27 private functions are authenticated-callable; review found Admin role guards for Admin operations, tutor identity/assignment guards for Tutor reads, student `auth.uid()` and topic-release guards for Student operations, and scoped meeting-access helpers. 19 private functions are not authenticated-callable.
- `authenticated` has `USAGE` on `private`; do not revoke globally without a dependency review of RLS/internal helper calls. No blanket grant/revoke changes.
- Advisor warning for Parent Hub is intentionally retained and documented; continue per-function review as new SECURITY DEFINER functions are added.


## 2026-12-06 — Admin Operations navigation cleanup

- Removed redundant in-page anchor tabs from `/admin/operations`; the shared Admin sidebar remains the primary navigation.
- Removed the non-actionable `Audit & Security` placeholder card and the redundant “Data aktual · Read-only” badge plus long integrity note.
- Retained only five implemented destinations (Meeting & Attendance, Tutor Assignment, Invoice & Payment, Monthly Progress Report, Certificates), with one title link per module.
- Reworked the module list into a responsive two-column card grid, collapsing to one column on small screens; simplified metric card spacing and focus styling.
- Removed obsolete duplicate-action CSS and expanded regression assertions for absent tabs/placeholders/hash links/duplicate actions and removed decorative content.
- No database, operational data, authorization, MPIN, or Production changes. CI and Preview/browser acceptance pending.



## 2026-12-06 — Admin Overview default and summary cards

- Admin staff login now lands at `/admin` (Overview), not `/admin/students`; Tutor login remains `/tutor`. API test updated; role checks unchanged.
- Added lightweight cards for exact student-profile count and today's meeting count. Student count uses a head-only count query.
- Overview shows only current Asia/Jakarta day meetings, never the full calendar. Existing 20-row pagination is preserved with an overflow note.
- Added regression tests for login destination and Overview cards. No database, MPIN, Auth configuration, Production, or `main` changes.
- CI, Preview deployment, and browser acceptance remain pending.
- Next: audit and redesign the Tutor dashboard around assigned students, upcoming sessions, and report/review tasks, reusing existing server-side scoped data services.


### Tutor Dashboard UI (Preview)
- Tutor landing page now provides four summary cards: active assigned students, today's class count, pending session reports, and project submissions awaiting review.
- Upcoming classes are scoped to the authenticated tutor and show date/time, duration, and assigned students (maximum 8 rows).
- Reuses existing tutor assignment and Lesson Engine report-target data; no schema, auth, MPIN, or production changes.
- Automated CI and Preview deployment are the validation gates; browser visual QA remains pending.


## 2026-12-06 — Tutor daily class workspace and navigation performance

- Replaced the future/upcoming class list with today's classes only (Asia/Jakarta), showing time, duration, title, student names, and class status.
- Added class actions: **Masuk Kelas** opens a tutor-authorized class workspace; **Submit Laporan** opens the existing report queue filtered to the selected meeting.
- Removed the full Lesson Engine report/project target aggregation from the Dashboard request; it remains on the Reports route. Dashboard count + schedule use bounded, batched queries.
- Added explicit sidebar prefetch and loading skeletons for Dashboard and Reports navigation.
- Automated CI and Preview deployment/browser acceptance are pending. No schema, MPIN, Production, or `main` changes.


### UI/UX follow-up — Tutor spacing audit
- [x] Standardize margins and padding across Tutor dashboard, report queue, class workspace, and report form.
- [x] Normalize button text alignment/padding and touch target sizing.
- [x] Review mobile spacing and keyboard focus visibility.
- [x] Keep this pass UI-only; no schema, Auth, or MPIN changes.


### Tutor report form navigation — regression test follow-up
- The test now inspects React element children and link hrefs without importing `react-dom/server` or adding a type dependency.
- Latest validation is pending; do not use failed Preview deployments for acceptance testing. Production and `main` remain untouched.

### Tutor report action test — whitespace normalization
- CI #866: Typecheck passed; 55/56 test files passed; one tutor dashboard assertion failed only because React text fragments had additional whitespace around the separator.
- Updated the assertion to normalize whitespace. New CI and Preview verification pending.


## Global UI/UX direction — 2026-12-06

For all role dashboards (Admin, Tutor, Student, Parent), prefer a concise workspace over many small sidebar destinations:
- Group related functions into a single work area with clear internal navigation.
- Use modals for concise details, selectors, confirmations, and quick actions.
- Keep separate pages for complex tasks that need space or a dedicated workflow (e.g. full calendar, class workspace, long report form, editor).
- Preserve user context after actions; avoid nested modals, unnecessary navigation, redundant fetching, and decorative-only components.
- Maintain consistent interaction patterns while keeping each role's data and permissions distinct.

This is a cross-dashboard UI/UX guideline for future work. Audit existing routes and data before implementation; do not assume that every proposed menu or modal requires a new feature or database change.



## UI/UX Phase 1 — Shared workspace navigation (2026-12-06)

- Added a shared client-side workspace navigation component using the current route to expose the active destination with `aria-current="page"`.
- Admin, Tutor, and Student shells now use the shared navigation behavior while preserving their role-specific labels, existing destinations, and CSS layout hooks.
- Standardized active, keyboard-focus, and reduced-motion navigation states.
- Tutor's report destination is labeled as the combined "Evaluasi & Penilaian" area; existing report and project-review functionality remains in place.
- No routes were fabricated and no feature was removed. Schedule, student, and material management are not represented as complete Tutor destinations until their existing workflows are verified and grouped.
- Scope: UI/navigation only on `preview`. No database, Auth, MPIN, main, or Production changes.
- Validation status: automated CI and Preview/browser acceptance pending; do not mark this phase complete until they pass.


### UI/UX Phase 1 follow-up — navigation identity and role audit
- [x] Preserve role-specific active navigation color (Admin blue, Tutor emerald, Student theme accent) while sharing behavior/accessibility.
- [x] Keep keyboard focus and reduced-motion support.
- [x] Audit Parent route availability: no standalone Parent app/shell currently exists; `/student/parent-hub` remains inside Student workspace. Parent dashboard work must wait for an actual approved Parent route/workflow, not a placeholder menu.
- [ ] Verify latest CSS polish in Preview/browser after Vercel Preview deployment is available.


### UI/UX Stage 2 — Tutor navigation consolidation
- [x] Keep session reporting and project review under one `Evaluasi & Penilaian` workspace.
- [x] Add in-place filters (`Semua`, `Laporan Sesi`, `Review Proyek`) with counts instead of adding sidebar destinations.
- [x] Preserve project-only submissions with explicit `Menunggu sesi` state; do not expose an unavailable review action.
- [x] Keep complex report form and class workspace as dedicated pages; use in-page filters for lightweight separation.
- [x] Align Tutor dashboard metrics to its two actual summary cards.
- [ ] Verify filters, detail actions, mobile layout, and report flow in Preview/browser.


### UI/UX Stage 3 — Admin Operations navigation consolidation
- [x] Group Meeting & Attendance and Tutor Assignment under **Kelas & Tutor**.
- [x] Group Invoice & Payment and Monthly Progress Report under **Keuangan & Laporan**.
- [x] Keep Certificates as a distinct destination under **Sertifikat**.
- [x] Preserve all five existing routes and workflows; change only the Operations landing-page information architecture and presentation.
- [x] CI #899 passed (typecheck, unit tests, production build, disposable migration smoke).
- [ ] Verify Admin Operations groups, all five destinations, keyboard navigation, and responsive layout in Preview/browser.


### Admin workspace consistency — 2026-12-06
- [x] Group Admin Operations entry points into Kelas & Tutor, Keuangan & Laporan, and Sertifikat without deleting existing workflows.
- [x] Remove duplicate logout controls from Operations subpages; retain the persistent sidebar logout as the single canonical action.
- [ ] Verify all grouped destinations and logout behavior in an available Preview deployment.


### Stage 5 checkpoint — 2026-12-06
- Initial `/student` overview simplification committed on `preview`: the next-learning action is now presented once in the hero rather than duplicated in a separate card.
- Retained data-backed progress, four learning metrics, Tutor feedback, achievements, and existing routes/authorization.
- **Stage 5 remains in progress.** Remaining: audit Student navigation and lesson workspace, responsive/accessibility review, CI, Preview deployment and owner acceptance, and measured runtime performance.


### Stage 5 — Student workspace follow-up — 2026-12-06
- [x] Audit StudentShell navigation: retain Beranda, Quest Map, and Parent Hub (within Student workspace); keep Parent Hub inside the authenticated Student workspace.
- [x] Keep the multi-stage lesson workspace as a dedicated page rather than forcing its complex workflow into a modal.
- [x] Polish `/student/lessons` topic cards, progress metadata, action hierarchy, responsive layout, and keyboard focus.
- [x] CI #920 passed typecheck, unit tests, production build, and disposable migration smoke.
- [ ] Verify lesson list and topic workspace visually at desktop/mobile sizes in Preview/browser.
- [ ] Complete Parent Hub responsive/accessibility and content hierarchy review.
- [ ] Verify current Preview deployment, role access, lesson navigation, and measured runtime performance. Stage 5 remains in progress.


### Stage 5 — Lesson workspace and Parent Hub polish — 2026-12-06
- [x] Clarify step progress label and improve lesson workspace navigation/focus/mobile action layout.
- [x] Add responsive Parent Hub metric and topic-card layout, including narrow-screen fallback.
- [x] Keep Parent Hub read-only within Student workspace; preserve all learning and reporting logic.
- [ ] CI for this follow-up and Preview deployment verification.
- [ ] Owner acceptance for desktop/mobile, keyboard navigation, and real account flows.
- [ ] Measure Student and Parent Hub route performance; Stage 5 remains in progress.


### Stage 5 — Student Quiz presentation — 2026-12-06
- [x] Standardize Quiz shell, option rows, focus treatment, and mobile controls without changing quiz behavior.
- [ ] CI and Preview deployment verification.
- [ ] Visual regression and authorized student-flow acceptance for first and second attempts. Stage 5 remains in progress.


## UI/UX acceptance checkpoint — 2026-12-06

- [x] Latest source confirmed on `preview`: `005a08fc9e61c08937fb53b81b11c63b3081a2ce`.
- [x] CI #940 passed: 56 test files, 273 tests, TypeScript, production build, and disposable PostgreSQL migration smoke.
- [x] Vercel Preview deployment for the exact HEAD is READY: `dpl_8EwD3SdM2mY5E9XgEPiG6YHfFEDi`.
- [x] Unauthenticated protected-route requests return the existing login/redirect flow.
- [ ] Owner acceptance using real Admin, Tutor, and Student accounts; verify role boundaries and key workflows.
- [ ] Desktop/mobile visual review for Admin, Tutor, Student and the in-workspace Parent Hub.
- [ ] Verify Ruby, Sapphire, Onyx, and Emerald modes independently, including contrast and persistence.
- [ ] Measure real-session LCP, route-switch latency, and layout stability; compare against the existing performance baseline.
- [ ] Resolve or explicitly accept the two non-blocking Autoprefixer compatibility warnings in `src/app/globals.css`.
- UI/UX remains **not 100%** until the remaining owner/browser checks pass. No Production, `main`, Supabase, Auth, MPIN, or student-data changes.


## UI/UX follow-up — latest code CI and Preview quota — 2026-12-06

- [x] Replace legacy flex `align-items:start/end` values with explicit `flex-start/flex-end` in `src/app/globals.css`.
- [x] CI #945 passed TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- [ ] Deploy exact latest code SHA `ab998daae1717d2c6fc69a0a2c0f7555e949ba68` to Preview. Vercel rejected deployment creation with HTTP 402 `api-deployments-free-per-day`; retry window is 24 hours.
- [ ] Owner authenticated browser acceptance for Admin/Tutor/Student and Parent Hub; desktop/mobile, all four gemstone modes, role boundaries, key actions, and real-session performance.
- The currently READY Preview is still code SHA `005a08f`; it must not be treated as including the latest stylesheet fix. UI/UX is not 100% until the exact latest code is deployed and remaining acceptance checks pass.

### UI/UX acceptance follow-up (2026-12-06)
- [x] Student sidebar explicitly labels the existing `/student/parent-hub` destination **Parent Hub**.
- [x] Standardize logout button presentation across Admin, Tutor, and Student without changing logout behavior.
- [ ] Owner acceptance: verify Parent Hub visibility/content and logout behavior on the deployed Preview.

## Stage 5 UI checkpoint — four themes (2026-12-06)
- [x] Define four gemstone themes: Sapphire (default), Ruby, Amethyst, Emerald; retire Onyx.
- [x] Add persistent theme selector to Admin, Tutor, and Student workspace top bars.
- [x] Parent Hub inherits Student theme; theme state is browser-local and does not affect learning, login, MPIN, or database logic.
- [ ] Verify all four palettes in authenticated desktop/mobile sessions and complete visual regression on the latest Preview deployment.


### UI/UX — shared color-token foundation

- [x] Define semantic CSS color tokens shared by Admin, Tutor, Student, and Parent Hub.
- [x] Connect gemstone palette values to shared accent/surface/border/text tokens.
- [x] Migrate frequently repeated neutral and accent colors to semantic token references.
- [ ] Continue component-level audit of remaining hardcoded colors; preserve semantic status colors.
- [ ] Verify all four themes visually across desktop and mobile before marking theme rollout complete.


### UI/UX — semantic color-token rollout follow-up

- [x] Extend tokens to strong accent, focus, success, warning, danger, and on-accent text.
- [x] Migrate shared workspace shell, navigation, Student hero/progress, Tutor accents, attendance, feedback, and logout states.
- [ ] Complete CI verification for the latest token changes.
- [ ] Perform visual checks for Sapphire, Ruby, Amethyst, and Emerald on desktop and mobile before closing theme rollout.


### UI/UX — Student dashboard color hierarchy (2026-12-06)
- [x] Define secondary and tertiary palette tokens for all four gemstone light themes.
- [x] Apply coordinated accents to Student dashboard metrics, feedback, and achievements without changing learning logic.
- [ ] Verify all four palettes visually on desktop and mobile; run CI for the exact commit.


### UI/UX — Gemstone Dark mode (2026-12-06)
- [x] Add persistent Light/Dark mode independent of gemstone selection.
- [x] Define dark palettes for Sapphire, Ruby, Amethyst, and Emerald, including secondary/tertiary accents.
- [x] Apply dark surfaces and form/card treatments across Admin, Tutor, Student, and inherited Parent Hub.
- [ ] Run CI for exact commit and visually verify all roles, four themes, and mobile/desktop states.


### UI/UX — Premium Dark Mode refinement (2026-12-06)
- [x] Confirm visual direction: expressive/colorful Light Mode and elegant/premium Dark Mode.
- [x] Refine Dark Mode surfaces to restrained graphite/navy neutrals with subtle gemstone accents and consistent cards.
- [ ] Run CI for the exact refinement commit.
- [ ] Verify Admin, Tutor, Student, and Parent Hub in authenticated desktop/mobile sessions across all four gemstone palettes before closing the theme work.

## Visual system refinement — Premium Layered Dark (2026-12-06)
- Direction: Light Mode remains colorful and expressive; Dark Mode is elegant and premium.
- First prototype is scoped to Admin using semantic layered surfaces (canvas/sidebar/default/raised/overlay), restrained gemstone accents, and clearer text/border hierarchy.
- Source committed on `preview`: `003c82684362df75b6efbd3b7081a434fbbb44d3`.
- **Status: prototype implemented; validation and owner acceptance pending.** No deployment or browser visual acceptance is claimed.
- Exit criteria: review Sapphire, Ruby, Amethyst, and Emerald in Dark Mode; check common Admin pages, controls, focus visibility, and responsive layouts; then obtain owner approval before extending the refinement to other workspaces.


## UI/UX — Approved gemstone palette implementation (2026-12-06)

- Owner approved the palette board for Ruby, Sapphire, Amethyst, and Emerald in both Light and Dark modes.
- Implemented the approved theme tokens across shared Admin, Tutor, Student, and Parent Hub styling. Light uses expressive coordinated color accents; Dark uses distinct premium layered neutral surfaces with restrained gemstone accents.
- Sapphire Light remains the default; theme and mode preferences remain independent and locally persisted.
- Source commit: `496eba6cd619652f3ef03a531d9990efd21e989f` on `preview`.
- **Status: implementation committed; automated CI/build, Preview deployment, authenticated browser checks, and owner acceptance remain pending.** No changes to `main`, Production, Supabase, Auth, MPIN, or student data.

## Gemstone palette — exact master board application (2026-12-06)

- Applied all 64 approved base colors exactly: 4 themes × Light/Dark × 8 roles (Canvas, Sidebar, Surface, Primary, Secondary, Tertiary, Text, Border).
- The approved board is authoritative; no palette substitutions or new base swatches are permitted without owner approval.
- Shared Admin, Tutor, Student, and Parent Hub presentation resolves through the same semantic CSS tokens. Sapphire Light remains the default.
- Source: final palette token block at the end of `src/app/globals.css` on `preview`.
- Automated CI/build and authenticated visual acceptance remain pending; this is not yet a claim of full UI acceptance or deployment.

## Responsive workspace navigation and appearance controls (2026-12-07)

- Implemented sticky bottom icon navigation on smartphone widths for Admin, Tutor, and Student (including Parent Hub). Desktop sidebar remains unchanged.
- Implemented gemstone-colored theme icon and sun/moon mode icon on desktop and mobile; theme cycles through four gemstones, mode toggles Light/Dark.
- Automated CI and real-device visual acceptance pending.


## 2026-12-07 — Student dashboard hero contrast and metric consistency
- Added the semantic `--palette-on-primary` token: white in Light Mode and the active theme Canvas color in Dark Mode. Use it for text/icons placed on Primary surfaces.
- Student dashboard hero title, percentage, supporting copy, progress label, and progress fill now use the appropriate On-Primary contrast; supporting text is softened to 84% opacity.
- Hero progress panel border uses 28% On-Primary and the empty track uses 20%; fill remains fully opaque.
- Hero CTA uses On-Primary as its background and the active Primary as its text color.
- All four Student metric cards share the active Surface background and Border. Metric values distinguish available (Primary), completed (Tertiary), in-progress (Secondary), and waiting (Text at 70%).
- Removed the visual exception that tinted the second/third metric cards and achievements panel. No learning logic, data, Auth, MPIN, Supabase, `main`, or Production changes.
- Source changes are on `preview`; CI, Preview deployment, and authenticated visual acceptance remain pending.


### 2026-12-07 — Student dashboard visual follow-up
Hero heading contrast, sidebar description stacking, and uniform metric-card Surface backgrounds have a CSS correction on `preview`.

### 2026-12-07 — Amethyst Dark refinement
Amethyst Dark Student hero text and four statistic number accents now have dedicated selectors scoped to Amethyst + Dark only. Sapphire's blue palette and theme rules remain unchanged. CI, Preview deployment, and authenticated visual verification are still required; do not mark visual acceptance complete yet.

### 2026-12-07 — Gemstone contrast and responsive consistency follow-up
- [x] Define exact per-theme Dark `On-Primary` values from approved Canvas tokens; retain white in Light Mode.
- [x] Add semantic Student statistic text-accent tokens; darken Light Secondary/Tertiary text accents with the active Text token and retain official Dark accents.
- [x] Remove Amethyst Dark one-off hex accents so all themes share one token contract.
- [x] Keep logout/error actions on independent semantic danger tokens across all gemstones.
- [x] Ensure responsive hero, metrics, and mobile bottom navigation change layout only, not color definitions.
- [ ] Run CI for the exact commit, then verify authenticated Student/Tutor/Admin screens in all eight theme/mode combinations on desktop and mobile. Check actual contrast/rendering before marking visual acceptance complete.
- Source commit: `e70eef6292f01d23edbe9c5608e86898d46badb9` on `preview`; no main, Production, Supabase, Auth, or MPIN changes.

Contrast refinement: Light Mode statistic Secondary/Tertiary values use a 68% accent + 32% active theme Text mix. The rendered 27px, weight-800 metric numerals were checked against Surface and remain above the 3:1 large-text contrast target across all four Light palettes. This is a derived display token, not a new base palette color.

## 2026-12-07 — Workspace-wide theme contrast correction
- Root cause confirmed from the Student page and stylesheet: legacy Dark Mode rules retained a dark navy/gradient Student hero background while the newer --palette-on-primary token was set to the Dark Canvas ink color. This produced dark text on a dark banner in the supplied screenshot.
- Replaced the final theme override layer so the Student hero always uses the active --palette-primary as its background and the matching --palette-on-primary for title, percentage, and supporting copy. The CTA uses the inverse pairing.
- Applied a shared readable-text and Surface/Border contract to Student, Tutor, and Admin content; primary-filled workspace controls now pair active Primary with exact On-Primary. Brand marks follow the same pairing. Danger/logout remains on independent --danger-* tokens.
- Retained exact official palette hex values. Dark On-Primary remains Ruby #160D12, Sapphire #0B1220, Amethyst #15101F, Emerald #0C1814; Light remains #FFFFFF.
- Student stat text accents remain semantic and use the derived Light Mode contrast mix; Dark Mode uses official palette accents. Responsive layout changes geometry only.
- CSS commit: 6e3051af7166ab1a4dc6a7ec1bc1d3d99d59c4cd on preview. CI and authenticated visual verification across eight theme/mode combinations and desktop/mobile are pending. No main, Production, Supabase, Auth, or MPIN changes.

## 2026-12-07 — Dark Mode specificity root-cause fix
- Follow-up after user confirmed no visible change: inspection of the full stylesheet found older selectors such as `html[data-mode="dark"] .student-content .student-dashboard-hero` had greater CSS specificity than the previous final overrides. The old dark navy gradient therefore continued to win despite the new rules existing in the file.
- Rewrote the final workspace theme contract selectors to include both active root attributes (`html[data-theme][data-mode]`) and the workspace/content scope, giving the intended theme rules higher specificity than the legacy Dark Mode selectors.
- Explicitly bind Light and Dark semantic token blocks to `data-mode="light"` and `data-mode="dark"`. Student hero, its typography, progress panel, CTA, shared dashboard text/surfaces, primary actions, and Danger/logout are covered by the stronger selector scope.
- CSS fix commit: `f048990258c55072ba1ee963f30d292e61f76617` on `preview`. Must rebuild and verify a new Preview deployment; no Production, main, Supabase, Auth, or MPIN changes.

## 2026-12-07 — Student dashboard hero greeting
- Replaced the old hero copy (`LANGKAH BERIKUTNYA · BEGIN TO SCRATCH`, `Materi belajar`, and the empty-material explanation) with the requested personalized greeting: `BITS2BYTES · AREA SISWA`, `Halo, {student name}!`, and `Siap melanjutkan petualangan coding-mu hari ini?`.
- Removed the duplicate greeting header above the hero so the greeting appears once, inside the themed hero card. Kept the topic progress panel and the dashboard sections below it.
- Removed obsolete next-topic CTA variables from the page because the requested hero no longer displays that CTA.
- Implemented on `preview` in `src/app/student/page.tsx`; build/CI and Preview visual verification are pending. No production or database changes.


## 2026-12-07 — Student hero greeting contrast refinement
- Corrected the `Halo, {student name}!` heading to use the active theme's `--palette-on-primary` token instead of the generic workspace `--palette-text` token. This keeps the greeting legible on the Primary hero surface across Ruby, Sapphire, Amethyst, and Emerald in both Light and Dark modes.
- Hero supporting copy, kicker, and progress labels use the same On-Primary hue at 82% opacity for consistent hierarchy. No gemstone palette values were changed.
- CSS updated in `src/app/globals.css` on `preview`; CI and visual Preview verification remain pending. No Production, Supabase, Auth, or MPIN changes.


## 2026-12-07 — Dark Mode visual refinement
- Student hero in Dark Mode now uses an elevated Surface tinted with 12–19% of the active gemstone Primary; supporting copy uses the theme Text token, greeting uses Primary, progress fill and CTA use restrained Primary accents. This replaces the large luminous solid-Primary banner in Dark Mode only.
- Dark dashboard cards use softened Border token opacity and a subtle inset top highlight. Student statistic and dashboard metric hover states use a restrained lift and accent border.
- Workspace sidebar hover, logout ghost state, and active Dark Mode control receive refined states. Light Mode and the 64 official gemstone palette values remain unchanged.
- Implementation is in `src/app/globals.css` on `preview`. CI and visual verification across all three dashboards and four themes remain pending. No Production, Supabase, Auth, or MPIN changes.

<!-- Student Dark Mode progress percentage contrast fix -->
- Record the small UI/UX correction for the Student Dashboard Dark Mode progress percentage.

<!-- Light Mode playful UI refinement -->
- UI polish: added a restrained, playful Light Mode treatment across Ruby, Sapphire, Amethyst, and Emerald using existing theme tokens; no lesson, progress, or data behavior changed.

<!-- Dark Mode logout border visibility fix -->
- UI polish: restored visible Dark Mode border on the shared logout button across all gemstone themes.


## 2026-12-07 — Light Mode sidebar border visibility
- Increased visual separation of Admin, Tutor, and Student sidebars in Light Mode using a subtle blend of the active gemstone Border and Secondary tokens. Mobile horizontal sidebar layout uses the same treatment on its bottom edge. No palette values, navigation behavior, Dark Mode, or application data logic changed.

## 2026-12-07 — Light Mode sidebar navigation button borders
- Corrected the earlier sidebar-border refinement: the missing outline was on each clickable navigation link, not only the sidebar container. Admin, Tutor, and Student navigation buttons now use a visible theme-token Border/Secondary outline, a subtle Surface fill, a clearer Primary outline and inset accent for the active item, and a gentle Secondary hover state. Applies across all four gemstone themes in Light Mode; Dark Mode and navigation behavior are unchanged.

## 2026-12-07 — Workspace navigation active-tab accuracy
- Fixed nested-route active-state matching. A parent tab such as Beranda (`/student`) no longer remains highlighted when a more specific tab such as Materi Belajar or Parent Hub matches the current route. Active highlighting now identifies the most specific matching workspace tab consistently in Light and Dark Mode; navigation destinations and behavior are unchanged.


## 2026-12-07 — Quest Map terminology alignment
- Student sidebar destination for `/student/lessons` is named **Quest Map**, not “Materi Belajar”.
- Quest Map is the bright-fantasy adventure map for choosing learning regions/topics and viewing progress; the opened topic uses a separate Lesson Workspace for learning content and activities.
- Keep the Remembero visual identity as the primary reference; RPG elements must remain bright, friendly, and child-appropriate rather than dark fantasy.

## 2026-12-07 — Student dashboard simplification and upcoming classes
- Simplified the Student home page: removed the four topic-status metric cards, the Tutor Feedback section, and the Learning Achievements section.
- Kept the personalized hero and its topic-completion progress indicator.
- Added **Jadwal Mendatang**, showing up to the next three future meetings assigned to the authenticated student. Each card shows the real meeting title, date/time in WIB, Tutor name, and duration. Results are filtered to scheduled, non-deleted meetings and ordered soonest first; no demo/fallback schedule data is used.
- When no future sessions exist, the dashboard shows a clear empty state instead of placeholder cards.
- Schedule retrieval runs server-side only after the student-role guard and scopes the meeting lookup to that student's meeting assignments. No database schema, Supabase data, Auth, MPIN, main, or Production changes.
- Implementation is on preview. Build, CI, and Preview deployment were intentionally not run at the owner's request.

## 2026-12-07 — Admin Pengguna implementation checkpoint
- Completed first UI information-architecture slice: Admin nav **Pengguna**, `/admin/users` hub, and `/admin/users/tutors` read-only Tutor roster. Existing student list/MPIN route and Tutor Assignment workspace remain intact.
- Not yet implemented: account create/edit, subject catalog and subject-scoped Tutor assignments, Admin module assignment and atomic active-module switching, and paused-module locked destinations in Quest Map.
- Before write operations: reconcile migration baseline, design additive subject migration, dry-run existing assignment backfill to Coding, and obtain owner approval for resolving the 5 students with multiple active modules found in the read-only snapshot.
- Build, tests, CI, and deploy intentionally not run.

## 2026-12-07 — Rekonsiliasi modul aktif: menunggu keputusan
- Read-only query mengonfirmasi lima siswa masing-masing memiliki dua modul berstatus `active`. Rincian pasangan modul ada di `docs/STUDENT_ACTIVE_MODULE_RECONCILIATION_2026-12-07.md`.
- Belum ada modul yang dipilih sebagai Active final. Sebelum constraint satu modul aktif dibuat, owner harus menentukan pilihan untuk tiap siswa setelah mempertimbangkan progres dan konteks pembelajaran.
- Berikutnya: review progres/report Tutor, konfirmasi owner, lalu implementasikan switch atomik dan verifikasi. Jangan melakukan backfill otomatis.
- Tidak ada data Supabase yang diubah; tanpa build/test/CI/deploy.

## Admin Pengguna — manual student editing (2026-12-07)
- [x] Add Admin student editor for full name, grade/level, and WhatsApp.
- [x] Add manual active-module selector; selected published module becomes Active and other existing assignments become Paused without deleting their rows.
- [x] Keep MPIN management separate from general student editing.
- [ ] Run typecheck, tests, lint, and production build on the exact Preview commit.
- [ ] Verify profile edits and module switching in an authenticated Admin browser session; confirm Student Quest Map reflects the selected Active module and paused modules remain locked/visible.
- [ ] Review failure/rollback behavior and concurrent Admin updates before production use.


## 2026-12-07 — Admin: kunci semua modul siswa
- [x] Tambahkan pilihan “Tidak ada modul aktif · Semua terkunci” pada editor siswa.
- [x] Aksi Admin mengubah semua assignment siswa menjadi `paused` tanpa menghapus riwayat.
- [x] Akun, Auth, profil, MPIN, dan publikasi global modul tetap tidak disentuh.
- [ ] Jalankan CI lengkap pada commit Preview terbaru.
- [ ] Verifikasi lewat browser Admin dan akun siswa bahwa semua materi terkunci saat tidak ada modul aktif, lalu dapat diaktifkan kembali oleh Admin.


## Quest Map — Scratch Forest completion slice (2026-12-08)
- [x] Preserve one active Begin to Scratch island with 16 connected topic nodes and tutor-controlled releases.
- [x] Keep the map lightweight: inline SVG low-poly artwork, CSS shapes, no heavy image/3D assets, and no per-node backdrop blur.
- [x] Connect the Final Boss gate to the existing 20-question module assessment.
- [x] Recheck active module assignment and genuine completion of all 16 topics server-side before serving or accepting the exam.
- [x] Persist up to two Final Boss attempts in the existing assessment-attempt table; calculate score and best score server-side.
- [ ] Run CI/typecheck/tests/build for this exact commit and resolve any failures.
- [ ] Verify Student flow in Preview: locked gate before all topics complete, automatic gate after completion, exam submission, second attempt, and exhausted-attempt state.
- [ ] Keep the 106 actual Scratch runtime QA cases as a separate Stage 3 release gate; do not mark Stage 3 100% from Quest Map integration alone.


## Stage 5 progress checkpoint — 30% (2026-12-08)
- [x] Student home keeps the concise greeting/progress hero and displays only the next three real scheduled classes; retired topic metric cards, Tutor Feedback, and Learning Achievements sections stay removed.
- [x] Schedule lookup is server-only, runs after the trusted Student role guard, scopes meeting IDs through `meeting_students.student_id`, filters scheduled/non-deleted/future meetings, and orders soonest first.
- [x] Added `src/lib/student/upcoming-meetings.test.ts` covering missing identity, no assigned meetings, student scoping, unique meeting IDs, schedule filters/order/limit, Tutor-name mapping, and fail-closed query errors.
- [x] Quest Map and Scratch Forest 16-node integration remain the current learning navigation foundation; Final Boss gate/submission is implemented server-side (verification still pending).
- [ ] Remaining Stage 5 work: complete automated coverage for Quest Map/module assignment and Student navigation, verify responsive/accessibility behavior, and obtain owner Preview browser acceptance.
- **Verification status:** tests have been authored but not executed. No build, CI, or deployment was run. This 30% checkpoint is an implementation-progress marker, not a claim of runtime acceptance.


### Stage 5 progress checkpoint — 40% (2026-12-08)
- [x] Added `src/lib/student/enrolled-modules.test.ts`: covers missing identity, empty enrollment, student-scoped assignments, multiple modules with independent Active/Paused status, per-module topic progress, completion derived from required stages + complete Tutor report + two Quiz attempts, and fail-closed query errors.
- [x] Added `src/lib/lesson-engine/quest-map.test.ts`: covers student identity, published 16-topic curriculum scope, active student-module assignment scope, node aggregation, exact 16-node Final Boss gate, inactive assignment lock, and fail-closed reads.
- [x] Added schedule retrieval regression coverage in the preceding 30% checkpoint.
- [ ] Still pending: execute automated tests/typecheck when authorized, add page/component navigation and responsive/accessibility coverage, and complete owner Preview browser acceptance.
- **Verification status:** these new tests are authored but have not been executed. No build, CI, or deployment was run. 40% is an implementation checkpoint, not verified release readiness.


### Stage 5 progress checkpoint — 45% (2026-12-08)
- [x] Added `src/app/student/lessons/quest-map-panels.test.ts` with seven static-render component scenarios covering active-module default selection and module options, paused-module messaging/no topic navigation, links only for released nodes, Final Boss locked/unlocked rendering, empty Quest Map enrollment, independent Active/Paused module cards, progress accessibility metadata, and empty Modul Saya state.
- [ ] Still pending: execute tests/typecheck when authorized; add interactive browser coverage for changing module selection and expanding/collapsing Modul Saya; verify responsive layout, keyboard navigation, and accessibility in Preview; obtain owner acceptance.
- **Verification status:** the component tests are authored but not executed. No test, build, CI, or deployment was run. 45% is an implementation checkpoint only, not a passing-test or release-readiness claim.


### Stage 5 progress checkpoint — 48% (2026-12-08)
- [x] Added explicit accessible association for the Quest Map module selector (`label` → `select#quest-map-module-select`).
- [x] Added a descriptive accessible name to the Modul Saya detail close button; enrollment cards expose their disclosure state through `aria-expanded`.
- [x] Extended component static-render assertions for selector identification, collapsed disclosure state, and progressbar value metadata.
- [x] Reviewed existing responsive CSS: module cards collapse to one column at widths ≤700px; the Quest Map selector expands to full width; island stage retains a smaller mobile minimum height. Existing focus-visible outlines remain on enrollment cards and navigable nodes.
- [ ] Still pending: true interactive component/browser tests for changing module selection and opening/closing details; keyboard/screen-reader verification at narrow and wide viewports; execute tests/typecheck and obtain owner Preview acceptance.
- **Verification status:** no tests, build, CI, or deployment were run. CSS responsiveness was source-reviewed only, not browser-verified. 48% is an implementation checkpoint, not runtime acceptance.


### Stage 5 progress checkpoint — 50% (2026-12-08)
- [x] Aligned Quest Map completion calculation with Modul Saya: all five required stages accept either `completed` or `skipped`, so the map and enrollment progress no longer disagree when an approved stage is skipped.
- [x] Added accessible names directly to navigable Quest Map node links; non-interactive locked nodes are exposed as labeled images rather than relying on an ignored `aria-label` on a generic wrapper.
- [x] Extended component assertions for accessible names on available and locked nodes.
- [ ] Still pending: interactive browser coverage for module selection and Modul Saya disclosure; keyboard/screen-reader and responsive Preview verification; run tests/typecheck/build only after owner authorization; owner acceptance.
- **Verification status:** source changes and test assertions are committed, but tests remain unexecuted. No build, CI, or deployment was run. 50% is an implementation checkpoint, not runtime acceptance.


### Stage 5 progress checkpoint — 85% (2026-12-08; latest)
- [x] Fixed a JSX syntax error in `src/app/student/lessons/quest-map-dialog.tsx` (closed the `style` object expression) found by CI on the prior docs-only commit.
- [x] Full GitHub Actions CI passed on commit `800bdfadb5f185e2265c84959972eaac2eeb9c40`: TypeScript typecheck, all unit tests, production build, and isolated PostgreSQL migration smoke. Run: [48054951774](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/48054951774).
- [x] Source-level interaction and server authorization review documented in `docs/STAGE_5_INTERACTION_AUDIT_2026-12-08.md`.
- [ ] Real Preview interaction acceptance remains blocked. Vercel deployment API returned HTTP 402 because the team's daily deployment API quota was exceeded; retry window reported as 24 hours. No Preview deployment was created for the current commit.
- [ ] Connected browser currently has no Preview Student session; actual selector/disclosure clicks, keyboard/screen-reader behavior, desktop/mobile layout, and owner acceptance remain unverified.
- **Progress: 85% implementation.** Do not mark Stage 5 100% until a fresh Preview deployment is available and the real Student interaction/visual acceptance gates are completed. Production, `main`, Supabase, Auth, and MPIN remain untouched.


## Stage 7 — Schedule management refinement (2026-12-10)

- [x] Admin monthly calendar and daily agenda with month navigation, date-level class counts, and single-session create/edit/soft-archive.
- [x] Admin form includes class title, date/time, duration, Tutor, 1–20 students, optional published topic, and general HTTP(S) meeting URL.
- [x] Tutor dashboard shows only the authenticated Tutor's classes for the current Jakarta date and exposes Masuk, Buka topik, Edit, and Hapus actions.
- [x] Tutor update/archive RPCs enforce Tutor ownership, scheduled status, no recorded attendance, optimistic versioning, and soft deletion. Migration `20261210145622_tutor_schedule_crud.sql` is applied to the existing approved Supabase project and verified.
- [ ] Verify all four Tutor card actions in a live Preview session authenticated as Tutor; the connected browser has not yet been switched from Admin.
- [x] Implement Admin weekly group-series creation in Preview source: 2–52 sessions, same weekday/time every seven days, one Tutor, and the same 1–20 selected students in every session. One atomic RPC creates independent meeting rows and attendee links; Tutor/student conflict rejects the entire series and reports the date. Migration source `20261210164844_admin_weekly_group_series.sql` is committed and applied to the approved Supabase project (history version `20261210164844`).
- **Production/main gate:** no merge, production deployment, or production-domain change is included.


### Stage 7 schedule-series discovery — 2026-12-10 (historical; superseded by implementation below)
- Discovery confirmed that the legacy 16-session RPC is one-student/one-Tutor and topic-progression-specific; it is not suitable for shared Admin group classes.
- At discovery time, the Admin weekly group-series RPC/API/UI had not yet been implemented. The source implementation is now recorded in the Stage 7 schedule-management checkpoint above.
- The migration has since been applied to live Supabase with owner approval. CI and Preview/browser acceptance remain separate verification gates.


- [x] Added an isolated PostgreSQL 17 fixture and smoke test for weekly group-series creation, shared student associations, session numbering, link/topic propagation, conflict-date reporting, and all-or-nothing rollback.
- [ ] Await final CI on the latest Preview commit; TypeScript, unit tests, and the isolated PostgreSQL migration smoke have passed on the preceding CI run. Production build and E2E remain pending.


## Stage 5 follow-up — Unified topic release and repeatable student access (owner-approved, implementation pending)

This follow-up extends the Student Quest Map stage. Documentation does not mean the feature is implemented.

### Required behavior
- Admin and Tutor **Buka Topik** actions both open the selected topic's teaching material in a new browser tab and trigger the server-authorized release for eligible students associated with that meeting.
- Open the new tab directly from the user interaction to avoid popup blocking. Release status must still be confirmed by the server; a failed release must never be presented as successful.
- A successful release changes the eligible student's Quest Map node to **Unlocked**. Only students attending that meeting with an active enrollment in the topic's active module receive access.
- **Unlocked is durable and repeatable:** the student can open the same released topic any number of times, including after leaving the workspace or completing it. Revisit must not create another release event or reset learning progress.
- Keep access state separate from learning state: **Locked → Unlocked → In Progress → Completed**. Unlocked is the access gate; In Progress and Completed derive from persisted Lesson Engine progress and completion rules. Opening a topic alone never marks it Completed.
- A student who leaves mid-lesson can revisit and continue from saved progress. Completed topics remain revisitable without reopening the release.
- Repeated Admin/Tutor clicks must be idempotent for the same meeting/topic/student scope. No duplicate release events.
- Keep the operation lightweight: one narrowly scoped release request, no full dashboard reload, and no continuous polling. Refresh Quest Map data on entry or explicit refresh/revalidation.

### Implementation and acceptance roadmap
1. Audit Admin and Tutor action components, release endpoint, topic workspace routing, and Student Quest Map state aggregation.
2. Unify both role actions without weakening role/meeting ownership checks; preserve Admin/Tutor material permissions and open the exact selected topic in a new tab.
3. Ensure release is server-confirmed, enrollment-scoped, meeting-scoped, and idempotent; opening the teaching page alone must not create student access.
4. Ensure successful release becomes visible on the next Quest Map read/revalidation and stays available on every subsequent visit.
5. Verify independent access/progress states, resume behavior, completed-topic revisit, and no progress reset on repeat visits.
6. Add regression coverage for Admin and Tutor, single and group meetings, inactive/missing enrollment, unpublished/inactive topic/module, repeated clicks, release failure, and student direct-URL access.
7. Run relevant unit/typecheck/CI checks and Preview browser acceptance for Admin, Tutor, and Student. Only then mark this follow-up complete.

### Performance constraints
- Prefer the existing release endpoint if it meets the contract; do not add a second release pipeline.
- Use one scoped server operation and idempotent persistence. Avoid fetching all modules/topics for each click, duplicate requests, full-page reloads, or polling loops.
- Open the material tab synchronously from the click interaction; run release independently and surface the confirmed result.

**Implementation status (2026-12-11):** Roadmap items 1–6 are implemented on `preview`. Typecheck, unit tests, production build, Playwright E2E CI, and PostgreSQL migration smoke all passed in run `48752620312`. The remaining final acceptance is live browser verification against the newest Preview deployment. No deployment was manually created for this change; no `main`, Production, or live database changes were made. Do not mark the entire roadmap 100% until that Preview acceptance is completed.


## Admin curriculum cleanup — delete/archive safeguards (2026-12-11)
- [x] Add Admin-only same-origin delete endpoints for topics and modules.
- [x] Before topic deletion, count references across release events, progress, submissions, quizzes, reports, meetings, reviews, and legacy/test history. Archive referenced topics; permanently delete only unreferenced topics.
- [x] Before module deletion, count references across topics, student assignments/enrollments, meetings, certificates, assessments, and unlock records. Archive referenced modules; permanently delete only unreferenced modules.
- [x] Add explicit confirmation controls to the Admin lesson editor; hide archived topics from the active editor list.
- [x] Add route-level regression coverage for cross-origin rejection, archive-on-reference, and permanent deletion only when no references exist.
- [ ] Verify final CI and authenticated Admin Preview behavior.
- **Safety:** implementation source only on preview. No live Supabase data was changed; no deployment, main, or Production action was performed. Do not mark complete until automated and browser checks pass.


## Quest Map — penggantian island map menjadi kartu (2026-12-11)
- [x] Ganti ilustrasi pulau, jalur SVG, dan node island dengan kartu topik biasa.
- [x] Pertahankan status Locked, Terbuka, Sedang dikerjakan, dan Selesai; tautan hanya aktif untuk topik yang dapat diakses pada modul aktif.
- [x] Pertahankan pemilih modul, ringkasan progres, status modul Pause, akses kunjungan ulang, dan kartu Final Boss dengan aturan unlock yang sama.
- [x] Tambahkan layout responsif: dua kolom pada layar lebar dan satu kolom pada layar kecil.
- [ ] Jalankan CI pada commit perubahan kartu dan lakukan pemeriksaan visual/interaksi di Preview.
- [ ] Lanjutkan pengujian browser Admin untuk alur hapus/arsip topik dan modul setelah Preview tersedia.
- **Catatan memo:** CI sebelumnya untuk fitur hapus/arsip lulus seluruh job pada run `48768484640`; browser acceptance Admin masih pending. Tidak ada deployment, perubahan `main`, Production, atau mutasi Supabase live dalam checkpoint tersebut.


## 2026-12-12 — PlayHub-inspired workspace visual direction (Preview)
- [x] Audit current Admin, Tutor, and Student workspace shells and confirm Parent Hub is currently nested under the Student workspace.
- [x] Define shared direction: pale-blue Light canvas / deep-violet Dark canvas, layered rounded surfaces, subtle translucent header, soft shadows, compact line icons, blue/violet primary gradients, yellow secondary accents.
- [x] Apply shared CSS styling to existing workspace shell/navigation/card/button/Student hero primitives without changing route structure or business logic.
- [ ] Verify the new appearance in authenticated Preview for Admin, Tutor, Student, and Parent Hub in Light and Dark modes, desktop and mobile.
- [ ] Capture visual regression screenshots and fix any role-specific overflow, contrast, or spacing regressions.
- **Guardrails:** no fictional right-rail content, no decorative fake metrics, no new Parent auth/shell, and no Production, main, Supabase, Auth, or MPIN changes.
