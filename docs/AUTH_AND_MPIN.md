# Authentication, Roles, and Student MPIN

## Admin detail input regression — 2026-12-28

- The Admin detail component now shares tested helpers for six-digit MPIN validation and numeric input sanitization. Leading zeroes are preserved; non-digits are removed before the six-character limit.
- Regression tests cover sanitization/validation and a Playwright detail-page UI check with a mocked reveal response. The E2E test does not access or change a real student's credential.
- Frontend-only correction; server-side Admin authorization, reveal API, encryption envelope, keyring, database, and existing student credentials are unchanged.

## Current rollout — 2026-12-27

Production deployment: `dpl_Edc7MJmRVbCeJ2416ANLvGK944R2` (`READY`), commit `4930391da84e7655462f2173b7a4187a4e12d342`, alias `https://bits2bytes.vercel.app`.
- 9 encrypted envelopes use active key ID `k2026-12-01`; 4 accounts without envelopes are inactive and untouched.
- Admin and encrypted-only login gates are enabled in Production and Preview.
- Production build passed 104 test files / 582 tests, compilation, lint/type checks, and static generation; Preview CI passed E2E and migration smoke.
- Recovery caveat: the encrypted backup artifact and restore test are not verified. Keep the current KEK unchanged until this is completed.



> Security and migration decisions in this document were recorded during the v5 predecessor work. Preserve them as historical context only.


## Keputusan Pemilik — Pengelolaan MPIN yang Dapat Dipulihkan (2026-12-27)

Keputusan ini adalah kebijakan MPIN aktif dan menggantikan aturan freeze serta keputusan v5 terdahulu yang bertentangan.

### Kebutuhan produk Admin
- Pada detail siswa, Admin yang telah terautentikasi dan terotorisasi dapat melihat nomor WhatsApp dan MPIN siswa yang sedang berlaku.
- Admin dapat mengubah nomor WhatsApp tanpa harus mengganti MPIN.
- Admin dapat langsung menetapkan/mengganti MPIN enam digit siswa.
- Tampilan dan alur Admin harus sederhana; jangan mewajibkan prosedur operasional MPIN v5 yang berbelit-belit untuk pekerjaan rutin tersebut.

### Model penyimpanan dan batas keamanan
- MPIN harus disimpan dalam bentuk enkripsi yang dapat didekripsi kembali oleh backend yang berwenang. Hash satu arah tidak memenuhi kebutuhan reveal berulang.
- Dilarang menyimpan MPIN sebagai plaintext di database, log, source code, backup tidak terenkripsi, atau respons umum.
- Gunakan authenticated encryption (AES-256-GCM envelope encryption dengan DEK per record dan KEK server-side) atau desain setara yang ditinjau secara keamanan. Kunci hanya boleh berada di secret store server-side; sediakan rotasi dan pemulihan kunci yang dapat diuji.
- Reveal dan update hanya boleh dilakukan melalui operasi server-side dengan pemeriksaan role Admin dan otorisasi target siswa. Respons sensitif harus private/no-store; jangan pernah mengirim MPIN atau envelope melalui daftar siswa umum.
- Catat peristiwa reveal/update tanpa mencatat MPIN, ciphertext, DEK, KEK, token, atau request body sensitif.
- Login siswa tetap menggunakan MPIN enam digit dan harus diverifikasi server-side dengan proteksi percobaan berulang. MPIN bukan password Supabase Auth.
- Hash bcrypt lama tidak dapat dibalik menjadi MPIN asli. Jangan mengklaim dapat memulihkannya, jangan menghapus atau mengganti diam-diam. Akun lama yang hanya memiliki hash memerlukan rencana migrasi/penggantian MPIN yang disetujui pemilik.
- Perubahan nomor WhatsApp dan perubahan MPIN harus menjadi operasi terpisah agar edit kontak tidak memicu reset MPIN.

### Batas otorisasi pekerjaan
Pemilik mengotorisasi rollout MPIN recoverable-encrypted ke Production pada 2026-12-27. Rilis MPIN-only aktif di Production dan Preview. Empat akun tanpa envelope dikonfirmasi tidak aktif dan tetap tidak diubah. Tidak ada reset massal.

## Current v6 session refresh requirements (2026-12-13)

