# MIT App Inventor Advance — Blueprint 16 Topik

**Status:** Authoring editorial 16/16 topik selesai; audit struktur, pilihan jawaban, dan kontrak teknis statis selesai. Dokumen tetap draft kurikulum; tidak ada runtime module/topic records, integrasi, publikasi, atau pengujian perangkat Advance.
**Target:** Siswa SMA atau siswa yang lulus MIT App Inventor Intermediate / asesmen kesiapan setara.
**Struktur:** 16 topik = 16 pertemuan; empat batch, masing-masing empat topik.
**Platform:** MIT App Inventor 2; AI2 Companion untuk pengujian selama pengembangan. Pengujian perangkat, konektivitas, Bluetooth, file, dan APK wajib dicatat terpisah.

## 1. Posisi Advance dan kompetensi akhir

Advance adalah tingkat ketiga, bukan Intermediate yang diberi proyek lebih besar. Siswa diasumsikan sudah mampu:
- membuat aplikasi multi-screen dan mengirim data antar-screen;
- menggunakan prosedur berparameter dan nilai balik;
- membentuk Dictionary/record dan mengelola koleksi data;
- memakai TinyDB untuk operasi CRUD lokal;
- membuat pencarian, filter, validasi form, dan menjaga state aplikasi;
- mengambil Web API publik, membaca JSON, menangani loading/error/retry, dan menyimpan cache;
- memakai accelerometer serta mengimpor/mengekspor CSV;
- merapikan aplikasi dan melakukan pengujian dasar.

Pada akhir Advance, siswa mampu merancang aplikasi multi-fitur dengan arsitektur yang terencana, model data tervalidasi, alur asinkron yang aman, penyimpanan lokal yang dapat berevolusi, sinkronisasi yang menangani konflik, integrasi perangkat yang sesuai kebutuhan, serta strategi pengujian, aksesibilitas, performa, dan rilis yang bertanggung jawab.

**Batas level:** tidak mengajarkan ulang pembuatan Screen, prosedur dasar, Dictionary dasar, CRUD TinyDB, pencarian/filter, Web.Get dasar, JSON dasar, retry dasar, cache sederhana, atau CSV dasar. Konsep tersebut boleh dipakai sebagai prasyarat untuk tantangan baru, bukan dijadikan materi utama ulang.

## 2. Kontrak Bits2Bytes

Ikuti `docs/CURRICULUM_MASTER_RULES.md` dan `docs/LESSON_ENGINE_CONTRACT.md`:
- 16 topik, masing-masing 12 learning nodes (192 total).
- Satu Project Brief tepat empat field: `title`, `description`, `instructions`, `referenceUrl`.
- Satu proyek utama yang dapat dijalankan dan diuji untuk setiap topik.
- Satu Bonus Mission spesifik dan opsional.
- Satu Cek Pemahaman A/B, satu jawaban benar, serta correct/incorrect feedback.
- Refleksi muncul setelah Cek Pemahaman melalui tiga prompt UI bersama; jangan membuat field atau mekanisme refleksi baru.
- Lima Formal Quiz per topik, masing-masing empat opsi, satu kunci, dan pembahasan (80 total).
- Kunci Formal Quiz seimbang A/B/C/D = 20/20/20/20.
- Final Boss 20 soal, kunci A/B/C/D = 5/5/5/5. Pembahasan Final Boss opsional sesuai kontrak runtime.
- Gunakan urutan 12 node standar: Misi Proyek; Kenali Konsep; Kenali Komponen; Rancang Tampilan; Lihat Contoh Blocks; Praktik 1; Praktik 2; Praktik 3; Rangkai Blocks Lengkap; Uji di Android; Cari dan Perbaiki; Rangkuman dan Siap Kirim.
- Brief adalah workflow stage tersendiri; jangan menggandakannya menjadi learning node tambahan.
- Gunakan bahasa Indonesia edukatif, hangat, jelas, dan tidak bertele-tele untuk siswa SMA.
- Maksimal dua konsep pemrograman baru utama per topik. Praktik harus lebih dominan daripada teori.
- Semua contoh Blocks harus berupa blok MIT App Inventor yang nyata, bukan Java/Kotlin/JavaScript atau pseudocode yang disamarkan sebagai Blocks.
- Setiap proyek memiliki kriteria selesai, skenario uji, hasil yang diharapkan, dan setidaknya satu troubleshooting.
- Jangan mengarang URL dokumentasi; kosongkan `referenceUrl` bila referensi resmi yang sesuai belum dipastikan.

