# Curriculum Completion Runbook — Bits2Bytes v6

**Status:** Active execution brief for the curriculum / Lesson Engine completion work  
**Last updated:** 2026-12-16  
**Repository:** `soKrizpy/b2b-v6`  
**Execution branch:** `preview` only  
**Primary authority:** [CURRICULUM_AUTHORITY.md](CURRICULUM_AUTHORITY.md)

> This runbook is maintained and executed by ChatGPT/GAS as the curriculum owner under the project owner's instruction dated 2026-12-25. Other agents may assist, but the current ownership and boundaries in `docs/AI_AGENT_RESPONSIBILITIES.md` take precedence. This is an execution checklist, not permission to perform an unapproved Production release.

## 1. Mission and definition of done

Finish the existing Scratch Beginner curriculum experience end to end, from a student's first released topic through the Final Boss, while preserving the verified curriculum data and student history.

The work is complete only when:
1. All 16 existing topics render in the correct order and their existing content is preserved.
2. The six-stage student workflow behaves correctly and persists/resumes reliably.
3. Tutor release/report actions and student task submission follow the current owner-approved rules.
4. Formal Quiz feedback, answer validation, scoring, attempts, snapshots, and best score work end to end.
5. Topic completion, module progress, Quest Map states, and Final Boss unlock are consistent.
6. Regression tests cover the important rules, CI passes on the exact final Preview commit, and browser verification records the tested routes and outcomes.
7. Documentation and handoff notes are updated with actual evidence, not assumptions.

Do not mark a section complete based only on a successful build, static code inspection, or a page that merely renders.

## 2. Non-negotiable curriculum authority

Read this file first, then read:
- `AGENTS.md`
- `README.md`
- `docs/CURRICULUM_AUTHORITY.md`
- `docs/AI_AGENT_RESPONSIBILITIES.md`
- `docs/LESSON_ENGINE_CONTRACT.md`
- `docs/v6/TESTING_AND_E2E_POLICY.md`
- `docs/DECISION_LOG.md` (latest dated owner decisions only; older entries may be historical)

The only active curriculum is:

| Item | Authoritative value |
|---|---|
| Curriculum | Scratch Beginner — 16 Topik |
| Supabase module ID | `29` |
| Audience | Kelas kecil, termasuk kelas 1 SD |
| Meetings | Exactly 16 topics = 16 learning meetings |
| Topics | 16 existing published topic records |
| Learning nodes | 12 per topic |
| Formal Quiz | 5 questions per topic, 4 options each |
| Final Boss | 20 questions |

Rules:
- The existing Supabase module 29 records are the runtime source of truth.
- Preserve topic IDs, `order_index`, `engine_topic_id`, titles, lesson nodes, quiz question text/options/answer keys/explanations, challenge content, Final Boss content, assignments, and student progress.
- Display topic numbers as 1–16 (`order_index + 1`); do not renumber database rows.
- Do not recreate old modules or import old JSON/drafts. Scratch Intermediate and Scratch Advance are out of scope.
- Do not use old module 11 / “Begin to Scratch” statements as current runtime rules.
- Never fabricate missing curriculum content. Report discrepancies and ask the owner before changing authoritative content.

## 3. Student learning model

### Six workflow stages

Every topic follows these six stages, in this order:

1. **Brief** — mission, goal, and expected outcome.
2. **Materi** — explain and demonstrate the topic using the stored learning content.
3. **Latihan** — guided practice and code-building.
4. **Cek** — formative understanding check. This is not the formal five-question Quiz and must not create a formal Quiz attempt.
5. **Tantangan** — optional extension. The student may skip it where the current implementation supports skipping.
6. **Kirim Tugas** — submit the main project evidence required for the formal Quiz gate.

Important distinctions:
- Six workflow stages are not the same as 12 authored learning nodes.
- The 12 database learning nodes are content. The renderer may combine those nodes with workflow navigation steps; do not change node counts to match the UI step count.
- Stage completion, current material/slide position, topic evaluation completion, and module completion are separate metrics. Never derive stage progress from a slide index.

### Student / Tutor responsibilities

- Tutor/Admin controls when a topic is released to a student. A locked topic must not become accessible by changing only the client URL.
- Students can resume persisted work.
- Student project submission is separate from the Tutor's session report.
- A Tutor may submit a valid session report without waiting for a student project submission. Do not reintroduce the obsolete rule that project submission blocks Tutor report submission.
- The formal Quiz remains gated by both a submitted main project for that topic and a valid submitted Tutor session report, as enforced by the current operational Quiz implementation.
- Tutor report criteria and positive Tutor note must remain consistent with the current approved report UI/data contract. Do not invent or rename criteria without owner approval.

## 4. Formal Quiz contract

