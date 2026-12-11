# Tutor schedule actions

## Scope

The Tutor dashboard's **Jadwal kelas hari ini** cards provide:

- **Masuk** opens the saved general HTTP(S) meeting URL in a new tab.
- **Buka topik** batch-releases the selected published topic to eligible students enrolled in that Tutor-owned meeting, then opens the Tutor-only sanitized topic viewer.
- **Edit** opens the Tutor schedule editor for title, date/time, duration, meeting URL, and selected topic.
- **Hapus** archives the schedule through the existing `soft_deleted` lifecycle state.

The dashboard is intentionally date-filtered to the current `Asia/Jakarta` day. Admin's dedicated calendar remains the central place to manage all Tutor/student assignments and browse dates.

## Authorization and data rules

- Every Tutor page/action requires the signed-in `teacher` profile.
- Read paths scope meetings to `meetings.teacher_id = auth.uid()`.
- Update/delete RPCs verify Tutor role and meeting ownership in the database transaction.
- Tutor edit does not change the assigned Tutor or attendee list.
- Optimistic `version` checks reject stale edits.
- Only `scheduled` meetings without recorded attendance can be edited or archived.
- Historical rows are never hard-deleted.
- Topic viewer verifies meeting ownership, topic publication, and active module status. It uses `sanitizeStudentLessonContent`, which excludes formal Quiz payload and strips answer-key fields from lesson nodes.
- Buka topik uses the existing release-event persistence and an idempotent batch upsert. Students without an active assignment for the meeting's module are skipped. The class room retains its per-student release control.
- Unlock is access only: it does not mark lesson progress complete or automatically unlock the next node.

## Database migration

- `supabase/migrations/20261210145622_tutor_schedule_crud.sql` adds Tutor-specific update/archive RPCs.
- This migration was applied to the existing approved Supabase project `enfqoofluceqrlcjemfu`; `list_migrations` confirmed the exact version. The GitHub filename was aligned to the recorded remote version to prevent migration-history drift.
- Transactional CRUD behavior was exercised with a temporary meeting inside a rolled-back transaction. Tutor ownership, Admin rejection on Tutor-only delete, version increments, soft archive, and attendance lock were checked. No permanent test meeting was retained.

## Verification boundary

- Source-level implementation and database RPC behavior were checked.
- A Preview deployment for the application feature was previously READY. The later migration-filename/CI-path alignment commit must be checked independently before claiming the latest Preview is ready.
- The connected browser is currently on the Admin calendar. Tutor-specific button visibility and click-through behavior have **not** yet been verified in a live Tutor session.
- CI/E2E results must be reported against the latest commit, not inferred from an earlier run.
- `main`, Production, and the production domain were not changed.

## Remaining schedule-management enhancement

The existing Admin calendar creates one meeting per form submission. It does not yet create a recurring course block from a requested session count (for example, 16 weekly meetings). This should be implemented as an atomic database operation, with each meeting remaining an independent record so attendance, reports, topic release, and billing remain session-specific. A legacy 16-session single-student RPC exists in the database but is not compatible with Admin's shared 1–20-student group sessions. The Admin weekly group-series contract and its all-or-nothing conflict behavior are documented in docs/SCHEDULE_MANAGEMENT.md. No new series RPC has been applied.
