# MIT App Inventor Intermediate — Blueprint 16 Topik

**Status:** Blueprint, Batch 1–4 (Topik 1–16), dan Final Boss 20 soal telah ditulis. Audit struktur, editorial statis, dan teknis statis selesai; penyusunan proyek di App Inventor Editor, uji AI2 Companion/perangkat Android/APK, serta review tutor/siswa masih belum dilakukan.
**Target:** Siswa SMP (kelas 7–9).
**Prasyarat:** Menyelesaikan MIT App Inventor Beginner atau lulus asesmen kesiapan setara.
**Struktur:** 16 topik = 16 pertemuan; empat batch, masing-masing empat topik.
**Platform:** MIT App Inventor 2; AI2 Companion untuk uji selama pengembangan. Proyek akhir diarahkan menjadi APK, tetapi build dan instalasi perangkat tetap harus diuji dan dicatat.

## 1. Tujuan dan batas level

Pada akhir Intermediate, siswa diharapkan mampu merancang aplikasi Android dengan beberapa layar, mengelola data terstruktur, menyimpan dan mengolah koleksi data, mengambil data dari layanan web publik, menangani kondisi jaringan, membuat interaksi berbasis sensor, serta menguji aplikasi secara sistematis.

Intermediate bukan Beginner yang diberi tampilan lebih rumit. Siswa diasumsikan sudah mengenal Designer, Blocks, event, komponen UI dasar, input/output, kondisi, variabel, List, TinyDB, media, Canvas/sprite, dan pengujian awal melalui AI2 Companion.

Fokus peningkatan:
- Dari satu layar dan satu alur sederhana menjadi aplikasi multi-layar dengan alur navigasi dan data yang konsisten.
- Dari blok berulang menjadi prosedur yang menerima argumen dan mengembalikan hasil.
- Dari teks/list sederhana menjadi Dictionary dan data record yang memiliki field.
- Dari penyimpanan satu nilai menjadi operasi tambah, baca, ubah, hapus, cari, dan filter data lokal.
- Dari aplikasi sepenuhnya lokal menjadi integrasi Web API publik read-only, pemrosesan JSON, status loading, kegagalan, retry, dan cache lokal.
- Dari mengikuti instruksi langkah demi langkah menjadi mengambil keputusan desain, menguji kasus normal dan tepi, serta menjelaskan alasan solusi.

Bukan cakupan Intermediate:
- Firebase/cloud database, autentikasi akun, pembayaran, chat real-time, server milik siswa, atau layanan yang membutuhkan API key/secret.
- Mengumpulkan data pribadi nyata siswa, kontak, lokasi presisi, foto pribadi, atau kredensial.
- Menggunakan extension pihak ketiga sebagai syarat utama pembelajaran.
- Menganggap aplikasi berhasil hanya karena proyek tersusun di editor; semua hasil perangkat harus diuji terpisah.

## 2. Kontrak Bits2Bytes

Ikuti [Curriculum Master Rules](CURRICULUM_MASTER_RULES.md) tanpa membuat Lesson Engine baru:
- 16 topik, 12 learning nodes per topik (192 total).
- Satu Project Brief dengan empat field: `title`, `description`, `instructions`, `referenceUrl`.
- Satu aplikasi utama yang dapat dijalankan dan diuji per topik.
- Satu Bonus Mission opsional per topik.
- Satu Cek Pemahaman A/B dengan satu jawaban benar dan feedback penjelasan.
- Satu Reflection setelah Cek Pemahaman, memakai tiga prompt standar.
- Lima Quiz formal per topik, empat opsi dan penjelasan per soal (80 soal); kunci A/B/C/D harus 20/20/20/20.
- Final Boss 20 soal integratif; kunci A/B/C/D harus 5/5/5/5. Penjelasan Final Boss opsional.
- Urutan 12 learning nodes sama dengan kontrak global. Jangan menghitung enam workflow stages Student Lesson Workspace sebagai learning nodes.
- Setiap contoh Blocks harus berupa blok MIT App Inventor yang benar, dengan nama komponen konsisten, susunan koneksi jelas, dan sesuai dengan Designer/praktik.
- Setiap proyek memiliki hasil yang terlihat, kriteria selesai, kasus uji, dan minimal satu jalur troubleshooting.
- Praktik lebih dominan daripada teori; bahasa Indonesia jelas, hangat, dan sesuai siswa SMP tanpa terlalu kekanak-kanakan.

