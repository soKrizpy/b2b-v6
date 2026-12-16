# Bits2Bytes v6 — Current Project Authority

> **AI agent ownership:** GAS is strictly UI/UX-only. The primary development agent owns system/backend/integration work. All agents must follow [docs/AI_AGENT_RESPONSIBILITIES.md](docs/AI_AGENT_RESPONSIBILITIES.md) and `AGENTS.md`. GAS must not touch database/Supabase, backend, Auth/MPIN, secrets/environment, Vercel/infrastructure, CI secrets, or deployment.

> **Updated:** 2026-12-15. This block is the current release/source-of-truth summary. Dated notes below it are historical work records unless explicitly reaffirmed here.

## Active repository and infrastructure
- **Active application repository:** soKrizpy/b2b-v6. The older soKrizpy/bits2bytes-v5 repository is historical and is not the source for the current Vercel project.
- **Branches:** main is the stable/production branch; preview is the only development/release-candidate branch.
- **Existing Vercel project:** bits2bytes, linked to soKrizpy/b2b-v6. Preserve https://bits2bytes.vercel.app and the existing project linkage.
- **Existing Supabase project:** enfqoofluceqrlcjemfu. No new project, relink, domain change, or database replacement is authorized.

## Current release checkpoint — 2026-12-14
- Preview application baseline: fa365374b08b755ea3b8f7554b44253b83f3105d.
- Preview deployment: READY for that exact commit; the preview alias is https://bits2bytes-git-preview-sokrizpys-projects.vercel.app.
- GitHub Actions run #596 (49335777250) on that exact commit: validate PASS, Playwright E2E PASS, migration-smoke PASS.
- Vercel Preview build: READY. The production branch remains on its previous main commit until the release PR is merged.
- Release PR: #11, preview → main. Re-run verification after documentation updates and merge only when the PR head SHA has matching green CI and a READY Preview deployment.
- Release scope includes the Student hero/progress-card contrast contract, Student topbar layout, responsive workspace navigation, and Student dashboard query optimization. The latest main Supabase server-key precedence fix is included.
- No live Supabase schema/data migration, Auth/MPIN change, student-data mutation, or Vercel relink is part of this release.

## Scratch curriculum authority — 2026-12-15

- **Selected beginner Scratch module:** `Scratch Beginner — 16 Topik`, database module ID `29`. This is the sole selected Scratch curriculum for current Student, Tutor, and Admin workflows.
- **Archived curriculum:** `Begin to Scratch`, database module ID `11`, is archived (`modules.is_active = false`). It is excluded from the Student module resolver and module picker. Its topics, lesson content, quiz records, release history, student progress, reports, meetings, and certificates are retained as historical data; they are not physically deleted.
- Active assignments from module 11 are carried forward as active assignments to module 29. Existing module-29 assignments are preserved. Historical module-11 assignments are retained and paused.
- Final Boss assessment ID `2` and its 20 questions are reassigned to module 29; historical certificate records remain attached to module 11.
- Module 29's database-authored topic content is authoritative. The old source-authored `begin-to-scratch-steps.ts` pack remains explicitly scoped to archived module 11 and must not be rendered for module 29.
- Student lesson workspace headings use the topic's actual module title from the database; never hardcode `BEGIN TO SCRATCH` for shared workspace UI.
- The earlier 12-topic course outline and Begin to Scratch delivery notes below are historical and superseded where they conflict with this decision. Keep them for traceability, not as active curriculum instructions.

