# Audit Read-Only — Admin User Management

**Tanggal:** 2026-12-07  
**Repository:** `soKrizpy/bits2bytes-v5`  
**Branch:** `preview`  
**Source commit saat audit:** `f4945f718ce02b1ae24568b9c1d50a107b8db9a0`  
**Supabase:** project existing `enfqoofluceqrlcjemfu`  
**Metode:** inspeksi source GitHub + katalog PostgreSQL/Supabase secara read-only.

> Tidak ada file aplikasi, schema, row, Auth user, MPIN, policy, function, secret, konfigurasi Vercel, atau deployment yang diubah. Tidak ada build, test, CI, atau deploy yang dijalankan.

## Ringkasan eksekutif

Konsep **Pengguna → Kelola Siswa / Kelola Tutor** dapat dibangun dengan fondasi data yang sudah ada, tetapi model penugasan saat ini belum memenuhi keputusan multi-mapel dan aturan satu modul aktif. Ada dua ketidaksesuaian data penting yang perlu dibereskan melalui rencana migrasi terpisah sebelum UI baru dihubungkan ke operasi tulis.

### Temuan prioritas

1. **P1 — Tutor assignment masih global per siswa, bukan per mapel.** `tutor_student_assignments` tidak memiliki kolom mapel/subject. Unique partial index `tutor_student_assignments_one_active_tutor_per_student` mengunci satu Tutor aktif untuk satu siswa tanpa membedakan mapel. Hal ini menghalangi kebutuhan multi-mapel di masa depan.
2. **P1 — Aturan satu modul aktif belum dijamin database dan saat ini dilanggar data.** `student_modules` hanya memiliki status `active | paused` dan unique constraint pasangan `(student_id, module_id)`, tetapi tidak ada unique partial index/trigger yang membatasi satu status active per siswa. Snapshot read-only menemukan 5 siswa memiliki 2 modul aktif. Jangan mengubah status siswa-siswa tersebut secara otomatis; perlu rekonsiliasi dan persetujuan pemilik.
3. **P1 — Alur tambah pengguna belum tersedia di source Admin.** Halaman saat ini hanya menampilkan daftar siswa dan tautan pengelolaan MPIN. Tidak ditemukan halaman/endpoint tambah siswa, tambah tutor, edit profil, atau kelola modul. Tidak ada halaman Kelola Tutor.
4. **P2 — Penugasan Tutor terpisah di Operasional dan memakai asumsi lama.** UI menyebut “Tutor utama setiap siswa”; API membuat relasi tanpa subject. Setelah model multi-mapel disiapkan, pengelolaan relasi sebaiknya dipusatkan di Pengguna dan tetap memakai satu sumber data yang sama dari kedua sisi profil.
5. **P2 — Quest Map belum generik untuk banyak modul.** Implementasi saat ini mengunci modul Begin to Scratch dengan ID 11 dan menampilkan satu pulau. Belum ada tampilan daftar semua modul yang ditugaskan, termasuk modul paused yang harus terlihat tetapi terkunci.

## 1. Struktur Admin saat ini

- Navigasi Admin di `src/components/admin-shell.tsx` berisi Overview, **Siswa**, Jadwal, Materi & Proyek, dan Operasional.
- `/admin/students` memuat profil dengan role `student`, nama, WhatsApp, dan tautan Kelola MPIN.
- Daftar siswa menggunakan `src/lib/admin/list-students.ts`; data profil dibaca server-side dengan Supabase service client setelah `requireAdmin()`.
- Tidak ada daftar Tutor atau halaman manajemen Tutor di area Admin.
- Tidak ada endpoint/server action pembuatan akun atau edit profil pengguna pada tree source Admin yang diperiksa.
- Penugasan Tutor saat ini berada di `/admin/operations/assignments`, bukan di halaman Siswa.
- Halaman dan API MPIN sudah terpisah di `/admin/students/[studentId]/mpin` dan `/api/admin/students/[studentId]/mpin`; alur ini harus dipertahankan, tidak digabung ke payload daftar pengguna.

## 2. Fondasi database yang ditemukan

### Role dan profil

- `profiles`: PK `id` sekaligus FK ke `auth.users(id)`; kolom `full_name`, `role`, `timezone`, `language_preference`, `email`.
- Constraint role hanya menerima `admin | teacher | student`. Label UI “Tutor” berarti role database `teacher`.
- `students.id` adalah FK ke `profiles.id`; pembuatan siswa memerlukan Auth user + profile role student + row students.
- Tutor saat ini hanya memerlukan Auth user + profile role teacher; belum ada tabel profil tutor terpisah.
- Inspeksi trigger pada `auth.users`, `profiles`, dan `students` tidak menemukan trigger non-internal yang otomatis membuat profile/student row. Alur onboarding harus membuat komponen tersebut secara eksplisit dan menangani kegagalan parsial.
- Snapshot role saat audit: 1 Admin, 2 Teacher, 12 Student. Ini angka saat audit, bukan kontrak tetap.

