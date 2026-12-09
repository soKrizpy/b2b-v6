# Begin to Scratch — Content Quality Audit (2026-12-02)

## Scope and safety

- Repository: `soKrizpy/bits2bytes-v5`, branch `preview`.
- Supabase project: existing project `enfqoofluceqrlcjemfu`.
- Curriculum: module 11, 16 selected topics (IDs 28, 29, 30, 35–41, 172–177).
- This was a read-only audit. No primary lesson content, quiz data, assignments, student records, or production configuration was changed.
- Counts below were queried directly from `public.topics.lesson_content`.

## Executive result

All 16 topics have a non-empty learning path, one challenge payload, and exactly five formal Quiz questions. All 80 Quiz questions have four options and a valid `answer_index` in the range 0–3.

The content is not yet consistent enough for a clean student experience:

1. Topics 1–10 (IDs 28–41) use an older 10-node structure. Seven nodes per topic have identical `content` and `explanation` fields (70 duplicated pairs total).
2. Topics 1–10 each contain two code nodes whose code payloads are identical. The current renderer hides the second repeated code snippet, but the underlying lesson still has duplicate code records.
3. Topics 1–10 each contain a `practice` node titled `Cek Pemahaman`. It contains a question, four options, and a `correctOption` field. This is not a formal Quiz question; it is an embedded formative check currently grouped with Practice by the renderer. It should be mapped to the Check stage, with the answer key never sent to the student.
4. Topics 1–10 contain legacy references in their learning-path text to “5 quiz topik” and a “tryout proyek pada bagian Challenge”. This conflicts with the approved Lesson Engine flow where the formal Quiz is a separate route after tutor report submission, and Challenge is optional.
5. Topics 11–16 (IDs 172–177) use a newer 12-node structure: 4–5 lesson nodes, 1–2 code nodes, 5 practice nodes, and 1 challenge node. No exact content/explanation duplicates or legacy Quiz/tryout references were found by the audit checks.

## Per-topic structural metrics

| Topic ID | Topic | Nodes | Lesson | Code | Practice | Challenge node | Duplicate content/explanation | Legacy refs |
|---:|---|---:|---:|---:|---:|---:|---:|---:|
| 28 | Topik 1 - Kucing Berjalan | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 29 | Topik 2 - Kartu Digital | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 30 | Topik 3 - Membuat Buku Cerita | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 35 | Topik 4 - Mini Konser | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 36 | Topik 5 - Butterfly | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 37 | Topik 6 - Star Shower | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 38 | Topik 7 - Animasi Intro | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 39 | Topik 8 - Membuat Labirin | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 40 | Topik 9 - Tebak Gambar | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 41 | Topik 10 - Catch the Apple | 10 | 7 | 2 | 1 | 0 | 7 | 1 |
| 172 | Broadcast: Mengatur Pergantian Adegan | 12 | 4 | 2 | 5 | 1 | 0 | 0 |
| 173 | Game Hindari Rintangan: Kontrol dan Tabrakan | 12 | 4 | 2 | 5 | 1 | 0 | 0 |
| 174 | Skor, Nyawa, dan Timer: Mengelola Status Game | 12 | 4 | 2 | 5 | 1 | 0 | 0 |
| 175 | Level dan Tingkat Kesulitan: Membuat Progres Game | 12 | 5 | 1 | 5 | 1 | 0 | 0 |
| 176 | Efek Suara dan Umpan Balik Game | 12 | 4 | 2 | 5 | 1 | 0 | 0 |
| 177 | Final Project: Game Scratch dengan Aturan Lengkap | 12 | 4 | 2 | 5 | 1 | 0 | 0 |

All 16 topics have titles and non-empty node content. All code nodes inspected by the structural query have a non-empty code payload.

## Formal Quiz integrity

| Check | Result |
|---|---:|
| Topics audited | 16 |
| Formal Quiz questions | 80 / 80 |
| Questions with exactly 4 options | 80 / 80 |
| Questions with valid answer_index (0–3) | 80 / 80 |
| Missing question text | 0 |

