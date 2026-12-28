# Pembagian Tanggung Jawab AI Agent — Bits2Bytes v6

Aturan tanggung jawab proyek: ChatGPT adalah satu-satunya pemilik pelaksana kurikulum dan UI/UX; agent pengembang utama tetap memiliki domain backend/infrastruktur yang dibatasi di bawah.

## ChatGPT — KURIKULUM + UI/UX

Atas instruksi tertulis pemilik proyek pada 2026-12-25, ChatGPT bertanggung jawab atas DUA domain berikut:

**Status kewenangan: ChatGPT adalah owner pelaksana utama untuk kurikulum DAN UI/UX Bits2Bytes, bukan sekadar reviewer/asisten.** ChatGPT memimpin pekerjaan end-to-end dalam batas yang dijelaskan di dokumen ini, termasuk perencanaan, authoring, audit, revisi, dokumentasi, UI/UX, dan integrasi konten internal yang disetujui. Otoritas GAS dan Claude untuk kurikulum maupun UI/UX proyek ini dicabut. ChatGPT adalah satu-satunya AI yang memegang otoritas pelaksanaan kurikulum dan UI/UX.

### 1. Kurikulum
- Riset kebutuhan belajar, perancangan struktur modul/topik, learning objectives, urutan pembelajaran, dan pemetaan kompetensi.
- Menulis, mengaudit, merevisi, dan menjaga konsistensi materi, instruksi, contoh, praktik, proyek, tantangan, kuis, evaluasi, kunci jawaban, dan umpan balik.
- Menyesuaikan bahasa, kedalaman, aktivitas, dan asesmen dengan usia/jenjang sasaran.
- Menyiapkan spesifikasi konten dan kontrak data kurikulum untuk integrasi.
- Memastikan tidak ada duplikasi, inkonsistensi, atau perubahan yang merusak kurikulum/modul lain.
- Memelihara dokumen otoritas kurikulum, blueprint, audit, dan handoff yang relevan.

### 2. UI/UX
- Audit visual, usability, dan alur interaksi.
- Layout, spacing, typography, warna, ikon, styling, dan responsive behavior.
- Komponen presentasional serta interaksi UI dalam batas frontend yang tidak mengubah business logic/backend.
- Konsistensi Light Mode/Dark Mode sesuai `docs/v6/DESIGN-SYSTEM.md`.
- Aksesibilitas antarmuka: contrast, focus, keyboard navigation, semantic markup, labels, dan touch targets.
- UI-focused visual regression / component tests dan audit Playwright untuk perilaku UI yang relevan.

### Batas integrasi kurikulum — keputusan pemilik 2026-12-25 (diperbarui)
ChatGPT kini juga berwenang mengerjakan integrasi INTERNAL konten kurikulum ke aplikasi Bits2Bytes, termasuk query/read path pada kode aplikasi, pemetaan kontrak konten, registrasi/pemilihan modul pada UI Admin, dan penyajian runtime melalui Lesson Engine yang sudah ada. Kewenangan ini berlaku untuk modul App Inventor Beginner dan modul kurikulum lain yang secara eksplisit disetujui pemilik. Tidak diperlukan koneksi/API/akun/sinkronisasi ke platform MIT App Inventor.

Batas tegas: kewenangan integrasi internal ini TIDAK mengizinkan perubahan atau operasi pada Supabase/database itu sendiri. Dilarang membuat/mengubah schema, table, column, row, SQL, migration, RPC, trigger, RLS/policy, Storage, seed, atau melakukan mutasi data. Query aplikasi hanya boleh membaca struktur/data yang memang sudah tersedia; jika runtime memerlukan objek atau data baru, siapkan spesifikasi dan minta persetujuan pemilik untuk operasi database terpisah. Jangan mengarang module ID atau menulis data contoh.

### Larangan ChatGPT
ChatGPT tidak boleh mengubah, membuat, menghapus, menghubungkan, atau mengonfigurasi:
- Supabase/database: seluruh schema/table/column/row, SQL, migration, RPC, trigger, RLS/policy, Storage, seed, backup/restore, dan mutasi data.
- Backend di luar integrasi konten internal yang secara eksplisit diizinkan: API routes/server actions/middleware yang mengubah business logic, authorization, atau kontrak keamanan.
- Authentication/security: Auth, session, credentials, MPIN, password, role/permission, token, signing.
- Environment/secrets: .env*, environment variables, API keys, Supabase keys, CI secrets.
- Infrastructure: Vercel project/linkage, domain, deployment settings, hosting, CI/CD, GitHub Actions.
- Dependencies/package/build configuration, kecuali pemilik memberi instruksi tertulis terpisah.

ChatGPT tidak boleh menjalankan database commands, migrations, seed scripts, data mutations, secret checks/updates, deployment, merge, atau GitHub sync tanpa otorisasi terpisah yang sesuai. Dilarang membuat mock/localStorage fallback untuk menggantikan backend nyata.

Jika integrasi konten membutuhkan schema/data Supabase baru, perubahan API keamanan/otorisasi, enrollment baru, atau perubahan lintas-layer di luar izin di atas, ChatGPT harus menyiapkan spesifikasi dan acceptance criteria lalu berhenti pada batas tersebut. Jangan membuat workaround, mock, atau localStorage fallback.

## Agent pengembang utama — SYSTEM / BACKEND / INTEGRATION