## 3. Peta 16 topik

| No. | Topik | Kompetensi inti | Produk utama |
|---:|---|---|---|
| 1 | Navigasi Multi-Halaman dan Kirim Data | Menambah Screen, berpindah layar, mengirim dan menerima nilai antar-screen | Aplikasi Jelajah Informasi Sekolah Fiktif |
| 2 | Prosedur, Argumen, dan Nilai Balik | Membuat prosedur reusable, argumen, dan procedure with result | Kalkulator Biaya Kegiatan |
| 3 | Dictionary: Data yang Memiliki Struktur | Membuat dan membaca pasangan key-value serta record bertingkat sederhana | Kartu Koleksi Buku Digital |
| 4 | TinyDB untuk Data Terstruktur | Menyimpan, memuat, memperbarui, dan menghapus kumpulan record lokal | Koleksi Buku Pribadi Fiktif |
| 5 | ListView Dinamis dan Halaman Detail | Menampilkan daftar dari data, memilih item, dan membuka detail yang tepat | Katalog Klub dan Ekstrakurikuler Fiktif |
| 6 | Pencarian, Filter, dan Pengurutan | Menelusuri data, menyaring berdasarkan kriteria, dan mengurutkan hasil | Pencari Koleksi Buku |
| 7 | Form Cerdas dan Validasi Data | Memvalidasi field, mencegah data kosong/ganda/tidak masuk akal, dan memberi feedback | Form Pendaftaran Kegiatan Simulasi |
| 8 | State Aplikasi dan Alur Pengguna | Menjaga status terpilih, navigasi, perubahan data, dan ringkasan UI tetap konsisten | Dashboard Agenda Belajar |
| 9 | Mengambil Data dari Web API | Menggunakan komponen Web, URL, Get, dan event GotText untuk data publik | Penjelajah Data Publik |
| 10 | Membaca JSON dan Menampilkan Detail | Mengurai JSON menjadi Dictionary/List dan mengambil field yang diperlukan | Katalog Informasi dari API |
| 11 | Loading, Error, dan Retry Jaringan | Mengelola status permintaan, timeout/kegagalan, pesan pengguna, dan percobaan ulang | Aplikasi Info Publik Tahan Gangguan |
| 12 | Cache Lokal dan Mode Offline | Menyimpan hasil terakhir secara lokal, membedakan data baru/lama, dan tetap berguna saat offline | Pembaca Data Publik Offline |
| 13 | Interaksi Sensor Accelerometer | Membaca perubahan percepatan dan mengubahnya menjadi interaksi terkontrol | Game Labirin Miring |
| 14 | Impor dan Ekspor Data CSV | Mengubah List menjadi CSV dan sebaliknya; membaca/menyimpan file dengan batasan perangkat yang jelas | Pengelola Data Kegiatan |
| 15 | Modularisasi, Aksesibilitas, dan Pengujian | Memecah logika ke prosedur, memperbaiki keterbacaan UI, dan membuat matriks uji | Audit dan Perbaikan Aplikasi |
| 16 | Proyek Akhir: Aplikasi Katalog Aktivitas SMP | Mengintegrasikan multi-screen, prosedur, Dictionary, TinyDB, pencarian, validasi, dan pengujian; API menjadi fitur tambahan jika koneksi tersedia | Aplikasi Katalog Aktivitas SMP |

## 4. Urutan batch dan ketergantungan

### Batch 1 — Struktur aplikasi dan data (Topik 1–4)
Siswa berpindah dari aplikasi satu layar ke multi-screen, membuat prosedur reusable, memahami record Dictionary, lalu menyimpan data terstruktur dengan TinyDB. Topik 3 membedakan konsep Dictionary dari List yang telah dikenal pada Beginner.