The Quiz payload is stored separately at `lesson_content.quiz`; it must remain separate from the formative `practice`/Check content. The student response must continue to strip answer keys before rendering.

## Renderer implications

Current `workspace.tsx` behavior:
- Materials renders nodes with type `lesson`.
- Practice renders nodes with type `code` and `practice`.
- Check currently renders generic reflection prompts only.
- Therefore the legacy `practice:Cek Pemahaman` node in topics 1–10 is displayed under Practice rather than Check.
- The current renderer already suppresses identical `content`/`explanation` text, hides generic repeated practice-guide explanations, removes the repeated generic tail in `Tujuan dan Konsep Inti`, deduplicates identical code snippets, and rewrites the outdated final checklist sentence at render time.

Recommended safe renderer adjustment:
1. Separate the formative node titled `Cek Pemahaman` from Practice and render its prompt/options inside the Check stage.
2. Keep `correctOption` stripped from the student payload and do not score this formative check as the formal Quiz.
3. Keep formal Quiz access gated by submitted project evidence plus submitted tutor report.
4. Do not change primary JSON lesson content until a separate content migration/draft review is approved.

## Data-quality risks to resolve before student rollout

- **Legacy instruction conflict:** replace the old “quiz/tryout” final checklist text with the approved flow in a future reviewed content revision, not by editing the primary table during this audit.
- **Duplicate explanation payloads:** for topics 1–10, preserve the more specific field and remove the duplicate in a draft revision after comparing complete strings; do not assume all duplicates are semantically disposable.
- **Duplicate code payloads:** the two code nodes have identical code in topics 1–10. Keep one canonical code sample and make the other node a genuinely distinct walkthrough only after subject review.
- **Content model normalization:** document a canonical node schema for the older 10-node and newer 12-node lessons so future curricula do not mix formative questions into Practice.

## Follow-up work

- Add renderer-level tests for old and new node shapes, formative Check extraction, duplicate text/code handling, and answer-key stripping.
- Continue the remaining Lesson Engine, student/tutor, Quiz/Parent Hub, security/regression, and migration-readiness audits.
- Keep all work on `preview`; do not merge to `main`, alter Production, or replace primary tables without explicit approval.

## Evidence limits

This audit validates structure and selected text patterns using database queries. It is not a full pedagogical review of all 16 lessons, all challenge instructions, image/media assets, or every individual Quiz question's conceptual correctness. Those require a dedicated content review.


## Renderer correction after audit — 2026-12-02

- Updated `src/app/student/lessons/[topicId]/workspace.tsx` on `preview`, commit `95843255194298ef0c51a5f0c78c81db45bbc41f`.
- Formative nodes with titles `Cek Pemahaman` or `Pemeriksaan Pemahaman` are now excluded from the Practice node list and rendered inside the Check stage.
- The existing server-side sanitization still removes `correctOption`; this remains an unscored formative check and does not unlock or replace the formal Quiz.
- GitHub file read-back confirms both the extraction and Check-stage rendering are present.
- CI status currently reports a Vercel check failure whose target is the deployment build-rate-limit page. This is a quota/rate-limit block, not evidence of a TypeScript or application build failure. No successful build/test result is claimed for this commit.


## Student–Tutor integration audit — 2026-12-02

Read-only source review covered student progress/submission/Quiz APIs, tutor report save/submit APIs, and the student/tutor data-access helpers.

### Confirmed safeguards

- Student APIs require the student role, same-origin request metadata, bounded JSON bodies, and a topic release check.
- Tutor APIs require the teacher role and verify that the meeting belongs to that tutor and that the student is assigned to the meeting.
- Project submission is one row per student/topic and immutable after first submission; an identical retry is idempotent.
- Tutor report is one row per meeting/student. Saving a report writes `draft`; submitting it requires project evidence and changes it to `submitted`.
- Student Quiz payload is only returned when the topic is released, project evidence exists, and a submitted report exists for the same student/topic. The database RPC independently rechecks the gate and computes the score.
- The UI's inaccurate promise that a submitted project could still be edited was corrected in commit `abfafb427ea106147efe6e9a067e3b550bdd6a28`.

