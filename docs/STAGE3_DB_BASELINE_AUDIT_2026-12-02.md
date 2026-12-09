# Stage 3 — Live database baseline reconciliation

**Date:** 2026-12-02  
**Repository:** `soKrizpy/bits2bytes-v5`  
**Branch:** `preview`  
**Supabase project:** approved Bits2Bytes project (read-only inspection only)  
**Change level:** documentation/audit only; no SQL, schema, data, RLS, grants, secrets, or deployment changes.

## Executive result

The live database already contains substantial Lesson Engine domain infrastructure, but the repository branch does not contain the migration history needed to reproduce that database. The repository's `supabase/migrations` directory currently contains only the two MPIN v5 migration files, while the live Supabase migration history contains many earlier curriculum, progress, report, quiz, scheduling, and hardening migrations.

This is a release-blocking source-of-truth gap. Do not author or apply a new production migration until the team has reconciled the canonical schema/migration baseline and proven that a clean disposable PostgreSQL database can be built from repository migrations.

## Confirmed live structures

Read-only catalog inspection confirmed these existing objects:

- `topics` has stable `engine_topic_id`, JSONB `lesson_content`, and draft/published status.
- `student_lesson_progress` stores lesson state, checkpoints, draft submission, slide index, max slide index, and optimistic version.
- `student_topic_stage_progress` stores the six stage keys: brief, materials, practice, check, challenge, submission.
- `session_reports` stores student/tutor/meeting linkage, report content, draft/submitted status, version, and submitted timestamp.
- `topic_quiz_attempts` stores attempt number, score, answers, and quiz version; `topic_quiz_attempt_snapshots` stores immutable content snapshots.
- `topic_progress.best_quiz_score` already exists and can be used as a compatibility/reporting field, but must be updated only from trusted persisted attempts.
- `challenge_submissions` exists for challenge work and must not be repurposed as mandatory main-project evidence.

## Verified behavior gaps

### 1. Stage completion

The current `private.complete_student_topic_stage` implementation:

- permits `submission` to be marked `skipped`, contrary to the approved mandatory main-project submission rule;
- permits `challenge` to be skipped, which is correct;
- requires a formal `topic_quiz_attempts` row to complete `check`, which couples the formative Check to the formal Quiz and must be separated;
- currently checks `challenge_submissions` for both Challenge and Submission, which does not provide a distinct mandatory main-project evidence record.

### 2. Quiz submission trust boundary

The current service-role-only `save_topic_quiz_attempt_with_snapshot` RPC serializes attempts and enforces a maximum of two. However, it accepts caller-supplied `p_score`, `p_answers`, `p_quiz_version`, and `p_quiz_snapshot` and stores them without independently deriving the score/snapshot from the trusted published topic content. It also does not enforce the tutor-report unlock predicate itself.

The replacement server/database contract must accept student answers, verify the student's released topic and submitted tutor report for the same student/topic, calculate score against the authoritative answer key, generate the immutable snapshot, and preserve the two-attempt concurrency lock.

### 3. Answer-key exposure

Privilege inspection confirms authenticated users have direct SELECT access to `topics.lesson_content` and to `quiz_questions.correct_option`. The latter table is a legacy parallel source; the current formal Quiz content is in `topics.lesson_content.quiz`. Both paths must be addressed before student release. Hiding answer fields in React is not a security boundary.

The migration must first inspect and then revoke the exact table- and column-level grants, and provide a narrowly scoped sanitized content path. Regression tests must prove direct PostgREST reads cannot retrieve answer keys.

### 4. Historical lesson review

The current `private.is_student_topic_released` predicate derives release from an active module/assignment and a non-deleted, non-cancelled meeting whose date has passed. The approved product rule is that a student may reopen any topic previously released to them, even after completion, without resetting progress or assessment records.

Implementation must distinguish durable historical release from first-time access. Do not weaken first-release authorization or let review access unlock a never-released topic. If existing meeting/assignment records can later be deactivated or removed, persist a release event/snapshot or an equivalent durable authorization fact before relying on this predicate for historical review.

### 5. Parent Hub best score

The existing Parent Hub module RPC returns quiz attempt history but does not currently include an authoritative best score in each topic's report object. Derive `bestScore` as `max(score)` from the student's persisted attempts for that topic and keep both attempts visible. Never accept a client-provided score.

## Required implementation sequence

1. Reconcile repository migrations with the live database migration history. Establish a reproducible baseline without copying production data or secrets.
2. Create a disposable PostgreSQL 17 test database from the reconciled migration set and run all existing migration tests.
3. Add a separate mandatory main-project submission record and RLS/authorization contract; keep Challenge optional and separate.
4. Replace stage completion rules: Check is formative; Challenge may skip; Submission may not skip and requires main-project evidence.
5. Replace Quiz submission with server/database-authoritative scoring, immutable snapshots, report gate, and the existing two-attempt lock.
6. Close all direct answer-key read paths and add direct SQL/PostgREST regression tests.
7. Add durable historical-release semantics and tests proving reopening never resets progress.
8. Add Parent Hub best-score aggregation from persisted attempts and tests for both score orderings.

## Required regression matrix

- Unreleased topic: content and Quiz denied.
- Previously released topic: content can be reopened after completion; all progress, submissions, reports, attempts, snapshots, and scores remain unchanged.
- Student A cannot read Student B's progress, reports, project submissions, or attempts.
- Authenticated direct SELECT cannot retrieve `lesson_content` answer keys or `quiz_questions.correct_option`.
- Formative Check can complete without a formal Quiz attempt.
- Challenge can be skipped; main Submission cannot.
- Report draft does not unlock Quiz; submitted report for the same student/topic does.
- Report for another student or another topic does not unlock Quiz.
- Client-forged score, answer key, version, or snapshot is ignored/rejected.
- Concurrent Quiz submissions cannot exceed two attempts.
- Attempt 1 lower than attempt 2: Parent Hub shows attempt 2; attempt 2 lower than attempt 1: Parent Hub retains attempt 1; both attempts remain in history.
- A failure at any step does not create duplicate report/submission/attempt rows.

## Safety boundary

This audit did not run DDL/DML, modify grants or RLS, change any live Supabase record, deploy, alter Vercel settings, or touch `main`. All implementation remains gated on the repository/database baseline reconciliation and disposable PostgreSQL tests.
