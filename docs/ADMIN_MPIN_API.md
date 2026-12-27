# Admin MPIN API — Owner-approved product requirements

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
Persetujuan pemilik pada 2026-12-27 saat ini mencakup penetapan keputusan dan pembaruan dokumentasi ini. Implementasi kode, perubahan Supabase/schema/data/RPC/RLS, secrets/key, Auth/login, migrasi, pengujian dengan credential nyata, dan deployment tetap memerlukan instruksi implementasi terpisah serta rencana migrasi yang aman. Jangan mengubah atau menghapus data/credential yang ada sebelum rencana disetujui.

## Historical v5 API implementation record

The remainder of this document describes the existing v5 implementation as historical technical context. It is not the desired final Admin experience and must not be treated as approval to retain a complicated workflow or to make implementation changes.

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
