# Kebijakan Wajib Pengujian — Bits2Bytes v6

Dokumen ini adalah aturan lintas-agent untuk Claude, ChatGPT, Kiro, Antigravity, dan agent coding lain. Berlaku untuk setiap perubahan aplikasi di repository `soKrizpy/b2b-v6`.

## Prinsip utama

**Perubahan yang memengaruhi perilaku atau alur pengguna harus diverifikasi dengan E2E yang relevan sebelum pekerjaan dinyatakan selesai.** Typecheck, Unit Test, dan Production Build tidak menggantikan E2E. Jangan mengklaim lulus tanpa hasil yang benar-benar diamati.

## Sebelum implementasi

1. Baca `AGENTS.md` dan `README.md`.
2. Baca `docs/v6/PERFORMANCE.md` dan dokumentasi domain/fitur yang terkait.
3. Periksa `playwright.config.ts`, script `test:e2e`, serta spesifikasi di `tests/e2e/` sebelum menulis atau mengubah test.
4. Identifikasi alur pengguna, role, halaman, API, dan integrasi yang terdampak.
5. Pastikan test menggunakan label/accessibility role dan kontrak UI aktual; jangan menyalin selector lama tanpa memeriksa komponen.

## Saat implementasi

- Tambahkan atau perbarui E2E untuk perubahan perilaku yang terlihat oleh pengguna atau lintas-role.
- Cakup jalur sukses dan kondisi gagal/otorisasi yang relevan.
- Jangan menghapus assertion, melemahkan ekspektasi, atau menandai test sebagai skipped hanya agar CI hijau.
- Jangan mengganti E2E dengan test komponen/unit bila yang perlu dibuktikan adalah alur antarlayar, autentikasi, API, atau persistensi.
- Gunakan akun/data uji dan environment yang memang disediakan. Jangan membuat atau mengubah data produksi untuk keperluan test.

## Trigger Playwright dan gerbang PR ke main

- Job `e2e` berjalan pada **setiap push ke branch `preview`**, termasuk perubahan dokumentasi/workflow dan push yang tree-nya tidak berubah. Tidak ada filter perubahan file yang boleh menandai E2E tidak diperlukan.
- Job E2E hanya berjalan pada event push tepercaya ke `preview`, bukan pada kode `pull_request`. Kredensial Supabase, MPIN, dan akun E2E tidak boleh diekspos ke kode PR.
- Untuk PR dari `preview` menuju `main`, job `e2e-pr-gate` mencari run push dari workflow yang sama dengan **head SHA PR yang persis sama**. Gate hanya PASS jika job `e2e` dan langkah `Run Playwright E2E` keduanya memiliki conclusion `success`.
- E2E yang tidak ditemukan, gagal, dibatalkan, atau memiliki langkah Playwright `skipped` membuat gate gagal. Gate menunggu maksimal 30 menit; tidak ada fallback yang menganggap SKIPPED sebagai PASS.
- E2E tetap wajib memverifikasi `E2E_BASE_URL` sebagai deployment Preview terisolasi dan menunggu `/api/deployment-info` melaporkan SHA yang sedang diuji. Production tidak boleh menjadi target.
- PR gate tidak menjalankan kode PR dan tidak menerima secret E2E; ia hanya membaca metadata workflow run melalui token GitHub dengan izin `actions: read`.

## Gerbang verifikasi sebelum selesai

Jalankan pemeriksaan yang sesuai dengan perubahan. Untuk perubahan aplikasi normal, periksa setidaknya:

1. Typecheck.
2. Unit Test.
3. Production Build.
4. Playwright E2E: `npm run test:e2e`.
5. Migration Smoke Test bila perubahan menyentuh migration/schema/kontrak database.

Selain menjalankan perintah lokal yang memungkinkan, periksa GitHub Actions untuk **commit Preview yang tepat**. Pastikan job `validate`, `e2e`, dan `migration-smoke` (jika relevan) sudah memiliki hasil final. Jangan menyimpulkan dari run commit sebelumnya.

### Status harus dilaporkan dengan jujur

- **PASS** — skenario benar-benar dijalankan dan lulus.
- **FAIL** — skenario dijalankan dan gagal.
- **SKIPPED** — test dilewati oleh runner/kondisi test; sebutkan skenario dan alasannya.
- **BLOCKED** — tidak dapat dijalankan karena prasyarat/environment/secret tidak tersedia; sebutkan yang kurang.
- **N/A** — pemeriksaan memang tidak relevan dengan perubahan, beserta alasannya.

