> **Provenance:** Database inventory and counts below were recorded during the v5 predecessor audit. They are historical snapshots, not current v6 database facts. Re-run read-only inspection against the owner-approved project before any migration or operational decision.

# Database Map and Legacy Inventory

## Status
**Initial documentation only — not a migration specification.** This file must be updated from verified schema introspection before any schema changes or data migration.

## Legacy Supabase project
- Project reference: `enfqoofluceqrlcjemfu`
- Historical project status was observed as active/healthy during the prior read-only audit.
- The legacy project is protected. No table, row, Auth user, function, trigger, policy, bucket, or secret may be changed without explicit owner approval.

## Previously observed high-level inventory
The earlier read-only audit reported:
- 15 Auth accounts: 12 students, 2 teachers, 1 admin.
- 12 student records matched Auth user IDs.
- 128 topics, 128 challenges, 529 meetings, 539 attendance records, and 27 invoices.
- Additional progress, quiz, and achievement data exists.

These are historical observations, not guaranteed current counts. Re-run read-only inventory before relying on them.

## Important legacy authentication observations
- `public.students.mpin` values were bcrypt hashes (60 characters, prefix `$2a$12$`), not recoverable plaintext.
- A database function `private.set_student_mpin` was observed hashing a six-digit MPIN using bcrypt.
- A public wrapper `public.admin_set_student_mpin(uuid,text,text)` was observed.
- Edge Function `student-mpin-login` was observed verifying the MPIN server-side and creating a Supabase Auth session.
- Legacy student contact data was observed in `email_or_phone`; `students.whatsapp` was NULL for the audited records.
- Do not assume these names, implementations, or counts remain unchanged. Inspect actual schema and function definitions before designing integration.

## Required inventory before migration
Record exact schema and evidence for:
1. Tables, columns, types, defaults, constraints, indexes, and foreign keys.
2. RLS enabled state and every policy definition.
3. Functions, signatures, owners, SECURITY DEFINER status, grants, and dependencies.
4. Triggers and trigger functions.
5. Auth users and user metadata (never export secrets).
6. Storage buckets and policies.
7. Edge Functions and deployed versions.
8. Relationships among students, teachers, parents, sessions, curriculum, submissions, invoices, and progress.
9. Data quality, orphan records, duplicate identifiers, and nullability.
10. Backup/restore and migration/rollback strategy.

## Migration safety
- No destructive migration.
- No bulk MPIN reset or conversion.
- No plaintext credential export.
- Never copy service-role secrets into docs or source.
- Prefer additive, reversible migrations with explicit approval.
- Test migrations against a separate disposable environment first.
- Define data ownership, conflict resolution, and rollback before any production migration.


## Verified live inventory — 2026-12-01

See [full read-only audit](./LEGACY_AUDIT_2026-12-01.md). Current verified counts: 40 public tables (all RLS-enabled), 2 private tables, 100 public policies, 62 public/private functions (29 SECURITY DEFINER), 8 enabled non-internal triggers, 71 migrations as of 2026-12-02 (latest `20261201165835`; the 69 count in the 2026-12-01 audit was a point-in-time snapshot before two v5 MPIN migrations), and no Storage buckets. The live project is PostgreSQL 17.6 and ACTIVE_HEALTHY.

Current counts include 15 Auth users, 15 profiles (1 admin, 2 teachers, 12 students), 12 student rows, 8 modules, 128 topics, 128 challenges, 529 meetings, 539 meeting_students, 27 invoices, 56 topic quiz attempts, 17 badges, 1 challenge submission, and 1 student lesson progress row. Counts are point-in-time and may change.

Public tables (40): announcements, certificates, challenge_submissions, challenges, engine_progress, enrollments, game_items, invoice_items, invoice_payments, invoices, meeting_students, meetings, module_assessment_attempts, module_assessment_questions, module_assessments, modules, monthly_evaluations, parent_links, pet_cosmetics, post_class_quiz_attempts, profiles, quiz_attempts, quiz_questions, quizzes, session_reports, student_assessment_unlocks, student_badges, student_inventory, student_lesson_progress, student_modules, student_pet_inventory, student_pets, student_tariffs, student_topic_stage_progress, students, topic_progress, topic_quiz_attempt_snapshots, topic_quiz_attempts, topics, tutor_student_assignments.

Private tables: `admin_deactivation_lock`, `student_login_attempts`. No Storage buckets were found. Do not treat this inventory as permission to modify the legacy project.

**Confirmed security concern:** authenticated has column SELECT privilege on `public.students.mpin`; students can SELECT their own row under RLS. v5 must not expose this column to client queries. The full audit records function privileges, Edge Functions, Security Advisor, and Vercel status.
