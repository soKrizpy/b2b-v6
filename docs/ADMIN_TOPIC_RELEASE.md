# Admin topic release

## Authorization contract

- Admin can manually release any published topic in an active module assigned to the selected student.
- Tutor cannot use the Admin endpoint or choose arbitrary topics. Tutor release remains restricted to the topic and participants of a Tutor-owned meeting.
- A release grants access only. It does not create stage progress, submission, quiz attempts, tutor reports, or completion.
- The release event records `released_by`, timestamp, student, topic, source, and a stable source reference. Repeating the same Admin action is idempotent.

## Admin workflow

Open **Kelola Siswa → Buka Topik** for a student. The page lists published topics belonging to that student's active modules. Locked topics can be opened individually. Paused/unassigned modules and unpublished topics are excluded.

## Student access

The Quest Map release reader recognizes both `meeting` and `admin_release` events. It still requires the student's module assignment and the module itself to be active.

## Verification

- API: same-origin request, Admin session, valid student and topic, published topic, active module, and active student-module assignment are required.
- Tutor endpoint is unchanged and continues to verify meeting ownership, meeting attendee membership, published meeting topic, and active student enrollment.
- Stage 3 test release events have a unique source key for idempotent upserts.
- No production deployment or Supabase mutation is performed by this code change; migrations run only through the repository's normal CI migration workflow.
