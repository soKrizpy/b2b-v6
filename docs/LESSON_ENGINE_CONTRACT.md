> **Current v6 authority — 2026-12-16:** This document contains inherited historical design and implementation notes. Where any statement below conflicts with this notice, `README.md`, `AGENTS.md`, `docs/CURRICULUM_AUTHORITY.md`, or the dated decisions in `docs/DECISION_LOG.md`, the current v6 authority and latest owner decision take precedence. Old references to Begin to Scratch/module 11, 13-node content, and project-dependent Tutor reports are historical only; they are not active runtime instructions.

## Current operational contract

- The only active curriculum is **Scratch Beginner — 16 Topik**, Supabase module ID `29`, for kelas kecil including kelas 1 SD. Its 16 published topics are 16 learning meetings; preserve their IDs, order, mappings, content, quiz keys, Final Boss, and student progress.
- Runtime curriculum data is the existing Supabase module 29. The verified structure is 12 authored learning nodes and 5 formal Quiz questions per topic (80 total), plus a 20-question Final Boss.
- The Student Workspace uses six workflow stages: Brief, Materi, Latihan, Cek, Tantangan (opsional), and Kirim tugas. The renderer combines authored learning nodes with workflow steps; the UI's 16 navigable steps are not a replacement count for the 12 database learning nodes.
- Database `order_index` for the active module is zero-based. Student-facing topic labels must be one-based (`order_index + 1`) and must match Quest Map positions 1–16. Do not renumber or update database rows to fix display labels.
- Workflow-stage completion, current slide position, and topic/module evaluation completion are separate metrics. Never calculate a stage-completion percentage from the current slide index or label one metric as another.
- A Tutor may submit a valid session report without a student project submission. Project evidence is a separate student portfolio/review concern; it must not block Tutor report submission. The formal Quiz gate remains separate and must follow the current server-side implementation and owner-approved decisions; do not infer its prerequisites from historical sections below.
- Do not alter primary Supabase data/schema, Auth/MPIN, secrets, Vercel configuration, Production, or `main` without the specific owner approval required by `AGENTS.md`.

## Formal Quiz consistency invariant — current v6

- A student's unfinished Quiz attempt must never mix questions, options, answer keys, or explanations from different published content revisions.
- Feedback and score calculation are server-side. If topics.lesson_content.quiz changes during an unfinished attempt, a database trigger resets that unfinished attempt to question 1 and clears its saved answers/feedback.
- The trigger uses the same student/topic advisory transaction lock as the operational feedback and scoring RPCs. This serializes an edit against an in-flight answer or final submission: either the old-version submission completes first and its immutable snapshot is retained, or the edit completes first and the old attempt is reset before another answer is accepted.
- Completed attempts and lesson_engine_topic_quiz_attempt_snapshots are immutable history and must not be reset or rewritten by a later content edit.
- Regression coverage is maintained in supabase/tests/lesson_engine_operational_smoke.sql. Migration: supabase/migrations/20261216150000_reset_quiz_progress_on_content_change.sql.
- Historical sections below may describe older quiz prerequisites or modules. Follow current v6 authority and latest owner decisions instead.

---

# Stage 3 — Lesson Engine implementation contract---

# Stage 3 — Lesson Engine implementation contract

> Contract inherited from the v5 predecessor and retargeted to `soKrizpy/b2b-v6`. Historical audit findings and completion gates must be revalidated against v6 before being treated as current.

**Status:** Approved design baseline; implementation on Preview; release acceptance gates pending (see Section 15)  
**Date:** 2026-12-02  
**Target repository:** `soKrizpy/b2b-v6`  
**Target branch:** `preview` only  
**First curriculum:** `Begin to Scratch` — module ID `11`, 16 topics  
**Database:** existing Bits2Bytes Supabase project; this document is a contract, not permission to apply migrations or change Production.

## 1. Goals and non-goals

Build one reusable, data-driven Lesson Engine that serves all curricula. The first acceptance path is one student completing and resuming a topic in the 16-topic Begin to Scratch module, submitting a project, receiving a tutor-submitted session report, and only then accessing the formal Quiz.