For each topic:
- Exactly 5 questions.
- Exactly 4 options per question.
- Answer key is zero-based and must be within 0–3.
- Each question has an explanation.
- Questions are presented one at a time.
- Maximum 2 attempts per student/topic.
- Feedback and scoring are server-authoritative. Never trust a client-supplied correct answer, score, explanation, or completion flag.
- Persist selected answers and feedback in the correct sequence. Refreshing/reopening the page must resume safely.
- On completion, persist an immutable attempt snapshot containing the question wording, options, answer key/appropriate historical explanation data as defined by the current schema, score, and attempt number.
- Preserve completed attempts and their snapshots even if an Admin later edits the published Quiz.
- Best score is the maximum score across the student's completed attempts.
- Do not invent a pass threshold. Topic completion must follow the current owner-approved completion rule, not an assumed pass mark.

### Quiz content revision safety

The current v6 invariant is:
- An unfinished attempt must never mix content from different Quiz revisions.
- If the published `topics.lesson_content.quiz` changes during an unfinished attempt, only that unfinished progress is reset to question 1 and its answers/feedback are cleared.
- The database trigger and operational feedback/scoring RPCs must serialize using the same student/topic advisory transaction lock.
- Completed attempts and immutable snapshots are never reset or rewritten.
- Signed feedback tokens include a fingerprint of the exact Quiz content. A stale browser tab must not submit against a newer Quiz revision.
- Keep the database trigger, lock synchronization, server validation, and client-side stale-feedback check as complementary protections.

Migration currently documented for this invariant:
`supabase/migrations/20261216150000_reset_quiz_progress_on_content_change.sql`

Regression file:
`supabase/tests/lesson_engine_operational_smoke.sql`

Do not remove or weaken these safeguards.

## 5. Current known blocker — reproduce before changing code

**Status (2026-12-16, Claude):** Root cause reproduced and fixed in the `preview` branch. See "Quiz save blocker — evidence" at the end of this section. Browser E2E evidence still required before release.

A real authenticated Preview browser session was inspected on 2026-12-16 at:

`/student/lessons/146/quiz`

The page showed:
- 5 questions completed;
- 2 of 2 attempts remaining (0 used);
- a **Selesaikan Kuis** button;
- after the student completed the five questions, the UI displayed **“Jawaban Quiz belum dapat disimpan.”**

The API route currently maps an unclassified RPC error to HTTP 503 with that message:
`src/app/api/student/lessons/[topicId]/quiz/attempts/route.ts`

This is an observed symptom, not a proven root cause. Claude must:
1. Reproduce with the same eligible student/topic state in Preview, without changing real student progress unnecessarily. Prefer a disposable test student/topic fixture or approved smoke environment.
2. Capture the HTTP status and sanitized server/RPC error details. Never expose service-role keys, secrets, tokens, or personal student data in logs or the report.
3. Identify which RPC is selected by the active feature flag and confirm that RPC exists in the existing Supabase project with the expected signature and grants.
4. Check all Quiz gates and progress invariants: published/released topic, submitted main project, valid Tutor report, five sequential feedback rows, current Quiz fingerprint, attempt limit, and advisory-lock behavior.
5. Determine whether the failure is caused by RPC logic, schema mismatch, feature-flag selection, missing progress, stale client state/token, RLS/grants, or snapshot persistence. Do not guess.
6. Fix the underlying cause with the smallest coherent change and regression coverage.
7. Verify that a successful submission creates exactly one attempt and immutable snapshot, returns the score/best score, and updates the UI. Verify duplicate/replayed submissions cannot create an extra attempt.
8. Verify the failure path returns an actionable safe message and does not silently discard answers.

Do not “fix” this by hiding the error, marking the quiz complete in the browser, bypassing the Quiz gates, weakening server validation, or directly editing a student's score/progress.

## 6. Topic completion and module progress

Audit the actual current implementation and make it match the owner-approved rules:
- A topic is not complete merely because the student reached the last slide.
- The six workflow stages and the formal evaluation state must be represented separately.
- Formal Quiz completion means the student has used the permitted two attempts / completed the required Quiz flow; do not invent a score threshold.
- Reopening a completed topic must preserve historical completion and attempt records.
- Quest Map must represent exactly the 16 topics in active module 29, in database order, with correct locked/available/in-progress/completed state.
- Dashboard and Quest Map module percentage must be calculated only from the active module's 16 topics, not from all historical/assigned modules.
- Topic display labels are 1–16; database `order_index` remains unchanged.

If source code and database behavior disagree, identify the exact mismatch and repair the authoritative path. Do not patch only the displayed percentage or status label.

## 7. Final Boss

