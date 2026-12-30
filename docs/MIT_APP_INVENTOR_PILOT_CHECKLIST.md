# MIT App Inventor — Checklist Pilot Perangkat (Modul 36–38)

**Tujuan:** panduan ringkas untuk uji manual proyek MIT App Inventor Beginner (36), Intermediate (37), dan Advance (38). Checklist ini adalah instrumen pencatatan, bukan bukti bahwa perangkat/editor telah diuji.

**Status awal:** seluruh uji runtime di dokumen ini berstatus **BELUM DIUJI** sampai pelaksana mengisi hasil aktual. Audit statis/blueprint tidak menggantikan uji Editor, Companion, Android fisik, atau APK.

## 1. Identitas sesi uji

| Isian | Catatan |
|---|---|
| Tanggal / penguji | |
| Modul / topik / nama proyek | |
| AI2 Editor (URL/versi bila terlihat) | |
| AI2 Companion (versi) | |
| Perangkat Android (merek/model) | |
| Versi Android / API | |
| Koneksi (Wi-Fi/data/offline) | |
| APK version/build (jika diuji) | |
| Bukti (screenshot/video/log, tanpa data pribadi) | |

Status per kasus: **PASS** = benar-benar dijalankan dan hasil sesuai; **FAIL** = dijalankan dan hasil tidak sesuai; **BLOCKED** = tidak bisa diuji karena prasyarat/perangkat/izin/koneksi; **SKIPPED** = sengaja tidak dijalankan pada sesi ini. Tambahkan catatan untuk setiap status selain PASS.

## 2. AI2 Editor — Designer dan Blocks

- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Proyek dapat dibuka atau dibuat di AI2 Editor tanpa error.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Semua komponen pada instruksi tersedia dan nama komponen konsisten dengan Blocks.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Properti awal (Text, Visible, Enabled, ukuran, warna, sumber media, timer) sesuai instruksi.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Setiap event dan procedure tersambung ke komponen/parameter yang benar.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Tidak ada blok merah, socket kosong, blok terlepas, atau error saat proyek disimpan.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Media/asset yang diperlukan sudah diunggah dan nama file cocok persis.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Proyek tersimpan dan dapat dibuka ulang.

Catatan Editor / error Blocks:
- Topik, blok, dan langkah reproduksi:
- Hasil aktual:

## 3. AI2 Companion — uji iteratif

- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Companion terhubung ke proyek yang benar; perubahan Designer/Blocks tersinkron.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Alur utama proyek berjalan dari awal sampai hasil yang diharapkan.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Input kosong, format salah, nilai batas, dan tindakan berulang ditangani dengan pesan/hasil yang tepat.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Tombol reset/ulang mengembalikan state awal dengan benar.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Navigasi layar, timer, audio, gambar, dan data lokal (bila digunakan) berperilaku sesuai.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Tutup dan buka kembali Companion; catat apakah data/state memang diharapkan bertahan.

**Pemeriksaan khusus per kelompok modul**

| Modul | Fokus uji manual minimum |
|---|---|
| 36 — Beginner | Topik 1–4: event tombol, input profil, kalkulator termasuk kosong/desimal/negatif dan pembagian nol. Topik 5–8: state kuis, validasi tebak angka, tambah/hapus ListView, audio dan Stop. Topik 9–12: Canvas drag/clear, kamera dan pemilihan foto, TinyDB simpan/baca/restart, batas sprite dan collision. Topik 13–16: gerak/batas/collision, timer/lives/score, maze rollback/goal, alur kuis dan reset proyek akhir. |
| 37 — Intermediate | Ikuti empat batch dan Block Recipes modul 37. Uji semua event, input, list/data, penyimpanan, media, permission, dan kasus batas yang ditentukan tiap proyek. Jangan menganggap hasil Beginner berlaku otomatis untuk Intermediate. |
| 38 — Advance | Ikuti Runtime Test Matrix modul 38 (ADV-RT-01–16). Prioritaskan integrasi komponen, lifecycle/timer, sensor/kamera/lokasi/Bluetooth/CloudDB bila dipakai, permission, offline/fallback, data rusak, dan capstone. Fitur yang tidak didukung perangkat dicatat BLOCKED/NOT APPLICABLE beserta alasannya. |

