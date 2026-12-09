# Production MPIN v5 Migration Record — 2026-12-01

## Approval and target
- Owner explicitly approved applying the additive MPIN v5 migration to the existing Supabase project and preparing server-side KEK configuration.
- Supabase project: `enfqoofluceqrlcjemfu` (`https://enfqoofluceqrlcjemfu.supabase.co`).
- GitHub source: `soKrizpy/bits2bytes-v5`, branch `preview`.
- Migration source: `supabase/migrations/20261201130000_student_mpin_v5.sql`.
- Applied through Supabase migration tooling on 2026-12-01. Supabase migration history recorded version `20261201154316`, name `student_mpin_v5_envelope_and_audit`.

## What was installed
- `private.student_mpin_v5_login_attempts`: isolated v5 hashed-identifier lockout state.
- `private.student_mpin_credentials`: per-student versioned AES-256-GCM envelope records.
- `private.student_mpin_audit_events`: secret-free Admin reveal/update audit events.
- Service-role-only public RPC wrappers for v5 login begin/finish and Admin reveal/update, backed by private SECURITY DEFINER functions.
- RLS enabled and direct application-role table privileges revoked on the three new private tables.

## Post-migration verification
- Read-only checks confirmed all three tables and all four public RPC wrappers exist.
- Routine privilege inspection confirmed `service_role` and `postgres` are the only listed executors for the new public RPCs; no `anon` or `authenticated` grants were found.
- Student table still contains 12 rows and all 12 legacy `students.mpin` values remain non-null. The migration did not delete, rewrite, or migrate those values.
- No student credentials have been enrolled into v5; the new credential table is not yet populated.
- No live student login, Admin reveal, or Admin update was performed after migration.

## Important current blockers
1. The Next.js `/api/student/login` route still invokes the existing `student-mpin-login` Edge Function and therefore still uses the legacy bcrypt verifier. Do not switch it to v5 until the v5 login/session exchange and legacy compatibility path are implemented and tested.
2. No production KEK/keyring has been generated or configured. Do not enroll or change student MPINs until a 32-byte KEK is available in the correct server-side environment and a separate encrypted backup with independently stored recovery material has been created and restore-tested.
3. Vercel project `bits2bytes` (project ID `prj_Ekeez0NDKZAW4oSL56sjm6tr5Dwz`) is currently Git-linked to `soKrizpy/b2b-v2`, not `soKrizpy/bits2bytes-v5`. Its current deployment is from branch `main` of the old repository. Do not add v5 KEK secrets to this project or change its Git link until the owner approves the exact Vercel project/repository reconnection plan.
4. Existing inactive-account handling uses Supabase Auth bans through the `admin-manage-user` Edge Function. The user-requested account status updates have not been applied in this migration operation.
5. Supabase security review also reports pre-existing `private.admin_deactivation_lock` with RLS disabled. This table was not changed. Review its schema exposure and safe remediation separately; do not apply an automatic policy-less RLS change.
6. The security advisor also reports existing warnings for `public.get_my_parent_hub_module(bigint)` being executable by authenticated users as SECURITY DEFINER and Supabase Auth leaked-password protection being disabled. These were not changed by this migration.

## Change boundaries
- No legacy MPIN bcrypt value, Auth identity/password, profile, student record, learning history, invoice, tutor assignment, or other business data was changed.
- No Edge Function was redeployed.
- No Vercel environment variable, Git link, deployment setting, alias, or domain was changed.
- No deployment or merge to `main` was performed.
- Future KEK setup must target the actual v5 Vercel project/environment only after the Git-link mismatch is resolved and backup/recovery requirements are met.


## Vercel link verification correction — 2026-12-01

The earlier statement in this record that the `bits2bytes` project was still linked to `soKrizpy/b2b-v2` is superseded by the subsequent verified Vercel connection:
- Project: `bits2bytes` (`prj_Ekeez0NDKZAW4oSL56sjm6tr5Dwz`)
- Git repository: `soKrizpy/bits2bytes-v5`
- Preview branch: `preview`
- Preview deployments for the updated source reached `READY`.

This correction concerns only the Vercel Git link and Preview deployments. It does not mean a KEK or recovery backup has been configured. The Preview environment still lacks `SUPABASE_SECRET_KEY`; the existing privileged key remains Production-only. No Production deployment, Production secret change, student MPIN enrollment, or account mutation occurred.


## Additive DEK rewrap migration and live snapshot — 2026-12-02

- The additive migration `supabase/migrations/20261201170000_student_mpin_v5_rewrap.sql` was subsequently approved and applied to the same Production project. Supabase migration history records version `20261201165835`, name `student_mpin_v5_rewrap`.
- The migration adds service-role-only encrypted-envelope pagination and DEK rewrap RPCs, audited `rewrap` outcomes, and optimistic concurrency protection. It does not change MPIN plaintext/ciphertext or legacy MPIN values.
- Read-only snapshot: 12 students; 5 v5 credential envelopes; 7 missing; all 12 legacy MPIN fields non-null; 12 audit events (5 successful updates, 6 successful reveals, 1 failed reveal, no rewrap events).
- No claim is made that a live batch rewrap has run. The RPC/job must be separately exercised and audited before declaring rotation operational.
- The Admin save was reported successful by the owner; this database snapshot confirms five stored credentials, but does not identify or expose MPIN values.
- Keep v5 student login gated off until enrollment scope, live end-to-end role/session tests, lockout/deactivation tests, and final security review pass.


## Enrollment scope and latest live verification — 2026-12-02

- Owner confirmed Farras Fauzan, Hami, Kenzie, and Nazmi remain excluded from v5 enrollment.
- Haufan, Rayyan, and Zaky are in scope and owner reports enrollment complete. Read-only Production checks confirm a v5 credential row exists for each of those three and none exists for the four excluded accounts.
- Current counts: 12 students; 8 encrypted v5 credential rows; 4 students without credentials; 18 audit events; 8 successful update events; 0 successful rewrap events.
- Identity checks tested credential presence only. No MPIN plaintext or encrypted envelope contents were read. All 12 legacy MPIN fields remain preserved.
- No live batch DEK rewrap is claimed. Student v5 login remains gated off pending E2E login/session, lockout/deactivation, Admin authorization, and final security/regression tests.
- GitHub Actions run [46828999138](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46828999138) passed typecheck, unit tests, production build, and disposable PostgreSQL 17 migration/RPC smoke.