- Final Boss becomes available automatically only when all 16 topics in module 29 satisfy the authoritative completed state.
- It contains exactly 20 questions.
- Keep the difficulty appropriate for Scratch Beginner / young learners.
- Its questions, options, answer keys, and explanations must come from the current authoritative assessment data.
- Verify locked state before all topics complete and unlocked state after all 16 are complete.
- Verify the Final Boss attempt/result is persisted and does not alter topic Quiz history.
- Do not change Final Boss content or assessment policy without owner approval.

## 8. Required implementation and test workflow

### Phase A — Read-only audit
- Inspect current `preview` HEAD and working tree/remote state.
- Read the relevant route, server actions, components, service functions, SQL functions, migrations, policies, and tests.
- Inspect existing database schema/data read-only where needed.
- Produce a concise gap list with file paths and evidence before broad changes.
- Distinguish verified behavior, code-only assumptions, and untested behavior.

### Phase B — Repair in coherent groups
- Fix the root cause, not only the symptom.
- Keep server-side authorization, validation, and database invariants authoritative.
- Add unit tests for pure logic and integration/smoke tests for database behavior.
- Add browser/E2E coverage for the actual student journey.
- Preserve all unrelated UI and curriculum content.
- Group related changes into one coherent Preview update; avoid repeated builds/deployments.

### Phase C — Verification
Run the checks required by `docs/v6/TESTING_AND_E2E_POLICY.md`, including applicable:
- TypeScript/typecheck;
- lint;
- unit tests;
- database operational smoke tests against a disposable/approved test setup;
- Playwright/E2E for Student, Tutor, and Admin critical paths;
- production build / CI checks where required.

Browser verification must cover at least:
1. Student sees exactly 16 topics in the active Quest Map.
2. Locked topic is inaccessible before release; released topic is accessible.
3. Student can enter, navigate, refresh, and resume a topic.
4. Cek does not consume a formal Quiz attempt.
5. Tantangan is optional and behaves as specified.
6. Student can submit the main task.
7. Tutor can submit a valid report independently of project submission.
8. Quiz is unavailable until both approved gates are met.
9. Quiz feedback is correct for correct and incorrect answers.
10. Quiz resumes correctly after refresh.
11. Completing Quiz attempt 1 persists its score and immutable snapshot.
12. Attempt 2 works; a third attempt is rejected.
13. Best score is correct even if attempt 2 is lower.
14. Editing Quiz content resets only unfinished progress; completed snapshots remain unchanged.
15. Topic completion and Quest Map state update correctly.
16. Final Boss remains locked before all 16 topics are complete and unlocks afterward.
17. Final Boss has exactly 20 questions and persists its result.
18. No unrelated student's progress/history is modified.

For every test, record the student/test fixture, topic ID, exact route, expected result, actual result, and evidence (test name/run or sanitized response). Do not use a real student's account for destructive/reset tests.

### Phase D — Documentation and handoff
Update as applicable:
- `docs/CURRICULUM_AUTHORITY.md` only when an owner-approved curriculum decision changes;
- this runbook with actual implementation status and test evidence;
- `docs/AI_HANDOFF.md` with current blockers, commits, migrations, and Preview status;
- `README.md` with links to current authority/runbook;
- `docs/DECISION_LOG.md` for new owner decisions.

Do not rewrite historical decisions; append a dated entry and mark superseded rules clearly.

## 9. Data, security, and release boundaries

- Work on `preview` only.
- Do not merge to `main`, deploy Production, or change the production alias/domain without fresh explicit owner approval.
- Keep the existing Vercel project `bits2bytes`, production URL `https://bits2bytes.vercel.app`, and Supabase project `enfqoofluceqrlcjemfu`.
- Never create or relink a replacement Vercel/Supabase project.
- Do not change Auth/MPIN, environment variables/secrets, roles, or unrelated infrastructure.
- Do not mutate curriculum content, topic identities/order, Final Boss content, real student progress, completed attempts, reports, assignments, or production data without explicit owner approval for that specific change.
- A migration that changes schema/RPC/trigger behavior requires review and the approval required by `AGENTS.md`. The existing approved Quiz consistency migration is not blanket approval for unrelated migrations.
- Do not run destructive smoke tests against real student records.
- Do not expose secrets or personal student information in logs, commits, documentation, or screenshots.
- Google AI Studio is UI/UX-only. It must stop and report a blocker if a request requires backend/database/security work.

## 10. Required completion report from Claude

At the end, provide a concise evidence-based report with:

1. **Status:** Done / Partially done / Blocked.
2. **Curriculum integrity:** confirmation of module 29, 16 topics, 12 nodes/topic, 5 Quiz questions/topic, 20 Final Boss questions; state how each was verified.
3. **Fixed issues:** root cause, exact files/migrations changed, and why the fix is safe.
4. **Tests:** exact commands/test names, pass/fail/skip counts, CI run URL/ID, and Preview deployment commit/status.
5. **Browser journey:** each of the 18 checks above marked PASS/FAIL/BLOCKED with evidence.
6. **Data impact:** explicitly state whether any live rows or student progress were changed. If yes, identify exactly what and cite the owner's approval.
7. **Outstanding blockers:** no vague “needs more testing”; name the missing test, route, RPC, permission, or evidence.
8. **Release recommendation:** whether the exact Preview commit is ready for owner review. Do not merge or deploy Production.

## 11. Completion checklist

- [ ] Read all authority and agent-responsibility documents.
- [ ] Confirm current Preview HEAD and module 29 integrity.
- [ ] Audit all 16 topic identities/order/content without rewriting them.
- [ ] Verify six workflow stages and resume/persistence.
- [ ] Verify Tutor release and independent report submission.
- [ ] Verify project submission and both Quiz gates.
- [ ] Reproduce and fix the current Quiz save failure.
- [ ] Verify sequential feedback and server-authoritative answer checking.
- [ ] Verify two attempts, score, best score, and immutable snapshots.
- [ ] Verify quiz-revision reset/locking regression.
- [ ] Verify topic completion and 16-topic module progress.
- [ ] Verify Final Boss 20-question lock/unlock/result.
- [ ] Run tests and CI on the exact Preview commit.
- [ ] Complete authenticated browser QA and record evidence.
- [ ] Update this runbook, README, and AI handoff.
- [ ] Stop before merge/Production deployment and request owner approval.

**Final rule:** Do not report “curriculum complete” until the end-to-end student journey has passed with evidence. A green build alone is not completion.

### Quiz save blocker — evidence (2026-12-16)

Root cause (verified, not guessed):
- Topic 146, student `2be67fe5…` (real account, values abbreviated): attempt 1 was saved correctly at 09:40:02 (one attempt row, score 40, one immutable snapshot with 5 questions, progress completed). Attempt 2 progress was created at 09:40:03 with `idx=0, answers=[]`.
- A second submit for the attempt-2 slot is rejected by `lesson_engine_submit_quiz_attempt` with SQLSTATE `42501` "All five Quiz questions must be answered sequentially before submission" (reproduced read-only inside a rolled-back transaction).
- The attempts route mapped every unclassified RPC error to HTTP 503 "Jawaban Quiz belum dapat disimpan.", and the client kept the stale page state (0 used) after the failure. The user therefore saw a misleading failure although attempt 1 was stored.
- Secondary defect found while typechecking: `getStudentQuizData` did not return `quizFingerprint`, so feedback-token verification compared against `undefined`. `tsc --noEmit` failed on `preview` HEAD (`src/lib/lesson-engine/quiz.ts`).

Fix (no migration, no data changes, no auth/secret/env changes):
- `src/lib/lesson-engine/quiz-submit-error.ts` (new, with unit tests): maps RPC failures to actionable responses. Sequential/already-processed submits return 409 with "Muat ulang halaman…"; attempt-limit and gate errors keep their meaning; unknown errors stay 503 without internals.
- `src/app/api/student/lessons/[topicId]/quiz/attempts/route.ts`: uses the mapper; logs only a truncated RPC message.
- `src/app/student/lessons/[topicId]/quiz/quiz-runner.tsx`: submit lock (no double-submit before re-render); on any failed submit the page reloads server state (`router.refresh()`), so a saved attempt is shown instead of a stale view.
- `src/lib/lesson-engine/quiz.ts`: returns `quizFingerprint` (server-side only; the page still forwards explicit fields only).

Database evidence (read-only or rolled back; no persistent change):
- Probe A: attempt-2 slot submit with five answers while progress was empty → `42501 All five Quiz questions must be answered sequentially…` (reproduces the user-visible failure).
- Probe B (transaction rolled back, real student account — NOT a disposable fixture, see outstanding blockers): attempt 2 succeeds (`attemptNumber 2`, `score 40`, `bestScore 40`), creates exactly one snapshot, and a third attempt is rejected with `P0001 Maximum of two Quiz attempts reached`. Post-probe check confirmed attempts=1 and progress unchanged.

Verification run locally (sandbox, commit pending push):
- `npx tsc --noEmit`: PASS (exit 0; was failing on preview HEAD before the fingerprint fix).
- `npx vitest run`: PASS — 99 files, 530 tests (includes 4 new quiz-submit-error tests).
- `npx next build`: PASS (exit 0; compiled all routes in the sandbox).
- `npx playwright install chromium`: BLOCKED — browser download host is not in the sandbox network allowlist, so no browser E2E was run here.

Still required before release: GitHub Actions `validate`/`e2e` results for the exact pushed commit, and authenticated browser QA for the 18 checks in section 8, using a disposable test student/topic fixture.