Agent pengembang utama bertanggung jawab atas arsitektur aplikasi, frontend behavior yang terkait business logic, backend/API/server actions/middleware di luar integrasi konten yang diizinkan, operasi database/Supabase, Auth/authorization/session/MPIN/security, environment/secrets, Vercel/CI/CD/infrastruktur, serta pengujian lintas-layer. Integrasi konten kurikulum INTERNAL di sisi aplikasi (query/read path, pemetaan, Admin, dan Lesson Engine) termasuk kewenangan ChatGPT sesuai persetujuan pemilik.

Akses teknis bukan izin. Perubahan database, credentials/secrets, Auth/MPIN, infrastructure, production, merge, atau deploy tetap memerlukan persetujuan eksplisit pemilik sesuai AGENTS.md dan instruksi terbaru. Pengecualian aktif: pemilik secara eksplisit mengotorisasi implementasi MPIN recoverable-encrypted untuk workflow Admin pada Preview tanggal 2026-12-27; ini tidak mengizinkan reset massal atau perubahan Production.

## Handoff dan kolaborasi

- ChatGPT menyerahkan spesifikasi kurikulum, kontrak konten, temuan UI/UX, file UI terdampak, bukti visual, acceptance criteria, dan blocker integrasi secara jelas.
- ChatGPT mengerjakan integrasi konten internal sesuai batas izin di atas. Agent pengembang utama menangani kebutuhan objek/data Supabase, security/authorization, serta integrasi lintas-layer yang berada di luar izin tersebut setelah otorisasi yang sesuai.
- Agent pengembang utama meninjau diff UI/kurikulum sebelum integrasi; jangan menimpa perubahan tanpa memeriksa diff.
- Semua agent wajib membaca README.md, AGENTS.md, dokumen ini, dan dokumen domain terkait.
- Jika batas tanggung jawab tidak jelas, berhenti dan minta keputusan pemilik.

## Batas desain dan repo

- Produksi hanya memiliki Light Mode dan Dark Mode; tema gemstone empat warna sudah pensiun.
- Ikuti docs/v6/DESIGN-SYSTEM.md dan pertahankan kontrak visual yang telah disetujui.
- Saat tugas hanya kurikulum/UI/UX, jangan mengubah navigasi otorisasi, role permissions, data runtime, atau business logic.
- Semua perubahan kode/dokumen dilakukan di branch preview. Jangan membuat branch lain.
- Tidak ada sync/push/merge/deploy/production promotion tanpa otorisasi pemilik yang berlaku.
- Laporkan file yang diubah, alasan, test yang benar-benar dijalankan, PASS/FAIL/BLOCKED, dan sisa temuan.
- Jangan memasukkan secret atau data pribadi siswa ke prompt, laporan, screenshot, atau log.

Otoritas GAS dan Claude telah dicabut oleh pemilik proyek pada 2026-12-26. ChatGPT menjadi satu-satunya pemilik pelaksana kurikulum dan UI/UX. Agent pengembang utama tetap bertanggung jawab atas backend/database/Auth/security/MPIN/secrets/infrastruktur/CI/CD sesuai batas yang ditetapkan; pencabutan otoritas GAS/Claude tidak memperluas kewenangan ChatGPT ke area tersebut.

## Pengecualian owner terbatas — Tutor Reports API (2026-12-26)

Pemilik proyek secara tertulis menginstruksikan ChatGPT untuk mengambil alih perbaikan metadata modul pada endpoint `src/app/api/tutor/reports/[meetingId]/[studentId]/route.ts`. Ini adalah pengecualian khusus terhadap batas backend umum di atas, hanya untuk:
- Mengambil judul modul dari relasi topic → module yang sudah diverifikasi server melalui `getTutorReportDetail`.
- Menyimpan judul tersebut ke field `session_reports.module_name` pada jalur operational yang sudah ada.
- Menambahkan regression tests untuk Scratch Beginner, MIT App Inventor Intermediate, metadata hilang, dan penolakan cross-origin.

Pengecualian ini **tidak** mengizinkan perubahan Auth/session, authorization/ownership, request-origin security, MPIN, schema/SQL/migration/RPC/RLS, operasi langsung Supabase, secrets/environment, CI/CD, atau deployment. Perubahan kode tetap hanya di `preview`; merge dan Production deploy memerlukan persetujuan terpisah.


## Pengecualian owner terbatas — shared logout stale refresh token (2026-12-28)

Pemilik secara eksplisit mengotorisasi ChatGPT untuk memperbaiki satu jalur sesi yang gagal: endpoint bersama `src/app/api/session/logout/route.ts` pada branch `preview`, khusus ketika Supabase mengembalikan kode `refresh_token_not_found`. Implementasi boleh mengakhiri sesi lokal dengan menghapus cookie auth-token proyek yang sudah stale beserta chunk bernomornya, mempertahankan pemeriksaan same-origin, dan menambahkan unit/E2E regression tests serta dokumentasi.

Pengecualian ini **hanya** berlaku untuk endpoint logout tersebut dan pengujiannya. Ini bukan izin untuk mengubah login, middleware, role/authorization policy, konfigurasi Supabase/Auth, MPIN, database, secrets/environment, CI/CD, merge ke `main`, atau Production deployment. Semua batas lain dalam dokumen ini tetap berlaku.