## 3. Peta 16 topik

| No. | Topik | Kompetensi tingkat Advance | Produk utama |
|---:|---|---|---|
| 1 | Arsitektur Aplikasi: Pisahkan Tampilan, Data, dan Logika | Menentukan tanggung jawab tiap Screen, event, prosedur, dan struktur data dalam batas model Screen App Inventor; mengurangi blok duplikat | Aplikasi Inventaris Laboratorium Mini |
| 2 | State Machine untuk Alur Aplikasi Kompleks | Memodelkan status dan transisi yang sah; mencegah aksi pada status yang salah | Aplikasi Alur Peminjaman Alat |
| 3 | Model Data Tangguh dan Aturan Validasi | Menetapkan skema record, field wajib, aturan konsistensi, dan validasi lintas-field | Aplikasi Pengelola Proyek Tim |
| 4 | Evolusi Data Lokal dan Migrasi Versi | Menyimpan versi skema, mendeteksi data lama, dan memigrasikan data TinyDB secara aman | Aplikasi Portofolio Offline |
| 5 | Alur Asinkron dan Pengelolaan Beberapa Proses | Mengatur beberapa permintaan/event yang selesai tidak berurutan; menghindari hasil usang | Dashboard Informasi Multi-Sumber |
| 6 | Klien API Lanjutan: Validasi Respons dan Pagination | Mengambil data bertahap, memvalidasi struktur respons, dan mengelola batas permintaan | Penjelajah Dataset Publik |
| 7 | Sinkronisasi Offline dan Penyelesaian Konflik | Mengelola antrean TinyDB, sinkronisasi CloudDB saat online, deduplikasi changeId saat retry, dan konflik antarperangkat dengan data fiktif | Aplikasi Catatan Tim Simulasi |
| 8 | Pertukaran JSON dan Validasi Berkas | Menggunakan File.ReadFrom/GotText dan Web.JsonTextDecodeWithDictionaries untuk membaca JSON, memvalidasi struktur, dan mengekspor cadangan | Pengelola Portofolio Berkas |
| 9 | Alur Media: Ambil, Kelola, dan Simpan Referensi Berkas | Mengelola foto Camera/ImagePicker dan lampiran FilePicker, membedakan path dari content URI, serta menjaga metadata ketika akses berkas tidak tersedia | Jurnal Dokumentasi Kegiatan |
| 10 | Sensor Gabungan dan Kalibrasi Interaksi | Menggabungkan AccelerometerSensor dan OrientationSensor, memeriksa ketersediaan, kalibrasi, ambang, dan penyaringan nilai | Aplikasi Kompas Gerak Eksperimen |
| 11 | Komunikasi Bluetooth dengan Perangkat Eksternal | Membuat koneksi Bluetooth yang eksplisit, memeriksa status, mengirim/menerima pesan sederhana | Panel Kendali Perangkat Simulasi |
| 12 | Aplikasi Berbasis Lokasi dengan Privasi | Menggunakan lokasi secara sadar izin, mengurangi presisi data, dan memberi kontrol pengguna | Jurnal Lokasi Fiktif / Pencatat Titik Kegiatan |
| 13 | Performa, Timer, dan Efisiensi Aplikasi | Mengurangi pekerjaan berulang, mengatur Clock.TimerEnabled/TimerAlwaysFires, dan menghindari pekerjaan latar belakang yang tidak diperlukan | Dashboard Ringkas yang Efisien |
| 14 | Aksesibilitas, Lokalisasi, dan Ketahanan Antarmuka | Membuat UI dapat digunakan dengan ukuran teks/kontras/label yang baik dan format lokal yang konsisten | Aplikasi Informasi Inklusif |
| 15 | Strategi Pengujian, Diagnostik, dan Persiapan Rilis | Menyusun test matrix, menguji kondisi tepi, mencatat defect, dan memeriksa kesiapan APK | Paket Uji dan Kandidat Rilis Aplikasi |
| 16 | Capstone: Rancang dan Bangun Aplikasi Terintegrasi | Merumuskan masalah, memilih arsitektur, mengintegrasikan data/perangkat, menguji, dan mempresentasikan keputusan | Aplikasi Solusi Pilihan Siswa |

## 4. Peta batch dan ketergantungan

