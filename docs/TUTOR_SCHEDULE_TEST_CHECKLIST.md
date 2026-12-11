# Tutor Schedule — Preview Acceptance Checklist

Scope: Tutor dashboard, Tutor schedule page, meeting actions, and mobile card layout.
Target branch: `preview`. Use the existing approved Supabase project and disposable/approved test records only.

## A. Tutor dashboard — desktop and mobile

- [ ] Sign in as the assigned Tutor (use Dwi San for the approved Joni test series).
- [ ] Dashboard shows only meetings scheduled for the current Jakarta date.
- [ ] A day with no meetings shows the empty-state message.
- [ ] Jadwal kelas hari ini cards show the correct WIB time, date, duration, class title, and attendee names.
- [ ] Siswa yang perlu dinilai lists the correct attendee for each meeting and does not show already-submitted reports.
- [ ] At widths around 760px, 420px, and 340px, both sections use the same compact geometry.
- [ ] At narrow widths, buttons wrap without horizontal page overflow; at 340px and below they stack in one column.
- [ ] Desktop layout remains readable and action labels remain visible.

## B. Tutor Jadwal page

- [ ] Open the Tutor sidebar item Jadwal.
- [ ] Upcoming meetings are sorted chronologically and shown from Jakarta today onward.
- [ ] Only meetings owned by the signed-in Tutor appear.
- [ ] Cancelled, archived, and soft-deleted meetings are excluded.
- [ ] Attendee names and meeting details match the correct meeting.

## C. Meeting actions

- [ ] Masuk opens the saved meeting URL in a new tab.
- [ ] Missing meeting URL produces a disabled Masuk button.
- [ ] Buka topik opens the selected published topic for the Tutor.
- [ ] Topic release applies only to eligible students enrolled in that Tutor-owned meeting; repeated release does not create duplicate release events.
- [ ] Missing/unpublished topic produces a disabled action or a clear error.
- [ ] Edit opens only for scheduled meetings without recorded attendance.
- [ ] Save updates only title, date/time, duration, link, and topic; Tutor ownership and attendee list remain unchanged.
- [ ] Hapus asks for confirmation and archives the meeting; it does not permanently delete the meeting or attendee/report history.
- [ ] Edit/delete are rejected for a meeting with attendance or a non-scheduled status.
- [ ] Stale version conflict displays a clear reload/retry message.

## D. Reports and authorization

- [ ] Submit Laporan / Nilai Sekarang opens the correct meeting + student report.
- [ ] Tutor cannot open another Tutor's meeting report by changing the URL.
- [ ] A student who is not an attendee cannot be opened through the report URL.
- [ ] A Tutor cannot edit or archive another Tutor's meeting through direct API requests.
- [ ] Cross-origin writes are rejected.
- [ ] No real schedule data is changed during read-only checks.

## E. Completion record

- [ ] Latest Preview deployment is READY for the exact tested `preview` commit.
- [ ] Desktop and mobile screenshots/checks recorded.
- [ ] API/unit/CI checks pass.
- [ ] Any failure is recorded with route, account role, screen width, and exact error.
- [ ] No `main` merge, Production deployment, Supabase migration, or cleanup of unrelated data occurs without explicit approval.

Do not repeat the Vercel build request while the daily deployment quota is blocked. When the quota is available, create exactly one Preview build for the latest `preview` HEAD, then run this checklist.
