# v5 MPIN Persistence and Migration Design

## Status and safety boundary

This is the design for the additive source migration at `supabase/migrations/20261201130000_student_mpin_v5.sql`. It is committed as source only. **It has not been applied to Supabase and is not authorization to apply it.** Validate it on a disposable database first and obtain separate operation-specific approval before production execution.

The approved Supabase project is `enfqoofluceqrlcjemfu`. Legacy Auth users, passwords, `public.students.mpin` bcrypt values, existing functions, triggers, RLS, Edge Functions, and data remain untouched. No plaintext MPIN or one-way MPIN hash is stored in v5.

## Verified live schema (read-only, 2026-12-01)

- `public.students.id` is UUID primary key and references `public.profiles.id` with `ON DELETE CASCADE`.
- `public.profiles.id` is UUID primary key referencing `auth.users.id`; role is constrained to admin/teacher/student.
- `public.students` contact columns include nullable text `whatsapp` and `email_or_phone`.
- The legacy verifier normalizes the first non-empty value of `whatsapp`, then `email_or_phone`; strips non-digits; accepts local 0-prefix and 62-prefix formats; hashes the normalized number with SHA-256; serializes attempts using a transaction advisory lock; and checks legacy bcrypt in `students.mpin`.
- The legacy `private.student_login_attempts` table belongs exclusively to the existing verifier and is not modified or used by v5.
- The private schema exists. The legacy verifier is owned by postgres and its inspected EXECUTE grants are postgres/service_role only. Existing private schema USAGE includes service_role. No migration or data write was performed during inspection.

The v5 migration uses the same verified phone normalization but creates a separate `private.student_mpin_v5_login_attempts` table. It never reads, writes, or shares lockout state with the legacy `private.student_login_attempts` table, never calls the legacy bcrypt verifier, and never reads `students.mpin`.

## Objects introduced

### Private v5 login-attempt storage

`private.student_mpin_v5_login_attempts` stores only a SHA-256 hash of the normalized contact identifier, the attempt counter, window start, and lock expiry. It has a primary-key constraint on the 64-character lowercase hex digest, an attempt range constraint (0–5), RLS enabled, and no direct privileges for API roles. This table is deliberately separate from the legacy `private.student_login_attempts` table so v5 failures or successful logins cannot change legacy lockout state.

### Private credential storage

`private.student_mpin_credentials` stores one row per student:
- UUID `student_id`, FK to `public.students(id)` with cascade for the credential row only.
- Versioned AES-256-GCM `envelope jsonb` with structural constraints for version, algorithm, AAD version, key ID, wrapped DEK, and encrypted MPIN payload.
- Created/updated timestamps and optional `updated_by` Admin profile reference.

RLS is enabled and all direct table privileges are revoked from public, anon, authenticated, and service_role. Only the SECURITY DEFINER database functions access it.

### Private audit history

`private.student_mpin_audit_events` records event type (reveal/update), actor UUID, student UUID, outcome, safe reason code, optional request ID, and timestamp. It has no cascading identity FKs so historical identifiers are retained. It never stores MPIN, envelope, ciphertext, DEK, KEK, Auth token, or raw request body. RLS is enabled and direct privileges are revoked from all API roles.

### RPC entry points

Private SECURITY DEFINER implementations are paired with narrow `public` wrappers because the Next.js Supabase client calls PostgREST's default public schema. The private schema and tables are not exposed as API endpoints. Only `service_role` receives EXECUTE on the four public wrappers; PUBLIC, anon, and authenticated are explicitly revoked.

- `begin_student_mpin_login_v5(p_phone)`: normalizes contact, locks the identifier, reserves an attempt in the v5-only lockout table, and returns student UUID plus encrypted envelope only when exactly one student and a v5 credential are found. Unknown identifiers and missing credentials produce the same public login failure. Five reservations are allowed per 15-minute window; a failed fifth verification locks for 15 minutes. Abandoned reservations count as attempts.
- `finish_student_mpin_login_v5(p_phone,p_success)`: success clears the v5-only attempt row; failure at the fifth reserved attempt applies the 15-minute lock.
- `admin_reveal_student_mpin_v5(p_student_id,p_actor_id)`: independently checks `profiles.role='admin'`, records a secret-free reveal event, and returns only the encrypted envelope to the server.
- `admin_update_student_mpin_v5(p_student_id,p_actor_id,p_envelope)`: independently checks the trusted role and student identity, validates envelope structure, atomically upserts the envelope and records a separate secret-free update event. It returns `true` on success and `false` for a rejected target/envelope; valid Admin failures are recorded with safe reason codes.

The public wrappers are owned by postgres, SECURITY DEFINER, and have fixed search paths. They accept calls only from the server-side service role. The application still independently verifies Admin identity on every request and derives actor ID from the verified session.

## Important operational semantics

- Login attempt reservations happen before decrypt/compare. A request abandoned after reservation consumes an attempt; this deliberately fails closed.
- v5 login attempts use only `private.student_mpin_v5_login_attempts`. A successful v5 login clears only that table's row. Legacy lockout state is not read or changed.
- The fifth reserved attempt is allowed to complete; if it fails, finish applies a 15-minute lock. A sixth request is blocked. If the fifth request is abandoned, the next request detects the exhausted counter and establishes the lock.
- Admin reveal audit records successful envelope release and valid-Admin failures for missing students or missing credentials. A later application-layer decryption failure still leaves the envelope-release event.
- The migration does not enroll existing students or migrate bcrypt credentials. Until an encrypted v5 credential is provisioned, student login fails closed. No legacy fallback exists.
- The migration does not create or modify any Auth users, passwords, roles, legacy columns, or Edge Functions.

## Review gates before any execution

1. Validate SQL syntax and all RPC return shapes on a disposable Supabase/PostgreSQL database matching the verified schema.
2. Test concurrent begin/finish calls, fifth/sixth attempts, expired windows, abandoned reservations, duplicate contact identifiers, missing v5 credentials, and successful reset.
3. Test Admin authorization, missing student, invalid envelope, audit atomicity, and that anon/authenticated cannot execute wrappers or access private tables.
4. Verify PostgREST resolves the public wrappers with service_role while private tables remain inaccessible through Data API.
5. Review FK behavior, RLS, grants, fixed search paths, and security-definer ownership.
6. Obtain separate, explicit approval naming the exact migration and target project before any production apply.
7. After approved execution, verify only the new objects and grants with read-only queries.

## Rollback boundary

Do not delete or rewrite legacy student/Auth records or bcrypt values. Any rollback of v5 objects must be separately reviewed, preserve audit evidence, and never disable existing student login.