- Supabase Auth sessions use the existing `@supabase/ssr` cookie flow. Never manually read, log, copy, expose, or mutate access/refresh token values.
- The request middleware must cover both protected role pages and their protected API prefixes (`/api/admin/:path*`, `/api/tutor/:path*`, `/api/student/:path*`). It refreshes the session once per request and forwards updated cookies to the downstream Route Handler and browser response.
- When `@supabase/ssr` supplies cache headers alongside rotated cookies, apply them to the response (including `Cache-Control: private, no-store`) so a CDN cannot cache another user's session.
- Distinguish authentication failure (HTTP 401; ask the user to sign in again) from authorization failure (HTTP 403; authenticated identity does not have the required trusted `profiles.role`). Never display an expired session as an Admin-role denial.
- Supabase's current SSR troubleshooting guidance notes that invalid refresh tokens commonly indicate a stale token reaching the server. Re-authentication is the recovery path; do not weaken role checks, RLS, or database RPC permissions to hide the failure.
This operational hardening does not authorize changes to Auth users, existing sessions, MPINs, database schema/data, or Supabase project settings, except the separately owner-authorized MPIN workflow described in the implementation status below.

## Critical invariant
Student login uses an application-level **six-digit MPIN**. Do not silently replace this with a Supabase Auth password, random code, or a different credential model.

## Keep credential layers separate
The student's MPIN is the credential entered in the Bits2Bytes UI. Supabase Auth session credentials are an internal authentication mechanism. Do not expose or equate the two. Never store a plaintext Supabase Auth password in the student table or browser.

## Security requirements
- MPIN verification and sensitive MPIN mutation happen server-side.
- Never return MPIN hashes to browser clients.
- Never log MPIN values, hashes, session tokens, or secrets.
- Apply rate limits and abuse protections to login attempts.
- Use constant-time-safe verification primitives supplied by the chosen secure implementation.
- Validate contact identifier and MPIN format on the server.
- Authorize Admin MPIN changes on the server, not merely through UI visibility.
- Record security-relevant administrative changes without recording the MPIN itself.
- Keep student identity/contact data unchanged during MPIN updates unless a separate explicit change is requested.
- Do not bulk-reset, generate random MPINs, or change the hashing scheme without explicit approval and a tested migration plan.

## Legacy findings (historical, verify before use)
Prior read-only inspection found bcrypt hashes in `public.students.mpin`, a private setter function using bcrypt, a public admin wrapper, and an Edge Function named `student-mpin-login` that verified MPIN server-side before establishing a Supabase Auth session. This is a historical description, not proof of current live behavior.

Bcrypt hashes cannot be reversed to reveal original MPIN values. Never claim that a hash can be decrypted or that a rebuild automatically restores the original code.

## Admin MPIN management
The intended product capability includes a secure Admin workflow to set/update a student's six-digit MPIN. Before implementation:
1. Inspect the current schema and actual auth flow.
2. Define the exact server-side mutation contract.
3. Verify Admin role and target student authorization.
4. Ensure database update and any Auth/session coordination have safe failure handling.
5. Preserve contact identifiers and unrelated student fields.
6. Add tests for success, invalid input, unauthorized actor, unknown student, and partial failure.
7. Never expose the stored hash or plaintext MPIN in list/detail APIs unless a separately approved secure product requirement explicitly demands a one-time reveal flow.

## Student login acceptance criteria
- Valid contact + valid MPIN establishes the correct student's session.
- Invalid MPIN does not reveal whether the contact exists.
- A student cannot authenticate as another student.
- Rate limiting and generic error behavior are verified.
- Session cookies/tokens are handled securely.
- Student queries are restricted to the authenticated student's own records by server authorization and RLS.

## No changes to legacy system
Do not modify legacy Auth users, MPIN hashes, Edge Functions, functions, policies, or student rows during initial v5 foundation work. Any reuse or migration requires a documented plan and explicit owner approval.


## Live legacy audit findings — 2026-12-01

The current legacy database confirms that `students.mpin` is text and contains bcrypt hashes using cost 12; hashes cannot be reversed to recover original MPINs. The setter validates exactly six digits and hashes server-side. The private verifier normalizes phone identifiers and applies a 5-failure / 15-minute lockout window. The login Edge Function calls the verifier with service_role, then creates and exchanges a magic-link token to establish a Supabase Auth session.

