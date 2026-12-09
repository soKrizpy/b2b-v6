# Student MPIN Login — v5 Route Contract

## Status
The Next.js Route Handler and the source-only migration are committed on `preview`. They are not operational until the migration is validated and separately approved/applied. No remote Supabase object or data has been changed.

## Request and response
- `POST /api/student/login`
- JSON: `{ "phone": "<student contact>", "mpin": "<six digits>" }`
- Success: `200 { "success": true, "user": { "id": "...", "email": "..." } }`
- Wrong MPIN, unknown contact, missing v5 credential, or lockout: generic `401`.
- Invalid input: `400`; missing RPC/configuration: `503`.
- Response is private/no-store; no session tokens are returned in JSON.

## Sequence
1. Require JSON, enforce a 1 KB streaming byte limit (including when Content-Length is absent or inaccurate), and validate contact and six numeric MPIN digits.
2. Load and validate the server-side KEK keyring and create the privileged Supabase client before reserving an attempt. Missing key configuration fails without consuming a rate-limit slot.
3. Call public RPC wrapper `begin_student_mpin_login_v5(p_phone)`. The private implementation normalizes contact, atomically reserves an attempt in the dedicated v5 lockout table, and returns the UUID plus encrypted envelope only for exactly one matching student with a v5 credential.
4. Resolve the existing Auth user by the returned student UUID and require a confirmed email; initialize the SSR cookie client before MPIN comparison. An Auth lookup infrastructure error returns service-unavailable; a missing/unconfirmed email records a failed attempt and returns the generic login error.
5. Decrypt AES-256-GCM in the Node server runtime and compare six digits with `timingSafeEqual`. Corrupt/undecryptable ciphertext fails closed as a service error.
6. Call `finish_student_mpin_login_v5(p_phone,p_success)`. Success clears only the v5 attempt row; a failed fifth attempt applies the 15-minute lock. Legacy login lockout state is isolated.
7. Only after a correct MPIN, generate a one-time Auth magic link server-side and exchange its hash through the SSR cookie client. Verify the resulting user ID. No Auth user/password is modified and no token is returned in JSON.

## Lockout behavior
- Five attempts per 15-minute window.
- The fifth reservation is allowed to complete; a failed fifth attempt establishes a 15-minute lock. A sixth request is blocked.
- Reservations occur before decrypt/compare. An abandoned reservation counts as an attempt (fail-closed). v5 uses a dedicated lockout table and never changes legacy login attempts.
- Unknown contact and known contact without a v5 envelope both produce the same generic public login error.
- Successful verification clears only the v5 attempt row.

## Security boundaries
- Public-schema PostgREST wrappers are callable only by service_role. Their SECURITY DEFINER implementations and credential storage remain in private.
- Do not call legacy `verify_student_mpin`; it checks bcrypt against `public.students.mpin`.
- No legacy bcrypt fallback, no password change, no Auth user mutation, no plaintext logging, no ciphertext/key/token logging.
- Existing legacy login and Edge Function remain untouched.


## Latest rollout status — 2026-12-02

- Response body on successful login is `200 { "success": true, "user": { "id": "..." } }`; no email, Auth token, or session token is returned in JSON.
- Production remains on the legacy login route. The v5 login gate is temporarily enabled only on Vercel Preview branch `preview` for controlled end-to-end verification.
- 8/8 enrolled Production credentials use active KEK key ID `k2026-12-01`; all enrolled accounts have a unique valid normalized contact, confirmed Auth user, student role, and no active Auth ban.
- Preview student login URL: https://bits2bytes-git-preview-sokrizpys-projects.vercel.app/student/login. The owner must perform a live login check with Joni; do not share MPIN in chat.
- CI run [46832926543](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46832926543) passed. Live v5 login/session proof remains pending.