Jika secret E2E tidak tersedia:
- Tetap jalankan test publik/independen yang tidak membutuhkan akun atau backend, bila tersedia.
- Jangan menyamakan test autentikasi penuh yang skipped dengan E2E lulus.
- Pisahkan hasil test publik, authenticated flow, dan migration smoke.
- Jangan mengarang hasil atau mengubah konfigurasi rahasia/Supabase untuk memaksa test berjalan.

## Jika E2E gagal

1. Baca log job dan trace Playwright yang relevan.
2. Temukan assertion, langkah, selector, dan akar penyebab yang sebenarnya.
3. Klasifikasikan apakah masalah berasal dari aplikasi, test/selector yang usang, data uji, environment, atau infrastruktur.
4. Perbaiki akar masalah; jangan sekadar memperlonggar test.
5. Jalankan ulang E2E dan pemeriksaan terkait pada commit terbaru.
6. Pastikan tidak ada regresi pada skenario lain.

## Laporan akhir wajib

Cantumkan tabel berikut dalam laporan pekerjaan:

| Pemeriksaan | Status | Bukti/keterangan |
|---|---|---|
| Typecheck | PASS / FAIL / BLOCKED / N/A | Perintah atau job dan hasil |
| Unit Test | PASS / FAIL / BLOCKED / N/A | Jumlah test dan hasil |
| Production Build | PASS / FAIL / BLOCKED / N/A | Job/perintah dan hasil |
| Playwright E2E | PASS / FAIL / SKIPPED / BLOCKED | Skenario yang benar-benar berjalan |
| Migration Smoke | PASS / FAIL / BLOCKED / N/A | Hanya jika relevan |

Sertakan juga branch, commit SHA, file yang diubah, link GitHub Actions, kegagalan yang ditemukan, dan batasan yang masih ada.

**Dilarang menyatakan pekerjaan siap dirilis jika E2E yang relevan belum memiliki hasil PASS atau status pengecualian yang dijelaskan secara eksplisit.** Status SKIPPED/BLOCKED bukan PASS.

## Aturan repo tetap berlaku

- Semua pekerjaan implementasi dilakukan di branch `preview`; hanya branch `main` dan `preview` yang boleh ada.
- Jangan merge ke `main`, deploy/promote Production, atau mengubah Supabase/Auth/MPIN/data tanpa persetujuan pemilik sesuai `AGENTS.md`.
- Perbarui README, dokumentasi teknis terkait, `docs/DECISION_LOG.md`, dan `docs/AI_HANDOFF.md` setelah perubahan bermakna.


## Bukti visual responsif untuk alur terautentikasi

- Jika acceptance mencakup dashboard atau halaman utama lintas-role, ambil screenshot dengan Playwright pada viewport desktop 1280px dan mobile 390px untuk setiap role/halaman yang diminta.
- Lampirkan screenshot menggunakan testInfo.attach agar tertanam dalam HTML report, lalu unggah playwright-report/ dan test-results/ sebagai GitHub Actions artifact.
- Jalankan assertion layout yang relevan (misalnya horizontal overflow) pada viewport yang sama. Screenshot tanpa assertion dan tanpa hasil run bukan bukti PASS.
- Test data-mutating harus mengikat target ke akun dummy yang secara eksplisit diizinkan; jangan memilih target pertama dari daftar gabungan bila daftar dapat memuat siswa lain.


## Prasyarat Quest Map untuk authenticated E2E

- Sebelum siswa Joni membuka Lesson Engine, E2E harus lebih dulu login sebagai Tutor dan menemukan kartu laporan yang secara eksplisit milik Joni.
- Ambil meeting ID dan student ID dari tautan laporan Joni yang sudah ditampilkan aplikasi; minta endpoint Tutor merilis topik dengan `studentId` Joni saja.
- Jangan memakai aksi batch `allStudents: true` pada test karena dapat membuka topik untuk siswa lain dalam kelas yang sama.
- Jika kartu Joni tidak tersedia atau release ditolak karena meeting/topik/enrollment tidak valid, hentikan test dengan pesan prasyarat yang jelas. Jangan membuat jadwal, mengubah enrollment, atau mengubah data siswa lain untuk memaksa test lulus.


## Selector laporan Tutor untuk data campuran

- Daftar evaluasi Tutor dapat memuat kartu sesi (memiliki tautan laporan) dan kartu informasi proyek (tidak memiliki sesi/tautan laporan).
- E2E yang membutuhkan laporan harus memilih kartu siswa yang memuat tautan `/tutor/reports/{meetingId}/{studentId}`, bukan kartu pertama yang hanya cocok dengan nama siswa.
- Jika tidak ada kartu yang memiliki tautan laporan, test harus gagal dengan pesan prasyarat yang jelas; jangan mengubah UI atau menyamarkan kegagalan sebagai keberhasilan.