Preserve existing Auth identities, MPIN behavior, roles, module/topic IDs, `engine_topic_id` values, curriculum content, and existing records. Do not clone topic records or replace the existing content format.

Out of scope for this stage: parent login, a new Parent Hub authentication flow, certificate/pass-threshold policy, new grading rules, module Final Boss, broad curriculum editing, Production rollout, or merging to `main`.

## 2. Verified starting point

Historical v5 starting-point audit (2026-12-02): repository used Next.js App Router with server-side Supabase SSR patterns, and Lesson/Tutor Report/Quiz routes were not yet present at that point. This is not a statement about the current v6 tree; inspect current source before implementation.

Read-only database inspection confirmed:

- Module 11, `Begin to Scratch`, contains 16 topics and all 16 have a non-null stable `engine_topic_id`.
- Each topic has `lesson_content` JSONB. Across the 128-topic catalog, each inspected topic has a `learningPath` array (10–12 nodes/slides), a `quiz` array (exactly 5 questions), and a `challenge` array (one entry).
- The 640 formal quiz questions in `lesson_content.quiz` each have exactly four options, an `answer_index` in the 0–3 range, and an explanation.
- Existing progress tables: `student_lesson_progress` and `student_topic_stage_progress`.
- Existing tutor report table: `session_reports`, with `draft/submitted` status, `submitted_at`, versioning, and unique `(meeting_id, student_id)`.
- Existing attempt table: `topic_quiz_attempts`, with question snapshots in `topic_quiz_attempt_snapshots`. Its current constraints allow attempt numbers 1 and 2; the existing service-role RPC enforces a maximum of two attempts.
- Existing project/challenge table `challenge_submissions` is for optional challenge review, not a reliable record of the required main Lesson project submission.
- Existing six-stage RPC currently requires a formal `topic_quiz_attempts` row to complete `check`, and currently permits `submission` to be skipped. Both behaviors conflict with this contract and must be changed additively and with regression coverage.

### Begin to Scratch topic identity map

| Order | Topic ID | Stable engine_topic_id | Topic |
|---:|---:|---|---|
| 1 | 28 | `beginner-scratch-01` | Topik 1 - Kucing Berjalan |
| 2 | 29 | `beginner-scratch-02` | Topik 2 - Kartu Digital |
| 3 | 30 | `beginner-scratch-03` | Topik 3 - Membuat Buku Cerita |
| 4 | 35 | `beginner-scratch-04` | Topik 4 - Mini Konser |
| 5 | 36 | `beginner-scratch-05` | Topik 5 - Butterfly |
| 6 | 37 | `beginner-scratch-06` | Topik 6 - Star Shower |
| 7 | 38 | `beginner-scratch-07` | Topik 7 - Animasi Intro |
| 8 | 39 | `beginner-scratch-08` | Topik 8 - Membuat Labirin |
| 9 | 40 | `beginner-scratch-09` | Topik 9 - Tebak Gambar |
| 10 | 41 | `beginner-scratch-10` | Topik 10 - Catch the Apple |
| 11 | 172 | `beginner-scratch-22` | Broadcast: Mengatur Pergantian Adegan |
| 12 | 173 | `beginner-scratch-23` | Game Hindari Rintangan: Kontrol dan Tabrakan |
| 13 | 174 | `beginner-scratch-24` | Skor, Nyawa, dan Timer: Mengelola Status Game |
| 14 | 175 | `beginner-scratch-25` | Level dan Tingkat Kesulitan: Membuat Progres Game |
| 15 | 176 | `beginner-scratch-26` | Efek Suara dan Umpan Balik Game |
| 16 | 177 | `beginner-scratch-27` | Final Project: Game Scratch dengan Aturan Lengkap |

Use numeric `topics.id` as the database relationship key and `engine_topic_id` as the stable content/renderer identity. Never infer IDs from order or title.

## 3. Student Lesson Workspace

One shared renderer; no topic-specific page implementations. Route shape:

- `/student/lessons` — assigned/released topic list for module 11.
- `/student/lessons/[topicId]` — one topic workspace, guarded by student identity, active module assignment, and topic release rules.

Every topic uses the same six stages and navigation:

1. **Brief** — mission, goals, expected outcome; use the topic title/description and existing content, without inventing unsupported curriculum facts.
2. **Materials** — render published `learningPath` lesson/material nodes in their stored order.
3. **Practice** — guided practice/code nodes and validated checkpoints.
4. **Check** — lightweight, formative comprehension check only. It is not the formal five-question Quiz and must not create a `topic_quiz_attempts` row. Use existing formative nodes where present; otherwise provide a non-scored tutor/self-check state without inventing quiz questions.
5. **Challenge** — optional extension using the existing challenge content and `challenge_submissions`. Student may mark this optional stage skipped.
6. **Submission** — required main project evidence (link and/or notes; file upload only if a separately approved storage design exists). This stage cannot be skipped.

Stage order is enforced by the database, not merely by client navigation. A student can resume at the last persisted stage and material slide. Existing optimistic version checks on `student_lesson_progress` must be retained.

Topic card metadata: curriculum/domain, level, topic order, title, description, duration where present, progress, and status. Derived status labels: Not started, In progress, Waiting for tutor report, Quiz available, Evaluation complete, Completed. Do not invent a duration when source content has none.

## 4. Progress and project-submission data contract

Reuse:

- `student_lesson_progress` for material position, checkpoints, draft data, and optimistic version.
- `student_topic_stage_progress` for the six stage completion markers.
- `challenge_submissions` only for optional challenge artifacts/review.

Add a dedicated required main-project submission record in an additive migration (proposed table: `student_topic_submissions`). Minimum contract:

- One current submission per `(student_id, topic_id)`, with stable primary key, `status` (at minimum `submitted`), `submission_url`, `submission_note`, `submitted_at`, `created_at`, `updated_at`, and optimistic `version`.
- Link to `auth.users`/student and `topics` with restrictive/cascade behavior reviewed against existing conventions.
- A server-validated RPC saves or replaces the current submission idempotently; edits update the same record rather than creating duplicates.
- Students can read only their own submission; assigned tutor and Admin can read it under the existing trusted assignment rules. No direct client write that can forge another student's identity.
- A successful submission is required before the tutor can submit the matching session report and before the `submission` stage is marked completed.

The exact migration/table name may be refined during implementation, but the invariant above is mandatory. Do not repurpose optional `challenge_submissions` as the main project record.

## 5. Tutor session report contract

Tutor Workspace route: `/tutor/reports/[meetingId]/[studentId]` (or an equivalent route consistent with existing app routing).

A report must reference an existing meeting, its topic, the enrolled student, and the assigned/owning tutor. Reuse `session_reports`; preserve its unique `(meeting_id, student_id)` key and draft/submitted lifecycle.

Report fields map to the existing schema:

- Activities: what was taught and practiced.
- Competencies: observed skills/competencies (JSON object).
- Achievements: strengths and progress.
- Difficulties: areas needing support.
- Solutions: support/feedback given.
- Parent recommendations: next practice suggestions.

Draft save does not unlock Quiz. Tutor's explicit **Submit Report** action changes the existing report row to `submitted`; the database lifecycle trigger stamps `submitted_at`. Re-edit/resubmission updates that same row and version; it must not insert a duplicate report. The database must reject a report submission if there is no submitted main-project evidence for the same student and the same topic through the report's meeting.

Tutor authorization must continue to use trusted `profiles.role`, meeting ownership, and student enrollment/assignment. Never trust a client-supplied tutor ID or student ID without checking it against `auth.uid()` and the meeting relationship.

## 6. Formal Quiz contract and unlock gate

Formal Quiz is a separate post-session activity, not a stage shown immediately in the Lesson page.

Student sequence:

1. Complete the six-stage Lesson, including required main-project submission.
2. Tutor reviews the work and saves a report draft.
3. Tutor explicitly submits the report.
4. Student's topic card changes to **Quiz available**.
5. Student opens and submits the formal Quiz.
6. Student sees score and explanations after submission; the result is persisted and visible to the student and relevant Parent Hub view.

Unlock predicate must be checked server-side and inside the database attempt-write function:

- Authenticated actor is the student whose attempt is being recorded.
- Topic is published, released, and assigned to that student.
- Required main-project submission for that student/topic is submitted.
- At least one `session_reports` row exists with `status='submitted'` for the same student and a meeting whose `topic_id` is the requested topic. The tutor must own/manage that meeting under existing authorization rules.
- Draft, failed, missing, or unrelated-topic reports do not unlock Quiz.

Formal Quiz content source for this curriculum is `topics.lesson_content.quiz`: exactly five questions, four options each. The server selects the published question set, calculates score from trusted answer keys, and creates an immutable snapshot with the attempt. Never accept client-supplied score, correct answers, quiz snapshot, or attempt number as authoritative. The server/database determines attempt number under a transaction/lock.

Existing database currently caps attempts at two. Preserve that existing cap for the first implementation unless the owner separately approves a change. No pass threshold, score-to-completion rule, or certificate gate is defined by this contract; do not invent one. A Quiz result can be recorded as evaluation complete without asserting pass/fail until policy is explicitly decided.

If a submitted report is later changed back to draft, the gate becomes locked for any new Quiz attempt until a submitted report exists again. Existing attempts and snapshots remain immutable and visible; they are not deleted or rewritten.

## 7. Critical security requirement — quiz answer-key isolation

Read-only privilege inspection found that the `authenticated` role can currently SELECT:

- `topics.lesson_content`, which embeds formal Quiz `answer_index` values and some learning-path `correctOption` values.
- `quiz_questions.correct_option`.

Hiding answers in React is not sufficient. Before student-facing Lesson/Quiz endpoints ship, an additive security migration must prevent authenticated clients from directly selecting answer-bearing source columns and provide a safe server-generated payload:

- Revoke broad table SELECT on the relevant answer-bearing source tables from `authenticated`, then grant only explicitly approved non-secret columns where direct access remains required. Verify effective table-level and column-level grants after migration.
- Provide a narrowly scoped authenticated RPC or server-only query path that validates student identity and topic release and returns only sanitized lesson content. Strip all answer-key fields from every student-facing node and formal Quiz payload.
- Keep correct answers server-only. Score and snapshot creation must use trusted server/database data, not client answers or a client-computed score.
- Tutor/Admin content access must use trusted server authorization; do not solve student exposure by granting answer-bearing data broadly to all authenticated roles.
- Regression-test direct PostgREST reads as well as application routes. A UI-only test does not satisfy this gate.

This is a pre-release blocker, not permission to change Production now.

## 8. Proposed application/API boundaries

Use Next.js Route Handlers and request-scoped Supabase SSR for user identity. Keep privileged service-role access server-only and use it only after explicit role/ownership checks.

- `GET /api/student/lessons` — list released topics and derived status.
- `GET /api/student/lessons/[topicId]` — sanitized lesson content and current progress.
- `POST /api/student/lessons/[topicId]/progress` — save slide/checkpoint state through the existing versioned progress RPC.
- `POST /api/student/lessons/[topicId]/submission` — validate and persist the required project artifact.
- `POST /api/student/lessons/[topicId]/quiz/attempts` — verify unlock gate, score server-side, and persist attempt plus immutable snapshot.
- `GET /api/student/lessons/[topicId]/quiz` — available only after the unlock gate; returns questions/options without answer keys.
- `GET/PUT /api/tutor/reports/[meetingId]/[studentId]` — read/update the one report row under tutor ownership rules.
- `POST /api/tutor/reports/[meetingId]/[studentId]/submit` — validate project evidence and meeting/topic/student ownership, then submit the existing report row.

Route names are proposed contracts and may be adjusted to fit the repository conventions, but the authorization, persistence, and state invariants cannot be weakened. All state-changing routes must preserve the project's fail-closed same-origin protections and no-store response behavior.

