# Legacy System Audit — 2026-12-01

> Historical audit prepared for the v5 predecessor. It records the legacy system state observed on that date; it is not a current audit of `soKrizpy/b2b-v6`, Supabase, or Vercel.

> Read-only inventory of the existing Bits2Bytes Supabase and Vercel systems. No database, account, MPIN, function, domain, or deployment changes were made during this audit.

## Executive summary

The legacy system is active and contains valuable live data. It must remain protected while v5 is built independently.

- Supabase project `enfqoofluceqrlcjemfu`: `ACTIVE_HEALTHY`, PostgreSQL 17.6.
- Supabase has 40 public tables (all RLS-enabled), 2 private tables, 100 public RLS policies, 62 project functions, 8 enabled triggers, and 69 recorded migrations.
- Auth has 15 users matching 15 profiles: 1 admin, 2 teachers, 12 students.
- The six-digit student MPIN is bcrypt-hashed in the database. The current login flow verifies it server-side and then establishes a Supabase Auth session.
- **Security finding:** authenticated users have column-level SELECT permission on `public.students.mpin`, and the students table has a SELECT policy allowing a user to read their own row. This means a signed-in student can potentially read their own stored MPIN hash. The hash does not reveal the original MPIN directly, but it should not be exposed to clients.
- **Security finding:** Supabase Security Advisor reports leaked-password protection disabled and one authenticated-callable SECURITY DEFINER function in the public schema.
- **Application finding:** the legacy `admin-manage-user` Edge Function has a partial-update failure path when a student's WhatsApp is changed without a new MPIN.
- Vercel production is still linked to the old GitHub repository `soKrizpy/b2b-v2`; `bits2bytes.vercel.app` is verified and the latest inspected production deployment is READY.
- The new v5 repository is not connected to Vercel. No Vercel settings were changed.

## 1. Supabase project and schema inventory

| Item | Verified result |
|---|---:|
| Project status | ACTIVE_HEALTHY |
| PostgreSQL | 17.6.1 (engine 17) |
| Public tables | 40; all 40 have RLS enabled |
| Private tables | 2; 1 RLS enabled, 1 disabled |
| Public RLS policies | 100 |
| Private RLS policies | 0 |
| Public/private functions | 62 total (28 public, 34 private) |
| SECURITY DEFINER functions | 29 |
| Non-internal triggers | 8; all enabled |
| Recorded migrations | 69 |
| Latest migration version | `20261128080127` |
| Storage buckets | 0 |

### Public tables

`announcements`, `certificates`, `challenge_submissions`, `challenges`, `engine_progress`, `enrollments`, `game_items`, `invoice_items`, `invoice_payments`, `invoices`, `meeting_students`, `meetings`, `module_assessment_attempts`, `module_assessment_questions`, `module_assessments`, `modules`, `monthly_evaluations`, `parent_links`, `pet_cosmetics`, `post_class_quiz_attempts`, `profiles`, `quiz_attempts`, `quiz_questions`, `quizzes`, `session_reports`, `student_assessment_unlocks`, `student_badges`, `student_inventory`, `student_lesson_progress`, `student_modules`, `student_pet_inventory`, `student_pets`, `student_tariffs`, `student_topic_stage_progress`, `students`, `topic_progress`, `topic_quiz_attempt_snapshots`, `topic_quiz_attempts`, `topics`, `tutor_student_assignments`.

### Private tables

- `private.admin_deactivation_lock`
- `private.student_login_attempts`

The private schema is not exposed through the normal public Data API. `student_login_attempts` has RLS enabled and no policies (fail-closed); `admin_deactivation_lock` has RLS disabled but no table SELECT privileges were found for anon, authenticated, or service_role in the audited privilege check.

## 2. Verified data counts

Counts are point-in-time counts from the read-only audit. They can change as the live system is used.

| Table / data | Rows |
|---|---:|
| `auth.users` | 15 |
| `public.profiles` | 15 |
| `public.students` | 12 |
| `public.modules` | 8 |
| `public.topics` | 128 |
| `public.challenges` | 128 |
| `public.meetings` | 529 |
| `public.meeting_students` | 539 |
| `public.invoices` | 27 |
| `public.challenge_submissions` | 1 |
| `public.student_lesson_progress` | 1 |
| `public.topic_quiz_attempts` | 56 |
| `public.student_badges` | 17 |

