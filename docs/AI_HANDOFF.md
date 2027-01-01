# AI Handoff — Current State (2026-12-16)

## Admin certificate template redesign — 2026-12-31

- Shared A4 landscape certificate artwork is rendered by `src/components/certificates/CertificateTemplate.tsx` on both official print and Admin preview routes. The Admin preview is protected by `requireAdmin()`, uses fictional data and a non-valid dummy verification token, and declares `noindex,nofollow`.
- Visible English titles/labels: Certificate of Excellence / Excellent, Certificate of Achievement / Achievement, Certificate of Completion / Completion, and Certificate of Participation / Participation. Keep the internal tier value `participant` unchanged for the existing database CHECK constraint and Final Boss RPC.
- Preview Achievement sample is 76/100. Completion hides scores in the print template, Admin registry, and public verification page.
- Tier print accents are gold/amber (Excellent), Bits2Bytes lime/emerald (Achievement), teal (Completion), and steel/slate (Participation), harmonized with navy `#102B55`. Print requests exact color output.
- Footer keeps a specific stored issuer name when present, otherwise uses Dwi Santoso S.T. with sublabel Tim Akademik Bits2Bytes.
- Admin signature upload supports PNG/WebP only, maximum 1 MiB, with file-signature validation. The private image is displayed proportionally above the signer line; the UI supports preview, replace, and delete. API mutations require `requireAdmin()` and same-origin checks; the existing server-side Supabase admin client is used.
- Owner explicitly authorized this narrowly scoped additive Storage migration for the signature feature: `supabase/migrations/20261231190000_certificate_signature_storage.sql` creates private bucket `b2b-certificate-assets`, enables Storage object RLS, and adds a `service_role`-only policy. No new application table is created. **The migration is committed but not applied to Supabase**; apply it through the approved migration workflow before first upload. Do not broaden this exception to other Supabase mutations.
- No changes to `public.certificates` rows/schema, Final Boss RPC, Auth/MPIN, existing secrets/environment variables, dependencies, or Production. The design uses existing Supabase Storage and remains suitable for Free Tier quotas.
- Exact Preview head `6081c0bc44057261eb34764c9afaad5147b87e05`: typecheck PASS, 650 unit tests / 117 files PASS, Next.js production build PASS, Python 3.12/3.13 PASS, migration-smoke PASS, Playwright E2E PASS, and Vercel Preview READY at https://bits2bytes-mxo2s76v0-sokrizpys-projects.vercel.app.
- PR #45: https://github.com/soKrizpy/b2b-v6/pull/45. Keep it open and unmerged; no Production deployment.

## Shared logout stale-session recovery — 2026-12-28

- Owner explicitly authorized this narrow Auth/session exception: repair only the shared `POST /api/session/logout` stale-refresh-token path on `preview`.
- The route continues to call `signOut({ scope: "local" })`. Only the exact Supabase error code `refresh_token_not_found` is treated as an already-invalid session; it expires this project's auth-token cookie and numbered chunks and returns success. Other failures remain 503.
- Added unit coverage for stale-cookie chunk cleanup and strengthened the authenticated Playwright helper to assert redirect + auth-cookie removal; it no longer clears cookies itself and therefore cannot mask a broken logout.
- No login, middleware, role/authorization, MPIN, database/Supabase configuration, secrets, student data, merge, or deployment changes are included. Exact-SHA CI/E2E verification is pending after the Preview commit.

## Admin MPIN detail validation fix — 2026-12-28

- Preview source now uses shared `sanitizeMpinInput` and `isSixDigitMpin` helpers in the Admin student-detail MPIN manager. Leading-zero six-digit MPINs validate; non-digit input is stripped.
- Added unit tests for the helpers and an authenticated Playwright detail-page UI check. The E2E reveal endpoint is stubbed with a synthetic six-digit value, so it does not reveal or change a real student's MPIN.
- No API, database, Auth, encryption, environment, keyring, or student data was changed. Exact-SHA Preview CI run #2382 passed (typecheck, 586 unit tests, Playwright E2E: 4 passed, migration smoke); Vercel Preview is READY at https://bits2bytes-mbj9a8gqz-sokrizpys-projects.vercel.app. Production is not updated.

## CI / Playwright gate update — 2026-12-26

- Every push to `preview` runs Playwright; no changed-file filter can skip the job.
- PRs from `preview` to `main` must find a successful Playwright step for the exact PR head SHA through `e2e-pr-gate`.
- E2E credentials remain limited to the trusted `push` workflow on `preview`; the PR gate only reads Actions metadata and never checks out or executes PR code.
- The E2E run still requires an isolated Preview URL serving the exact tested commit. A skipped Playwright step is not a pass.

## MIT App Inventor Intermediate activation preparation — 2026-12-26

- Imported the complete Intermediate curriculum into the existing Supabase project `enfqoofluceqrlcjemfu`: module **37**, topics **264–279**, all retained as draft and module `is_active=false`.
- Imported 16 × 12 = **192 learning nodes**, 16 Project Briefs, 16 A/B checks, 16 reflections, 16 Bonus Missions, **80 Formal Quiz questions** (with explanations), and Final Boss assessment **8** with 20 questions.
- Verified quiz answer-key distributions: Formal Quiz A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5. Database verification returned 16 populated topics, 16 draft, 0 published, module inactive.
- Import was limited to curriculum content rows. No topic publication, module activation, enrollment, assignment, student release, schema change, or manual deployment was performed.
- Remaining activation-readiness work: Admin preview audit, Tutor Reports API hardcode fix (currently reports `Scratch Beginner` rather than resolving the verified topic→module relation; backend owner must handle this), exact-SHA CI/Playwright verification, and an explicit owner decision before activation/publication/student access.
- Source and runtime mapping: [MIT_APP_INVENTOR_INTERMEDIATE_ACTIVATION_READINESS.md](MIT_APP_INVENTOR_INTERMEDIATE_ACTIVATION_READINESS.md).
## Read first

1. `AGENTS.md`
2. `README.md`
3. `docs/CURRICULUM_AUTHORITY.md` for any curriculum work
4. `docs/CURRICULUM_COMPLETION_RUNBOOK.md` for the full end-to-end curriculum completion task, acceptance criteria, and current Quiz save blocker
5. `docs/AI_AGENT_RESPONSIBILITIES.md`
6. Relevant feature contracts and `docs/v6/TESTING_AND_E2E_POLICY.md`

## Current curriculum — authoritative

- The only active curriculum is **Scratch Beginner — 16 Topik**, Supabase module ID `29`.
- It contains exactly **16 topics = 16 learning meetings**. Never call it a 12-meeting or 12-topic module.
- Verified after cleanup: 16/16 topics published; 12 learning nodes per topic; 5 formal quiz questions per topic (80 total); Final Boss has 20 questions.
- Audience is kelas kecil, including kelas 1 SD. Keep concepts, wording, projects, and assessment simple.
- Runtime content is stored in Supabase module 29. Preserve topic IDs/order, `engine_topic_id`, lesson content, quiz keys, Final Boss, and student progress.
- Scratch Beginner is the only active student curriculum. MIT App Inventor Beginner module 36 also exists as an inactive draft with 16 draft topics; it is not assigned or released to students. Do not create additional module rows without separate explicit authorization.
- Scratch Intermediate (module 32) and Scratch Advance (module 34) have owner-approved curriculum content. Keep their existing status and scope unchanged unless the owner gives a new instruction.
- Do not use `scratch-beginner-12-pertemuan.json` or old Begin to Scratch drafts.


## Formal Quiz consistency fix — 2026-12-16

- Formal Quiz: 5 questions per topic, 4 options each, maximum 2 attempts. Feedback, answer keys, and scoring are server-authoritative.
- Root cause addressed: progress rows previously retained selected answers/feedback while the RPCs read the latest published topics.lesson_content.quiz. Editing a question mid-attempt could therefore combine an old answer with a new key/explanation.
- Migration 20261216150000_reset_quiz_progress_on_content_change.sql adds a database trigger. When the published Quiz array changes, it serializes against feedback/scoring RPCs with the same student/topic advisory lock and resets only unfinished progress (answers, question index, and feedback).
- Completed attempts and immutable snapshots are not changed. A student with an unfinished attempt starts that attempt again at question 1 after a Quiz edit.
- Signed feedback tokens also include a SHA-256 fingerprint of the exact published Quiz array. A stale browser tab cannot submit an answer against a newer question revision; the server rejects its old token and requires a fresh page load.
- Regression coverage added to supabase/tests/lesson_engine_operational_smoke.sql.
- The trigger is installed and verified in existing Supabase project enfqoofluceqrlcjemfu; it is not executable directly by anon or authenticated.
- Do not remove the trigger or weaken the shared advisory-lock synchronization. Keep the client-side stale-feedback validation as defense in depth, not the primary consistency mechanism.

## Quiz save blocker — resolved in code (2026-12-16)

- Topic 146 attempt 1 was stored correctly; the reported "Jawaban Quiz belum dapat disimpan" came from a second submit for the attempt-2 slot (`42501` sequential check) mapped to 503 by the route, plus a stale page after failure.
- Fixed without migration: `quiz-submit-error.ts` mapper, attempts route, quiz runner reload/lock. See runbook section 5 "Quiz save blocker — evidence".
- Also fixed: `getStudentQuizData` now returns `quizFingerprint` (typecheck on preview HEAD was failing).
- Browser E2E still BLOCKED in sandbox (Playwright browser download not allowed). Needs CI/authenticated QA evidence before release.

## Student Workspace QA — 2026-12-16