### Batch 2 — Pengelolaan data dan pengalaman pengguna (Topik 5–8)
Siswa menghubungkan daftar ke data, membuat pencarian/filter, memvalidasi masukan, dan menjaga state antarlayar. Semua data latihan harus fiktif; jangan memakai data pribadi siswa.

### Batch 3 — Web, JSON, dan ketahanan aplikasi (Topik 9–12)
Siswa meminta data dari endpoint publik read-only, memahami struktur JSON, menampilkan loading/error/retry, lalu menyimpan cache lokal. Contoh endpoint harus diverifikasi sebelum batch ditulis; jangan gunakan endpoint yang memerlukan API key, akun, atau data pribadi. Sediakan fallback data lokal untuk jaringan yang tidak tersedia.

### Batch 4 — Sensor, pertukaran data, kualitas, dan capstone (Topik 13–16)
Siswa memakai accelerometer dengan ambang yang dapat diatur, mempelajari CSV dengan data contoh, merapikan struktur dan aksesibilitas, lalu membangun capstone. Sensor dan File/CSV wajib diuji di perangkat; jangan mengklaim dukungan seragam antarversi Android.

## 5. Standar proyek dan batas keselamatan

- Data contoh untuk aplikasi katalog, formulir, dan agenda harus fiktif. Jangan meminta nama lengkap, alamat, nomor telepon, lokasi presisi, akun, atau foto pribadi.
- Web API hanya memakai endpoint publik yang tidak memerlukan autentikasi dan tidak menerima data pribadi. Utamakan operasi GET/read-only.
- Jangan menyimpan token, API key, password, atau secret di Blocks maupun file proyek.
- Untuk proyek jaringan, jelaskan bahwa koneksi bisa lambat/tidak tersedia. Aplikasi harus memiliki pesan status dan fallback yang masuk akal.
- Untuk sensor, jelaskan bahwa nilai sensor berbeda antarperangkat dan gunakan kalibrasi/ambang sederhana. Jangan mengklaim sebagai alat ukur medis atau keselamatan.
- Untuk File/CSV, uji alur baca/tulis dan izin pada versi Android yang didukung; jika akses file berbeda, sediakan demonstrasi tutor atau dataset contoh yang telah disiapkan.
- Jangan menganggap semua siswa memiliki perangkat Android, akun MIT, koneksi internet stabil, atau izin instal APK. Kerja berpasangan dan demonstrasi tutor tetap valid.
- Setiap topik menyelesaikan satu produk inti tanpa menjadikan Bonus Mission sebagai syarat kelulusan.

## 6. Standar capstone Topik 16

Produk wajib: **Aplikasi Katalog Aktivitas SMP** dengan data kegiatan fiktif, minimal:
1. Halaman beranda dan halaman daftar/detail.
2. Data record yang konsisten dan disimpan di TinyDB.
3. Tambah, lihat, ubah, dan hapus data.
4. Pencarian atau filter.
5. Validasi input dan pesan kesalahan yang membantu.
6. Prosedur reusable untuk operasi yang berulang.
7. Uji data kosong, data ganda, data panjang, restart aplikasi, dan perpindahan layar.
8. Bukti pengujian melalui AI2 Companion dan build APK bila perangkat mendukung.

Integrasi API publik boleh menjadi fitur pengayaan, bukan ketergantungan agar capstone inti bisa digunakan. Siswa memilih tema/jenis aktivitas dan desain visual sendiri, tetapi harus memenuhi kriteria fungsi dan pengujian.

## 7. Referensi teknis awal

Referensi berikut dipakai untuk memvalidasi rancangan topik. Saat batch ditulis, periksa kembali blok, komponen, event, properti, metode, dan kompatibilitas terhadap dokumentasi MIT App Inventor terkini.

