# Schedule management

## Admin calendar behavior

The Admin calendar supports:
- Monthly calendar navigation and a daily agenda.
- Single-session creation, editing, and soft-archiving.
- One Tutor with 1–20 students in a shared meeting.
- Optional published topic and a general HTTP(S) meeting URL.
- Server-side Admin authorization, optimistic version checks, and attendance/final-status locks.

When creating a schedule, **Jumlah pertemuan mingguan** controls the mode:
- `1`: create one ordinary meeting through the existing Admin schedule RPC.
- `2–52`: create a weekly series, every seven days on the same weekday and time as the selected start. All sessions reuse the same Tutor, selected student group, duration, link, and optional topic.

Editing an existing meeting always edits that single meeting only. It never changes the rest of its series.

## Database model and atomic RPC

The feature reuses the existing `public.meetings` columns `session_count`, `series_id`, and `session_number`, plus `public.meeting_students`. No parallel schedule table is introduced.

The new additive migration is:
- `supabase/migrations/20261210164844_admin_weekly_group_series.sql`
- Private implementation: `private.admin_create_weekly_group_series(...)`
- Authenticated wrapper: `public.admin_create_weekly_group_series(...)`

One RPC creates every meeting row and all selected student associations in one PostgreSQL transaction. Each meeting has its own ID, attendance, Tutor report, topic release, completion/finalization, and billing lifecycle, while the shared `series_id` groups the series. Session numbers run from 1 through the selected count.

The legacy `create_recurring_meeting_series` RPC remains unchanged. It is designed for 16 topic-progression sessions for one student and one Tutor; it is not used for Admin group series.

## Conflict and safety rules

- Admin authorization is checked by the server route and again inside the privileged database function.
- The database validates one Tutor and 1–20 distinct student profiles.
- The weekly RPC and existing one-session Admin create implementation take the established Tutor/student advisory locks in a stable order, so the two Admin creation paths serialize with each other.
- Every generated weekly slot is checked against existing non-cancelled/non-archived meetings for the Tutor and every selected student.
- A conflict returns HTTP 409 and the conflicting Jakarta calendar date. The database transaction rolls back the entire series; no partial meetings remain.
- The selected start must be in the future; count is 2–52; duration is 15–240 minutes.
- Link and optional published-topic validation match the existing Admin schedule contract.
- Existing one-session create/edit/archive behavior remains available. Existing meetings are not rewritten.

## Verification status — 2026-12-10

- [x] Weekly group-series SQL migration authored on `preview` and applied to the approved Supabase project (migration history version `20261210164844`, name `admin_weekly_group_series`).
- [x] Admin POST route selects the atomic series RPC for counts 2–52; count 1 retains the original single-meeting RPC.
- [x] Admin calendar form exposes the weekly session count and retains single-meeting edit semantics.
- [x] API tests added for one-RPC group-series creation and conflict-date handling.
- [ ] Finish GitHub CI on the latest Preview commit, including production build and E2E.
- [x] Additive migration applied after explicit owner approval; database function existence and execute grants verified.
- [ ] Wait for Preview deployment READY, then verify the real Admin flow and Tutor/Student schedule views.
- [ ] Verify Tutor and Student views display all generated shared sessions correctly.
- `main`, Production, existing schedule data, and the live Supabase schema were unchanged until the separately approved migration application; the new weekly RPC is now applied.

## References

- `docs/TUTOR_SCHEDULE_ACTIONS.md`
- `docs/DECISION_LOG.md`
- `docs/ROADMAP.md`
