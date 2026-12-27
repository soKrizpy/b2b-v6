# Student MPIN Login — Current requirements and historical v5 route

## Current rollout — 2026-12-27

Production deployment: `dpl_Edc7MJmRVbCeJ2416ANLvGK944R2` (`READY`), commit `4930391da84e7655462f2173b7a4187a4e12d342`, alias `https://bits2bytes.vercel.app`.
- 9 encrypted envelopes use active key ID `k2026-12-01`; 4 accounts without envelopes are inactive and untouched.
- Admin and encrypted-only login gates are enabled in Production and Preview.
- Production build passed 104 test files / 582 tests, compilation, lint/type checks, and static generation; Preview CI passed E2E and migration smoke.
- Recovery caveat: the encrypted backup artifact and restore test are not verified. Keep the current KEK unchanged until this is completed.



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
Pemilik mengotorisasi rollout encrypted-only login ke Production pada 2026-12-27. Login Production dan Preview sekarang menggunakan envelope AES-256-GCM dan tidak fallback ke bcrypt saat gate aktif. Empat akun tanpa envelope tidak aktif dan tetap tidak diubah.

## Historical v5 route contract

The active Production and Preview login routes require an encrypted envelope and never fall back to the legacy bcrypt verifier while `MPIN_V5_LOGIN_ENABLED=true`. The four inactive accounts without envelopes receive the generic login error and remain unchanged.

## Status
The Next.js Route Handler and migration are committed on `preview`. Migration `20261227050144_student_mpin_clear_legacy_hash_after_enrollment` is applied to Supabase; it updates the Admin MPIN RPC only. Preview login requires encrypted credentials and never falls back to bcrypt.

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
The legacy `verify_student_mpin` Edge Function remains only for the disabled-gate Production compatibility path. It is never invoked by Preview when `MPIN_V5_LOGIN_ENABLED=true`.
- Preview with `MPIN_V5_LOGIN_ENABLED=true` never invokes the legacy bcrypt verifier; missing encrypted credentials fail closed with a generic login error.
- The legacy Edge Function and disabled-gate route remain in source only as a disabled-gate compatibility path. Production and Preview currently enable encrypted-only login; no bcrypt fallback occurs while the gate is true.


## Latest rollout status — 2026-12-02

- Response body on successful login is `200 { "success": true, "user": { "id": "..." } }`; no email, Auth token, or session token is returned in JSON.
- Production and Preview both enable `MPIN_V5_LOGIN_ENABLED=true`; the active key ID is `k2026-12-01`.
- 8/8 enrolled Production credentials use active KEK key ID `k2026-12-01`; all enrolled accounts have a unique valid normalized contact, confirmed Auth user, student role, and no active Auth ban.
- Preview student login URL: https://bits2bytes-git-preview-sokrizpys-projects.vercel.app/student/login. The owner must perform a live login check with Joni; do not share MPIN in chat.
- CI run [46832926543](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46832926543) passed. Live v5 login/session proof remains pending.


## Rollout status — 2026-12-27

- Production and Preview have both `MPIN_V5_LOGIN_ENABLED=true` and `MPIN_V5_ADMIN_ENABLED=true`. The server-side keyring uses active key ID `k2026-12-01`.
- A matching student with an encrypted envelope is verified only by decrypting that envelope server-side. A matching student without an envelope fails closed; there is no bcrypt fallback in Preview. Admin must assign a new MPIN from Detail Siswa.
- Admin update stores the new encrypted envelope and clears that student's legacy bcrypt value in the same database transaction. This makes the encrypted value authoritative for future login.
- Current read-only snapshot: 13 students; 9 encrypted envelopes; 4 without an envelope; 12 legacy bcrypt values. The four accounts without envelopes are confirmed inactive and intentionally unchanged. Do not bulk-reset.

- Exact-commit CI run `52059755527` passed TypeScript/unit validation, migration smoke, and Playwright E2E. The E2E job was rerun after the Preview login gate was enabled.