## 9. Data-state separation

Keep these records and states distinct:

- Lesson stage progress: whether the student completed each of the six workspace stages.
- Main project submission: whether the required artifact/evidence was submitted.
- Tutor report: draft or submitted, tied to a specific meeting and student.
- Formal Quiz: locked or available, derived from the server-side gate.
- Quiz attempt/result: immutable attempt number, answers, score, version, and question snapshot.

Do not infer tutor-report submission from lesson completion, attendance, meeting completion, project submission, or a client-side status flag.

## 10. Migration and implementation sequence

1. Add tests around the existing RPC contracts and inspect the exact current constraints/grants in disposable PostgreSQL.
2. Add additive migration for required main-project submissions, stricter six-stage completion, report-submit prerequisite, answer-key isolation, sanitized lesson read, and database-enforced Quiz gate/scoring.
3. Add server-side domain functions/types and route tests; no client receives the service-role key.
4. Build the reusable six-stage Student Lesson Workspace using module 11 data.
5. Build Tutor Report draft/submit UI and connect the report gate.
6. Build the separate formal Quiz flow and result view.
7. Connect derived progress/status to Student Dashboard and the existing Parent Hub read-only scope; do not introduce parent login.
8. Run CI/typecheck/unit/build/PostgreSQL migration smoke and browser E2E with authorized test accounts on Preview.
9. Inspect Preview runtime logs and verify no cross-student data leakage, no answer-key exposure, no duplicate reports/attempts, and no bypass of the unlock gate.
10. Update README.md, docs/ROADMAP.md, and docs/AI_HANDOFF.md when the relevant Stage 3 milestone is actually complete.

All migrations must be additive, idempotent where appropriate, and tested against a disposable PostgreSQL database before any approved application. No live Supabase migration is part of writing this contract.

## 11. Acceptance tests

### Student
- Only released module-11 topics appear; topic identity and order match the 16-topic map.
- Each topic uses the same six-stage renderer and retains its content.
- Student can resume at the persisted slide/stage after refresh.
- Stages cannot be completed out of order.
- Check stage does not create a formal Quiz attempt.
- Challenge can be skipped; required main-project Submission cannot.
- Student A cannot read or mutate Student B's progress, submission, report, or attempt.
- Student cannot obtain answer keys through UI, API, or direct PostgREST query.

### Tutor
- Tutor can access only meetings/students they are authorized to manage.
- Draft report does not unlock Quiz.
- Submit Report requires submitted main-project evidence for the same student/topic.
- Submit Report unlocks only that student's Quiz for the topic linked to that meeting.
- Editing/resubmitting uses the same report row and does not duplicate it.

### Quiz
- Before report submission, both Quiz page and attempt-write endpoint deny access.
- After valid report submission, five questions and four options are returned without answer keys.
- Score is computed on the server; client-supplied score/key/snapshot cannot be forged.
- Attempts follow the existing two-attempt cap; concurrency cannot create duplicate attempt numbers.
- Snapshot is immutable; prior results remain after content edits or report status changes.

### Regression and release
- Existing Admin, Tutor, Student login/logout and MPIN flows continue to pass.
- No Production settings/data/schema/functions, production domain, or `main` branch are changed.
- CI, Preview deployment, browser tests, and database security checks pass before Stage 3 acceptance.

## 12. Explicitly unresolved owner decisions

Do not guess or implement these policies:

- Formal Quiz pass threshold and whether a low score affects topic completion.
- Whether the existing two-attempt cap should remain permanently or be changed later.
- Whether the Final Boss/certificate policy belongs in Stage 3 or a later assessment stage.
- Whether required project evidence should eventually support file upload; this contract initially uses URL and/or notes and does not create a Storage bucket.


## 13. Owner-confirmed learning-access and Quiz-score rules — 2026-12-02

The owner has confirmed these additional product rules; they refine the implementation contract and are not unresolved policy:

- **Exactly two formal Quiz attempts per student/topic.** Keep the existing database cap of two. The second attempt is available only if the student has used the first attempt and the normal Quiz unlock predicate remains satisfied.
- **Best score is the Parent Hub score.** For a topic, derive the displayed/reported Quiz score as the maximum score across the student's valid immutable attempts (attempt 1 and, if used, attempt 2). Never use the latest/last attempt by default. If only one attempt exists, use that score. Retain both attempt records and snapshots for history/audit; do not overwrite attempt 1 when attempt 2 is submitted.
- The best-score aggregation must be computed from trusted persisted attempt records on the server/database, scoped to the authenticated student and topic. The Parent Hub must not accept a client-supplied score. Ties retain the same score; no extra attempt is created for a tie.
- **Previously available lesson materials remain reviewable.** A student may reopen/read materials for any topic already released/available to that student, including topics whose lesson, tutor report, or Quiz is complete. Reopening is read-only with respect to prior assessment records and must not reset or downgrade progress, project submissions, tutor reports, Quiz attempts, snapshots, or Parent Hub results.
- Reopening a past topic must not bypass release/assignment authorization for topics the student has never been allowed to access. The content endpoint must continue to return sanitized content only; answer-key isolation applies equally to historical topics.
- Acceptance coverage: attempt 1 lower than attempt 2 => Parent Hub shows attempt 2 score; attempt 2 lower than attempt 1 => Parent Hub retains attempt 1 score; one attempt => shows that score; both attempts remain visible in history; reopening a completed/released topic preserves all persisted state; an unreleased/unassigned topic remains inaccessible.


## 14. Live database reconciliation — 2026-12-02

See [Stage 3 live database baseline audit](STAGE3_DB_BASELINE_AUDIT_2026-12-02.md) for the read-only evidence and regression matrix.

Implementation-critical findings:

- The live database already has the Lesson Engine progress, stage, tutor report, and two-attempt Quiz tables/RPCs, but the repository migration directory contains only the two MPIN v5 migrations. Reconcile the canonical migration baseline before adding a new migration or claiming disposable-database test coverage.
- The current stage RPC still binds formative `check` to a formal Quiz attempt and permits `submission` to be skipped. Main-project evidence must be a separate required record; `challenge_submissions` remains optional Challenge evidence.
- The existing service-role Quiz RPC enforces the two-attempt concurrency cap but trusts caller-supplied score and snapshot and does not enforce the report gate. Replace this with trusted scoring/snapshot generation and a same-student/same-topic submitted-report predicate.
- Authenticated direct reads currently include answer-bearing `topics.lesson_content` and legacy `quiz_questions.correct_option`. Close both paths and test direct PostgREST access, not just rendered UI.
- The existing release predicate is based on current active assignment/module/meeting state. Historical review requires durable proof of prior release so previously available materials remain accessible without opening never-released topics.
- Parent Hub must derive `bestScore` from persisted attempts and retain both attempt records; the existing Parent Hub RPC currently returns attempt history but not a trusted best-score field.

**Stage 3 progress:** design contract and live database baseline audit are complete. Implementation is not yet safe to begin until migration history is reproducible in the repository and a disposable PostgreSQL 17 baseline passes.


## 15. Current implementation and closure status — 2026-12-04