**Critical exposure to avoid in v5:** the legacy database grants `authenticated` SELECT privilege on the `students.mpin` column, while a SELECT RLS policy lets a student read their own row. Do not reproduce this grant. The column UPDATE privilege also exists for authenticated, but the inspected students policies include no UPDATE policy; do not rely on column grants as authorization.

The legacy wrappers `admin_set_student_mpin` and `verify_student_mpin` are service_role-executable and not executable by anon/authenticated. The Admin management Edge Function manually verifies the bearer token and checks the actor's database role. The student login Edge Function has `verify_jwt=false` because it is a pre-session login endpoint; it validates the input and performs verification server-side.

The inspected legacy Admin update code can return an error after partial changes if WhatsApp is submitted without a new MPIN: it calls the setter with a null MPIN after updating profile/Auth fields, but the setter requires six digits. v5 must separate contact updates from MPIN updates and use atomic operations or tested rollback.

Full details: [Legacy Audit 2026-12-01](./LEGACY_AUDIT_2026-12-01.md). No legacy authentication code or database setting was changed during the audit.


## Production source integration mismatch — 2026-12-01

The exact Vercel production commit inspected during Stage 0 uses `SignInForm → /api/auth/signin → Supabase Auth signInWithPassword`. That route does not invoke the deployed `student-mpin-login` Edge Function or `verify_student_mpin`. The Admin create action sets the Supabase Auth password to the entered MPIN and inserts the MPIN into `students.mpin`; the Admin update action calls `admin_set_student_mpin` only and does not update the Supabase Auth password. This creates two credential stores that can drift: after an Admin MPIN update, the database hash may change while Auth still accepts the old password. This is a confirmed source-level mismatch; no live login attempt was performed.

The Admin student query also selects `students.mpin` and returns it in a record passed to a client component. v5 must never include MPIN or its hash in client-facing query results.

**Open owner decision:** prior project instructions included a preference against hashing, while the recommended secure architecture is one-way hash storage with server-side verification. Do not decide this silently. Recommended compromise: store a one-way hash; Admin sets a new six-digit MPIN and can see/copy it once immediately after saving, but cannot retrieve the existing code from the database later. If the owner requires retrievable plaintext, explain and explicitly approve the additional risk before implementation.

The deployed login flow and the Edge Function flow must not coexist as competing authorities in v5. Choose one authoritative server-side flow and test both MPIN updates and subsequent student login end-to-end.


## Admin creation path mismatch — verified 2026-12-01

The production Admin `AddStudentForm` dispatches the `createStudent` Server Action. The inspected action creates the Auth account with the MPIN as its Auth password and inserts the six-digit MPIN directly into `students.mpin`, instead of using the bcrypt setter RPC. The current database has no non-internal trigger on `students`; an aggregate read confirmed the 12 existing rows are all bcrypt cost-12 hashes. This means the deployed create path is inconsistent with the current stored format and appears capable of writing plaintext for newly created students. No student was created to test this.

The Admin list query also selects `mpin` and passes the record into a client component. v5 must not do this. Use one server-side create/update/verify contract and test the complete lifecycle.


## Historical owner decision — v5 MPIN (2026-12-01; superseded 2026-12-25)

Historical record only. This section no longer authorizes implementation or changes. The owner-approved 2026-12-27 recoverable-encryption policy at the top of this document supersedes it.

- MPIN format: exactly six digits.
- Admin capability: authorized Admin can reveal the current MPIN repeatedly and update it through Dashboard Admin.
- v5 storage: AES-256-GCM envelope encryption; random 256-bit DEK per MPIN record, wrapped by a server-side KEK.
- Ciphertext envelope: versioned; includes algorithm/version, KEK key identifier, wrapped DEK nonce/ciphertext/tag, and MPIN ciphertext nonce/ciphertext/tag. Bind encryption using AAD containing the student identifier and purpose/version.
- No one-way MPIN hashing in v5. No plaintext MPIN storage.
- Decryption is backend-only after a fresh server-side Admin authorization check. Never include MPIN or ciphertext in general student list/detail responses.
- KEK is held only in server-side deployment secrets. Keep old KEKs available during rotation; rewrap DEKs with the active KEK; maintain separately protected encrypted backup and tested recovery/revocation procedures.
- Login, reveal, and update are separate backend operations. Rate limits and lockout are persistent and server-enforced. Audit reveal and update separately without recording MPIN, ciphertext, DEK, KEK, or session tokens.
- Student MPIN is not the Supabase Auth password. Do not equate the two credential layers.
- Legacy bcrypt hashes, Auth users, login functions, Edge Functions, policies, and student rows remain unchanged. Bcrypt hashes cannot be reversed; do not claim legacy MPINs can be recovered from them.
- Phase 2 source code and migration files may be committed to GitHub `preview`; executing SQL/migrations or changing any remote Supabase object/data still requires separate operation-specific approval.