### Issue found and corrected

The submission API originally required Brief, Materials, Practice, and Check to be completed, but did not require the optional Challenge stage to have an explicit `completed` or `skipped` decision. The UI navigation did require that decision, so a direct API call could bypass the intended stage sequence.

- Corrected in commit `6560c85faeb65d6bc3543b86957df66086c0b8ac`.
- The API now accepts either Challenge `completed` or `skipped` before project submission, and rejects submission when no Challenge decision is recorded.
- This keeps Challenge optional while preserving a consistent, auditable stage sequence.

### Remaining review items

- Tutor report fields are currently all optional in the UI and database. A blank draft can technically be submitted and satisfy the Quiz report gate. Define the minimum required report content with the owner before imposing new validation; no new business rule was invented in this audit.
- Tutor report update/submit operations should be verified to distinguish an actual updated row from a zero-row update if meeting ownership changes after a report was first created.
- A successful automated test/build result is not available for the latest commits because the Vercel status check currently points to the deployment build-rate-limit page. This is not a successful build, and it is not evidence of a code compilation failure either.
- Current test-table counts at the time of this audit: 16 release events, 6 stage-progress rows, 1 project submission, 0 tutor reports, 0 Quiz attempts, and 0 Quiz snapshots. The progress/submission rows are retained test data; no cleanup was performed.


## Quiz and Parent Hub audit — 2026-12-02

- Verified all 16 topics have exactly five formal Quiz questions, each with four options and a valid answer index (80/80).
- Student Quiz data helper checks the student's durable release, submitted project, and submitted report for the same student/topic before returning the questions.
- Before submission, the student payload contains question text and options only. Correct answer indexes and explanations are returned only from the persisted attempt snapshot after the database RPC accepts and scores the attempt.
- Quiz API validates exactly five answer indexes (0–3), delegates scoring and two-attempt enforcement to the database RPC, then reads the immutable snapshot.
- Quiz UI supports answer review before submit, a second attempt when available, and retains both scores. Parent Hub displays the maximum score, both attempt scores, and a reopen-material link.
- Corrected an outdated Tutor success message that implied the database Quiz gate was not yet active. It now tells the Tutor that the report prerequisite for Quiz access has been met. Commit: `4bf7f5c8e4dc034957052a79867223e2d7a411f8`.

No new Quiz or Parent Hub defect was confirmed by this source review. Full browser acceptance and automated regression/build results remain outstanding.


## Security and regression audit — 2026-12-02

### Database boundary checks (live Supabase metadata)

- All six `stage3_test_*` tables have RLS enabled.
- No RLS policies exist on these six tables. Direct anon/authenticated table access is additionally revoked; grants are limited to `service_role` and database owner `postgres`.
- The Quiz RPC `stage3_test_submit_quiz_attempt(uuid,bigint,jsonb)` is SECURITY DEFINER, owned by `postgres`, with fixed `search_path = pg_catalog, public`.
- Runtime privilege check: `anon EXECUTE = false`, `authenticated EXECUTE = false`, `service_role EXECUTE = true`.
- Quiz attempt and snapshot mutation triggers exist. Prior transactional smoke test confirmed attempt UPDATE is rejected.
- Student lesson sanitization recursively removes answer-bearing keys. Recursive key inventory over all 16 lesson learning paths found only `correctOption`; it is covered by the sanitizer.
- No direct student/tutor table grants or permissive RLS policies were found for the isolated Stage 3 test tables.

### API boundary review

