# Tutor schedule actions

## Scope

The Tutor dashboard's existing "Jadwal kelas hari ini" cards now provide four schedule actions:

- **Masuk** opens the meeting URL saved in `meetings.link_url` in a new tab.
- **Buka topik** releases the selected topic to every eligible active-module student enrolled in that Tutor-owned class, then opens the Tutor-only lesson viewer.
- **Edit** opens a Tutor schedule editor for title, date, time, duration, meeting URL, and selected topic.
- **Hapus** archives the schedule using the existing `soft_deleted` lifecycle state.

## Authorization and data rules

- Every page requires the signed-in `teacher` profile.
- Read paths scope meetings to `meetings.teacher_id = auth.uid()`.
- Update/delete RPCs verify the Tutor role and meeting ownership inside the database transaction.
- Edit does not change the assigned Tutor or attendee list.
- Optimistic `version` checks reject stale edits.
- Only `scheduled` meetings without recorded attendance can be edited or archived.
- Historical rows are not hard-deleted.
- Topic viewer verifies meeting ownership, topic publication, and active module status. It uses `sanitizeStudentLessonContent`, which excludes the formal Quiz payload and strips answer-key fields from lesson nodes.
- The dashboard's Buka topik action releases to all eligible attendees in one idempotent batch upsert, persisted through the existing release-event table. Students without an active assignment for the meeting's module are skipped. The class room retains its per-student release control. Unlock is access only: it does not mark lesson progress complete.

## Database migration

`supabase/migrations/20261210190000_tutor_schedule_crud.sql` adds Tutor-specific update/archive RPCs. It is committed to GitHub `preview` only and has **not** been applied to Supabase. The application update/delete actions will return a database error until this migration is applied through the separately approved database operation.

## Verification status

- Source read-back: completed.
- Route unit tests: added; not yet run.
- TypeScript, full test suite, migration smoke, and GitHub Actions: pending.
- Vercel Preview deployment and browser acceptance: pending. No manual deployment was triggered.
- `main`, Production, and live Supabase schema/data were not changed.