## Phase 2 implementation boundary

The first implementation slice is the server-side cryptographic primitive and tests. It does not create a database table, connect to Supabase, expose an API, or alter legacy data. Admin authorization, login/session establishment, persistent lockout/audit schema, and migration remain subsequent Phase 2 work and must be implemented against the verified existing schema with no remote execution.


## Current implementation override — existing production Supabase only (2026-12-01)

The owner has explicitly selected the existing project `enfqoofluceqrlcjemfu` and instructed that Supabase must not be changed. Until a separate operation-specific approval is given:

- Student login calls the existing deployed `student-mpin-login` Edge Function, which uses the existing bcrypt verifier and persistent legacy lockout. The v5 route must not call `begin_student_mpin_login_v5` or require a v5 KEK for this compatibility path.
- The Edge Function response is consumed server-side. The returned access/refresh tokens are passed to the request-scoped SSR client's `auth.setSession`, which writes cookies. Tokens are not returned in the website API response.
- After session establishment, the app verifies the student's trusted `profiles.role` is `student`; a role mismatch clears the session.
- Admin and Tutor authenticate with their existing Supabase Auth email/password. Server-side guards revalidate the Auth user and read `profiles.role`; Tutor is the database role `teacher`.
- Admin student list selects only `id, full_name, whatsapp, email_or_phone`. It does not select `students.mpin` and does not expose a legacy hash.
- Legacy bcrypt MPIN cannot be revealed. The v5 Admin reveal/update UI is not linked from the live-compatible Admin student list because its RPCs/tables do not exist in the untouched production database.
- Reusing the existing login Edge Function does not modify its code or schema, but a real login naturally creates an Auth session and updates the existing rate-limit counter. Automated tests must mock the Edge Function; do not perform real-account attempts without an explicit test window.
- The final AES-256-GCM v5 storage decision remains in force for a future separately approved v5 migration. It is not active against the legacy database.

This section supersedes earlier implementation descriptions above where they say the current student route uses v5 RPCs. No production Supabase object, account, MPIN, password, Edge Function, or data was modified by this code adaptation.


## Read-only compatibility verification — 2026-12-01

The selected live project is `enfqoofluceqrlcjemfu`. A read-only schema/policy check confirmed:

- `profiles_self_select` allows an authenticated user to read only their own profile row. Role guards now use the request-scoped SSR client to read that trusted `profiles.role`, avoiding service-role access for Admin/Teacher/Student role checks.
- `students` has a self-row SELECT policy. The student landing page now reads only the authenticated student's `full_name` through the SSR client.
- The existing `admin-list-users` Edge Function validates the bearer token, checks the actor's database role is Admin, and returns account/profile data plus student grade/WhatsApp without selecting the MPIN column. The Admin student page now invokes this existing function rather than querying all students with a v5 server key.
- Account-presence query found Joni as `student`, Tabrizi Rifky as `teacher`, and Admin as `admin`. Their Auth email addresses exist and are confirmed. No email addresses, passwords, or MPINs were read or exposed.
- No real login attempt was made. A real student login updates the existing legacy lockout counter and creates an Auth session; that is expected operational behavior and is not part of read-only verification.


## Shared parent WhatsApp — implementation update (2026-12-04)

Owner-approved behavior: one parent/guardian WhatsApp number may be associated with multiple student accounts. The WhatsApp number is a family contact, not a unique student identifier.