- [Screen / navigation concepts](https://ai2.appinventor.mit.edu/reference/components/)
- [Procedure Blocks](https://appinventor.mit.edu/explore/ai2/support/blocks/procedures.html)
- [List Blocks](https://appinventor.mit.edu/explore/ai2/support/blocks/lists.html)
- [Dictionary Blocks](https://ai2.appinventor.mit.edu/reference/blocks/dictionaries.html)
- [Web component reference](https://ai2.appinventor.mit.edu/reference/components/connectivity.html#Web)
- [Using Web APIs with JSON](https://ai2.appinventor.mit.edu/reference/other/json-web-apis.html)
- [File component reference](https://ai2.appinventor.mit.edu/reference/components/storage.html#File)
- [AccelerometerSensor reference](https://ai2.appinventor.mit.edu/reference/components/sensors.html#AccelerometerSensor)

## 8. Tahapan authoring dan quality gates

| Tahap | Deliverable | Status |
|---|---|---|
| Blueprint | Peta kompetensi 16 topik, target SMP, prasyarat, batas level | Selesai sebagai rancangan awal |
| Batch 1 | Topik 1–4, 48 nodes, 4 brief/proyek/bonus/check/refleksi, 20 Quiz | Authored; editorial and static technical review complete; keys 5/5/5/5; runtime not tested |
| Batch 2 | Topik 5–8, struktur sama | Authored; editorial and static technical review complete; keys 5/5/5/5; runtime not tested |
| Batch 3 | Topik 9–12, struktur sama | Authored; editorial and static technical review complete; keys 5/5/5/5; runtime not tested |
| Batch 4 | Topik 13–16, struktur sama | Authored; editorial and static technical review complete; keys 5/5/5/5; runtime not tested |
| Final Boss | 20 soal integratif, kunci seimbang | Authored and statically audited; 20/20 soal, 80 opsi, keys 5/5/5/5; runtime not tested |
| Editorial audit | Usia SMP, alur, duplikasi Beginner, kejelasan bahasa, konsistensi node–produk–asesmen | Selesai secara statis; tutor/siswa belum review |
| Static technical audit | Nama komponen/event/metode, alur Blocks acuan, kelayakan proyek, File/CSV, Dictionary, sensor, multi-Screen | Selesai secara statis dengan pemeriksaan dokumentasi resmi; runtime belum diverifikasi |
| Runtime audit | Editor, AI2 Companion, Android, APK | Belum diuji; matriks RT-01–RT-15 tersedia |

**Penting:** Blueprint dan Batch 1–4 adalah dokumen editorial, bukan runtime module. Belum ada module ID, topic ID, database row, Quiz runtime, Final Boss runtime, enrollment, assignment, atau publikasi yang dibuat. Semua tetap memerlukan otorisasi terpisah.

## 9. Aturan kelanjutan

1. Baca [Curriculum Master Rules](CURRICULUM_MASTER_RULES.md) dan [Curriculum Authority](CURRICULUM_AUTHORITY.md) sebelum melanjutkan.
2. Tulis empat batch terpisah; jangan menjejalkan seluruh 16 topik ke satu file besar.
3. Audit setiap batch sebelum lanjut ke batch berikutnya. Pastikan jumlah node, komponen, nama blocks, dan state saling konsisten.
4. Kunci Quiz harus seimbang secara kumulatif; rencanakan distribusi 5/5/5/5 per batch sehingga total menjadi 20/20/20/20.
5. Tulis Final Boss setelah 16 topik selesai agar cakupan integratif mewakili seluruh modul.
6. Update dokumen authority dan README saat status authoring berubah.
7. Jangan membuat/mengubah data Supabase, schema, module/topic IDs, enrollment, assignment, progress, assessment runtime, Auth/MPIN, deployment, atau Production tanpa otorisasi operasi yang spesifik.


## 2026-12-25 — Batch 1 authoring checkpoint

- Batch 1 topics 1–4 authored in [MIT_APP_INVENTOR_INTERMEDIATE_BATCH_01_TOPICS_01-04.md](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_01_TOPICS_01-04.md).
- Structural authoring count: 4/16 topics, 48/192 learning nodes, 4/16 Project Briefs, main products, Bonus Missions, A/B checks, and Reflections; 20/80 formal Quiz questions.
- Batch 1 Quiz keys checked at A/B/C/D = 5/5/5/5. Formal Quiz explanations are present in the authored questions.
- Topics cover multi-screen navigation/start values, reusable procedures and procedure results, Dictionary records, and TinyDB persistence with list-of-dictionary CRUD.
- This is an editorial draft and initial structural check only. A full technical audit of every block/property and runtime tests in the current App Inventor editor, AI2 Companion, Android, and APK remain pending. In particular, multi-screen behavior must be tested in the actual Companion/device setup.
- No Intermediate module/topic IDs or runtime data were created; no Supabase, enrollment, assignment, student progress, publication, deployment, or Production change occurred.


## 2026-12-25 — Batch 2 authoring checkpoint

- Batch 2 topics 5–8 authored in [MIT_APP_INVENTOR_INTERMEDIATE_BATCH_02_TOPICS_05-08.md](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_02_TOPICS_05-08.md).
- Structural authoring count now 8/16 topics, 96/192 learning nodes, eight Project Briefs/products/Bonus Missions/A-B checks/Reflections, and 40/80 formal Quiz questions across Batches 1–2.
- Batch 2 Quiz keys checked A/B/C/D = 5/5/5/5. Topics cover dynamic ListView/detail display, search/filter/sorting, staged form validation and duplicate prevention, and multi-Screen app state synchronization using TinyDB and start values/results.
- This is editorial drafting and structural validation only. Full technical/static audit and actual editor, AI2 Companion, Android, and APK tests remain pending. Particular checks include ListView selection/index behavior, text/list sorting blocks, validation/conversion order, and reload behavior across Screen navigation.
- No Intermediate module/topic IDs or runtime data were created; no Supabase, enrollment, assignment, student progress, publication, deployment, or Production change occurred.


## 2026-12-25 — Batch 2 Quiz correction and Batch 3 authoring checkpoint

- A second pass compared the marked correct option on every Quiz question with each topic's key summary. Batch 1's 20 marked answers were already balanced 5/5/5/5, but summaries for Topics 2–4 were inconsistent; all summaries now match the marked answers.
- Batch 2's marked answers were not balanced. Six answer choices were reordered without changing the correct meaning, yielding A/B/C/D = 5/5/5/5. Its per-topic key summaries were regenerated from the actual marked options.
- Batch 3 topics 9–12 authored in [MIT_APP_INVENTOR_INTERMEDIATE_BATCH_03_TOPICS_09-12.md](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_03_TOPICS_09-12.md): 48 learning nodes, four briefs/products/bonus/checks/reflections, and 20 Quiz questions. Actual answer markers and per-topic summaries were reconciled; batch distribution A/B/C/D = 5/5/5/5.
- Cumulative progress: 12/16 topics, 144/192 learning nodes, 60/80 formal Quiz questions. Across Batches 1–3, keys are A/B/C/D = 15/15/15/15.
- Batch 3 uses a public read-only JSONPlaceholder sample endpoint and includes offline/local fallback guidance. Endpoint availability, Web blocks, JSON decoding, and TinyDB behavior still require technical/runtime validation.
- Batch 4 and Final Boss authoring are complete. Full editorial/static technical audits and App Inventor Editor, AI2 Companion, Android, and APK tests remain pending. Documentation only; no Intermediate runtime records, Supabase, enrollment, assignment, publication, deployment, or Production changes.


## 2026-12-25 — Batch 4 authoring checkpoint

- Batch 4 topics 13–16 authored in [MIT_APP_INVENTOR_INTERMEDIATE_BATCH_04_TOPICS_13-16.md](MIT_APP_INVENTOR_INTERMEDIATE_BATCH_04_TOPICS_13-16.md): 48 learning nodes, four Project Briefs/products/Bonus Missions/A-B checks/Reflections, and 20 formal Quiz questions with explanations.
- Structural audit: 4/4 topics, 48/48 nodes, 4/4 briefs/products/bonus/checks/reflections, and 20/20 Quiz questions. Actual marked Quiz answers and key summaries verified at A/B/C/D = 5/5/5/5.
- Cumulative authoring: 16/16 topics, 192/192 learning nodes, 16/16 briefs/products/bonus/checks/reflections, and 80/80 formal Quiz questions. Cumulative Quiz keys are A/B/C/D = 20/20/20/20.
- Topics 13–16 cover accelerometer control with calibration and button fallback; CSV import/export with structural validation; modularity/accessibility/test matrices; and the integrated Aplikasi Katalog Aktivitas SMP capstone.
- Final Boss (20 questions), full editorial audit, static technical audit, and actual App Inventor Editor/AI2 Companion/Android/APK tests remain pending. Accelerometer and File/CSV behavior must be validated on real target devices; no runtime pass is claimed.
- Documentation only. No Intermediate module/topic IDs, runtime data, Supabase changes, enrollment, assignment, publication, deployment, or Production changes.


## 2026-12-25 — Final Boss authoring checkpoint

- Authored [MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md](MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md): 20 integrative questions spanning competencies from Topics 1–16, each with four options and exactly one correct answer.
- Static answer audit: 20 questions, 80 options, 20 correct markers, and answer-key table of 20 rows. Actual answer distribution A/B/C/D = 5/5/5/5.
- Final Boss explanations are included as optional editorial support; they are not a release requirement.
- Intermediate authoring is complete: 16/16 topics, 192/192 learning nodes, 80/80 formal Quiz questions, and 20/20 Final Boss questions. Formal Quiz keys A/B/C/D = 20/20/20/20; Final Boss keys = 5/5/5/5.
- Remaining work: full editorial audit of all 16 topics and assessments, static technical/component audit, and device/runtime validation in App Inventor Editor, AI2 Companion, Android, and APK. No runtime pass is claimed.
- Documentation only. No module/topic IDs, runtime rows, Supabase changes, enrollment, assignment, publication, deployment, or Production changes.


## 2026-12-25 — Intermediate static audit checkpoint

- Added [MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md](MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md) with cumulative structural results, official component-reference checks, corrections, and runtime test matrix RT-01–RT-15.
- The official CSV block labels in Batch 4 were corrected to `list to csv table` and `list from csv table`; DataFile's asynchronous parsing/no-completion-event behavior is explicitly noted.
- Main reference checks cover ListView indexing, TinyDB/Companion behavior, Web response/timeout/JSON handling, AccelerometerSensor, File scope/events, DataFile, and CSV list blocks.
- This checkpoint is not a full manual editorial proofread or an App Inventor block-by-block/runtime pass. Full editorial review, exhaustive block audit, AI2 Companion, Android, and APK tests remain pending.


## 2026-12-25 — Intermediate editorial and static technical audit complete

- Reviewed all 16 topics, all 192 learning nodes, 16 Project Briefs, main products, Bonus Missions, A/B checks, Reflections, 80 formal Quiz questions, and the 20-question Final Boss.
- Verified the structure per batch: 4 topics, 48 nodes, 20 Quiz questions, 20 explanations, four A/B checks, and four Reflections. Formal Quiz keys in every batch are A/B/C/D = 5/5/5/5; cumulative keys are 20/20/20/20. Final Boss keys are 5/5/5/5.
- Corrected the Batch 4 Quiz imbalance, standardized its Reflection headings, clarified CSV import through File.GotText, used the official create-empty-dictionary block, and tightened the runnable starter project/capstone flows.
- Cross-checked the relevant Screen navigation, Dictionary/List, ListView, TinyDB, Web, AccelerometerSensor, File, DataFile, and CSV block contracts against official MIT App Inventor references. See [Static Audit](MIT_APP_INVENTOR_INTERMEDIATE_STATIC_AUDIT.md).
- This is a static editorial/technical audit, not proof that the 16 projects run. Every project still needs assembly and test in the current App Inventor Editor and AI2 Companion, plus Android/APK validation where required. Tutor/learner review is also outstanding.
- Intermediate remains documentation-only. No module/topic runtime IDs or rows, Supabase/database mutations, enrollment, assignment, publication, student access, deployment, or Production changes were made.