Profile roles: 1 admin, 2 teacher, 12 student. The earlier audit also confirmed that the 12 student rows matched 12 Auth user IDs.

## 3. Student MPIN and authentication

### Database representation

The `public.students` table contains:
- `id` (UUID)
- `whatsapp` (text)
- `mpin` (text)
- `email_or_phone` (text)
- `full_name`, `grade`, and student progression/gamification fields.

The MPIN values inspected in the earlier read-only audit were bcrypt hashes (60-character values with a `$2a$12$` prefix). The setter function currently hashes a six-digit MPIN using bcrypt cost 12. A bcrypt hash cannot be decrypted to recover the original six-digit MPIN.

### Current server-side flow

1. Student submits phone number and six-digit MPIN to `student-mpin-login`.
2. Edge Function validates input format.
3. It calls `verify_student_mpin` using the service-role client.
4. The private verifier normalizes the phone number and compares the MPIN against the stored bcrypt hash.
5. Failed attempts are tracked in `private.student_login_attempts`; the inspected function applies a 5-failure / 15-minute lockout window.
6. On success, the Edge Function creates a Supabase Auth magic link internally, exchanges the token hash, and returns the session.

The MPIN is an application credential, not the student's Supabase Auth password.

### Important privilege finding

The audit verified:
- `anon` does not have SELECT or UPDATE privilege on `public.students.mpin`.
- `authenticated` **does have SELECT and UPDATE column privileges** on `public.students.mpin`.
- The students table has a SELECT RLS policy allowing a signed-in user to read their own row.
- There is no student-table UPDATE policy in the inspected policy list, so the column UPDATE grant alone does not establish that an authenticated student can update the row. The SELECT exposure is the confirmed concern.
- The public wrapper `admin_set_student_mpin` and public wrapper `verify_student_mpin` are executable by service_role, not anon/authenticated. The private setter is also not executable by anon/authenticated. The private verifier is SECURITY DEFINER and service_role-executable.

**v5 requirement:** do not grant browser clients SELECT on the MPIN column. Keep verification and mutation server-side. Do not reset, regenerate, convert, or otherwise change legacy MPINs as part of the audit or v5 foundation.

## 4. Edge Functions inspected

All four inspected functions are ACTIVE and have `verify_jwt=false`. This setting is not sufficient on its own to call them secure or insecure; the code must enforce its own authentication where applicable.

| Function | Version | Inspected behavior |
|---|---:|---|
| `student-mpin-login` | 2 | Public login entry point; validates phone/MPIN and delegates verification to server-side RPC; no user session exists yet by design |
| `admin-manage-user` | 7 | Manually validates bearer token with Auth, checks Admin role in `profiles`, then performs account actions |
| `admin-list-users` | 3 | Manually validates bearer token and Admin role before returning account list; does not select or return MPIN |
| `student-submit-topic-quiz` | 6 | Manually validates bearer token and Student role; verifies enrollment and published quiz before recording attempts |

### Legacy Admin update failure path

In `admin-manage-user`'s student update action:
- The function updates Auth/profile/student fields first.
- If WhatsApp is supplied without a new MPIN, it still calls `admin_set_student_mpin` with `p_mpin = null`.
- The database setter requires exactly six digits and rejects null.
- The function can therefore return an error after earlier profile/Auth updates have already succeeded. There is no transaction spanning those earlier updates and the later RPC.

This is a code-review finding only. No function was changed. v5 should use an explicit mutation contract, preserve contact fields when omitted, and guarantee atomicity or implement a tested compensating rollback.

## 5. Security Advisor findings

The current Supabase security checks completed and reported:

| Finding | Severity | Notes |
|---|---|---|
| Leaked Password Protection Disabled | Warning | Auth password breach checking is disabled |
| Signed-In Users Can Execute SECURITY DEFINER Function | Warning | `public.get_my_parent_hub_module(p_module_id bigint)` is executable by authenticated users |
| RLS Enabled No Policy | Info | `private.student_login_attempts` has RLS enabled and no policies; this appears intentionally fail-closed for direct client access |