### Relasi Tutor–Siswa

- `tutor_student_assignments` saat ini berisi `tutor_id`, `student_id`, `status`, `created_by`, `created_at`, `ended_at`; tidak ada subject/mapel.
- Trigger `private.validate_tutor_student_assignment()` memvalidasi bahwa Tutor memiliki role teacher dan siswa memiliki profile role student + row students.
- RLS mengizinkan Admin mengelola assignment; SELECT juga tersedia bagi Tutor terkait dan siswa terkait.
- Unique partial index `tutor_student_assignments_one_active_tutor_per_student` pada `student_id` untuk status active adalah pembatas utama yang harus direvisi untuk multi-mapel.
- Index `tutor_student_assignments_one_active_pair` juga mencegah pasangan Tutor–Siswa aktif duplikat.
- Snapshot data: 8 riwayat assignment, 7 aktif, 1 inactive. Angka ini tidak menyertakan identitas personal.

**Implikasi desain:** relasi masa depan harus subject-scoped. Rekomendasi struktur target adalah katalog `subjects`, relasi subject pada modul, serta subject pada assignment Tutor–Siswa. Aturan unik aktif menjadi satu Tutor per `(student_id, subject_id)`, bukan satu Tutor per student global. Tutor tetap boleh menangani banyak siswa pada subject yang sama. Perlu strategi backfill untuk semua assignment lama ke subject Coding sebelum constraint baru diterapkan.

### Penugasan modul

- `student_modules` sudah merupakan tabel operasional yang dipakai source Lesson Engine; kolom utama `student_id`, `module_id`, `status`, `created_at`.
- Status dibatasi menjadi `active | paused`; pasangan `(student_id, module_id)` unik.
- RLS memiliki kebijakan Admin untuk INSERT/UPDATE/DELETE dan kebijakan SELECT untuk siswa pemilik atau Admin.
- Belum ada constraint/trigger yang memastikan hanya satu row `active` per siswa.
- Snapshot saat audit: 23 penugasan modul, 17 active dan 6 paused; 5 siswa memiliki dua modul active. Ini menunjukkan data saat ini belum memenuhi aturan produk baru.
- Tabel `enrollments` ada tetapi snapshot jumlah row = 0. Source Quest Map membaca `student_modules`; jangan membuat sistem assignment kedua atau memindahkan sumber kebenaran ke `enrollments` tanpa keputusan dan rekonsiliasi.
- `modules` memiliki `is_active` global. Ini berbeda dari status penugasan per siswa: modul global yang tersedia dapat tetap berstatus paused untuk siswa tertentu.

**Implikasi desain:** jadikan `student_modules` sumber kebenaran assignment modul. Operasi pergantian modul aktif harus atomik: pause modul aktif lama dan aktifkan target dalam satu transaksi/RPC. Setelah data lama direkonsiliasi, enforce satu active per student di database (misalnya unique partial index). Jangan hanya mengandalkan dropdown/UI.

## 3. Source behavior yang perlu diperbarui

- `src/lib/admin/tutor-assignments.ts` mengambil semua Tutor/Siswa dan 100 assignment terbaru; tidak mengelompokkan berdasarkan mapel.
- `src/app/admin/operations/assignments/page.tsx` secara eksplisit menyatakan satu siswa hanya dapat memiliki satu Tutor aktif.
- `src/app/api/admin/operations/assignments/route.ts` POST menerima `tutorId` dan `studentId`; PATCH mengakhiri assignment aktif. Route memeriksa same-origin dan `requireAdmin()`, lalu menggunakan authenticated SSR client. Validasi role tambahan ada pada trigger database.
- `src/lib/lesson-engine/quest-map.ts` dan `src/lib/lesson-engine/student.ts` saat ini menggunakan `BEGIN_TO_SCRATCH_MODULE_ID = 11`; peta belum mengambil semua modul milik siswa.
- Halaman Quest Map hanya menampilkan satu pulau aktif. Belum ada daftar pulau paused yang tampil sebagai kartu/node terkunci.
- `src/lib/supabase/admin.ts` menegakkan server-only dan memverifikasi URL ke project Supabase yang disetujui. Pertahankan batas ini.

## 4. Auth, RLS, dan MPIN