## Current visual and performance contracts
- Workspace theme selector has exactly two production modes: Light and Dark. The retired four-gemstone direction is not an active theme specification.
- Student hero fill is blue (#3B82F6) in Light Mode and lime (#84CC16) in Dark Mode. Keep the progress-card copy readable in both modes, including at 0%.
- Student home uses a lightweight active-module lookup and loads detailed progress once; keep the all-enrolled-modules helper for screens that need every module.
- Student topbar keeps the learning tagline before the Light/Dark control on desktop and mobile. Shared workspace navigation owns the responsive mobile action slot.

## Rule precedence and superseded notes
1. Current instructions in this block, AGENTS.md, and docs/v6/TESTING_AND_E2E_POLICY.md take precedence.
2. Earlier dated notes that say a particular build, merge, or deployment is pending describe their own historical checkpoint; do not treat them as the current status.
3. The owner explicitly authorized the 2026-12-14 release PR #11 and its Production promotion after exact-commit CI and Preview checks pass. This is a one-release authorization only; it does not grant blanket permission for future releases or any Supabase/Auth/MPIN/data changes.
4. Earlier gemstone/violet theme directions are superseded by docs/v6/DESIGN-SYSTEM.md. Keep the old notes as history; do not delete them or use them as current implementation guidance.

---

## Optimasi beban dashboard siswa — 2026-12-14\n\n- Halaman `/student` sebelumnya memuat seluruh modul dan lima kelompok data progres melalui `getStudentEnrolledModules`, lalu memuat kembali data kurikulum dan lima kelompok progres untuk modul aktif melalui `getBeginToScratchTopicList`.\n- Kini halaman beranda hanya mengambil modul aktif (enrollment + status modul), kemudian memuat rincian progres satu kali. Helper daftar seluruh modul tetap dipertahankan untuk halaman yang membutuhkan data lengkap.\n- Tidak mengubah autentikasi, kebijakan akses, perhitungan progres, jadwal, tampilan, atau data Supabase.\n- Menambahkan unit test untuk pemilihan modul aktif dan memastikan helper ringkas tidak meminta data topik/progres.\n- Cakupan hanya branch `preview`; tidak menjalankan build/deploy, tidak mengubah `main`, Production, atau database.\n\n## Student hero fill dan kontras progress card — 2026-12-14

- Light Mode: fill hero `#3B82F6` (biru), seluruh copy hero dan teks progress card putih. Progress card memakai permukaan gelap transparan, track putih transparan, dan fill putih.
- Dark Mode: fill hero `#84CC16` (lime), seluruh copy hero dan teks progress card `#172033`. Progress card memakai permukaan gelap transparan; track hijau gelap transparan dan fill `#365314`.
- CTA juga memakai pasangan warna kontras: Light putih dengan teks biru tua; Dark `#172033` dengan teks putih.
- Cakupan hanya Student dashboard welcome hero dan progress card. Jangan mengubah isi/data progres, layout, navigasi, atau perilaku tema.
- Regresi E2E/visual wajib memeriksa `/student` dalam Light dan Dark, termasuk kicker, greeting, deskripsi, label "Progres kamu", angka persen, label "Progres topik selesai", track/fill, dan CTA. Pastikan teks progress card terbaca, termasuk saat nilai 0%.
- Jangan menggunakan assertion warna teks putih untuk Dark Mode atau teks gelap untuk Light Mode; verifikasi pasangan warna sesuai mode di atas.

## 2026-12-14 — Kontrak topbar Student dan acuan E2E (preview)

- **Desktop/laptop (>760px):** wordmark Student tetap berada di sidebar. Topbar kanan menampilkan urutan `Belajar · Praktik · Berkarya`, lalu tombol Light/Dark Mode.
- **Mobile (≤760px):** logo dan wordmark `bits2bytes` berada di kiri atas; di sisi kanan topbar, teks `Belajar · Praktik · Berkarya` tetap terlihat dan diikuti tombol Light/Dark Mode. Teks tersebut tidak boleh disembunyikan pada breakpoint mobile.
- ThemeSwitcher Student menjadi anak dari `.workspace-topbar-tools`, bukan bagian dari kelompok identitas kiri. Jangan memindahkannya kembali ke sebelah wordmark.
- **Acuan regresi E2E:** uji halaman `/student` pada viewport desktop (mis. 1280×800) dan mobile (mis. 390×844). Desktop: sidebar brand terlihat dan topbar tools menampilkan tagline + tombol mode. Mobile: `.student-mobile-brand` terlihat di kiri; `.workspace-topbar-tools > span` dan `.workspace-theme-control` terlihat bersama di kanan, dengan tagline sebelum tombol mode.
- Gunakan selector struktur yang stabil (`.student-topbar`, `.student-mobile-brand`, `.workspace-topbar-tools`, `.workspace-theme-control`) dan assertion visibility/order. Jangan mengandalkan posisi absolut atau mengharapkan tagline hilang pada mobile.
- Perubahan ini hanya layout/presentasi dan acuan pengujian; tidak mengubah autentikasi, role, navigasi, data, atau Supabase.

## 2026-12-14 — Palet dark produksi diperbaiki sesuai rencana (preview)

- Blok `html[data-theme="dark"][data-mode="dark"]` yang sebelumnya ungu (`#120E1D`) diganti palet yang disetujui: canvas `#070A09`, surface `#10161A`, border dan teks sekunder biru-putih `#C3CFE9`.
- Aksen per peran: primary lime `#B7E432`, secondary teal `#31D3C4`, tertiary emas `#DEBA4A`. `--accent`, `--accent-strong`, dan `--accent-tint` ikut lime, sehingga aksen biru default tidak lagi tampil di navigasi dan tautan.
- Catatan: palet lama tercatat sebagai "master board" yang tidak boleh diganti tanpa persetujuan pemilik. Perubahan ini disetujui pemilik. Master board di dokumen perlu diperbarui agar tidak bertentangan.
- Verifikasi: token terhitung di browser sudah sesuai; build lokal dan test PASS. Dashboard belum dirender karena butuh login.
## 2026-12-14 — Palet dark mode baru dan layout mobile (preview)

- Mode gelap sekarang memakai palet hasil sampling: latar `#070A09`, kartu `#10161A`, teks `#F5F7F6`, teks sekunder `#C9D2CE`, dan teks subtle `#94A3A0`.
- Aksen per peran: lime `#B7E432` untuk aksi utama dan progres, teal `#31D3C4` untuk sekunder dan info, dan emas `#DEBA4A` untuk pencapaian. Token primary v6 dan palette ikut lime di mode gelap.
- Kontras diverifikasi: teks utama 16.9:1 di kartu, teks sekunder 11.8:1, teks subtle 6.95:1, dan teks tombol `#0A0F0C` di lime 13:1.
- Login mode gelap dirapikan: kartu, input, label, tab aktif, tombol utama, dan tagline mengikuti palet. Gradient oranye lama hanya diganti di mode gelap.
- Layout mobile (≤560px): padding konten siswa diperkecil, ruang bawah ditambah agar tidak tertutup bottom nav, dan node peta quest sedikit lebih lebar.
- Verifikasi: typecheck PASS, unit test PASS (517), `next build` lokal PASS, screenshot login mode gelap di 390px dan 1280px. Dashboard siswa, tutor, dan admin belum dirender karena butuh login Preview.
- Belum dilakukan: maskot login yang lebih ramah anak (ekspresi masih tegas) dan audit visual dashboard.
## 2026-12-14 — Perbaikan submission proyek: hardcoded module ID (preview, belum dipush)

- **Akar masalah:** RPC `lesson_engine_submit_project` dan `lesson_engine_review_project` masih membatasi topik dan pertemuan ke `module_id = 11`. Topik 146 (modul 29) yang sudah diterbitkan dan dirilis ke Joni ditolak database dengan pesan "Topic is not published".
- **Migrasi baru:** `supabase/migrations/20261214090000_lesson_engine_project_module_scope.sql`. Hanya dua pengecekan modul yang berubah; release, status published, tahap wajib, revisi, dan versioning tetap. Migrasi lama tidak diubah. Migrasi ini belum diterapkan ke database mana pun.
- **Route submission:** error validasi database dipetakan ke respons spesifik (400, 403, 409), bukan 503. Error tak dikenal tetap 503 dengan pesan aman, dan detail teknis hanya masuk log server.
- **Test:** 6 test perilaku baru untuk pemetaan error di route submission. Test RPC tingkat database (topik modul 29 berhasil submit, topik belum published ditolak, dan seterusnya) belum dibuat karena butuh database integrasi yang tidak tersedia di sandbox.
- **Belum dilakukan:** push ke `origin/preview`, build, deploy, merge ke `main`, dan perubahan database remote. Push tidak dilakukan karena workflow CI menjalankan E2E pada setiap push ke `preview` dan Git Integration Vercel berpotensi memicu deploy.
- **Catatan:** RPC kuis (`lesson_engine_*_quiz`) dan `stage4_test_*` masih memiliki `module_id = 11`. Di luar cakupan perbaikan submission ini, dan perlu audit terpisah.

## 2026-12-14 — Status E2E Admin/Tutor release (preview)

- CI #516 menemukan asumsi fixture yang keliru: setelah Tutor membuka topik lebih dahulu, halaman Admin menampilkan status akses gabungan sebagai **Terbuka** dan tidak lagi menyediakan tombol Admin untuk topik tersebut. Ini bukan bukti bahwa endpoint Admin gagal.
- Playwright diperbarui untuk mengambil meeting dan student ID dari kartu laporan Joni tanpa menjalankan Tutor release terlebih dahulu. Admin kemudian wajib membuka topik yang masih terkunci; test memverifikasi statusnya berubah. Setelah itu Tutor menjalankan endpoint release yang terikat pada meeting dan siswa Joni.
- Alur Student memverifikasi tautan Quest Map untuk ID topik yang dibuka Admin dan membuka Workspace melalui URL topik yang sama. Pengujian tetap menargetkan akun dummy Joni saja.
- Perubahan E2E: commit `844f648b336447dbe8aee16feb6939bd59816242`. Dokumentasi ini tidak menyatakan E2E sudah lulus: hasil CI untuk commit tersebut belum tersedia/terverifikasi saat catatan dibuat.
- Sesuai instruksi pemilik, jangan menjalankan build atau deploy manual. Fokus pada inspeksi log CI, perbaikan test/source yang terbukti perlu, dan verifikasi run pada SHA Preview terbaru. Tidak ada perubahan `main`, Production, Supabase, Auth/MPIN, atau data siswa lain.

## 2026-12-14 — Koreksi CI #505: akses Workspace setelah Admin release

- CI #505 mengonfirmasi halaman Admin dan Quest Map sudah melihat event Admin, tetapi Workspace siswa masih 404 karena query akses Workspace menambahkan filter prefix source_ref yang tidak dipakai oleh dua pembaca lainnya.
- Filter akses kini konsisten: hanya release_source meeting atau admin_release; validasi enrollment aktif, modul aktif, topik published, dan role penulis event tetap dipertahankan. Detail root cause dan batas perubahan: docs/DECISION_LOG.md.
- CI #505: validate/build/unit/migration-smoke PASS; E2E FAIL. Perbaikan berikutnya harus lulus E2E lintas-role sebelum dinyatakan selesai.

## 2026-12-13 — Tanda centang aksesibel dan wording password Tutor (preview)

- Tanda centang dan simbol status ("✓", "↷", "●") pada tombol tahap pelajaran, tombol buka topik Tutor, dan kompetensi laporan kini disembunyikan dari pembaca layar. Kata status tetap terlihat.
- Pesan di daftar Tutor admin saat fitur password belum aktif kini berbunyi: "Pengelolaan password Tutor belum tersedia. Hubungi pengembang untuk mengaktifkannya." Keputusan ini dipilih oleh pemilik produk (opsi B).

## 2026-12-13 — Audit dan perbaikan UI (preview)

- **Tombol login tidak lagi disabled saat form kosong.** Form sekarang memvalidasi saat dikirim dan menampilkan pesan jelas ("Isi nomor WhatsApp dan MPIN 6 digit terlebih dahulu." atau "Isi email dan kata sandi terlebih dahulu."). Tidak ada permintaan ke API saat validasi gagal.
- **Kontras tautan "Lewati ke konten utama"** dinaikkan dengan latar `#1d4ed8` (sekitar 6,7:1, sebelumnya sekitar 3,1:1).
- **Ukuran teks minimum 12px** untuk seluruh label dan teks informasi di `globals.css` dan `v6-tokens.css` (89 aturan dinaikkan dari 6–11px).
- **Bintang penilaian** di Parent Hub memiliki label aksesibel ("N dari 5 bintang").
- **Emoji dan tanda centang dekoratif** (🏆, ✓) disembunyikan dari pembaca layar dengan `aria-hidden`.
- Verifikasi: typecheck PASS, unit test PASS (501), `next build` PASS, halaman publik sudah dicek ulang lewat screenshot dan audit kontras.
- **Belum diverifikasi:** tampilan dashboard siswa, tutor, dan admin setelah perubahan ukuran font. Sandbox tidak punya konfigurasi Supabase dan tidak bisa menjangkau deployment Preview, sehingga halaman yang butuh login belum bisa dirender. Perlu dicek di Preview.

## 2026-12-13 — Peninjauan copy area materi dan operasional admin (preview)

- **Sisa copy dan istilah:** pesan API "enrollment" menjadi "pendaftaran siswa"; "Preview Topik" menjadi "Pratinjau Topik"; "Reset" menjadi "Atur Ulang"; "Draft" di area admin menjadi "Draf". Istilah "Invoice" dan "Final Boss" tetap.
- **Glosarium:** label yang berlaku sekarang didokumentasikan di `docs/UI_UX_BLUEPRINT.md` bagian 11.
- Verifikasi lokal untuk copy ini: typecheck PASS dan unit test PASS (501).

- **Area 5 (materi dan proyek admin):** tautan kembali menjadi "Kembali ke Beranda Admin"; label "PROYEK UTAMA" menjadi "PROYEK".
- **Area 6 (operasional admin):** label Inggris diganti ke Indonesia ("Kelas & Presensi", "Penugasan Tutor", "Laporan Progres Bulanan", "Sertifikat", "Manual oleh Admin"); "Overview" menjadi "Operasional"; "Teacher Notes" menjadi "Catatan Tutor"; "Draft" dan "Published" di editor laporan menjadi "draf" dan "dipublikasikan".
- **Istilah yang dipertahankan:** "Invoice" tetap dipakai karena umum di dunia bisnis. Pesan kebijakan Gemini Free Tier tidak diubah karena berisi informasi privasi yang penting.
- **Selector E2E diperbarui** mengikuti label baru (Kuis, Simpan Draf, Catatan Tutor, Beranda, Laporan Progres Bulanan). Assertion tidak dilemahkan.
- Verifikasi lokal: typecheck PASS, unit test PASS (501), `next build` PASS, Playwright publik PASS (1), alur autentikasi SKIPPED karena secret E2E belum tersedia.

## 2026-12-13 — Peninjauan copy area admin, Tutor, dan siswa (preview)

- **Copy area 4 diterapkan:** label enrollment menjadi "Terdaftar" dan "Daftarkan & Aktifkan"; tombol dan pesan jeda memakai "dijeda"; kicker jadwal admin memakai "RUANG ADMIN"; form jadwal admin dan Tutor memakai "Link kelas" agar seragam; catatan MPIN dan kredensial login dibuat lebih jelas bagi admin.
- **Catatan jadwal:** sesi dengan presensi atau berstatus selesai tidak dapat diubah atau dihapus. Kalimat ini sekarang sama di area admin dan Tutor.
- **Catatan siswa yang terlewat sebelumnya:** pesan kosong modul sekarang berbunyi "Admin menambahkan modul untukmu", bukan "enrollment".
- **Tidak diubah:** kalimat password Tutor "Kelola password akan aktif setelah migrasi kredensial Tutor..." tetap, karena fitur ini masih bergantung pada `TUTOR_PASSWORD_V1_ENABLED` dan migrasi (lihat `docs/AUTH_AND_MPIN.md`). Rewording menunggu keputusan pemilik produk.
- **Tidak diubah:** istilah operasional admin "rewrap DEK" dan "rotasi kunci enkripsi", karena admin perlu istilah yang akurat untuk operasi ini.
- Verifikasi: seluruh test lulus dan typecheck berhasil. Tidak ada perubahan database atau konfigurasi.

## 2026-12-13 — Parent Hub query sesuai skema laporan Stage 3 (preview)

- Memperbaiki query laporan Parent Hub: tabel terisolasi `stage3_test_session_reports` menyimpan `topic_id`, bukan kolom denormalisasi `topic` atau `session_date`.
- Query tabel Stage 3 kini hanya meminta kolom yang tersedia dan mengambil judul topik melalui relasi foreign key `topics(title)`. Label topik tetap tampil; tanggal yang ditampilkan tetap memakai `submitted_at`.
- Jalur tabel operasional `session_reports` dipertahankan dengan select field yang sudah ada.
- Menambahkan regresi unit test untuk kontrak select dan rendering judul topik, serta memperluas Playwright alur lintas-role agar membuka Parent Hub setelah Tutor mengirim laporan dan memverifikasi Catatan Tutor.
- Perubahan hanya source, test, dan dokumentasi di `preview`. Tidak ada migrasi, Supabase mutation, perubahan data/Auth/MPIN, merge `main`, atau Production deployment.



## 2026-12-13 — Konsistensi label login publik (preview)
- Dua tab login publik menggunakan label **Siswa** dan **Tutor**. Istilah lama **Aku Siswa** dan **Staf** tidak digunakan pada UI publik.
- Panel siswa tetap memakai nomor WhatsApp + MPIN enam digit. Panel Tutor menerima akun Tutor/Admin; server tetap menentukan tujuan workspace berdasarkan role terverifikasi.
- Label tab, judul panel, tombol submit, dan selector E2E diselaraskan. Perubahan ini hanya copy/UI dan test; autentikasi, otorisasi, routing, dan kredensial tidak berubah.
- Perbaikan dibuat di `preview`. CI wajib lulus sebelum merge; tidak ada perubahan Supabase, Auth/MPIN, `main`, atau Production.
## 2026-12-13 — Peninjauan copy UX, pembatasan halaman dev, dan cetak sertifikat digital (preview)

- **Peninjauan copy UX** untuk login, dashboard siswa, dashboard tutor, dashboard admin, dan Parent Hub sudah diterapkan di branch `preview`. Istilah Inggris diganti ke Indonesia, tanggal kini ditampilkan sebagai tanggal Indonesia (misalnya "13 Desember 2026"), dan pesan error sistem dibuat lebih jelas. Pesan konfigurasi Supabase untuk pengunjung login sekarang generik ("Layanan belum siap digunakan. Silakan hubungi admin."); detail teknisnya hanya masuk ke log server.
- **Halaman error per area** ditambahkan untuk `/student`, `/tutor`, dan `/admin` dalam bahasa Indonesia.
- **Halaman `/dev/v6-ui` dibatasi.** Halaman ini hanya showcase komponen untuk pengembangan. Di `NODE_ENV=production` (termasuk deployment Preview dan Production) halaman ini mengembalikan 404 dan tidak bisa diakses publik. Di pengembangan lokal (`next dev`) halaman tetap bisa dibuka untuk melihat komponen.
- **Aturan tingkat sertifikat tidak berubah.** Mengikuti dokumen dan fungsi database yang sudah berjalan: Excellent 80+, Achievement 65–79, Participant di bawah 65. Tidak ada perubahan database.
- **Cetak sertifikat digital.** Admin dapat membuka `/admin/operations/certificates/[id]/print` untuk mencetak atau menyimpan sertifikat sebagai PDF. Sertifikat menampilkan nama siswa, modul, predikat, nilai, nomor sertifikat, tanggal terbit, dan QR code yang mengarah ke `/verify/certificate/[token]`. Halaman ini hanya membaca data dan tidak menulis ke database. Jika `NEXT_PUBLIC_SITE_URL` diisi, alamat itu dipakai untuk QR; jika tidak, host permintaan dipakai.
- **Dependency baru:** `qrcode@1.5.4` dan `@types/qrcode@1.5.5` (versi dikunci tepat, sesuai pola repo).
- Sertifikat yang tercetak hanya untuk tingkat yang dikenali (`excellent`, `achievement`, `participant`, `completion`). Tingkat lain ditolak dengan pesan agar tidak mencetak data yang salah.
- Verifikasi: test sertifikat lulus, seluruh test lulus, dan typecheck berhasil.
- Status: belum ada browser acceptance manual untuk halaman cetak. Sertifikat digital belum diterbitkan otomatis untuk Begin to Scratch. Catatan koreksi 2026-12-13: query SELECT read-only menunjukkan Final Boss Begin to Scratch sudah berisi 20 soal (urutan 1–20, belum ada attempt), jadi alasan "soal belum lengkap" tidak lagi berlaku; kesiapan alur penerbitan otomatis belum diverifikasi.

## 2026-12-13 — Project journey recap and current acceptance checklist

This is the consolidated status for the Bits2Bytes v6 work carried out from 2026-12-01 through 2026-12-13. Treat this dated checkpoint as the current summary; older inherited v5 notes below remain historical evidence and must not override newer v6 decisions.

### Guardrails still in force
- Active repository: `soKrizpy/b2b-v6`; development branch: `preview`; stable/production branch: `main`.
- Keep the existing Vercel project `bits2bytes`, production domain `https://bits2bytes.vercel.app`, and Supabase project ref `enfqoofluceqrlcjemfu`.
- No new Supabase/Vercel project, project relink, domain change, force-push, or production promotion without explicit owner approval.
- Preserve student accounts, Auth, MPIN, and existing data. Do not perform schema/data/Auth/MPIN changes without explicit approval.
- Update this documentation set after meaningful work. Verify the exact commit's CI and deployment; a green CI or READY deployment alone is not authenticated owner acceptance.

### Journey by date
- **Dec 1–2 — Protection and MPIN foundation:** audited the legacy environment and preserved the existing Supabase/Vercel/domain. Built the controlled AES-256-GCM MPIN envelope path, Admin/Tutor role guards, lockout/audit handling, backup/restore tooling, and isolated rollout controls. Preview scope passed its recorded CI and owner checks; production login rollout remained separately gated.
- **Dec 3–4 — Lesson Engine and submission loop:** completed the agreed six-stage Lesson Engine scope for Begin to Scratch, including saved progress/revisit, tutor report, two-attempt quiz gate, and isolated Stage 3/4 test persistence. Submission/review/revision history was accepted on Preview. Performance instrumentation was added after a measured `/student/lessons` TTFB around 6.2 seconds; optimization must follow measured traces rather than guesses.
- **Dec 5–6 — Parent Hub and quality follow-through:** implemented the read-only Parent Hub progress, Tutor evaluation, quiz, and project review history against isolated test tables. Its implementation is recorded as complete for the agreed scope, but end-to-end role, responsive, and owner acceptance were still tracked separately.
- **Dec 7–8 — Quest Map and user administration:** introduced the Scratch Forest/16-topic Quest Map, explicit Tutor release, locked/available/in-progress/completed states, repeatable topic access, Final Boss gating, and Admin Pengguna hub. Multi-module and one-active-module rules were progressively aligned. Some accessibility/keyboard and responsive acceptance remained open.
- **Dec 9 — v6 repository alignment:** established `soKrizpy/b2b-v6` as the active source while keeping only `main` and `preview`; preserved the existing Vercel project, domain, and Supabase project.
- **Dec 10 — Schedule operations:** consolidated Admin calendar and Tutor schedule behavior; added atomic weekly group-series creation using existing series fields and an approved additive RPC migration. Schedule conflicts must reject the whole series rather than silently skip dates.
- **Dec 11 — Topic access and hardening:** unified Admin/Tutor topic opening and explicit student release; made released topics repeatable without resetting progress. Hardened multi-module alignment, Tutor schedule conflict handling, and several Admin API inconsistencies. The owner also reconciled the previously identified multiple-active-module student records.
- **Dec 12 — Workspace visual system and operational fixes:** retired the four gemstone themes in favor of Light/Dark only; applied the owner-provided PlayHub visual direction; corrected Student hero gradients and translucent progress card; improved Admin calendar and Tutor schedule cards; fixed calendar date retention, Tutor report eligibility, and active-module progress denominator. The one-active-module invariant was implemented in source with disposable PostgreSQL coverage; apply/rollout status must follow the separately recorded owner-approved migration evidence.
- **Dec 13 — Learning content, staff preview, and lesson presentation:** hardened Supabase SSR refresh across protected APIs; rebuilt only Begin to Scratch topic 1 (Kucing Berjalan) to 4 material + 8 practice nodes; added Admin/Tutor read-only per-topic preview. Duolingo/MiMo-style slides were requested for the Student Workspace. The visual-only Student Workspace treatment did not meet the requirement: the owner reported that all nodes still appeared on one page. A separate actual one-node-at-a-time slide deck was implemented for the Admin/Tutor staff preview; do not confuse that with Student Workspace completion.

### Acceptance checklist — implementation versus owner verification

#### Confirmed implemented in Preview source
- [x] Preserve existing repo/infrastructure identity and two-branch workflow.
- [x] Controlled MPIN v5 foundation and Admin/Tutor authentication/authorization safeguards for the agreed Preview scope.
- [x] Lesson Engine six-stage flow, saved progress/revisit, tutor report and quiz gating for the agreed Stage 3 scope.
- [x] Project submission, tutor review, revision request, resubmission, and history-preserving evidence.
- [x] Quest Map with explicit tutor release and repeatable unlocked topic access.
- [x] Admin Pengguna hub and multi-module-aware source paths.
- [x] Admin calendar/Tutor schedule improvements and weekly group-series source workflow.
- [x] Light/Dark-only appearance direction; four gemstone selector retired.
- [x] Protected API SSR session-refresh hardening.
- [x] Begin to Scratch topic 1 authored-content pilot (12 learning nodes).
- [x] Admin and Tutor read-only topic preview routes.
- [x] Actual one-node-at-a-time slide navigation in the Admin/Tutor staff preview source.

#### Incomplete, pending, or not yet owner-accepted
- [ ] **Student Workspace slides — P0:** render exactly one learning node/step at a time. Previous/Next must change the actual node content; inactive nodes must not remain visible elsewhere in the page/DOM. The owner has explicitly reported the current Student Workspace still shows all nodes on one page. Do not mark this feature complete based on segmented progress styling or sticky navigation.
- [ ] Student Workspace slide acceptance on Preview: test all node types, previous/next, reload/resume, mobile layout, and completed-node revisit.
- [ ] Apply the same student slide interaction pattern to all modules, not only Begin to Scratch, without changing the server-side access/progress contract.
- [ ] Review and accept the rebuilt topic 1 in the actual Student Workspace before applying its editorial standard to topics 2–16. Topics 2–16 have not been rebuilt in this Dec 13 content pass.
- [ ] Authenticated owner acceptance for Admin/Tutor staff preview slide navigation and read-only behavior.
- [ ] Full cross-role Preview regression: Admin, Tutor, Student, Parent Hub; desktop/mobile; Light/Dark; accessibility/keyboard checks.
- [ ] Re-measure Student lesson route performance using the existing instrumentation and address only evidenced bottlenecks.
- [ ] Resolve any remaining Stage 5 keyboard/accessibility and responsive acceptance items.
- [ ] Finish Parent Hub authenticated ownership/role and responsive acceptance.
- [ ] Confirm operational rollout state for each approved migration/RPC and any owner-gated MPIN/Tutor-password setting before Production planning.
- [ ] Final end-to-end MVP acceptance: student login → learn → quiz → submit → tutor review/feedback → student sees feedback → Admin can monitor persisted progress.
- [ ] Production merge/deployment remains a separate explicit owner decision; do not infer approval from a Preview success.

### Latest verified checkpoint at time of this update
- Preview source commit: `c20e095485c90f680e92a949fbd74fea789180e1` — `Align staff slide test with the mission opening slide`.
- GitHub Actions push run: [49080319876](https://github.com/soKrizpy/b2b-v6/actions/runs/49080319876) — **success**. This is CI evidence, not proof of student slide UX acceptance.
- Vercel Preview deployment: `dpl_CWDZRkmeQAh2rf9wZ7LrHRmcPo3M`; URL: https://bits2bytes-rhpaf9g7l-sokrizpys-projects.vercel.app; state was **BUILDING** at the time checked. Do not ask the owner to test until it becomes READY.
- No `main` merge, Production promotion, or new Supabase mutation is part of this documentation update.

\n---\n\n## 2026-12-13 — Admin & Tutor read-only topic preview (Preview)

- Added per-topic **Preview Topik** entry from Admin lesson management and the Tutor's own class page.
- Added `/admin/lessons/[topicId]/preview` for Admin and `/tutor/lessons/[topicId]/preview` for Tutor. Both routes verify the trusted server-side role; Tutor access is additionally scoped to a non-cancelled class owned by that Tutor and assigned to the requested topic.
- Preview renders authored Begin to Scratch nodes and the selected topic's stored lesson content, including materials, practices, understanding questions, challenge, and project/submission brief.
- Preview is read-only: it has no student progress, unlock/release, quiz attempt, project submission, or report write path. Student lock and Tutor release rules remain unchanged.
- Preview-only source change on `preview`; no Supabase schema/data/Auth/MPIN changes, `main` changes, or Production deployment. Validate CI and the Preview deployment before owner browser acceptance.

## 2026-12-13 — Begin to Scratch topic 1 content rebuild (Preview)

- Rebuilt only topic 1, **Kucing Berjalan**, in the isolated authored lesson pack. It now has 4 concept/material nodes and 8 guided practice nodes (12 actual learning nodes), before Brief, Check, Challenge, and Submission stages.
- Replaced the one-off movement example with a coherent Scratch block sequence: reset position, set direction and left-right rotation, repeat movement, bounce at the Stage edge, animate costumes, and wait between frames.
- Added progressive practice, a complete script, a dedicated **Uji dan Perbaiki** test matrix, symptom-based debugging, and three open-ended understanding questions.
- Updated automated tests so topic 1 is checked for its actual 12 learning nodes and key content requirements; other 15 topics remain unchanged.
- Preview source only. No database, Supabase, main, Production, or deployment changes in this content-authoring step. Browser review and owner acceptance are pending.

## 2026-12-13 — Supabase session refresh on protected API routes (preview)

- Protected Admin, Tutor, and Student API routes now pass through the existing Supabase SSR middleware so refreshed auth cookies are forwarded to both the Route Handler and browser before its server-side identity/role checks.
- Middleware applies Supabase SSR cache headers when tokens rotate, preventing caching of responses that carry refreshed session cookies.
- Admin schedule API now distinguishes an expired/invalid session (HTTP 401 with a re-login instruction) from a valid session that lacks the Admin role (HTTP 403). Schedule draft values remain in the open form while the owner signs in again in another tab.
- Added regression coverage for protected API matchers, refreshed-cookie/cache-header propagation, and 401 messaging.
- Source and docs only on `preview`. No Auth user, cookie/session, MPIN, database/schema, Supabase configuration, `main`, or Production mutation/deployment. CI and Preview deployment/browser QA must be verified on the resulting commit before release.

## 2026-12-12 — Kalender Admin mempertahankan tanggal saat pindah bulan (preview)

- Saat tanggal 7 dipilih, navigasi ke bulan sebelum atau sesudahnya tetap memilih tanggal 7.
- Jika tanggal pilihan tidak tersedia pada bulan tujuan, pilihan dibatasi ke hari terakhir bulan tersebut.
- Hari pilihan diteruskan melalui parameter navigasi yang divalidasi server-side. Perubahan hanya pada `preview`; tidak ada perubahan data, `main`, atau Production.

# Bits2Bytes v6

> A structured coding-learning platform for children and teenagers, built around **Learn → Practice → Create → Level Up**.

**Repository:** https://github.com/soKrizpy/b2b-v6  
**Production domain:** https://bits2bytes.vercel.app  
**Vercel project:** `bits2bytes` (existing project; Git source `soKrizpy/b2b-v6`).  
**Status (2026-12-12):** `b2b-v6` is the active source for both Preview (`preview`) and Production (`main`). Latest observed Preview deployment is READY at https://bits2bytes-56hv4ooyy-sokrizpys-projects.vercel.app; latest observed Production deployment is READY and serves the existing domain. Both environments point to the existing Supabase project `enfqoofluceqrlcjemfu`. This status records observed deployment metadata and environment configuration; it is not a substitute for authenticated browser or end-to-end acceptance. See `docs/AI_HANDOFF.md`. The v5 records below are historical archive only.
## 2026-12-12 — Penyempurnaan visual kalender Admin dan dashboard Tutor (preview)

- **Admin:** tanggal dari bulan sekitar tetap terlihat dengan warna netral; hari ini memiliki penanda tersendiri; tanggal dengan jadwal memakai warna aksen dan badge jumlah kelas; navigasi bulan dibuat lebih kontras.
- **Tutor:** kartu jadwal menggunakan kolom waktu dan informasi yang fleksibel, sedangkan status serta tombol aksi ditempatkan pada baris terpisah agar teks tidak menyempit/menumpuk vertikal.
- Perubahan hanya pada tampilan; aturan data, otorisasi, jadwal, dan laporan tidak diubah.
- Validasi CI dan Preview deployment harus diperiksa pada commit ini sebelum dinyatakan selesai. Tidak ada perubahan pada `main`, Production, atau database.

## 2026-12-12 — Perbaikan bug dashboard (branch preview)

Tiga temuan audit dashboard telah diperbaiki pada kode:
- **Admin:** tanggal terpilih dan tanggal awal formulir jadwal diselaraskan setiap kali kalender berpindah bulan.
- **Tutor:** tombol laporan hanya ditampilkan untuk siswa dengan topik terbit, modul aktif, dan enrollment aktif yang sesuai dengan validasi halaman laporan.
- **Siswa:** persentase progres memakai seluruh topik terbit pada modul aktif sebagai penyebut; modul jeda tidak dipakai sebagai fallback ketika tidak ada modul aktif.

Pengujian regresi ditambahkan untuk aturan progres, kelayakan tautan laporan Tutor, dan tanggal kalender. Status CI/build/Preview harus diverifikasi pada commit perubahan sebelum rilis; tidak ada perubahan pada `main`, Production, atau database dalam pekerjaan ini.

---

**Primary language:** Bahasa Indonesia (code, identifiers, and technical docs may use English)

---

## 1. Wajib Dibaca oleh Semua AI dan Kontributor

Dokumen ini adalah **instruksi utama proyek**. ChatGPT/Codex, Kiro, Antigravity, dan kontributor manusia wajib membacanya sebelum melakukan perubahan.

### Aturan yang tidak boleh dilanggar

1. **Jangan mengubah MPIN siswa tanpa instruksi dan persetujuan eksplisit.** MPIN adalah kredensial login siswa yang kritis. Jangan mengganti format, algoritma, alur login, atau nilai MPIN secara sepihak.
2. **Jangan mengarang data atau memakai demo/fallback sebagai data produksi.** Integrasi harus menggunakan Supabase yang sebenarnya. Jika layanan gagal, tampilkan kondisi gagal secara jelas; jangan diam-diam memakai data palsu.
3. **Lindungi data dan akun lama.** Supabase lama adalah sumber data historis penting. Jangan menghapus, mereset, memigrasikan secara destruktif, atau mengubah Auth users, MPIN, tabel, RLS, function, trigger, Storage, maupun Edge Functions tanpa persetujuan eksplisit.
4. **Jangan pernah mengekspos Supabase service-role key atau rahasia server ke browser, repository, log publik, atau output UI.** Gunakan environment variables dan operasi server-side.
5. **RLS dan otorisasi server wajib.** Jangan mengandalkan penyembunyian tombol atau pemeriksaan role di client sebagai keamanan.
6. **Git hanya menggunakan dua branch:** `main` dan `preview`. Kerjakan semua perubahan aplikasi di `preview`. Jangan membuat branch lain. Jangan merge/deploy ke `main` tanpa persetujuan eksplisit pemilik proyek.
7. **Jangan menimpa atau menghapus pekerjaan yang sudah ada.** Periksa status repository, branch, perubahan, dan file sebelum bertindak. Jangan force-push atau melakukan reset destruktif.
8. **Jangan mengubah project-link Vercel, domain produksi, atau environment produksi** sebelum ada persetujuan eksplisit.
9. **Jangan mengklaim berhasil tanpa verifikasi.** Laporkan perintah, file yang berubah, hasil build/test, dan hal yang belum terverifikasi.
10. **Jangan melompat-lompat roadmap.** Selesaikan prioritas aktif dan kriteria penerimaannya sebelum mengerjakan fitur lain.

Jika instruksi baru bertentangan dengan aturan keselamatan di atas, berhenti dan minta konfirmasi. Jangan menafsirkan kata "lanjut" sebagai izin untuk tindakan destruktif atau deployment produksi.

---

### Kebijakan dokumentasi dan gerbang perubahan

- Setiap perubahan kode, konfigurasi, migrasi, atau infrastruktur harus diikuti pemeriksaan yang relevan.
- Jika seluruh pemeriksaan yang relevan lulus, perbarui README dan dokumen terkait (`docs/ROADMAP.md`, `docs/AI_HANDOFF.md`, serta runbook terkait) pada rangkaian perubahan yang sama agar status lintas AI selalu mutakhir.
- Jika pemeriksaan gagal atau masih berjalan, dokumentasikan statusnya sebagai gagal/tertunda; jangan menandai fitur selesai dan jangan menghapus catatan kegagalan.
- Catat commit, workflow CI, deployment, target environment, serta bukti operasional yang benar-benar diverifikasi. Pisahkan hasil CI disposable dari hasil live Production.

## 2. Aturan Kerja Lintas AI

Semua AI menggunakan repository ini sebagai **single source of truth**. Jangan membuat keputusan arsitektur atau mengubah perilaku penting hanya berdasarkan asumsi atau konteks percakapan yang tidak tercatat.

Sebelum mulai:
- Baca README ini dan `AGENTS.md`.
- Baca dokumen terkait di `docs/`.
- Periksa branch aktif dan status Git.
- Periksa implementasi yang sudah ada sebelum membuat file atau pola baru.
- Untuk pekerjaan Supabase, baca aturan database dan autentikasi terlebih dahulu.

Sesudah bekerja:
- Perbarui `docs/DECISION_LOG.md` jika ada keputusan penting.
- Perbarui `docs/AI_HANDOFF.md` dengan status aktual.
- Catat file yang diubah, migrasi, test/build yang dijalankan, hasilnya, risiko, dan langkah berikutnya.
- Jangan menyatakan pekerjaan selesai jika test yang relevan belum dijalankan.

### Pembagian peran yang disarankan

| AI | Peran utama |
|---|---|
| ChatGPT Work / Codex | Implementasi fondasi, integrasi, debugging, audit, pengujian, dan koordinasi |
| Kiro | Menyusun/menjalankan spec, steering, dan implementasi bertahap berdasarkan acceptance criteria |
| Antigravity | Second opinion, review implementasi, pemeriksaan UX, dan audit alternatif |

Ketiganya boleh bergantian. Tidak ada AI yang memiliki izin khusus untuk melanggar aturan proyek.

---

## 3. Git Workflow

- `main`: baseline stabil; hanya menerima perubahan melalui persetujuan pemilik proyek.
- `preview`: satu-satunya branch pengembangan.
- Jangan membuat branch fitur, eksperimen, atau branch AI lainnya.
- Jangan merge `preview` ke `main` tanpa persetujuan eksplisit.
- Jangan deploy production tanpa persetujuan eksplisit.
- Sebelum dan sesudah pekerjaan, laporkan branch yang digunakan dan commit SHA.

---

## 4. Produk dan Pengguna

Bits2Bytes adalah LMS pembelajaran coding terstruktur untuk anak dan remaja (sekitar usia 6–16 tahun), dengan dukungan tutor.

### Peran pengguna

- **Admin:** mengelola siswa, tutor, kurikulum, jadwal, sesi, MPIN, laporan, invoice, dan sertifikat.
- **Teacher:** melihat siswa yang ditugaskan, memantau progres, mengelola sesi, menilai submission, serta memberi feedback.
- **Student:** masuk menggunakan identitas kontak dan MPIN enam digit; belajar, latihan, mengerjakan kuis/tantangan, mengirim proyek, dan melihat progres.
- **Parent:** melihat laporan anak, hasil kuis/proyek, tantangan, pencapaian, dan feedback tutor. Parent Hub dapat diaktifkan setelah alur inti stabil.

### Prinsip pengalaman belajar

- Alur inti: **Learn → Practice → Create → Level Up**.
- Navigasi belajar siswa bernama **Quest Map**: peta petualangan untuk memilih region/topik dan melihat jalur progres. Setelah quest dibuka, aktivitas berlangsung di **Lesson Workspace** (materi, praktik, pemeriksaan pemahaman, tantangan, dan proyek). Jangan gunakan label navigasi “Materi Belajar” untuk menggantikan Quest Map. Quest Map memakai nuansa bright fantasy adventure yang tetap selaras dengan Remembero sebagai referensi visual utama; hindari dark fantasy.
- Antarmuka ringkas, ramah anak, konsisten pada light/dark mode.
- Materi interaktif dan proyek harus menjadi inti, bukan sekadar dashboard dekoratif.
- Gamifikasi harus positif dan tidak mempermalukan siswa.
- Cyber Pet/avatar harus terhubung dengan aktivitas belajar dan progres, bukan hanya tempelan.
- Avatar: 2D dengan gaya flat-shaded low-poly yang memberi kesan volume 3D; bukan model 3D berat.

---

## 5. Teknologi dan Prinsip Arsitektur

Target stack:
- Next.js App Router
- React
- TypeScript strict
- Tailwind CSS
- Supabase Auth, PostgreSQL, dan Storage sesuai kebutuhan
- Supabase SSR/client
- Zod untuk validasi
- Vitest, Testing Library, dan fast-check untuk pengujian

Prinsip:
- Server Actions/Route Handlers untuk operasi sensitif.
- Service-role hanya di server.
- Validasi input di server; validasi client hanya untuk UX.
- Role dan ownership diverifikasi di server dan database.
- RLS dirancang dan diuji untuk semua data privat.
- Hindari duplikasi logika; gunakan Lesson Engine yang reusable.
- Curriculum JSON adalah format konten, bukan pengganti application logic.
- LMS mengelola pengguna, jadwal, tugas, dan laporan; Lesson Engine mengelola pengalaman belajar dan progres.
- Optimalkan LCP, render delay, ukuran aset, lazy loading, dan rerender yang tidak perlu.

Jangan menganggap daftar teknologi ini sebagai izin untuk memasang dependency atau membangun seluruh fitur sekaligus. Verifikasi kebutuhan dan kompatibilitas terlebih dahulu.

---

## 6. Prioritas Kritis: Autentikasi dan MPIN Siswa

MPIN enam digit merupakan bagian penting dari pengalaman login siswa dan harus diperlakukan sebagai fitur kritis.

- Jangan mengubah MPIN menjadi password Supabase Auth secara langsung.
- Jangan menampilkan hash MPIN kepada browser.
- Jangan menyimpan plaintext MPIN di tabel yang dapat dibaca client.
- Verifikasi MPIN harus dilakukan secara aman di server.
- Perubahan MPIN oleh Admin harus memiliki otorisasi ketat, validasi, dan mekanisme penanganan kegagalan.
- Jangan mengubah nomor kontak/WhatsApp ketika mengubah MPIN.
- Jangan melakukan reset massal, membuat MPIN acak, atau mengganti MPIN siswa tanpa persetujuan.
- Bedakan kredensial MPIN aplikasi dari password internal Supabase Auth.
- Sebelum implementasi, audit skema, function, Edge Function, trigger, RLS, dan alur login yang benar-benar ada. Jangan menebak berdasarkan nama kolom.

Detail teknis dan keputusan autentikasi dicatat di `docs/AUTH_AND_MPIN.md`.

---

### Nomor WhatsApp orangtua dan akun siswa

- Satu nomor WhatsApp orangtua/wali boleh terhubung ke beberapa akun siswa.
- Nomor WhatsApp adalah kontak keluarga, bukan identitas unik siswa.
- Setiap anak tetap memiliki akun, profil, progres, laporan, dan MPIN enam digit masing-masing.
- Login mencocokkan nomor WhatsApp bersama seluruh kandidat akun siswa yang terhubung, lalu memverifikasi MPIN terenkripsi di server.
- MPIN yang sama pada dua akun dengan nomor yang sama dianggap ambigu dan ditolak; Admin harus memastikan MPIN masing-masing anak berbeda.
- Rate limit tetap berlaku pada nomor keluarga agar percobaan tidak dapat dipakai untuk menebak akun saudara.
- Jangan mengubah nomor, MPIN, atau akun siswa lama untuk mengaktifkan fitur ini.

## 7. Roadmap Pembangunan

Urutan kerja tingkat tinggi:

0. **Audit dan perlindungan:** inventaris repo, Supabase, Auth, MPIN, RLS, functions, storage, Vercel, dan domain; tanpa perubahan destruktif.
1. **Fondasi proyek:** Next.js, struktur, Supabase SSR, role, RLS, environment, dan test.
2. **Admin dan MPIN:** pengelolaan pengguna dan alur MPIN yang aman.
3. **Lesson Engine:** materi dan interaksi pembelajaran.
4. **Submission dan feedback:** siswa mengirim proyek, tutor menilai, siswa menerima feedback.
5. **Student dashboard:** progres dan jalur belajar nyata.
6. **Parent Hub:** laporan read-only dan relasi parent-child yang tervalidasi.
7. **Operasional LMS:** jadwal, kehadiran, invoice, dan sertifikat.
8. **Gamifikasi:** XP, level, streak, badge, quest, reward, dan Cyber Pet.
9. **Stabilitas:** keamanan, aksesibilitas, performa, regresi, dan deployment.

**MVP dinyatakan berhasil** ketika satu siklus belajar nyata berjalan end-to-end: siswa login → menyelesaikan satu topik → mengerjakan kuis → mengirim proyek → tutor memberi feedback → siswa melihat feedback → progres tersimpan dan dapat dipantau Admin.

Roadmap rinci dan acceptance criteria: `docs/ROADMAP.md`.

---

## 8. Struktur Dokumentasi

| File | Tujuan |
|---|---|
| `AGENTS.md` | Instruksi operasional untuk AI coding agents |
| `docs/v6/TESTING_AND_E2E_POLICY.md` | Gerbang wajib E2E, status verifikasi, penanganan kegagalan, dan laporan lintas-agent |
| `docs/MASTER_BLUEPRINT.md` | Visi, ruang lingkup, role, arsitektur, dan batasan produk |
| `docs/DATABASE_MAP.md` | Inventaris dan peta database; diperbarui berdasarkan hasil audit nyata |
| `docs/AUTH_AND_MPIN.md` | Kontrak keamanan login, MPIN, dan role |
| `docs/DECISION_LOG.md` | Keputusan penting, alasan, tanggal, dan status |
| `docs/ROADMAP.md` | Tahapan, prioritas, dan acceptance criteria |
| `docs/AI_HANDOFF.md` | Catatan serah-terima lintas ChatGPT, Kiro, dan Antigravity |
| `docs/SCHEDULE_MANAGEMENT.md` | Kontrak kalender Admin, recurring series, validasi, dan status verifikasi jadwal |
| `docs/LEGACY_AUDIT_2026-12-01.md` | Hasil audit read-only Supabase dan Vercel lama |

Instruksi ini sengaja diringkas di README agar semua kontributor langsung melihat aturan terpenting. Dokumen teknis memperluasnya dan tidak boleh bertentangan dengan README.

---

## 9. Environment dan Rahasia

- Buat konfigurasi lokal dari contoh seperti `.env.example` setelah variabel yang benar diverifikasi.
- Jangan commit `.env`, token, API key, service-role key, password, MPIN, atau data siswa.
- Jangan menyalin nilai rahasia dari project lama ke dokumentasi.
- Jika secret terlanjur muncul di log/commit, hentikan pekerjaan dan laporkan; lakukan rotasi hanya dengan persetujuan pemilik.

---

## 10. Definition of Done

Sebuah pekerjaan hanya boleh disebut selesai jika:
- Acceptance criteria terpenuhi.
- Tidak merusak fitur atau data yang sudah ada.
- Validasi dan otorisasi server benar.
- RLS relevan diuji.
- Test yang relevan lulus.
- Build/typecheck/lint yang relevan lulus atau kegagalannya dijelaskan.
- Tidak ada secret atau data privat di commit.
- Dokumentasi dan AI handoff diperbarui.
- Branch dan commit SHA dilaporkan.
- Tidak ada deployment/merge produksi tanpa izin.

---

## 11. Status Awal — Arsip Fondasi v5

**Penting:** Bagian 12 dan seterusnya pada README ini memuat keputusan, status, dan bukti operasional dari pendahulu Bits2Bytes v5. Catatan tersebut dipertahankan untuk provenance dan audit, tetapi bukan konfigurasi aktif atau bukti penerimaan v6. Verifikasi ulang setiap keputusan infrastruktur, status MPIN, branch, CI, dan deployment sebelum menggunakannya untuk v6.

Repository ini merupakan kelanjutan produk Bits2Bytes pada repository v6. Perubahan dokumentasi ini tidak berarti integrasi Supabase, migrasi data, atau deployment telah dilakukan.

Supabase lama dan deployment lama tetap diperlakukan sebagai sistem yang harus dilindungi sampai audit dan rencana migrasi disetujui. Domain `bits2bytes.vercel.app` tidak boleh dipindahkan atau diubah tanpa persetujuan eksplisit.

**Prinsip utama: jaga data siswa, jaga MPIN, kerjakan bertahap, verifikasi sebelum menyatakan berhasil.**


## 12. Infrastructure — Owner Decision (Mandatory)

**FINAL — approved by the project owner on 2026-12-01.**

- Bits2Bytes v5 MUST reuse the existing Supabase project: `enfqoofluceqrlcjemfu`.
- Bits2Bytes MUST preserve the existing Vercel project and production domain: `https://bits2bytes.vercel.app`.
- Do not create or migrate to another Supabase or Vercel project.
- Do not change the production domain, Vercel linkage/settings, production environment, or deploy without separate explicit owner approval.
- Reusing the existing infrastructure is NOT permission to mutate legacy data, Auth users, MPIN values, tables, schemas, RLS, functions, triggers, Storage, or Edge Functions.
- Source code and local migration files may be prepared on `preview`; remote Supabase SQL/migrations or data mutations require operation-specific owner approval.
- GitHub `preview` is the implementation source of truth. Do not assume uncommitted local files exist remotely.

## 13. FINAL MPIN Technical Decision — Phase 2

**Approved by the project owner on 2026-12-01.**

- Student MPIN is exactly six digits. Authorized Admin must be able to reveal the current MPIN repeatedly through a protected server-side operation and update it through a separate operation.
- v5 storage MUST use AES-256-GCM envelope encryption: a random per-record 256-bit DEK encrypts the MPIN; a server-side KEK wraps the DEK. Ciphertext is versioned and authenticated with student-bound AAD.
- KEK material is server-side only. Key backup, rotation, recovery, and revocation procedures are mandatory.
- One-way hashing of MPIN is explicitly prohibited for v5. Plaintext MPIN storage is also prohibited.
- Login, Admin reveal, Admin update, audit, persistent rate limiting, and lockout must be server-enforced.
- Reveal/update audit events must never contain MPIN values, ciphertext, DEKs, KEKs, or tokens.
- Legacy bcrypt hashes and all legacy authentication/data remain untouched. Do not attempt to reverse or rewrite them.
- Phase 2 may create source code and local migration files. Do not execute remote Supabase changes without separate operation-specific approval.


## 14. MPIN Admin UI — Source Status (2026-12-01)

- A server-guarded page is available at `/admin/students/{studentId}/mpin` for an existing student UUID.
- The page revalidates the session and trusted Admin role server-side before rendering.
- Reveal is user-initiated, calls the dedicated no-store reveal endpoint, and can be hidden again.
- Update accepts exactly six digits, sends them only to the protected server endpoint, and clears the form after success.
- The page is linked from `/admin/students`; the server-guarded list reads the active Supabase `students` table and links each row to its MPIN management page.
- This UI depends on the v5 migration and server-side KEK configuration. It is not operational until those prerequisites are validated and separately approved/applied.
- No deployment, production Supabase mutation, or migration execution was performed for this UI work.


## 15. Login surfaces — source status (2026-12-01)

- Student sign-in is available in source at `/student/login` and submits contact + six-digit MPIN only to the server-side v5 MPIN route.
- Admin sign-in is available in source at `/admin/login` using an existing Supabase Auth email/password identity, followed by server-side verification of the trusted database Admin role.
- Student and Admin pages revalidate authenticated identity and role on the server. Client-side role state is never trusted.
- The browser Supabase client uses only the public publishable/anon key. Privileged service credentials and MPIN KEK remain server-only.
- The student landing page is a session smoke surface only; the learning dashboard is not implemented yet.
- These flows still require the migration to pass disposable PostgreSQL tests and a valid server-side KEK keyring. Student login currently requires an existing Auth user with a confirmed email for the magic-link session exchange.

## 16. MPIN security operations and CI

- KEK setup, encrypted backup, recovery, rotation, and revocation requirements: [docs/MPIN_KEY_MANAGEMENT.md](docs/MPIN_KEY_MANAGEMENT.md).
- The CI workflow runs typecheck, unit tests, production build, and a disposable PostgreSQL 17 migration/RPC smoke test.
- Latest verified run: [GitHub Actions 46671646564](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46671646564). This does not mean production Supabase was migrated or Vercel was deployed.


## 17. Arsip status otoritatif Bits2Bytes v5 — 2026-12-02 (bukan status v6)

Bagian ini menjadi ringkasan status terbaru dan mengesampingkan pernyataan status lama pada bagian sebelumnya atau dokumen historis apabila bertentangan. Catatan historis tidak dihapus karena berguna untuk audit perubahan.

### GitHub, CI, dan Vercel

- Repository aktif: `soKrizpy/bits2bytes-v5`; branch kerja: `preview`; GitHub adalah sumber implementasi utama.
- HEAD yang diperiksa saat pembaruan status: `27937d72513f5747e373432eda837a8187aadbac`.
- GitHub Actions run `46696943906` pada branch `preview` berstatus sukses. Pemeriksaan yang dilaporkan lulus: 68 unit tests, TypeScript, PostgreSQL 17 migration smoke, dan production build.
- Vercel project `bits2bytes` terhubung ke repository ini pada branch `preview`. Preview deployment sebelumnya telah mencapai READY.
- Berdasarkan konfigurasi operasional terakhir yang dilaporkan, `SUPABASE_SECRET_KEY` dan konfigurasi KEK tersedia untuk Preview branch `preview`. Jangan menyalin, menampilkan, atau mencatat nilai secret.
- `MPIN_V5_ADMIN_ENABLED` telah diaktifkan khusus Preview untuk enrollment Admin. `MPIN_V5_LOGIN_ENABLED` tetap nonaktif; login siswa masih menggunakan jalur legacy sampai seluruh enrollment dan pengujian v5 diselesaikan.
- Tidak ada persetujuan untuk merge ke `main` atau deployment Production.

### Supabase dan MPIN

- Project Supabase yang dipakai tetap project existing `enfqoofluceqrlcjemfu`.
- Migrasi awal MPIN v5 dan migrasi tambahan DEK rewrap telah dilaporkan diterapkan ke Supabase Production dengan persetujuan pemilik. Lihat `docs/PRODUCTION_MPIN_MIGRATION_2026-12-01.md` untuk catatan migrasi; pastikan status migrasi dan grants diverifikasi ulang sebelum operasi database berikutnya.
- Tabel MPIN v5 tetap terisolasi di schema private; legacy `students.mpin` dan akun lama wajib dipertahankan.
- Backup KEK terenkripsi tersimpan di `ops/backups/mpin-kek-backup-2026-12-01.json`. Recovery-key file diberikan terpisah kepada pemilik; pemilik perlu memastikan file tersebut telah disimpan offline/di password manager aman. Jangan pernah memasukkan key material ke GitHub, chat, atau log.
- Pemilik melaporkan login Admin, Tutor, dan siswa berhasil pada jalur login yang sedang aktif. Ini bukan bukti bahwa login MPIN v5 telah diuji.
- Pemilik melaporkan satu percobaan penyimpanan MPIN melalui halaman Admin berhasil. Jumlah kredensial v5 aktual dan audit events harus dibaca ulang dari Supabase sebelum menyatakan enrollment selesai; jangan mengasumsikan angka dari percakapan lama masih mutakhir.

### Sisa pekerjaan Stage 2

1. Baca ulang jumlah siswa yang wajib dienroll dan jumlah kredensial MPIN v5 aktual langsung dari Supabase; cocokkan identitas tanpa membaca atau menampilkan nilai MPIN.
2. Selesaikan enrollment siswa yang belum memiliki kredensial melalui UI Admin. Pemilik memasukkan MPIN langsung di UI, bukan melalui chat.
3. Verifikasi ciphertext/envelope, key ID, audit events, dan tidak adanya plaintext atau key material pada tabel/log yang dapat diakses aplikasi.
4. Uji Admin reveal/update, kegagalan otorisasi, same-origin, auto-hide, dan audit outcomes.
5. Uji login MPIN v5 end-to-end pada akun uji yang disetujui (termasuk Joni), tanpa mengganggu sesi/akun lain.
6. Uji Tutor Rifki Tabrizi dan Admin untuk memastikan role/session tidak tertukar atau rusak.
7. Uji rate limit, lockout, akun nonaktif, dan pemulihan sesi.
8. Uji batch DEK rewrap terhadap fixture/credential yang sesuai; pastikan ciphertext MPIN tidak berubah dan concurrency guard bekerja. Jangan melakukan rotasi KEK nyata tanpa rencana dan persetujuan khusus.
9. Jalankan audit keamanan, regresi, typecheck, unit tests, migration smoke, dan build; perbarui dokumentasi setelah seluruh pemeriksaan yang relevan lulus.
10. Pertahankan `MPIN_V5_LOGIN_ENABLED=false` sampai seluruh kriteria di atas lulus dan pemilik menyetujui aktivasi.

**Stage 2 belum 100%.** Jangan mulai Stage 3 sebelum seluruh acceptance criteria Stage 2 terpenuhi dan diverifikasi. Semua perubahan tetap pada `preview`; jangan membuat branch baru, merge ke `main`, atau melakukan deployment Production tanpa persetujuan terpisah.


## 18. Live MPIN enrollment audit — 2026-12-02

Read-only queries against the approved Supabase Production project `enfqoofluceqrlcjemfu` returned:

- `public.students`: 12 rows.
- `private.student_mpin_credentials`: 5 rows; 7 students currently have no v5 credential.
- All 12 legacy `students.mpin` fields remain non-null.
- `private.student_mpin_audit_events`: 12 events — 5 successful updates, 6 successful reveals, and 1 failed reveal; no rewrap event was present in this snapshot.
- Missing v5 credentials: Farras Fauzan, Hami, Haufan, Kenzie, Nazmi, Rayyan, and Zaky. Do not display or query MPIN plaintext.
- Auth ban cross-check: Kenzie was currently banned; the other six missing-credential accounts were not currently banned in `auth.users`. This does not establish their business/operational active status. Reconcile the Admin account status before deciding whether an account should be enrolled; do not change account status as part of MPIN enrollment.
- `private.admin_deactivation_lock` has RLS disabled. Read-only privilege checks showed no SELECT/INSERT grants for `anon` or `authenticated`; retain this as a defense-in-depth finding for a separately reviewed remediation. Do not enable RLS without understanding its server-side access path and policies.

The owner previously reported that an Admin MPIN save succeeded. The live query now establishes five stored v5 credential rows. Enrollment must continue only for accounts confirmed as in-scope; MPIN values are entered directly in the protected Admin UI, never in chat. Student v5 login remains gated off.

The README documentation commit `5d76c25bab5a6e0df6c7e437d227d0b8342846aa` passed GitHub Actions run `46828720882`: disposable PostgreSQL migration smoke, TypeScript, unit tests, and production build. This run validates the documentation commit and CI pipeline, not a live MPIN v5 login test.


## 18. Enrollment scope and verified live status — 2026-12-02 (latest)

This section supersedes the earlier 5/12 enrollment snapshot in section 17 and prior live snapshots in historical notes.

- Owner-confirmed enrollment scope: Farras Fauzan, Hami, Kenzie, and Nazmi remain excluded. Haufan, Rayyan, and Zaky are in scope and the owner reports their enrollment is complete.
- Read-only verification against Production Supabase confirms 12 students, 8 encrypted v5 credential rows, and 4 students without v5 credentials. Identity-level presence checks confirm Haufan, Rayyan, and Zaky each have a v5 credential, while the four excluded students do not. No MPIN values or envelope contents were read.
- The audit table now contains 18 events, including 8 successful Admin updates. Successful DEK rewrap events remain 0; no live batch rewrap is claimed.
- All 12 legacy `students.mpin` fields remain preserved; no legacy MPIN migration/deletion is implied.
- GitHub Actions run [46828999138](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46828999138) passed on branch `preview`, commit `8d96be7d22a33af478ac01f8996229e9354e4709`: TypeScript, unit tests, production build, and PostgreSQL 17 disposable migration/RPC smoke all succeeded.
- `MPIN_V5_LOGIN_ENABLED` remains false. Legacy student login remains the active path until live v5 login, lockout, role/session, Admin authorization, and final regression/security tests pass. No merge to `main` or Production deployment is authorized.


## 19. Controlled v5 login verification — 2026-12-02 (latest)

- Production read-only audit confirms 8/8 enrolled credentials use the active KEK key ID `k2026-12-01`; no credential references an older key. Therefore a production DEK rewrap is not currently required. Rewrap route, idempotency, partial-failure, same-origin, and stale-envelope handling are covered by unit/disposable-PostgreSQL CI tests; no live production rewrap was executed.
- All 8 enrolled students have a valid normalized contact with no duplicates, an existing confirmed Auth user, student profile role, and no active Auth ban. The four owner-excluded accounts remain unenrolled.
- Private v5 credential, audit, and lockout tables have RLS enabled and no direct SELECT/INSERT/UPDATE/DELETE privileges for anon, authenticated, or service_role; access is through service-role-only RPC wrappers.
- For a controlled live E2E check only, `MPIN_V5_LOGIN_ENABLED=true` is configured on Vercel Preview branch `preview` only. Production has not been changed and remains on legacy login. Preview deployment [dpl_3uXVwVyi1CaoXQo1qQmDf7cbbcmq](https://vercel.com/sokrizpys-projects/bits2bytes/3uXVwVyi1CaoXQo1qQmDf7cbbcmq) is READY at commit `a09cd9440708ef9fdaad3c68382385a3a8f53cff`; branch URL: https://bits2bytes-git-preview-sokrizpys-projects.vercel.app/student/login.
- Live v5 student login/session verification has not yet been completed. Test with Joni on Preview; never send MPIN in chat. After the manual check, record result and return the Preview flag to false unless further controlled testing is approved.
- Latest CI run [46832926543](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46832926543) passed both validation and PostgreSQL 17 migration smoke.
- Supabase security advisor review: private-table RLS-without-policy INFO findings are consistent with zero direct grants; a separate public SECURITY DEFINER Parent Hub RPC warning has explicit `auth.uid()`, student-role, and active-module checks; leaked-password protection is disabled at the Auth project setting and remains a separate platform-hardening item.

Stage 2 remains open until the real v5 login/session check, recovery-key custody confirmation, and final scoped regression review are complete. No Production deploy, main merge, or Production login activation is authorized.


## Catatan verifikasi operasional terbaru — 2026-12-02

- Pengujian browser langsung oleh pemilik berhasil: akun siswa Joni mencapai `/student` dan menampilkan identitas Joni serta pesan sesi terverifikasi. Pemilik juga mengonfirmasi halaman tetap tampil setelah refresh browser.
- Halaman student sebelumnya belum menyediakan kontrol logout. Implementasi logout sekarang ditambahkan pada branch `preview`: tombol Keluar memanggil `POST /api/student/logout`, memvalidasi same-origin, lalu menjalankan Supabase SSR `auth.signOut({ scope: "local" })` agar hanya sesi browser saat ini yang dicabut.
- Respons logout hanya mengembalikan status sukses/gagal; tidak mengembalikan token atau cookie. Kegagalan ditampilkan secara aman dan tidak mengklaim logout berhasil.
- Pengujian route baru mencakup logout lokal, penolakan cross-origin, kegagalan Supabase, dan exception server. CI dan deployment Preview untuk perubahan ini masih menunggu; jangan menganggap implementasi sudah live sampai deployment READY dan uji browser logout/akses ulang selesai.
- Refresh pasca-login sudah dikonfirmasi pemilik. Logout live, penolakan akses setelah logout, runtime log, serta konfirmasi penyimpanan recovery key offline masih menjadi gerbang Stage 2.
- Production, Supabase Production, branch `main`, dan domain produksi tidak diubah.


## Logout Admin dan Tutor — 2026-12-02

- Menambahkan tombol Keluar pada halaman Admin (`/admin/students`) dan Tutor (`/tutor`).
- Keduanya menggunakan komponen sesi bersama dan endpoint `POST /api/session/logout`; endpoint memvalidasi same-origin dan memanggil Supabase SSR `auth.signOut({ scope: "local" })`, sehingga hanya sesi browser saat ini yang dicabut.
- Setelah logout berhasil, Admin diarahkan ke `/admin/login` dan Tutor ke `/tutor/login`. Kegagalan tidak mengklaim sukses dan ditampilkan dengan pesan aman.
- Pengujian route mencakup sign-out lokal, penolakan cross-origin, error Supabase, dan exception server. CI/deployment Preview dan pengujian browser Admin/Tutor masih menunggu; jangan tandai selesai sebelum semuanya lulus.
- Endpoint ini tidak mengubah data akun, MPIN, tabel, atau konfigurasi Production.


## Dashboard session-refresh and performance remediation — 2026-12-02 (latest)

- Preview runtime logs from deployment `7db875e493161cafff177f63a65aa8a23ff6dec3` showed 14 cookie-write errors on Admin/Tutor/MPIN routes and 5 runtime timeout events (up to 300 seconds) associated with Admin/MPIN requests. These observations explain a concrete server-side failure mode; they are not a complete browser performance benchmark.
- Root cause: Supabase SSR `auth.getUser()` can refresh an expiring session and call the SSR cookie adapter. In a Next.js Server Component, `cookies().set()` is not permitted. The previous adapter allowed this exception to escape, resulting in failed or stalled page requests.
- Commit [`6f74f4b`](https://github.com/soKrizpy/bits2bytes-v5/commit/6f74f4bf5791f5607a6c8e566a4bbef58a3f39de) adds `src/middleware.ts` for protected Admin/Tutor/Student routes. It refreshes Supabase sessions before rendering, propagates refreshed cookies to the downstream request and response, skips public login pages, and avoids an Auth round-trip when no session cookie exists.
- `src/lib/supabase/server.ts` now safely ignores cookie writes attempted from Server Components; Route Handlers and Server Actions retain normal cookie persistence. Page-level role authorization remains server-side and still checks the trusted `profiles.role`; middleware is not a substitute for role authorization.
- Added `src/middleware.test.ts`: refresh-cookie propagation, no-session fast path, and public-login bypass.
- GitHub Actions [run 46866789517](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46866789517) passed: TypeScript, unit tests, production build, and disposable PostgreSQL 17 migration/RPC smoke.
- Vercel Preview deployment [`dpl_4ApwnG6nTR1wXjx64LZaqBYgfwD9`](https://vercel.com/sokrizpys-projects/bits2bytes/4ApwnG6nTR1wXjx64LZaqBYgfwD9) is READY on branch `preview`. Production, Supabase schema/data, `main`, and the production domain were not changed.
- **Live browser performance acceptance remains pending.** The owner must compare first-load and refresh behavior for Admin, Tutor, and Student on the Preview branch URL, confirm sessions remain valid, and report whether Admin is responsive. After real page requests, inspect Preview runtime logs for recurrence of cookie-write errors or 300-second timeouts. Do not claim the overall dashboard performance issue is fully resolved until this live check passes; no numeric LCP/TTFB benchmark has yet been collected.


## Admin student-list performance optimization — 2026-12-02

- Inspection of the active `admin-list-users` Supabase Edge Function found an N+1 Auth lookup: it called `auth.admin.getUserById(profile.id)` once for every profile, although the Admin student-list page only renders student ID, display name, and WhatsApp contact.
- The Preview application no longer invokes that Edge Function for the student list. New server-only helper `src/lib/admin/list-students.ts` runs after the existing `requireAdmin()` trusted-role check, selects only student profiles, then fetches student details in one batched `IN` query. It does not read MPIN data or Auth user records.
- No Supabase Edge Function, database schema, production data, MPIN credential, login, logout, or Production environment was changed. The existing Edge Function remains untouched for other callers.
- Added `src/lib/admin/list-students.test.ts` covering batched query behavior, empty result handling, and both query-failure paths.
- Commit [`e801b0d`](https://github.com/soKrizpy/bits2bytes-v5/commit/e801b0d48d05ff29418be3ccbef8036f9ff72be7) is on `preview`.
- GitHub Actions [run 46868387861](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46868387861) passed: TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- Vercel Preview deployment [`dpl_GF1HUNH9joo1iy1iyE8h55ihfwxg`](https://vercel.com/sokrizpys-projects/bits2bytes/GF1HUNH9joo1iy1iyE8h55ihfwxg) is READY.
- **Live performance acceptance remains pending.** The owner must test the Admin student list on Preview, confirm all expected students and MPIN-management links remain present, and compare perceived initial-load and refresh speed. No numeric browser timing benchmark has yet been collected. Tutor and Student performance are still open items if they remain slow after this Admin optimization.


## Stage 2 closure — 2026-12-02 (Preview acceptance complete)

**Stage 2 is 100% complete for the controlled Preview scope.** This closure supersedes earlier pending Stage 2 acceptance notes in this README and the chronological handoff records.

- Owner confirmed the separately supplied recovery-key file is stored safely.
- Owner completed all six final browser regression checks on the latest Preview build: Admin MPIN reveal/hide (including auto-hide), Admin MPIN update using the existing value, Admin logout and protected-route denial, Tutor login/logout and protected-route denial, and Joni student v5 login/logout and protected-route denial.
- Final code/security CI run [46871599075](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/46871599075) passed TypeScript, unit tests, Next.js production build, and PostgreSQL 17 migration/RPC smoke. The smoke covers lockout, audit, Admin authorization, grants, legacy isolation, and DEK rewrap pagination/idempotency/concurrency.
- Latest Preview deployment for this closure record: [READY deployment](https://vercel.com/sokrizpys-projects/bits2bytes/A3ta7VihsKjQPxM5xoDabZxV3ic4), branch `preview`, source commit `3f51305bfe0f89351bdfc053621e1a9a7740e4d0`. The last 50-minute Preview runtime-log query returned no error or warning records.
- Production remains on the legacy student login path. This closure does not authorize Production flag changes, Production deployment, additional Supabase mutations, or merge to `main`.
- Previously reviewed project-wide Supabase advisor findings remain separate hardening items: leaked-password protection is disabled; the Parent Hub SECURITY DEFINER finding was reviewed and its function enforces caller identity/role/assignment; `private.admin_deactivation_lock` has RLS disabled but no application-role grants. No changes were made to these findings as part of closure.
- Dashboard speed is reported by the owner as improved, but no numeric LCP/TTFB benchmark has been collected. Continue measurement as a separate performance follow-up; it does not reopen the completed Stage 2 security and account-acceptance gates.

**Next roadmap stage: Stage 3 — Lesson Engine.**


## 20. Stage 3 — Auth/API regression audit and current verification status (2026-12-02)

This section is the latest status for the Stage 3 authentication/API regression work. It does not supersede the Stage 2 closure record; Stage 2 remains closed for the accepted Preview scope.

### Source audit findings

- Student login remains feature-gated: the legacy `student-mpin-login` Edge Function is the default unless `MPIN_V5_LOGIN_ENABLED=true`. The Lesson Engine work did not change the login handler or enable this flag.
- The Student login route has existing tests for the legacy default, v5-gated path, wrong MPIN, locked/unenrolled account, Auth account validation, role mismatch, malformed/oversized request, safe errors, token secrecy, and no-store response.
- The AES-256-GCM envelope, student-bound AAD, six-digit validation, tamper rejection, and keyring/rewrap primitives have separate unit tests.
- `requireAdmin()`, `requireTeacher()`, and `requireStudent()` validate the Auth identity and read the caller's trusted `profiles.role`; they do not authorize from client-supplied role or `user_metadata`. Missing sessions return 401, role mismatch returns 403, and profile lookup failure fails closed.
- Admin, Tutor, and Student protected pages remain behind server-side role checks. Middleware refreshes sessions for protected route prefixes, bypasses public login pages, and avoids an Auth round-trip when no matching Supabase session cookie exists. Middleware itself is not the role authorization boundary.
- Student-specific and shared logout routes have tests for local-session revocation, same-origin rejection, safe backend failure, and no token disclosure.
- Lesson Engine student write routes and Tutor report write routes perform their own server-side role, ownership/release, same-origin, and request-body validation. Dashboard navigation is not treated as authorization.

### New route tests added

- `src/app/api/admin/session/route.test.ts`: success, unauthenticated 401, wrong-role 403, no-store response, and fail-closed 503 with internal error redaction.
- `src/app/api/tutor/session/route.test.ts`: equivalent Tutor session response cases.
- Test additions are committed on `preview`; the full CI workflow has **not yet been observed running for the latest HEAD**. Do not claim these new tests or the latest complete source tree passed until GitHub Actions reports success.

### Current branch and test status

- Branch: `preview`; latest source/test commit before this README update: `b90034a19d9e63bd9d8d8b9c88d9a9663f8ac291`.
- Source audit report: [docs/STAGE3_AUTH_API_REGRESSION_AUDIT_2026-12-02.md](docs/STAGE3_AUTH_API_REGRESSION_AUDIT_2026-12-02.md).
- CI workflow `.github/workflows/ci.yml` runs TypeScript, Vitest, Next.js production build, and disposable PostgreSQL 17 MPIN migration/RPC smoke.
- Workflow-run lookup for the preceding audited source HEAD returned no push run. The new Admin/Tutor session route tests were added after that audit; no successful CI run is currently recorded for the new HEAD.
- Vercel deployment quota remains a separate constraint. No new deployment was attempted as part of this audit.
- Middleware and dashboard-level automated tests are still incomplete. Existing middleware behavior was source-reviewed, not newly runtime-tested in this step.
- No real login attempt was made; no Auth session, MPIN attempt counter, MPIN credential, or account was changed.

### Next acceptance gates

1. Run CI for the current `preview` HEAD and fix any failures before deployment.
2. Add/complete middleware tests for login-page bypass, no-cookie fast path, Auth refresh, and cookie propagation.
3. Add protected dashboard page tests and cross-role direct-route/API denial tests.
4. After a successful Preview deployment, owner performs browser regression for Admin, Tutor, and Student login, refresh, dashboard navigation, direct URL denial, and logout.
5. Keep Stage 3 at **50%** until automated CI and owner browser acceptance both pass.

### Boundaries retained

- Work only on `preview`; no new branch.
- No merge to `main`, Production deployment/configuration change, or Vercel project change.
- No Supabase schema/data/table mutation and no MPIN/login/logout behavior change.
- Do not enable or disable `MPIN_V5_LOGIN_ENABLED` as part of this test work.


## 21. Stage 3 — Dashboard and middleware authorization test coverage update (2026-12-02)

This update supersedes the incomplete middleware/dashboard test inventory in section 20 and the earlier handoff notes.

### Added protected dashboard page tests

- `src/app/admin/students/page.test.ts`: verifies an authorization failure redirects to `/admin/login`, infrastructure failures are propagated, and the Admin student list is not queried before the trusted Admin guard succeeds.
- `src/app/tutor/page.test.ts`: verifies redirect to `/tutor/login`, infrastructure-failure propagation, and that the Tutor home renders only after `requireTeacher()` succeeds.
- `src/app/student/page.test.ts`: verifies redirect to `/student/login`, infrastructure-failure propagation, and that the Student profile query is not made before `requireStudent()` succeeds.
- The Admin landing route is `/admin/students`; there is no `src/app/admin/page.tsx` dashboard root.

### Middleware coverage inventory corrected

- `src/middleware.test.ts` already covers refreshed-cookie propagation, no-session-cookie fast path, and public login-page bypass.
- Additional tests now cover recognition of chunked Supabase auth cookies and rejection of an unapproved Supabase project URL before Supabase Auth client creation.
- These are source-level test additions only. They have not yet been executed on the latest branch HEAD.

### Latest branch and verification status

- Branch: `preview`.
- Latest audited HEAD: `fd533773ee94ca6691c78300009211510963e067`.
- Latest push-workflow lookup for this exact commit returned no workflow runs. Therefore no passing TypeScript, Vitest, Next.js build, or PostgreSQL migration-smoke result is claimed for this HEAD.
- The CI workflow is configured to run on pushes and pull requests targeting `preview`; the next push will provide a fresh CI trigger.
- Vercel Preview quota remains a separate deployment blocker. No deployment was attempted.
- Stage 3 remains **50%** until the complete CI run passes, the current Preview build can be deployed, and owner browser acceptance passes for Admin, Tutor, and Student.

### Scope and safety boundaries

- All work remains on `preview`; no branch was created.
- No merge to `main`, Production deployment/configuration change, Vercel project change, Supabase mutation, account/session change, or MPIN operation was performed.
- No live login, browser acceptance, or performance benchmark is claimed.


### Dashboard test precision follow-up — 2026-12-02

- Tightened all three protected dashboard tests to exercise both authorization outcomes independently: unauthenticated `401` and wrong-role `403`.
- Tutor page test setup now resets a valid trusted Tutor guard result before each test, reducing order-dependent mock state.
- Latest source/test HEAD: `35bed40c6c17985ef6a6f77b5acddfdd43b10a36` on `preview`.
- GitHub Actions push-run lookup for this exact HEAD currently returns no workflow run. No local test execution is available in this GitHub-only workflow, so no passing test/typecheck/build claim is made.
- Stage 3 remains **50%** pending a successful CI run, Preview deployment, and owner browser acceptance.


### Admin/Tutor session API denial assertions — 2026-12-03

- Strengthened `src/app/api/admin/session/route.test.ts` and `src/app/api/tutor/session/route.test.ts`: the authenticated wrong-role (`403`) cases now assert the exact safe error body and `Cache-Control: private, no-store`, not status alone.
- Latest source/test HEAD: `bfc8fe059f1c83d16ff0ff280144310544af0873` on `preview`.
- GitHub Actions push-run lookup for this exact HEAD: workflow run(s) found; results must be inspected before claiming validation.
- Combined commit status currently reports: Vercel: pending This does not establish that CI passed.
- No test/typecheck/build execution or Preview deployment is claimed. Stage 3 remains **50%** pending successful automated validation and owner browser acceptance.

## 22. Stage 3 CI validation — 2026-12-03

- Latest source/test commit: `baa95a079e47add0466c93950605848f852a3c6f` on `preview`.
- GitHub Actions run [47073735746](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47073735746), run #256, completed with conclusion **success** for that exact HEAD.
- Verified successful jobs and steps:
  - `validate`: dependency installation, TypeScript typecheck, complete Vitest unit suite, and Next.js production build.
  - `migration-smoke`: disposable PostgreSQL 17 fixture, MPIN schema and DEK rewrap migrations, and MPIN RPC/audit/grants/legacy-isolation checks.
- The previous Vitest JSX runtime issue was fixed by configuring Vitest to use the automatic React JSX runtime in `vitest.config.ts`; the full CI run now passes.
- The same commit has a Vercel Preview deployment in **READY** state: [deployment](https://vercel.com/sokrizpys-projects/bits2bytes/3rrBBPocZfeLgriLSMFeDaaVyvXz), [Preview URL](https://bits2bytes-rdva39mtw-sokrizpys-projects.vercel.app).
- This confirms automated validation and a successful Preview build only. Owner browser acceptance across Admin, Tutor, and Student is still pending; Stage 3 therefore remains **50%**.
- No Production deployment, `main` merge, primary Supabase schema/data mutation, Auth account change, or MPIN credential/rollout change was performed.


## 23. Stage 3 content-rendering follow-up — 2026-12-03

- Read-only Supabase recheck confirms 16/16 Begin to Scratch topics and 80/80 formal Quiz questions remain structurally present.
- Fixed duplicate Challenge display for the six newer topics: the renderer now prefers the ordered learningPath challenge and falls back to the legacy challenge array for older topics.
- Added paragraph de-duplication that removes repeated leading explanation text while preserving distinct additional explanation.
- Added six focused presentation-helper unit tests.
- Source commit: 22e1001237c65fb9fe9f9c3a79cc2b69ef14e400; audit documentation: 231887ca6c2a81d6c451ff9cc3210477bd79a353.
- CI has not yet returned a run for the source fix; Vercel check is pending. No passing test/build or new Preview deployment is claimed.
- Primary Supabase lesson content remains unchanged. Content rewrite for all 16 topics needs a reviewed draft and separate approval before primary-table writes.
- Stage 3 remains **50%**; current browser acceptance was performed on the prior deployment and must be repeated after the new source commit is deployed.


## 24. Begin to Scratch — editorial content review draft (2026-12-03)

- Added [docs/BEGIN_TO_SCRATCH_CONTENT_REVIEW_DRAFT.md](docs/BEGIN_TO_SCRATCH_CONTENT_REVIEW_DRAFT.md), based on read-only inspection of the 16 published module-11 topics.
- The audit found generic repeated instructional text in the first ten legacy topics; topics 11–16 are more topic-specific but still require block-sequence and pedagogy review.
- The draft records each topic's intended learning outcome, a consistent six-stage authoring standard, Scratch block accuracy rules, and per-topic acceptance gates.
- This is an editorial draft only. No primary Supabase curriculum row, Quiz question, answer key, student progress, or Stage 3 test row was changed.
- Stage 3 remains **50%**. Content should not be written to the primary curriculum until the draft is reviewed and separately approved.


## 25. Begin to Scratch — detailed lesson drafts 1–4 (2026-12-03)

- Added [docs/BEGIN_TO_SCRATCH_LESSONS_01_04_DRAFT.md](docs/BEGIN_TO_SCRATCH_LESSONS_01_04_DRAFT.md), a detailed editorial draft for Kucing Berjalan, Kartu Digital, Membuat Buku Cerita, and Mini Konser.
- Each draft contains a mission and observable success criteria, Scratch concepts and block sequences, incremental practice, formative reflection, an optional extension, required project submission, tutor checklist, and topic-specific debugging notes.
- The examples define required sprites/backdrops/messages/sounds and reset conditions where relevant. Direct Scratch runtime verification remains an editorial QA gate.
- This is documentation only: no Supabase curriculum rows, Quiz questions/answer keys, student records, or Stage 3 test rows were changed. No deployment was triggered.
- Stage 3 remains **50%** pending reviewed content, fresh Preview verification, and Student–Tutor browser acceptance.


## Stage 3 content authoring — detailed draft for Topics 5–8 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_LESSONS_05_08_DRAFT.md` on `preview`, commit `fa8e7850183c462f749244f5bf9345d9f031d0e6`.
- The draft covers Butterfly in the Garden, Star Shower, Animated Intro, and Build a Maze. Each topic includes the six Lesson Engine stages, named Scratch block concepts, incremental practice, formative Check, optional Challenge, required Submission, Tutor acceptance criteria, and topic-specific debugging.
- Scratch runtime verification remains required, especially Star reset behavior, broadcast message matching, and Maze wall-collision handling. These are editorial drafts, not approved/published student content.
- Documentation-only change: no app source, primary Supabase curriculum rows, Quiz questions/answer keys, Stage 3 test tables/rows, student records, Auth, or MPIN were changed. No Vercel deployment was triggered.
- Stage 3 remains **50%**. Continue authoring Topics 9–12, then 13–16; afterward review the complete set and request explicit owner approval before any primary curriculum write. Student–Tutor browser acceptance and fresh CI/Preview verification remain separate gates.


## Stage 3 content authoring — detailed draft for Topics 9–12 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_LESSONS_09_12_DRAFT.md`, commit `8bd813dcaf8c9fe79600d6689ff926b8ee693a5b`, covering Tebak Gambar, Catch the Apple, Broadcast: Mengatur Pergantian Adegan, and Game Hindari Rintangan: Kontrol dan Tabrakan.
- Each topic uses Brief, Materials, Practice, Check, optional Challenge, and required Submission, with defined sprites/variables/messages, observable practice outcomes, tutor criteria, and debugging guidance.
- Updated the Topics 5–6 draft to align more closely with the approved topic outcomes: Butterfly now includes costume/turn/repeat; Star Shower uses clones and random spawn positions with clone cleanup. The update commit is recorded separately in this handoff.
- These are editorial drafts only. Scratch runtime testing and content review remain required before publishing. No primary Supabase curriculum rows, Quiz questions/answer keys, Stage 3 test tables/rows, student records, Auth, or MPIN were changed. No Vercel deployment was triggered.
- Stage 3 remains **50%**. Next author Topics 13–16, then perform a full consistency/runtime review and seek explicit owner approval before any primary curriculum write. Fresh CI/Preview verification and Student–Tutor browser acceptance remain separate gates.


## Stage 3 content authoring — detailed draft for Topics 13–16 (2026-12-03)

- Added docs/BEGIN_TO_SCRATCH_LESSONS_13_16_DRAFT.md on preview, commit 7e19f344ff4a3ca166bd5b7ef650ce0bae43db80.
- Covers Skor, Nyawa, dan Timer; Level dan Tingkat Kesulitan; Efek Suara dan Umpan Balik Game; and Final Project. Each draft includes all six Lesson Engine stages, required concepts/blocks, incremental practice, formative Check, optional Challenge, required Submission, tutor criteria, and debugging guidance.
- Detailed editorial drafts now exist for all 16 Begin to Scratch topics across docs/BEGIN_TO_SCRATCH_LESSONS_01_04_DRAFT.md, 05_08_DRAFT.md, 09_12_DRAFT.md, and 13_16_DRAFT.md, alongside the content review draft.
- These documents are not yet runtime-verified or approved for publication. A full review must test clone cleanup, collision edge cases, single-trigger score/life changes, level thresholds, audio behavior, and clean restart behavior in Scratch.
- Documentation-only work: no application source, primary Supabase curriculum rows, Quiz questions/answer keys, Stage 3 test tables/rows, student records, Auth, or MPIN were changed. No Vercel deployment was triggered.
- Stage 3 remains **50%** pending editorial/runtime approval, fresh CI/Preview verification, and owner Student–Tutor browser acceptance. Do not write any revised lesson content to primary Supabase until the owner explicitly approves that operation.


## Stage 3 editorial QA pass 1 (2026-12-03)

- Added `docs/BEGIN_TO_SCRATCH_QA_PASS_1.md` (commit d52bfe3c4889f4202360176d4e26b3da265a90e5) after reviewing all 16 topic drafts.
- Clarified clone lifecycle in Topic 6; selected one Wall-sprite collision method for Topic 8; clarified visible feedback for Topic 9; specified Apple spawn/reset examples in Topic 10; tightened collision reset guidance in Topic 12; added GameAktif and explicit level threshold variables for Topics 13–14; and added sound-trigger deduplication guidance for Topic 15.
- This is a document-based editorial pass, not a Scratch runtime test. Remaining checks include repeated Green Flag/broadcast ordering, clone performance, maze corner collision, case/spacing rules for typed answers, safe respawn, complete GameAktif gating, and final-project rubric.
- No app source, Supabase curriculum rows, Stage 3 test tables/rows, Quiz/answer keys, release state, student records, Auth, or MPIN changed. No Vercel deployment triggered.
- Stage 3 remains **50%** until runtime testing, current CI/Preview verification, and Student–Tutor browser acceptance are completed. Explicit owner approval remains required before writing revised lessons to primary Supabase.


## Stage 3 runtime QA protocol — Topics 1–4 (2026-12-03)

- Added [docs/BEGIN_TO_SCRATCH_RUNTIME_QA_01_04.md](docs/BEGIN_TO_SCRATCH_RUNTIME_QA_01_04.md), a repeatable Scratch runtime test protocol for Kucing Berjalan, Kartu Digital, Membuat Buku Cerita, and Mini Konser.
- The protocol defines setup, 22 observable test cases, restart/edge-case checks, evidence requirements, and per-case result recording.
- **All cases are NOT RUN.** This is a test plan, not evidence that Scratch projects were executed or passed. Actual project assets and a human tester are required.
- No app source, Supabase schema/data, curriculum rows, Quiz/answer keys, Stage 3 test rows, student records, Auth, MPIN, Vercel settings, or deployment were changed. Stage 3 remains **50%**.


## Stage 3 runtime QA protocol — Topics 5–8 (2026-12-03)

- Added [docs/BEGIN_TO_SCRATCH_RUNTIME_QA_05_08.md](docs/BEGIN_TO_SCRATCH_RUNTIME_QA_05_08.md) on `preview`, commit `f0a2f75859a2823410ffb1a0177056f929559057`.
- The protocol defines 25 runtime cases for Butterfly in the Garden, Star Shower, Animated Intro, and Build a Maze. Coverage includes animation/orientation, Stage boundaries, clone spawn/cleanup/performance, intro reset/broadcast behavior, maze corner collision, simultaneous keys, corridor width, and win-state reset.
- **All 25 cases are NOT RUN.** The owner confirmed no Scratch project exists yet. No runtime execution, screenshot, or pass is claimed; the document is a prepared test protocol only.
- Documentation-only change: no app source, Supabase schema/data, primary curriculum, Quiz/answer keys, Stage 3 test rows, student records, Auth, MPIN, Vercel settings, deployment, or `main` branch changes. Stage 3 remains **50%**.


## Stage 3 runtime QA protocol — Topics 9–12 (2026-12-03)

- Added [docs/BEGIN_TO_SCRATCH_RUNTIME_QA_09_12.md](docs/BEGIN_TO_SCRATCH_RUNTIME_QA_09_12.md) on `preview`, commit `5ffc88b8ab2816eaa21b46589618aee5737aa069`.
- The protocol defines 30 runtime cases for Tebak Gambar, Catch the Apple, Broadcast: Mengatur Pergantian Adegan, and Game Hindari Rintangan. Coverage includes correct/incorrect input and score behavior, one-point-per-catch and missed-apple behavior, broadcast ordering/restarts, and safe collision reset.
- **All 30 cases are NOT RUN.** The owner confirmed no Scratch project exists yet. This is a prepared test protocol, not runtime execution or student acceptance.
- Documentation-only change: no app source, Supabase schema/data, primary curriculum, Quiz/answer keys, Stage 3 test rows, student records, Auth, MPIN, Vercel settings, deployment, or `main` branch changes. Stage 3 remains **50%**.


## Begin to Scratch runtime QA — Topics 1–16

- Runtime QA protocols are maintained in four focused documents: `docs/BEGIN_TO_SCRATCH_RUNTIME_QA_01_04.md`, `..._05_08.md`, `..._09_12.md`, and `..._13_16.md`.
- The protocol set currently contains **106 runtime test cases** across all 16 topics. All remain **NOT RUN** because the Scratch example projects are not yet available for execution.
- Editorial QA is not runtime acceptance. Do not mark a case PASS without executing the Scratch project and recording evidence.
- Stage 3 remains **50%**; these documentation additions do not increase implementation or runtime acceptance progress.


- Master tracking index: `docs/BEGIN_TO_SCRATCH_RUNTIME_QA_INDEX.md` (106 cases across 16 topics; all currently NOT RUN).

## Lesson Engine — Sequential Step Presentation (2026-12-03)

- Student topic workspaces now present lesson content as one node per screen using a **Step X of N** pattern, with previous/next navigation and a progress indicator.
- `learningPath` lesson, code, and practice nodes are presented sequentially; formative check, optional challenge, and project submission remain distinct steps.
- Existing six stage progress records remain authoritative. A stage is marked complete only after its final node is advanced; challenge may be skipped. Current step position is remembered in browser local storage as a convenience, not as authoritative server progress.
- Formal Quiz remains separate and locked until project submission plus Tutor session report submission.
- This is a renderer-level adaptation for all 16 published Begin to Scratch topics; it does not rewrite curriculum records or touch primary Supabase tables.
- Runtime verification in the reference app is still required. No Production deployment was performed.


## Lesson Engine — Authored Sequential Content for Topics 1–16 (2026-12-03)

- Added `src/lib/lesson-engine/begin-to-scratch-steps.ts` with topic-specific mission, concept explanations, Scratch block examples, three guided practice nodes, reflection prompts, optional challenge, and submission guidance for all 16 Begin to Scratch topics.
- Student workspace now selects the authored topic pack by `order_index` and presents it as one node per screen using the existing Step/Previous/Next flow. The pack covers all topics 1–16, not only the first four.
- Content remains source-controlled and isolated: no Supabase curriculum rows, topic IDs, quiz rows, release state, student progress, or submissions were changed. Existing Quiz gating and test-table workflows remain unchanged.
- This is an authored first pass, not publication approval. Scratch runtime QA is still required for all 16 topics; the 106-case runtime checklist remains NOT RUN. Validate that the live curriculum's `order_index` matches 1–16 before considering rollout complete.
- CI for commit `d36c6fc1ab6275e5d8e7c8144f4cd8a32ca9aca97` is GitHub Actions run `47148010246`, currently in progress at handoff. Do not claim typecheck, tests, or build passed until the run completes.
- No Vercel deployment, Production change, Supabase write, branch merge, or main-branch change was performed.


### Begin to Scratch — Topic-specific lesson guidance (2026-12-04)

- Refined all 16 authored topics with project-specific preparation instructions and contextual guidance for each Scratch block example.
- Replaced repeated generic setup text with the actual sprites, backdrops, variables, events, and assets needed by each topic.
- Lesson flow remains 10 sequential steps per topic: mission, 3 material nodes, 3 practice nodes, understanding check, optional challenge, and project submission.
- No Supabase curriculum tables, student releases, MPIN data, or Production deployment were changed.
- Runtime Scratch behavior remains pending execution against the 106-case QA checklist; authored content and CI do not count as runtime acceptance.


### Begin to Scratch — Complete code nodes (2026-12-04)

- Clarification: 10 nodes is the minimum, not a fixed target; every topic may contain 10–20 nodes.
- Added a dedicated **Kode Lengkap — Rangkai Semua Skrip** practice node to each of the 16 topics (11 nodes per topic currently).
- The complete-code node names the sprite/script owner and includes the connected scripts, variables/events, and setup notes needed to assemble the project.
- Corrected the topic-specific explanation attached to each Scratch code example; removed the accidental repeated Cat/walking explanation across topics.
- Runtime testing of each Scratch project is still pending; code nodes are authored learning guidance, not a claim that Scratch runtime behavior has passed QA.


### Lesson Engine — Reference-depth revision (2026-12-04)

- Revisited the Begin to Scratch reference after user feedback: the previous 11-node lessons were too thin in step detail, coding directions, language, and testing/debugging guidance.
- Expanded all 16 topics to 13 sequential nodes each (within the 10–20 requirement): mission, 3 concept/material nodes, 6 practice nodes (preparation, build, integrate, complete-code blueprint, test, debug/fix), understanding check, optional challenge, and project submission.
- Added topic-specific test cases with expected outcomes and troubleshooting guidance for all 16 topics.
- Reference tab was readable only at its final quiz state during this review; the full reference sequence was not programmatically available. Further editorial comparison remains open and should be done against the actual lesson steps, not assumed complete.
- Runtime Scratch execution remains pending; authored node count and CI do not prove the scripts work in Scratch.


### Lesson Engine — detailed authoring pass (2026-12-04)

- Added topic-specific click-by-click preparation and build instructions to practice nodes 1 and 2 across all 16 Begin to Scratch topics.
- Instructions name the Scratch workspace/category/block, the sprite or Stage that owns the script, block order, and the expected first result. The existing dedicated full-code, project test, and troubleshooting nodes remain in each topic.
- All 16 topics are structurally verified at 13 nodes each: mission + 3 materials + 6 practice + check + optional challenge + submission (208 total nodes).
- Preview build must pass before user-facing regression. Scratch runtime QA is still pending; the authored scripts have not been accepted as runtime-correct yet.

- Preparation, construction, and project-test steps are now rendered as actual bullet lists using the lesson node options UI, rather than dense numbered paragraphs; all 16 topics have this structured presentation.

- Structured lesson bullet arrays are typed on the authored node contract and rendered by the existing lesson workspace list UI. A Preview build exposed the missing type field; the authored node type has now been updated before retrying the build.

- Final content audit confirmed all 16 dedicated complete-code nodes retain their actual Scratch code snippets, alongside topic-specific instructions and structured bullet lists for preparation, build, and tests. This was explicitly restored and re-verified after an editing pass.


### Lesson Engine — expanded concept materials (2026-12-04)

- Expanded the three material nodes for each of the 16 Begin to Scratch topics: concept explanation, Scratch block purpose and code context, and topic-specific preparation/troubleshooting guidance.
- Added structured bullet points to the concept and preparation material nodes so the workspace can present key ideas as readable lists.
- The authored pack remains source-controlled and isolated from Supabase curriculum tables. No student progress, Quiz attempts, release state, MPIN data, or Production configuration was changed.
- This is an editorial content expansion only. Confirm Preview build and inspect rendered materials before acceptance; the 106 Scratch runtime QA cases remain NOT RUN.


### Interactive formative understanding check (2026-12-04)

- The Check stage now presents three topic-specific, open-ended questions for each of the 16 Begin to Scratch topics.
- Students type their own responses into answer fields and can reveal a concise guidance answer after attempting each question.
- This is formative practice only: no score, no consumption of formal Quiz attempts, and no change to Quiz unlock rules. Formal Quiz remains gated by project submission and a Tutor-submitted session report.
- Answers currently live in the lesson page's client state only; they are not persisted to Supabase and do not mutate progress, submission, report, or Parent Hub records.


## Stage 3 current closure status — 2026-12-04

- Progress: **80%**. The reusable six-stage Lesson Engine, 16 Begin to Scratch topics, 208 authored nodes, interactive open-ended Uji Pemahaman, Tutor report flow, separate five-question Quiz, two-attempt cap, best-score Parent Hub, and isolated test-table backend are implemented.
- GitHub Actions run #346 (47169715974) passed TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke. Added regression tests for curriculum structure and student answer-key sanitization.
- Live read-only audit confirms all 16 topics have five formal Quiz questions with four options and valid answer keys; all six stage3_test_* tables are RLS-enabled and inaccessible to anon/authenticated direct SELECT.
- **Not yet 100%:** direct authenticated SELECT of primary topics.lesson_content and quiz_questions.correct_option remains possible; a valid Joni/Rifki Begin to Scratch meeting is not present for Tutor browser acceptance; 106 Scratch runtime cases remain unrun. No primary-table permission change or fake meeting was made without approval.
- Current app-code Preview remains READY: https://bits2bytes-5o5at868y-sokrizpys-projects.vercel.app. Newer commits add tests/docs only. Vercel rejected a fresh deployment attempt because the team's free daily API deployment quota (>100) has been reached; retry window is 24 hours.
- Keep all Stage 3 writes isolated to stage3_test_* until the owner approves a reviewed migration/swap. Do not modify main, Production, MPIN, Auth users, or primary lesson/progress/report/quiz tables.


### Koreksi data uji Tutor–Siswa — 2026-12-04

- Pasangan uji yang benar untuk Stage 3 adalah **Joni (Student) — Dwi San (Tutor)**. Kedua akun adalah dummy untuk pengujian; jangan mengganti pasangan ini ke Tabrizi Rifky.
- Audit read-only terakhir menemukan assignment aktif Joni–Dwi San sudah ada. Hambatan laporan Tutor bukan relasi assignment, melainkan belum adanya meeting Begin to Scratch (module 11) yang valid untuk pasangan tersebut.
- Jangan membuat meeting palsu atau mengubah tabel utama. Buat meeting melalui alur Admin yang sah, atau tunggu persetujuan eksplisit untuk fixture pengujian yang terkontrol.


## 2026-12-04 — Stage 3 security and dummy meeting fixture

- Owner explicitly approved two controlled primary-Supabase actions: protect direct reads of lesson content/quiz answer keys, and create one Joni–Dwi San dummy meeting for Stage 3 acceptance.
- Added migration `supabase/migrations/20261204193000_restrict_lesson_answer_key_reads.sql` on `preview` (commit `8b5e3ecfa995d22287cb792a4215c87071e51bce`) and applied it to the existing Supabase project `enfqoofluceqrlcjemfu`.
- Authenticated users can still SELECT the non-sensitive columns of `topics` and `quiz_questions`; direct SELECT of `topics.lesson_content` and `quiz_questions.correct_option` is now denied. Service-role access remains available. RLS policies and all other grants were left unchanged.
- Compatibility basis: v2 reads `topics.lesson_content` through its server-side Supabase Admin client; no browser consumer of these sensitive columns was identified in the reviewed v2 paths. The migration preserves safe column reads for authenticated users. Live privilege checks confirm sensitive-column denial and service-role SELECT retained.
- Created one explicitly labeled dummy meeting in primary tables: meeting ID `589`, Joni + Dwi San, Begin to Scratch module 11, Topic 1 (topic ID 28), marked `selesai` with attendance recorded. No Tutor–Student assignment or module status was changed; Joni's existing module-11 status remains paused.
- This meeting is a controlled QA fixture, not a real lesson. Do not include it in real operational or billing reports.
- Latest CI for preceding code commit `5bae1ef9ae3eed77232d7076ffce035eb505dc2c` passed. The new migration commit has its own CI run still to be checked. No Vercel deployment, Production change, main merge, MPIN/Auth change, or primary curriculum/quiz-content write was performed.
- Stage 3 remains **80%** pending the migration CI check, authenticated Student/Tutor browser acceptance using meeting 589, and Scratch runtime execution of all 106 cases.


## 2026-12-04 — Stage 3 verification checkpoint (Preview READY)

- CI run #364 for commit `d51601b42bd1c553b325ac38470a1e1445804923` passed both `validate` and `migration-smoke`; TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke all succeeded.
- Vercel Preview deployment `dpl_EsU5E4xxjmdk2GHqVdAz9Fxuy7V9` is READY at `https://bits2bytes-73aj2ezsq-sokrizpys-projects.vercel.app`; branch `preview`, commit `d51601b`. Production remains untouched.
- Live curriculum static audit: all 16 published Begin to Scratch topics have a learningPath (10 nodes for Topics 1–10; 12 for Topics 11–16), exactly 5 formal Quiz questions, 4 options each, and valid answer_index 0–3 for every question (80/80).
- Transactional database integration test executed against existing isolated Stage 3 test tables and rolled back: Quiz rejected with no Tutor report; rejected with draft report; after a submitted report, attempts 1 and 2 were accepted; attempt 3 rejected; two snapshots were created; best score remained the higher result (40 after scores 40 and 20). Post-rollback audit confirms Joni has 0 persistent report rows, 0 quiz attempts, and 0 snapshots. This is SQL/RPC integration evidence, not browser acceptance.
- Joni's existing Stage 3 test data already has all six Topic 1 stages completed (Challenge skipped) and a submitted project row. The owner-approved dummy meeting 589 is ready for Dwi San's UI report submission.
- **Stage 3 working progress: 85%**. Remaining: owner-driven Tutor report UI submission, Student Quiz UI acceptance (including Parent Hub best score display), and all 106 Scratch runtime QA cases against actual Scratch projects. Do not call Stage 3 100% until these are evidenced.

## 2026-12-04 — Tutor Session Report: five-star evaluation

- Tutor reports now use five separate 1–5 star ratings: Participation/Keaktifan, Problem Solving, Understanding/Pemahaman Materi, Creativity/Kreativitas, and Independence/Kemandirian. No combined average is calculated or displayed.
- Added `evaluation` (JSONB) and `tutor_note` fields to the isolated `stage3_test_session_reports` table via migration `20261204210000_add_tutor_star_evaluation.sql`; applied to the existing Supabase project. Existing report fields and Quiz gating are preserved.
- Tutor form saves draft ratings and Tutor's Note; submission is blocked until all five ratings are 1–5, the positive evidence-based Tutor's Note is filled, and the main project has been submitted.
- Parent Hub displays the latest submitted Tutor evaluation per topic and the Tutor's Note. Quiz remains two attempts maximum; best score remains unchanged.
- App changes are on `preview`; latest CI run #376 is pending at this checkpoint. Browser acceptance and final Preview verification are still required. No Production deployment, `main` merge, MPIN/Auth change, or unrelated primary data mutation.

## 14. Stage 3 — Tutor Session Report (2026-12-04)

Tutor Session Report for Begin to Scratch records five independent 1–5 star ratings:
1. Keaktifan (Participation)
2. Problem Solving
3. Pemahaman Materi (Understanding)
4. Kreativitas (Creativity)
5. Kemandirian (Independence)

The five ratings are not averaged into a single score. Tutor's Note is a required, positive, evidence-based written note. A report can only be submitted after the main project is submitted, all five ratings are valid, and Tutor's Note is non-empty. Drafts may be saved before all requirements are complete. The Student Parent Hub shows the latest submitted ratings and note. Formal Quiz remains separate, with two attempts maximum and the best score retained.

Implementation uses only the isolated `stage3_test_session_reports` table. The additive columns `evaluation` (JSONB) and `tutor_note` (text) exist in the approved existing Supabase project. Do not swap to primary report/quiz tables without a separate explicit approval.

## 15. Stage 3 — Tutor report and Quiz gate hardening

- Shared report validation now requires all five integer ratings (1–5), a submitted status, and a non-empty Tutor's Note.
- Parent Hub only counts a Tutor report as submitted when every rating and the note are valid; an older malformed submitted row cannot appear as a completed evaluation.
- Student Quiz data and the database scoring RPC both enforce the same complete-report rule. This closes the backend bypass as well as the UI gate.
- Applied migration `20261204220000_require_complete_tutor_report_for_quiz.sql` to the existing Supabase project. Transactional negative test against Joni/topic 28 confirms the existing incomplete fixture is rejected and no Quiz attempt is persisted.
- The existing isolated row for meeting 589 was found with `status=submitted` but empty `evaluation` and `tutor_note`. It was not modified. Dwi San must complete and re-submit it through the Tutor UI before the Student acceptance test.
- Browser acceptance (Tutor submit → Student Quiz twice → Parent Hub) and 106 Scratch runtime cases remain open. Do not claim Stage 3 complete until evidence is captured.

## 16. Stage 3 — latest Quiz gate regression check (2026-12-04)

- Live RPC QA exposed and fixed an integer-index type mismatch when reading JSON quiz answers. Added migration `20261204221000_fix_stage3_quiz_json_answer_index.sql` and applied it to the existing Supabase project.
- Transactional QA now exercises two Quiz attempts against a temporarily completed report and confirms the third attempt is rejected; the transaction is rolled back and persistent Joni/topic 28 attempts remain 0.
- Incomplete report gate negative test also passed; a report with empty ratings/note cannot unlock Quiz.
- Latest Preview deployment for commit `8d290a8` is READY: `https://bits2bytes-n5a9jkkle-sokrizpys-projects.vercel.app`.
- CI run #392 passed: TypeScript typecheck, 28 test files / 145 tests, production build, and migration-smoke.
- Still open: real browser acceptance (Dwi San submits meeting 589 report; Joni completes both Quiz attempts and Parent Hub check) and 106 Scratch runtime scenarios. Stage 3 is not yet 100%.

## Quiz UX — satu pertanyaan per layar (2026-12-04)

- Quiz formal ditampilkan satu pertanyaan pada satu waktu.
- Siswa memilih satu opsi lalu menekan **Kirim Jawaban**; server memeriksa jawaban dan mengembalikan status benar/salah, jawaban benar, serta penjelasan untuk pertanyaan itu saja.
- Setelah membaca pembahasan, siswa melanjutkan ke pertanyaan berikutnya. Setelah kelima pertanyaan dijawab, siswa menekan **Selesaikan Quiz** untuk menyimpan percobaan dan menghitung skor.
- Batas tetap dua percobaan; penyimpanan skor, snapshot immutable, dan nilai terbaik tetap memakai RPC yang ada. Feedback per pertanyaan tidak membuat percobaan baru.
- Implementasi berada di Preview; belum dinyatakan lulus sampai CI dan browser acceptance selesai. Production tidak disentuh.
- Endpoint feedback memakai HMAC token yang ditandatangani dengan kunci server dan mengikat identitas siswa, topik, nomor percobaan, serta indeks pertanyaan; token berikutnya diberikan setelah feedback untuk menjaga urutan UI. Kunci tidak dikirim ke browser.


## 17. Stage 3 — latest verified checkpoint (2026-12-04)

- CI run [#417](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47277383763) passed TypeScript, unit tests, production build, and migration-smoke on commit `23658451a68e00d013926a61b6d22e12a44914dd`.
- Read-only QA audit confirms Joni/topic 28 has a submitted project, complete submitted Tutor report with all five ratings and Tutor's Note, two persisted Quiz attempts (40 and 100), and two immutable snapshots. Best score is 100/100; the two-attempt limit is consumed. Existing QA rows were not changed by this audit.
- Parent Hub source displays the best score, attempt history, five ratings, and Tutor's Note. Its rendered browser display remains to be confirmed.
- The latest SHA is not deployed yet. Vercel's Free daily API deployment quota is exhausted (>100 deployments; retry after 24 hours). Current READY Preview is an earlier ancestor commit, not the latest source.
- Stage 3 is **90%**, not 100%. Remaining: deploy latest source after quota reset, owner browser acceptance of the updated sequential Quiz feedback and Parent Hub, and 106 Scratch runtime cases against actual `.sb3` projects. Scratch runtime QA remains deferred; no runtime pass is claimed.
- Production, `main`, MPIN/Auth, and unrelated Supabase data remain untouched.


## 18. Quiz refresh/replay protection (2026-12-04)

- Audited all 16 published Begin to Scratch topics: 16/16 have 10–12 learning nodes and five valid formal Quiz questions with four options each.
- Found and addressed a weakness where refreshing the Quiz page could restart a stateless signed token at question 1. Added isolated progress migration `20261204230000_stage3_quiz_feedback_progress.sql`, persisted answers/question index/last explanation per attempt, and a server-only RPC that atomically accepts only the expected next question. Final scoring now rejects direct submission unless all five answers were recorded sequentially and match the submitted array.
- Quiz page restores progress and the last explanation after refresh. The second attempt is tracked separately; best-score and immutable snapshot behavior remain unchanged.
- Latest application commit `73559e2` passes typecheck, unit tests, production build, and CI migration-smoke (run #427). SQL syntax was checked transactionally, then the migration was applied to the existing Supabase project. The isolated progress table exists with 0 rows; no existing QA attempt, report, submission, primary lesson data, Auth, or MPIN records were changed.
- Migration is intentionally not yet applied to the live project until the corresponding Preview code can be deployed at the same time. Stage 3 remains 90% pending coordinated migration/deployment, live replay/reload QA, browser acceptance, and deferred Scratch Runtime QA.


## Login entry (2026-12-04)

- The public login page now exposes exactly two tabs: **Siswa** and **Tutor**.
- Siswa continues to use registered WhatsApp number + six-digit MPIN and is routed to `/student`.
- Tutor tab accepts both Tutor and Admin Supabase Auth accounts. Server-side role verification routes `teacher` to `/tutor` and `admin` to `/admin/students`; all other roles are rejected and signed out.
- Legacy `/student/login`, `/tutor/login`, and `/admin/login` paths redirect to the matching tab on `/`.
- Shared staff role verification is exposed through no-store `GET /api/staff/session`. Existing role-protected dashboards and their dedicated guards remain unchanged.
- CI run #449 passes TypeScript, unit tests, Next.js production build, and migration-smoke. No Supabase schema, MPIN, account, assignment, or Production changes were made for this UI request. Preview deployment is pending Vercel quota availability.


## 13. Preview Performance Instrumentation

- Preview-only source instrumentation measures staff login Auth, staff role/session verification, middleware session validation, Admin authorization, Admin student-list queries, and dashboard hydration.
- Measurements use durations and static route/role labels only. Never log passwords, MPINs, access/refresh tokens, phone numbers, names, student IDs, or query payloads.
- Browser console events use the `[b2b-perf]` prefix; server-side events are structured JSON in Vercel Runtime Logs. API/page timing is diagnostic and is not a substitute for a full real-user performance report.
- Instrumentation does not change authentication decisions, database data, caching policy, or Production settings.
- See `docs/AI_HANDOFF.md` for current rollout and verification status.


## Stage 3 checkpoint — 2026-12-04

- All 16 published Begin to Scratch topics have learning paths and five structurally valid formal Quiz questions with four options.
- Cek Pemahaman requires three open-ended responses and viewing each answer guide before completion. Responses are persisted in the isolated `stage3_test_student_topic_stage_progress.check_answers` field and restored when the student reopens the lesson.
- Server-side progress API validates all three responses; the schema change is limited to the isolated Stage 3 test table.
- CI run [#472](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47307357423) passed typecheck, unit tests, production build, and migration-smoke. The new check-answer migration was applied to the existing Supabase project and its column/constraint were verified read-only.
- Stage 3 remains at 90% until the current Preview is deployed and accepted in the browser, and the 106 Scratch runtime cases are executed against actual `.sb3` project artifacts. No Production deploy or main merge.


### Stage 3 follow-up — legacy Check progress

- Existing completed Check rows without saved answers can now be backfilled by reopening the step and submitting the three required responses; new completion still requires all three responses and all three answer guides.
- Current Preview validation after this compatibility fix is running. The earlier CI run #472 passed before this final backfill guard; do not treat that result as validation of the latest commit.


## Stage 3 — Admin topic editor and manual project brief (2026-12-04)

- Admin can edit the title and description of each Begin to Scratch topic at `/admin/lessons`.
- Admin can add, update, or remove a manual project brief per topic (title, description, instructions, optional reference URL). The brief is stored under `topics.lesson_content.project`; no new table or migration is needed.
- Students see the project brief in the final project-submission step. Existing challenge content remains separate.
- Existing student progress, submissions, tutor reports, and immutable quiz attempts are not rewritten by topic edits.
- Topic editing is restricted to verified Admin sessions and same-origin PATCH requests. Student content sanitizer strips answer-key fields recursively and exposes only the project brief as safe content.
- Topic release lookup now parallelizes independent curriculum, assignment, module, history, and meeting reads to reduce serial database round trips. Runtime measurements remain required after the latest Preview deployment.
- No Scratch `.sb3` generation, manual Vercel build, Production deploy, or primary-table migration is part of this change.


## Stage 4 — Project Review (code complete; Preview acceptance pending)

- The existing Student submission endpoint now calls a transactional database function. Initial submissions and resubmissions are stored as immutable version snapshots in isolated `stage4_test_project_submissions`.
- A resubmission is accepted only after the latest version receives `revision_requested`; the existing Stage 3 submission row remains a current-state projection for compatibility with the Lesson Engine.
- Added isolated `stage4_test_project_reviews` history and a Tutor review endpoint for `approved` / `revision_requested` decisions with required feedback.
- Review authorization is checked against the Tutor's own meeting, enrolled student, matching topic, and submitted Stage 3 session report. History rows are append-only and service-role-only.
- Student workspace displays Tutor feedback and immutable version history; students may resubmit only after `revision_requested`. Tutor queue shows review status and the Tutor report page provides approval/revision controls.
- Automated route tests, typecheck, and production build pass on commit `8794334e7f10caf349114b78b827317770d7b9b5` (CI run 494). Both Stage 4 migrations are applied to the existing Supabase project.
- Remaining exit gate: deploy the exact commit to Preview and complete owner browser acceptance of submit → request revision → resubmit → approve. Preview deployment creation is temporarily blocked by Vercel API limit (HTTP 402, retry after 24h); Production remains untouched.


### Stage 4 audit and hardening — 2026-12-04

- Scoped Student topic-release lookup to the student's own meeting_students rows first, then fetches only matching Begin to Scratch meetings. The lookup now has explicit 500-row bounds and emits counts/timing for attendee, meeting, and release work; verify this cap against real student histories before widening.
- Simplified the Tutor review write endpoint: it reads the Tutor-owned meeting topic, then delegates authoritative assignment, attendance, submitted-report, latest-version, and duplicate-review checks to the transactional RPC. This avoids loading the full Tutor report/history just to submit a review.
- Updated Tutor review route tests for the lean endpoint and RPC-enforced report requirement.
- Added disposable PostgreSQL Stage 4 fixture and smoke test. CI now applies both Stage 4 migrations and exercises Stage 3 submission backfill, RLS/grants, revision request, resubmission, final approval, duplicate-review rejection, and append-only history.
- Hardening commits include 3747359, a50f1f3, d22f7af, 5c31a30, 5b458f3, and 6166aa4.
- CI run #501 is pending at the time of this note. Do not consider the new SQL smoke test validated until both CI jobs complete successfully.
- No Production deployment, primary-table mutation, account/MPIN change, or new Supabase project.

## Stage 4 follow-up — submission-first Tutor queue and Student status refresh (2026-12-04)

- Tutor report queue now includes the latest Stage 4 project submission from every actively assigned student, even if no matching meeting exists yet. The orphan submission row is labeled **Menunggu sesi Tutor** and intentionally has no review/report action.
- Queue visibility is scoped to the Tutor's active `tutor_student_assignments`; existing meeting-attendee rows remain visible through their Tutor-owned meetings. Latest submission/review state is loaded in bounded batches (500 rows) and parallelized with student/topic/report reads.
- A submission-only row becomes actionable only after a matching Tutor-owned meeting and submitted session report exist. The existing detail route and transactional review RPC remain the authorization boundary; no direct review bypass was added.
- Student Lesson Workspace now refreshes server data every 20 seconds while open and on focus/visibility return. Updated server props synchronize the client-side project history and latest decision, so Tutor approval/revision feedback appears without requiring a manual page reload. Polling is limited to the active lesson workspace, not dashboard shells.
- No new migration or production/legacy table mutation. Existing Stage 4 isolated tables and current active Tutor assignments are reused. No account, MPIN, or auth changes.
- Validation and Preview deployment are still required before marking Stage 4 100%.


## Stage 5 — Student Dashboard (initial 50% slice)

- Owner confirmed all Stage 4 live Preview checks succeeded on 2026-12-04. Stage 4 is closed for its approved scope.
- Initial dashboard is server-rendered and data-backed: released-topic progress, next learning action, latest Tutor note, and completed-topic milestones.
- Reuses the existing Lesson Engine progress/report read path; the student's display name and learning summary are loaded in parallel.
- No dashboard-specific table, schema migration, external UI dependency, client polling, heavy media, or synthetic badge records.
- Adds `b2b_perf` timing for dashboard data loading and total server-page work. Numeric browser LCP/TTFB acceptance remains pending.
- Remaining Stage 5 work: refine upcoming-work details, accessibility/responsive review, browser performance measurement, and owner Preview acceptance.


### Stage 5 CI checkpoint — 2026-12-04

- Source commit: `354b000ba0fc40997d6fcabcab31408d8409f71b`.
- GitHub Actions run [47342986857](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47342986857) passed: 173 tests across 33 files, TypeScript typecheck, Next.js production build, and disposable PostgreSQL MPIN/Stage 4 migration smoke.
- Vercel did not create a deployment for this commit because the project hit the `build-rate-limit` deployment quota. Stage 5 is committed and CI-verified, but not yet available on Preview for browser acceptance.


### Stage 5 read-path optimization — 2026-12-04

- Scoped Student progress, submission, Tutor report, and Quiz attempt reads to the published Begin to Scratch topic IDs; empty curricula use a nonmatching sentinel so no unbounded student-history scan is issued.
- Replaced repeated per-topic scans of stage rows, submissions, reports, and attempts with one-pass Maps/Sets. Latest complete Tutor report is selected during the same pass; attempt ordering and visible output semantics remain unchanged.
- Topic-release history now selects meeting source references and skips already-recorded meeting release events before issuing the idempotent upsert. Valid historical releases are still returned, and missing meeting events are still persisted.
- Student Workspace coalesces focus/visibility/interval refresh triggers with a 15-second cooldown, preventing duplicate refresh requests when browser events fire together. The existing 20-second active-workspace refresh remains.
- No schema, migration, RLS, auth, account, MPIN, Production, or Vercel setting changes. No build or deployment was run. CI and runtime performance verification remain pending.

### Stage 5 follow-up — avoid duplicate curriculum reads (2026-12-04)

The Student Dashboard now reuses the published topic IDs and module-active flag it has already loaded when checking student release access. This avoids fetching the same curriculum rows twice in one dashboard request while retaining the student-specific enrollment and release checks. Other Lesson Engine callers keep the standalone access lookup. Runtime improvement is pending a fresh Preview measurement; no schema or production data changed.

### Stage 5 follow-up — parallelize student enrollment and release-history reads (2026-12-04)

- When the dashboard supplies curriculum context, the student-specific active enrollment check now runs concurrently with the student's release-history and meeting-attendee reads rather than blocking their start.
- The enrollment result is still required before meeting-attendee records can authorize meeting-based release; meeting lookup remains gated by active enrollment and module state.
- Standalone Lesson Engine callers retain the existing three-way curriculum lookup and the same access rules.
- CI and runtime comparison are pending for this incremental change; no schema, cache, RLS, auth, account, MPIN, or Production change.

### Stage 5 release-check sequencing clarification — 2026-12-04

- The dashboard's active enrollment check and release-history query now start concurrently. The meeting-attendee query remains conditional and runs only after active enrollment is confirmed; meeting-based release authorization is therefore preserved.
- This is a narrow latency optimization, not a measured performance result. Validate via CI and a fresh Preview runtime trace.


### Stage 5 UX correction — second Quiz attempt and progress wording (2026-12-04)

- Lesson Engine status now distinguishes `Quiz kesempatan kedua` after the first saved attempt from `Evaluasi selesai` after both allowed attempts are consumed.
- Student Dashboard keeps the second attempt as the next action and counts it as in progress; the lesson list exposes the same action. The best-score and two-attempt backend rules are unchanged.
- Dashboard copy now says topics are available/released, not that the student has opened them.
- Added a regression test for the second-attempt state. CI and Preview browser acceptance remain pending; no schema, database, auth, MPIN, or Production change.

### Stage 5 accessibility and empty-state refinement (2026-12-04)

- Dashboard primary action now says `Cek materi` when no topics are released and `Lihat semua materi` when all released topics are complete. The hero copy explains that completed material can be reopened.
- Added a visible keyboard-focus outline to Dashboard links. Existing empty states remain data-driven; no dark-mode system was introduced because the app-wide theme contract is not yet established.
- CI for the preceding Quiz-attempt fix passed (run `47363213008`). This follow-up still requires CI and Preview browser acceptance. No schema, database, auth, MPIN, or Production changes.

- Follow-up keyboard audit also covers the Student Dashboard logout button, not only links; the focus treatment applies to both anchors and buttons.

- CTA regression guard: when a next topic exists but has not been started, the primary action remains `Mulai belajar`; `Lihat semua materi` is reserved for the all-complete state.


## Stage 6 — Parent Hub enhancement (2026-12-04)

- Parent Hub remains inside the authenticated Student Workspace; it is not a separate Parent login or a new parent-child relationship system.
- The page continues to require `requireStudent()` and derives the student scope from the verified server session. It remains read-only.
- Added a bounded, parallel read of isolated `stage4_test_project_submissions` and `stage4_test_project_reviews`, scoped to the authenticated student and released topic IDs. No new table, migration, write path, or primary/legacy table access was introduced.
- Parent Hub now displays immutable project versions, safe HTTP(S) project links, Tutor review decision/feedback, and review/submission dates. It distinguishes missing evaluation scores from a real zero and shows written Tutor notes independently of rating completeness.
- Added pure mapping tests for review-to-version association, unreviewed submissions, unsupported decisions, and latest-review selection.
- Added duration/count-only `b2b_perf` instrumentation for Parent Hub project-history reads; the query is bounded to the latest 100 submissions and 100 reviews before in-memory topic/version ordering.
- Added a compact read-only summary for completed topics, submissions waiting for Tutor reports, approved project versions, and versions requiring revision. Clarified the no-report state and validated Tutor scores against the documented 1–5 scale.
 - Added server-page tests for 401/403 rejection, session-derived student scoping, released-topic filtering, empty-topic query avoidance, and fail-closed behavior on project-history read errors.
 - Read-only privilege check confirmed both Stage 4 project tables have RLS enabled, no policies, no SELECT for `anon`/`authenticated`, and SELECT for `service_role`; Parent Hub uses the server-only admin client only after the Student role guard.
- A read-only Supabase schema inspection confirmed the selected Stage 4 columns and constraints, including one review per submission version. No row data was changed.
- **Validation state:** source and tests committed to `preview`; no build, CI, deployment, or browser acceptance has been run for this change. Stage 6 is not marked complete until checks and owner Preview review are done.


## 18. Audit lintas Stage 5–7 — 2026-12-04 (status otoritatif terbaru)

### Status delivery
- Branch kerja tetap `preview`; source checkpoint yang diaudit: `a4084c84b83f1803614995eadc3832bc6e7294a9`.
- Stage 4: 100% untuk scope Preview yang disetujui dan telah diterima pemilik.
- Stage 5 Student Dashboard: implementasi awal dan optimasi read-path sudah ada; **penerimaan belum selesai** karena perlu deployment Preview terbaru, uji browser/responsif/keyboard, dan pengukuran LCP/TTFB.
- Stage 6 Parent Hub: implementasi read-only yang disepakati selesai; **gerbang penerimaan masih terbuka** untuk Preview/browser, aksesibilitas/responsif, dan pengukuran runtime.
- GitHub Actions run [47372867952](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47372867952) pada commit Stage 6 `a4084c84b83f1803614995eadc3832bc6e7294a9` berstatus sukses. Workflow mencakup typecheck, unit tests, migration smoke pada PostgreSQL disposable, dan production build.
- Vercel menolak permintaan deployment Preview karena kuota API deployment harian (HTTP 402, `api-deployments-free-per-day`, retry sekitar 24 jam saat penolakan). Tidak ada deployment baru yang dimulai. Status CI sukses **bukan** bukti Preview terbaru sudah terpasang atau browser acceptance sudah dilakukan.
- Production, `main`, domain, konfigurasi Vercel, akun, MPIN, serta data/schema Supabase tidak diubah dalam audit ini.

### Hasil audit keamanan
- Parent Hub memanggil `requireStudent()` sebelum membuat admin client. Identitas pembatas data berasal dari `user.id` sesi server terverifikasi, bukan parameter client.
- Query riwayat Stage 4 hanya memilih kolom yang ditampilkan, dibatasi oleh `student_id`, topik yang sudah dirilis, dan 100 baris terbaru per query. Kedua query berjalan paralel dan kegagalan query ditangani fail-closed.
- Pemeriksaan privilege yang tercatat: tabel Stage 4 project submissions/reviews memiliki RLS aktif, tidak memberi SELECT langsung ke `anon`/`authenticated`, dan hanya dibaca melalui service-role server path. Tidak ada policy atau schema yang diubah.
- Link proyek hanya menerima protokol HTTP(S). MPIN, token, identitas siswa, dan isi feedback tidak dimasukkan ke event performa.
- Admin student list dan Tutor report queue juga berada di belakang role guard server. Query Tutor menggunakan ID Tutor terverifikasi untuk penugasan/pertemuan; review aktual tetap melewati detail route dan transactional RPC.
- Batas audit: ini adalah review source + hasil privilege/schema inspection yang telah tercatat, bukan penetration test atau verifikasi browser live. Service-role tetap melewati RLS; karena itu setiap query harus terus mempertahankan filter ownership eksplisit.

### Hasil audit performa
- Student Dashboard mengambil data Lesson Engine dan nama siswa secara paralel setelah role guard.
- Lesson Engine membatasi riwayat pada topik yang dipublikasikan, mengagregasi row dengan Map/Set, menghindari pembacaan kurikulum berulang pada dashboard, dan menggabungkan pemicu refresh agar tidak memicu request ganda.
- Parent Hub membatasi riwayat proyek ke 100 submission dan 100 review terbaru serta mengeluarkan metrik durasi dan jumlah row agregat saja.
- Tutor queue memakai batch terbatas untuk meeting/submission/review; beberapa hasil dibatasi 50/500 row. Batas ini perlu dipantau terhadap volume nyata dan diberi strategi pagination bila mendekati batas.
- Admin student list masih melakukan dua query berurutan (profiles lalu students berdasarkan ID hasil query pertama). Jangan mengubah menjadi join sebelum foreign-key/relationship dan dampaknya diverifikasi.
- Angka server duration bukan LCP/TTFB browser. Pengukuran baru harus menunggu deployment Preview terbaru dan dibandingkan pada perangkat/kondisi yang sama.

### Hasil audit UI dan aksesibilitas
- Login mengikuti keputusan pemilik: dua tab saja, **Siswa** dan **Tutor**; tab Tutor menerima Tutor/Admin dan server menentukan workspace berdasarkan role terverifikasi.
- Student Dashboard memiliki breakpoint responsif dan focus-visible untuk tautan serta tombol logout.
- Parent Hub dan Tutor Reports masih menggunakan banyak inline styles. Ini bukan bukti kerusakan, tetapi membuat konsistensi spacing, warna, dark mode, dan responsivitas lebih sulit dijaga. Refactor hanya setelah kontrak design token/layout bersama disepakati; jangan memperkenalkan dark mode parsial.
- Belum ada klaim lulus audit visual lintas perangkat atau keyboard menyeluruh sebelum browser Preview terbaru tersedia.

### Persiapan Stage 7 — LMS Operations
Inventaris historis database mencatat objek seperti `meetings`, `meeting_students`, `tutor_student_assignments`, `invoices`, `invoice_items`, `invoice_payments`, dan `certificates`. Daftar tersebut adalah petunjuk untuk audit, bukan izin atau bukti bahwa seluruh skema masih sama.

Urutan persiapan yang diwajibkan:
1. Baca ulang definisi tabel, foreign key, status, indeks, RLS/policy, trigger, function/RPC, dan grants secara read-only.
2. Petakan aktor dan ownership untuk Admin, Tutor, siswa, serta wali; verifikasi assignment dan attendance tidak dapat dipalsukan oleh client.
3. Tentukan apakah jadwal/attendance dapat memakai tabel yang sudah ada atau memerlukan tabel test terisolasi. Jangan menulis ke tabel utama/legacy tanpa persetujuan operasi spesifik.
4. Audit invoice/payment sebagai data finansial: status, nominal, mata uang, relasi item/pembayaran, idempotensi, dan jejak perubahan. Tidak ada pembayaran gateway yang diasumsikan tersedia.
5. Audit sertifikat: prasyarat kelulusan, identitas penerima, nomor unik, penerbit, tanggal, dan pencegahan penerbitan ganda.
6. Susun acceptance criteria dan test disposable sebelum implementasi. Implementasi Stage 7 belum dimulai dan tidak boleh dinyatakan selesai.

### Next gate
Prioritas berikutnya adalah menunggu kuota Vercel, menguji Stage 5/6 pada Preview terbaru, mengambil metrik browser, dan menyelesaikan UI review. Persiapan Stage 7 boleh berupa audit read-only, spesifikasi, dan test disposable; jangan melompati gerbang penerimaan.


## Stage 7 — Operations implementation (2026-12-04)

- Admin Operations entry point: `/admin/operations`, linked from the Admin student workspace.
- The overview is Admin-guarded and read-only. It displays exact aggregate counts for meetings, attendance rows, Tutor assignments, invoices, invoice items, payments, and certificates. It does not fetch student details or mutate historical records.
- Existing operational tables are approved for future Stage 7 writes, subject to the existing RLS/constraints and server-side validation. Do not automatically repair legacy anomalies.
- Implementation order: Meeting & Attendance → Tutor Assignment → Invoice & Payment → Certificates → Audit/Security and regression.
- Stage 7 is in progress. Build/CI and Preview verification are required before accepting this checkpoint.


### Stage 7 — Meeting & Attendance read-only milestone
- Admin can inspect the 50 latest non-deleted meetings and linked student attendance in `/admin/operations/meetings`.
- A status is shown as **Belum dicatat** when `attendance_recorded_at` is NULL, regardless of the default `attendance_status` value. This avoids treating legacy defaults as actual attendance records.
- Attendance editing is intentionally not enabled until the operation can atomically lock the parent meeting and record the trusted Admin actor.


### Stage 7 — Tutor Assignment
- Admin can create active Tutor/student assignments and end active assignments while preserving historical rows at `/admin/operations/assignments`.
- Writes go through the authenticated SSR client so the existing RLS policies and assignment-validation trigger remain active. The UI does not delete assignment history.



### Stage 7 — Admin attendance recording
- Admin can record or update a student's attendance from `/admin/operations/meetings` while the meeting is still `scheduled`.
- The API calls the atomic Supabase RPC through the authenticated SSR session. The database verifies Admin role, serializes against meeting completion, and stamps actor/time itself.
- Unrecorded legacy defaults remain untouched until an Admin explicitly chooses a status. Finalized or unknown-status meetings remain locked.



### Stage 7 Operations — Billing read-only workspace (2026-12-05)
- Added Admin-only `/admin/operations/billing` to review invoice totals, session line items, and recorded payment totals without writing to operational tables.
- Historical `paid` invoices with no payment rows are explicitly marked for manual reconciliation; the UI does not fabricate payment evidence or alter invoice status.
- Billing write actions (draft generation, issue, and manual payment recording) remain gated until their transactional rules and audit trail are implemented and verified.



### Stage 7 verification — 2026-12-05
- Latest Preview commit `68afe1b` passed TypeScript typecheck, all 212 tests across 42 test files, and the Next.js production build.
- Disposable PostgreSQL migration smoke checks passed. Vercel Preview deployment is READY; Production and `main` remain untouched.
- Manual browser acceptance is still required for Admin attendance recording and the new Billing read-only page.


### Stage 7 — Admin student tariffs (2026-12-05)
- Added `/admin/operations/billing/tariffs` so Admin can set each student's positive per-session IDR tariff using the existing `student_tariffs` table.
- The API requires a verified Admin session and same-origin request; the actor is derived from the authenticated session and persisted in `updated_by`. Existing RLS policies remain in force.
- Tariff changes apply only to future invoice generation; existing invoices and payments are not recalculated or rewritten.
- The live tariff table had zero rows at implementation time. No tariff values or operational records were inserted by this change.
- Owner billing rule: attendance `hadir` and `telat` are billable; `absen` is not. A completed meeting must also be required before invoice generation to avoid billing scheduled sessions.
- Invoice generation/payment recording are not yet enabled; final lifecycle still requires atomicity, duplicate prevention, immutable issued invoices, and payment reconciliation.

### Stage 7 — Monthly draft invoice generation
- Admin can generate draft invoices by month after setting each student's tariff.
- Invoice period follows Asia/Jakarta. Only finalized, non-deleted meetings are included; `hadir` and `telat` are billable, while `absen` is excluded from chargeable items.
- Each student can have only one invoice per period. The database's existing unique partial index enforces this even under concurrent/repeated requests. Header and items are transactional; existing invoices are never overwritten.
- Missing tariffs are skipped; no default amount is assumed. Drafts remain drafts until Admin explicitly issues/shares them. Historical invoice/payment data is preserved.

### Stage 7 — WhatsApp share link and manual invoice settlement
- Admin copies a signed monthly link for WhatsApp. Parents see the published Progress Report first, then invoice details.
- A draft invoice changes to Terkirim only when the matching student's monthly Progress Report is published and Admin creates the share link.
- Admin marks an invoice Lunas only after confirming payment through WhatsApp. There is no partial-payment workflow and no payment evidence/payment row is fabricated.
- Signed links expire after 30 days. `INVOICE_SHARE_SECRET` is server-only and configured for Preview only; Production remains untouched.

### Stage 7 — Billing implementation checkpoint (2026-12-05)
- Added monthly draft generation, signed Progress Report + invoice share link, and Admin manual Lunas confirmation on `preview`.
- Preview deployment: https://bits2bytes-roihjeufy-sokrizpys-projects.vercel.app (READY). Commit: `b839273d25fe1ff0bec5b2d1f47bb5ba932fc98b`.
- Additive billing RPC migration applied to existing Supabase project `enfqoofluceqrlcjemfu`; no new tables and no invoice/payment rows were changed. CI typecheck, unit tests, and migration smoke passed; CI production-build step was still running at this checkpoint.
- Live data audit after migration remains: 27 invoices, 43 invoice items, 0 invoice payments, 0 student tariffs, 0 published monthly evaluations, and 0 duplicate student-period invoices. Configure student tariffs and publish monthly evaluations before generating/sharing.


### Stage 7 — Certificates and audit checkpoint (2026-12-05)
- Added Admin certificate registry at `/admin/operations/certificates` and public token-based verification at `/verify/certificate/[token]`. Both are read-only; no certificate rows were created or changed.
- Existing database issuance path remains authoritative: Final Boss attempt and certificate are inserted in one transaction; one certificate per student/module; unique certificate number and verification token. Server assigns tiers: Excellent (80+), Achievement (65–79), Participant (below 65).
- Read-only live inspection: 2 historical certificates (both `manual`), 0 module assessment attempts. Begin to Scratch (module 11) currently has 0 Final Boss questions; module 10 has 15, while the issuance function requires exactly 20. Do not claim assessment-based certificate issuance is operational for Begin to Scratch until its approved 20-question assessment is configured.
- Meeting lifecycle controls and the requested invoice Edit action remain outstanding. Do not edit issued/paid invoices; exact draft-editable fields need owner confirmation.
- Source commits: `5cfb28ab126039596f132eef0723a7cc262a132e` (registry + verification), `28fd9c96ef77591de9a23a274c8d8783b53c8999` (Operations link).
- No schema/data/MPIN/account/Production changes. No manual build was run. GitHub Actions run `47461231923` was pending and includes a build step; queued Vercel Preview deployment `dpl_87Ebq3ofBaRCC6BUK2PcpUykbspX` was canceled before build.
- Stage 7 remains in progress; implementation estimate 80%, not accepted/100%. Full source/security audit and owner browser acceptance are still required.


### Stage 7 — Draft invoice editing (2026-12-05)
- Admin can edit only invoices still in `draft`: select eligible finalized Hadir/Terlambat sessions, adjust the discount and additional charge in whole IDR, add a correction note, and optionally override the calculated total.
- Session line amounts keep the invoice's existing per-session tariff snapshot. Selecting sessions recalculates the billable session count and line items from operational records; changing the current student tariff does not rewrite an existing draft snapshot.
- A manual total that differs from the calculated subtotal requires a non-empty explanation. Amounts are non-negative bounded integers; the server validates the request and calls the existing Admin-only `update_draft_invoice` RPC.
- The RPC locks the invoice row and rejects any status other than `draft`; sent and paid invoices remain immutable. Actor/time are recorded using the authenticated Admin identity. No new migration, table, or invoice/payment row mutation was made during implementation.
- Live read-only audit found no invoice items with a NULL `meeting_id`; the existing edit RPC rebuilds line items only from selected eligible meeting IDs. Historical rows were not changed.
- Manual tests/build/deploy remain intentionally unrun at this checkpoint.


**Stage 7 status after Draft Edit implementation:** estimated 85% implementation complete; not accepted/100%. Source tests, build, deployment, and manual Preview acceptance remain pending by owner instruction. Remaining work includes safe Admin meeting lifecycle controls/actor audit, Begin to Scratch Final Boss configuration, and final security/performance review.


### Stage 7 — Admin meeting lifecycle & Final Boss readiness (2026-12-05)
- Admin meeting workspace now includes terminal actions for Selesai, Terlewat, and Dibatalkan. Completion relies on the existing database attendance gate; missed/cancelled actions require a reason. Every action confirms with the Admin and terminal states remain immutable.
- Added source migration for finalized_at, finalized_by, finalization_note, Admin-only atomic lifecycle RPC, and explicit actor/time stamping. Cancellation continues using the existing cancellation fields; soft-delete actor fields remain untouched.
- Added a separate idempotent seed migration for exactly 20 Begin to Scratch Final Boss questions (assessment 2/module 11). It refuses to overwrite partial content and verifies the final count. Existing assessment attempts and certificates are untouched.
- Read-only live audit found Begin to Scratch module 11 has 16 published topics, assessment 2, zero Final Boss questions, and zero assessment attempts. The migration is committed to source only; it has NOT been applied to the existing Supabase project. Remote schema/content mutation and live acceptance remain pending explicit operation approval.
- Manual tests/build/deploy remain intentionally unrun; Vercel Preview deployment is not started by this source checkpoint.

- Security hardening: the lifecycle trigger also blocks direct terminal-status updates by owner Tutors through existing meeting RLS policies; only a verified Admin actor may complete, mark missed, or cancel. Added an index for the new finalized_by foreign key.

- Audit attribution is now surfaced in the Admin workspace: invoice creator, issuer, and latest updater; certificate issuer; meeting finalizer/canceller; and the existing attendance recorder/time. Historical rows with null actors remain visibly un-attributed and are not backfilled.


### Stage 7 — audit checkpoint (2026-12-05)
- Source implementation now includes invoice Draft editing, Admin meeting lifecycle controls with actor/time attribution, certificate issuer attribution, invoice creator/issuer/updater attribution, and an idempotent 20-question Begin to Scratch Final Boss seed.
- Live Supabase remains unchanged by this checkpoint. Both new migrations are source-only; the remote migration ledger confirms neither migration has been applied. Current live assessment 2 still has zero questions and zero attempts.
- Supabase Advisor review: one existing SECURITY DEFINER warning on get_my_parent_hub_module was inspected; its body checks auth.uid as a student and active enrollment before returning that student's own progress, so it is retained intentionally. Leaked-password protection is disabled in Auth settings (not changed here). RLS-enabled/no-policy findings are private or Stage 3/4 test tables and remain deny-by-default. Existing unindexed-FK and unused-index findings are not broadly changed without workload evidence.
- Current Stage 7 source work is not declared operationally complete: apply/verify the two migrations, run the test suite/typecheck/build, deploy Preview when authorized, and perform Admin browser acceptance. All builds/deployments remain canceled per the no-build checkpoint.


## 2026-12-05 — Stage 7 authoritative checkpoint (Supabase migrations applied)

- Owner explicitly approved applying migrations to the existing Supabase project `enfqoofluceqrlcjemfu`; both migrations were applied successfully and recorded in migration history: `20261205100000_admin_meeting_lifecycle_controls.sql` and `20261205100100_seed_begin_to_scratch_final_boss.sql`.
- Read-only post-apply verification: all 3 meeting audit columns exist; `meetings_finalized_by_idx` and public `admin_transition_meeting` exist; authenticated EXECUTE is granted while anon/PUBLIC EXECUTE is denied; one lifecycle trigger is present. Final Boss assessment 2 contains exactly 20 questions with order indexes 1–20, valid A–D answer keys, and no incomplete rows.
- Historical safety checks: assessment attempts remain 0; certificate count remains 2; no meeting, invoice, MPIN, account, or historical certificate rows were changed by these migrations. No live meeting transition was executed as part of migration verification.
- Existing Supabase Advisor findings were reviewed and intentionally left unchanged outside scope: Parent Hub SECURITY DEFINER guard retained; Auth leaked-password protection remains an owner setting; deny-by-default no-policy tables and workload-dependent index findings were not altered.
- Latest source commit at checkpoint: `40257b523c4d7b351593675394ca20dd7f810fc5` on `preview`. The matching Vercel Preview deployment was canceled before build (deployment ID `dpl_49Z5Xs2AGXCdSLhhav57pUXtVQ3w`); GitHub Vercel status reflects that cancellation, not a completed build failure. Production was not touched.
- **Not 100% yet.** Source implementation and approved remote migrations are complete; automated tests/typecheck/build, a READY Preview deployment, and Admin browser acceptance remain unverified. No build or deploy was run in this checkpoint. Do not claim operational acceptance until those gates pass.


### Stage 7 remaining acceptance gates
- Run the approved source test/typecheck/build checks when the owner authorizes build/CI.
- Obtain a successful Preview deployment and complete the Admin browser regression checklist; Production remains out of scope.


## 18. Stage 7 CI validation checkpoint — 2026-12-05

- Latest source commit: `6457e514d97cde79ac5a20993c90f0ea577414b9` on `preview`.
- GitHub Actions run [#607](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47470991485) completed successfully: TypeScript typecheck, unit tests, production build, and PostgreSQL 17 disposable migration smoke all passed.
- The disposable migration job applied both approved Stage 7 migrations, ran the Final Boss seed twice, and passed lifecycle, audit attribution, terminal-state, Admin authorization, reason validation, and 20-question seed assertions. The database was an isolated CI PostgreSQL service, not the live Supabase project.
- Vercel's automatic Preview deployment for this source push was canceled before publication to preserve the no-auto-deploy boundary. No Production deployment, merge to `main`, or additional Supabase mutation occurred.
- **Stage 7 remains pending Preview READY + Admin browser acceptance.** CI success alone is not operational acceptance. Stage 8 Cyber Pet/avatar remains deferred.


## 19. Stage 7 Preview deployment verification — 2026-12-05

- Owner explicitly authorized a Preview-only deployment. Vercel deployment `dpl_6AmYJ1Bn4hSAn1DSHixL6BefAokC` reached **READY** for branch `preview`, commit `8d0db9dae01c122b2e87ed6e1a23b44c753131f7`.
- Preview URL: https://bits2bytes-fzwl06eeg-sokrizpys-projects.vercel.app (branch alias: https://bits2bytes-git-preview-sokrizpys-projects.vercel.app).
- Deployment build log confirms Next.js compilation, lint/type validation, and static page generation completed. The code CI result remains GitHub Actions run [#607](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47470991485) on source commit `6457e514d97cde79ac5a20993c90f0ea577414b9`; do not conflate that CI SHA with the later docs-only deployment SHA.
- Read-only authenticated browser inspection confirmed `/admin/students` rendered the Admin student list with 12 records. This is a page smoke check only, not full Stage 7 acceptance.
- **Still pending:** browser regression of Admin Operations (meetings, attendance, Tutor assignments, billing/share/mark-paid, monthly report, certificates), including confirmation of critical actions without mutating live records. Stage 7 remains below 100% until that acceptance is recorded.
- Production domain, Production deployment, `main`, and Vercel project/domain configuration were not changed. Stage 8 Cyber Pet/avatar remains deferred.


## 20. Monthly Progress Report — Gemini API Free Tier (2026-12-05)

- Admin workspace: `/admin/operations/reports`. Laporan bulanan merangkum laporan sesi Tutor berstatus submitted dari sesi selesai pada periode Asia/Jakarta.
- Admin dapat menyimpan draft atau memublikasikan monthly evaluation. Halaman share menampilkan report terlebih dahulu, catatan per sesi, lalu invoice. Token share berlaku 30 hari.
- AI draft memakai Gemini API Free Tier melalui server-side Interactions API; default model `gemini-3.8-flash`. Tidak perlu Paid Tier atau billing selama kuota/model Free Tier tersedia.
- API key `GEMINI_API_KEY` hanya di Vercel Preview environment, server-side. Jangan pernah menambahkan key ke GitHub, browser, atau Production.
- Prompt tidak menyertakan nama siswa/Tutor dan ID akun; nama yang cocok di catatan bebas disamarkan. Anonimisasi tidak sempurna dan detail naratif masih mungkin mengidentifikasi anak.
- Google menyatakan konten Free Tier dapat digunakan untuk meningkatkan produk. `store:false` mengontrol state interaksi, bukan opt-out dari penggunaan data untuk peningkatan produk. Admin wajib memahami konsekuensi privasi sebelum menggunakan AI.
- AI hanya membuat draft. Admin wajib meninjau, mengedit bila perlu, lalu secara eksplisit menyimpan/mempublikasikan. Manual authoring tetap tersedia jika key belum dipasang atau kuota habis.
- Runbook setup: `docs/GEMINI_FREE_TIER.md`. Tidak ada migration/database change untuk integrasi AI.
- GitHub Actions [#625](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47493203127) passed: TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- Preview redeployment was attempted for this change but Vercel returned HTTP 402 (`api-deployments-free-per-day`, retry after 24 hours). Previous Preview READY deployment is still the older Ollama build; do not treat it as hosting the Gemini implementation.


## 21. Stage 7 — Draft invoice integrity hardening (source prepared)

- Draft editing is restricted to the agreed Admin fields: discount, additional charges, and correction note.
- The browser/API no longer accepts manual session selection or manual total overrides. The database RPC rejects legacy non-NULL override parameters.
- On save, the database rebuilds line items from all non-deleted meetings marked `selesai` in the invoice's Asia/Jakarta month where the student's attendance is `hadir` or `telat`. `absen` is not billed.
- The existing invoice tariff snapshot is retained. The server recalculates session counts, line-item subtotal, and final total atomically; sent/paid invoices remain immutable.
- Source migration: `supabase/migrations/20261205120000_harden_draft_invoice_edit_rules.sql`. Prepared in GitHub only; **not applied** to the existing Supabase project.
- This change has not been built, tested, deployed, or browser-accepted. Do not mark Stage 7 complete until those gates pass.


## Monthly Progress Report versioning

Admin working drafts are stored in `monthly_evaluation_drafts`, separately from the published snapshot in `monthly_evaluations`. Saving a Draft does not change the Parent Hub report. Publishing replaces the official snapshot and advances its version; the share page continues to read only rows with `status = 'published'`. The migration `20261205140000_separate_monthly_report_drafts.sql` preserves existing Draft rows in the new table before removing them from the published table. This migration is prepared only and has not been applied to Supabase. CI may run after the GitHub push; no manual build, production deploy, or merge is authorized.


## 2026-12-05 — Stage 7 operations hardening (source checkpoint)

- Owner approved one combined push to `preview`, one CI run, and cancellation of the automatic Vercel deployment. No Production/main change is authorized.
- Invoice share links use a DB-backed active-token registry. Reissuing replaces the previous hash; Admin can explicitly revoke the current link. Public pages require a valid HMAC token and a matching unexpired registry row. Only token hashes are stored.
- Monthly report Draft save and Publish use one database transaction through a service-role-only RPC after the API verifies the Admin session. Draft writes stay separate; Publish atomically replaces the published snapshot and removes the Draft.
- Meeting operations now provide 20-row pagination, status/date filters, and title/ID search with exact result counts. Historical meeting records/dates are not changed.
- Migration `20261205160000_stage7_operations_hardening.sql` is source-only; do not apply until separately approved. It creates the active share-token registry and atomic report RPC.
- Read-only Supabase snapshot before this commit: 530 non-deleted meetings (415 scheduled future); `monthly_evaluations` had 0 rows. No live data was changed.
- Vercel Preview audit: `INVOICE_SHARE_SECRET` exists but is empty; `GEMINI_API_KEY` was absent. Do not claim sharing or Gemini generation operational until secrets are configured in Preview only. Never request secrets in chat. Production untouched.
- Previous CI #630 passed before these source changes. Fresh CI and disposable migration smoke are required. The new migration has not been applied or live-tested.
- Stage 7 remains in progress pending fresh CI, approved application of both pending migrations in order, Preview secret setup, a READY Preview when quota permits, and Admin browser acceptance. Stage 8 Cyber Pet/avatar remains deferred.

## Lesson Engine operational schema migration

The operational Lesson Engine schema is being introduced additively before application traffic is switched:

- Extends `session_reports` with topic-specific Lesson Engine fields while leaving existing rows untouched.
- Adds dedicated `lesson_engine_*` tables for release events, stage progress, current submissions, quiz attempts/snapshots, and append-only project submission/review history.
- Adds persistent per-question Quiz feedback progress for both allowed attempts; client roles have no direct table access.
- Keeps the existing `stage3_test_*` and `stage4_test_*` tables intact as test archives.
- Keeps the legacy `topic_quiz_attempts` table and its existing records untouched; the operational Lesson Engine quiz history uses UUID-backed dedicated tables.
- All new tables have RLS enabled, with access restricted to the server-side `service_role`.

**Current rollout status:** schema migration and disposable PostgreSQL smoke checks are prepared on `preview`. The application read/write paths have not yet been switched, and this migration has not been applied to the live Supabase project. Do not apply it to Production until CI passes and the application cutover is complete.

### Operational Quiz RPC foundation — 2026-12-06

- Operational Quiz RPC migration adds sequential per-question feedback and two-attempt scoring against the new `lesson_engine_*` tables and `session_reports`. RPC execution is service-role only.
- Disposable smoke test covers both attempts, snapshots, best-score selection, Tutor report gate, and preservation of the test archive. Application paths are not yet switched; do not treat Quiz cutover as complete.
- Migration remains source-only until separately approved for the existing Supabase project.

### Operational Lesson Engine schema + Quiz RPC — 2026-12-06

- Additive operational schema and Quiz RPC migrations are on `preview`; Stage 3/4 test tables remain untouched.
- GitHub Actions [#666](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47524493275) passed typecheck, unit tests, production build, and disposable PostgreSQL smoke for two Quiz attempts, sequential feedback, Tutor/project gates, snapshots, best score, RLS/grants, and archive preservation.
- Application routes are intentionally not switched yet. Preview uses the existing Supabase project, so the migrations require explicit owner approval before live application and application cutover.
- No historical backfill, MPIN mutation, `main` change, or Production deployment is part of this checkpoint.

### Quiz sequential-progress guard — 2026-12-06

- Operational Quiz scoring now rejects submission unless the current attempt has a complete five-answer sequential progress record; direct scoring bypass is covered by the disposable PostgreSQL smoke test.
- This is still an additive migration prepared on `preview`; it has not yet been applied to live Supabase.

### Operational Lesson Engine migrations applied — 2026-12-05

- The three additive migrations have been applied to the existing Supabase project `enfqoofluceqrlcjemfu`: `20261205132755_lesson_engine_operational_schema.sql`, `20261205132814_lesson_engine_quiz_feedback_progress.sql`, and `20261205132837_lesson_engine_operational_quiz_rpcs.sql`.
- Live verification confirms all eight operational `lesson_engine_*` tables and both Quiz RPCs exist. RLS is enabled; `anon` and `authenticated` have no table read grants or RPC execute grants; `service_role` has the required access.
- Quiz scoring now requires all five sequential feedback steps. The test-only Stage 3/4 tables remain intact. No historical data backfill or app cutover has happened yet.
- These are server-only tables with no client policies by design. The Supabase advisor's RLS-without-policy INFO findings for these new tables are expected under the service-role-only access model.

### Operational project submission/review RPCs — 2026-12-05

- Added `lesson_engine_submit_project` and `lesson_engine_review_project` in `20261205155308_lesson_engine_operational_project_rpcs.sql`. They write only operational projection/history tables, enforce released/published topic and completed lesson-stage gates, serialize concurrent writes, allow resubmission only after `revision_requested`, and require a complete submitted Tutor report before review.
- Disposable PostgreSQL CI #694 passed the migration and integration smoke for first submission, revision request, resubmission, final approval, append-only history, RLS, and service-role-only RPC grants.
- This fourth migration is prepared on `preview` but is NOT applied to live Supabase yet. Existing app routes still use Stage 3/4 test paths until this migration is approved/applied and the coordinated application cutover is ready.

### Operational Lesson Engine application cutover — 2026-12-05

- Added `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED` as a server-only rollout gate, default `false` in `.env.example`. Existing Preview/Production behavior remains on the test-table paths until the operational migrations are applied and verified on the existing Supabase project.
- Tutor report draft/save/submit, Tutor report target/detail reads, Tutor project review, Student topic release/progress/workspace, project submission, Quiz progress/feedback/attempt scoring/snapshots, and Admin monthly-report source now have guarded operational table/RPC paths.
- Operational paths use `session_reports` plus `lesson_engine_*` tables and RPCs. Test tables remain unchanged as archives.

- Parent Hub project history, shared monthly Progress Report, and Admin monthly-report source validation are also routed through the guarded operational path. Added `20261205155338_lesson_engine_monthly_report_source_cutover.sql` so the Admin save RPC validates submitted reports from `session_reports`, not the test archive; CI includes a dedicated smoke assertion.
- CI #723 passed typecheck, unit tests, production build, and disposable PostgreSQL migration smoke, including the operational schema, Quiz/project RPCs, and monthly-report source cutover. The application cutover remains gated and has not been enabled in live Preview/Production.
- Remaining before enablement: complete review of Remaining before enablement: complete the final audit of remaining test-table references and database migration history; apply all five required operational migrations to the existing Supabase only after explicit approval; then enable the flag in Preview, verify the full Tutor → Student → Quiz → Project → Parent Report loop, and obtain approval before Production rollout.

### Final pre-activation audit — 2026-12-05

- A deeper source audit found and fixed three remaining unguarded test-table writes/reads: Student stage progress, historical topic release events, and Tutor report target reads. These paths now select operational storage when the server-only rollout flag is enabled.
- Added a route test proving Student progress writes to `lesson_engine_student_topic_stage_progress` when `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED=true`.
- Supabase advisors identified missing FK-covering indexes on the new operational tables. Added the additive migration `20261205155347_lesson_engine_operational_fk_indexes.sql` and a PostgreSQL smoke assertion for all ten indexes. CI applies this migration in the disposable operational Lesson Engine fixture, not the unrelated Stage 7 fixture.
- All six operational Lesson Engine migrations are now present in the existing Supabase migration history, including project RPCs, monthly-report source cutover, and ten FK indexes. Their repository filenames now match the exact versions recorded by Supabase. Live schema, function privileges, monthly-report source, and index presence were verified read-only after application.
- `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED=true` is configured only for Vercel Preview branch `preview`; Production has not been changed. No historical test records were copied into operational tables. New operational session reports, releases, and progress begin empty by design.
- Vercel's first build with the Preview flag exposed unit tests inheriting deployment environment variables. Added `src/test/vitest.setup.ts` to force the operational rollout flag off during unit tests; dedicated tests may opt in explicitly. CI #758 passed after the final documentation and migration-history alignment changes. The flagged Preview deployment is READY at `https://bits2bytes-j0shn3kxq-sokrizpys-projects.vercel.app` (deployment commit `7adeff5`, application code includes the operational cutover and Vitest isolation); its Vercel build log shows the Tutor review, Parent Hub, and Student progress tests passing and Next.js build completed.
- Live content audit: all 16 published Begin to Scratch topics have non-empty `learningPath` arrays (10–12 nodes each) and quiz arrays. Operational `session_reports`, release events, and student stage progress currently have 0 rows; no test/archive records were backfilled. Tutor must release topics and submit new session reports to begin populating operational progress and monthly reports.
- Authenticated browser E2E remains the final acceptance gate. The connected browser context was unavailable to this session, so do not mark the full cutover 100% or publish Production until Tutor → Student → Quiz → Project → Parent Hub/Monthly Report is manually verified in Preview.
- CI #738 passed typecheck, unit tests, production build, and all disposable PostgreSQL migration smoke checks. Preview deployment for the code revision is READY at https://bits2bytes-jplq7r8pa-sokrizpys-projects.vercel.app (commit 9a09fab6). The full operational flow still requires explicit live-migration approval and browser E2E on Preview before this work can be marked 100%.

## UI/UX direction — Gemstone Design System (proposal, 2026-12-06)

This section records the owner's current design direction for the future Bits2Bytes v5 UI/UX standardization. It is a **design proposal**, not a claim that the redesign has been implemented or accepted in production.

### Visual identity

The proposed visual concept is **Colorful & Playful**, while retaining a clean, professional EdTech foundation:

- **Ruby** — energetic red / burgundy family.
- **Sapphire** — intelligent, trustworthy blue family.
- **Amethyst** — creative violet / purple family.
- **Emerald** — fresh, growth-oriented green family.

Sapphire Light is the proposed initial default, subject to visual audit and final owner approval. The four gemstone identities are available as theme families; they must not imply four separate application layouts or four duplicated component sets.

### Lighting modes

Each gemstone family should support:

- **Light**
- **Dark**
- **System** (follow the device preference)

This yields twelve possible gemstone/lighting combinations while retaining one shared Design System and one component implementation.

### UX scope

The eventual theme selector should be available consistently to all four roles:

- Admin
- Tutor / Teacher
- Student
- Parent

Role-specific information architecture and interaction patterns may differ, but shared foundations (typography, spacing, radii, elevation, controls, feedback states, and accessibility rules) must remain consistent.

### Implementation and performance principles

- Prefer design tokens backed by CSS custom properties (CSS variables) and a single shared component system.
- Theme switching should change tokens, not duplicate pages, dashboards, stylesheets, or component trees.
- Do not add large theme libraries or load theme-specific imagery merely to change colors.
- Persist the user's preference appropriately after the UX and account model are audited; avoid repeated database reads on navigation. A local preference may be used as a cache, with a deliberate strategy to prevent a theme flash during initial render.
- Keep color contrast accessible (target WCAG 2.2 AA where applicable), including text, controls, charts, focus indicators, and semantic success/warning/error states.
- Theme changes must not alter application data, authorization, business logic, or layout behavior.
- Preserve responsive behavior across mobile, tablet, and desktop.

### Required UI/UX work before Production

1. Audit every existing page and shared component across all four roles; capture desktop/mobile issues and loading, empty, error, and success states.
2. Establish and document the Design System tokens, typography, spacing, navigation, component variants, and accessibility rules.
3. Agree on representative visual prototypes for Admin, Tutor, Student, and Parent before broad implementation.
4. Implement incrementally on `preview`, preserving existing functionality and data contracts.
5. Run responsive, accessibility, visual-regression, and performance checks. Record before/after performance evidence, with particular attention to the Admin Dashboard's known loading/performance concerns.
6. Update this README and the relevant design/roadmap/handoff documents as implementation progresses.

**Acceptance rule:** visual polish alone is insufficient. UI/UX is not complete until all four role experiences are consistent, responsive, accessible, usable in all required states, and pass regression/performance checks. No Production release is authorized by this proposal; the existing branch and deployment approval rules remain in force.

### Owner clarification — separate product identity, layout, and gemstone themes (2026-12-06)

The owner explicitly wants these to remain **separate design concerns**:

1. **Bits2Bytes product identity and UI design language** are the stable foundation. They define the brand, typography, spacing, layout principles, component shapes, navigation, and interaction patterns. They must not be replaced or re-skinned into a gemstone identity.
2. **Gemstone themes** are an independent user-selectable color-personalization layer only: Ruby, Sapphire, Amethyst, and Emerald. Gemstone names and palettes must not dictate the product layout, illustrations, typography, or role experience.
3. **Lighting preference** is a separate setting within the selected gemstone theme: Light, Dark, or System. This gives 4 gemstone families × 3 lighting preferences without creating separate applications or layouts.

Changing gemstone or lighting preference must not change page structure, navigation, typography, component geometry, content hierarchy, or application behavior. Use semantic design tokens so status colors (success, warning, error, information) remain meaningful and accessible regardless of the selected gemstone.

### Owner decision — two appearance modes only (2026-12-12)

The four gemstone themes (Ruby, Sapphire, Amethyst, Emerald) and the gemstone selector are retired. Bits2Bytes now has exactly two appearance modes:

- **Light:** blue-ish, based on the supplied PlayHub reference. Page `#F4F7FC`, white surfaces, blue gradient accents (`#4B91F7` → `#2563EB`), and restrained yellow highlights (`#FACC15`).
- **Dark:** purple-ish, with deep violet surfaces (`#120E1D`, `#1D1830`), violet gradient accents (`#8B70D8` → `#684AB8`), and restrained yellow highlights (`#FACC15`).

Only the Light/Dark control remains in workspace headers. The retired `bits2bytes-theme` preference is cleared; `bits2bytes-mode` stores only `light` or `dark`. Existing product identity, role layouts, navigation, content hierarchy, and behavior remain unchanged. Status colors remain semantic and independent of appearance mode.

### Layout direction — proposal for UI audit and design specification

Use one coherent layout system with role-appropriate information architecture, rather than forcing every role into an identical dashboard:

- **Admin:** desktop sidebar + top bar + spacious content workspace; prioritize operational tasks, searchable/filterable data tables, clear page titles, and compact but readable summaries.
- **Tutor:** compact navigation + task/session workspace; prioritize today's schedule, assigned students, session reports, topic release, and project reviews.
- **Student:** learning-first home; make the next learning action obvious, with a clear path through Learn → Practice → Create → Level Up. Keep progress visible but secondary to lesson content. Use playful elements only when they support learning.
- **Parent:** simple navigation + report-focused content; prioritize the child's monthly progress, session feedback, quiz/project outcomes, attendance, and relevant administration information.

Across roles:
- Establish a consistent responsive grid, content max-widths, spacing scale, alignment, page-header pattern, and predictable placement of primary actions.
- Design mobile layouts intentionally: compact/collapsible navigation, touch-friendly controls, readable tables or deliberate mobile alternatives, and no horizontal overflow.
- Avoid dashboard clutter and excessive card grids. Use cards only when they clarify grouping; use tables, lists, timelines, and editorial content layouts where they fit the information better.
- Define reusable patterns for loading/skeleton, empty, error, success, disabled, and confirmation states.
- Preserve accessibility: keyboard focus, semantic controls, readable type sizes, and sufficient contrast.

### Human-centered visual direction — avoid generic AI-looking UI

The owner wants the interface to feel deliberately designed by a thoughtful product/design team, not like a generic AI-generated dashboard template. This is a design-quality requirement, not a prohibition on using AI tools during development.

Prefer:
- Clear typographic hierarchy, intentional whitespace, restrained color use, and strong alignment.
- Functional visual elements with a clear purpose; distinctive but restrained brand details.
- Consistent, purposeful iconography and custom educational illustrations only where they improve understanding or delight.
- Real product content and meaningful learning visuals over generic decorative assets.

Avoid or minimize:
- Repeated purple/blue gradients across every section, excessive glow/neon effects, ornamental 3D AI-style orbs, and generic robot/AI imagery without a product purpose.
- Glassmorphism and blur as a default surface treatment.
- Excessive pills, oversized rounded cards, floating decorations, gratuitous motion, and emoji used as a substitute for a coherent icon system.
- Repetitive card-only layouts that make every page look like the same generated template.

**Acceptance rule:** the stable Bits2Bytes identity, role-specific layout system, gemstone color themes, and lighting preference must remain distinct layers. A theme switch changes color tokens only; it must never redesign the layout or make the product look like a different app. This remains a proposal for the UI audit/design phase, not an implemented feature.


## UI/UX audit and design direction — 2026-12-06

- Source audit: [docs/UI_UX_AUDIT_2026-12-06.md](docs/UI_UX_AUDIT_2026-12-06.md).
- Design contract: [docs/UI_UX_BLUEPRINT.md](docs/UI_UX_BLUEPRINT.md).
- Four role experiences (Admin, Tutor, Student, Parent) share one design system but retain role-specific information architecture.
- Ruby, Sapphire, Amethyst, and Emerald are independent color palettes; each supports Light, Dark, and System. Theme changes semantic color tokens only, never layout, navigation, typography, illustrations, component geometry, hierarchy, or behavior.
- Human-centered direction: avoid generic AI visual clichés; prioritize learning content, operational tasks, readability, accessibility, and measured performance.
- Source audit is complete. Rendered Preview visual audit remains pending because browser access was unavailable. Do not claim visual QA passed; owner Preview review remains required.
- No UI redesign, theme implementation, database/MPIN change, or Production change is included in this audit/documentation update.


### Admin workspace layout — implementation tranche 1 (2026-12-06)

- Added a persistent Admin navigation shell and separated page content for Student Management and Operations.
- Student list no longer exposes raw UUIDs or repeats an empty-contact placeholder.
- Responsive behavior: desktop sidebar; compact horizontal navigation on narrow screens.
- Scope is limited to the two Admin overview routes. Login and nested routes, Tutor, Student, and Parent layouts remain future work. Browser visual acceptance and CI are pending.
- No database, MPIN, authentication policy, or Production changes.


### Admin navigation consolidation — 2026-12-06

- Shared Admin shell is now mounted at the `/admin` route layout, covering nested Admin routes consistently.
- Removed duplicate navigation/logout controls from the three Admin landing pages.
- No authorization, MPIN, Supabase, or Production changes. CI and Preview verification pending.


### Tutor workspace layout — 2026-12-06

- Added shared responsive Tutor navigation/content shell for dashboard, reports, and nested report detail routes.
- Logout is centralized; teacher authorization and report workflow remain unchanged.
- Parent Hub auth/routing is unchanged. CI and Preview verification pending.


### Student learning-space layout — 2026-12-06

- Added shared responsive Student navigation/content shell for dashboard, lessons, lesson workspace, quizzes, and current Learning Summary (Parent Hub) route.
- Centralized logout and removed duplicate dashboard/list navigation. Existing auth, progress, quiz and report behavior unchanged.
- No separate Parent login or auth changes. CI and Preview verification pending.


## Admin workspace refinements — 2026-12-06

- Operations Overview shows live class cards for the current Asia/Jakarta day, including time, Tutor, students, and meeting status. If no classes exist, it explicitly displays “Tidak ada kelas hari ini.”
- Begin to Scratch is presented as one Beginner Scratch module card containing its topic list and editor; topics remain individually editable.
- Meeting & Attendance uses the shared Admin shell for navigation and logout; duplicate page-level Overview/logout links were removed.
- Presentation changes do not modify meeting data or lesson progress. No schema, MPIN, Production, or `main` changes.


## Admin default Overview — 2026-12-06

- The class-card dashboard is the dedicated Admin landing page at `/admin`, linked as **Overview** in the persistent Admin sidebar and used by the Bits2Bytes brand link.
- It shows classes scheduled for the current Asia/Jakarta date, including Tutor, students, time, duration, and status; when none exist it displays “Tidak ada kelas hari ini.”
- Operations remains a separate workspace for operational metrics and modules; today's class cards are not duplicated there.


## Schedule Management

- Admin sidebar exposes a dedicated **Jadwal** workspace at `/admin/schedule`: Jakarta-time monthly calendar, per-day agenda, month navigation, and per-date class counts.
- Admin create/edit supports class title, date/time, duration, optional published Lesson Engine topic, general HTTP(S) meeting URL, Tutor, and 1–20 students. It reuses `meetings` and `meeting_students`; there is no parallel schedule table.
- Admin and Tutor schedule actions are separate role-guarded workflows. Admin manages all schedules; Tutor manages only meetings where `teacher_id` matches the authenticated Tutor.
- Tutor dashboard cards show only today's classes and expose **Masuk**, **Buka topik**, **Edit**, and **Hapus**. Buka topik persists an idempotent release for eligible enrolled students; it grants access only and never marks lesson progress complete.
- Edit/archive is blocked for non-scheduled meetings and meetings with recorded attendance. Updates use optimistic `version` checks. Delete is a soft archive; historical meetings and attendance are retained.
- Admin schedule CRUD baseline: `20261206020207_admin_schedule_calendar_crud.sql`, followed by the security-wrapper/grant migrations `20261206020431_harden_admin_schedule_rpc_wrappers.sql` and `20261206020556_grant_admin_schedule_private_rpc_wrappers.sql`.
- Tutor update/archive RPC migration: `20261210145622_tutor_schedule_crud.sql`. This migration was applied to the existing approved Supabase project; its migration history and transactional CRUD/authorization behavior were verified. The source filename matches the recorded remote migration version.
- **Implemented in Preview source:** Admin can request 2–52 weekly sessions for one Tutor and the same selected group of 1–20 students. The new additive RPC creates all independent meeting rows atomically and rejects the entire series on a Tutor/student conflict. Count 1 still uses the existing single-meeting flow. Migration `20261210164844_admin_weekly_group_series.sql` is applied to the approved live Supabase project after explicit owner approval; post-apply RPC and grants checks passed.
- See `docs/TUTOR_SCHEDULE_ACTIONS.md` and `docs/SCHEDULE_MANAGEMENT.md` for detailed behavior and remaining work.


### Admin Schedule audit — 2026-12-06

- Source audit found and fixed a calendar navigation edge case: adjacent-month filler dates are now disabled because their events are not part of the currently loaded month. Calendar controls retain native button semantics instead of overriding them with incomplete ARIA grid roles.
- API review confirms same-origin enforcement, JSON content-type/body-size checks, server-side Admin authorization, strict payload validation, no-store responses, transactional RPC writes, optimistic version checks, and soft-delete semantics.
- Supabase Security Advisor still reports pre-existing project-wide items outside this schedule change: `public.get_my_parent_hub_module(bigint)` is executable by `authenticated` as SECURITY DEFINER; leaked-password protection is disabled; and RLS-enabled tables without policies are reported (including private/internal and Stage 3/4 test tables). These require a separate policy/function-by-function review; no broad grants, policy changes, or Auth setting changes were made.
- Performance Advisor reports unindexed foreign keys and unused indexes across existing tables. No index was added/dropped without query-plan and workload evidence.
- GitHub Actions run #803 is queued for the accessibility/edge-date correction. Preview deployment and visual/browser acceptance remain pending due the Vercel deployment quota. No `main`, Production, MPIN, or historical-data changes.


### Parent Hub release-gate security audit — 2026-12-06

- `public.get_my_parent_hub_module(bigint)` was reviewed because it is a SECURITY DEFINER read RPC. Its student identity and active-module checks were present, but its topic list did not reproduce the `topics_select_published_for_authenticated` release gate. The RPC now requires an active module and a matching student meeting whose date has arrived and is not deleted/cancelled/soft-deleted.
- Also restored the missing `student_lesson_progress` LEFT JOIN for the `lessonState`/`updatedAt` fields; the function had referenced alias `lp` without defining it.
- Migrations applied to the existing Supabase project: `20261206022815_align_parent_hub_topic_release_gate.sql` and `20261206022912_fix_parent_hub_lesson_progress_join.sql`.
- Verification: anon EXECUTE remains denied; authenticated EXECUTE remains granted; function remains SECURITY DEFINER with explicit student-role/ownership checks and empty search_path. Authenticated student-context smoke test returned 5 released topics for an eligible fixture and transaction was rolled back (read-only).
- Aggregate audit found 267 assigned student-topic combinations without a qualifying release meeting; these are now excluded by the RPC's topic list. No student records, MPIN, `main`, or Production deployment were changed.


### RLS no-policy findings review — 2026-12-06

- Reviewed all 23 tables reported by Security Advisor for `RLS Enabled No Policy`. Every checked table has RLS enabled and neither `anon` nor `authenticated` has direct SELECT or INSERT table privileges. This includes private MPIN internals, invoice share links, operational Lesson Engine tables, and isolated Stage 3/4 test tables.
- These are intentionally closed direct-table surfaces; access is mediated by narrowly scoped server/service-role code or audited RPCs. Do not add blanket policies or grants merely to silence the linter.
- Leaked Password Protection remains disabled; this is an Auth configuration change with account/password-reset implications and was not changed during this audit.
- Vercel status check for the latest Preview branch commit remains failed due to the existing build-rate limit. No Preview browser acceptance can be claimed until a deployment is available.


### Full SECURITY DEFINER inventory — 2026-12-06

- Catalog inventory: 62 SECURITY DEFINER functions total (46 in `private`, 16 in `public`). None is executable by `anon`.
- `public`: 15/16 are not executable by `authenticated`; the sole authenticated exception is `get_my_parent_hub_module(bigint)`, retained for the student Parent Hub read and protected by `auth.uid()`, student-role check, active module assignment, topic-release gate, and empty `search_path`.
- `private`: 27/46 are executable by `authenticated`; the remaining 19 are not. Reviewed callable functions by access class: Admin invoice/attendance/schedule implementations validate authenticated actor role as Admin; tutor-facing listing helpers require teacher identity and active assignment; student lesson/submission helpers derive the student from `auth.uid()` and validate release/progress gates; meeting helpers scope access to Admin, assigned Tutor, or rostered Student. Role predicate helpers return booleans only. No `anon` EXECUTE grants were found.
- Public Lesson Engine/test RPCs and MPIN wrappers are not directly executable by `authenticated` or `anon`; application server paths use privileged server-side access. Keep service credentials server-only.
- Private schema currently grants `USAGE` to `authenticated`, so callable private functions are directly invocable at SQL/API boundary if the schema is exposed. Every authenticated-executable SECURITY DEFINER function reviewed has an actor/ownership guard; do not remove private schema USAGE wholesale because RLS policies and internal calls depend on private helpers. Revisit exposure settings and each function's contract during future schema changes.
- No privilege changes were made: broad revokes could break RLS helper functions and current application paths. Supabase Advisor's single authenticated SECURITY DEFINER warning is the intentional Parent Hub read exception; keep it documented and reviewed.


## Admin Operations UI cleanup — 2026-12-06

- Removed the redundant in-page anchor tab strip; the persistent Admin sidebar remains the primary workspace navigation.
- Removed the non-actionable `Audit & Security` tracker card because no destination page exists yet.
- Kept five links only for implemented Operations destinations: Meeting & Attendance, Tutor Assignment, Invoice & Payment, Monthly Progress Report, and Certificates.
- Simplified the landing-page metric set to six high-value counts and clarified that counts are read-only. No data, routes, role guards, Supabase, MPIN, or Production behavior changed.
- Automated checks and Preview deployment/browser acceptance are pending.



## Admin Overview default and daily summary — 2026-12-06

- Staff login now routes Admin users to `/admin` (Overview) instead of `/admin/students`; Tutor destination remains `/tutor`. The session API remains role-verified and no authentication behavior was loosened.
- Overview now displays lightweight key cards for total student profiles and today's scheduled classes. Student count uses an exact head-only count query rather than loading the full student list.
- The schedule section remains date-filtered to the current `Asia/Jakarta` day only; it does not render the full calendar. Existing list pagination is respected and a note appears if more than the visible page exists.
- Added regression coverage for Admin login destination and Overview cards. No database schema/data, MPIN, `main`, or Production changes.
- CI and Preview deployment/browser acceptance remain pending.


### Tutor Workspace
The Tutor workspace dashboard summarizes active student assignments, today's classes, outstanding session reports, and project reviews. Upcoming classes are scoped to the signed-in tutor. See `docs/ROADMAP.md` and `docs/AI_HANDOFF.md` for implementation and validation status.


## Tutor dashboard performance and daily class workspace — 2026-12-06

- Dashboard now loads only the authenticated Tutor's classes scheduled for the current Asia/Jakarta date; the expensive all-target Lesson Engine report/project aggregation is no longer part of the dashboard request.
- Class count is returned with the same bounded schedule query; participant names are fetched in one batch. The schedule is capped at 50 visible cards and reports an overflow count.
- Each class card provides **Masuk Kelas** and a direct **Submit Laporan · [student]** action for every participant when the meeting is a Begin to Scratch session with a topic. Each action opens that student's existing report form directly; it no longer routes to the filtered report queue. Non-eligible classes show a clear explanation instead of a misleading submit link. The class workspace retains its roster and individual report links.
- Tutor sidebar links prefetch destinations and both dashboard/report routes have lightweight loading skeletons. Existing authorization, report APIs, tables, and MPIN behavior are unchanged.
- Changes are isolated to `preview`; CI and READY Preview verification are required. Production and `main` remain untouched.


### Tutor UI spacing audit
Tutor workspace spacing is standardized across dashboard, reports, class workspace, and session report form. Includes consistent card/container padding, heading and paragraph rhythm, form field spacing, button label alignment/padding, minimum touch targets, keyboard focus, and mobile layout. UI-only CSS; no database/auth/MPIN changes.


Tutor follow-up: dashboard report-action regression test inspects the React element tree for visible text and hrefs. This avoids adding `@types/react-dom`; the earlier static-markup test attempt failed Typecheck because that declaration package is not installed. Latest CI must pass before Preview QA.

Tutor test follow-up (2026-12-06): CI showed the React element helper correctly found the direct report link and label, but text fragments contained a whitespace split around the separator. The assertion now normalizes whitespace before comparing. Awaiting fresh CI and Preview validation.


## 11. Prinsip UI/UX Global — Workspace Sederhana

Berlaku untuk seluruh dashboard: **Admin, Tutor, Student, dan Parent**.

- Sidebar hanya memuat menu utama berdasarkan kelompok pekerjaan; hindari satu menu untuk setiap fitur kecil.
- Gabungkan fitur yang serumpun dalam satu halaman kerja dengan navigasi internal yang jelas.
- Gunakan modal untuk detail singkat, pemilihan data, konfirmasi, dan tindakan cepat agar pengguna tidak perlu berpindah halaman berulang kali.
- Gunakan halaman tersendiri hanya untuk pekerjaan yang memang membutuhkan ruang luas atau alur kompleks, seperti kalender penuh, ruang kelas, formulir panjang, dan editor.
- Setelah tindakan selesai, pertahankan konteks pengguna dan kembalikan ke area kerja sebelumnya bila memungkinkan.
- Hindari modal bertumpuk, modal untuk formulir kompleks, dekorasi berlebihan, serta pengambilan data berulang yang tidak perlu.
- Terapkan pola interaksi dan komponen yang konsisten lintas role, tetapi isi dan hak akses tetap spesifik untuk setiap role.
- Utamakan data nyata, aksesibilitas, responsivitas, dan performa; jangan menambah kartu/fitur dekoratif tanpa fungsi nyata.

Contoh pengelompokan Tutor: **Dashboard**, **Kegiatan Mengajar** (jadwal, siswa bimbingan, materi), dan **Evaluasi & Penilaian** (laporan sesi, review proyek, progres). Ini contoh pola, bukan keharusan menyalin nama/menu yang sama ke role lain. Struktur final tiap dashboard harus mengikuti alur kerja role tersebut.

Prinsip ini adalah pedoman desain untuk pekerjaan UI/UX berikutnya, bukan persetujuan otomatis untuk mengubah fitur, database, autentikasi, MPIN, atau deployment.



## UI/UX Phase 1 — Shared workspace navigation (2026-12-06)

- Added a shared client-side workspace navigation component using the current route to expose the active destination with `aria-current="page"`.
- Admin, Tutor, and Student shells now use the shared navigation behavior while preserving their role-specific labels, existing destinations, and CSS layout hooks.
- Standardized active, keyboard-focus, and reduced-motion navigation states.
- Tutor's report destination is labeled as the combined "Evaluasi & Penilaian" area; existing report and project-review functionality remains in place.
- No routes were fabricated and no feature was removed. Schedule, student, and material management are not represented as complete Tutor destinations until their existing workflows are verified and grouped.
- Scope: UI/navigation only on `preview`. No database, Auth, MPIN, main, or Production changes.
- Validation status: automated CI and Preview/browser acceptance pending; do not mark this phase complete until they pass.


### UI/UX Phase 1 follow-up — role-specific navigation polish (2026-12-06)

- Active navigation now respects each existing workspace identity: Admin blue, Tutor emerald, and Student theme accent, instead of forcing one shared indigo treatment.
- Keyboard focus remains visible with a role-aware outline; reduced-motion behavior is preserved.
- Route audit confirms there is currently no separate Parent app route or Parent shell in `src/app`; do not present Parent as an implemented dashboard or add a placeholder menu. Parent Hub currently appears as a Student destination.
- This is a CSS-only polish pass. No route, data, database, Auth, MPIN, `main`, or Production changes.


### Tutor workspace — consolidated evaluation (2026-12-06)

- The Tutor sidebar keeps one `Evaluasi & Penilaian` destination instead of splitting session reports and project review into separate pages.
- The page now has in-place filters for `Semua`, `Laporan Sesi`, and `Review Proyek`, with live counts and status summaries. Project submissions that do not yet have a matching session remain visible and clearly marked `Menunggu sesi`; they are not given a false review action.
- Long report and review workflows remain on their dedicated report-detail page rather than being forced into a modal. The class workspace also remains a dedicated page because it is a multi-step working area.
- Tutor dashboard metric cards now use a two-column layout matching the two real metrics.
- Added tests for evaluation filters and project-only submissions. CSS/React UI only; no database, Auth, MPIN, `main`, or Production changes.


### Admin workspace — grouped operations (2026-12-06)

- The Admin Operations landing page now groups the five existing modules into three work areas: **Kelas & Tutor** (Meeting & Attendance, Tutor Assignment), **Keuangan & Laporan** (Invoice & Payment, Monthly Progress Report), and **Sertifikat**.
- All five destinations and their existing workflows remain intact. This is a clearer entry point, not a removal or replacement of the underlying pages.
- Group shortcuts use compact, responsive links; no new routes, modals, data fetching, or database changes were introduced.
- Automated CI #899 passed (typecheck, unit tests, production build, and disposable migration smoke). Preview/browser acceptance remains a separate gate; no Production deployment or database/Auth/MPIN changes.


### Admin Operations navigation cleanup (6 Dec 2026)
- Operations overview groups related work into Kelas & Tutor, Keuangan & Laporan, and Sertifikat while preserving the existing dedicated workflows.
- Removed redundant logout controls from Tutor Assignment, Invoice & Payment, Monthly Progress Report, and Certificates. Admin logout remains in the persistent Admin sidebar; Meeting & Attendance had no duplicate control.
- No business logic, authorization, data access, or database behavior changed.


### Student dashboard — initial simplification (2026-12-06)
- Consolidated the next-learning action into the main dashboard hero so the same action is no longer repeated in a separate card.
- Kept the live topic progress, four learning metrics, Tutor feedback, achievements, and all existing destination routes.
- This is an initial UI pass only; full Student workspace audit, responsive/accessibility review, performance verification, CI, and Preview owner acceptance remain pending.


### Student learning workspace — lesson list polish (2026-12-06)
- Refined `/student/lessons` with consistent responsive topic cards, clearer status/progress metadata, and aligned Materi/Quiz actions.
- Mobile actions stack into full-width touch targets; keyboard focus remains visible.
- No lesson, Quiz eligibility, submission, Tutor-report, student-data, or authorization logic changed.
- CI #920 passed typecheck, unit tests, production build, and disposable migration smoke. Preview/browser visual acceptance and runtime checks remain pending.


### Student lesson workspace and Parent Hub polish (2026-12-06)
- Clarified lesson progress wording (step progress rather than read completion), added consistent back/action affordances, and improved small-screen controls and keyboard focus.
- Added scoped responsive Parent Hub presentation for summary metrics and topic report cards; preserved the existing read-only data and route.
- No lesson progress, Quiz gating/attempts, project submission/review, parent access, MPIN, or student data logic changed.
- CI for this follow-up is pending; Preview/browser visual acceptance and measured runtime performance remain required.


### Student Quiz interface polish (2026-12-06)
- Standardized the Quiz page shell, question panel, answer options, keyboard focus, and mobile button sizing using scoped styles.
- Quiz question flow, answer checking, attempt limits, score calculation, persistence, and availability gates were not changed.
- CI validation is pending for this UI-only follow-up; Preview and real-account visual acceptance remain outstanding.


## UI/UX verification checkpoint — 2026-12-06

- Latest implementation branch: `preview`, HEAD `005a08fc9e61c08937fb53b81b11c63b3081a2ce`.
- GitHub Actions run [#940](https://github.com/soKrizpy/bits2bytes-v5/actions/runs/47629263624) passed: 56 test files, 273 tests, TypeScript/typecheck, production build, and disposable PostgreSQL migration smoke.
- Vercel Preview deployment `dpl_8EwD3SdM2mY5E9XgEPiG6YHfFEDi` is READY for that exact commit: https://bits2bytes-pr3pnxv2x-sokrizpys-projects.vercel.app
- Unauthenticated route checks confirmed protected areas redirect to the existing login flow. No authenticated UI interaction or desktop/mobile visual acceptance has been performed by this assistant.
- Remaining acceptance: owner review with Admin, Tutor, and Student accounts at desktop/mobile sizes; verify all four gemstone modes, key navigation/actions, and measured real-session performance. Do not call UI/UX 100% until these checks pass.
- This verification did not change `main`, Production, Supabase, Auth, MPIN, or student records.


## UI/UX follow-up — 2026-12-06

- Latest code commit on `preview`: `ab998daae1717d2c6fc69a0a2c0f7555e949ba68`; replaced legacy flex alignment values with explicit `flex-start/flex-end` in the shared stylesheet.
- CI #945 passed: TypeScript, unit tests, production build, and disposable PostgreSQL migration smoke.
- A new Preview deployment for this commit was blocked by Vercel HTTP 402 `api-deployments-free-per-day` (retry after 24 hours). The READY Preview still contains code commit `005a08f`, not the latest stylesheet compatibility fix.
- Do not claim the latest code is deployed. Authenticated owner acceptance, four-theme review, and measured real-session performance remain open. No Production, `main`, Supabase, Auth, MPIN, or student-data changes.

UI/UX follow-up — Parent Hub navigation and logout consistency (2026-12-06): Student sidebar now names the destination **Parent Hub** explicitly (instead of “Ringkasan Belajar”). Admin, Tutor, and Student logout actions now share one visual treatment and accessible focus/disabled states. Logout endpoints and session behavior are unchanged. Changes are on `preview`; final authenticated acceptance remains pending.

## Gemstone themes (2026-12-06)
- Workspace Admin, Tutor, and Student now share four selectable appearance palettes: Sapphire (default), Ruby, Amethyst, and Emerald. Onyx is retired.
- The theme selector is in each workspace top bar. Selection is persisted in browser local storage and applied with CSS variables; no database, authentication, or MPIN changes are involved.
- Theme switching is client-side and does not trigger navigation or a data reload.


### CSS Design Tokens

Workspace UI colors use shared semantic CSS custom properties in `src/app/globals.css` (surface, subtle surface, primary/secondary/muted text, borders, accent, accent tint, and focus ring). The Sapphire, Ruby, Amethyst, and Emerald palettes supply theme values through the same token layer. Status colors (success, warning, and error) remain semantic and are not recolored as theme accents. Tokenization is being expanded incrementally; legacy one-off colors remain where they represent status, illustrations, or specialized surfaces.


### Semantic color-token rollout update

The shared token layer now also covers strong accent, focus, success, warning, danger, and on-accent text. Workspace shells, sidebar states, focus outlines, Student hero/progress accents, Tutor navigation/evaluation accents, attendance states, feedback messages, and logout danger treatment use semantic tokens. Remaining literal colors are primarily palette definitions or intentional semantic values in component-specific states; do not replace those indiscriminately.


### Student dashboard color refinement (2026-12-06)
- Added theme-specific secondary and tertiary gemstone palettes alongside each theme's primary accent.
- Student dashboard metrics, Tutor feedback, and achievements now use coordinated secondary/tertiary tints and borders for clearer visual hierarchy. Semantic success/warning/error colors remain independent.
- Presentation-only change on `preview`; no data, auth, MPIN, Supabase, or Production behavior changed.


### Gemstone Light / Dark appearance (2026-12-06)
- Added a separate Light/Dark appearance selector alongside the four gemstone theme selector.
- Light remains the default for existing and new browser preferences. Theme and appearance mode are persisted independently in browser local storage and shared across Admin, Tutor, Student, and the embedded Parent Hub.
- Dark palettes retain each gemstone's primary, secondary, and tertiary identity while using dark neutral surfaces and readable text. Semantic success, warning, and danger states remain distinct.
- Presentation-only change on `preview`; no database, Auth, MPIN, or Production changes.


### Appearance direction refinement (2026-12-06)
- Owner-approved visual direction: Light Mode stays colorful and expressive; Dark Mode is redesigned to feel elegant and premium.
- Dark Mode now uses restrained graphite/navy surfaces, quieter gemstone accents, consistent neutral cards, and a subtle gemstone highlight rather than large saturated tinted panels.
- This is a presentation-only CSS refinement on `preview`. Authenticated visual acceptance and CI for the exact refinement commit remain pending; do not claim completion or deployment until verified.

## Visual direction — Premium Layered Dark (2026-12-06)
- Owner-approved direction: Light Mode stays colorful and expressive; Dark Mode is elegant and premium, not a simple inversion.
- Dark Mode reference principles: layered neutral surfaces (canvas, sidebar, default, raised, overlay), restrained gemstone accents, clear text hierarchy, and accessible contrast.
- Admin is the first prototype surface. The new Admin-specific layer is intentionally scoped pending owner review; do not propagate this refinement to Tutor, Student, or Parent Hub until accepted.
- Current prototype commit: `003c82684362df75b6efbd3b7081a434fbbb44d3` on `preview`. Source-only change; no deployment or browser acceptance is implied.


## Gemstone color system — owner-approved palette (2026-12-06)

The four official themes are **Ruby, Sapphire, Amethyst, and Emerald** (Onyx is not used). Each theme supports Light and Dark modes using the approved color board.

- Light Mode: colorful, expressive canvas and sidebar tints, coordinated primary/secondary/tertiary accents, clean content surfaces.
- Dark Mode: premium layered surfaces (canvas, sidebar, default, raised, overlay), lighter readable text, subtle borders, and restrained gemstone accents.
- Sapphire Light remains the default. Theme and appearance mode remain independently persisted in browser local storage.
- Shared across Admin, Tutor, and Student workspaces; Parent Hub inherits the Student workspace appearance.
- Semantic success, warning, and danger colors remain independent of gemstone accents.
- Implementation is CSS-token based in `src/app/globals.css`; selector behavior remains in `src/components/theme-switcher.tsx`.
- Scope: Preview branch only. No database, Supabase, Auth, MPIN, Production, or `main` changes. CI and authenticated visual acceptance are pending.

## Official Gemstone Color Contract (2026-12-06)

The owner-approved master color board is the sole source of truth for the Bits2Bytes v5 theme system. It defines exactly eight base tokens per theme — Canvas, Sidebar, Surface, Primary, Secondary, Tertiary, Text, Border — across Light and Dark modes. The four themes are Ruby, Sapphire, Amethyst, and Emerald: 4 × 2 × 8 = 64 exact base color values. Do not substitute or approximate any hex value. The final overrides live at the end of `src/app/globals.css` under `Bits2Bytes official gemstone palette`; all workspace shells and cards consume these semantic tokens. Derived UI tints are generated from the approved tokens and are not additional palette swatches. Sapphire Light remains the default. Parent Hub inherits Student theme. Changes are Preview-only; no Production, `main`, Supabase, Auth, or MPIN changes.

## Workspace navigation and icon controls (2026-12-07)

- On smartphone widths (≤760px), workspace navigation moves from the side rail to a fixed, safe-area-aware bottom navigation bar with icon-only destinations.
- Desktop/laptop navigation remains in the sidebar with labels and descriptions.
- Theme control is now a gemstone icon colored to the selected gemstone palette; pressing it cycles Ruby → Sapphire → Amethyst → Emerald. Mode control is a sun icon in Light Mode and a moon icon in Dark Mode; pressing it toggles modes.
- Both controls are visible on desktop and smartphone. Theme and mode preferences remain independently persisted in localStorage.


## 2026-12-07 — Student dashboard hero contrast and metric consistency
- Added the semantic `--palette-on-primary` token: white in Light Mode and the active theme Canvas color in Dark Mode. Use it for text/icons placed on Primary surfaces.
- Student dashboard hero title, percentage, supporting copy, progress label, and progress fill now use the appropriate On-Primary contrast; supporting text is softened to 84% opacity.
- Hero progress panel border uses 28% On-Primary and the empty track uses 20%; fill remains fully opaque.
- Hero CTA uses On-Primary as its background and the active Primary as its text color.
- All four Student metric cards share the active Surface background and Border. Metric values distinguish available (Primary), completed (Tertiary), in-progress (Secondary), and waiting (Text at 70%).
- Removed the visual exception that tinted the second/third metric cards and achievements panel. No learning logic, data, Auth, MPIN, Supabase, `main`, or Production changes.
- Source changes are on `preview`; CI, Preview deployment, and authenticated visual acceptance remain pending.


Student dashboard polish (2026-12-07): Amethyst Dark now has a theme-and-mode-scoped hero contrast correction (off-white heading/percentage, softened supporting copy) and four distinct statistic number accents (lavender, teal, periwinkle, neutral). The four cards retain the official Surface/Border tokens. Sapphire selectors and palette tokens are untouched. CI, Preview deployment, and authenticated visual acceptance remain pending.

## 2026-12-07 — Theme contrast, semantic actions, and responsive consistency
- Defined exact `--palette-on-primary` values for Dark Mode by theme: Ruby `#160D12`, Sapphire `#0B1220`, Amethyst `#15101F`, Emerald `#0C1814`; Light Mode remains `#FFFFFF`. These values match each approved Dark Canvas token and do not change the 64-color master palette.
- Student statistic numbers now use semantic status tokens. Light Mode gently darkens Secondary/Tertiary by mixing with the active theme Text token for small-text legibility; Dark Mode uses the approved bright theme accents. Amethyst Dark no longer introduces extra hardcoded accent swatches.
- Confirmed the actual root contract is `html[data-theme]` plus `html[data-mode]`; theme/mode-specific rules are explicit and isolated.
- Logout remains a semantic danger action (danger tint/border/text) across all gemstones and never inherits Ruby Primary or another theme accent.
- Mobile/desktop layout changes geometry only: desktop sidebar labels, mobile fixed icon bottom bar with safe-area support, responsive hero padding and 2-column metric cards; all colors remain token-driven.
- CSS-only change on `preview`; no database, Supabase, Auth, MPIN, `main`, or Production changes. CI, deployment, and authenticated visual acceptance remain pending.

Contrast refinement: Light Mode statistic Secondary/Tertiary values use a 68% accent + 32% active theme Text mix. The rendered 27px, weight-800 metric numerals were checked against Surface and remain above the 3:1 large-text contrast target across all four Light palettes. This is a derived display token, not a new base palette color.

## 2026-12-07 — Workspace-wide theme contrast correction
- Root cause confirmed from the Student page and stylesheet: legacy Dark Mode rules retained a dark navy/gradient Student hero background while the newer --palette-on-primary token was set to the Dark Canvas ink color. This produced dark text on a dark banner in the supplied screenshot.
- Replaced the final theme override layer so the Student hero always uses the active --palette-primary as its background and the matching --palette-on-primary for title, percentage, and supporting copy. The CTA uses the inverse pairing.
- Applied a shared readable-text and Surface/Border contract to Student, Tutor, and Admin content; primary-filled workspace controls now pair active Primary with exact On-Primary. Brand marks follow the same pairing. Danger/logout remains on independent --danger-* tokens.
- Retained exact official palette hex values. Dark On-Primary remains Ruby #160D12, Sapphire #0B1220, Amethyst #15101F, Emerald #0C1814; Light remains #FFFFFF.
- Student stat text accents remain semantic and use the derived Light Mode contrast mix; Dark Mode uses official palette accents. Responsive layout changes geometry only.
- CSS commit: 6e3051af7166ab1a4dc6a7ec1bc1d3d99d59c4cd on preview. CI and authenticated visual verification across eight theme/mode combinations and desktop/mobile are pending. No main, Production, Supabase, Auth, or MPIN changes.

## 2026-12-07 — Dark Mode specificity root-cause fix
- Follow-up after user confirmed no visible change: inspection of the full stylesheet found older selectors such as `html[data-mode="dark"] .student-content .student-dashboard-hero` had greater CSS specificity than the previous final overrides. The old dark navy gradient therefore continued to win despite the new rules existing in the file.
- Rewrote the final workspace theme contract selectors to include both active root attributes (`html[data-theme][data-mode]`) and the workspace/content scope, giving the intended theme rules higher specificity than the legacy Dark Mode selectors.
- Explicitly bind Light and Dark semantic token blocks to `data-mode="light"` and `data-mode="dark"`. Student hero, its typography, progress panel, CTA, shared dashboard text/surfaces, primary actions, and Danger/logout are covered by the stronger selector scope.
- CSS fix commit: `f048990258c55072ba1ee963f30d292e61f76617` on `preview`. Must rebuild and verify a new Preview deployment; no Production, main, Supabase, Auth, or MPIN changes.

## 2026-12-07 — Student dashboard hero greeting
- Replaced the old hero copy (`LANGKAH BERIKUTNYA · BEGIN TO SCRATCH`, `Materi belajar`, and the empty-material explanation) with the requested personalized greeting: `BITS2BYTES · AREA SISWA`, `Halo, {student name}!`, and `Siap melanjutkan petualangan coding-mu hari ini?`.
- Removed the duplicate greeting header above the hero so the greeting appears once, inside the themed hero card. Kept the topic progress panel and the dashboard sections below it.
- Removed obsolete next-topic CTA variables from the page because the requested hero no longer displays that CTA.
- Implemented on `preview` in `src/app/student/page.tsx`; build/CI and Preview visual verification are pending. No production or database changes.


## 2026-12-07 — Student hero greeting contrast refinement
- Corrected the `Halo, {student name}!` heading to use the active theme's `--palette-on-primary` token instead of the generic workspace `--palette-text` token. This keeps the greeting legible on the Primary hero surface across Ruby, Sapphire, Amethyst, and Emerald in both Light and Dark modes.
- Hero supporting copy, kicker, and progress labels use the same On-Primary hue at 82% opacity for consistent hierarchy. No gemstone palette values were changed.
- CSS updated in `src/app/globals.css` on `preview`; CI and visual Preview verification remain pending. No Production, Supabase, Auth, or MPIN changes.


## 2026-12-07 — Dark Mode visual refinement
- Student hero in Dark Mode now uses an elevated Surface tinted with 12–19% of the active gemstone Primary; supporting copy uses the theme Text token, greeting uses Primary, progress fill and CTA use restrained Primary accents. This replaces the large luminous solid-Primary banner in Dark Mode only.
- Dark dashboard cards use softened Border token opacity and a subtle inset top highlight. Student statistic and dashboard metric hover states use a restrained lift and accent border.
- Workspace sidebar hover, logout ghost state, and active Dark Mode control receive refined states. Light Mode and the 64 official gemstone palette values remain unchanged.
- Implementation is in `src/app/globals.css` on `preview`. CI and visual verification across all three dashboards and four themes remain pending. No Production, Supabase, Auth, or MPIN changes.

<!-- Student Dark Mode progress percentage contrast fix -->
- Document Student Dashboard Dark Mode progress percentage contrast fix.

<!-- Light Mode playful UI refinement -->
- Light Mode UI refinement now uses theme-driven Secondary/Tertiary accents, softer dashboard card shapes, subtle elevation, and reduced-motion-aware micro-interactions across all four gemstone themes.

<!-- Dark Mode logout border visibility fix -->
- Fixed the Dark Mode logout button border so the destructive action remains visibly outlined against the sidebar across all gemstone themes.


## 2026-12-07 — Light Mode sidebar border visibility
- Increased visual separation of Admin, Tutor, and Student sidebars in Light Mode using a subtle blend of the active gemstone Border and Secondary tokens. Mobile horizontal sidebar layout uses the same treatment on its bottom edge. No palette values, navigation behavior, Dark Mode, or application data logic changed.

## 2026-12-07 — Light Mode sidebar navigation button borders
- Corrected the earlier sidebar-border refinement: the missing outline was on each clickable navigation link, not only the sidebar container. Admin, Tutor, and Student navigation buttons now use a visible theme-token Border/Secondary outline, a subtle Surface fill, a clearer Primary outline and inset accent for the active item, and a gentle Secondary hover state. Applies across all four gemstone themes in Light Mode; Dark Mode and navigation behavior are unchanged.

## 2026-12-07 — Workspace navigation active-tab accuracy
- Exactly one navigation tab may be highlighted at a time: the single most-specific item matching the current route. For example, `/student` highlights Beranda only; `/student/lessons` highlights Quest Map only; `/student/parent-hub` highlights Parent Hub only. Beranda must never remain highlighted alongside a child tab.
- Matching checks both exact routes and nested routes, then selects the longest matching destination. This prevents a parent tab from remaining active on the exact URL of a child tab and applies consistently to Admin, Tutor, and Student in Light and Dark Mode. Navigation destinations and behavior are unchanged.

## Quest Map — module islands and tutor-controlled topic gates (2026-12-07)

Owner-approved learning navigation and progression rules:

- **One active module = one island map.** The Student Quest Map displays the island for the module the student is currently taking, not every module/island at once. Example: when Joni is active in **Begin to Scratch**, his map is **Scratch Forest**. Other modules have their own maps (for example Roblox Kingdom, Python Lab, and Game Dev Realm) and appear when the student is taking the corresponding module.
- **Nodes represent topics within that module.** Begin to Scratch currently has 16 topic nodes. Node positions follow a connected, winding adventure path across the island; the number of nodes follows the module curriculum rather than being a universal fixed count.
- **Tutor controls topic availability.** On the relevant topic in the Tutor dashboard, provide the action **“Buka Topik Ini”**. When the tutor opens a topic, that topic's node becomes available on the assigned student's Quest Map. The next topic/node remains Locked until the tutor explicitly opens it, including at the next meeting/session.
- **Opening and completion are separate states.** A topic being opened does not mean it is completed. Track at least Locked, Available/Open, In Progress, and Completed distinctly as appropriate to the existing progress model. Completing a topic does not automatically unlock the next topic; the tutor remains responsible for opening it.
- **Automatic module Boss Final gate.** The module's Boss Final / final exam becomes available automatically only after the student has genuinely completed every topic node in that module. It must not require the tutor to press “Buka Topik Ini” for the Boss Final. A merely opened or in-progress node does not satisfy this condition.
- **Lesson Workspace remains separate.** Selecting an available node opens the focused Lesson Workspace for that topic. Returning from the learning flow takes the student back to the module's Quest Map.
- **Visual and performance direction.** Use a bright, child-friendly fantasy adventure island rendered in lightweight **flat-shaded low-poly** style: simple geometric forms, clear color planes, restrained detail, and connected dotted/path segments. Avoid heavy realistic 3D assets, dense textures, and expensive animation. Keep the map consistent with the approved Remembero-inspired Bright Adventure direction and the four gemstone theme tokens.
- **Implementation safeguards.** Tutor opening actions and student topic availability must be persisted and authorized server-side for the correct tutor/student/module/topic relationship. Do not treat client-side button visibility as authorization. Preserve the existing quiz/session-report rules; this Quest Map decision does not independently change quiz eligibility, attempt limits, scoring, or Parent Hub reporting.

These are product/acceptance rules for implementation; documenting them does not claim that the complete Quest Map UI or tutor unlock workflow is already implemented.

### Responsive workspace navigation — 2026-12-07
- Admin, Tutor, and Student share one responsive navigation behavior across Ruby, Sapphire, Amethyst, and Emerald in both Light and Dark modes.
- At widths of 760px and below, the desktop sidebar presentation is removed while its shared navigation remains visible as a fixed icon-only bottom bar. The bar respects the device safe area, remains reachable while scrolling, and has role-appropriate column counts (Admin 5, Tutor 2, Student 3).
- The top header remains sticky at the top; page content reserves space beneath it for the fixed bottom navigation so controls and content are not obscured.
- Exactly one current-route item remains highlighted. Theme colors continue to come from the existing semantic gemstone tokens; no palette values or navigation destinations changed.
- CSS-only responsive correction on `preview`; no database, Supabase, Auth, MPIN, `main`, or Production changes.

## 2026-12-07 — Student dashboard simplification and upcoming classes
- Simplified the Student home page: removed the four topic-status metric cards, the Tutor Feedback section, and the Learning Achievements section.
- Kept the personalized hero and its topic-completion progress indicator.
- Added **Jadwal Mendatang**, showing up to the next three future meetings assigned to the authenticated student. Each card shows the real meeting title, date/time in WIB, Tutor name, and duration. Results are filtered to scheduled, non-deleted meetings and ordered soonest first; no demo/fallback schedule data is used.
- When no future sessions exist, the dashboard shows a clear empty state instead of placeholder cards.
- Schedule retrieval runs server-side only after the student-role guard and scopes the meeting lookup to that student's meeting assignments. No database schema, Supabase data, Auth, MPIN, main, or Production changes.
- Implementation is on preview. Build, CI, and Preview deployment were intentionally not run at the owner's request.




## Kontrak visual Quest Map — referensi pemilik (2026-12-08)

- **Wajib mengikuti** referensi di [docs/QUEST_MAP_VISUAL_STYLE.md](docs/QUEST_MAP_VISUAL_STYLE.md): pulau berupa isometric diorama tiga perempat dengan alas tebal berlapis, geometri low-poly faceted, dan bioma cerah (pasir, olive/lime green, cyan/turquoise, ochre/terracotta).
- “Low-poly” di sini **bukan** peta datar 2D atau flat vector landscape. Volume isometrik, sisi platform, bidang poligon, dan konsistensi kamera adalah ciri utama.
- Jalur/node quest berada di atas lingkungan pulau; node tidak boleh menggantikan ilustrasi pulau. Setiap modul memiliki bioma pulau sendiri dengan bahasa visual konsisten.
- Semua AI dan kontributor wajib membaca dokumen visual ini sebelum mengubah artwork Quest Map. Jangan mengarang gaya alternatif atau kembali ke ilustrasi generik.

## Quest Map — aturan produk yang wajib dipertahankan

- Navigasi belajar siswa bernama **Quest Map** dan berada di `/student/lessons`; Lesson Workspace tetap terpisah di `/student/lessons/[topicId]`.
- Satu modul aktif ditampilkan sebagai **satu pulau**. Siswa hanya melihat pulau untuk modul yang sedang aktif/ditugaskan; jangan menampilkan semua pulau modul sekaligus. Contoh: Begin to Scratch = Scratch Forest.
- Setiap modul memiliki pulau, tema, dan jalur node sendiri. Begin to Scratch memiliki tepat **16 node/topik** yang tersambung dalam satu jalur petualangan berkelok.
- Gaya visual pulau dan node: **flat-shaded low-poly**, ringan, colorful, bright fantasy adventure, ramah anak, dan tetap mengikuti empat tema gemstone. Hindari aset 3D berat dan dark fantasy.
- Status node: **Locked**, **Available**, **In Progress**, dan **Completed**. Node Locked tidak dapat dibuka siswa. Node Available/In Progress/Completed dapat dibuka sesuai akses; materi yang sudah selesai tetap dapat dikunjungi ulang.
- Tutor secara eksplisit membuka topik melalui tindakan **Buka Topik Ini** pada kelas/topik yang relevan. Membuat jadwal atau sekadar melewati waktu pertemuan tidak boleh dianggap sebagai persetujuan pembukaan topik. Pembukaan topik tidak otomatis membuka node berikutnya.
- Membuka topik dan menyelesaikan topik adalah dua keadaan berbeda. Progres hanya berasal dari data Lesson Engine server-side; jangan membuat progres palsu atau menyimpan status otoritatif di browser.
- Lesson Workspace menangani Brief, Materials, Practice, Check, Challenge opsional, dan Submission. Quiz formal baru tersedia setelah laporan sesi Tutor dikirim, memiliki maksimal dua percobaan, dan nilai terbaik digunakan di Parent Hub.
- **Final Boss / Ujian Modul** menjadi terbuka otomatis setelah seluruh 16 node/topik modul benar-benar berstatus Completed. Tidak ada tombol unlock manual dari Tutor/Admin dan tidak boleh terbuka hanya karena seluruh topik sekadar Available atau In Progress.
- Server wajib memverifikasi student session, module assignment, topic release, dan ownership. Jangan menambah tabel/migrasi atau mengubah data Supabase tanpa persetujuan operasional terpisah.


### Quest Map implementation checkpoint — 2026-12-07

- `/student/lessons` now renders a single Scratch Forest island with a connected winding path and 16 topic nodes; the former generic lesson-card list is removed.
- Node states are derived server-side from explicit release events and the existing Lesson Engine progress: Locked, Available, In Progress, Completed. Completed topics remain clickable for review.
- Tutor class page now provides **Buka Topik Ini** per class attendee. The same-origin protected route verifies Tutor ownership of the meeting, attendee membership, published Begin to Scratch topic, active module, and active student-module assignment before inserting an idempotent `meeting` release event.
- Past meeting time alone no longer releases a topic. Only explicit Tutor events (`release_source='meeting'`, `source_ref='tutor:<meetingId>'`) unlock nodes. Historical meeting-time auto-release rows without the `tutor:` marker are ignored.
- Final Boss status is computed automatically only when exactly 16 nodes are all Completed. A topic is Completed only after its required lesson stages (Brief, Materials, Practice, Check, Submission) are complete, a complete Tutor report is submitted, and both allowed Quiz attempts have been consumed. The Final Boss assessment page/attempt flow is not yet connected to the Quest Map and remains a follow-up.
- Added unit tests for node-state and Final Boss gate rules, plus API route tests for explicit Tutor release. **Tests/build/CI have not been run** in this slice; no deployment was attempted because of the Vercel quota.
- No Supabase schema/data migration, Auth/MPIN change, `main` change, or Production change.


## 2026-12-07 — Admin User Management design decision

The Admin workspace's current **Siswa** tab is to be redesigned as **Pengguna**. The tab will provide two management areas: **Kelola Siswa** and **Kelola Tutor**. User creation/editing should use focused dialogs; roster browsing and assignment management should use a page or spacious panel rather than forcing complex workflows into small modals.

### Tutor assignment model (subject-scoped)
- A student has at most one assigned Tutor **per subject**.
- A Tutor may be assigned to many students for the same subject.
- Today, only Coding exists, so each student currently has one Coding Tutor.
- The model must support future subjects (for example Mathematics or English), allowing the same student to have different Tutors for different subjects.
- Assignment identity is the student + subject relationship; do not model a global one-student/one-tutor restriction that would block future subjects.
- Tutor access must be enforced server-side and by the applicable database/RLS policies, scoped to the assigned student and subject.

### Module assignment model
- A student may be assigned multiple learning modules.
- Every student has an independent module enrollment list. Each enrolled module has its own **Active** or **Paused** status; multiple modules may be Active at the same time.
- Pausing or activating one module must never change another module. Paused modules remain visible on the Student dashboard as locked destinations.
- Admin and authorized Tutor actions manage each module status independently. Each supported active module opens its own learning destination; the current Scratch Forest Quest Map is specifically for Begin to Scratch.
- These are approved product/architecture decisions. They are not a claim that the Admin UI, schema, or assignment workflows have been implemented. No build, test, deployment, or Supabase mutation is authorized by this documentation entry.


## 2026-12-07 — Admin User Management read-only audit

- Read-only audit of `preview` source and live Supabase project confirms the current Admin Siswa page only lists students and links to MPIN management; there is no Tutor management or user creation/edit flow. Tutor assignment currently lives under Operasional.
- Live `tutor_student_assignments` has no subject field and a unique active-per-student index, so it cannot support future multiple Tutors per Student across different subjects. Existing database trigger validates Tutor/Student roles.
- `student_modules` supports `active | paused` but does not enforce one active module per student. Read-only snapshot: 5 students currently have two active module rows. No records were changed; reconciliation is required before enforcing the new invariant.
- Quest Map source is still specialized to Begin to Scratch module ID 11 and does not yet display all paused assigned modules as locked destinations.
- Full findings, current RLS/schema evidence, risks, and implementation sequence: [docs/ADMIN_USER_MANAGEMENT_AUDIT_2026-12-07.md](docs/ADMIN_USER_MANAGEMENT_AUDIT_2026-12-07.md).
- Audit only: no application code, database, Auth, MPIN, Vercel, `main`, or Production changes. No build, tests, CI, or deployment were run.

## 2026-12-07 — Admin Pengguna initial implementation

- Admin sidebar now labels the user area **Pengguna** and routes to `/admin/users`; the Admin Overview student metric also opens Pengguna.
- Added the Pengguna landing page with separate entry points for **Kelola Siswa** (existing `/admin/students` list and MPIN link preserved) and **Kelola Tutor** (`/admin/users/tutors`).
- Added a server-guarded Tutor roster using the existing assignment read helper. It shows each Tutor and currently active assigned students, with a link to the existing Tutor Assignment workspace. No MPIN fields or credentials are exposed.
- This is the first information-architecture/read-only roster slice only. Create/edit accounts, subject-scoped assignments, module assignment management, and paused-module Quest Map cards are not implemented yet. Existing global Tutor assignment schema is not represented as multi-subject support.
- No Supabase schema/data/Auth/MPIN changes. No build, tests, CI, or deployment were run, as requested. Continue implementation in `preview` only.

## 2026-12-07 — Read-only rekonsiliasi modul aktif
- Pemeriksaan terbaru menemukan 5 siswa dengan masing-masing 2 baris `student_modules` berstatus `active`: Farras Fauzan, Hami, Nazmi, Sarah Maisha, dan Zaky.
- Pasangan modul dan tanggal penugasan dicatat di `docs/STUDENT_ACTIVE_MODULE_RECONCILIATION_2026-12-07.md`.
- `modules.is_active` bernilai true untuk seluruh modul tersebut; ini adalah status publikasi global, bukan status penugasan siswa. Tidak ditemukan baris `paused` untuk kelima siswa dalam hasil pemeriksaan.
- Belum ada keputusan modul mana yang harus tetap Active. Jangan otomatis memilih berdasarkan tanggal penugasan atau mengubah data sebelum persetujuan pemilik.
- Pemeriksaan hanya SELECT; tidak ada perubahan Supabase/Auth/MPIN. Tanpa build, test, CI, atau deploy.

## 16. Admin — Edit Data Siswa dan Assignment Modul (2026-12-07)

- Admin dapat membuka **Edit Data** dari daftar Kelola Siswa untuk mengubah nama, kelas/jenjang, dan nomor WhatsApp siswa.
- Admin dapat memilih satu modul aktif. Modul lain yang sudah ditugaskan dipertahankan dengan status `paused`; modul yang dipilih menjadi `active`.
- Modul yang tersedia pada editor dibatasi pada modul yang dipublikasikan (`modules.is_active = true`). MPIN tetap dikelola melalui halaman terpisah dan tidak disentuh oleh editor ini.
- Semua operasi tulis berada di Route Handler server-side dengan pemeriksaan Admin dan same-origin. Tidak ada perubahan Supabase schema/migration, Auth, MPIN, atau data live yang dilakukan oleh implementasi kode ini.
- Source telah ditambahkan ke `preview`. Build, tests, CI, browser verification, dan deployment belum dijalankan; jangan anggap fitur siap produksi sebelum pemeriksaan tersebut lulus.


## 2026-12-07 — Admin: kunci semua modul siswa

- Editor siswa kini menyediakan pilihan **Tidak ada modul aktif · Semua terkunci**. Admin dapat mengosongkan modul aktif sehingga seluruh assignment siswa diubah menjadi `paused`; baris assignment dan riwayatnya tidak dihapus.
- Endpoint Admin POST menerima aksi eksplisit `deactivateAll: true`, tetap dilindungi `requireAdmin()` dan pemeriksaan same-origin. Aksi ini hanya memperbarui `student_modules.status`; tidak mengubah akun/Auth, profil, MPIN, atau publikasi global `modules.is_active`.
- Siswa tanpa assignment modul berstatus Active tidak memperoleh akses materi yang mensyaratkan assignment Active. Admin dapat mengaktifkan kembali modul dari editor kapan saja.
- Ini adalah kemampuan UI/kode; belum diterapkan ke data siswa mana pun. Tidak ada mutasi Supabase, deployment, atau perubahan Production.


## 2026-12-08 — Workspace action button color consistency
- Standardized primary action buttons across Admin, Tutor, and Student to use the active gemstone's stronger accent color with white text, matching the Student workspace's visual hierarchy.
- Secondary actions use the theme tint with the stronger accent for text; selected schedule days remain softly tinted rather than becoming solid primary buttons.
- Hover and reduced-motion behavior are consistent. The four gemstone palettes, Dark Mode palette, button actions, and application data behavior are unchanged.
- Implemented in `src/app/globals.css` on `preview`. CI and Preview visual verification are pending; no Production, Supabase, Auth, MPIN, or `main` changes.


## 2026-12-08 — Scratch Forest Final Boss connection
- Connected the automatically unlocked Final Boss gate on the 16-node Scratch Forest map to the module exam.
- The exam reads the existing 20-question Begin to Scratch assessment and stores up to two attempts in the existing `module_assessment_attempts` table. Correct answers remain server-side; the browser receives question text and four options only.
- Access is rechecked server-side against the authenticated Student, active Begin to Scratch assignment, and genuine completion of all 16 topics. No manual unlock, schema migration, seed change, or live data mutation is part of this code change.
- Quest Map artwork remains SVG/flat-shaded low-poly. Removed per-node backdrop blur to reduce rendering cost; no heavy image assets or continuous animation added.
- This closes the Scratch Forest map-to-Final-Boss navigation slice. Runtime QA for the 106 actual Scratch project cases remains a separate Stage 3 acceptance gate.


## 2026-12-08 — Enrollment modul per siswa (aturan terbaru)

- Setiap siswa memiliki daftar enrollment modul masing-masing; modul yang dipublikasikan dapat di-enroll secara terpisah untuk setiap siswa.
- Setiap modul memiliki status **Aktif** atau **Pause** secara independen. Mengaktifkan atau me-pause satu modul tidak mengubah status modul lain.
- Admin mengelola daftar modul melalui Edit Data Siswa. Tutor dapat mengelola modul siswa bimbingan aktif melalui ruang kelas; server memverifikasi role dan hubungan Tutor-siswa.
- Modul yang belum di-enroll dapat ditambahkan melalui tindakan **Enroll & Aktifkan**. Pause mempertahankan baris enrollment dan riwayat.
- Aturan ini menggantikan catatan lama yang menyatakan hanya satu modul aktif per siswa. Tidak ada perubahan schema, migration, Auth, MPIN, atau data Supabase.


## 2026-12-08 — Dashboard siswa: daftar enrollment modul

- Dashboard student (`/student`) sekarang membaca daftar `student_modules` milik siswa yang sedang login dan menampilkan setiap enrollment sebagai kartu **Modul Saya**.
- Status **Aktif** dan **Pause** ditampilkan per modul; modul Pause tetap terlihat dengan keterangan materi terkunci. Siswa tanpa enrollment melihat empty state yang jelas.
- Modul Begin to Scratch yang Aktif menyediakan tautan ke Quest Map. Modul lain tetap ditampilkan tanpa diarahkan keliru ke peta Scratch yang saat ini khusus Begin to Scratch.
- Data diambil server-side setelah autentikasi siswa, dibatasi berdasarkan `student_id`, dan tidak menggunakan data contoh atau fallback. Tidak ada perubahan database, Auth, MPIN, `main`, atau Production.
- Tombol pengelolaan modul Admin diperjelas: **Aktifkan/Enroll** memakai warna Primary gemstone, sedangkan **Pause** memakai gaya Secondary/tint; label status mendapat pembeda visual yang konsisten dengan token tema.


## 2026-12-08 — Modul Saya di tab Quest Map

- Daftar enrollment dipindahkan dari Beranda ke tab **Quest Map**.
- Setiap kartu modul menampilkan status Aktif/Pause, progress bar, jumlah topik selesai, dan total topik.
- Klik kartu membuka modal detail yang memuat seluruh topik terbit pada modul tersebut, termasuk topik yang belum dibuka, sedang dikerjakan, dan selesai.
- Topik yang sudah selesai tetap terlihat dan dapat dibuka kembali untuk Begin to Scratch jika modul aktif. Topik yang belum dibuka ditampilkan sebagai terkunci; modul Pause tetap mempertahankan daftar dan progres historis.
- Progress dihitung per modul dari data progress siswa yang tersimpan; tidak ada perubahan database atau data enrollment.


## 2026-12-08 — Pemisahan modal Quest Map dan Modul Saya

- Tab **Quest Map** kini menampilkan dua launcher terpisah: **Buka Quest Map** dan **Modul Saya**.
- Quest Map dibuka dalam modal tersendiri. Pemilih modul menampilkan enrollment siswa; peta dan progres mengikuti modul yang dipilih, termasuk modul Pause (hanya lihat, tidak dapat membuka topik).
- Scratch Forest menggunakan status 16 node dan Final Boss dari Quest Map Begin to Scratch yang sudah ada. Modul lain menampilkan jalur pulau berdasarkan topik terbit dan progres enrollment masing-masing; navigasi materi tetap dibatasi pada rute Lesson Engine yang sudah tersedia.
- Modul Saya dibuka dalam modal terpisah yang memuat kartu enrollment, status Aktif/Pause, dan progress bar. Memilih kartu membuka modal daftar seluruh topik terbit; tombol kembali mengembalikan ke daftar modul.
- Tidak ada perubahan database, enrollment, Auth, MPIN, atau Production. Perubahan kode hanya pada branch `preview`; build, test, dan deploy tidak dijalankan sesuai permintaan.


## 2026-12-08 — Quest Map langsung tampil pada tab

- Saat siswa memilih tab **Quest Map**, peta petualangan langsung dirender di halaman; tidak ada tombol pembuka atau modal Quest Map.
- Pemilih modul berada di bagian atas peta. Pulau, jalur, node, status, dan progres mengikuti modul yang dipilih.
- **Modul Saya** tetap menjadi panel terpisah di bawah peta pada halaman yang sama. Kartu enrollment menampilkan status Aktif/Pause dan progres; memilih kartu membuka/tutup daftar topik secara inline, bukan modal.
- Perilaku akses topik, status node, dan Final Boss tetap mengikuti aturan Lesson Engine yang sudah ada. Tidak ada perubahan database, enrollment, Auth, MPIN, atau Production.


## 2026-12-08 — Quest Map Archipelago: 16 pulau low-poly

- Quest Map menggunakan konsep **kepulauan**: satu topik direpresentasikan oleh satu pulau diorama isometrik kecil, bukan satu pulau besar dengan 16 kartu/node di atasnya.
- Hingga 16 pulau ditata dalam jalur berkelok yang tersambung di atas laut turquoise. Setiap pulau memiliki alas tebal berlapis, permukaan bioma, dan siluet lingkungan low-poly flat-shaded.
- Ilustrasi dibangun dari SVG sederhana (poligon dan bidang warna solid), tanpa tekstur foto, model 3D, blur berat, atau animasi terus-menerus agar ringan.
- Status node tetap berasal dari data Lesson Engine; status terkunci/tersedia/berjalan/selesai hanya mengubah penanda dan keterbacaan pulau, bukan aturan akses.
- Modul Saya tetap panel terpisah di bawah Quest Map. Pemilih modul mengubah jumlah pulau mengikuti topik terbit modul tersebut. Final Boss tetap mengikuti aturan unlock yang sudah ada untuk Begin to Scratch.
- Implementasi pada `preview`; tidak ada perubahan database, enrollment, Auth, MPIN, `main`, atau Production. Build/deploy manual tidak dijalankan dalam perubahan ini.


## 2026-12-08 — Quest Map: pirate archipelago visual refinement

- Tata letak 16 pulau diperbarui menjadi komposisi kepulauan yang lebih organik dan tidak berupa grid/serpentine kaku; koordinat, skala, dan kemiringan pulau divariasikan secara terkontrol.
- Jalur antar pulau dibuat melengkung mengikuti komposisi kepulauan. Laut mendapat lapisan warna, kontur arus, dan bingkai peta petualangan.
- Ilustrasi pulau diperkuat dengan alas tebal, sisi tebing berlapis, bidang permukaan poligonal, facet pencahayaan, dan bayangan jatuh yang tegas.
- Tetap menggunakan SVG/CSS ringan tanpa model 3D runtime, tekstur foto, atau animasi kontinu. Status, urutan topik, navigasi, dan aturan Final Boss tidak diubah.
- Implementasi hanya pada branch `preview`; tidak ada perubahan Supabase, Auth, MPIN, `main`, atau Production.


## 2026-12-08 — Quest Map flat-shaded low-poly art correction

- Replaced the simplified diamond island drawing with consistent isometric diorama platforms: rounded polygon top surface, thick two-face cliff base, distinct soil layers, directional facet lighting, and crisp polygon terrain props.
- Biome silhouettes now use solid-color polygon facets (forest, desert/cactus, rocky peaks, tropical water, sandstone mesas, snow, volcano, and ruins). This is flat-shaded low-poly geometry, not pixel art, pixel texture, or a flat 2D icon.
- Kept the 16-island organic archipelago, curved dotted route, topic order/status, module selector, and separate Modul Saya panel. No learning access, enrollment, or Final Boss logic changed.
- SVG/CSS only; no raster art, 3D runtime, heavy texture, or continuous animation. Branch: preview only.


## Admin Overview — tindakan cepat jadwal (2026-12-10)

- Kartu kelas hari ini pada Overview menyediakan tautan Masuk ke link pertemuan yang tersimpan, Buka topik pada editor materi Admin, serta Edit dan Hapus untuk sesi yang masih Terjadwal dan belum memiliki presensi.
- Hapus menggunakan endpoint Admin yang sudah ada dan mengarsipkan jadwal (soft delete); sesi final atau yang sudah memiliki presensi tetap terkunci.
- Edit membuka kalender pada bulan terkait dan langsung membuka formulir jadwal yang dipilih.
- Tombol Masuk dan Buka topik ditampilkan nonaktif bila link/topik belum ditetapkan. Implementasi berada di branch preview; tidak mengubah Supabase, Auth, MPIN, main, atau Production.


## 2026-12-10 — Tutor dashboard schedule actions
- Added direct **Masuk**, **Buka topik**, **Edit**, and **Hapus** actions to today's Tutor schedule cards. The topic viewer is restricted to the Tutor who owns the meeting and sanitizes lesson content so the formal Quiz payload/answer keys are not exposed.
- Tutor edit is limited to class title, date/time, duration, meeting URL, and selected topic. Tutor assignment and attendee list remain unchanged. Database RPCs enforce ownership, scheduled status, no recorded attendance, and optimistic version checks; deletion is a soft archive.
- **Buka topik** batch-releases the selected node to eligible students with an active assignment for the meeting's module enrolled in that Tutor-owned class, then opens the sanitized topic viewer. Release events are idempotent and do not mark progress complete; the class room keeps its per-student release control.
- Tutor schedule migration `supabase/migrations/20261210145622_tutor_schedule_crud.sql` is the filename recorded in the approved Supabase project's migration history and is applied there. Tutor API/UI acceptance, latest CI, and the latest Preview deployment must still be verified against the current `preview` HEAD. No `main` or Production change.
- Details: `docs/TUTOR_SCHEDULE_ACTIONS.md`.


## 2026-12-10 — Admin weekly group schedule series
- Admin can create 2–52 weekly sessions for one Tutor and a shared group of 1–20 students; count 1 keeps single-session creation. Each session is its own meeting row and retains independent attendance/report state.
- The additive migration `supabase/migrations/20261210164844_admin_weekly_group_series.sql` is applied to the approved existing Supabase project after explicit owner approval. No new table was introduced; existing `meetings` and `meeting_students` are reused.
- Post-apply verification confirmed both RPCs exist, authenticated execution is granted, and anonymous execution is denied. The Supabase advisor scan also surfaced existing unrelated findings; no unrelated advisor finding was changed.
- Latest CI and Preview/browser acceptance remain pending. `main`, Production, and existing meeting data were not changed.
- Details: `docs/SCHEDULE_MANAGEMENT.md`.


## 2026-12-11 — Tutor schedule workspace
- Added a dedicated **Jadwal** item to the Tutor sidebar and the route `/tutor/schedule` for upcoming classes, so Tutors can inspect future meetings instead of only today's agenda on Dashboard.
- Schedule results are scoped to the authenticated Tutor's own `teacher_id`, include today onward, exclude archived/cancelled sessions, and show each meeting's students, date/time in WIB, duration, and the existing meeting/topic/edit/archive actions where applicable.
- No schema, Supabase data, Auth, MPIN, `main`, or Production changes. Preview browser acceptance and CI remain pending.


## 2026-12-11 — Tutor Dashboard mobile schedule cards
- Refined only the Jadwal kelas hari ini cards for small screens: time and class details remain side by side, while status and actions move into a full-width action area below.
- Meeting actions and report links use a compact two-column touch-friendly grid, collapsing to one column on very narrow screens. Long titles and button labels wrap without horizontal overflow.
- The Siswa yang perlu dinilai list and all schedule/report behavior remain unchanged. CSS-only presentation change; no Supabase, Auth, MPIN, main, or Production changes.


## 2026-12-11 — Tutor Dashboard mobile card consistency
- Applied the same compact mobile card geometry to both **Jadwal kelas hari ini** and **Siswa yang perlu dinilai**: time/date at left, student/class details beside it, and status/actions in a full-width row below.
- Buttons and report links use a two-column touch-friendly grid, with a one-column fallback below 340px. Long labels wrap to avoid horizontal overflow.
- Only dashboard CSS changed; each section retains its own actions and content. No Supabase data/schema, Auth, MPIN, `main`, or Production changes. Preview visual verification remains pending.


## 2026-12-11 — Tutor schedule Preview acceptance checklist
- Added `docs/TUTOR_SCHEDULE_TEST_CHECKLIST.md` covering dashboard/mobile layout, Tutor Jadwal filtering, meeting actions, report ownership, API authorization, and safe test boundaries.
- Execute only after one permitted Preview build is READY; no `main` or Production deployment and no unrelated Supabase data cleanup.

## 2026-12-11 — Logout on mobile workspaces

- Admin, Tutor, and Student workspace logout controls remain accessible on screens up to 760px wide.
- The existing logout button is shown as a compact floating control above the fixed bottom navigation; the same session endpoint, role redirect, error handling, and desktop sidebar placement are retained.
- CSS-only presentation change. No Auth/session logic, Supabase data/schema, MPIN, `main`, or Production changes. Git pushes automatically created Preview deployment attempts; they were cancelled before completion at the owner's request, so no successful build or deployment was produced.


## 2026-12-11 — Module enrollment access correction
- Tutor enrollment requests now include the class/meeting ID and are authorized against the authenticated staff role, the meeting owner (for Tutor), and the student's attendee row. This replaces the overly restrictive global Tutor–Student assignment check for a student already present in the Tutor's own class.
- Admin enrollment remains available from **Admin → Siswa → Edit Data Siswa** and uses the existing Admin-only student API.
- Both paths continue to use `student_modules`; each module's Active/Paused status remains independent. No schema, Supabase data, Auth, MPIN, `main`, or Production changes.
- GitHub CI and Preview deployment checks are pending; no manual build or deployment was requested or run.


## 2026-12-11 — Admin account creation and recoverable credentials (Preview source)
- Added Admin-only **Tambah Siswa** and **Tambah Tutor** pages and API routes. Student creation creates a dedicated Auth identity, profile, student row, and encrypted v5 MPIN envelope; Tutor creation creates an Auth identity/profile and encrypted password envelope.
- Student MPIN reveal/update continues through the existing v5 Admin endpoints. Tutor passwords use a separate AES-256-GCM envelope with Tutor-bound AAD, server-side KEK keyring, no-store responses, Admin-only RPC authorization, and secret-free reveal/update audit events.
- Added Tutor Admin controls to reveal a stored password for 15 seconds or replace it. Replacing a legacy Tutor password establishes a new recoverable encrypted credential; existing Supabase Auth passwords cannot be read back.
- Added source migration `20261211170000_tutor_password_v1.sql`. It has **not** been applied to Supabase. Student creation remains gated by both MPIN v5 flags; Tutor creation/credential management is gated by `TUTOR_PASSWORD_V1_ENABLED=true`.
- Before enabling these flows, review and explicitly approve the Preview database migration and configure the server-only MPIN KEK keyring/active key ID and the Tutor password feature flag. No Supabase migration was applied, no account was created, and no existing account or production setting was changed.


## 2026-12-11 — Quest Map enrollment-aware routing (Preview, in progress)
- Student Quest Map now derives its selected map nodes from the student's active module enrollment rather than querying only the fixed Begin to Scratch module ID. The map and Modul Saya panel allow navigation for any active enrolled module with an explicitly Tutor-released topic.
- Student topic release validation now resolves the topic's actual module, then requires that module to be active, the student to have an active enrollment, and an explicit Tutor meeting release event. Legacy helper defaults remain compatible with Begin to Scratch callers.
- Tutor dashboard/class reporting no longer hardcodes module ID 11. Tutor report detail validates that the published topic belongs to the meeting's actual module. Release API continues to verify the meeting-owned published topic and each attendee's active module enrollment.
- Important remaining work: Admin scheduling still needs a supported way to attach an existing meeting to an enrolled module and published topic. Existing meetings with NULL `module_id`/`topic_id` remain unchanged and cannot release a topic until Admin explicitly associates them. Do not bulk-update meetings or create release events automatically.
- Final Boss remains scoped to Begin to Scratch because other modules do not yet have an assessment mapping. Admin curriculum management and additional module-specific quiz/final assessment flows require a separate module-aware pass.
- Changes are on `preview` only. No Supabase data/schema, Auth accounts, `main`, Production, or Vercel deployment was changed. GitHub CI run 48737430040 is pending at this handoff.


## 2026-12-11 — Quest Map module-aware follow-through (Preview)
- Quest Map now uses the selected student's active module enrollment rather than assuming module ID 11. Student topic pages, progress/submission gates, and Quiz access resolve the topic's actual module and require an active student assignment plus an explicit Tutor release event.
- Tutor class and report flows resolve the module through the meeting's published topic_id, verify the module is active, and require each student to have an active student_modules enrollment. Tutor release history is scoped to the current meeting reference so a release from a different class does not appear as released here.
- Admin schedule already offered a published-topic selector, but the database did not populate meetings.module_id from the selected topic. Added migration 20261211190000_sync_meeting_module_from_topic.sql: a private trigger derives module_id on insert/update of topic_id/module_id, rejects unpublished topics or inactive modules, and keeps the topic/module pair consistent for single and weekly schedules.
- Existing meetings are not bulk-modified. Admin can edit a scheduled meeting and choose its published topic; saving the schedule will cause the trigger to populate the module relation. Meetings with no topic remain unlinked until Admin explicitly selects one.
- CI now includes a disposable PostgreSQL smoke test for module derivation on insert/update and rejection of inactive-module topics. The migration is committed to Preview but has NOT been applied to the shared Supabase project.
- Final Boss remains limited to Begin to Scratch because additional modules do not yet have their own assessment mapping. No main, Production, deployment, live DB data, or Auth accounts were changed.


## Scheduled lesson preview behavior

- Admin's schedule **Buka topik** action opens the selected topic in the Admin lesson editor in a new browser tab.
- Tutor's schedule **Buka topik** action opens the selected class material in a new tab and independently requests the existing Tutor topic-release action for the enrolled students. Opening the material and releasing student access remain distinct effects; student access is still enforced by the server-side release event.


## 2026-12-11 — Keputusan akses berulang Quest Map dan alur Buka Topik

Keputusan pemilik proyek untuk alur rilis topik Admin/Tutor dan akses siswa:

- Tombol **Buka Topik** pada jadwal Admin maupun Tutor harus menjalankan dua hasil dalam satu interaksi: membuka materi/topik yang dipilih di tab browser baru untuk Admin/Tutor, sekaligus meminta server merilis topik kepada siswa yang memenuhi syarat pada jadwal tersebut.
- Membuka materi untuk Admin/Tutor bukan rilis siswa. Rilis harus tercatat melalui operasi server terotorisasi dan tervalidasi terhadap jadwal, topik terpublikasi, modul aktif, peserta kelas, serta enrollment aktif siswa.
- Jika rilis berhasil, node topik menjadi **Unlocked** di Quest Map siswa. Topik yang sudah Unlocked dapat dibuka dan dipelajari berkali-kali; akses tidak kedaluwarsa atau terkunci kembali karena siswa membuka, meninggalkan, atau mengunjungi ulang halaman.
- Status akses dan status belajar berbeda: **Locked → Unlocked → In Progress → Completed**. Membuka topik tidak otomatis menyelesaikan tahap belajar; progres disimpan terpisah dan siswa dapat melanjutkan dari progres terakhir.
- Status **Completed** hanya ditentukan oleh persyaratan penyelesaian Lesson Engine, bukan jumlah kunjungan atau tindakan membuka materi.
- Klik berulang harus idempoten dan tidak membuat event rilis duplikat. Jika rilis gagal, UI harus menyatakan kegagalan secara jelas.
- Untuk performa, gunakan satu operasi rilis server yang ringan dengan query terarah; jangan melakukan polling terus-menerus. Quest Map memuat atau memperbarui status saat dibuka atau diminta refresh.
- **Status implementasi (2026-12-11):** alur Admin + Tutor, rilis untuk peserta dengan enrollment aktif, materi tab baru, identitas rilis idempoten yang kompatibel dengan event Tutor lama, serta akses berulang siswa sudah diterapkan di `preview`. Typecheck, unit test, production build, E2E CI, dan migration smoke seluruhnya lulus. Penerimaan browser pada deployment Preview terbaru masih menunggu izin deployment; belum ada perubahan `main`, Production, atau Supabase live untuk pekerjaan ini. Catatan perilaku lama yang menyatakan Admin hanya membuka editor adalah status historis, bukan spesifikasi akhir.


## Admin curriculum deletion policy (Preview)
- Admin may request deletion of a topic or module only after an explicit confirmation.
- If a topic has any learning, release, submission, quiz, report, review, or meeting references, the server archives it (topics.status = archived) instead of deleting it. Only unreferenced topics may be permanently deleted.
- If a module has topics, enrollments, student assignments, meetings, certificates, assessment records, or unlock records, the server archives it (modules.is_active = false) instead of deleting it. Only empty and unreferenced modules may be permanently deleted.
- All checks and writes are server-side and Admin-authorized. Client-side button visibility is not a security boundary.
- Current implementation is on preview; CI and browser acceptance are pending. No live database rows, main, Production, or deployment were changed.


## Quest Map — tampilan kartu topik (2026-12-11)
- Tampilan island map, jalur penghubung, dan ilustrasi pulau diganti dengan daftar kartu topik biasa yang responsif.
- Kartu mempertahankan nomor, judul, dan status Locked/Terbuka/Sedang dikerjakan/Selesai. Hanya topik yang sudah mendapat akses pada modul aktif yang dapat dibuka.
- Topik yang sudah terbuka tetap dapat dikunjungi berulang kali; perubahan ini hanya presentasi UI dan tidak mengubah aturan akses, progres, enrollment, atau penyimpanan data.
- Final Boss tetap muncul sebagai kartu terpisah dan hanya dapat dimulai ketika syarat pembukaannya terpenuhi.
- Memo: CI run `48768484640` lulus TypeScript, unit tests, production build, Playwright E2E, dan PostgreSQL migration smoke. Pengujian Admin browser Preview untuk fitur hapus/arsip masih menunggu.


## Student module enrollment rule

Each student can have at most **one active learning module** at a time. Other assigned modules remain enrolled as **paused**; their progress is preserved and they can be activated again later. Admin and Tutor activation uses one atomic server-side operation that pauses the previous active module before enabling the selected module. A database partial unique index protects the rule against concurrent or out-of-band writes.


## 2026-12-12 — Student welcome hero gradient
- Student dashboard welcome panel uses a dedicated two-color gradient: Light Mode transitions from the existing blue `#4B91F7` to navy `#172554`; Dark Mode transitions from the existing purple `#8B70D8` to deep purple `#241638`.
- The gradient applies only to the welcome hero containing “BITS2BYTES · AREA SISWA”, the student greeting, and its supporting description. Text remains white/high-contrast; the hero action remains a white button.
- This is a presentation-only CSS change. It does not alter theme selection, student data, navigation, or learning progress.
- Implemented on `preview`; Production and Supabase are untouched.


## 2026-12-12 — PlayHub-inspired workspace visual language
- The supplied PlayHub screenshot is the visual reference for the shared Bits2Bytes workspace presentation: pale blue/light or deep violet/dark canvas, white/layered surfaces, rounded cards, restrained soft shadows, subtle translucent header treatment, blue/violet gradient primary actions, yellow secondary highlights, and compact line icons.
- Applied a shared CSS presentation layer to Admin, Tutor, and Student shells: sidebar/topbar surfaces, active navigation treatment, icon containers, content width/spacing, card radii/shadows, button shape/hover feedback, and Student welcome hero framing.
- Preserve each role's existing information architecture, navigation, authorization, content, and workflows. The screenshot's right-side widgets, game artwork, tournament cards, and promotional banners are not copied as they do not represent Bits2Bytes data.
- Parent Hub remains the existing /student/parent-hub area within the Student workspace; it inherits the shared Student shell rather than introducing a separate Parent application.
- Transparency is limited to subtle topbar/surface layering with backdrop blur; avoid glass effects that reduce readability. Use existing content and imagery only; do not add decorative fake metrics or placeholder panels.
- Presentation-only CSS on preview; no database, Auth, MPIN, role, learning-flow, main, or Production changes.


## 2026-12-12 — Student hero gradient endpoint correction
- Root cause: a legacy generic Student hero rule still used the theme Secondary token as the gradient endpoint, which is yellow. The earlier mode-specific override was not the final/strongest cascade rule.
- Added a final, higher-specificity Light/Dark hero override at the end of globals.css, explicitly locking Light to #4B91F7 → #172554 and Dark to #8B70D8 → #241638. It no longer references the Secondary token.
- Hero title/copy and the white CTA receive explicit high-contrast colors. Preview only; verify after the new deployment is READY.


## 2026-12-12 — Active repository and infrastructure status

- Active application repository: `soKrizpy/b2b-v6`; do not use `bits2bytes-v5` as the deployment source.
- Existing Vercel project: `bits2bytes`, linked to `soKrizpy/b2b-v6`. Preview tracks branch `preview`; Production tracks branch `main`.
- Latest observed Preview deployment: READY, commit `c757761449d95ae38fc7168a39405e1a31ac193d`; URL: https://bits2bytes-56hv4ooyy-sokrizpys-projects.vercel.app.
- Latest observed Production deployment: READY, commit `51958700d2478b6c8926bd007ac3374d198f533c`; existing domain remains https://bits2bytes.vercel.app.
- Both Preview and Production `NEXT_PUBLIC_SUPABASE_URL` values point to the approved existing project `https://enfqoofluceqrlcjemfu.supabase.co`. Existing public Supabase keys also identify that same project. Server secrets remain Vercel-managed and are not copied into Git or documentation.
- This repository/deployment alignment did not create a Supabase project, relink Vercel, change domains, execute migrations, or mutate database/Auth/MPIN data. Environment-variable inventory is not proof that every secret authenticates successfully; perform authenticated smoke tests before release acceptance.
- Test Preview first: https://bits2bytes-56hv4ooyy-sokrizpys-projects.vercel.app. Useful entry points: `/admin/login`, `/student/login`, and `/student` (requires a valid session).
- Documentation-only update. No source-code, Supabase, Auth, MPIN, or Production deployment change is intended.


## 2026-12-12 — Koreksi visual dashboard siswa (preview)

- Hero dashboard siswa dikunci pada gradasi biru-ke-navy untuk Light Mode (\`#4B91F7\` → \`#172554\`) dan ungu-ke-deep-purple untuk Dark Mode (\`#8B70D8\` → \`#241638\`); tidak mewarisi warna kuning dari token Secondary.
- Kartu **Progres Utama** menggunakan permukaan glass/transparan pada kedua mode, border putih lembut, backdrop blur, dan track progres transparan dengan indikator putih.
- Kontras teks hero dan panel progres dijaga tetap putih agar terbaca pada kedua mode.
- Perubahan hanya menyentuh CSS presentasi dashboard siswa dan dokumentasi. Tidak mengubah logika progres, enrollment, autentikasi, jadwal, maupun database/Supabase.
- Dikerjakan pada branch \`preview\`; \`main\` dan Production tidak disentuh. Validasi akhir dilakukan setelah Preview deployment tersedia.

### Student Lesson Slides (Preview)
- Student Lesson Workspace now uses a focused, one-step-per-screen slide layout inspired by modern guided-learning apps: compact topic header, visual stage progress, a single lesson card, and persistent Previous/Next actions.
- The six-stage workflow, per-stage completion rules, Tutor report/Quiz gate, repeat access, and existing progress APIs remain unchanged. This is a presentation-layer change; no database migration or Supabase data operation is included.
- Responsive styling keeps the learning card readable on mobile and desktop. Validate both light/dark appearance, long code samples, Check answers, Challenge skip, and project submission on Preview before acceptance.
- Staff topic preview (Admin/Tutor) now uses real slide navigation: only the active node is rendered, with Previous/Next controls and a progress track. This replaces the previous long page that displayed all curriculum nodes together. The preview remains read-only.

## 2026-12-13 — Laporan Tutor tidak bergantung pada pengumpulan proyek

- Tutor boleh menyimpan draft dan mengirim laporan sesi setelah melengkapi lima rating dan Catatan Tutor, meskipun siswa belum mengumpulkan proyek.
- Proyek siswa adalah portofolio/bukti hasil belajar untuk siswa dan orang tua di Parent Hub; pengumpulan proyek bukan kewajiban Tutor dan bukan prasyarat pengiriman laporan.
- UI Tutor tetap menampilkan bukti dan riwayat proyek jika tersedia. Jika belum ada, tampilkan keterangan bahwa proyek belum dikumpulkan dan bersifat opsional; jangan menonaktifkan tombol Kirim Laporan karenanya.
- API submit laporan tidak boleh menolak berdasarkan status submission/proyek. Validasi draft, lima rating, Catatan Tutor, autentikasi, kepemilikan sesi, dan penyimpanan laporan tetap berlaku.
- Gerbang Quiz Formal tetap terpisah dan tidak diubah: status proyek dan laporan yang sudah terkirim tetap dinilai sesuai aturan Lesson Engine yang berlaku. Perubahan ini tidak membuka Quiz otomatis.
- Tidak ada perubahan schema, data, Auth/MPIN, tabel proyek, ataupun deployment Production.

## 2026-12-13 — Beranda Tutor: laporan terkirim dan kelayakan penilaian

- Siswa hanya muncul pada daftar tindak lanjut Beranda Tutor selama laporan sesi belum berstatus `submitted`.
- Kartu jadwal kelas tetap terlihat sebagai agenda/riwayat hari ini, tetapi tombol Buat/Lanjutkan Laporan hanya ditampilkan untuk peserta yang laporannya belum terkirim. Jika seluruh peserta yang memenuhi syarat sudah terkirim, tampilkan status bahwa semua laporan peserta kelas tersebut telah terkirim.
- Draft tetap dapat dibuka melalui tombol Lanjutkan Laporan.
- Tombol laporan mensyaratkan jadwal memiliki topik yang sudah published, modul topik aktif dan konsisten dengan modul jadwal, serta siswa memiliki enrollment aktif pada modul tersebut. Pengumpulan proyek tidak menjadi syarat.
- Jika jadwal belum memiliki topik, Admin perlu menetapkan modul/topik yang sesuai sebelum laporan dapat dibuat. Pertemuan selesai saja belum cukup untuk menghubungkan laporan dengan capaian topik yang tepat.
- Tidak ada perubahan schema, data, Auth/MPIN, atau deployment Production.

## 2026-12-13 — Parent Hub: laporan sesi Tutor tidak bergantung pada topic release

- Parent Hub kini memuat laporan sesi berstatus `submitted` secara terpisah dari daftar topik Quest Map. Query laporan hanya dibatasi oleh identitas siswa dari sesi terverifikasi, status terkirim, dan `submitted_at`; laporan tidak lagi hilang hanya karena topic release event belum tercatat atau topiknya tidak sedang tampil di Quest Map.
- Bagian **Laporan Sesi Tutor** menampilkan materi/topik, tanggal pengiriman, lima rating, dan Catatan Tutor. Draft tetap tidak ditampilkan.
- Riwayat progres topik, Quiz, dan proyek tetap mengikuti aturan akses masing-masing; perubahan ini tidak membuka topik atau Quiz dan tidak mengubah data.
- Ditambahkan regresi test untuk laporan Joni saat daftar topik yang dirilis kosong, serta uji kegagalan query laporan.
- Perubahan source dan dokumentasi hanya di branch `preview`. Tidak ada migrasi/schema/data/Auth/MPIN/Supabase mutation, merge ke `main`, atau deploy Production.


## 2026-12-13 — Koreksi regresi unit test label login (preview)
- CI run #444 menemukan tiga assertion pada `src/app/page.test.ts` yang masih mengharapkan label **Staf** setelah UI publik diselaraskan menjadi **Tutor**.
- Assertion dan deskripsi test diperbarui ke label **Tutor**. Ini koreksi kontrak test, bukan perubahan alur autentikasi.
- Run #444: `migration-smoke` lulus; `validate` gagal pada unit test label lama; E2E masih berjalan saat catatan dibuat. CI baru pada commit dokumentasi/test berikutnya harus lulus seluruh job sebelum merge.


## 2026-12-13 — E2E akun dummy Joni dan screenshot responsif (preview)

- Alur authenticated Playwright kini memilih kartu laporan Tutor berdasarkan nama siswa **Joni**. Test gagal secara eksplisit jika kartu Joni tidak ditemukan; tidak lagi mengambil kartu pertama yang bisa milik siswa lain.
- Screenshot dashboard Siswa, Quest Map, Tutor, dan Admin dilampirkan pada Playwright HTML report untuk viewport desktop 1280px dan mobile 390px. Pemeriksaan juga memastikan tidak ada horizontal overflow pada viewport tersebut.
- GitHub Actions mengunggah HTML report dan folder hasil Playwright sebagai artifact selama 7 hari.
- Alur authenticated dapat mengubah progres, submission proyek, laporan/review, dan percobaan Quiz **akun dummy Joni saja**. Tidak boleh diarahkan ke siswa lain.
- Verifikasi CI untuk commit perubahan ini masih menunggu hasil run terbaru; screenshot bukan bukti lulus sebelum alur benar-benar dijalankan.


### Authenticated E2E — prasyarat Quest Map Joni

Authenticated E2E merilis topik melalui sesi Tutor sebelum Joni membuka Quest Map. Meeting dan student ID diambil dari kartu laporan Joni, lalu release dibatasi ke Joni saja. Test tidak boleh menggunakan release batch seluruh kelas atau membuat/mengubah jadwal dan enrollment untuk memaksa lulus. Lihat `docs/v6/TESTING_AND_E2E_POLICY.md`.


## Admin manual topic release

Admin can open any published topic within a student's active module from **Kelola Siswa → Buka Topik**. Each release is recorded with the Admin actor and a stable idempotency key. Tutor access remains meeting-scoped: Tutors can only release the topic attached to their own meeting for its enrolled participants. A release grants access only and never changes learning progress or completion. See [`docs/ADMIN_TOPIC_RELEASE.md`](docs/ADMIN_TOPIC_RELEASE.md).


## 2026-12-13 — Redaksi kredensial pada kegagalan E2E (preview)

- Alur login Tutor/Admin di Playwright kini menunggu hasil autentikasi atau pesan penolakan secara eksplisit, bukan menunggu redirect sampai timeout.
- Jika login ditolak atau timeout, kolom email dan kata sandi dikosongkan sebelum Playwright membuat screenshot/error context. Ini mencegah nilai input kredensial ikut tersimpan di artefak kegagalan berikutnya.
- CI #494 menunjukkan login Tutor berhasil, sedangkan login Admin ditolak oleh Supabase Auth dengan pesan kredensial tidak sesuai. Ini terjadi sebelum endpoint sesi staf dipanggil; bukan kegagalan routing role Admin.
- **Tindakan pemilik yang masih diperlukan:** rotasi kata sandi akun Admin yang dipakai E2E, perbarui GitHub Actions secret `E2E_ADMIN_PASSWORD`, dan hapus artefak `playwright-report-494` dari run Actions karena error context run tersebut memuat nilai input formulir.
- Tidak ada perubahan pada Auth, role, database, MPIN, `main`, atau Production.

## 2026-12-13 — Koreksi false negative E2E pada Admin membuka topik (preview)

- CI #496 membuktikan autentikasi Admin berhasil dan endpoint Admin mengembalikan pesan sukses. Snapshot halaman menunjukkan topik berubah menjadi **Sudah dibuka**, tombol menjadi **Terbuka** (disabled), dan pesan sukses tampil.
- Kegagalan terjadi karena locator Playwright memilih baris melalui teks tombol **Buka Topik**. Setelah klik berhasil, teks tombol berubah menjadi **Terbuka**, sehingga locator dinamis tidak lagi menemukan baris yang sama.
- Test kini mengambil `data-topic-id` sebelum klik, lalu mengunci locator pada ID tersebut. Assertion memeriksa status **Sudah dibuka** dan tombol **Terbuka** disabled.
- Ini memperbaiki test, bukan mengubah perilaku fitur Admin/Tutor atau akses siswa. Tidak ada perubahan API, schema/data Supabase, Auth/MPIN, `main`, maupun Production.
- Jalankan ulang E2E pada Preview dan verifikasi alur siswa Joni sebelum menyatakan seluruh CI lulus.

## 2026-12-14 — Stabilize Playwright runner image (preview)

- CI #498 failed before app build or Playwright execution: `npx playwright install --with-deps chromium` invoked apt on the `ubuntu-latest` Ubuntu 26.04 image, where the Microsoft package repository returned HTTP 403 and apt exited with code 100.
- This is runner-image/package-repository infrastructure failure, not an application or E2E assertion failure.
- Pin only the E2E job to `ubuntu-24.04`, a supported stable runner for Playwright dependency installation. Other CI jobs are unchanged.
- Re-run the full CI on Preview to verify dependency installation, app build, and E2E execution. No Supabase, Auth/MPIN, `main`, or Production changes.


## 2026-12-14 — Koreksi regex ID topik pada E2E Admin (preview)

- CI #500: `validate` dan `migration-smoke` lulus; instalasi Chromium pada Ubuntu 24.04 juga lulus. E2E berhenti pada assertion ID topik Admin.
- Nilai DOM `data-topic-id` yang terbaca adalah angka valid, tetapi pola regex sebelumnya memiliki escaping ganda sehingga mencari karakter backslash secara literal.
- Assertion diperbaiki menjadi pemeriksaan digit numerik yang benar. Locator tetap dikunci memakai `data-topic-id` agar stabil setelah tombol berubah dari **Buka Topik** menjadi **Terbuka**.
- Ini koreksi test saja; tidak mengubah fitur release, API, database/Supabase, Auth/MPIN, `main`, atau Production. Jalankan CI baru untuk memastikan seluruh alur E2E.


## 2026-12-14 — Perbaikan Admin topic release pada Student Workspace (preview)

- CI #504 memperlihatkan alur Admin berhasil membuka topik, tetapi akses langsung siswa ke `/student/lessons/[topicId]` berakhir 404.
- Akar masalah: `getReleasedBeginToScratchTopicIds()` hanya membaca `release_source = meeting`, sehingga event `admin_release` yang sudah disimpan Admin tidak ikut dianggap sebagai hak akses siswa. Ini menyebabkan perbedaan antara status di halaman Admin dan pemeriksaan akses Quest Map/Workspace.
- Pembaca akses kini menerima event `meeting` dan `admin_release` dengan prefix `source_ref` yang sesuai. Pemeriksaan enrollment aktif dan modul aktif tetap wajib; event Admin tidak memberi Tutor kewenangan membuka topik sembarang.
- Ditambahkan regresi unit test untuk daftar release dan akses langsung Workspace melalui Admin release. Tidak ada perubahan schema, data, Auth/MPIN, atau Supabase; tidak ada perubahan `main` maupun Production.
- CI #504: validate dan migration-smoke PASS; E2E FAIL pada akses Workspace setelah Admin release. CI baru pada commit perbaikan wajib membuktikan seluruh alur lintas-role.


## 2026-12-14 — E2E wajib membuktikan Admin release membuka Workspace Joni

- Skenario E2E sebelumnya dapat memakai `E2E_TOPIC_ID` walaupun topik itu sudah lebih dahulu dibuka Tutor. Dalam kondisi tersebut, test dapat melewati aksi Admin yang seharusnya diuji dan tidak membuktikan jalur `admin_release`.
- Test kini memilih topik yang masih terkunci; `E2E_TOPIC_ID` hanya menjadi preferensi jika topik tersebut memang masih terkunci. Klik Admin release diwajibkan dan status berubah diverifikasi.
- Setelah login Joni, test memeriksa tautan Quest Map untuk ID topik yang persis sama dengan hasil Admin release, lalu membuka Workspace melalui URL tersebut. Tidak ada fallback diam-diam ke topik lain.
- Perubahan hanya pada Playwright E2E dan dokumentasi di branch `preview`. Tidak menjalankan build, deploy, atau mutasi Supabase; tidak mengubah `main`, Production, Auth/MPIN, atau data siswa selain skenario E2E Joni yang sudah diizinkan.


## 2026-12-14 — Preview E2E tanpa build aplikasi

- Atas instruksi pemilik, workflow Preview tidak menjalankan langkah `Production build` pada event push. E2E hanya berjalan terhadap `E2E_BASE_URL` yang sudah tersedia dan terisolasi; workflow gagal lebih awal bila target tersebut tidak dikonfigurasi.
- Langkah build lokal untuk E2E dihapus. Ini mencegah Playwright diam-diam menjalankan server lokal dari artefak build yang tidak tersedia atau menguji source yang berbeda dari deployment target.
- Build tetap tersedia pada pull request, bukan pada push branch Preview. Tidak ada deploy, perubahan Production, atau mutasi Supabase.


## 2026-12-14 — Isolasi urutan Admin dan Tutor release pada E2E

- CI #516 menunjukkan halaman Admin tidak memiliki topik terkunci setelah Tutor release lebih dahulu; UI Admin menampilkan status akses gabungan sehingga tidak menyediakan tombol Admin untuk topik yang sudah terbuka oleh Tutor.
- E2E kini mengambil meeting dan student ID Joni dari jadwal Tutor terlebih dahulu, tetapi menunda pemanggilan endpoint Tutor. Admin melakukan release saat topik masih terkunci, kemudian Tutor melakukan release meeting-bound untuk Joni.
- Dengan urutan ini, kedua sumber akses diuji tanpa membutuhkan topik kedua atau mengubah perilaku produk. Student tetap memverifikasi tautan Quest Map dan Workspace pada topik yang sama.
- Tidak ada build/deploy manual, perubahan Supabase, atau perubahan Production.


### 2026-12-14 — Koreksi sesi lintas-peran pada E2E (preview)

- CI #522: typecheck, unit test, dan migration smoke lulus; production build dilewati sesuai kebijakan no-build. E2E gagal sebelum pengujian Admin release dimulai karena test mencoba login Admin ketika sesi Tutor dari tahap preflight masih aktif.
- Bukti log: `loginAsStaff` menunggu label `Email Tutor / Admin` sampai timeout 60 detik. Home page mengarahkan sesi Tutor yang masih aktif kembali ke `/tutor`, sehingga form login tidak dirender.
- Perbaikan pada commit `8825d293eb6eb85fed28236a41808561da11fa60`: panggil `signOutViaBrowser` setelah mengambil meeting ID dan student ID Joni, sebelum membuka sesi Admin.
- Status verifikasi: perbaikan sudah didorong ke `preview`; CI setelah commit ini masih menunggu. Tidak ada build/deploy manual, perubahan `main`/Production, atau mutasi Supabase.


### 2026-12-14 — E2E Joni: topik sudah pernah dirilis (preview)

- CI #526: typecheck, unit test, dan migration smoke PASS; production build SKIPPED; E2E gagal karena tidak ada baris topik terkunci pada halaman Admin untuk Joni.
- Test sebelumnya mengharuskan tombol `Buka Topik` tersedia. Itu tidak idempotent terhadap data uji Joni yang mungkin sudah dirilis pada percobaan sebelumnya.
- Perbaikan commit `a4fc83a09e7e6fe162791402ccfad276d1861e9d`: pilih topik terbit yang tersedia; bila masih terkunci gunakan UI Admin, bila sudah terbuka jangan reset data/progres dan panggil Admin release API secara idempotent untuk memastikan sumber `admin_release` tercatat. Tetap verifikasi status terbuka dan lanjutkan ke Workspace.
- Status CI setelah perubahan: menunggu. Tidak ada build/deploy manual, perubahan main/Production, atau mutasi Supabase.


### E2E status — 2026-12-14
CI #530: typecheck, unit tests, dan migration-smoke lulus; Production build dilewati; E2E menemukan strict-mode violation karena selector Quest Map cocok dengan dua tautan (kartu peta dan baris daftar modul). Selector test diperketat ke kartu `.quest-topic-card`. Menunggu CI berikutnya; tidak ada build/deploy manual atau perubahan Production.


### E2E status — 2026-12-14 (CI #531)
CI #531 membuktikan alur Admin release → Quest Map → Workspace telah terlewati. Parent Hub menampilkan laporan yang sudah terkirim, tetapi catatan yang tampil berasal dari draft lama Joni karena test hanya mengisi field jika kosong. E2E diperbaiki agar selalu menimpa Catatan Tutor dengan marker yang diuji; penanganan tombol Lewati Tantangan juga menunggu kondisi enabled saat penyimpanan progres. CI baru masih diperlukan; build dilewati dan tidak ada deploy.


### E2E status — 2026-12-14 (CI #532)
CI #532 mengonfirmasi alur Quiz dapat mencapai pembahasan pertanyaan terakhir. Kegagalan pertama berasal dari selector tombol akhir yang masih mencari label `Quiz`, sementara UI menggunakan `Kuis`; branch `preview` sudah memperketat selector ke label UI dan menunggu tombol terlihat. Retry berhasil melewati Quiz dan menemukan laporan Parent Hub, tetapi assertion Catatan Tutor bersifat global sehingga gagal karena catatan yang sama muncul pada dua bagian. Assertion kini dibatasi ke region `Laporan Sesi Tutor`. E2E wajib dijalankan ulang; tidak ada perubahan data siswa atau migrasi tambahan pada langkah perbaikan selector ini.


## 2026-12-14 — Identitas Bits2Bytes di sidebar Siswa (preview)

- Pada layar laptop/desktop, logo dan nama Bits2Bytes dipindahkan ke bagian atas sidebar Siswa.
- Teks kecil **LEARNING SPACE** di bawah nama brand dihapus.
- Label **RUANG BELAJAR** pada area navigasi dan judul **Ruang Belajar** di topbar dihapus agar tidak ada pengulangan.
- Pada layar kecil, identitas brand tetap berada di topbar; pola navigasi responsif dan tombol Keluar tidak diubah.
- Perubahan hanya presentasi Student Shell. Tidak mengubah navigasi, autentikasi/logout, data, Supabase, atau konfigurasi.


## 2026-12-14 — Student hero CSS cascade cleanup (preview)

- Root cause: an older high-specificity rule forced the Student hero and progress card back to palette surfaces using `!important`. The later blue/lime rules had lower specificity, so the requested colors never appeared even though CI passed.
- Removed the obsolete competing hero/progress rule block and consolidated the mode-specific styles into one final contract with explicit root/theme scope.
- Added Playwright browser-computed-style assertions for Light and Dark: hero fill, greeting, progress panel, labels, track, fill, and removal of legacy gradients. The test restores Light Mode before capturing screenshots.
- Changes are limited to Student presentation and E2E coverage on `preview`; no dashboard data, navigation, authentication, Supabase, `main`, or Production changes.
- CI and a fresh Preview visual check are required before calling the fix verified.


## 2026-12-16 — Pensiun Modul 11 dan konsolidasi Scratch Beginner (preview)

- Modul 11 **Begin to Scratch** beserta topik, enrollment, progres, sertifikat, data kuis/riwayat terkait, dan jadwal uji yang memang dummy telah dihapus dari database setelah persetujuan pemilik.
- Snapshot pemulihan disimpan pada schema backup `backup_module11_20261216` (98 record). Jadwal kelas Keeva tetap dipertahankan, tetapi dilepas dari referensi Modul 11 agar tidak menghapus agenda kelas yang mungkin nyata.
- Modul aktif yang digunakan aplikasi adalah **Scratch Beginner** (Module ID 29), dengan 16 topik. Data, ID topik, enrollment, dan progres Modul 29 tidak diubah dalam pembersihan Modul 11.
- Kode aplikasi kini memakai Module 29 sebagai alias kompatibilitas lama; Student Workspace dan pratinjau Admin/Tutor membaca konten dari database Modul 29, bukan paket authored lama Module 11. Label laporan dan Final Boss diselaraskan menjadi Scratch Beginner.
- Preview dan Production memakai database Supabase yang sama; perubahan data di atas berlaku pada keduanya. Perubahan kode pada catatan ini hanya ditujukan ke branch `preview`; tidak ada merge ke `main` atau deployment Production.