- Each student retains a separate Auth identity, profile, learning data, reports, and independently managed six-digit MPIN.
- When the v5 login rollout flag is enabled, `begin_student_mpin_login_v5` reserves one rate-limited attempt for the normalized phone and returns up to ten encrypted credential candidates associated with that phone.
- The Next.js server decrypts each candidate envelope using the server-only keyring and performs constant-time MPIN comparisons. Exactly one match is required before creating an Auth session.
- No match, duplicate MPIN across siblings (ambiguous match), unknown phone, or lockout returns the same generic login error. The system never selects the first child arbitrarily.
- An account without an enrolled v5 credential cannot log in through this flow; other enrolled siblings sharing the number remain eligible.
- Login lockout remains scoped to the normalized guardian phone, so repeated guesses cannot be distributed across sibling accounts. A successful login clears that phone's counter.
- Migration `20261204240000_allow_shared_parent_whatsapp_login.sql` updates only the v5 login RPC. It does not update student rows, WhatsApp values, MPIN envelopes, Auth users, or legacy bcrypt data.
- The legacy Edge Function fallback remains unchanged. Therefore shared-number login requires `MPIN_V5_LOGIN_ENABLED=true`; verify that Preview's runtime flag is enabled before owner browser acceptance.
- Tests cover distinct MPIN selection and reject duplicate-MPIN ambiguity. Browser acceptance for two real sibling accounts is still required; do not claim it has passed until observed.



## Admin-created accounts and recoverable credentials — 2026-12-11
- New student accounts use a generated internal Auth email and random Auth password; the student's login credential remains the six-digit MPIN associated with the supplied WhatsApp contact. MPIN is stored only as a v5 AES-256-GCM envelope using the existing student-bound AAD and Admin update RPC.
- New Tutor accounts use the supplied email/password. The password is stored separately as a Tutor-bound AES-256-GCM envelope; it is never stored in plaintext. Admin-only reveal/update endpoints revalidate the Admin role, use no-store responses, and write secret-free audit events.
- Supabase Auth does not provide a way to read an existing Tutor password. Existing Tutor accounts can be reset by Admin to a new password, which is then stored encrypted. Existing legacy student bcrypt MPINs cannot be reversed; only a new MPIN can be set through the v5 encrypted credential flow.
- Student creation requires both `MPIN_V5_ADMIN_ENABLED=true` and `MPIN_V5_LOGIN_ENABLED=true`. Tutor creation and password reveal/update require `TUTOR_PASSWORD_V1_ENABLED=true` plus the Tutor password migration and server-side KEK keyring.
- Source migration `20261211170000_tutor_password_v1.sql` is not applied. Do not enable the Tutor flow until the owner approves the migration and verifies key backup/recovery. No live account or credential was changed during implementation.


## Historical v5 implementation notes

The remaining v5-specific implementation and operational notes below are historical evidence only. They do not override the 2026-12-27 owner decision above. In particular, any statement that Admin may not reveal an existing MPIN, that one-way hashing is the preferred final product behavior, or that the MPIN v5 workflow is the required Admin experience is superseded. Preserve legacy records until an approved migration plan is executed.


## Implementasi aktif yang disetujui — Preview (2026-12-27)

- Detail Siswa menjadi satu tempat untuk edit WhatsApp dan lihat/ganti MPIN.
- Preview login hanya menerima encrypted envelope. **Tidak ada fallback bcrypt** saat `MPIN_V5_LOGIN_ENABLED=true`.
- Empat akun tanpa envelope tidak dapat login di Preview sampai Admin menetapkan MPIN baru dari Detail Siswa. Hash lama tidak dapat dibalik menjadi MPIN asli; jangan mengarang atau mengirim MPIN pengganti.
- Snapshot baca-saja: 13 siswa, 9 envelope, 4 tanpa envelope, 12 nilai bcrypt lama (8 akun memiliki keduanya, 4 hanya hash). Nilai hash-only tidak diubah massal.
- Migration Supabase `20261227050144_student_mpin_clear_legacy_hash_after_enrollment` telah diterapkan. Fungsi Admin menyimpan envelope dan menghapus hash siswa dalam transaksi yang sama.
- Production login sekarang memakai encrypted-only flow (`MPIN_V5_LOGIN_ENABLED=true`) dan tidak memiliki fallback bcrypt. Empat akun tanpa envelope tidak aktif dan sengaja dibiarkan; akun tersebut akan ditolak dengan respons login generik sampai Admin melakukan penggantian MPIN secara sengaja.
- Implementasi MPIN-only sudah dirilis ke Production. Jangan rotasi atau hapus KEK aktif sebelum backup terenkripsi dan restore test berhasil diverifikasi.