- The reusable Student six-stage workspace, Tutor report draft/submit flow, separate formal Quiz, two-attempt immutable scoring/snapshots, and Student Parent Hub have been implemented against isolated stage3_test_* tables.
- Begin to Scratch authored content now contains 16 topics × 13 nodes (208 total). Each topic has 3 material nodes, 6 practice nodes, a complete-code node, test/debug instructions, and 3 open-ended formative questions with answer guidance. The Check stage is not a scored Quiz and does not consume Quiz attempts.
- Automated CI run 47169715974 passed typecheck, unit tests, Next.js production build, and the existing disposable PostgreSQL MPIN migration smoke. Regression tests now cover authored curriculum structure and recursive answer-key sanitization.
- Read-only live curriculum audit confirms 16 module-11 topics, each with exactly five Quiz questions and four options per question. Test-table RLS and grants were audited; anon/authenticated have no direct SELECT on stage3_test_* tables, and the Quiz RPC is executable only by service_role.
- **Release blocker:** authenticated can still SELECT the primary answer-bearing columns topics.lesson_content and quiz_questions.correct_option. The Student application uses server-side sanitized content, but direct PostgREST reads remain possible. Primary table/column grants must be changed only after explicit owner approval and impact review.
- **Browser acceptance blocker:** Joni currently has no existing meeting linked to a module-11 topic. No fake meeting was inserted into primary tables. A valid Joni/Rifki Tutor meeting is required to complete the actual report/Quiz unlock browser path.
- **Runtime blocker:** the 106-case Scratch runtime QA checklist remains NOT RUN. Authored code examples and CI are not runtime proof.
- Test data counts at audit: 16 release events, 9 stage progress rows, 1 project submission, 0 reports, 0 quiz attempts, 0 snapshots. Preserve these rows.
- The Stage 3 work remains at 80%; do not mark this contract accepted or production-ready until all release gates above pass. No primary table swap, Production deploy/configuration change, main merge, or MPIN/Auth change is authorized by this status update.

- Compatibility note: read-only audit of legacy repository `soKrizpy/b2b-v2` found direct `topics.lesson_content` reads in `src/features/curriculum/queries.ts`. Revoking authenticated SELECT without first migrating/retiring that consumer would likely break the legacy application. Treat primary answer-key isolation as a cross-version migration gate, not a standalone permission toggle.


## 16. Koreksi pasangan uji Tutor–Siswa — 2026-12-04

- Pasangan pengujian yang dipilih pemilik adalah **Joni (Student) — Dwi San (Tutor)**. Kedua akun merupakan dummy; Dwi San tetap menjadi Tutor untuk uji ini.
- Audit read-only menemukan assignment aktif Joni–Dwi San sudah ada. Karena itu, tidak perlu membuat atau memindahkan relasi assignment.
- Daftar target laporan Tutor dibangun dari meeting yang memenuhi syarat (module 11, topic valid, tanggal tidak di masa depan, tidak dibatalkan/dihapus), bukan dari tabel assignment saja. Belum ada meeting Begin to Scratch yang memenuhi syarat untuk Joni–Dwi San.
- Jangan menggunakan Tabrizi Rifky untuk pasangan uji ini dan jangan membuat meeting palsu pada tabel utama. Gunakan meeting yang dibuat lewat workflow normal, atau fixture uji terkontrol hanya setelah persetujuan eksplisit pemilik.

## 2026-12-13 — Laporan Tutor tidak bergantung pada pengumpulan proyek

- Tutor boleh menyimpan draft dan mengirim laporan sesi setelah melengkapi lima rating dan Catatan Tutor, meskipun siswa belum mengumpulkan proyek.
- Proyek siswa adalah portofolio/bukti hasil belajar untuk siswa dan orang tua di Parent Hub; pengumpulan proyek bukan kewajiban Tutor dan bukan prasyarat pengiriman laporan.
- UI Tutor tetap menampilkan bukti dan riwayat proyek jika tersedia. Jika belum ada, tampilkan keterangan bahwa proyek belum dikumpulkan dan bersifat opsional; jangan menonaktifkan tombol Kirim Laporan karenanya.
- API submit laporan tidak boleh menolak berdasarkan status submission/proyek. Validasi draft, lima rating, Catatan Tutor, autentikasi, kepemilikan sesi, dan penyimpanan laporan tetap berlaku.
- Gerbang Quiz Formal tetap terpisah dan tidak diubah: status proyek dan laporan yang sudah terkirim tetap dinilai sesuai aturan Lesson Engine yang berlaku. Perubahan ini tidak membuka Quiz otomatis.
- Tidak ada perubahan schema, data, Auth/MPIN, tabel proyek, ataupun deployment Production.

## 2026-12-13 — Beranda Tutor: laporan terkirim dan kelayakan penilaian

