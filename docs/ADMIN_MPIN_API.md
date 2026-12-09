# Admin MPIN API — v5

## Status
Route Handlers, protected Admin login/student list/MPIN page, and source-only migration are committed on `preview`. Route tests cover protected update/reveal APIs, same-origin checks, invalid input, and no-store responses. Trusted role-guard tests confirm authorization reads profiles.role and ignores user_metadata. They are not operational until the migration is validated and separately approved/applied and the server-side KEK keyring is configured.

## Admin student list
`/admin/students` requires `requireAdmin()` and reads only `id`, `full_name`, `whatsapp`, and `email_or_phone` from `public.students`. It does not select the legacy `mpin` column or expose credentials. Each row links to the protected MPIN management page. Query failures show a generic error without database details.

## Authorization and transport
Every API request calls `requireAdmin()`, revalidates the Supabase Auth user, and reads trusted `profiles.role`. Actor ID comes only from that verified user. Database RPCs independently re-check `profiles.role='admin'`. Responses are private/no-store; no request body, MPIN, envelope, key, or token is logged.

## Reveal
`POST /api/admin/students/{studentId}/mpin/reveal`
- Validates the student UUID and requires Admin.
- Calls public RPC wrapper `admin_reveal_student_mpin_v5(p_student_id,p_actor_id)`.
- Private implementation rechecks role, reads only the v5 envelope, records a secret-free `reveal` audit event, and returns encrypted envelope to the server.
- Node server decrypts with the KEK keyring and returns six digits only in the authorized response.
- Missing credential and denied access use a generic response.

The audit event records envelope release to the server before decryption. Valid-Admin attempts against a missing student or missing credential are recorded as failures; an application-layer decrypt failure still leaves the envelope-release event.

## Update
`PUT /api/admin/students/{studentId}/mpin`
- Request: `{ "mpin": "<exactly six digits>" }`.
- Requires Admin, validates UUID/MPIN, and enforces a 1 KB streaming byte limit even when Content-Length is absent or inaccurate.
- Encrypts with fresh per-record DEK and active server-side KEK before persistence.
- Calls `admin_update_student_mpin_v5(p_student_id,p_actor_id,p_envelope)`.
- Private implementation rechecks role and student identity, validates envelope structure, and atomically upserts the encrypted envelope plus a separate secret-free `update` audit event.
- Response contains success metadata only.

## Database-side guarantees
Private tables have RLS enabled and no direct grants to API roles. Public-schema wrappers exist only for PostgREST routing; they are SECURITY DEFINER, owned by postgres, fixed-search-path, and executable only by service_role. Underlying implementations and storage stay in private.

Audit events contain only event type, actor/student UUIDs, timestamp, outcome, safe reason code, and optional request ID. Never store plaintext MPIN, envelope, ciphertext, DEK, KEK, Auth tokens, or raw request bodies.

Do not read or write legacy `public.students.mpin`. No remote migration has been run.