- Student write endpoints require the Student role, explicit same-origin Origin, JSON content type, and bounded streamed JSON bodies.
- Tutor report endpoints require the Tutor role, explicit same-origin Origin, bounded JSON for draft saves, and verify meeting ownership plus student attendance before reading/writing report details.
- Student project submission validates URL protocol, text lengths, stage prerequisites, and idempotent/immutable first submission.
- Quiz API validates exactly five answer indexes (0–3); the database RPC revalidates release, published topic, submitted project, submitted tutor report, quiz shape, attempt cap, and server-side scoring.

### Defect found and fixed

Tutor draft-save and report-submit endpoints previously returned HTTP 200 after an UPDATE that affected zero rows (for example, if a report row's `tutor_id` no longer matched the currently assigned Tutor). This could falsely tell a Tutor that a draft or report was saved/submitted.

- Draft save now requests the updated/inserted row and returns HTTP 409 when no row was affected.
- Report submit now requests the updated row and returns HTTP 409 when no row was affected.
- Source changes: `2a1765090857dcd2ac5efeb7ef5c8d29a1272df0` and `f817af44114b4e3bf9bce094413727ad341a7e17`.
- GitHub read-back confirmed both zero-row guards are present.

### Open security/product decisions (not changed)

- Report content fields remain optional; the owner has not yet approved minimum required fields. The Quiz gate checks submitted report status and timestamp, not semantic completeness. Do not add mandatory fields without the owner's decision.
- When a meeting is reassigned to another Tutor, the current detail helper can display an existing report authored by the previous Tutor, while update/submit writes are constrained by current `tutor_id`. The new zero-row guard prevents false success, but report ownership transfer/visibility needs an explicit policy decision.
- Release events include the manual Joni preview release and preserve read access. Admin-release authorization/audit workflow should be defined before general rollout.

### Verification limits

- Live metadata inspection and source read-back were completed. No new test rows were inserted and no production records were changed during this audit.
- No successful build/typecheck or full automated regression result is available for the latest commits because Vercel status is still blocked by deployment build-rate limit; no GitHub Actions push run was returned for the audit commit.
- Stage 3 remains at 50% until build/test evidence and owner browser acceptance are completed.


## Primary-table migration readiness — 2026-12-02 (design only)

This section compares live primary-table metadata with the isolated test-table schemas. It does not perform a migration, insert into primary tables, rename tables, or change application table routing.

### Mapping assessment

| Stage 3 test table | Existing primary candidate | Assessment |
|---|---|---|
| `stage3_test_student_topic_stage_progress` | `student_topic_stage_progress` | Same natural key `(student_id, topic_id, stage_key)`, but test schema permits `in_progress` and nullable `completed_at`; primary permits only `completed/skipped` and requires `completed_at`. Direct copy is unsafe. Keep in-progress state in `student_lesson_progress` or approve a primary schema extension before cutover. |
| `stage3_test_student_topic_submissions` | No safe equivalent | `challenge_submissions` is tied to `challenge_id` and has review workflow/status semantics. It must not be reused for required main-project evidence. A dedicated primary `student_topic_submissions` table is required. |
| `stage3_test_topic_release_events` | No equivalent confirmed | Durable release history has no identified primary table. A dedicated primary release-event table is required to preserve material-review access after assignment/meeting deactivation. |
| `stage3_test_session_reports` | `session_reports` | Same meeting/student uniqueness concept, but primary has no `topic_id` (derive from meeting), uses `session_date/topic/activities/achievements/solutions/parent_recommendations`, and existing field meanings need explicit mapping. Do not blindly map `taught_content/strengths/feedback/next_practice` by name similarity. |
| `stage3_test_topic_quiz_attempts` | `topic_quiz_attempts` | Logical columns align, but test ID is UUID while primary ID is integer. Migration must insert attempts and capture generated primary IDs; it cannot copy IDs verbatim. Primary also lacks `quiz_version`. |
| `stage3_test_topic_quiz_attempt_snapshots` | `topic_quiz_attempt_snapshots` | Snapshot JSON can be mapped, but test UUID `attempt_id` must be translated to the generated integer primary attempt ID. |

### Required migration sequence after owner approval

1. Approve target schema additions for required project submissions and durable release events; decide whether primary stage progress should store only terminal stages or gain an `in_progress` representation.
2. Approve the Tutor report field mapping and reassignment/ownership policy.
3. Add a migration ledger keyed by source test row ID to make backfill idempotent and auditable.
4. Backfill release events and progress first; verify student/topic foreign keys and per-topic stage uniqueness.
5. Backfill main-project submissions into the new dedicated table; never route them into `challenge_submissions`.
6. Backfill session reports with explicit meeting-derived topic IDs and reviewed text-field mappings.
7. Backfill Quiz attempts using generated primary integer IDs; store source-to-target ID mapping, then backfill snapshots through that mapping.
8. Run row-count, duplicate, orphan, score, attempt-cap, best-score, and snapshot-integrity checks before changing any application reads/writes.
9. Use a reversible feature flag/table-routing cutover. Keep test tables intact until post-cutover acceptance; rollback by switching routing back, not by deleting data.
10. Only after verified owner browser acceptance and explicit production/cutover approval may application traffic move to primary tables.

### Current test data disposition

The test schema currently contains 16 Joni release events, 6 stage-progress rows, 1 project submission, and zero reports/attempts/snapshots. These are test-only rows and must not be silently copied into primary tables. They should remain isolated until the owner explicitly chooses whether to retain, migrate as test evidence, or clean them up.

### Migration readiness verdict

**Design mapping is complete; migration is not approved or executable yet.** Two new primary tables are required, several field/type mappings need owner review, and no primary table or application route has been changed.


## Role-based Stage 3 regression matrix — prepared 2026-12-02

This is an execution checklist, not a claim that the scenarios have passed. Run it against the READY Preview deployment only after a successful deployment containing the latest source commits. Use Joni (Student), Rifki Tabrizi (Tutor), and the existing Admin account. Keep all writes in the isolated `stage3_test_*` tables.

### Preconditions and evidence capture

- [ ] Confirm Preview URL, deployed commit SHA, and that it contains the current `preview` HEAD.
- [ ] Confirm Production domain and Production database are not the test target.
- [ ] Record baseline counts for all six `stage3_test_*` tables; retain existing Joni preview records.
- [ ] Confirm Joni sees exactly the 16 admin-released Begin to Scratch topics and no other unreleased topics.
- [ ] Capture HTTP status, visible result, and relevant test-table row delta for each write scenario.
- [ ] Do not use real student progress, primary reports, primary quiz attempts, or primary content as test fixtures.

### Admin scenarios

| ID | Scenario | Expected result |
|---|---|---|
| ADM-01 | Open Admin dashboard and navigate to student/module views | Dashboard loads; existing admin navigation and MPIN session remain intact. |
| ADM-02 | Inspect Joni's Begin to Scratch release state | Exactly the intended 16 test release events are visible/represented; no primary assignment mutation. |
| ADM-03 | Attempt release for a different student without authorized admin context | Denied; no release event created. |
| ADM-04 | Release an intentionally unreleased topic using the approved admin workflow, if that workflow exists | Event is attributable, idempotent, and scoped to the selected student/topic. Do not invent or bypass a missing admin workflow. |
| ADM-05 | Verify release audit metadata | Actor/source and source reference are present and consistent; duplicate action does not create duplicate event. |
| ADM-06 | Check another student's topic list | No Joni release/progress/submission/report/attempt data leaks across accounts. |

**Admin decision gate:** manual admin-release authorization and audit UX is not yet approved. Until defined, ADM-04 is a design/authorization check, not permission to create a new release mechanism.

### Tutor scenarios — Rifki Tabrizi

| ID | Scenario | Expected result |
|---|---|---|
| TUT-01 | Login and open Laporan Sesi | Tutor dashboard and report list load; logout remains available. |
| TUT-02 | Open a meeting assigned to Rifki and its eligible student | Correct student/topic context is shown. |
| TUT-03 | Try a meeting not assigned to Rifki or a student not attending that meeting | 403/404; no report row created or changed. |
| TUT-04 | Save a report draft | One row for meeting/student, status draft; Quiz remains locked. |
| TUT-05 | Reload and reopen draft | Saved draft values persist; no duplicate row. |
| TUT-06 | Submit report after required project evidence exists | Same report row becomes submitted; Quiz gate may open. |
| TUT-07 | Edit a submitted report | Same row returns to draft; Quiz locks again until resubmitted. |
| TUT-08 | Resubmit edited report | Same row returns to submitted; no duplicate report. |
| TUT-09 | Force an update condition where no row matches current tutor ownership | API returns conflict (409), never a false-success 200. |
| TUT-10 | Reassign meeting to another Tutor, then inspect old report | Verify current behavior and record visibility/ownership ambiguity; do not transfer ownership or change policy without owner decision. |
| TUT-11 | Save an empty/minimal report | Record current behavior only. Minimum required content remains an owner decision; do not invent validation rules. |

### Student scenarios — Joni

| ID | Scenario | Expected result |
|---|---|---|
| STU-01 | Login and open Lessons | Exactly the 16 released topics appear; no unreleased topic is exposed. |
| STU-02 | Open each of the six stages in order | Brief, Materials, Practice, Check, Challenge, Submission are distinct and readable. |
| STU-03 | Inspect Materials and revisit a previously released topic | Content is readable; revisit does not mutate stage progress, submission, report, attempts, snapshots, or Parent Hub score. |
| STU-04 | Inspect student-visible content payload/network response | No `correctOption`, `answer_index`, answer key, or pre-submit explanation is exposed. |
| STU-05 | Complete Check | Check is formative/non-scored and does not create a formal Quiz attempt. |
| STU-06 | Skip Challenge explicitly | Challenge skip is accepted; main project submission remains required. |
| STU-07 | Submit valid main-project evidence | One immutable submission row is created for student/topic. |
| STU-08 | Retry identical submission | Idempotent success; still one row. |
| STU-09 | Attempt to change evidence after submission | Rejected/read-only; original evidence remains unchanged. |
| STU-10 | Open Quiz before Tutor report is submitted | Quiz is locked/not available. |
| STU-11 | Open Quiz after project submitted but report remains draft | Quiz remains locked. |
| STU-12 | Open Quiz after Tutor report submitted | Quiz becomes available with exactly five questions and four options each. |
| STU-13 | Review selected answers before final submit | Answers can be reviewed/changed before submission; no attempt row yet. |
| STU-14 | Submit attempt 1 | Server computes score; immutable attempt and snapshot created. |
| STU-15 | Submit attempt 2 | Second immutable attempt created; no more than two attempts total. |
| STU-16 | Try attempt 3, including concurrent/replayed requests | Rejected by server/database cap; no third attempt or snapshot. |
| STU-17 | Compare Parent Hub after two attempts | Both attempts shown; best score equals maximum score, not latest score. |
| STU-18 | Reopen earlier released topic after assignment/meeting deactivation in a controlled fixture | Historical Materials remain accessible from durable release event; no progress or assessment mutation. |
| STU-19 | Request an unreleased topic by changing URL/topic ID | 403/404; no content or answer key returned. |

### Security and API negative tests

| ID | Probe | Expected result |
|---|---|---|
| SEC-01 | Student calls Tutor/Admin write route | 401/403; no write. |
| SEC-02 | Tutor calls Student/Admin write route | 401/403; no write. |
| SEC-03 | Change student, meeting, or topic IDs in request body/path | Ownership/release checks deny access; no cross-account data. |
| SEC-04 | Missing or foreign Origin | Request rejected. |
| SEC-05 | Wrong content type, malformed JSON, oversized streamed body | 4xx; no partial write. |
| SEC-06 | Invalid topic ID, unpublished topic, malformed URL protocol | 4xx; no write. |
| SEC-07 | Submit fewer/more than five answers or answer index outside 0–3 | Rejected by API and RPC. |
| SEC-08 | Attempt direct anon/authenticated SELECT/INSERT/UPDATE on test tables | Denied by grants/RLS. |
| SEC-09 | Invoke Quiz RPC as anon/authenticated | EXECUTE denied. |
| SEC-10 | Invoke Quiz RPC through service role with missing release/project/report prerequisites | Rejected by server-side checks. |
| SEC-11 | Try to UPDATE/DELETE an existing attempt or snapshot | Immutable trigger rejects mutation. |
| SEC-12 | Replay identical quiz submission or race two attempt-2 submissions | Attempt cap/transaction lock prevents a third persisted attempt. |
| SEC-13 | Probe answer leakage in HTML, RSC payload, API JSON, and browser network responses | No answer keys before persisted submission; post-submit results show only the intended review data. |

### Cross-role regression

- [ ] Student, Tutor, and Admin can each login and logout using existing account flows.
- [ ] MPIN verification, session persistence, and role redirects remain unchanged.
- [ ] Existing dashboard routes unrelated to Lesson Engine still load.
- [ ] Student cannot access Tutor/Admin routes; Tutor cannot access Admin routes.
- [ ] Desktop and mobile widths: no clipped stage navigation, unreadable long code blocks, or horizontal overflow.
- [ ] Refresh/deep-link behavior preserves the authorized route and does not bypass release/report/Quiz gates.

### Exit criteria

Stage 3 may move beyond 50% only after all of the following are evidenced:
1. Latest Preview commit deploys successfully and passes build/typecheck.
2. Automated route/security checks pass with no unexplained failures.
3. Student Joni completes the end-to-end flow through both Quiz attempts and Parent Hub.
4. Tutor Rifki completes draft → submit → edit/reset → resubmit.
5. Admin release behavior is tested under an owner-approved authorization/audit policy.
6. Cross-account denial, historical read-only revisit, and MPIN/login/logout regression pass.
7. Owner confirms the rendered Lesson Workspace is visually acceptable.

Open owner decisions remain: minimum report content; report visibility/ownership on Tutor reassignment; and Admin release authorization/audit workflow. Do not resolve these by silently changing product behavior.


## Admin release authorization audit — 2026-12-02

### Repository route inventory

A recursive Git tree inspection of branch `preview` found these Admin application/API areas:
- Admin pages: `/admin/login`, `/admin/students`, and `/admin/students/[studentId]/mpin`.
- Admin APIs: `/api/admin/session`, student MPIN management/reveal, and MPIN rewrap.
- Student Lesson Engine APIs: per-topic progress, submission, and Quiz attempts.
- No Admin Lesson Engine release page, release API route, or release-management action was present in the inspected `src/app` tree.

The Admin students page currently lists students and links to MPIN management. The Admin session API verifies Admin role. The shared `requireAdmin()` helper revalidates the Supabase Auth user and the caller's own `profiles.role`; it does not grant an Admin release capability by itself.

### Current release mechanism and exposure

- `getReleasedBeginToScratchTopicIds(studentId)` is a server-only helper using the Supabase service-role client. It unions durable `stage3_test_topic_release_events` with releases derived from the student's active module assignment and eligible past meetings.
- For Joni, the 16 `admin_release` test events were inserted directly into the isolated test table as a preview fixture. This was not an Admin UI/API workflow.
- No application route was found that allows an Admin to create, revoke, inspect, or audit a manual release event.
- No general Admin release authorization workflow is therefore available to test end-to-end. Do not expose the service-role helper through a client-facing route or accept arbitrary `studentId` / `topicId` values without server-side authorization and target validation.

### Safe implementation requirements (design only; not implemented)

Before adding Admin release management, approve and implement all of the following:
1. Admin-only server route/page using `requireAdmin()`; verify the caller's current Auth identity and Admin profile on every request.
2. Validate student and topic IDs against the canonical records; require topic to belong to the selected module, be published, and have a stable engine identity.
3. Explicit operation semantics: grant access to a specific student/topic. Avoid ambiguous bulk grants or revocation behavior until separately specified.
4. Append-only audit event with actor Admin ID, target student ID, topic ID, source, source reference, timestamp, and a reason/administrative note. Never trust actor ID supplied by the browser.
5. Idempotency on the defined natural key so retrying a request does not create duplicate grants.
6. Same-origin and bounded JSON protections consistent with the existing write APIs; no service-role credentials in browser code.
7. Cross-student and non-Admin negative tests; ensure a Tutor or Student cannot create release events.
8. A clear distinction in UI between historical meeting-derived access and manually granted access.
9. No silent revocation of historical read-only material access. Any revoke/expiry policy requires an explicit product decision and must not contradict the agreed historical-review behavior.
10. Keep all implementation and tests on `preview` and the isolated `stage3_test_*` schema until owner acceptance. No primary table or Production change.

### Audit verdict

**Admin manual release workflow: NOT IMPLEMENTED / NOT TESTABLE end-to-end.** Existing role verification is present, but it is not a release workflow. The 16 Joni release events remain test fixtures only. No source, Supabase schema/data, or account settings were changed during this audit. Admin release authorization and audit semantics remain an owner decision before implementation.


## Content rendering follow-up — 2026-12-03

### Read-only live data recheck

The existing Supabase project was queried read-only again. No primary curriculum, Quiz, assignment, student, or progress rows were changed.

- All **16/16** published Begin to Scratch topics remain present with stable `engine_topic_id` values.
- All 16 topics have exactly five formal Quiz questions and one challenge payload.
- Topics 1–10 (IDs 28–41) use 10 learning-path nodes each: 7 lesson, 2 code, and 1 practice node.
- Topics 11–16 (IDs 172–177) use 12 nodes each: 4–5 lesson, 1–2 code, 5 practice, and 1 challenge node.
- A focused query found 50 lesson nodes whose explanation begins with a paragraph already present in the node content. This explains repeated prose still visible in some lesson sections.
- The ten legacy topics also retain repeated generic preparation/asset instructions and stale wording that refers to a five-question Quiz and a tryout inside Challenge. Those content fields remain untouched pending a reviewed content revision.

### Confirmed duplicate Challenge rendering

For all six newer topics (IDs 172–177), the same challenge instructions are stored both in the final `learningPath` challenge node and in the separate legacy `lesson_content.challenge` array. The previous workspace rendered both sources, displaying the same Challenge twice.

Correction committed to `preview`:
- `src/lib/lesson-engine/presentation.ts` chooses the ordered `learningPath` challenge when present and falls back to the legacy array for older topics.
- `workspace.tsx` now renders only the selected source.
- The presentation helper removes repeated leading explanation paragraphs while preserving any additional, non-duplicate explanation text.
- `src/lib/lesson-engine/presentation.test.ts` adds six focused unit cases for challenge-source selection and explanation de-duplication.

### Verification and limits

- Source read-back confirmed the workspace imports and uses both presentation helpers, and the six test cases are present.
- GitHub Actions push-run lookup for the workspace fix commit did not yet return a run. The Vercel check is pending; no new Preview build or deployment is claimed.
- The browser inspection performed earlier was against the previously READY deployment, not this new commit. The fix therefore still requires CI and a fresh Preview browser check.
- This is a rendering correction only. The 16 primary `topics.lesson_content` payloads have not been rewritten. A pedagogical rewrite still requires a reviewed content draft and explicit approval before any primary Supabase write.
- Stage 3 remains **50%**. Do not advance the percentage based on this source-only correction.