The inspected `get_my_parent_hub_module` implementation checks for a signed-in Student and verifies that the requested module is assigned to that student before assembling that student's learning data. It remains a SECURITY DEFINER function exposed through the public schema, so its grants, ownership checks, search path, and intended API exposure need a deliberate review before reuse.

Performance Advisor returned no issues at the time of the audit.

No security finding was changed or dismissed.

## 6. Vercel and domain inventory

| Item | Verified result |
|---|---|
| Existing Vercel project | `bits2bytes` |
| Framework | Next.js |
| Git provider/repository | GitHub — `soKrizpy/b2b-v2` |
| Production domain | `bits2bytes.vercel.app` |
| Domain verification | Verified |
| Latest inspected production deployment | READY |
| Latest deployment source | `main` of `soKrizpy/b2b-v2` |
| Latest inspected commit | `efd6f9b64ff0ea63053ef571bf345dc52cf35990` |
| v5 repository linked | No |

The Vercel project also lists other deployment hostnames, but the primary production domain remains attached to the old project. Do not reconnect this project to v5, change its Git source, move domains, or deploy v5 to production until a separate migration and cutover plan is approved.

## 7. Findings and v5 requirements

### Critical / high-priority before v5 student login
1. Keep `students.mpin` inaccessible to browser SELECT APIs.
2. Keep MPIN verification server-side, rate-limited, and non-enumerating.
3. Keep Admin MPIN mutation server-side and authorized from trusted role data.
4. Never couple a contact-only update to an MPIN reset.
5. Ensure account/profile/MPIN changes are atomic or have verified rollback.
6. Test role isolation, own-record isolation, invalid MPIN, lockout, and partial-failure paths.

### Legacy issues to review separately
1. Leaked-password protection configuration.
2. `public.get_my_parent_hub_module` SECURITY DEFINER exposure.
3. Edge Function manual authentication and CORS policy.
4. All 29 SECURITY DEFINER functions and their grants/search paths.
5. RLS policies and column grants, especially on sensitive tables.

### Migration strategy
- Treat the legacy Supabase project as read-only until a separate migration plan is approved.
- Do not copy the entire legacy schema blindly.
- Build a clean v5 schema from product requirements, with explicit data mapping.
- Preserve legacy records and credentials; no MPIN reset or re-hash without explicit approval.
- Test any eventual migration in a separate environment and define rollback before production.

## 8. Audit boundaries

Completed read-only:
- Supabase project status, table inventory, key columns, RLS policy metadata, function metadata/definitions, trigger inventory, migration count, role counts, selected record counts, Storage bucket inventory, Edge Function code, Security Advisor, Performance Advisor.
- Vercel project, linked Git repository, primary domain verification, recent production deployment metadata.

Not performed:
- No writes to Supabase.
- No MPIN readout, reset, generation, or change.
- No Auth user changes.
- No RLS/policy/function/trigger/schema changes.
- No Edge Function deployment.
- No Vercel project/domain/environment changes.
- No v5 deployment or production cutover.

## 9. Next step

Complete a review of the legacy repository's current source and deployment configuration, then finalize the v5 data model and migration boundary. Keep the existing Supabase and Vercel systems untouched until the owner approves a specific change.


## 10. Production source review — MPIN integration mismatch (critical)

The Vercel production deployment inspected above points to commit `efd6f9b64ff0ea63053ef571bf345dc52cf35990` on `main` of `soKrizpy/b2b-v2`. The following files were read from that exact commit:

- `src/features/auth/components/SignInForm.tsx`
- `src/app/api/auth/signin/route.ts`
- `src/features/users/actions.ts`
- `src/features/users/queries.ts`
- `src/lib/supabase/server.ts`
- `src/lib/supabase/mock.ts`

### What the deployed app source does