- `requireAdmin()` memanggil `auth.getUser()` dan membaca role terpercaya dari `profiles`; jangan menggantinya dengan role dari client metadata.
- Admin read helpers menggunakan service-role client server-only. Jangan pernah memindahkan service key ke browser.
- RLS `profiles` hanya mengizinkan SELECT profile sendiri untuk authenticated (serta service_role); `students` memiliki policy SELECT untuk row sendiri. Admin server list saat ini mengandalkan service role.
- RLS `student_modules` dan `tutor_student_assignments` sudah menyediakan jalur Admin dan pembatas relasi yang relevan. Perubahan subject-scoped harus mengaudit ulang seluruh policy dan helper tutor.
- Jangan mengembalikan kolom `students.mpin`, ciphertext, key material, atau rahasia MPIN di daftar/detail pengguna.
- Jangan mengubah nilai MPIN, alur login, Auth users yang sudah ada, atau data siswa lama saat membangun tab Pengguna.

## 5. Rekomendasi arsitektur tab Pengguna

**Navigasi Admin:** ganti label Siswa menjadi Pengguna.

**Pengguna → Kelola Siswa**
- Daftar/pencarian/filter siswa.
- Dialog Tambah Siswa dan Edit Profil.
- Detail siswa dengan bagian: Profil, Tutor per Mapel, Modul, dan akses MPIN (tautan ke halaman MPIN yang sudah ada).
- Assign beberapa modul; satu Active, sisanya Paused.
- Menampilkan modul Paused sebagai terkunci di dashboard siswa.

**Pengguna → Kelola Tutor**
- Daftar/pencarian Tutor.
- Dialog Tambah Tutor dan Edit Profil.
- Detail Tutor dengan siswa binaan dikelompokkan per mapel.
- Assign siswa ke Tutor dari sisi Tutor; tindakan ini membuat/mengubah row relasi subject-scoped yang sama seperti assign dari profil siswa.

Gunakan dialog untuk create/edit singkat. Gunakan halaman detail atau panel lebar untuk assignment, tabel, dan riwayat. Jangan menumpuk manajemen kompleks ke modal kecil.

## 6. Urutan implementasi yang disarankan

1. Tetapkan subject Coding sebagai subject pertama dan definisikan katalog subject yang dapat diperluas.
2. Rekonsiliasi migration baseline source dengan schema live sebelum menulis migration; repository belum memuat seluruh sejarah pembentukan schema inti.
3. Rancang migration additive untuk subject, relasi module-subject, assignment subject-scoped, dan unique active tutor per student+subject. Backfill assignment lama ke Coding dengan dry-run/report terlebih dahulu.
4. Audit data `student_modules` yang memiliki lebih dari satu active. Buat laporan pemetaan modul aktif untuk persetujuan Admin; jangan mengubah otomatis.
5. Tambahkan atomic server-side RPC untuk switch active module dan constraint satu active per siswa setelah data bersih.
6. Implementasikan alur create user yang aman: Auth Admin API di server, profile, lalu students row untuk role student; gunakan rollback/compensation jika salah satu langkah gagal. Tidak boleh membuat akun dummy atau menimpa user lama.
7. Implementasikan Pengguna UI dan API dengan validasi Zod/server, audit log perubahan, pagination, serta tes otorisasi/RLS.
8. Ubah tutor roster/report/meeting scope agar subject assignment dihormati, lalu perluas Quest Map untuk menampilkan modul Active dan Paused.
9. Jalankan test/build/CI dan browser regression hanya setelah diminta/disetujui pemilik. Deployment tetap menunggu izin terpisah.

## 7. Acceptance criteria sebelum fitur dianggap siap

- Admin dapat membuat Tutor dan Siswa baru; Auth/profile/student records konsisten atau semua perubahan gagal dengan aman.
- Role hanya dapat diubah oleh Admin dan tidak dapat dipalsukan melalui client metadata.
- Satu siswa dapat memiliki satu Tutor aktif per subject; Tutor dapat memiliki banyak siswa; siswa dapat memiliki Tutor berbeda pada subject berbeda.
- Tutor tidak dapat melihat siswa/subject yang tidak ditugaskan kepadanya, termasuk lewat API langsung.
- Siswa dapat memiliki banyak modul; tepat satu aktif; sisanya paused dan tampil terkunci.
- Pergantian modul aktif atomik dan tidak pernah meninggalkan dua modul aktif.
- Riwayat assignment Tutor dan modul tetap tersedia; tidak menghapus progres/riwayat.
- MPIN, legacy Auth, database Production, branch main, dan domain Production tidak berubah.
- Semua operasi sensitif diuji server-side dan melalui RLS; tidak ada build/deploy tanpa persetujuan.

## 8. Batas audit

Audit ini membaca source GitHub pada commit yang disebut di atas dan katalog Supabase live. Audit ini bukan pengujian browser atau runtime; tidak menjalankan SQL mutasi, tidak menguji flow pembuatan akun (karena route belum ada), dan tidak mengubah data yang ditemukan tidak sesuai aturan produk.
