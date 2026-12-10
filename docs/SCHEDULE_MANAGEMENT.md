# Schedule management

## Current Admin calendar

The Admin schedule page is the central calendar for all meetings. It supports:
- Monthly calendar navigation and daily agenda.
- Creating one scheduled meeting per submission.
- Editing or soft-archiving a scheduled meeting when no attendance has been recorded.
- Assigning one Tutor and 1–20 students.
- Optional published topic and a general HTTP(S) meeting URL.
- Optimistic version checks and server-side Admin authorization.

The create endpoint currently calls `admin_create_scheduled_meeting` once for one meeting. The form does not yet expose a meeting-count or recurring-series workflow.

## Existing database series model

Read-only inspection of the approved Supabase project `enfqoofluceqrlcjemfu` on 2026-12-10 found these existing `public.meetings` columns:
- `session_count`
- `series_id`
- `session_number`

The database also contains a legacy `create_recurring_meeting_series` RPC. Its module-aware implementation is specifically designed for one student and one Tutor, requires one active module with exactly 16 published topics, and generates 16 meetings on selected weekdays. It associates one student with each generated meeting and maps the 16 topics in order.

That RPC is **not interchangeable** with the Admin calendar's current workflow: Admin can assign 1–20 students to a single meeting, choose an optional topic, and schedule general classes without requiring the legacy 16-topic progression. Do not call the legacy RPC once per selected student; that would create separate parallel meetings per student instead of one shared class session.

## Required Admin series behavior

The intended enhancement is an optional series mode in the Admin create form:
- Admin selects a start date/time and a meeting count.
- The default recurrence is once every week on the same weekday and time as the first session.
- Each generated session is a separate `meetings` row with its own `meeting_students` rows.
- Sessions share a `series_id`, with `session_number` from 1 to the selected count and `session_count` set consistently.
- Each session keeps its own attendance, Tutor report, topic release, completion/finalization, and billing lifecycle.
- Use one atomic database RPC for the whole series. If any date conflicts or any validation fails, the transaction must roll back all sessions.
- Reuse the same Tutor, selected student group, duration, meeting URL, and initial topic for every generated session. Admin may edit each future session independently later, subject to the existing attendance/final-status locks.
- Do not silently skip a conflicting date or move it to another weekday. Return the conflicting date and ask Admin to choose another start date/time or adjust the count.
- Editing an existing single meeting must remain a single-meeting edit; it must not silently modify an entire series.

## Safety and authorization

- Admin role must be verified server-side and again inside the privileged database operation.
- Validate the Tutor and every selected student.
- Check both Tutor and each student's schedule conflicts for every generated slot.
- Serialize conflict checks with the same advisory-lock strategy used by the existing schedule-creation path.
- Validate all generated dates before commit; all inserts and attendee associations happen in one transaction.
- Keep the existing HTTP(S) URL validation, published-topic validation, optimistic version checks, attendance locks, final-status locks, and soft-delete lifecycle.
- Do not create sample or test meetings in the live database. Use a disposable/rolled-back transaction or an isolated test database.

## Verification status — 2026-12-10

- Admin calendar CRUD and the link/topic integration exist in Preview source.
- Tutor card actions (Masuk, Buka topik, Edit, Hapus) exist in Preview source; live Tutor-session click-through remains a separate acceptance check.
- The legacy 16-session single-student database RPC exists in the approved Supabase project.
- The Admin multi-student series form and an atomic group-series RPC are **not implemented**.
- No new series schema or RPC has been applied to Supabase for this enhancement.
- `main`, production deployment, and existing schedule data were not changed.

## References

- `docs/TUTOR_SCHEDULE_ACTIONS.md`
- `docs/DECISION_LOG.md`
- `docs/ROADMAP.md`