### Batch 1 — Arsitektur dan integritas data (Topik 1–4)
Siswa mulai dari pemisahan tanggung jawab, lalu memodelkan alur status, merancang skema data tervalidasi, dan menjaga data lama ketika format aplikasi berubah. Topik 4 memperdalam TinyDB yang sudah dikenal di Intermediate; fokusnya migrasi versi dan pemulihan, bukan CRUD dasar.

### Batch 2 — Proses asinkron dan pertukaran data (Topik 5–8)
Siswa mengoordinasikan event dan permintaan yang selesai tidak berurutan, mengolah dataset bertahap, menyinkronkan perubahan offline dengan aturan konflik, lalu membuat impor/ekspor JSON yang tervalidasi. Web API, JSON, dan cache Intermediate hanya menjadi fondasi.

### Batch 3 — Integrasi perangkat dan pengalaman penggunaan (Topik 9–12)
Siswa mengelola alur media dan berkas secara bertanggung jawab, menggabungkan sensor, berkomunikasi dengan perangkat Bluetooth yang tersedia, dan memakai lokasi dengan prinsip privasi. Proyek harus menyediakan alternatif simulasi/demonstrasi bila perangkat pendukung tidak tersedia.

### Batch 4 — Kualitas dan capstone (Topik 13–16)
Siswa mengoptimalkan event/sumber daya, memperbaiki aksesibilitas/lokalisasi, membuat strategi pengujian dan persiapan rilis, lalu menerapkan semuanya pada capstone mandiri.

## 5. Batas teknis dan keselamatan

- Gunakan komponen dan blok bawaan MIT App Inventor sejauh mungkin. Jika fitur memerlukan extension, extension tidak boleh menjadi syarat wajib kecuali sudah diverifikasi, tersedia, aman, dan dijelaskan terpisah.
- Jangan memakai API key, password, token, kredensial produksi, atau secret dalam Blocks, TinyDB, file proyek, maupun materi.
- Web API hanya publik/read-only atau endpoint simulasi yang aman; tidak mengirim data pribadi siswa.
- CloudDB dapat dipakai hanya untuk demonstrasi sinkronisasi dua perangkat dengan data contoh/fiktif dan namespace proyek latihan. Jelaskan bahwa CloudDB memakai layanan Redis daring; tidak boleh menyimpan data pribadi atau menganggap layanan selalu tersedia. Jangan menghubungkan proyek siswa ke backend Bits2Bytes atau database produksi.
- File/media dikelola melalui komponen resmi seperti Camera, ImagePicker, File, atau Sharing hanya setelah API dan alur spesifiknya diverifikasi. FilePicker.Selection dapat berupa content URI; jangan menganggapnya selalu path filesystem. Jelaskan izin dan batas Android target secara hati-hati.
- BluetoothClient bawaan menggunakan Bluetooth Classic Serial Port Profile (SPP), bukan Bluetooth Low Energy. Uji hanya dengan perangkat SPP milik sekolah/tutor yang disediakan dan diizinkan; Android 12+ memerlukan penanganan izin koneksi/pemindaian. Jangan meminta siswa memasangkan perangkat pribadi tanpa pengawasan.
- Lokasi menggunakan data simulasi atau lokasi demonstrasi; jangan merekam lintasan nyata atau lokasi rumah siswa.
- Clock: atur TimerEnabled=false pada awal dan TimerAlwaysFires=false kecuali kebutuhan background memang dibuktikan. Screen standar tidak menyediakan event blok OnPause/OnResume; jangan mengklaim deteksi lifecycle tanpa extension. Uji perilaku Clock pada Companion dan APK.
- Sensor tidak boleh diposisikan sebagai alat ukur medis, keselamatan, atau ilmiah presisi.
- Jangan mengasumsikan setiap siswa memiliki perangkat, koneksi, akun, atau izin instal APK. Sediakan opsi kerja berpasangan dan demonstrasi tutor.
- Jangan memasukkan akun MIT, Companion, perangkat Android, atau APK yang tidak benar-benar diuji sebagai bukti keberhasilan.

## 6. Standar proyek

Setiap produk utama wajib menyertakan:
1. tujuan pengguna dan hasil aplikasi yang terlihat;
2. rancangan data/komponen yang konsisten;
3. langkah praktik yang dapat diikuti dan blok lengkap pada node 9;
4. minimal tiga skenario uji, termasuk satu kondisi tepi/kegagalan;
5. hasil yang diharapkan untuk setiap skenario;
6. satu jalur troubleshooting berbentuk gejala → penyebab mungkin → perbaikan;
7. batasan perangkat/koneksi/izin yang relevan.

