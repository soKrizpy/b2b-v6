# Admin MPIN API — Owner-approved product requirements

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
Pemilik mengotorisasi rollout MPIN recoverable-encrypted ke Production pada 2026-12-27. Rilis MPIN-only aktif di `main`; tidak ada perubahan selain cakupan MPIN yang dibutuhkan. Empat akun tanpa envelope dikonfirmasi tidak aktif dan tidak diubah. Jangan melakukan reset massal atau rotasi KEK sebelum backup terenkripsi dan restore test diverifikasi.

## Historical v5 API implementation record

The remainder of this document describes the existing v5 implementation as historical technical context. It is not the desired final Admin experience and must not be treated as approval to retain a complicated workflow or to make implementation changes.

## Status
Production and Preview now use the integrated Admin student detail flow for WhatsApp editing and MPIN reveal/update. The migration `20261227050144_student_mpin_clear_legacy_hash_after_enrollment` is applied. Admin updates atomically store the encrypted envelope and clear only that student's legacy bcrypt value. Both Admin and encrypted-login gates are enabled for Production and Preview.

## Admin student list
It does not select the legacy `mpin` column or expose credentials. Each row links to the protected Detail Siswa page, where WhatsApp and MPIN controls are together. Query failures show a generic error without database details.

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
Private implementation rechecks role and student identity, validates envelope structure, atomically upserts the encrypted envelope, clears the student's legacy bcrypt value in the same transaction, and writes a separate secret-free `update` audit event.
- Response contains success metadata only.

## Database-side guarantees
Private tables have RLS enabled and no direct grants to API roles. Public-schema wrappers exist only for PostgREST routing; they are SECURITY DEFINER, owned by postgres, fixed-search-path, and executable only by service_role. Underlying implementations and storage stay in private.

Audit events contain only event type, actor/student UUIDs, timestamp, outcome, safe reason code, and optional request ID. Never store plaintext MPIN, envelope, ciphertext, DEK, KEK, Auth tokens, or raw request bodies.

Preview Admin update stores the encrypted envelope and clears that student's legacy `public.students.mpin` value atomically. Existing hash-only records are not changed until Admin assigns a new MPIN. No plaintext is stored.