1. The visible login form posts to `/api/auth/signin`.
2. That route calls Supabase Auth `signInWithPassword({ email, password })`, using a synthetic email for a phone number. It does **not** call the deployed `student-mpin-login` Edge Function and does not call `verify_student_mpin`.
3. The Admin `createStudent` server action creates the Supabase Auth user with `password: mpin`, then inserts the same `mpin` value into `public.students.mpin`.
4. The Admin `updateStudentMpin` server action calls `admin_set_student_mpin`, which updates/hashes the database `students.mpin` value. It does **not** update the Supabase Auth password.
5. The `student-mpin-login` Edge Function exists and verifies the database hash, but the inspected login form/API route does not invoke it.
6. `getAllStudents` selects `students.mpin` using the service-role client and returns it in the `StudentRecord` data shape passed to the client-side Admin UI. Even if the UI masks it, the hash is included in the server-to-browser payload.
7. Therefore, the deployed source contains two conflicting MPIN authorities: Supabase Auth password and `students.mpin`. After an Admin MPIN update, the database hash can change while the Auth password remains unchanged. The login route continues checking the Auth password, not the database hash.

**This is a confirmed architectural mismatch in the inspected production source and is a plausible direct cause of an Admin-updated MPIN not matching the credential accepted by the deployed login route.** No live login attempt or password reset was performed during this audit.

### Required v5 design decision

v5 must have exactly one authoritative student MPIN verification path. The secure recommended architecture is:
- student enters phone + six-digit MPIN;
- server validates and verifies the MPIN against a one-way hash;
- server creates/returns a Supabase Auth session only after successful verification;
- Admin changes MPIN through one server-side operation;
- no MPIN hash is selected into client-facing Admin/student data;
- contact changes and MPIN changes are separate operations.

A previously expressed owner preference against hashing must be treated as an **unresolved product/security decision**, not silently overwritten by this audit. The current legacy hashes cannot be reversed. Before v5 implementation, confirm whether the requirement is (a) hashed storage with Admin setting a new known MPIN and seeing it only once at save time (recommended), or (b) plaintext storage so Admin can retrieve the current MPIN later (higher risk and not recommended). Do not implement either storage model until the owner confirms the intended behavior.

### Additional source consistency note

The inspected `src/lib/supabase/server.ts` and `mock.ts` still contain an in-memory mock client and preview-session fallback implementation. The inspected API login route explicitly checks Supabase configuration and fails closed before sign-in, but v5 should not carry forward the legacy mock store or use it as a production data fallback.


## 11. Admin student creation path — plaintext write risk

The production Admin page imports `getAllStudents` and passes its results into the client component `UsersShell`. The `AddStudentForm` component dispatches the `createStudent` Server Action from `src/features/users/actions.ts`. That action creates the Supabase Auth user with `password: mpin`, then inserts the submitted six-digit MPIN directly into `public.students.mpin` (not through the bcrypt setter RPC).

The database audit found no non-internal trigger on `public.students`. A fresh aggregate read confirmed all 12 currently stored student MPIN values are bcrypt cost-12 hashes (12/12; no null or non-bcrypt values at audit time). Therefore, the inspected Admin create code path is inconsistent with the current database storage invariant: if it runs as written, it appears capable of inserting plaintext into `students.mpin` for newly created students. No student was created to test this.

This creates three distinct failure/security cases in the inspected production source:
1. Existing student rows are hashed; the Admin create action directly inserts plaintext for newly created rows.
2. The Admin update action hashes the new database MPIN but does not update the Supabase Auth password used by the deployed login route.
3. Admin user listing selects `mpin` and includes it in the data passed to the client component.

**Do not use these legacy actions as a template for v5.** v5 must use one server-side MPIN operation for creation, update, and verification; never store a plaintext copy in an exposed table; never pass the hash to a client; and test that login works immediately after both create and update.


## 12. Legacy GitHub repository metadata

The legacy repository `soKrizpy/b2b-v2` was verified as **Public** during this audit. Its GitHub default branch is `styling-antigravity`, while the inspected latest Vercel production deployment identifies its source branch as `main`. The new `bits2bytes-v5` repository is Private. No visibility or branch settings were changed on the legacy repository.

The inspected source includes mock/demo account fixtures and a public Supabase anon/publishable-key fallback in `next.config.ts`. A Supabase anon/publishable key is designed to be public and is not a service-role secret; however, the selected-file review is not a complete repository secret scan. Do not assume the entire public legacy repository is free of accidentally committed secrets. Do not change its visibility or history without a separate owner decision.