Bonus Mission harus memperluas keputusan atau fitur, bukan memperbaiki kekurangan proyek wajib.

## 7. Standar capstone Topik 16

Capstone tidak mengharuskan semua fitur dari topik 1–15 dimasukkan sekaligus. Siswa memilih masalah yang realistis dan membuktikan sekurang-kurangnya:
- arsitektur yang memisahkan UI, state, data, dan prosedur;
- model data dengan validasi yang jelas;
- penyimpanan lokal yang sesuai;
- satu alur asinkron atau integrasi perangkat yang relevan (dengan fallback jika tidak tersedia);
- penanganan error dan kondisi offline bila proyek memakai jaringan;
- aksesibilitas dasar;
- test matrix, hasil pengujian, dan daftar perbaikan;
- presentasi keputusan desain dan keterbatasan produk.

Pilihan proyek harus aman dan tidak membutuhkan data pribadi, kredensial, pembayaran, atau layanan backend milik siswa.

## 8. Acceptance criteria editorial

Blueprint hanya boleh dinyatakan lulus setelah:
- semua 16 topik menunjukkan peningkatan nyata dari Intermediate;
- tidak ada topik yang sekadar mengulang Beginner/Intermediate;
- urutan prasyarat antar-topik masuk akal;
- fitur App Inventor yang dipilih diverifikasi melalui dokumentasi resmi sebelum penulisan batch terkait;
- proyek dapat dibuat dengan komponen/blok yang benar-benar tersedia atau keterbatasannya dinyatakan;
- batas privasi, izin, perangkat, dan jaringan tertulis;
- Final Boss dapat menguji keseluruhan kompetensi, bukan hafalan istilah.

## 9. Status integrasi dan runtime

Dokumen ini bukan runtime module. Tidak ada module ID, topic ID, engine ID, assessment ID, enrollment, assignment, publication, atau student release yang boleh ditebak atau dibuat dari blueprint. Integrasi aplikasi hanya boleh disiapkan setelah kontrak konten dan kemampuan reader/editor yang ada diperiksa. Runtime MIT App Inventor/AI2 Companion/Android/APK harus ditandai **Belum diuji** sampai benar-benar dijalankan dan hasilnya dicatat.

## 10. Referensi teknis resmi yang diverifikasi untuk blueprint

- Procedure Blocks: https://appinventor.mit.edu/explore/ai2/support/blocks/procedures.html — prosedur bernama, argumen, dan nilai balik tersedia; tetap perhatikan bahwa prosedur berada pada konteks Screen.
- Dictionary Blocks: https://ai2a.appinventor.mit.edu/reference/blocks/dictionaries.html — Dictionary mendukung nilai teks, angka, boolean, list, dan dictionary lain.
- Web APIs with JSON: https://ai2a.appinventor.mit.edu/reference/other/json-web-apis.html — Web.Get, GotText, responseCode, responseContent, dan JsonTextDecodeWithDictionaries tersedia.
- Connectivity: https://ai2.appinventor.mit.edu/reference/components/connectivity.html — BluetoothClient memakai SPP; BLE memerlukan extension terpisah. Android 12+ memiliki permission Bluetooth yang perlu ditangani.
- Storage: https://ai2.appinventor.mit.edu/reference/components/storage.html — CloudDB memakai Redis daring, DataFile membaca CSV/JSON, dan File memiliki scope penyimpanan.
- Media: https://ai2.appinventor.mit.edu/reference/components/media.html — Camera mengembalikan path melalui AfterPicture; FilePicker.Selection dapat berupa content URI.
- Sensors: https://ai2.appinventor.mit.edu/reference/components/sensors.html — sensor dapat tidak tersedia pada perangkat; LocationSensor menunggu provider/event dan harus diuji pada perangkat fisik.

## 11. Sumber standar internal

- `docs/CURRICULUM_MASTER_RULES.md`
- `docs/CURRICULUM_AUTHORITY.md`
- `docs/LESSON_ENGINE_CONTRACT.md`
- `docs/MIT_APP_INVENTOR_BEGINNER_16_TOPIC_BLUEPRINT.md`
- `docs/MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md`
- Seluruh batch Beginner dan Intermediate, Final Boss, serta laporan audit masing-masing.