- Browser audit on the authenticated Preview session found that Quest Map cards were numbered 1–16 while Workspace rendered the raw zero-based database `order_index` as TOPIK 0–15. Keep database ordering unchanged; render student-facing labels as `order_index + 1`.
- Workspace progress must distinguish three concepts: workflow-stage completion (6 stages), current slide position (the renderer's navigable steps), and topic/module evaluation completion shown by Dashboard/Quest Map. The stage percentage must derive from completed workflow stages, never from `stepIndex`.
- The 12 authored learning nodes are database content; the Workspace combines them with four workflow steps for its navigable UI. Do not change node data or treat 16 UI steps as the database node count.
- Topic completion/evaluation rules, Quiz gates, and Final Boss unlock logic are not part of this presentational fix. Preserve them and all student progress.
- Historical statements in `docs/LESSON_ENGINE_CONTRACT.md` about module 11/Begin to Scratch and project-dependent Tutor report submission are superseded by `docs/CURRICULUM_AUTHORITY.md` and the 2026-12-13/16 owner decisions.

## Supabase cleanup completed — historical snapshot (2026-12-16)

- Database: existing project `enfqoofluceqrlcjemfu`.
- At the cleanup checkpoint on 2026-12-16, only module 29 remained. This was superseded by the separately owner-authorized MIT App Inventor Beginner import on 2026-12-25 (module 36, inactive draft).
- Other module records and related topics, assignments/enrollments, progress, quizzes/challenges, assessment records, and certificates were removed after explicit owner approval.
- Existing meeting/schedule rows were preserved but detached from removed module/topic IDs.
- Backup snapshot: schema `backup_curriculum_cleanup_20261216`. Keep it; it is for recovery only and must not be treated as active data.
- Append-only history triggers were restored and verified after the cleanup.

## Repository and deployment boundaries

- Active repo: `soKrizpy/b2b-v6`.
- Work on `preview`; do not merge to `main` or deploy Production without new explicit approval.
- Preserve Vercel project `bits2bytes`, Production URL `https://bits2bytes.vercel.app`, and existing Supabase project.
- Avoid repeated builds/deployments. Group related changes and inspect CI/Preview evidence for the exact commit.

## Agent responsibility — current owner decision (2026-12-25)

- ChatGPT owns curriculum, UI/UX, and owner-approved INTERNAL Bits2Bytes curriculum integration: application-level read/query paths, content mapping, Admin module visibility/editor presentation, and wiring into the existing Lesson Engine.
- This is not an external MIT App Inventor integration; students use MIT App Inventor independently.
- ChatGPT may not mutate Supabase or create/change schema/tables/rows/SQL/migrations/RPC/triggers/RLS/Storage, Auth/security/authorization, MPIN, secrets, Vercel/infrastructure, CI/CD, or Production without explicit, task-scoped owner authorization. The only certificate-specific exception currently approved is the additive Storage bucket/policy migration documented above; it is not authorization for any other Supabase mutation. Do not guess module IDs or create mock data.
- The primary development agent retains database/Supabase operations, Auth/security, secrets/environment, Vercel/infrastructure, CI/CD, and security-sensitive cross-layer work. Merge/deploy still requires explicit owner approval.
- This supersedes the older aturan lama GAS/Claude yang membagi kurikulum dan UI/UX. Follow `AGENTS.md` and `docs/AI_AGENT_RESPONSIBILITIES.md` as the current authority.

## Important implementation caution

Some legacy source identifiers/files may still contain the old “Begin to Scratch” naming for compatibility. They do not represent a second database module. Before changing or removing any such code, inspect all imports, tests, RPCs, and migrations; make a coherent tested refactor rather than deleting files blindly. The database module 29 remains the sole runtime curriculum authority.

## 2026-12-17 — Student Quest Map topic cards

- The Student topic grid now uses individual reference-inspired cards with module/topic metadata, state badge, title, concise generic learning summary, and state-aware CTA.
- Responsive grid target: 3 columns desktop, 2 tablet, 1 mobile. Light/Dark use existing palette tokens; keyboard focus and reduced-motion are covered.
- Existing authorization/navigation rules remain unchanged: locked topics are non-interactive; available, in-progress, and completed topics keep their existing permitted routes; Final Boss gate remains server-derived.
- Current Quest Map data contract contains only topic ID/title/order/state. The card summary is intentionally generic; no new data query, backend/API, database field, or curriculum content was introduced.
- UI-only change on preview. No Supabase/data/Auth/MPIN/main/Production changes. CI/E2E status must be checked on the exact resulting commit before acceptance.


## 2026-12-17 — Cek Pemahaman two-option format

- Student Workspace Cek Pemahaman is one topic-specific formative multiple-choice question per Scratch Beginner topic, with exactly two options (A/B).
- Selecting an option shows immediate explanatory feedback. The student may change the selection before continuing.
- The check remains unscored and does not consume formal Quiz attempts. Formal Quiz remains five questions with four options and its existing tutor-report gate.
- Student progress stores one selected option key (A or B) in the existing `check_answers` array column. The progress API validates exactly one allowed key; existing legacy three-text-answer records remain readable and can be refreshed when the stage is revisited.
- Questions are source-controlled in `src/lib/lesson-engine/check-questions.ts` for the 16 database topic order positions. No Supabase data/schema/migration or student record was changed as part of this implementation.
- Added question-structure unit tests and updated the authenticated learning-flow E2E selector. Exact commit CI/E2E must be checked before acceptance.


## 2026-12-17 — Student child-first UI refresh (Preview)

- Started a presentation-only redesign of Student Home and Quest Map for Scratch Beginner's early-primary audience.
- Quest Map now uses short mission-oriented copy, topic-specific decorative SVG artwork, a clearer adventure progress panel, and a highlighted next mission.
- Removed the duplicated ModuleEnrollmentPanel from the Quest Map page; the multi-module selector remains available when a student has more than one enrollment. No module data or enrollment logic changed.
- Student Home now has an explicit action to continue/start the adventure, while the scheduled class join action remains unchanged.
- Topic IDs/order, server-derived state, tutor/admin release, completed-topic revisits, and Final Boss gate are preserved.
- No backend/API/Supabase/Auth/MPIN/secrets/CI/Vercel settings or Production/main changes.
- Verify the exact Preview commit with typecheck, unit tests, build, authenticated E2E, and desktop/mobile screenshots before acceptance.


## 2026-12-17 — Quest Map card de-cluttering

- Removed repeated "Scratch Beginner" module labels from each of the 16 cards; the module title remains in the adventure progress panel.
- Replaced the repeated module heading above the grid with "Jelajahi Semua Misi" and one short child-facing instruction.
- Kept each card's topic title, mission number, state badge, decorative artwork, and action label.
- Updated component regression coverage to guard against reintroducing repeated module labels.
- Presentation-only; no topic data, APIs, progress rules, access rules, database, Auth, or deployment configuration changed.


## 2026-12-17 — Quiz progress trigger dan Tutor report E2E

- Akar masalah E2E Tutor: daftar evaluasi dapat berisi kartu proyek tanpa sesi/tautan laporan. Selector test kini mensyaratkan kartu Joni memiliki tautan `/tutor/reports/` sebelum mengambil meeting/student ID.
- Akar masalah migration smoke: database bersama sudah memiliki trigger `lesson_engine_reset_stale_quiz_progress`, tetapi definisi trigger belum disertakan dalam migration source repository. Migration source kini mencatat trigger/function tersebut agar environment CI baru mereproduksi perilaku yang sama.
- Trigger membandingkan `old.lesson_content -> 'quiz'` dengan versi baru, mengunci setiap student/topic yang memiliki progress belum selesai, lalu mereset indeks, jawaban, dan feedback unfinished. Progress completed serta snapshot tidak tersentuh.
- Smoke test kini memverifikasi reset unfinished attempt 1 setelah edit pertama, kemudian memastikan edit berikutnya mereset attempt 2 yang aktif sambil mempertahankan attempt 1 dan snapshot.
- Migration telah diterapkan ke Supabase bersama `enfqoofluceqrlcjemfu` dengan persetujuan eksplisit owner. Database tersebut juga dipakai Production; perubahan terbatas pada DDL trigger/function, tanpa update massal data.
- Status CI dan deployment harus diperiksa pada commit Preview terbaru sebelum menyatakan siap. Jangan merge/deploy ke main/Production.


- Workflow `.github/workflows/ci.yml` kini secara eksplisit menerapkan migration reset trigger Quiz pada database disposable sebelum operational smoke test. Build Preview sebelumnya dibatalkan sebelum READY agar final Preview cukup satu kali deploy.


- Koreksi smoke fixture: attempt kedua dibuat sebelum edit Quiz untuk menguji reset, lalu row yang sama dipakai kembali untuk melanjutkan pengisian lima jawaban. Hapus insert attempt kedua lama yang menyebabkan duplicate primary key. Run sebelumnya membuktikan migration trigger berhasil diterapkan; kegagalan berasal dari fixture ganda.

## 2026-12-17 — Approved Violet primary and Lime micro-accent system

- Current visual authority: Light Mode primary Blue (`#1677E8`); Dark Mode primary Violet (`#A78BFA`). Lime (`#B7E432`) is no longer a primary color.
- Use Lime only in small accents: progress fills, filled stars, success markers/badges, and future XP/streak/reward indicators once those features are implemented. Do not create gamification UI in this palette task.
- Light-mode lime progress/icons use the darker accessible shade `#6B8E0B`; Dark-mode progress/icons use `#B7E432`. Soft success/accent surfaces remain subtle and text contrast must remain accessible.
- Student hero remains Blue in Light Mode and the approved Violet gradient in Dark Mode. Its progress fill uses light lime `#D9F99D` in both modes.
- Update both CSS token layers and tests together. This entry supersedes all earlier Dark-Lime-primary notes in this handoff.


## 2026-12-17 — Brand variants, collapsible sidebar, and clean Student progress panel

- Wordmark numeral `2` stays lime in both appearance modes: use a darker accessible lime on Light surfaces and bright lime (`#B7E432`) on Dark surfaces.
- Use the supplied `/logo/b2b-green-128.webp` logo mark in Light Mode and `/logo/b2b-white-128.webp` in Dark Mode. Keep both variants paired with the lowercase `bits2bytes` wordmark.
- Admin, Tutor, and Student desktop sidebars can collapse to an icon-only rail and expand again. Persist each workspace preference independently in local storage under `bits2bytes-sidebar-admin`, `bits2bytes-sidebar-tutor`, or `bits2bytes-sidebar-student`; keep accessible labels/tooltips and keyboard focus. Compact mobile navigation remains unchanged and does not expose the desktop collapse control.
- Student dashboard `Progres petualangan` panel has no visible outline in either mode. Keep its translucent surface, readable text, and progress indicator; do not add a border back through mode-specific overrides.
- UI-only change: do not alter navigation destinations, role permissions, lesson progression, data, Auth/MPIN, or Supabase.


## 2026-12-18 — Parent Hub presentation refresh
- `/student/parent-hub` remains a student-authenticated, read-only view; no new parent account, data model, or backend behavior was introduced.
- Presentation was reorganized into a module progress overview, four compact existing metrics, Tutor session reports, and a per-topic list.
- Tutor competency ratings and per-topic feedback, quiz history, project versions/reviews, and the reopen-material link are progressively disclosed with native `<details>` elements. Tutor notes remain visible in the report summary to preserve the authenticated E2E contract.
- Existing server queries, authorization, source tables, scoring, and report/project mapping were not changed.
- CSS uses semantic v6 theme tokens and responsive layouts for desktop/mobile. Parent Hub topic labels display `order_index + 1` without changing database ordering.
- Preview implementation commits: `8ca6fbe` (page) and `211644e` (styles). Verify CI and Vercel Preview for the final combined branch head before owner visual acceptance.


## 2026-12-18 — Student hero E2E palette contract correction

- CI run 50184956645 reached the authenticated Joni–Tutor–Admin flow, then failed in assertStudentHeroColors; the app rendered the approved light-lime progress fill #D9F99D, while the test still expected white. The same test also retained obsolete Dark Mode expectations (solid lime hero, dark text, and dark green progress fill).
- Source of truth: the approved Student hero contract in this handoff and docs/v6/DESIGN-SYSTEM.md: Light hero solid Blue; Dark hero violet gradient; white hero copy; translucent mode-specific progress panel/track; light-lime fill #D9F99D in both modes.
- Corrected only the E2E color assertions to match that contract, including explicit checks for the Dark Mode violet gradient. No application CSS, page component, data, backend, Supabase, Auth, MPIN, or environment configuration changed.
- Verify the authenticated E2E again on the exact new Preview commit before acceptance.


## 2026-12-18 — Tutor Workspace layout refresh

- /tutor now presents a task-oriented Tutor Workspace: a greeting/date header, three compact activity indicators, today's teaching agenda, and pending student evaluations.
- The agenda and follow-up sections use a responsive two-column desktop composition and stack on compact screens. Class actions remain attached to their existing meeting/student rows.
- This is a presentation-only reorganization. Existing server queries, data sources, ownership checks, report eligibility, topic release, schedule actions, routes, and role permissions are unchanged.
- Playwright's authenticated Tutor flow now explicitly asserts both agenda and follow-up section headings, then captures the existing 1280px and 390px screenshots and checks horizontal overflow.
- No Supabase/database, backend/API, Auth/MPIN, secrets, infrastructure, main, or Production changes.


## 2026-12-18 — Admin operations workspace refresh

- /admin overview is reorganized around the admin's operational flow: date/context header with a direct schedule action, four existing summary metrics, today's class agenda, and a compact quick-navigation rail for students, schedule, billing, and reports.
- Empty agenda state now offers a direct route to the schedule calendar. Existing meeting actions (join, open/release topic, edit, archive) remain attached to their current meeting records and use their existing handlers.
- No new metrics, queries, APIs, business rules, data contracts, permissions, or routes were introduced. Existing student count, weekly session, unpaid invoice, incomplete report, and meeting data are unchanged.
- E2E asserts the dashboard hierarchy and key navigation destinations; the existing authenticated desktop/mobile screenshot and horizontal-overflow checks remain in place.
- Preview only. No Supabase/database, backend/API, Auth/MPIN, secrets, main, or Production changes. Exact-commit CI and browser visual acceptance remain required.


## 2026-12-18 — Topic-specific Lesson Experience (Preview)
- The Student Lesson Workspace now presents the current topic's existing project title/description as its mission outcome. The values are read from the already-authoritative module 29 lesson content; no topic content was authored or mutated.
- Code blocks in stored lesson nodes now provide a copy action with clear success/fallback feedback, making the existing topic-specific examples easier to try in Scratch.
- The 16-topic data, topic IDs/order, 12 learning nodes/topic, six workflow stages, stage progress, submission flow, Tutor/Quiz gates, and student history are unchanged.
- Regression coverage added to src/app/student/lessons/fase3-student-experience.test.ts. Exact Preview CI and authenticated browser E2E still need to be checked before acceptance.
- No Supabase/database, API, Auth/MPIN, secret, infrastructure, main, or Production changes.


## 2026-12-18 — Topic-specific Bonus Challenges (Preview)
- Existing topic challenge entries are now displayed as distinct named bonus-mission cards with their own stored instructions and XP label.
- The UI encourages trying, observing the result, and asking the Tutor for help. Challenge remains optional and existing skip/progress behavior is preserved.
- No XP award backend or curriculum content was changed; XP shown is the value already present in the topic challenge record.
- Regression coverage added in `src/app/student/lessons/fase3-student-experience.test.ts`.


## 2026-12-18 — Student Topic Reflection (Preview, schema pending)

- Added a separate optional Reflection step after Cek Pemahaman with three child-friendly open-ended prompts and autosave UI. Reflection is not a persisted workflow stage and never gates the next lesson activity.
- Added a dedicated student API route and table contract; the API derives `student_id` from the verified Student session and checks topic release. Tutor detail reads are scoped to a Tutor-owned meeting, the meeting attendee, the meeting topic, and active module enrollment; the Tutor UI is read-only.
- Migration `20261218100000_lesson_engine_student_topic_reflections.sql` and disposable PostgreSQL smoke assertions are committed in source only. RLS is enabled; anon/authenticated have no table privileges or policies; service_role has SELECT/INSERT/UPDATE only.
- **BLOCKED for live persistence/acceptance:** the connected Supabase project is the shared Production project; no isolated Preview database branch is available. Do not apply the migration or change environment flags. Student editor stays disabled and reports storage unavailable until the schema is deployed to an approved isolated database.
- Required follow-up: provision/identify isolated staging, apply migration there, run SQL smoke + authenticated student A/B and authorized/unauthorized Tutor E2E, then verify autosave/reopen and responsive screenshots. No main, Production, Supabase project, Auth/MPIN, secret, or deployment changes were made.


## 2026-12-18 — Student lesson flow simplification
- Preview UI combines each lesson node with its related practice/code nodes in one guided slide. The earlier progressive disclosure for long explanations was removed on 2026-12-20; all lesson explanation paragraphs render inline, with no “Baca penjelasan tambahan” control.
- Reflection-like learningPath nodes are excluded, leaving one optional Reflection step after Cek Pemahaman.
- The persisted six-stage progress contract remains unchanged. The Student Lesson Workspace now presents Materi and Praktik as distinct UI stages and saves each stage independently through the existing progress endpoint. Topics without authored practice nodes retain the existing fallback behavior and do not show an empty Praktik navigation item.
- UI/test/docs only. No Supabase, schema, API, Auth/MPIN, student data, main, or Production changes.


## 2026-12-18 — Reference-led Student Lesson Workspace composition
- Adopted the user's `bits2bytes-lesson-engine` reference composition: Brief outcome/instructions, sequential authored Materi and Praktik steps, visible code with Copy, Tips/Variasi labels, and topic-specific Challenge code/instructions.
- Removed heuristic bucketing and code deduplication from the presentation layer so stored learning-node order is respected.
- Cek Pemahaman and one optional Refleksi remain separate; the formal five-question Quiz remains on its separate Quiz route.
- Preserved the six workflow stages, progress endpoints, challenge skip behavior, project submission, and Tutor/Quiz gates. No curriculum content/data/schema/API/Auth/MPIN/Supabase changes.
- Verify the exact Preview commit with typecheck, unit tests, build, and configured Playwright E2E. No deployment was requested or performed.


## 2026-12-18 — Parent Hub mobile readability

- On viewports up to 640px, each topic's quick summary now uses two readable columns for learning stage and best score; project status spans the full second row.
- Increased the small metadata label/value sizes slightly. Desktop layout and the underlying Parent Hub data/query contract are unchanged.
- Authenticated E2E asserts the mobile grid structure and retains desktop/mobile full-page screenshots plus horizontal-overflow checks.
- CSS and E2E only. No database, API, Auth/MPIN, secrets, infrastructure, main, or Production changes.


## 2026-12-18 — Student and Operational Experience visual audit
- Rechecked the exact Preview baseline `103dd1fb7c086aced060d3eb7c5eda53a41f729b` using its Playwright artifact (1280px and 390px captures for Student, Lesson, Quest Map, Tutor, Admin, and Parent Hub).
- Student Dashboard, 16-topic Quest Map, and reference-led Lesson Workspace are present in the authenticated flow. Reflection was visible with autosave feedback in the captured Student lesson; the Tutor report flow includes the separate read-only Reflection region.
- Supabase read-only inspection confirmed `public.lesson_engine_student_topic_reflections` exists with RLS enabled and migration `20261218081528` recorded. Preview-only `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED` is configured as true. No schema or data change was made during this audit.
- The 390px Tutor/Admin captures showed their topbars did not present the same compact brand + learning tagline + appearance-control composition as Student. The follow-up correction moves the ThemeSwitcher into each role's topbar tools and adds authenticated E2E assertions for both mobile and desktop.
- Keep all changes on `preview`. Do not change Auth/MPIN, secrets, student data, Supabase schema, deployment configuration, or Production.


## 2026-12-18 — Reduced motion across both appearance modes
- Final global CSS now honors `prefers-reduced-motion: reduce` in both Light and Dark modes, including pseudo-elements, transitions, animations, and smooth scrolling.
- Added a regression assertion in `src/styles/theme-palette.test.ts`.
- CSS and test only. No database, API, Auth/MPIN, secrets, environment, or production changes.


## 2026-12-18 — Color consistency audit continuation
- Added distinct v6 semantic warning and danger tokens for Light/Dark; encourage remains reserved for supportive learning feedback.
- Access Denied presentation now uses danger semantics and switches between the approved green Light logo and white Dark logo. Logout/auth behavior is unchanged.
- Legacy workspace palette blocks remain in place because multiple workspace components still consume their variables. Do not remove them until the consumers are migrated and regression-tested.
- Next audit: trace remaining legacy token consumers across Admin, Tutor, Student, Parent Hub, Lesson Engine, and shared status components; capture both modes at desktop/mobile sizes.


## 2026-12-18 — Dark Mode green/teal cleanup
- Root cause: active legacy workspace layer still assigned Dark Mode a near-green canvas, lime primary, teal secondary, and green success colors. Later dark palette refinements changed some surfaces but did not fully replace those legacy variables.
- Preview UI-only fix: append an authoritative Dark Mode variable layer using violet canvas/surfaces/primary/secondary/success; gold remains warning/challenge-only and red remains danger-only.
- Dark Lesson Engine Practice labels/icons now use violet, and practice icon surfaces use a violet tint. Dark progress accent token is violet while the separate brand lime token remains unchanged for the wordmark numeral.
- No route, role, navigation, business logic, API, database, Supabase, Auth/MPIN, secrets, or deployment changes.
- Regression test updated to assert the active Dark Mode legacy layer is violet-led and not the retired green/teal palette.


## 2026-12-18 — Owner-approved lime progress, gold stars, and red logout

- Every progress bar uses lime fill `#B7E432` in both Light and Dark Mode, including Student hero, shared ProgressBar, Quest Map, module enrollment, Lesson Workspace, Tutor preview, and Parent Hub. A darker lime outline `#6B8E0B` keeps the fill visually distinct on both surfaces.
- Filled stars use yellow `#FACC15` with golden outline (`#A16207` Light / `#D4A017` Dark); empty stars retain the gold outline. Tutor rating controls and Parent Hub star glyphs follow the same visual treatment.
- All Exit/Logout/Keluar controls use danger red for icon and text in both modes.
- Manually collapsed desktop sidebars show navigation icons only; text labels and the logout label are hidden while accessible names/tooltips remain. Logout becomes an icon-only control. Expanded and tablet/mobile navigation behavior remains unchanged.
- UI-only. No navigation destinations, role permissions, logout/session logic, data, API, Supabase, Auth/MPIN, secrets, CI configuration, or deployment settings changed.


## 2026-12-18 — Dark Mode login button follows Student hero
- Student and Tutor/Admin primary login actions now use the Dark Mode Student hero gradient (`#7C3AED`, `#6D28D9`, `#5B21B6`) with white text.
- Hover and active states remain violet. Light Mode, secondary actions, form submission, authentication, and session behavior are unchanged.
- CSS and source-level palette regression only; no backend/API, Auth/MPIN, Supabase, secrets, CI configuration, or deployment settings changed.


## 2026-12-18 — Centered login brand header
- Student and Tutor/Admin login share one centered identity block above the login card: theme-aware logo mark, lowercase `bits2bytes` wordmark with lime numeral `2`, and the tagline “Belajar · Praktik · Berkarya”.
- Keep the appearance switcher at the upper-right. Desktop retains the existing decorative learning illustration beside the centered login column; mobile presents the brand and card in one readable vertical flow.
- Light Mode uses the green logo asset; Dark Mode uses the white logo asset. The login card remains the primary focus with a 24–28px brand-to-card gap.
- Presentation and regression tests only. Student and Tutor/Admin login forms, role tabs, validation, MPIN/password handling, and authentication behavior are unchanged.


## 2026-12-18 — Brand and placeholder refinement
- Light Mode wordmark: `bits` and `bytes` use navy `#142B4F`; numeral `2` remains lime `#84CC16`.
- Dark Mode logo mark switches to the alternate green asset `/logo/b2b-green-128.webp`; wordmark lettering remains light and the numeral remains lime.
- Placeholder text is softened consistently: `#667085` in Light Mode and `#9B8FB3` in Dark Mode. Entered input values and focus behavior are unchanged.
- UI/CSS, regression tests, and documentation only. No form submission, navigation, Auth/MPIN, API, database, Supabase, secrets, or deployment configuration changes.


## 2026-12-18 — Interactive login mascot
- Owner added the four WebP poses to the repository root `mascot/`; the exact same Git blobs are referenced under `public/mascot/` for Next.js static serving. Original uploaded files are preserved.
- LoginTabs swaps the decorative image between idle, typing, cover-eyes, and peek based on existing form focus/change events and pointer hold on the visibility control.
- Tutor/Admin password reveal now matches Student: visible only while the eye control is held, and hidden on release/cancel/leave/blur. No auth/session/role/MPIN processing changes.
- Dark login wordmark now pairs with `/logo/b2b-white-128.webp`.
- E2E coverage is added to the public login accessibility test; check exact Preview CI before declaring PASS.


## 2026-12-18 — Login mascot idle behavior

- Mascot remains in `idle.webp` on initial page load, field focus, and browser autofill.
- `typing.webp` and `cover-eyes.webp` are triggered by deliberate keyboard input in the identity and password/MPIN fields, respectively. Leaving the active field returns the mascot to `idle.webp`; moving focus to the eye-hold control preserves Cover Eyes until Peek is released.
- This is presentation-only. Login values, form submission, password visibility, authentication, and session behavior are unchanged.
- No new dependencies, images, network requests, timers, or background work are introduced.


## 2026-12-18 — Admin dashboard quick navigation removed
- Dashboard `/admin` no longer renders the "NAVIGASI CEPAT / Aksi cepat" aside. Main content remains the operational summary and today's classes.
- Existing destinations remain reachable from Admin primary navigation and summary-card links. No route, permission, or business behavior changed.
- Unit and authenticated E2E assertions now verify the quick-navigation section is absent; inspect CI for the exact Preview commit before declaring test PASS.


## Login mascot polish — 2026-12-19

- Preview source now pre-decodes the four existing WebP mascot poses on desktop, then crossfades a decoded incoming layer over the currently displayed pose in a fixed 837:566 frame.
- Reduced-motion users receive a direct decoded pose swap. Mobile mascot visibility is unchanged.
- Pose triggers and all login/credential/MPIN/Auth/session/role behavior remain unchanged.
- Relevant files: `src/app/login-tabs.tsx`, `src/app/globals.css`, `src/app/login-tabs.test.ts` and `docs/qa/LOGIN_MASCOT_VERIFICATION.md`.
- Exact-commit CI and browser visual verification must be checked before considering this polish complete. No deployment or merge is authorized by this handoff.

## 2026-12-19 — Admin sidebar navigation polish
- Kept the five existing Admin destinations and their route/access behavior unchanged: Beranda, Pengguna, Jadwal, Materi & Proyek, and Operasional.
- Refined the Admin sidebar's icon/label hierarchy, spacing, active/hover/focus states, and compact mobile presentation using existing palette tokens.
- Kept desktop collapse behavior and responsive logout placement intact. No routes, permissions, business logic, data, APIs, Auth/MPIN, dependencies, or deployment settings changed.
- Visual acceptance and exact-commit CI/E2E verification remain pending.


## 2026-12-19 — Authenticated E2E stability and trace privacy

- Audit of CI run 50490778566 found the long Joni–Tutor–Admin authenticated scenario reached the final Admin monthly report page; the first attempt exceeded the suite-wide 60-second timeout, while retry completed in 51.5 seconds. No failing application assertion or broken selector was identified.
- The scenario now has a local 120-second timeout; all assertions, role transitions, responsive screenshots, and data-safety checks remain intact.
- The scenario is isolated in the `chromium-authenticated` Playwright project with tracing disabled because trace action parameters may capture values supplied to `locator.fill()`. Public/credential-free tests remain in `chromium` with retry tracing. Screenshot attachments and standard failure context remain enabled.
- An older artifact from run 50490778566 may still contain the pre-fix trace. Remove that artifact from GitHub Actions; rotate the dedicated E2E test credentials if they are reused outside this isolated test environment. No credentials were changed by this commit.
- Preview only. No application runtime, backend, API, Supabase, database, Auth/MPIN implementation, secrets, main, or Production changes.


## 2026-12-19 — Admin mobile bottom navigation correction
- Replaced the ineffective flex/grid combination with a true six-column fixed bottom bar at widths <=760px. Five existing Admin routes remain unchanged; the sixth item is Keluar.
- Removed the duplicate mobile logout instance. One SessionLogoutButton is used in the desktop footer and positioned as the sixth mobile grid item through CSS.
- Mobile content reserves bottom padding including env(safe-area-inset-bottom); all six touch targets are at least 48px high and wide.
- Admin Dark Mode logo now uses /logo/b2b-white-128.webp; Light Mode remains /logo/b2b-green-128.webp. Tutor and Student shells are untouched.
- Added unit/source regression assertions and authenticated Playwright assertions for six-column layout, target dimensions, single logout, active route, and Light/Dark toggle.
- Preview only. No route/access, logout/session, business logic, backend/API, database/Supabase, Auth/MPIN, secrets, dependencies, main, or Production changes. Exact-commit CI and browser visual review remain pending.


## 2026-12-19 — Admin header and Light Mode navigation cleanup
- Removed the repeated “RUANG ADMIN” subtitle from the Admin brand lockup; the page title “Ruang Admin” remains the single workspace/page descriptor beside the divider.
- In Light Mode, inactive Admin navigation destinations have no visible outline at all supported viewport widths, matching the clean Dark Mode treatment. The active destination border and keyboard focus-visible indicator remain intact.
- Added source regression coverage and authenticated Playwright assertions for mobile (390px) and desktop (1280px).
- Presentation-only on Admin. Routes, role access, Tutor/Student navigation, logout/session behavior, APIs, database, Supabase, Auth/MPIN, secrets, and deployment settings are unchanged.

## 2026-12-19 — Admin mobile logout grid-item correction
- Root cause of the missing sixth item: the five route links were direct children of the six-column Admin nav grid, while Keluar remained nested inside three layout wrappers. Styling the nested button could not make it participate as a grid item.
- At mobile widths only, the three Admin logout presentation wrappers use `display: contents`, allowing the existing single SessionLogoutButton to participate as grid item six. Desktop/tablet layout and Tutor/Student navigation are unchanged.
- Logout still uses the existing `/api/session/logout` flow and existing login destination; no session/auth logic was modified.
- Preview-only UI correction. Confirm visually at 390px after the exact Preview deployment is READY; do not mark mobile acceptance complete before screenshot confirmation.


## 2026-12-20 — Admin Schedule palette polish

- On preview, the Admin monthly calendar and daily agenda receive component-scoped Light/Dark semantic accents for today/selection, scheduled, overdue, completed/neutral, and cancelled states.
- The UI uses labeled status chips and slim semantic event-card edges; calendar date counts use a soft Teal marker.
- Change is presentation-only. No schedule business logic, API, database, Auth/MPIN, global palette, Production, or deployment configuration is changed.
- Verification must be recorded against the exact resulting Preview commit; do not infer authenticated visual acceptance from source inspection alone.


## 2026-12-20 — Admin scheduled-student card hierarchy
- Admin Schedule daily agenda cards now use a consistent order: class title and status at the top, time/duration in a highlighted row, separate Student and Tutor identity blocks, then visible Edit and Archive actions.
- Light Mode uses the existing calendar blue/teal/coral semantic accents; Dark Mode uses the same schedule tokens resolved to violet/teal/rose. Cards remain compact in the agenda right rail and stack cleanly on narrow screens.
- Existing edit/archive handlers, status rules, attendance lock, API requests, and schedule data remain unchanged. UI-only Preview change.


## 2026-12-20 — Schedule card visual correction
- Follow-up visual correction after owner feedback: the first hierarchy pass was too subdued. Strengthen visible calendar-derived color on the time row, student/tutor identity blocks, card accent edge, and Edit/Delete actions.
- Compact the card typography, spacing, identity blocks, and action controls to fit the Agenda Harian right rail without sacrificing readable touch targets.
- Light Mode: blue student/time/edit accents, teal tutor identity, rose delete. Dark Mode: violet student/time/edit accents, teal tutor identity, rose delete. Existing schedule tokens provide the mode-specific colors.


## Admin Schedule calendar Today shortcut — 2026-12-20

- Added a `Today` control between previous-month and next-month navigation on the Admin schedule calendar.
- The action navigates to the current date in the Asia/Jakarta timezone, selects that date for Agenda Harian, and closes/clears any open schedule form or pending removal state.
- Preview-only UI interaction. Existing month navigation, schedule CRUD, and data/API behavior remain unchanged.


## Admin Schedule calendar button visual reference — 2026-12-20

- Owner-approved reference: compact 48px-high rounded controls; pale blue-tinted previous/Today/next buttons with blue labels/icons; solid blue primary `+ Tambah jadwal` button.
- Implemented in `src/app/globals.css` for the Admin monthly calendar controls, including consistent spacing, border, subtle shadow, hover, active, and focus-visible states.
- Colors follow the active theme tokens: blue in Light Mode and violet in Dark Mode. Existing button order, navigation behavior, and schedule actions are unchanged.
- Preview-only CSS change; no backend, API, database, Auth/MPIN, or Production changes.


## Admin Schedule post-hydration button style correction — 2026-12-20

- Root cause: global theme selectors gated by `html[data-mode]` have greater specificity than the initial schedule button styling. They apply after client hydration and overwrite the approved controls, explaining the brief flash.
- Added a narrowly scoped, higher-specificity override under the Admin schedule calendar for the four month/action controls. It uses active palette tokens and explicit declarations to preserve the reference styling after hydration in both Light and Dark modes.
- No interaction, schedule data, route, or other page styles changed.


## Admin Schedule compact calendar header — 2026-12-20

- At viewport widths up to 900px, place the month/year heading above the month navigation and Today / Add Schedule controls.
- Keep the existing desktop horizontal header at wider widths and preserve control order and behavior.
- CSS-only, Preview branch.


## Admin Schedule container-aware calendar header — 2026-12-20

- The previous 900px viewport breakpoint did not cover laptop layouts where the Admin sidebar and Agenda Harian right rail reduce the calendar's own width while the browser viewport remains wider than 900px.
- Added an inline-size container to the calendar card and stack the month/year heading above its controls when the calendar card is 560px wide or narrower.
- Allow the controls to wrap within the card; at 390px or narrower, the + Tambah jadwal action occupies its own full-width row so it cannot overflow the card.
- Existing viewport breakpoint remains as a fallback for narrow screens. Button order, theme styling, and calendar interactions are unchanged.
- CSS-only Preview change; no backend, API, schedule data, Auth/MPIN, or Production changes.


## Scratch Beginner content audit and revision specification — 2026-12-20

- Completed a read-only content/code audit of all 16 published topics in Supabase module 29. Findings and topic-by-topic acceptance criteria are documented in `docs/CURRICULUM_CONTENT_REVISION_SPEC.md`.
- Highest-priority accuracy gaps: Topic 5 title includes sound but its current project/code does not teach sound; Topic 7's one-second wait does not guarantee one point per touch; Topic 4's Stage example does not demonstrate the second backdrop; Topic 6's repeated negative-branch speech may flicker; Topic 13's timer/game-over behavior needs an owner decision.
- P0 runtime revisions for Scratch Beginner topics 4–7 have now been applied to `public.topics.lesson_content` in Supabase module 29. Before-state backup: `backup_m29_20261218.topic_p0_20261220_before` (4 rows, topic IDs 149–152). Each affected topic still has 12 learning nodes and 5 Quiz questions; node IDs/order and Quiz answer indices were verified unchanged. No Final Boss, student progress, Quiz attempts, gates, evaluation rules, Auth/MPIN, backend, or Production changes.
- Preserve the existing 16 titles/order and all runtime IDs/mappings. Topic 13 behavior must not be changed until the owner resolves the open design questions in the specification.


## Scratch Beginner P0 runtime revisions — 2026-12-20

- Applied content-only corrections to module 29 topics 4–7 as detailed in `docs/CURRICULUM_CONTENT_REVISION_SPEC.md`.
- Topic 4 Stage sample now changes backdrop from rumah to hutan after the first scene. Topic 5 now teaches a short sound within the four-repeat animation. Topic 6 uses persistent say blocks instead of restarting one-second speech timers. Topic 7 resets Score once on the Player sprite, awards one point per distinct contact in the Star script, and moves the Star only after Player separates.
- Topic 13 was deliberately not changed; timer behavior on Nyawa-triggered Game Over remains pending owner decision. Negative Nyawa remains acceptable as a debugging exercise per owner direction.
- Pre-update copy is retained in `backup_m29_20261218.topic_p0_20261220_before`. No application source, schema, migrations, student progress, assessment attempts, Final Boss, Auth/MPIN, or Production changes.


## Scratch Beginner P1 runtime revisions — 2026-12-20

- Applied content-only corrections to module 29 topics 3, 8, 10, and 14 as detailed in `docs/CURRICULUM_CONTENT_REVISION_SPEC.md`.
- Topic 3 clarifies separate event scripts; Topic 8 explicitly explains the `> 5` boundary using 4/5/6; Topic 10 hides the source sprite and shows each clone before its behavior; Topic 14 resets Level to 1 and clarifies the minimum score threshold and one-time Level2 transition.
- Before-state copy: `backup_m29_20261218.topic_p1_20261220_before` (topic IDs 148, 153, 155, 192). Verification confirms 12 nodes and 5 Quiz questions per topic, unchanged node IDs/order and unchanged Quiz answer indices.
- No Final Boss, student progress, Quiz attempts, gate/evaluation rules, schema/migrations, application source, Auth/MPIN, backend, or Production changes. Topic 13 remains untouched pending the timer/Game Over decision.


## Scratch Beginner P2 runtime revisions — 2026-12-20

- Applied content-only revisions to module 29 topics 1, 2, 9, 11, 12, 15, and 16; details are in `docs/CURRICULUM_CONTENT_REVISION_SPEC.md`.
- Changes clarify beginner project instructions, coordinate examples, event/message roles, safe bug reproduction on a copy, one measurable game-design goal, a consistent playtesting repair requirement, and final-project criteria for games or interactive stories.
- Before-state backup: `backup_m29_20261218.topic_p2_20261220_before` (topic IDs 146, 147, 154, 156, 190, 193, 157). Verification confirms 12 nodes and 5 Quiz questions per topic, unchanged node IDs/order and Quiz answer indices.
- No Final Boss, student progress, Quiz attempts, gate/evaluation rules, schema/migrations, application source, Auth/MPIN, backend, or Production changes. Topic 13 remains untouched pending the timer/Game Over decision.


## 2026-12-20 — Scratch Beginner P3 content corrections (module 29)
- Implementasi memakai blok Scratch `Nyawa < 1` untuk kondisi nol atau negatif karena Scratch tidak menyediakan operator `<=`; secara matematis ini setara dengan `Nyawa <= 0` untuk nilai bilangan bulat.
- Owner decision: stop the countdown when Nyawa reaches 0 or below. Game Over triggers when Waktu = 0 OR Nyawa <= 0.
- Negative Nyawa values remain allowed for debugging practice; do not clamp them to zero.
- Timer checks Waktu > 0 AND Nyawa > 0, waits one second, then checks both conditions again before decrementing Waktu. Game Over is guarded by Berakhir so its message appears once.
- Backup: `backup_m29_20261218.topic_p3_20261220_before` (topic ID 191).
- Runtime verification: topic remains published with 12 learning nodes and 5 Quiz questions; node IDs/order and Quiz answer indices preserved. No Final Boss, student progress, Quiz attempts, gates, evaluation, schema/migration, Auth/MPIN, or Production changes.
- Scratch Editor validation and child-testing are still outstanding; do not claim the example code is editor-tested.


## 2026-12-20 — Static technical audit of Scratch Beginner projects
- Static review covered all 16 published module 29 topics, their project instructions, learning-node examples, and project deliverables.
- Two initialization-order risks were corrected in runtime content:
  - Topic 13 (ID 191): a single green-flag initialization script sets Waktu=30, Nyawa=3, Berakhir=0, then broadcasts Mulai. Timer, Game Over monitor, and Nyawa collision scripts start only on receiving Mulai. The timer rechecks Waktu > 0 AND Nyawa > 0 after its one-second wait before decrementing; Game Over is Waktu = 0 OR Nyawa < 1. This keeps Nyawa values below zero valid for debugging.
  - Topic 14 (ID 192): one green-flag initialization script sets Skor=0 and Level=1, then broadcasts MulaiLevel. Level checking and Bintang behavior start only after that broadcast, avoiding stale values from a previous run.
- Backup before these validation corrections: `backup_m29_20261218.topic_validation_20261220_before` (3 rows: topic IDs 153, 191, 192). Earlier P3 backup for Topic 13 is also retained.
- Database verification after corrections: 16/16 topics published; 12 nodes and 5 Quiz questions per topic; 192 nodes and 80 Quiz questions total. Node IDs/order and Quiz answer_index were preserved for Topics 13 and 14.
- Static syntax scan found no `<=` or `>=` comparison operators in code examples; Topic 13 uses Scratch's `Nyawa < 1` to represent zero or negative integer values.
- Topics 12 and 15 intentionally use design/test artifacts rather than executable Scratch projects; Topic 16 provides a project architecture example. These are appropriate deliverables for their learning goals.
- This is a content/static review only. No claim of execution in Scratch Editor or child-testing; those remain outstanding. No app source, schema/migration, student progress, Quiz attempts, Final Boss, gates, evaluation rules, Auth/MPIN, or Production changes.


**Editor test matrix:** [docs/SCRATCH_BEGINNER_EDITOR_TEST_MATRIX.md](./SCRATCH_BEGINNER_EDITOR_TEST_MATRIX.md) — 16-topic checklist for Scratch Editor execution and separate child-testing; all runtime execution checks remain pending.


## 2026-12-20 — Student Lesson color enrichment
- Preserved the existing student Lesson Workspace layout, authored slide order, one-slide-at-a-time navigation, workflow stages, and all learning/progress behavior.
- Enriched the visual language only: stronger but restrained blue-led Light Mode and violet-led Dark Mode slide surfaces, plus distinct semantic accents for concept, practice, code, check, reflection, challenge, and submission content. Teal and warm yellow are supporting accents; text contrast and existing responsive geometry remain priorities.
- CSS-only presentation change in `src/app/globals.css`; no JSX/markup, navigation, curriculum data, database, API, Auth/MPIN, student progress, or backend changes.


## 2026-12-20 — Student Lesson code surface refinement
- Reduced the green/teal emphasis on practice cards in favor of a calmer blue accent.
- Scratch code examples now use a consistent dark-gray reading surface in both Light and Dark modes, with light neutral text and a distinct charcoal header.
- Presentation-only CSS; lesson content, slide flow, navigation, curriculum, progress, data, APIs, Auth/MPIN, and backend behavior are unchanged.


## 2026-12-20 — Student Lesson Cek Pemahaman answer states
- The selected answer option and its immediate feedback panel use a clear semantic state: soft green background with green outline for a correct answer, soft red background with red outline for an incorrect answer.
- Unselected options remain neutral. Light Mode uses deeper green/red outlines; Dark Mode uses brighter accessible variants.
- Presentation-only. Question content, correct-answer logic, progress persistence, scoring, quiz attempts, navigation, APIs, Auth/MPIN, database, and Production are unchanged.

## 2026-12-20 — Student Lesson save confirmation
- Removed the transient “Tersimpan” success popup after ordinary slide transitions. Progress continues to save normally in the background.
- Error feedback remains visible when saving fails; other task-specific confirmations are unchanged.
- UI feedback only. No change to persistence, progress rules, curriculum, APIs, Auth/MPIN, database, or Production.

## Shared Student Lesson visual standard — 2026-12-20
- Treat the enriched Student Lesson appearance as the shared Lesson Engine design standard for every topic and every current/future curriculum module. It is not scoped to Scratch Beginner or a single topic.
- All student topics are rendered through the dynamic shared route `src/app/student/lessons/[topicId]/workspace.tsx`; its semantic slide/node classes and global theme CSS apply across topic IDs. Keep copy success feedback concise as `Tersalin`, retain informative copy-error feedback, and preserve green correct/red incorrect Cek Pemahaman states.
- Future modules must reuse the same Workspace, semantic node/stage classes, and central CSS tokens/rules. Keep curriculum-specific titles, learning content, node sequences, quizzes, and goals data-driven; do not fork a separate lesson skin or alter lesson flow to achieve visual consistency.
- Visual acceptance for changes to this shared system should sample multiple topics/modules in Light and Dark Mode, including responsive layouts. Preserve the approved slide layout and navigation.


## 2026-12-20 — Scratch Intermediate preparation reopened (draft only)

- Owner explicitly approved preparing Scratch Intermediate as a 16-topic future curriculum for larger students (working target: kelas 4–6 SD).
- Draft blueprint: `docs/SCRATCH_INTERMEDIATE_16_TOPIC_BLUEPRINT.md`.
- The blueprint defines 16 topics, 12 learning nodes/topic, one main project and one optional bonus challenge/topic, one formative A/B check/topic, five formal four-option Quiz questions/topic, and a 20-question Final Boss.
- Shared Student Lesson Workspace and its approved visual/interaction standard are reused; topic content remains module-specific.
- **Scratch Beginner module 29 remains the only active runtime curriculum.** The Intermediate draft has no module ID and is not visible/assignable to students.
- This preparation made documentation-only changes. No database/Supabase, API/backend, Auth/MPIN, student data/progress, runtime Quiz/Final Boss, schedules, assignments/enrollments, secrets, infrastructure, deployment, main, or Production changes.
- Next: author detailed per-topic learning nodes, Scratch block examples/full scripts, formal Quiz and formative checks; then validate Scratch 3.0 execution and test with the target age group. Any runtime integration/activation is a separate owner-approved task for the primary development agent.


## 2026-12-20 — Student Lesson explanation disclosure removed
- The shared Student Lesson Workspace no longer collapses long lesson text behind “Baca penjelasan tambahan”.
- Main lesson content and its full explanation are rendered paragraph-by-paragraph in the same slide sequence. The “💡 INGAT!” treatment remains a visual callout, but its full text is immediately visible.
- Slide sequence, navigation, stage/progress persistence, curriculum records, quiz, challenge, submission, API, Supabase, Auth/MPIN, and student data are unchanged.
- Applies to Scratch Beginner module 29 and future modules using the shared Workspace.
- Image note: current runtime learning-node shape does not define a topic illustration field. Do not fabricate image URLs or add unrelated images. Topic-specific illustrations require approved assets and a content-to-image mapping.


## 2026-12-20 — Code examples inside bonus challenges
- Challenge content supports an optional `code` string. When present, the shared Student Lesson Workspace renders it in the established Scratch code panel with a copy action.
- Scratch Beginner Topic 8 (topic row ID 153; module 29) “Bintang di Tempat Acak” has been updated in `topics.lesson_content.challenge[0]` with a full Scratch starter script.
- The example checks `Skor > 5`, gives different responses, then moves Bintang to safe random coordinates. The instructions explicitly ask students to test 4, 5, and 6.
- Scope: UI rendering support + the single requested Topic 8 bonus content. No auth, MPIN, schema, migration, lesson progress, quiz, or submission logic changed.


## 2026-12-20 — Topic 8 complete learning-node code pass
- Read the full `topics.lesson_content.learningPath` for database topic ID 153 (Module 29) and audited the sequence from node 1 through node 12.
- Added optional `code` examples to nodes 2–4 and 6–10. Node 5 already contained a complete script. Nodes 1 (overview), 11 (written reflection), and 12 (summary) intentionally remain without code because they do not ask students to assemble or test blocks.
- “Uji Acak” now shows the score comparison and expected outputs: 4 and 5 lead to “Terus kumpulkan!”, 6 leads to “Hebat!”.
- UI code panel supports all node types, not only `type: code`; regression test covers lesson and practice nodes.


## 2026-12-20 — Audit code-example coverage Scratch Beginner (all 16 topics)
- Audited all 16 active Module 29 topics and all 192 `learningPath` nodes.
- Added copyable `code` examples to block-building / block-testing / debugging steps that previously relied on prose only. Existing examples were retained. Added Scratch starter examples to 14/16 bonus challenges.
- Topics intentionally not given Scratch code in their challenges: Topic 12, “Game Design: Menulis Aturan Sebelum Coding” (paper-based design artifact), and Topic 15, “Playtesting dan Showcase” (test scenarios, observation, findings, retest). Their activities are not block-construction tasks.
- Introductory, reflection, written planning, and summary nodes remain text-led where code would add no instructional value.
- Final DB coverage after the concept-node pass: 16 topics × 12 nodes = 192; 123 nodes have an instructional code/example panel. Per-topic node counts in curriculum order: 8,9,9,9,9,9,9,9,9,9,9,1,9,9,1,5. Bonus challenge code exists on 14 topics; the only two without challenge code are Topic 12 (paper-based Game Design) and Topic 15 (Playtesting/Showcase). The remaining 23 practice nodes without code are written recall/reflection, planning, or playtesting tasks rather than block-building tasks.
- Regression test covers rendering code on both `lesson` and `practice` nodes; shared renderer already supports optional node `code` across node types and challenge `code`.
- This is a content pass, not proof that every Scratch project has been executed in the Scratch editor or child-tested.

## 2026-12-20 — Workspace navigation visual alignment
- Admin, Tutor, and Student now share the Admin navigation visual language on desktop and mobile: matching item geometry, icon tiles, label hierarchy, active/hover/focus states, and bottom-bar treatment.
- Role-specific labels, destinations, route matching, permissions, and logout actions are unchanged.
- CSS-only in `src/app/globals.css`; verify the three authenticated workspaces at 1280px and 390px in both Light and Dark Mode before visual acceptance.


## 2026-12-21 — Sidebar desktop/tablet diseragamkan
- Admin, Tutor, dan Student memakai satu aturan desktop/tablet bersama: ikon 22px di kiri, label 13px di kanan, tinggi item 58px, jarak ikon-label 12px, dan tanpa deskripsi.
- Ikon normal tidak memakai kotak permukaan; status aktif memakai permukaan soft sesuai primary mode. Hover memakai campuran warna primary yang lembut agar tetap terlihat pada sidebar putih maupun ungu gelap.
- Label aktif menggunakan token `--palette-primary-text` untuk menjaga kontras. Focus keyboard tetap memakai outline primary; logout tetap danger red.
- Aturan tablet yang sebelumnya menghidupkan kembali deskripsi dihapus. Aturan navbar bawah pada lebar <=760px dan perilaku collapse desktop tidak diubah.
- CSS-only pada `src/app/globals.css`; tidak mengubah route, role, permission, logout action, data, backend, Auth/MPIN, atau Supabase.

Status verifikasi: perubahan CSS dan dokumentasi telah dicatat pada Preview. Hasil CI dan tampilan aktual setelah deployment harus diperiksa pada commit baru; jangan menganggapnya lulus sebelum hasilnya tersedia.


## 2026-12-21 — Bottom bar smartphone icon-only dan solid untuk semua role
- Bottom navigation Admin, Tutor, dan Student pada viewport <=760px hanya menampilkan ikon; seluruh label visual disembunyikan. Accessible name dan tooltip pada link tetap tersedia.
- Bar memenuhi lebar layar dan menempel pada sisi bawah, memakai surface sidebar yang opaque/solid tanpa transparansi, backdrop blur, atau glassmorphism.
- Jumlah/urutan item, route, active state, dan aksi logout per role tetap dipertahankan.
- E2E responsive shared helper memeriksa label tersembunyi, background opaque, backdrop-filter none, dan geometri full-width pada 390px serta 360px untuk setiap dashboard.
- CSS, E2E, dan dokumentasi saja; tidak mengubah role/permission, route, logout behavior, data, backend, Auth/MPIN, atau Supabase.


## 2026-12-21 — Koreksi E2E dan konflik label bottom navigation
- Root cause CI #1152: E2E memeriksa `.admin-sidebar` sebagai elemen fixed, padahal shell `<aside>` memang tetap static; elemen yang dipasang fixed adalah `.admin-sidebar-nav`. Assertion kini memeriksa nav grid yang benar, bukan mengubah struktur shell.
- Stylesheet `workspace-navigation.css` dimuat setelah `globals.css` dan sebelumnya memaksa label Tutor/Siswa tampil kembali dengan `display: block !important`. Aturan mobile tersebut dihapus; label link kini tersembunyi pada smartphone, sementara accessible name link tetap ada.
- Surface mobile Tutor/Siswa ditegaskan solid/opaque tanpa background image atau blur. E2E memeriksa fixed bottom, jumlah kolom, label tersembunyi, alpha background, dan ketiadaan backdrop blur pada ketiga role.
- Perubahan UI/CSS dan E2E saja. Tidak mengubah desktop/tablet sidebar, route, role/permission, logout action, data, backend, Auth/MPIN, Supabase, atau Production.


## 2026-12-22 — Scratch Beginner Brief and node-classification audit
- Read-only Supabase verification: module 29 is `is_active = true`; all 16 topics are published, ordered by `order_index` 0–15, each with 12 learning nodes.
- Every topic's first learning node is the overview `Ini yang Akan Kamu Buat!`. The shared Workspace now folds its body into Brief and avoids rendering a duplicate overview slide/heading; no database node is deleted.
- `Coba Dulu!` is a hands-on experiment despite its stored `type: lesson` and is routed to Praktik. Code demonstrations remain in Materi. Topic-specific Refleksi nodes are rendered within the optional Reflection stage instead of being filtered out and lost.
- Stable engine IDs are intentionally not display-order IDs: Topic 16 remains `scratch-foundation-12`; Topics 12–15 use `scratch-foundation-13` through `-16`. Keep the 1–16 UI order based on `order_index + 1` and do not renumber the stable mapping.
- Module status was already correct; no Supabase row/data write was performed. Existing content audit records code examples on 123/192 nodes and challenge code on 14/16 topics; Topics 12 and 15 intentionally use non-code design/playtesting challenges. Scratch Editor execution and child-testing remain outstanding.
- Detailed read-only counts: 13/16 `Coba Dulu!` nodes are stored as `type: lesson` but are hands-on practice; 192 total nodes; 123 nodes have non-empty code examples; 16/16 project briefs and challenge instructions are present; 14/16 challenges have code. Topics 12 and 15 are intentional non-code challenge formats. There are 18 nodes with `type: code`; code panels are also supported on lesson/practice nodes.


## 2026-12-22 — Student Lesson semantic color system
- The earlier subtle color treatment was not visually strong enough. The latest CSS replaces it with distinct tinted card surfaces, high-visibility top edges, and matching icon/kicker colors.
- Palette: blue Brief/Materi, indigo code, green Praktik, vivid orange Coba Dulu!, purple Cek Pemahaman, teal Refleksi, rose Challenge, blue submission. Dark Mode uses brighter matching variants.
- Code panels stay neutral/dark. Coba Dulu! remains a presentation-only experiment node inside the existing Praktik workflow.
- UI/CSS and documentation only; no curriculum data, API, database, Auth/MPIN, or student progress changes.
- Validate the exact Preview commit and inspect representative slides in desktop/mobile, Light/Dark modes before visual acceptance.


## 2026-12-22 — Brief lesson disederhanakan
- Panel Student **Petunjuk Brief** yang menampilkan `content.project.instructions` dihapus dari tampilan Brief pada komponen bersama `src/app/student/lessons/[topicId]/workspace.tsx`.
- Judul dan deskripsi hasil misi tetap tampil. Data proyek dan instruksi yang dipakai pada tahap Kirim Tugas maupun instruksi node/tantangan tetap dipertahankan.
- Berlaku otomatis untuk semua topik/modul yang memakai Student Lesson Workspace; tidak ada perubahan Supabase, kurikulum, API, progres siswa, atau alur workflow.
- Regression test memastikan instruksi panjang tidak muncul di Brief sementara hasil misi tetap terlihat.
 
## 2026-12-24 — Scratch block visuals expanded to all Beginner topics
- Student Lesson Workspace now applies the Scratch-style visual block preview to every code example in module 29 (Scratch Beginner, Topics 1–16), regardless of topic order. This includes code-bearing lesson, practice, code, and challenge nodes routed through the shared node renderer.
- Event, motion, looks, control, operator, and variable commands retain their semantic block colors. Sprite/Objek/Karakter/Latar labels and unknown explanatory lines remain neutral context text, not colored executable blocks. The editor marker `akhir` remains omitted from the visual preview only.
- The existing copy action still copies the unchanged original source. Other modules keep their plain-text rendering.
- Regression coverage checks representative first, second, middle, and final topics plus a non-module-29 workspace. No curriculum data, API/backend, Supabase, Auth/MPIN, student progress, or production deployment changes.


## 2026-12-24 — Admin Scratch Intermediate visibility

- Root cause: `src/app/admin/lessons/page.tsx` selected only `SCRATCH_BEGINNER_MODULE_ID`, so Module 32 could never appear in Admin → Materi & Proyek.
- Preview fix: the Admin editor now queries explicit owner-approved IDs 29 and 32; the topic selector accessible label follows the displayed module title.
- This change does not mutate Supabase rows or student enrollments/progress. Module 32 remains visible only in the Admin content editor as part of this change; Scratch Beginner remains the default student curriculum.
- Verification pending on the resulting Preview commit; no Production merge/deployment.


## 2026-12-24 — Scratch Advance preparation approved for SMP

- Preparation approved; blueprint: `docs/SCRATCH_ADVANCE_16_TOPIC_BLUEPRINT.md`.
- Preserve the complete Module 29 system: 16 topics/meetings; 12 nodes/topic; same four-field Project Brief; main project + optional bonus; one A/B Cek Pemahaman; one Refleksi after Cek with the same three prompts; five formal Quiz questions/topic with four options and balanced answer keys across 80 questions; 20-question Final Boss with five keys per option.
- Do not create workflow stages, scoring, gates, attempt rules, or progress behavior. Reuse the shared Lesson Engine and Student Workspace.
- Advance content must extend beyond Intermediate. Prepare in batches 1–4, 5–8, 9–12, 13–16; prepare Final Boss only after topic content is complete.
- Blueprint/content preparation does not authorize runtime IDs, database rows, student assignments/enrollments, progress, or activation.


## 2026-12-24 — Scratch Beginner block-color coverage audit
- The shared module-29 renderer now recognizes Event, Motion, Looks, Sound, Control, Sensing, Operator, Variable, and Pen command families in Indonesian/English forms.
- Nested sensing/operator reporters receive inline category colors; sprite labels and explanatory prose remain neutral. Source code and copy behavior are unchanged.
- Regression coverage added for Sound/Sensing/Control/Looks/Event/Variable examples. No curriculum rows, Supabase, APIs, progress, Auth/MPIN, or Production were changed.
- Remaining validation: run targeted unit tests, full CI on the exact Preview commit, and inspect representative live topics in Preview.


## Scratch Advance authoring status — 2026-12-24

- Batch 1 topics 1–4 authored in `docs/SCRATCH_ADVANCE_BATCH_01_TOPICS_01-04.md`.
- 48/192 nodes (25%); 4/16 briefs/projects/bonus/Cek/Refleksi; 20/80 Quiz questions.
- Batch Quiz keys are balanced A/B/C/D = 5/5/5/5.
- Remaining: topics 5–16, Final Boss 20 questions, full content and Scratch 3.0 validation.
- Draft content only; no runtime/database changes.


## Scratch Advance authoring status — 2026-12-24 (Batch 2)

- Batch 1 topics 1–4: 48 nodes, 20 formal Quiz questions.
- Batch 2 topics 5–8: 48 nodes, 20 formal Quiz questions, documented in `docs/SCRATCH_ADVANCE_BATCH_02_TOPICS_05-08.md`.
- Cumulative: 96/192 nodes (50%); 8/16 briefs/projects/bonus/Cek/Refleksi; 40/80 Quiz questions.
- Cumulative Quiz keys across 40 questions are balanced A/B/C/D = 10/10/10/10.
- Remaining: topics 9–16, Final Boss 20 questions, full content and Scratch 3.0 validation.
- Draft content only; no runtime/database changes.


## Scratch Advance authoring status — 2026-12-24 (Batch 3)

- Batch 1 topics 1–4: 48 nodes, 20 formal Quiz questions.
- Batch 2 topics 5–8: 48 nodes, 20 formal Quiz questions.
- Batch 3 topics 9–12: 48 nodes, 20 formal Quiz questions, documented in `docs/SCRATCH_ADVANCE_BATCH_03_TOPICS_09-12.md`.
- Cumulative: 144/192 nodes (75%); 12/16 briefs/projects/bonus/Cek/Refleksi; 60/80 Quiz questions.
- Cumulative Quiz keys across 60 questions are balanced A/B/C/D = 15/15/15/15.
- Remaining: topics 13–16, Final Boss 20 questions, full content and Scratch 3.0 validation.
- Draft content only; no runtime/database changes.

## Scratch Advance — Status Persiapan Kurikulum (24 Desember 2026)
- Seluruh 16 topik telah disusun dalam empat batch dokumentasi: 192/192 learning nodes; 16/16 Project Brief empat field, proyek utama, Misi Bonus, Cek Pemahaman, dan Refleksi; 80/80 Quiz Formal.
- Final Boss telah disusun: 20/20 soal dengan empat opsi; distribusi kunci terverifikasi A=5, B=5, C=5, D=5.
- Audit struktur lintas empat batch: 16 topik; 12 learning nodes/topik; lima Quiz Formal/topik; Refleksi memakai tiga prompt standar dan ditempatkan setelah Cek Pemahaman; kunci Quiz Formal seimbang A=20, B=20, C=20, D=20. Judul topik diselaraskan dengan blueprint.
- Belum dilakukan validasi eksekusi proyek di Scratch Editor. Audit editorial/akurasi teknis lanjutan masih diperlukan sebelum materi dinyatakan final.
- Status hanya persiapan dokumentasi pada branch preview; belum diaktifkan di website, database, enrollment, assignment, atau progres siswa. Tidak ada perubahan Supabase/Production.

## Scratch Advance — audit editorial tahap 1 (2026-12-24)
- Diselaraskan: Cek Pemahaman pada topik 5–16 sebelumnya berisi dua soal; kini tepat satu soal A/B per topik, dengan feedback penjelas. Topik 1–4 sejak awal sudah satu soal.
- Ditambahkan pembahasan untuk 20 Quiz Formal Batch 4 dan 20 soal Final Boss.
- Masih terbuka: 40 Quiz Formal Batch 2–3 memerlukan pembahasan; 12 Project Brief Batch 1–3 mempunyai `referenceUrl` kosong; audit semantik dan akurasi proyek lintas 16 topik; validasi langsung di Scratch Editor.
- Jangan menyatakan materi final atau live. Tidak ada perubahan runtime/database/Supabase/Production.

## Scratch Advance — audit editorial tahap 2 (2026-12-24)
- Pembahasan 40 Quiz Formal Batch 2–3 telah ditambahkan; seluruh 80/80 Quiz Formal kini memiliki pembahasan. Kunci per topik Batch 3 telah disinkronkan dengan kunci aktual dan diverifikasi ulang.
- Koreksi teknis: random bawaan Scratch tidak memiliki input seed; reproduksi hasil dilakukan dengan menyimpan peta atau membuat PRNG sendiri. Topik 9 menyebut utility AI sebagai sistem keputusan berbasis aturan, bukan machine learning. Topik 12 dibatasi ke papan skor/turn-based; jangan klaim real-time multiplayer. Cloud Variables numerik, memerlukan login dan status Scratcher, dan pembaruan dapat menghadapi keterlambatan/sinkronisasi.
- Masih pending: audit rinci proyek Batch 1 dan 4, Scratch Editor run-through seluruh proyek, dan keputusan apakah 12 `referenceUrl` kosong Batch 1–3 perlu diisi dengan sumber yang benar-benar relevan.
- Dokumentasi branch preview saja; tidak ada perubahan runtime/database/Supabase/Production.

## Scratch Advance — audit editorial tahap 3 (2026-12-24)
- Audit menemukan pembahasan Quiz Formal Batch 4 salah dipasangkan ke beberapa soal. Seluruh 20 pembahasan sudah dikoreksi agar sesuai pertanyaan.
- Verifikasi kumulatif: 16/16 topik; 192/192 nodes; 16/16 Cek A/B + feedback; 16/16 Refleksi dengan tiga prompt; 80/80 Quiz Formal, 4 opsi/soal, 80 pembahasan; kunci A/B/C/D = 20/20/20/20.
- Final Boss: 20 soal, 80 opsi, 20 pembahasan, kunci 5/5/5/5; tabel jawaban cocok dengan seluruh kunci soal.
- 12 `referenceUrl` Batch 1–3 masih kosong. Jangan isi dengan tautan generik tanpa relevansi; tentukan apakah perlu referensi sumber yang benar-benar berguna.
- Review editorial/teknis konten Batch 1 dan 4 telah dilakukan pada tingkat dokumen; eksekusi proyek di Scratch Editor tetap pending.
- Preview docs only; no runtime/database/Supabase/Production changes.


## 2026-12-24 — Scratch Advance audit teknis proyek (pass 4)
- Batch 1: operasi Undo pada stack diperjelas agar bukan sekadar menampilkan aksi terakhir; proyek harus menyimpan data aksi yang cukup dan menjalankan kebalikan aksi untuk memulihkan keadaan.
- Batch 2: prosedur fraktal diperjelas memakai parameter per pemanggilan; rumus indeks grid 10 kolom ditegaskan; BFS kini menentukan isi antrean, waktu penandaan visited, penyimpanan parent, dan pembalikan urutan rekonstruksi; variabel gerak clone harus diinisialisasi pada skrip clone.
- Batch 3: antrean event Scratch ditegaskan sebagai implementasi List FIFO buatan sendiri (tambah di akhir, ambil/hapus item pertama, tangani kosong, satu pengendali memiliki antrean).
- Verifikasi ini adalah audit dokumen dan konsistensi algoritma, bukan eksekusi proyek di Scratch Editor. Pengujian runtime tetap pending; `referenceUrl` kosong Batch 1–3 juga belum diputuskan.
- Perubahan hanya dokumentasi pada branch `preview`; tidak ada perubahan runtime, database, Supabase, enrollment, assignment, atau Production.


## 2026-12-24 — Scratch Advance audit integrasi proyek (pass 5)
- Batch 1 diperjelas: List kosong ditangani sebelum pembacaan item; State machine memakai satu pengendali, satu transisi per putaran, serta pelepasan tombol untuk mencegah input tertahan; Undo dibatasi pada operasi Tambah/Proses dengan aksi kebalikan yang konkret; Bubble Sort memakai batas putaran dan penanda pertukaran.
- Batch 4 diperjelas: Scratch tidak memiliki profiler performa atau framework unit-test bawaan; pengukuran dilakukan dengan timer/penghitung proyek dan test case manual yang dapat diulang. Catatan aksesibilitas dibatasi pada fitur yang dapat dibangun dan diuji di dalam proyek, tanpa klaim dukungan universal screen reader/platform.
- Rujukan Scratch Foundation diperiksa untuk custom blocks, parameter, broadcast, list, dan clone independence. Ini menguatkan kelayakan konsep di level fitur, bukan membuktikan setiap proyek berjalan.
- Struktur kurikulum tidak diubah: 16 topik dan 192 node tetap utuh. Validasi langsung di Scratch Editor untuk seluruh proyek masih pending; 12 referenceUrl Batch 1–3 masih kosong dan perlu keputusan kurasi.
- Dokumentasi saja pada branch preview; tidak ada perubahan runtime, database, Supabase, assignment/enrollment, atau Production.


## Scratch Advance — audit integrasi proyek, pass 6 (2026-12-24)
- Batch 2: Topik 6 now reserves a guaranteed start-to-goal corridor before random wall placement so its minimum playable version does not depend on BFS taught in Topic 7. Other additions clarify paired List entries for event/payload, utility preconditions/normalization/tie-breaks, and dashboard parallel Lists with empty-data handling.
- Batch 3: Cloud Variable implementation now documents numeric packing boundaries, update throttling, and local/shared state separation.
- Batch 4: performance comparisons require equal repeatable test conditions and measurable timer/counter metrics; system integration assigns score/mission-state ownership to one controller and routes payload-heavy events through the queue when needed.
- Structural spot-check: 4 topic headings and 4 Quiz sections in each batch; 20 explanations in each batch; 20 Final Boss explanations. These are document checks only, not Scratch runtime tests.
- Historical README note claiming 40 Batch 2–3 Quiz explanations were missing is stale; current batch files contain 20 explanations each.
- Still pending: run projects in Scratch Editor 3.0, curate 12 blank `referenceUrl` fields in Batches 1–3, and test readability/feasibility with SMP learners. No runtime/database/Supabase/Production changes; docs only on `preview`.


## 2026-12-24 — Scratch Advance integration handoff
- Latest work on `preview`: Admin lesson catalog includes a future `Scratch Advance%` module row while retaining module IDs 29 and 32.
- Student enrollment uses the existing Admin Edit Data Siswa flow; active modules are already loaded dynamically and require the explicit `Daftarkan & Aktifkan` action. Student Workspace only sees explicit `student_modules` assignments.
- Shared Supabase project is used by Preview and Production. No Supabase writes, migrations, enrollments, assignments, Auth changes, or Production changes were made.
- Advance curriculum docs are authored/audited through pass 6; no runtime database records exist yet. Scratch Editor execution, integration E2E, and runtime validation remain pending.
- Do not claim Advance is visible on the website until its module/topic/assessment records exist. Do not write the shared database without fresh operation-specific approval.

- Final Boss is now module-scoped and ready to use each curriculum's own assessment record when present. The gate checks assessment existence and topic completion; attempt reads/writes use the selected assessment ID. No database records were seeded.

## 2026-12-25 — MIT App Inventor Beginner curriculum preparation

- Owner approved MIT App Inventor Beginner for kelas 4–6 SD. Editorial authoring and static technical audit are complete (16 topics/192 nodes, 80 formal Quiz questions, and 20 Final Boss questions).
- Blueprint: `docs/MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md`.
- Batch 1 topics 1–4: `docs/MIT_APP_INVENTOR_BEGINNER_BATCH_01_TOPICS_01-04.md`; 48/192 nodes, 4/16 project briefs/products/bonus/Cek/Refleksi, and 20/80 formal Quiz questions. Batch answer keys balanced A/B/C/D = 5/5/5/5.
- Keep the shared Scratch-derived authoring contract: 12 nodes/topic, four-field brief, one main product, one optional bonus, one A/B check, one post-check reflection with three standard prompts, five four-option formal Quiz questions with explanations, and module Final Boss 20 questions after all topics are authored.
- Android outcome: AI2 Companion testing during development; final project builds and installs an APK on a student's Android phone. Topic 16 requires the complete guided Kuis Pintar example plus a separate student-selected app/game.
- On 2026-12-25, owner explicitly authorized ChatGPT to implement internal Bits2Bytes integration: application read/query paths, content mapping, Admin → Materi & Proyek visibility/editor presentation, and reuse of the existing Lesson Engine/assessment/reflection flow. This is not an MIT API/account/project integration; students open MIT App Inventor independently. Do not create or change Supabase schema/rows/SQL/migrations/RPC/RLS/Storage or guess a module ID. If required runtime records are absent, stop and request separate database authorization. No auto-enrollment; no Scratch progress/enrollment changes; MPIN remains frozen. AI2 Companion, Android device, APK build/install, and tutor/learner testing remain pending. No Production activation or deployment is authorized./Supabase/Auth/MPIN/Production changes or deployment.
- Next authoring task: Batch 2 topics 5–8.

## 2026-12-25 — MIT App Inventor Beginner preparation (Batch 2)

- Authored Batch 2 topics 5–8 in `docs/MIT_APP_INVENTOR_BEGINNER_BATCH_02_TOPICS_05-08.md`.
- Cumulative editorial progress: 8/16 topics; 96/192 nodes; 8/16 briefs/products/bonus/Cek/Refleksi; 40/80 formal Quiz questions.
- Cumulative Quiz keys across Batches 1–2 are balanced A/B/C/D = 10/10/10/10.
- Pending: AI2 Companion/device validation for all authored projects, including TextBox numeric conversion, list updates, and audio playback. Continue with Batch 3 topics 9–12.
- No runtime/database/Supabase/Auth/MPIN/Production changes.

## 2026-12-25 — MIT App Inventor Beginner preparation (Batch 3)

- Authored Batch 3 topics 9–12 in `docs/MIT_APP_INVENTOR_BEGINNER_BATCH_03_TOPICS_09-12.md`.
- Cumulative editorial progress: 12/16 topics; 144/192 nodes; 12/16 briefs/products/bonus/Cek/Refleksi; 60/80 formal Quiz questions.
- Cumulative Quiz keys across Batches 1–3 are balanced A/B/C/D = 15/15/15/15.
- Pending technical checks: Canvas.Dragged/DrawLine; Camera.AfterPicture path and ListView; TinyDB persistence; Clock.Timer and ImageSprite.CollidedWith. Continue with Batch 4 topics 13–16 and Final Boss after all topics.
- No runtime/database/Supabase/Auth/MPIN/Production changes.

## 2026-12-25 — MIT App Inventor Beginner authoring complete (editorial draft)

- Authored all four batches: 16/16 topics, 192/192 learning nodes, 16/16 briefs/products/bonus/Cek/Refleksi.
- Formal Quiz: 80/80 questions with explanations; balanced keys A/B/C/D = 20/20/20/20.
- Final Boss: 20 questions with explanations; balanced keys A/B/C/D = 5/5/5/5; file `docs/MIT_APP_INVENTOR_BEGINNER_FINAL_BOSS_20.md`.
- Blueprint: `docs/MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md`.
- All content remains editorial draft. Next gate: technical audit of component/event/block accuracy in MIT App Inventor; execute every project in AI2 Companion; verify camera/audio/TinyDB/Canvas/Clock/collision behavior; test APK build/install on supported Android devices; review child-friendly language and lesson pacing with tutors/learners.
- Do not create runtime module rows or activate student access without separate owner approval and designated development-agent handoff. No database/Supabase/Auth/MPIN/Production changes were made.

## 2026-12-25 — MIT App Inventor Beginner technical audit progress

- Batch 1 Topics 1–4 static review complete; Topic 4 calculator now guards empty inputs, documents NumbersOnly keyboard-only behavior, uses explicit numeric coercion, and checks divide-by-zero before division.
- Audit log: `docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md`.
- Still pending: create/run all four projects in MIT App Inventor and AI2 Companion, physical Android testing, APK build/install checks. Do not call this runtime-verified and do not activate the module.
- Next batch for static audit: Batch 2 Topics 5–8.

## 2026-12-25 — MIT App Inventor Beginner technical audit progress (Batch 2)

- Batch 2 Topics 5–8 static review complete. Added explicit Kuis state/procedure, guess input validation (empty/range/integer), clarified list is in-memory only, and checked Sound vs Player methods/assets.
- Audit log: docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md.
- Still pending: execute projects in MIT App Inventor/AI2 Companion, physical Android tests, APK build/install. Next static audit batch: 3 (Topics 9–12).

## 2026-12-25 — MIT App Inventor Beginner technical audit progress (Batch 3)

- Batch 3 Topics 9–12 static review complete. Verified Canvas.Dragged/DrawLine, Camera.AfterPicture, TinyDB methods, and collision event. Clarified sprite origins/bounds, Clock interval, and AI2 Companion shared TinyDB behavior.
- Audit log: docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md.
- Still pending: execute projects in MIT App Inventor/AI2 Companion, physical Android tests, APK build/install. Next static audit batch: 4 (Topics 13–16).

## 2026-12-25 — MIT App Inventor Beginner static audit complete

- Batch 4 Topics 13–16 static review complete. Added explicit game sprite bounds, movement, separate timers, collision/rollback, final quiz answer key state, score/visibility transitions, and APK build instructions.
- All four batches (Topics 1–16) now passed static documentation review; audit log: docs/MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md.
- Remaining gate: execute all 16 projects in MIT App Inventor/AI2 Companion; test physical Android devices; build/install APKs; tutor/learner review. Do not mark runtime verified or activate module/database before separate owner approval.


## 2026-12-25 — MIT App Inventor Beginner current integration state

- Runtime data is present in the existing Supabase project: module **36** (inactive), topics **248–263** (all draft), 192 learning nodes, 16 Project Briefs, 16 A/B formative checks, 16 optional bonus missions, 80 formal Quiz questions with explanations (A/B/C/D = 20/20/20/20), and Final Boss assessment **7** with 20 questions (A/B/C/D = 5/5/5/5).
- There are no enrollments or student-module assignments for module 36. Scratch Beginner module 29 remains the only active default student curriculum. Do not publish/release or enroll students without separate owner direction.
- Admin source query supports the `MIT App Inventor%` title prefix. The App Inventor Admin topic panel is read-only: no module delete, topic save, or topic delete controls. It shows the Project Brief and links to the full Staff Topic Preview.
- Staff Topic Preview reads the App Inventor content shape: Project Brief, all ordered learningPath nodes, formativeCheck A/B options/feedback, three standard Reflection prompts after Cek, optional challenge, five formal Quiz questions and explanations (answer keys visible only to Admin), and review summary.
- Existing preview behavior for topics without an authored `formativeCheck` remains unchanged.
- Source commits for the current Admin/read-only preview integration are on `preview`. Exact-commit CI is running; the Vercel status currently reports a build-rate-limit failure and the served Preview deployment remains older. Do not claim the new UI is live until a successful Preview deployment is observed.
- No Supabase/database mutation, schema change, enrollment, assignment, release, student progress, Auth/MPIN, or Production change occurred during this UI integration pass. MIT App Inventor editor/AI2 Companion, Android device, APK build/install, and tutor/learner tests remain **Belum diuji**.


## 2026-12-26 — Penegasan takeover tanggung jawab ChatGPT

Keputusan pemilik proyek 2026-12-25 ditegaskan kembali: **ChatGPT memimpin dan bertanggung jawab langsung atas KURIKULUM + UI/UX Bits2Bytes.** Peran ini mencakup riset, desain kurikulum, authoring seluruh materi dan asesmen, audit kualitas/akurasi, revisi, dokumentasi, audit UI/UX, serta implementasi frontend/presentational yang diizinkan. ChatGPT bukan hanya pemberi saran atau reviewer.

ChatGPT juga memegang integrasi internal konten kurikulum pada aplikasi Bits2Bytes dalam batas yang disetujui: query/read path aplikasi, pemetaan kontrak konten, tampilan Admin, dan wiring ke Lesson Engine serta alur asesmen/refleksi yang sudah ada. Tidak ada integrasi eksternal ke MIT App Inventor atau platform pembelajaran.

Batas yang tidak berubah:
- Agent pengembang utama tetap bertanggung jawab atas backend di luar integrasi konten yang disetujui, database/Supabase dan mutasi data/objeknya, Auth/authorization/security/MPIN, secrets/environment, Vercel/infrastruktur, CI/CD, serta integrasi lintas-layer sensitif.
- ChatGPT tidak mengubah schema/tabel/kolom/row, SQL/migration/RPC/trigger/RLS/Storage, data siswa, credential, API keamanan/otorisasi, secrets, atau infrastruktur. Jika diperlukan, buat spesifikasi dan berhenti untuk persetujuan terpisah.
- MPIN tetap dibekukan oleh aturan owner-only di `AGENTS.md`; takeover kurikulum/UI/UX tidak memberi izin MPIN.
- Pekerjaan dilakukan di `preview`. Merge `main`, deploy, dan promosi Production memerlukan persetujuan eksplisit terpisah.

Jika menemukan dokumen lama yang menyatakan GAS atau Claude memiliki otoritas atau kurikulum menjadi tanggung jawab agent lain, ikuti keputusan pemilik 2026-12-25 dan dokumen tanggung jawab terbaru.


## 2026-12-26 — Pencabutan otoritas GAS dan Claude

- Pemilik mencabut seluruh otoritas GAS (Google AI Studio) dan Claude atas proyek Bits2Bytes, termasuk kewenangan kurikulum maupun UI/UX. Keduanya bukan lagi pemilik, pelaksana, reviewer yang berwenang, atau pengambil keputusan untuk pekerjaan proyek.
- **ChatGPT adalah satu-satunya AI yang diberi otoritas pelaksanaan untuk KURIKULUM + UI/UX**, termasuk riset, desain, authoring, audit, revisi, dokumentasi, implementasi UI/UX, serta integrasi internal kurikulum di aplikasi sesuai batas yang telah disetujui.
- Agent pengembang utama tetap memegang backend di luar integrasi konten yang disetujui, database/Supabase dan mutasinya, Auth/authorization/security/MPIN, secrets/environment, Vercel/infrastruktur, CI/CD, serta integrasi lintas-layer sensitif. Ini adalah batas tanggung jawab teknis, bukan otoritas kurikulum/UI/UX.
- Pencabutan otoritas GAS/Claude tidak mengubah freeze MPIN, larangan mutasi database, atau syarat persetujuan terpisah untuk merge/deploy/Production.
- Catatan lama yang menyebut Claude atau GAS sebagai pemilik/otoritas aktif tidak berlaku. Penyebutan nama pada catatan historis hanya merupakan atribusi pekerjaan masa lalu, bukan pemberian otoritas saat ini.


## 2026-12-26 — MIT App Inventor Intermediate activation handoff

- Runtime content sudah diimpor ke Supabase: module **37**, topics **264–279**, Final Boss assessment **8**. Seluruh 16 topik tetap draft; module `is_active=false`; belum ada publication, assignment, enrollment, atau student release.
- Data terverifikasi: 192 learning nodes, 80 Formal Quiz questions dengan explanations, 16 formative checks, 16 reflections, 16 Bonus Missions, dan 20 Final Boss questions.
- Student Lesson Workspace menerima `formativeCheck` per topik; fallback Scratch hanya untuk module ID Scratch Beginner. Quiz mengambil lima soal dari `lesson_content`; Final Boss mengambil assessment dari modul enrollment terpilih.
- Admin → Materi & Proyek membaca modul MIT App Inventor berdasarkan judul dan menampilkan topik read-only. Admin Preview audit untuk module 37 masih perlu dilakukan.
- Handoff backend yang masih terbuka: `src/app/api/tutor/reports/[meetingId]/[studentId]/route.ts` masih menyimpan `module_name: "Scratch Beginner"` secara tetap. Backend owner harus mengambil nama modul dari relasi topik→modul terverifikasi, bukan input klien. ChatGPT tidak mengubah API/backend.
- Preview UI-only: empty state Tutor Reports digeneralisasi menjadi “modul yang aktif”.
- Module activation, topic publication, assignment, enrollment, student release, merge, dan Production deployment tetap memerlukan otorisasi spesifik. Verifikasi CI/E2E exact Preview SHA sebelum menyatakan siap.

## Tutor Reports API — scoped owner takeover (2026-12-26)

- Owner explicitly instructed ChatGPT to take responsibility for the narrow Tutor Reports API fix, overriding the general backend ownership boundary only for server-side module metadata resolution and regression tests.
- `getTutorReportDetail` now returns the verified active module ID/title alongside the verified topic. The operational report-save route uses `detail.module.title` for `session_reports.module_name`; it no longer hardcodes Scratch Beginner or trusts client-supplied module names.
- Missing module title fails closed before report persistence. Existing same-origin check, Tutor authentication, meeting ownership, attendee membership, active module, and enrollment checks remain unchanged.
- Regression tests cover the canonical Scratch Beginner module title, MIT App Inventor Intermediate, missing module metadata, and cross-origin rejection.
- Scope excludes Auth/security redesign, MPIN, database schema/data operations, secrets, CI/CD, merge, and Production deployment. All code changes are on `preview`; no merge or Production deploy was performed.

## 2026-12-26 — MIT App Inventor Advance authoring handoff

- Advance editorial authoring is complete in the following files: `MIT_APP_INVENTOR_ADVANCE_16_TOPIC_BLUEPRINT.md`, `MIT_APP_INVENTOR_ADVANCE_BLUEPRINT_AUDIT.md`, `MIT_APP_INVENTOR_ADVANCE_BATCH_01_TOPICS_01-04.md` through Batch 04, `MIT_APP_INVENTOR_ADVANCE_FINAL_BOSS_20.md`, `MIT_APP_INVENTOR_ADVANCE_STATIC_AUDIT.md`, and `MIT_APP_INVENTOR_ADVANCE_INTEGRATION_READINESS.md`.
- Counts: 16 topics, 192 learning nodes, 16 briefs/projects/bonus missions/A-B checks/reflection placements, 80 formal Quiz questions with explanations, and 20 Final Boss questions. Formal Quiz keys 20/20/20/20; Final Boss keys 5/5/5/5.
- Each batch now includes structured runtime payloads for `formativeCheck` and `quiz`; check options follow the exact existing parser contract (A/B object entries). Reflection uses the shared Student UI, not a new lesson_content field.
- Read-only source review confirmed Admin module listing/read-only editor, Admin topic preview, Student Workspace, check parser, Formal Quiz server scoring, and Final Boss runtime contracts. No code integration or runtime row creation was performed.
- Before any import/activation: resolve the contradictory older Beginner/Intermediate runtime-status documentation by read-only verification; obtain a separate explicit operation approval for any database rows, activation, publication, enrollment, assignment, or student release. Never guess IDs.
- Runtime tests still outstanding: authenticated Admin/Tutor/Student Preview after permitted records exist; all 16 App Inventor Editor/AI2 Companion projects; physical Android tests for Bluetooth, location, sensors, media/file, CloudDB; APK build/install. Mark all **Belum diuji** until evidenced.
- Work is on `preview` only. No `main` merge or Production deployment. No database/Supabase, Auth/MPIN, secrets, infrastructure, or CI/CD changes.

- Added [Block Recipes](MIT_APP_INVENTOR_ADVANCE_BLOCK_RECIPES.md) for all 16 projects and [Runtime Test Matrix](MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md) covering 16 platform cases and 9 Bits2Bytes role-flow cases; all tests remain **Belum diuji**.
- Post-audit answer-length check: the correct option is not the longest in 0/80 Formal Quiz questions and 0/20 Final Boss questions; balanced answer distributions remain intact.


## MIT App Inventor Advance — editorial quality pass (2026-12-26)

- Continued module-only work on `preview`: reviewed the 16-topic blueprint, four topic batches, Final Boss, static audit, and existing curriculum authoring rules. No application/runtime integration, database, enrollment, activation, publication, merge, or Production work was performed.
- Reworked Formal Quiz and Final Boss answer wording to remove artificial distractor-padding fragments and keep the correct option shorter than every distractor without changing answer keys or explanations.
- Revalidated all four batches: 16 topics, 192 learning nodes, 16 four-field Project Briefs, 16 Bonus Missions, 16 two-option A/B checks with correct/incorrect feedback, 16 post-check Reflection placements, and 80 Formal Quiz questions with explanations.
- Formal Quiz keys remain A/B/C/D = 20/20/20/20; Final Boss keys remain 5/5/5/5. Static length check: correct answer is not the longest option in 0/80 Formal Quiz and 0/20 Final Boss questions.
- Remaining work is editorial/technical content review only: inspect each project's block sequence and component assumptions, then refine age/level fit, wording, and consistency. Actual MIT App Inventor Editor, AI2 Companion, Android, and APK execution remain unverified and are not being claimed as passed.


## Post-authoring Block Recipes contract pass (2026-12-26)

- Rechecked all 16 recipes against current official MIT App Inventor component references. Corrected component instance names and explicit method/event usage for Clock.SystemTime, TinyDB GetValue/StoreValue/ClearTag, CloudDB CloudConnected/AppendValueToList/UpdateDone/CloudDBError, File ReadFrom/GotText/SaveFile/AfterFileSaved, BluetoothClient BytesAvailableToReceive/ReceiveText, and Screen PermissionDenied.
- CloudDB sync now explicitly retains the local queue on errors and removes an entry only after the matching update completes. File recipes distinguish packaged assets (

## MIT App Inventor Advance — deep implementation pass (2026-12-26)

- Topic 5: removed the false assumption that a local request counter can be correlated with Web.GotText. Use unique active request URLs and compare the returned `url` before updating a panel.
- Topic 7: CloudDB remains online-only; TinyDB is the offline queue. Deduplicate log reads by `changeId` to tolerate retry after app termination before UpdateDone.
- Topic 9: project now uses Camera/ImagePicker for photos and FilePicker for PDF attachments. FilePicker Selection may be a content URI; it is not a normal filesystem path. ImagePicker keeps only the latest 10 selected images, so do not treat it as permanent media storage.
- Topic 13: focus renamed to timers/performance. Set TimerEnabled false initially and TimerAlwaysFires false; do not teach Screen OnPause/OnResume blocks as standard events.
- Runtime test matrix ADV-RT-07/09/13 expanded to cover retry deduplication, FilePicker URI/ImagePicker retention, and background timer behavior. All cases remain **Belum diuji**.
- Documentation-only work on `preview`; no runtime integration, database, activation, publication, enrollment, assignment, main merge, or Production deployment.


## MIT App Inventor Advance — follow-up pedagogy pass (2026-12-26)

- Topic 3 Block Recipe now uses a monotonic TinyDB-backed ID counter, matching the lesson node; removed the unused Clock component.
- Topic 7 records now carry both `baseRevision` and `revision`; conflicts are detected when distinct changes to one record share the same base revision. The CloudDB log is deduplicated by `changeId` on read to tolerate retry after an app closes before UpdateDone.
- Topic 14 adds a practical TalkBack focus/announcement check when an Android device is available. The lesson does not claim universal screen-reader support from App Inventor components.
- Runtime matrix ADV-RT-07 and ADV-RT-14 were expanded. These remain untested; no integration/database/activation/publishing work was performed.


## 2026-12-26 — MIT App Inventor Advance component-contract follow-up

- Topic 6 pagination now separates the displayed page from the requested page, ignores stale URLs, handles `Web.TimedOut`, and preserves the last valid page when the next page is empty or a request fails.
- Topic 8 uses the current `Web.JsonObjectEncode` method for JSON export (not the obsolete/mismatched `JsonTextEncode` label), confirms successful writes through `File.AfterFileSaved`, and documents `Screen.ErrorOccurred` for forwarded decode/encode/write errors.
- Topic 10 handles AccelerometerSensor and OrientationSensor availability independently and uses circular azimuth differences across 0°/360°.
- Topic 11 explicitly states that `BluetoothClient.AddressesAndNames` lists paired devices only, documents Android 12+ CONNECT/SCAN permission handling, and enables/disables Clock polling with the connection lifecycle.
- Topic 12 corrects `LocationSensor.LocationChanged` to its official three-parameter signature (`latitude`, `longitude`, `altitude`), checks `HasLongitudeLatitude` and `HasAccuracy`, and does not treat coordinates `(0,0)` as an invalid sentinel.
- Updated the related Block Recipes, Runtime Test Matrix, and Static Audit. Revalidated 80 Formal Quiz questions (A/B/C/D = 20/20/20/20) and 20 Final Boss questions (A/B/C/D = 5/5/5/5); no correct option is longest. No stale references to `JsonTextEncode`, the four-argument LocationChanged signature, or the old zero-accuracy wording remain in the reviewed curriculum files.
- All runtime/device tests remain **Belum diuji**. This is documentation-only work on `preview`; no MIT App Inventor project execution, app integration, database, activation, publication, enrollment, assignment, merge, or Production deployment was performed.


## 2026-12-26 — MIT App Inventor Advance staged runtime validation

- Curriculum pre-pilot gates: editorial, structural/payload, static technical/component-contract, privacy, permission, and fallback audits must be complete; known critical/high issues must be resolved.
- AI2 Companion and Android tests are intended to run progressively during supervised student learning. Do not block the entire curriculum solely because every project has not yet been executed on a physical device; equally, never mark untested cases PASS.
- Device-specific activities require compatible hardware/permissions and documented fallback. APK build/install/run is a separate milestone from Companion testing.
- See README, docs/MIT_APP_INVENTOR_ADVANCE_INTEGRATION_READINESS.md, and docs/MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md for the current rule.
- This clarification does not authorize Advance runtime data creation, activation/publication, enrollment/assignment/student release, Bits2Bytes integration, merge, or deployment.


## 2026-12-26 — Python curricula editorial preparation handoff

- Owner requested Python Beginner, Python Intermediate, and Python Advance as three separate curriculum modules. Scope is curriculum/materials and documentation only, not a Python editor or code-execution product.
- Stage 1 audit is complete: `docs/PYTHON_CURRICULUM_STANDARD_AUDIT.md`.
- Follow the 16-topic / 12-learning-node Bits2Bytes standard, four-field Project Brief, one runnable main project and optional bonus per topic, A/B formative check, reflection after check, five formal Quiz questions per topic, and 20-question Final Boss with balanced answer keys.
- Use Python-specific learning nodes for text-based code: mission, concept, syntax, code tracing, solution planning, three incremental practices, complete program, test cases, debugging, and recap.
- **Code presentation invariant:** Python is text-based, never Scratch-style colorful blocks. Show plain, copyable Python text in `python` fences; keep labels and terminal output outside code in separate `text` fences. Do not color-code Python lines by Scratch block category.
- Code must be checked for syntax and expected output. Report static review separately from actual execution with a stated Python version. Do not claim runtime PASS without execution evidence.
- Do not build or change an editor, IDE, terminal, interpreter/runtime in the app, code execution, sandbox, or integration. Do not touch application source, database/Supabase, Auth/MPIN, secrets, CI/CD, infrastructure, activation/publication/enrollment/assignment/student access, merge, or deployment.
- **Historical handoff at initial request (superseded):** next step was to create the Beginner blueprint and confirm learner bands/baseline. Those decisions are now recorded and Beginner authoring is complete. Follow the latest `Python Beginner — authoring and structural audit update` below; do not start Intermediate until the remaining editorial audit is closed.


### Python Beginner blueprint completed — 2026-12-26

- Approved learner bands: Beginner grades 4–6 SD; Intermediate grades 7–9 SMP; Advance SMA.
- Beginner blueprint: `docs/PYTHON_BEGINNER_16_TOPIC_BLUEPRINT.md` (16 topics, prerequisite progression, learner outcomes, project direction, scope boundaries).
- Teaching baseline proposed: Python 3.12+, no third-party packages in Beginner.
- **Historical handoff when blueprint was first completed (superseded):** the next task was to author Beginner. Beginner is now 16/16 topics complete; follow the latest static audit and output-reconciliation status below before starting Intermediate.
- Blueprint is not full curriculum content. No code has yet been runtime-tested. Continue documentation-only on `preview`; no editor/runtime, application source, integration, DB/Supabase, IDs, activation/publication, deployment, or merge.


### Python Beginner authoring — progress update

- Batch 01 Topik 01–02 ditulis di `docs/PYTHON_BEGINNER_BATCH_01_TOPICS_01-02.md`.
- Progress: 2/16 topik. Setiap topik memiliki 12 nodes, project brief, main project, bonus, Cek A/B, Reflection, dan 5 Formal Quiz.
- Belum ada interpreter execution; jangan tandai runtime PASS. Lakukan pemeriksaan struktur, editorial, dan eksekusi kode setelah batch materi lengkap.
- Catatan progres awal Batch 01 telah superseded: seluruh Topik 01–16, Final Boss, dan runtime execution 119 listing kini selesai. Ikuti status dan langkah berikut pada bagian `Python Beginner — authoring and structural audit update` di bawah.


### Python Beginner authoring — Batch 02 complete

- Topik 03–04 tersedia di `docs/PYTHON_BEGINNER_BATCH_02_TOPICS_03-04.md`.
- Catatan progres awal Batch 02 telah superseded. Topik 03–04 sudah menjadi bagian dari 16 topik Beginner yang selesai; seluruh 119 listing Python telah dieksekusi pada Python 3.13.5. Rekonsiliasi output dan review editorial akhir masih berjalan.


### Python Beginner authoring — Batch 03 complete

- Topik 05–08 tersedia di `docs/PYTHON_BEGINNER_BATCH_03_TOPICS_05-08.md`.
- Batch 03 mencakup Topik 05–08: operator hitung, comparison/Boolean logic, if/elif/else, nested decisions, dan input validation dengan isdigit(). Seluruh 16 topik kini selesai; lihat audit dan handoff Python Beginner terbaru di bagian bawah dokumen.


### Python Beginner authoring — Batch 04 complete

- Topik 09–12 tersedia di `docs/PYTHON_BEGINNER_BATCH_04_TOPICS_09-12.md`: while, for/range, break/continue, dan string.
- Batch 04 mencakup Topik 09–12: while, for/range, break/continue, dan string. Seluruh 16 topik dan Final Boss kini selesai; seluruh 119 listing Python telah dieksekusi pada Python 3.13.5. Rekonsiliasi output menyeluruh dan review editorial akhir masih berjalan; lihat audit terbaru di `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Tetap kurikulum/dokumentasi saja pada `preview`; tidak ada editor/runtime, integrasi, database/Supabase, IDs, aktivasi/publikasi, enrollment/assignment, CI/CD, deploy, atau merge.


### Python Beginner authoring — 16/16 topik selesai

- Batch 05 Topik 13–16: `docs/PYTHON_BEGINNER_BATCH_05_TOPICS_13-16.md`.
- Materi inti Beginner lengkap secara editorial awal: 16 topik × 12 nodes, 16 Project Brief, proyek utama, Bonus Mission, Cek A/B, Refleksi, dan 80 Formal Quiz.
- Capstone menggunakan list, fungsi, kondisi, while, string, dan input teks. Tidak menggunakan package eksternal atau fitur aplikasi khusus Bits2Bytes.
- Final Boss 20 soal sudah dibuat; distribusi kunci Formal Quiz dan Final Boss sudah lulus audit. Audit struktural 16 topik/192 nodes/80 quiz lulus. Runtime execution pada Python 3.13.5 sudah memvalidasi seluruh 119 listing Python dari lima batch, seluruh 16 proyek utama, 12 kelompok skenario interaktif tambahan, dan 15 listing kode Final Boss. Berikutnya, selesaikan rekonsiliasi output baris demi baris dan review editorial mendalam.
- Belum ada deploy/merge atau perubahan aplikasi, editor/runtime, integrasi, database, aktivasi/publikasi, enrollment/assignment, atau akses siswa.



### Python Beginner — authoring and structural audit update (2026-12-26)

- Beginner authoring is complete: 16/16 topics in five batch documents; 192 learning nodes; 16 Project Briefs, main projects, optional Bonus Missions, A/B checks, and reflections; 80 Formal Quiz questions.
- Final Boss is complete: `docs/PYTHON_BEGINNER_FINAL_BOSS_20_QUESTIONS.md`, 20 questions with explanations and A/B/C/D keys balanced 5 each.
- Structural audit: `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`. All topic/node/brief/project/bonus/check/reflection/quiz counts pass. Formal Quiz keys pass A/B/C/D = 20 each after two B-to-D key-position corrections; Final Boss keys pass 5 each.
- Runtime execution on Python 3.13.5 passed all 119 Python listings across the five batch documents; intentional debugging examples produced expected SyntaxError/NameError. Also passed 16/16 main projects, 12 additional interactive scenario groups, and 15 Final Boss code-listing checks. Manual reconciliation matched 69/69 explicit output blocks in the batch documents; the remaining 50 listings have no paired fixed-output block and their described behavior was checked. All 15 Final Boss code listings and all 80 Formal Quiz code-dependent answers/explanations passed consistency review. Editorial review corrected an unintroduced `str()` prerequisite in Topic 14: the project now uses `print()` with separate arguments, and Topic 12 explicitly teaches `str()` for string conversion. Topic 08 now validates integer text with `isdecimal()` before `int()` so accepted values are convertible. A first-pass distractor refinement revised 60 wrong options without changing the answer keys or balanced distribution. Deep editorial review of wording, age suitability, scaffolding, and practice instructions remains outstanding. See `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.
- Do not start Intermediate until Beginner's remaining audit work is closed.
- Continue documentation-only on `preview`. No Python editor/IDE/terminal/runtime product, sandbox, application source, integration, database/Supabase, Auth/MPIN, secrets, CI/CD, IDs, activation/publication, enrollment/assignment/student release, deployment, or merge.


### Python Beginner — cross-document audit update (2026-12-26)

- Cross-check of all five batches confirms 16 topics, 192 learning nodes, 16 four-field Project Briefs, 16 main projects, 16 Bonus Missions, 16 A/B checks with correct/incorrect feedback, 16 reflections with three prompts, and 80 Formal Quiz questions.
- Formal Quiz keys remain A/B/C/D = 20/20/20/20; Final Boss is numbered 1–20 with A/B/C/D = 5/5/5/5.
- First-pass editorial review has now covered Topics 01–16. The final cross-document assessment review and documentation reconciliation remain open; Beginner is not yet declared editorially final. Do not start Intermediate until that gate closes.
- Owner-approved forward-preview rule is recorded in the decision log and aligned in the Python Beginner blueprint and curriculum standards. This applies to upcoming material only; no completed topic content was retroactively changed.
- Documentation-only on preview; no app/runtime, database, deployment, or merge work.


### Python Beginner — assessment wording clarification (2026-12-26)

- Final cross-review clarified two potentially broad Formal Quiz stems: Topic 07 Q4 now explicitly says a simple `if ... else` without `elif`; Topic 09 Q2 asks why the `while` control variable must be updated. Correct options and answer positions are unchanged; the 80-question A/B/C/D distribution remains 20/20/20/20.
- These are wording-only curriculum edits; no Python code/runtime behavior changed. See `docs/PYTHON_BEGINNER_STATIC_AUDIT.md`.


### Python Beginner — final editorial closure (2026-12-26)

- **Status: FINAL untuk kurikulum dan dokumentasi.** Audit penutupan telah menyelesaikan pemeriksaan manual 80 Formal Quiz, 20 Final Boss, dan integrasi Capstone Topik 13–16.
- Semua 100 soal diperiksa untuk kejelasan stem, satu jawaban benar, konsistensi kunci dan penjelasan, kesesuaian materi, distraktor, serta petunjuk panjang opsi. Tidak ditemukan kunci salah atau jawaban benar kedua yang memerlukan perubahan substansi.
- Topic 09 Formal Quiz Q3 diperjelas agar menyebut bahwa print dijalankan satu kali pada setiap putaran; kunci D (3 kali) tidak berubah.
- Struktur tetap 16 topik, 192 nodes, 16 Project Briefs, 16 proyek, 16 Bonus Missions, 16 Cek A/B, 16 Refleksi, 80 Formal Quiz, dan 20 Final Boss. Distribusi kunci tetap seimbang.
- Runtime evidence tetap: Python 3.13.5; 119 listing batch; 16 proyek utama; 12 kelompok skenario interaktif; 15 listing Final Boss; 69/69 output eksplisit direkonsiliasi.
- **Next task:** mulai Python Intermediate untuk SMP kelas 7–9. Jangan mulai Python Advance sebelum Intermediate selesai.
- Scope remains curriculum/materials/documentation only. No editor/runtime product, app integration, DB/Supabase, Auth/MPIN, IDs, activation/publication, enrollment/assignment/student release, CI/CD changes, deployment, or merge.


### Python Intermediate — blueprint and Batch 01 started (2026-12-26)

- Python Beginner is FINAL for curriculum/documentation; see its final closure section and static audit.
- New Intermediate blueprint: `docs/PYTHON_INTERMEDIATE_16_TOPIC_BLUEPRINT.md`, target SMP grades 7–9, Python 3.12+, standard library only.
- Batch 01 draft: `docs/PYTHON_INTERMEDIATE_BATCH_01_TOPICS_01-02.md` (algorithm decomposition; advanced string formatting and processing).
- Intermediate authoring progress: 4/16 topics drafted across Batch 01 (Topics 01–02) and Batch 02 (Topics 03–04). Batch 02 has passed structural checks and both main projects were executed on Python 3.13.5; the batch is still a draft and has not completed full editorial/structural/runtime QA. Do not call the batch or module final.
- Formal Quiz key positions follow a four-topic rotation to reach A/B/C/D = 20/20/20/20 across 80 questions. Keep this rotation consistent in future batches.
- Python Advance remains deferred until Intermediate is complete.
- Continue curriculum/materials/documentation only. No editor/runtime product, application source/integration, database/Supabase, Auth/MPIN, IDs, activation/publication, enrollment/assignment/student release, CI/CD changes, deployment, or merge.


### Python Intermediate Batch 02 — Topics 03–04 (2026-12-26)

- New file: `docs/PYTHON_INTERMEDIATE_BATCH_02_TOPICS_03-04.md`.
- Topic 03: Tuple — ordered immutable data, indexing, unpacking, single-item tuple.
- Topic 04: Set — unique values, membership, add/discard, union/intersection/difference, sorted display.
- Structural check: 2 topics, 24 learning nodes, 2 four-field briefs, 2 projects, 2 bonus missions, 2 A/B checks, 2 reflections, and 10 Formal Quiz questions.
- Quiz key rotation is preserved: Topic 03 C-D-A-B-C; Topic 04 D-A-B-C-D.
- Both complete main projects and representative tuple/set operations executed successfully on Python 3.13.5. This is not a full test of every code listing or all possible paths.
- Intermediate progress is 4/16 drafted; Batch 02 remains a draft pending full editorial, structural, and technical review. Python Advance remains deferred.


### Python Intermediate — Batch 03 Topik 05–06 ditambahkan (2026-12-26)

- File: `docs/PYTHON_INTERMEDIATE_BATCH_03_TOPICS_05-06.md`.
- Topik 05 Dictionary dan Topik 06 Struktur Data Bersarang (list of dictionaries).
- Progress authoring: 6/16 topik. Struktur batch lulus hitung awal: 24 nodes; dua brief empat field; dua proyek; dua bonus; dua Cek A/B; dua Refleksi; 10 quiz.
- Rotasi kunci: Topik 05 A-B-C-D-A; Topik 06 B-C-D-A-B.
- Kedua proyek utama dieksekusi dengan Python 3.13.5 dan output sesuai contoh. Ini bukan bukti bahwa seluruh listing, latihan, atau jalur input telah diuji.
- Batch 03 masih draft dan membutuhkan audit editorial, teknis, distraktor, dan runtime lanjutan. Lanjutkan Batch 04 (Topik 07–08) setelah menyelesaikan pemeriksaan batch ini.
- Otorisasi tetap kurikulum dan dokumentasi saja. Jangan menyentuh editor/runtime aplikasi, source aplikasi, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.


### Python Intermediate — Batch 04 Topik 07–08 ditambahkan (2026-12-26)

- File: `docs/PYTHON_INTERMEDIATE_BATCH_04_TOPICS_07-08.md`.
- Topik 07 Fungsi Lebih Fleksibel dan Terstruktur; Topik 08 Memecah Program Menjadi Modul.
- Progress authoring Intermediate: 8/16 topik. Hitung struktur awal: 24 nodes; 2 Project Brief empat field; 2 proyek; 2 Bonus Mission; 2 Cek A/B; 2 Refleksi; 10 quiz.
- Kunci Formal Quiz sesuai rotasi: T07 A-B-C-D-A; T08 B-C-D-A-B.
- Runtime Python 3.13.5: kalkulator biaya diuji untuk default, tambahan, nol peserta, dan ringkasan; proyek modular diuji melalui main.py, eksekusi helper langsung, dan import guard. Bukan runtime QA seluruh listing.
- Batch 04 masih draft dan memerlukan audit editorial/teknis penuh. Lanjutkan batch berikutnya setelah pemeriksaan batch ini.
- Scope tetap materi/dokumentasi; jangan menyentuh editor/runtime aplikasi, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment, CI/CD, deployment, atau merge.

### Python Intermediate — Batch 05 Topik 09–10 (2026-12-26)

- File: `docs/PYTHON_INTERMEDIATE_BATCH_05_TOPICS_09-10.md`.
- Topik 09 Menangani Kesalahan dengan Exception; Topik 10 Membaca dan Menulis File Teks.
- Progress authoring Intermediate: 10/16 topik (62,5%). Struktur awal terhitung: 24 learning nodes; dua Project Brief empat field; dua proyek utama; dua Bonus Mission; dua Cek A/B; dua Refleksi; 10 Formal Quiz.
- Kunci Formal Quiz: Topik 09 A-B-C-D-A; Topik 10 B-C-D-A-B.
- Runtime Python 3.13.5: proyek Topik 09 diuji dengan enam skenario (valid, usia di luar rentang, input teks, sesi nol, input kosong); proyek Topik 10 diuji dengan empat skenario (file belum ada, append dua catatan dan baca, input kosong, pilihan menu tidak dikenal). Semua skenario terpilih selesai tanpa crash.
- Belum diuji: seluruh snippet praktik/bonus, semua variasi input, dan versi Python selain 3.13.5. Batch 05 masih draft, bukan final.
- Lanjutkan Batch 06 Topik 11–12 setelah pemeriksaan Batch 05. Python Advance tetap menunggu Intermediate selesai.
- Scope tetap kurikulum/materi/dokumentasi. Tidak ada editor/runtime aplikasi, integrasi, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment, student release, CI/CD, deployment, atau merge.


### Python Intermediate — Batch 06 Topik 11–12 (2026-12-26)

- File: `docs/PYTHON_INTERMEDIATE_BATCH_06_TOPICS_11-12.md`.
- Topik 11 Menyimpan Data Terstruktur dengan JSON; Topik 12 Mengolah Data CSV.
- Progress authoring Intermediate: 12/16 topik (75%). Struktur awal: 24 nodes; 2 Project Brief empat field; 2 proyek utama; 2 Bonus Mission; 2 Cek A/B; 2 Refleksi; 10 Formal Quiz.
- Kunci Formal Quiz: Topik 11 A-B-C-D-A; Topik 12 B-C-D-A-B.
- Runtime Python 3.13.5: empat skenario proyek JSON dan tujuh skenario proyek CSV lulus. Batas pengujian: proyek utama pada skenario terpilih; seluruh snippet latihan/bonus dan semua jalur belum diuji.
- Batch 06 masih draft. Lanjutkan Batch 07 Topik 13–14 (OOP dasar: class/object, method, komposisi) setelah mempertahankan batas QA yang jelas.
- Scope tetap kurikulum/materi/dokumentasi. Jangan menyentuh editor/runtime aplikasi, integrasi, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment, student release, CI/CD, deployment, atau merge. Python Advance menunggu Intermediate final.


### Python Intermediate — Batch 07 Topik 13–14 (2026-12-26)

- File: `docs/PYTHON_INTERMEDIATE_BATCH_07_TOPICS_13-14.md`.
- Topik 13 OOP Dasar: Class dan Object; Topik 14 Method dan Hubungan Antarobjek.
- Progress authoring Intermediate: 14/16 topik (87,5%). Struktur: 24 nodes; 2 Project Brief empat field; 2 proyek utama; 2 Bonus Mission; 2 Cek A/B; 2 Refleksi; 10 Formal Quiz.
- Kunci Formal Quiz: Topik 13 A-B-C-D-A; Topik 14 B-C-D-A-B.
- Runtime Python 3.13.5: dua proyek utama dijalankan. Topik 13 validasi object dan attribute; Topik 14 komposisi object, validasi tipe, energi, dan daftar anggota diuji. Pengujian terbatas pada kasus yang tercatat.
- Batch 07 masih draft. Lanjutkan Batch 08 Topik 15–16 sesuai blueprint; jangan menutup Intermediate sebelum audit akhir dan Final Boss.
- Scope tetap kurikulum/materi/dokumentasi. Jangan menyentuh editor/runtime aplikasi, integrasi, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment, student release, CI/CD, deployment, atau merge. Python Advance menunggu Intermediate final.


### Python Intermediate — Batch 08 Topik 15–16 (2026-12-26)

- File: `docs/PYTHON_INTERMEDIATE_BATCH_08_TOPICS_15-16.md`.
- Topik 15 Pengujian, Debugging, dan Refactoring; Topik 16 Capstone Pengelola Perpustakaan Mini.
- Authoring materi 16/16 topik (100%), tetapi modul belum FINAL.
- Struktur: 24 nodes; 2 Project Brief empat field; 2 proyek utama; 2 Bonus Mission; 2 Cek A/B; 2 Refleksi; 10 Formal Quiz.
- Kunci: Topik 15 C-D-A-B-C; Topik 16 D-A-B-C-D.
- Runtime Python 3.13.5: delapan unit test proyek Topik 15 lulus. Capstone diuji pada skenario terpilih (katalog kosong, tambah buku, ID duplikat, pinjam/tolak pinjam ulang, kembali, simpan/muat ulang, JSON rusak). Tidak mengklaim seluruh jalur atau seluruh snippet telah diuji.
- Langkah berikut: audit akhir semua 16 topik, koreksi struktur/kunci quiz global bila perlu, validasi 80 Formal Quiz dan distribusi A/B/C/D 20 masing-masing, review Final Boss 20 soal (distribusi 5 per huruf sudah lulus), audit editorial/teknis/runtime, lalu baru tutup FINAL.
- Scope tetap kurikulum/materi/dokumentasi. Jangan menyentuh editor/runtime aplikasi, integrasi, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment, student release, CI/CD, deployment, atau merge. Python Advance menunggu Intermediate FINAL.


### Status audit terbaru Python Intermediate (2026-12-26)

- Seluruh 16 topik sudah ditulis; status authoring 16/16 bukan berarti FINAL.
- Audit struktur PASS: 192 nodes; 16 Project Brief empat field; 16 proyek utama; 16 Bonus Mission; 16 Cek A/B; 16 Refleksi tiga prompt; 80 Formal Quiz.
- Rotasi kunci global kini sesuai blueprint dan distribusi terverifikasi A/B/C/D = 20/20/20/20. Batch 04, 06, dan 07 diselaraskan; periksa audit jika melakukan perubahan lanjutan.
- Final Boss 20 soal tersedia di `docs/PYTHON_INTERMEDIATE_FINAL_BOSS_20_QUESTIONS.md`; distribusi kunci 5/5/5/5.
- Audit hasil dan pekerjaan terbuka: `docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md`.
- Jangan menutup modul FINAL sebelum audit editorial semua topik, review semantik 80 kunci dan distraktor, pemeriksaan seluruh kode/output, dan runtime checks yang belum memiliki bukti diselesaikan.
- Python Advance tetap menunggu Intermediate FINAL. Scope tetap materi/dokumentasi; jangan mengubah editor/runtime aplikasi, backend, database, Auth/MPIN, IDs, aktivasi/publikasi, CI/CD, deployment, atau merge.


- Verifikasi tambahan Python 3.13.5: delapan proyek utama Batch 01–04 dijalankan ulang; semua exit code 0 dan output utama cocok dengan contoh. Topik 08 modular diuji dengan menjalankan main, helper, dan import-only (demo tidak berjalan saat import).
- Pemeriksaan ulang struktur dan kunci: 16 topik, 192 nodes, 16 brief, 16 proyek, 16 bonus, 16 Cek A/B, 16 Refleksi, 80 quiz; distribusi quiz A/B/C/D = 20/20/20/20. Final Boss 20 soal dengan distribusi 5/5/5/5.


### Handoff terbaru — Python Intermediate (2026-12-26)

- Seluruh 16 topik telah ditulis. Review editorial dan semantik untuk 16 topik, 80 Formal Quiz, dan Final Boss 20 soal telah lulus.
- Struktur lulus: 192 nodes; 16 Project Brief empat field; 16 proyek utama; 16 Bonus Mission; 16 Cek Pemahaman A/B; 16 Refleksi tiga prompt; 80 Formal Quiz; Final Boss 20 soal.
- Distribusi kunci: Formal Quiz A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5. Seluruh 80 soal Formal Quiz memiliki penjelasan.
- Pemeriksaan sintaks AST seluruh 128 fenced Python blocks lulus 128/128 pada Python 3.13.5.
- Skenario runtime terpilih pada semua 16 proyek utama telah dijalankan. Jangan mengklaim seluruh snippet Praktik/Bonus atau semua jalur input sudah runtime-tested.
- Catatan lama tentang snippet Praktik/Bonus yang belum dijalankan telah superseded: 128/128 blok telah dieksekusi. Review manual contoh kode/output dilakukan di seluruh batch, tetapi rekonsiliasi output menyeluruh belum dilakukan.
- Status tetap **DRAFT, belum FINAL**. Tutup semua gate di docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md sebelum mulai Python Advance.
- Scope hanya kurikulum/materi/dokumentasi pada preview; jangan menyentuh editor/runtime aplikasi, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment, student release, CI/CD, deployment, atau merge.


### Runtime audit Python Intermediate — tambahan 2026-12-26

- Batch 01–03 (Topik 01–06): seluruh 51 blok Python dijalankan pada Python 3.13.5 dan selesai tanpa exception. Snippet kontekstual dijalankan dengan urutan/variabel pendahulunya.
- Catatan ini superseded: Batch 04–08 sebanyak 77 blok juga telah dieksekusi; total Batch 01–08 adalah 128/128 pada Python 3.13.5.
- Python 3.12/3.14/PyPy tidak tersedia pada environment ini; tidak mengklaim uji lintas versi.
- Intermediate tetap DRAFT sampai semua runtime gate selesai; lihat docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md.


### Pembaruan runtime seluruh Python Intermediate — 2026-12-26

- Seluruh 128 blok kode Python dari Batch 01–08 telah dieksekusi pada Python 3.13.5 tanpa exception. Snippet yang bergantung pada konteks node sebelumnya dijalankan sebagai rangkaian.
- Pengujian file I/O memakai direktori sementara terisolasi. Skenario runtime terpilih pada seluruh 16 proyek utama juga telah diuji.
- Batas bukti: belum dilakukan perbandingan otomatis karakter-per-karakter terhadap seluruh blok Output; jalur input-edge tambahan masih perlu direview.
- Interpreter Python 3.12 tidak tersedia, sehingga kompatibilitas lintas versi belum terverifikasi langsung. Jangan menyebut modul FINAL sebelum gate ini dan review output ditutup.
- Rincian per batch dan batas interpretasi: docs/PYTHON_INTERMEDIATE_STATIC_AUDIT.md.


### Python Intermediate — handoff QA terbaru (2026-12-26)

- Authoring 16/16 topik selesai; audit struktur, editorial, dan semantik PASS untuk 192 learning nodes, 80 Formal Quiz (A/B/C/D = 20/20/20/20), dan Final Boss 20 soal (5/5/5/5).
- Seluruh 128 fenced Python code blocks dari Batch 01–08 telah dieksekusi pada Python 3.13.5 tanpa exception; snippet kontekstual dijalankan sebagai rangkaian sesuai dependensinya.
- Contoh kode/output telah ditinjau manual di seluruh batch. Namun, belum ada rekonsiliasi menyeluruh yang menghitung setiap blok Output atau automated character-by-character diff.
- Skenario runtime terpilih pada seluruh 16 proyek utama, termasuk kasus batas relevan yang tercantum di tabel uji, telah dijalankan. File I/O memakai direktori sementara.
- **Satu gate utama yang masih BLOCKED:** verifikasi langsung Python 3.12, karena interpreter tersebut tidak tersedia. Python 3.13.5 adalah satu-satunya runtime yang tersedia; jangan klaim kompatibilitas Python 3.12.
- Status tetap **DRAFT, belum FINAL**. Jangan mulai Python Advance sampai gate Python 3.12 ditutup atau pemilik menyetujui perubahan baseline secara eksplisit.
- Scope hanya kurikulum, materi, dan dokumentasi pada `preview`. Tidak ada perubahan editor/runtime produk, aplikasi, backend/database, Auth/MPIN, IDs, aktivasi/publikasi, enrollment/assignment/student release, CI/CD, deployment, atau merge.


## Python Intermediate — status audit terbaru (2026-12-26)

- Rekonsiliasi manual sumber-ke-output untuk seluruh delapan batch (Topik 01–16) telah selesai. Output terminal, sesi interaktif, dan isi file hasil program diperiksa terhadap kode; pseudocode, perintah terminal, dan ringkasan test runner dipisahkan dari output program.
- Ditemukan satu ketidaksesuaian transkrip pada capstone Topik 16: menu tidak ditampilkan ulang pada setiap iterasi dan jarak baris belum mencerminkan kode. Transkrip telah diperbaiki pada `docs/PYTHON_INTERMEDIATE_BATCH_08_TOPICS_15-16.md` (commit `6388c01fd7237b0b588cd1629e3c9163a996a8b4`).
- Tidak dilakukan automated character-by-character diff dan tidak dicantumkan angka total output yang cocok karena blok teks mencakup beberapa kategori berbeda. Jangan mengklaim semua kombinasi input atau semua jalur runtime telah diuji.
- Runtime terverifikasi: Python 3.13.5; 128/128 blok Python telah dieksekusi tanpa exception dan skenario terpilih pada 16 proyek utama lulus.
- Python 3.12 belum tersedia untuk uji langsung. Pemeriksaan interpreter terpasang melalui uv hanya menemukan Python 3.13.5; Docker juga tidak tersedia pada environment ini. Tidak menggunakan CI/CD untuk menutup keterbatasan tersebut.
- **Status modul tetap DRAFT, belum FINAL.** Gate tersisa: verifikasi kompatibilitas Python 3.12 pada environment yang menyediakan interpreter tersebut. Python Advance belum dimulai.


## Verifikasi statis kompatibilitas Python 3.12 — 2026-12-26

Seluruh delapan dokumen batch diambil ulang dari branch `preview`, lalu 128 fenced Python blocks dipindai untuk fitur sintaks dan API yang diketahui baru tersedia pada Python 3.13. Pemeriksaan mencakup antara lain:
- sintaks default parameter tipe pada generic function/class (PEP 696);
- `copy.replace()`, `compression.zstd`, `dbm.sqlite3`, dan `PythonFinalizationError`;
- `warnings.deprecated`, API typing baru `ReadOnly`/`TypeIs`/`NoDefault`, `math.fma()`, `asyncio.Queue.shutdown()`, `os.reload_environ()`, serta `pathlib.Path.info`.

**Hasil:** tidak ditemukan penggunaan fitur-fitur tersebut pada 128 blok. Import yang terdeteksi adalah modul standard library yang tersedia sebelum atau pada Python 3.12 (`csv`, `json`, `math`, `pathlib`, `random`, `unittest`) serta modul lokal yang dibuat dalam proyek latihan (`agenda_tools`, `kalkulasi`, `perpustakaan`, `salam_tools`).

**Batas pemeriksaan:** ini adalah pemindaian statis berbasis pola untuk fitur 3.13 yang dikenal, bukan bukti runtime Python 3.12 dan bukan audit menyeluruh seluruh API standard library. Pemeriksaan grammar Python 3.12 dan eksekusi interpreter 3.12 belum dapat dilakukan pada environment ini. Python 3.12 tidak terpasang; `uv python install 3.12 --offline` gagal karena paket interpreter tidak tersedia dalam cache dan jaringan dinonaktifkan. Docker juga tidak tersedia.

**Kesimpulan gate:** tidak ada indikasi statis yang ditemukan bahwa materi sengaja bergantung pada fitur Python 3.13, tetapi kompatibilitas Python 3.12 belum terbukti. Status Intermediate tetap **DRAFT** sampai seluruh kode diuji dengan interpreter Python 3.12 pada environment yang menyediakannya.


## Status penutupan Python Intermediate — 2026-12-26

- Pengguna melaporkan Python 3.12.7 terpasang dan pemeriksaan sintaks `compile()` berhasil.
- Runtime 128 blok sebelumnya diuji pada Python 3.13.5; jangan menyebutnya sebagai runtime Python 3.12.7.
- Uji runtime Python 3.12.7 tidak dilanjutkan atas keputusan pengguna. Tidak perlu mendesak atau meminta pengujian tambahan.
- Status: **DRAFT — materi dan audit statis selesai; verifikasi runtime Python 3.12.7 belum dikonfirmasi**.
- Tetap dalam cakupan kurikulum/dokumentasi. Tidak ada perubahan aplikasi, database, Auth/MPIN, CI/CD, deployment, atau merge.


## Python Advance — authoring dimulai (2026-12-26)

- Blueprint SMA: `docs/PYTHON_ADVANCE_16_TOPIC_BLUEPRINT.md` (16 topik).
- Delapan batch Topik 01–16 tersedia di `docs/PYTHON_ADVANCE_BATCH_01_TOPICS_01-02.md` hingga `docs/PYTHON_ADVANCE_BATCH_08_TOPICS_15-16.md`.
- Progress saat checkpoint ini: 16/16 topik, 192/192 learning nodes, 80/80 Formal Quiz, dan 20/20 Final Boss sudah ditulis.
- Tracker QA: `docs/PYTHON_ADVANCE_STATIC_AUDIT.md`. Authoring selesai; QA masih terbuka. Struktur 16 topik/192 nodes dan seluruh payload sudah dihitung; Formal Quiz keys A/B/C/D = 20/20/20/20; Final Boss 5/5/5/5. Lanjutkan review semantik/editorial, static syntax/import, dan runtime sebelum menyatakan FINAL.
- Python harus tetap teks biasa, copyable; pisahkan code dan output. Baseline Python 3.12+, standard library only.
- Cakupan tetap kurikulum/dokumentasi. Tidak ada module/topic IDs, runtime records, editor/runtime aplikasi, database, Auth/MPIN, aktivasi/publikasi, CI/CD, deployment, atau merge.


### Python Advance — latest handoff (2026-12-27)

- Authoring complete: 16/16 topics, 192 learning nodes, 16 four-field briefs, 16 main projects, 16 bonus missions, 16 A/B checks, 16 reflections, 80 Formal Quiz, and 20 Final Boss questions.
- Verified Formal Quiz answer-key distribution A/B/C/D = 20/20/20/20; Final Boss = 5/5/5/5. Assessment semantics reviewed. Batch 08 Topic 15 first quiz option order was normalized to A/B/C/D without changing its correct answer.
- Current audit: `docs/PYTHON_ADVANCE_STATIC_AUDIT.md`. Remaining non-runtime work: final editorial pass across all topics and static syntax/import verification. Runtime execution is not claimed; do not make optional runtime QA an automatic main-merge blocker absent a real compatibility failure or explicit release requirement.
- Scope remains Python curriculum and documentation only. No app, editor/runtime product, DB/Supabase, Auth/MPIN, CI/CD configuration, or deployment changes.

## 2026-12-27 — Curriculum runtime IDs and Admin visibility reconciliation

- Owner explicitly requested direct Supabase creation of the MIT App Inventor Advance module ID and completion/visibility of the curricula being worked on.
- Supabase generated module IDs: MIT App Inventor Advance **38**, Python Intermediate **39**, Python Advance **40**. All three module rows are inactive and currently have zero topic rows; do not describe them as runtime-complete or student-ready.
- Live database state: Python Beginner module 33 has 16 published topics; MIT App Inventor Beginner module 36 has 16 draft topics and is inactive; MIT App Inventor Intermediate module 37 has 16 published topics and is active. This live state supersedes older documentation snapshots that disagree about module 37.
- Updated `src/app/admin/lessons/page.tsx` on `preview` to include module titles matching `Python%` in Admin → Materi & Proyek. The existing `MIT App Inventor%` filter already includes module 38 after its row was created.
- No student enrollment, assignment, schedule, topic release, student progress, MPIN/Auth, CI/CD, Vercel setting, deployment, or merge was changed by this task.
- Remaining: import topic/content/assessment runtime records for module IDs 38–40 from canonical docs, verify module 36/37 assessment payloads and readiness, run exact-SHA CI/Playwright, and obtain separate release approval before student publication/access.




## Authoritative runtime activation update — 2026-12-27

This section supersedes earlier status snapshots in this file that described modules 36 and 38–40 as inactive/draft or described Python topic imports as outstanding.

| Module ID | Curriculum | Active | Topics | Published | Final Boss assessment |
|---:|---|---:|---:|---:|---:|
| 33 | Python Beginner | yes | 16 | 16 | Existing |
| 34 | Scratch Advance | yes | 16 | 16 | Existing |
| 36 | MIT App Inventor Beginner | yes | 16 | 16 | ID 7 — 20 questions |
| 37 | MIT App Inventor Intermediate | yes | 16 | 16 | ID 8 — 20 questions |
| 38 | MIT App Inventor Advance | yes | 16 | 16 | ID 9 — 20 questions |
| 39 | Python Intermediate | yes | 16 | 16 | ID 10 — 20 questions |
| 40 | Python Advance | yes | 16 | 16 | ID 11 — 20 questions |

Verified for modules 36, 38, 39, and 40: 16/16 topics each; 12 learning nodes/topic; five formal Quiz questions/topic; valid two-option A/B formative checks with feedback; four-field Project Briefs; Bonus Mission arrays; and review summaries. Formal Quiz keys are A/B/C/D = 20/20/20/20 per module. Final Boss keys are A/B/C/D = 5/5/5/5 per assessment. Python modules 39 and 40 now contain all 16 topics each and their Final Boss assessment records.

**Validation caveats remain explicit:** MIT App Inventor Editor/AI2 Companion/physical Android/APK execution has not been completed; these curricula are activated for a supervised pilot, not represented as device-runtime validated. Python Intermediate has 128/128 code blocks and selected project/runtime cases verified on Python 3.13.5; the owner reports Python 3.12.7 syntax compilation succeeded, but a full Python 3.12 runtime suite is not claimed. Python Advance structural/assessment checks are complete, while full syntax/runtime code QA remains open. Do not hide these caveats or automatically make the outstanding Python 3.12 local runtime check a deployment blocker without a real compatibility failure or a policy requirement.

No student enrollment/assignment/schedule rows were created or changed in this activation pass. Student access remains subject to the existing assignment and release gates. Admin → Materi & Proyek source already includes Python-prefixed modules and MIT App Inventor modules; this is source-level visibility only until the automatically queued Preview deployment is READY and tested with an authenticated Admin session. No merge to main or manual/production deployment was performed. Git integration automatically queued a Preview deployment for the updated preview commit; it is not yet READY.


## 2026-12-29 — Admin navigation and staff session refresh

- Fixed the Admin Pengguna active-state mismatch: the menu route `/admin/users` redirects to the canonical `/admin/students` route, so the navigation item now explicitly matches that canonical route and its descendants. Beranda remains active only at the exact `/admin` route.
- Added route-resolution unit coverage and an authenticated Playwright assertion that clicks Pengguna, follows the redirect, and checks `aria-current`.
- Added a persistent Supabase browser-client subscription to the Admin and Tutor workspace shells. This keeps the cookie-backed browser client alive after the transient login form unmounts, allowing Supabase JS's built-in foreground `autoRefreshToken` process to continue. No custom sign-out timer or forced refresh loop was added.
- Added a unit test for the workspace session subscription lifecycle.
- No database, Supabase Auth settings, user/session records, MPIN, secrets, or Production deployment were changed. The keepalive does not override Supabase's configured inactivity or maximum-session limits; those settings are not exposed by the connected project-inspection tool.
- Verification is pending on the exact Preview commit; authenticated E2E must use the configured dummy accounts and the isolated Preview URL, never Production.


## Admin Production QA Batch 1 — 2027-01-01

- Scope: /admin/schedule, /admin/students, Billing → Tariffs, Operations overview/Meetings, Certificates, and Reports.
- Root cause confirmed in application query code: Tutor aktif counted active tutor_student_assignments rows (6), not unique tutor_id values (2). Total sesi counted every meetings row (549), while the Meetings list filters deleted_at IS NULL (542); seven soft-deleted sessions caused the mismatch.
- Changes normalize repeated Kelas prefixes at render time, remove literal escaped newline text from schedule fields, scroll/focus the edit form, remove duplicate header logout, align Operations KPI query scopes, and improve responsive layout/filter controls.
- No database/schema/migration/RLS/RPC/Auth/MPIN/secrets/environment mutation. Work remains on preview; no Production deploy or merge.
- Verification must be reported against the exact final Preview commit, including typecheck, unit tests, Next production build, push E2E, PR gate, and Vercel Preview READY.


## Admin schedule cookie-session recovery — 2027-01-01

- Root cause: ScheduleCalendar.submit() used plain fetch() for POST and PATCH, while schedule deletion already used fetchWithAdminSessionRecovery. A stale SSR auth cookie therefore surfaced the endpoint's 401 without the existing browser refresh/retry path.
- Updated the shared helper with a module-scoped single-flight refresh lock and one retry maximum. It leaves 403 and all non-401 responses untouched; if refresh fails, the original 401 is returned.
- Admin schedule create/update/archive now use the helper. The Admin shell already mounts WorkspaceSessionKeeper, which keeps Supabase's browser client subscribed; Supabase's own auth client handles cross-tab session broadcasts and cookie persistence. No Bearer token is cached or sent by the schedule UI.
- Added tab-scoped schedule draft persistence in sessionStorage, keyed by month + edit/create target. Failed auth recovery preserves the draft; successful save and explicit cancel clear it.
- Endpoint auth/validation was audited and left unchanged: requireAdmin() returns 401 for no valid user and 403 for an authenticated non-Admin; same-origin and payload checks remain server-side.
- Additional direct-fetch Admin mutations were found in student/tutor management, billing, assignments, attendance/lifecycle, reports, lesson editing/release, certificate signature, and password controls. They are outside this schedule-only patch and were not modified. The overview schedule archive action was aligned with the shared helper because it calls the same schedule DELETE endpoint.
- No DB/schema/migration/RLS/RPC/secret/environment/Production changes. Preview-only; PR required; no merge or Production deployment.