- Siswa hanya muncul pada daftar tindak lanjut Beranda Tutor selama laporan sesi belum berstatus `submitted`.
- Kartu jadwal kelas tetap terlihat sebagai agenda/riwayat hari ini, tetapi tombol Buat/Lanjutkan Laporan hanya ditampilkan untuk peserta yang laporannya belum terkirim. Jika seluruh peserta yang memenuhi syarat sudah terkirim, tampilkan status bahwa semua laporan peserta kelas tersebut telah terkirim.
- Draft tetap dapat dibuka melalui tombol Lanjutkan Laporan.
- Tombol laporan mensyaratkan jadwal memiliki topik yang sudah published, modul topik aktif dan konsisten dengan modul jadwal, serta siswa memiliki enrollment aktif pada modul tersebut. Pengumpulan proyek tidak menjadi syarat.
- Jika jadwal belum memiliki topik, Admin perlu menetapkan modul/topik yang sesuai sebelum laporan dapat dibuat. Pertemuan selesai saja belum cukup untuk menghubungkan laporan dengan capaian topik yang tepat.
- Tidak ada perubahan schema, data, Auth/MPIN, atau deployment Production.

## Parent Hub — laporan sesi Tutor independen dari topic release

- Laporan sesi Tutor berstatus `submitted` adalah histori pembelajaran milik siswa dan harus tetap terlihat di Parent Hub meskipun topik terkait tidak muncul pada daftar Quest Map (misalnya release event belum tercatat).
- Query histori laporan harus di-scope ke `student_id` dari sesi siswa terverifikasi, `status = submitted`, dan `submitted_at IS NOT NULL`. Jangan membatasi query laporan dengan daftar topic ID yang sudah dirilis.
- Draft tidak ditampilkan. Data laporan yang ditampilkan read-only: materi/topik, tanggal, lima rating, dan Catatan Tutor.
- Aturan akses materi, progres Quest Map, pengumpulan proyek, dan Quiz tetap terpisah. Menampilkan laporan tidak membuat topic release, tidak menulis progres, dan tidak membuka Quiz.
- Gunakan tabel laporan yang sudah dipilih oleh feature flag storage saat ini; tidak perlu schema atau migrasi baru.


## 2026-12-18 — Refleksi siswa per topik (Preview)

- Refleksi adalah aktivitas terbuka yang terpisah dari Cek Pemahaman dan formal Quiz, ditempatkan tepat setelah Cek Pemahaman.
- Tiga jawaban disimpan per pasangan siswa/topik pada `lesson_engine_student_topic_reflections`; setiap jawaban dibatasi 2.000 karakter. Refleksi boleh kosong dan tidak memengaruhi penyelesaian materi, XP, Lives, skor, Quiz, atau Final Boss.
- API siswa memperoleh identitas dari sesi terverifikasi dan memeriksa topic release; klien tidak dapat memilih `student_id`. Tutor hanya menerima data setelah pemeriksaan kepemilikan meeting, kehadiran siswa pada meeting, topik, dan enrollment aktif yang sudah digunakan halaman detail laporan.
- Tabel baru mengaktifkan RLS dan tidak memberi akses langsung kepada `anon` atau `authenticated`. Akses hanya melalui server menggunakan `service_role` setelah otorisasi aplikasi; Tutor bersifat read-only.
- Migration dan smoke test hanya disiapkan di repository. Audit 2026-12-18 menemukan tidak ada database staging/preview terpisah; project Supabase yang terhubung juga merupakan Production. Migration tidak diterapkan, environment tidak diubah, dan persistensi belum dapat dinyatakan aktif sampai diuji pada database staging/disposable yang sesuai.


## 2026-12-18 — Presentation refinement: Materi + Praktik
The six persisted workflow stage keys remain unchanged for compatibility. In the Student Workspace presentation, Materials and Practice are now one guided “Materi + Praktik” section: each lesson node is grouped with its related practice/code nodes, and completing the combined section records both existing stage keys. Long secondary explanation paragraphs are collapsed, while the first concise explanation, practice instructions, and code examples remain immediately visible. Reflection-like learningPath nodes are excluded; the single optional Reflection step remains after the formative Check.