## 4. Android fisik — verifikasi perangkat

- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Uji dilakukan pada perangkat Android fisik (bukan hanya emulator/Companion).
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Orientasi, resolusi, keyboard, ukuran teks, dan layout tidak menutupi kontrol penting.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Izin yang diperlukan muncul pada saat yang tepat; tolak izin dan coba lagi untuk memeriksa fallback.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Kamera/media/file/lokasi/sensor/Bluetooth diuji hanya bila fitur tersebut digunakan dan perangkat mendukungnya.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Rotasi, background/foreground, layar mati, dan kembali ke aplikasi tidak membuat timer/event berjalan ganda atau state rusak.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Uji koneksi putus/pulih untuk fitur jaringan; data pribadi tidak dipakai.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Hasil diuji ulang setelah aplikasi ditutup paksa dan dibuka kembali bila sesuai skenario.

Catatan perangkat/permission:
- Fitur dan prasyarat:
- Hasil aktual:
- Fallback yang dipakai:

## 5. APK — tahap terpisah dari Companion

- [ ] **SKIPPED** / **BLOCKED** / **PASS** — APK dibangun dari versi proyek yang dicatat; build selesai tanpa error.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — APK dipindahkan dan diinstal pada perangkat target.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — APK dapat dibuka dan alur utama diuji ulang.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Permission, media, penyimpanan, koneksi, lifecycle, dan restart diperiksa ulang di APK.
- [ ] **SKIPPED** / **BLOCKED** / **PASS** — Versi APK dan hasilnya dicatat terpisah dari AI2 Companion.

**Catatan:** Companion PASS tidak otomatis berarti APK PASS. APK PASS juga tidak membuktikan kompatibilitas untuk semua versi Android/perangkat.

## 6. Ringkasan hasil dan tindak lanjut

| Tahap | PASS | FAIL | BLOCKED | SKIPPED | Catatan / bukti |
|---|---:|---:|---:|---:|---|
| AI2 Editor | | | | | |
| AI2 Companion | | | | | |
| Android fisik | | | | | |
| APK | | | | | |

Defect yang ditemukan (topik, langkah reproduksi, hasil aktual, hasil yang diharapkan, severity):
1.
2.

Keputusan sesi:
- [ ] Lanjut ke topik berikutnya.
- [ ] Perbaiki materi/Block Recipes lalu uji ulang.
- [ ] Tahan fitur/topik sampai prasyarat perangkat/izin/fallback tersedia.

## 7. Dokumen rujukan

- Modul 36 — Beginner: `MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md`, `MIT_APP_INVENTOR_BEGINNER_TECHNICAL_AUDIT.md`, dan empat dokumen batch + Final Boss.
- Modul 37 — Intermediate: `MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md`, `MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md`, `MIT_APP_INVENTOR_INTERMEDIATE_ACTIVATION_READINESS.md`, dan empat dokumen batch + Final Boss.
- Modul 38 — Advance: `MIT_APP_INVENTOR_ADVANCE_16_TOPIC_BLUEPRINT.md`, `MIT_APP_INVENTOR_ADVANCE_RUNTIME_TEST_MATRIX.md`, `MIT_APP_INVENTOR_ADVANCE_INTEGRATION_READINESS.md`, dan empat dokumen batch + Final Boss.
- Catat hasil per topik di dokumen runtime matrix yang sudah ada; checklist ini berfungsi sebagai lembar ringkas lintas modul, bukan pengganti matrix rinci.

**Batas keselamatan:** gunakan data fiktif. Jangan mencatat password, token, MPIN, nomor telepon pribadi, lokasi rumah, atau data siswa. Checklist ini tidak mengubah aktivasi/publikasi modul, assignment/enrollment, data Supabase, aplikasi, atau Production.
