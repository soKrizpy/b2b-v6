# Scratch Advance — Blueprint 16 Topik

**Status:** Draft persiapan atas persetujuan pemilik pada 2026-12-24. Belum menjadi modul runtime, belum memiliki module ID, belum diimpor ke Supabase, dan belum ditampilkan kepada siswa.  
**Sasaran:** Siswa SMP.  
**Struktur:** Tepat 16 topik = 16 pertemuan.  
**Prasyarat:** Scratch Beginner dan Scratch Intermediate.  
**Arah kompetensi:** Merancang, menganalisis, membangun, menguji, dan mengoptimalkan sistem interaktif yang lebih kompleks. Advance harus memperdalam kemampuan berpikir komputasional; bukan mengulang proyek Intermediate dengan nama berbeda.

## 1. Batas kerja

- Modul 29 Scratch Beginner dan modul 32 Scratch Intermediate adalah referensi isi dan standar pembelajaran; jangan mengubah keduanya.
- Dokumen ini adalah blueprint editorial. Tidak membuat/mengubah row database, module/topic ID, enrollment, assignment, jadwal, progres siswa, Quiz runtime, Final Boss runtime, atau sertifikat.
- Tidak mengubah Auth/MPIN, API, backend, schema, Supabase, environment, CI, deployment, atau Production.
- Jangan menganggap modul Advance aktif atau tersedia bagi siswa sebelum ada persetujuan integrasi terpisah.
- Gunakan shared Lesson Engine dan Student Lesson Workspace yang sama. Tidak membuat alur, komponen, stage, atau sistem penilaian baru.
- Konten, contoh, dan proyek harus benar-benar lebih menantang daripada Intermediate, tetapi tetap realistis dibuat dengan Scratch 3.0.

## 2. Standar Modul 29 yang wajib dipertahankan

Tidak ada standar baru. Setiap topik Advance mengikuti sistem Modul 29:

1. **16 topik / 16 pertemuan.**
2. **12 learning nodes per topik** (192 nodes seluruh modul), dengan urutan belajar bertahap: Brief/tujuan, pengenalan konsep, materi, contoh, persiapan, praktik bertahap, integrasi skrip lengkap, pengujian, debugging, dan rangkuman/refleksi sesuai kebutuhan topik.
3. **Project Brief** untuk setiap topik dengan empat field yang sama: `title`, `description`, `instructions`, dan `referenceUrl`. Instruksi harus konkret, dapat dikerjakan, dan sesuai proyek.
4. **Satu proyek utama per topik**, lengkap dengan rancangan sprite/backdrop/variabel/pesan, skrip yang utuh dan konsisten, hasil yang diharapkan, skenario pengujian, serta diagnosis kesalahan umum.
5. **Satu Misi Bonus opsional per topik**, dengan instruksi dan contoh blok/kode bila tugas meminta siswa menyusun atau mengubah skrip.
6. **Cek Pemahaman:** tepat satu soal pilihan ganda spesifik topik dengan dua opsi (A/B), umpan balik langsung yang menjelaskan alasan, tidak mengonsumsi jatah percobaan Quiz, dan tidak diberi skor formal.
7. **Refleksi:** hanya satu aktivitas setelah Cek Pemahaman, menggunakan tiga pertanyaan standar: “Apa hal baru yang kamu pelajari?”, “Bagian mana yang paling kamu suka?”, dan “Bagian mana yang paling sulit?”. Jangan membuat Refleksi duplikat di tahap lain.
8. **Quiz formal:** tepat lima soal per topik, empat opsi per soal, satu jawaban benar, pembahasan yang menjelaskan alasan. Untuk keseluruhan 80 soal, distribusi kunci A/B/C/D harus seimbang 20/20/20/20. Jangan membuat opsi benar selalu paling panjang atau pola kunci yang mudah ditebak.
9. **Final Boss:** tepat 20 soal integratif untuk seluruh modul, empat opsi per soal, pembahasan, dan distribusi kunci A/B/C/D masing-masing lima soal.
10. Pertahankan gate, aturan percobaan, penyimpanan, urutan stage, dan perilaku Lesson Engine yang sudah berlaku pada Modul 29. Jangan menciptakan mekanisme penilaian atau progres baru.

## 3. Peta 16 topik Advance

| No. | Topik | Kompetensi utama | Proyek utama |
|---:|---|---|---|
| 1 | Analisis Algoritma dan Dekomposisi Masalah | Memecah masalah, pseudocode, flowchart, urutan dan efisiensi langkah | Algorithm Workbench |
| 2 | State Machine dan Arsitektur Perilaku | Merancang state, event, transisi, dan aturan prioritas | Interactive State Lab |
| 3 | Struktur Data: Stack dan Queue | Mengelola data LIFO/FIFO dengan List dan operasi terkontrol | Task Scheduler Simulator |
| 4 | Algoritma Pencarian dan Pengurutan | Linear search, binary search pada data terurut, dan sorting | Data Search Studio |
| 5 | Rekursi dan Pola Fraktal | Memahami base case, perubahan parameter, dan kedalaman rekursi | Fractal Art Generator |
| 6 | Procedural Generation dan Peta Grid | Membuat peta berbasis grid, aturan tetangga, dan variasi level | Procedural Dungeon |
| 7 | Pathfinding dan Navigasi Grid | Memodelkan node/visited/path dan membandingkan strategi pencarian rute | Route Finder |
| 8 | Simulasi Fisika dan Sistem Partikel | Memodelkan kecepatan, percepatan, gaya sederhana, dan interaksi partikel | Physics Sandbox |
| 9 | AI Berbasis Utility dan Perencanaan Aksi | Memberi skor pada pilihan tindakan dan mengelola prioritas perilaku | Adaptive Agent Arena |
| 10 | Arsitektur Event dan Antrean Pesan | Mengelola event, antrean tugas, pemrosesan bertahap, dan konflik data | Event-Driven Simulator |
| 11 | Analisis Data dan Visualisasi Interaktif | Mengumpulkan, membersihkan, mengelompokkan, dan memvisualisasikan data | Data Insight Dashboard |
| 12 | Multiplayer dan Cloud Data | Memahami sinkronisasi, identitas pemain, batas cloud variable, dan konflik update | Shared Score Arena |
| 13 | Optimasi Performa dan Pengelolaan Sumber Daya | Mengurangi loop/clone berlebih, membatasi pekerjaan, dan mengukur performa | Performance Tuning Lab |
| 14 | Pengalaman Pengguna dan Aksesibilitas | Mendesain feedback, kontrol alternatif, keterbacaan, dan adaptive difficulty | Inclusive Game Studio |
| 15 | Integrasi Sistem dan Quality Engineering | Menyusun arsitektur, test plan, regresi, edge case, dan rilis kandidat | Advanced QA Workshop |
| 16 | Proyek Akhir: Interactive Systems Capstone | Merancang dan membangun sistem interaktif orisinal yang terukur dan teruji | Interactive Systems Studio |

## 4. Spesifikasi dan kriteria tiap topik

### Topik 1 — Analisis Algoritma dan Dekomposisi Masalah
- **Tujuan:** Siswa dapat mengubah masalah besar menjadi submasalah, menuliskan pseudocode, lalu membandingkan dua solusi.
- **Konsep:** dekomposisi, abstraksi, pseudocode/flowchart, jumlah langkah sebagai pengantar efisiensi.
- **Proyek:** Algorithm Workbench yang menerima daftar tugas lalu menjalankan dua strategi penyelesaian.
- **Uji:** langkah solusi sesuai urutan; setiap kondisi memiliki keluaran; siswa dapat menjelaskan mengapa satu solusi membutuhkan lebih banyak langkah.
- **Diagnosis:** instruksi ambigu, langkah terlewat, atau kondisi berhenti tidak ditentukan.
- **Bonus:** buat tiga strategi dan bandingkan jumlah langkah pada input berbeda.

### Topik 2 — State Machine dan Arsitektur Perilaku
- **Tujuan:** Siswa memodelkan perilaku sebagai state dan transisi yang eksplisit.
- **Konsep:** finite state machine, state variable, event pemicu, transition table, prioritas transisi.
- **Proyek:** Interactive State Lab untuk karakter dengan state Idle, Explore, Alert, Act, dan Recover.
- **Uji:** setiap transisi memiliki pemicu; state yang tidak valid tidak aktif bersamaan; perubahan state menghasilkan respons yang konsisten.
- **Diagnosis:** dua skrip mengubah state tanpa aturan, transisi tidak memiliki kondisi keluar, atau event diproses berulang.
- **Bonus:** tambahkan state khusus dan buktikan tidak mengganggu transisi lain.

### Topik 3 — Struktur Data: Stack dan Queue
- **Tujuan:** Siswa membedakan LIFO dan FIFO serta menerapkannya dengan List Scratch.
- **Konsep:** stack, queue, push/pop, enqueue/dequeue, kondisi data kosong/penuh.
- **Proyek:** Task Scheduler Simulator yang memproses tugas berdasarkan antrean dan riwayat undo berbasis stack.
- **Uji:** stack mengambil item terakhir lebih dulu; queue mengambil item terlama lebih dulu; operasi pada list kosong ditangani aman.
- **Diagnosis:** indeks list keliru, item dihapus sebelum diproses, atau urutan operasi tercampur.
- **Bonus:** tambahkan prioritas tugas tanpa merusak antrean normal.

### Topik 4 — Algoritma Pencarian dan Pengurutan
- **Tujuan:** Siswa menerapkan pencarian dan pengurutan, lalu menjelaskan syarat penggunaan algoritma.
- **Konsep:** linear search, binary search pada data yang sudah terurut, bubble/insertion sort, perbandingan jumlah langkah.
- **Proyek:** Data Search Studio untuk mencari nilai dan menampilkan proses perbandingan.
- **Uji:** pencarian menemukan data yang ada, memberi hasil yang tepat untuk data yang tidak ada, dan binary search hanya dipakai pada data terurut.
- **Diagnosis:** batas indeks salah, data belum terurut, atau nilai tengah dihitung keliru.
- **Bonus:** bandingkan jumlah perbandingan linear search dan binary search pada dataset yang sama.

### Topik 5 — Rekursi dan Pola Fraktal
- **Tujuan:** Siswa memahami pemanggilan prosedur berulang yang mengecil menuju kondisi dasar.
- **Konsep:** custom block, parameter, base case, recursive case, kedalaman rekursi.
- **Proyek:** Fractal Art Generator yang membentuk pola pohon atau cabang geometris.
- **Uji:** setiap pemanggilan mengurangi ukuran/kedalaman; base case menghentikan proses; batas kedalaman mencegah proyek macet.
- **Diagnosis:** base case tidak pernah tercapai, parameter tidak berubah, atau kedalaman terlalu besar.
- **Bonus:** buat dua pola dengan parameter awal berbeda dan bandingkan hasilnya.

### Topik 6 — Procedural Generation dan Peta Grid
- **Tujuan:** Siswa menghasilkan variasi peta menggunakan aturan, bukan menggambar setiap level secara manual.
- **Konsep:** koordinat grid, representasi tile dengan List, aturan tetangga, validasi jalur.
- **Proyek:** Procedural Dungeon dengan ruang, koridor, rintangan, titik awal, dan tujuan.
- **Uji:** semua tile berada pada grid; titik awal dan tujuan valid; peta yang dihasilkan memiliki setidaknya satu jalur yang dapat ditempuh.
- **Diagnosis:** indeks grid tertukar, koordinat meleset, atau generator membuat tujuan terisolasi.
- **Bonus:** buat beberapa preset ukuran dan tingkat kepadatan rintangan.

### Topik 7 — Pathfinding dan Navigasi Grid
- **Tujuan:** Siswa memodelkan pencarian rute dan membandingkan hasil strategi pencarian.
- **Konsep:** node, neighbor, visited, frontier, parent/path reconstruction; breadth-first search pada grid tanpa bobot.
- **Proyek:** Route Finder yang mencari jalur dari titik awal ke tujuan dan menandai sel yang diperiksa.
- **Uji:** rute tidak melewati dinding; rute berakhir di tujuan; jika tidak ada jalur, program melaporkan kegagalan tanpa loop tak berujung.
- **Diagnosis:** node diproses berulang, tetangga di luar batas, atau parent tidak disimpan.
- **Bonus:** bandingkan jumlah node yang diperiksa pada dua peta berbeda. Jangan mengklaim algoritma menemukan jalur terpendek jika syarat BFS tidak dipenuhi.

### Topik 8 — Simulasi Fisika dan Sistem Partikel
- **Tujuan:** Siswa membangun simulasi gerak yang memperbarui posisi berdasarkan kecepatan dan percepatan.
- **Konsep:** posisi, velocity, acceleration, gaya sederhana, pantulan/gesekan sebagai model pendekatan.
- **Proyek:** Physics Sandbox dengan beberapa partikel yang bergerak dan berinteraksi.
- **Uji:** posisi diperbarui secara konsisten; kecepatan berubah sesuai aturan; partikel dibatasi dan tidak menghasilkan clone tak terbatas.
- **Diagnosis:** urutan update keliru, nilai kecepatan tidak diinisialisasi, atau pantulan terjadi berulang pada satu kontak.
- **Bonus:** tambahkan kontrol parameter gravitasi dan bandingkan lintasan.

### Topik 9 — AI Berbasis Utility dan Perencanaan Aksi
- **Tujuan:** Siswa membuat agen yang memilih tindakan berdasarkan skor kebutuhan/kondisi.
- **Konsep:** utility score, bobot keputusan, prioritas, cooldown, state transition.
- **Proyek:** Adaptive Agent Arena dengan agen yang memilih bertahan, mencari sumber daya, atau menyerang.
- **Uji:** skor tiap aksi dapat ditelusuri; aksi dengan skor tertinggi dipilih; kondisi seri memiliki aturan pemutus yang konsisten.
- **Diagnosis:** bobot tidak sebanding, kondisi saling meniadakan, atau agen berganti aksi terlalu cepat.
- **Bonus:** ubah bobot dan amati bagaimana strategi agen berubah.

### Topik 10 — Arsitektur Event dan Antrean Pesan
- **Tujuan:** Siswa mengatur event asynchronous agar tugas diproses dengan urutan yang dapat diprediksi.
- **Konsep:** event-driven design, message queue dengan List, producer/consumer, kepemilikan data.
- **Proyek:** Event-Driven Simulator untuk mengantrekan perintah beberapa objek.
- **Uji:** event diproses sekali sesuai urutan; antrean kosong berhenti aman; satu data penting memiliki pengelola yang jelas.
- **Diagnosis:** pesan hilang, tugas diproses dua kali, atau beberapa skrip menulis variabel bersama tanpa koordinasi.
- **Bonus:** tambahkan prioritas event dan dokumentasikan konsekuensinya.

### Topik 11 — Analisis Data dan Visualisasi Interaktif
- **Tujuan:** Siswa mengolah dataset sederhana dan mengubah hasilnya menjadi visualisasi yang dapat dibaca.
- **Konsep:** agregasi, rata-rata, minimum/maksimum, filter, kategori, skala visual.
- **Proyek:** Data Insight Dashboard yang menampilkan grafik batang/indikator dari data simulasi.
- **Uji:** hasil hitung sesuai dataset; filter tidak mengubah data sumber; skala visual tidak menyesatkan.
- **Diagnosis:** pembagi rata-rata salah, data kosong tidak ditangani, atau tinggi grafik tidak sesuai rentang nilai.
- **Bonus:** tambahkan perbandingan dua kelompok dan jelaskan temuan yang terlihat.

### Topik 12 — Multiplayer dan Cloud Data
- **Tujuan:** Siswa memahami pertukaran data antar-pemain dan batas teknis cloud variable Scratch.
- **Konsep:** cloud variable numerik, identitas pemain, protokol pesan sederhana, sinkronisasi, konflik update, rate limit.
- **Proyek:** Shared Score Arena dengan papan skor bersama atau permainan giliran sederhana.
- **Uji:** data yang dibagikan mengikuti format yang disepakati; update tidak saling menimpa tanpa aturan; proyek tetap memberi penjelasan jika cloud tidak tersedia.
- **Diagnosis:** data teks disimpan seolah cloud variable mendukung teks, terlalu banyak update, atau dua pemain menulis nilai yang sama tanpa protokol.
- **Bonus:** buat simulasi dua pemain lokal sebelum mencoba cloud. Jelaskan batas fitur cloud Scratch dan jangan menjanjikan multiplayer real-time penuh jika implementasinya tidak mendukung.
- **Catatan:** validasi harus memakai aturan Scratch 3.0 terkini; jangan menyimpan informasi pribadi siswa.

### Topik 13 — Optimasi Performa dan Pengelolaan Sumber Daya
- **Tujuan:** Siswa menemukan bottleneck dan memperbaiki performa tanpa mengubah perilaku yang benar.
- **Konsep:** profiling sederhana, loop cost, clone lifecycle, update frequency, optimasi berbasis pengukuran.
- **Proyek:** Performance Tuning Lab dengan versi awal yang sengaja boros dan versi hasil optimasi.
- **Uji:** jumlah clone dibatasi; clone dihapus ketika tidak diperlukan; frekuensi update sesuai kebutuhan; hasil sebelum/sesudah dibandingkan dengan ukuran yang sama.
- **Diagnosis:** optimasi dilakukan tanpa baseline, perubahan merusak perilaku, atau pekerjaan mahal tetap berjalan saat game berhenti.
- **Bonus:** buat laporan singkat metrik sebelum/sesudah optimasi.

### Topik 14 — Pengalaman Pengguna dan Aksesibilitas
- **Tujuan:** Siswa merancang interaksi yang jelas dan dapat digunakan oleh pemain dengan kebutuhan berbeda.
- **Konsep:** feedback, affordance, kontrol alternatif, kontras, ukuran teks, audio/visual cues, adaptive difficulty.
- **Proyek:** Inclusive Game Studio yang menyediakan pengaturan kontrol dan tingkat tantangan.
- **Uji:** instruksi mudah dipahami; aksi memiliki feedback; informasi penting tidak hanya disampaikan lewat warna atau suara; pengaturan dapat diubah.
- **Diagnosis:** tombol tidak memberi respons, teks sulit dibaca, atau petunjuk hanya mengandalkan satu jenis sensor.
- **Bonus:** lakukan uji kegunaan dengan teman dan revisi berdasarkan temuan, bukan asumsi.

### Topik 15 — Integrasi Sistem dan Quality Engineering
- **Tujuan:** Siswa menyusun rencana integrasi, test case, regresi, dan kriteria rilis.
- **Konsep:** kontrak antar-komponen, test case, edge case, regression testing, defect severity.
- **Proyek:** Advanced QA Workshop untuk menguji beberapa subsistem yang digabung.
- **Uji:** setiap fitur punya kriteria lulus; tes normal dan edge case dicatat; bug diperbaiki satu per satu dan tes regresi dijalankan.
- **Diagnosis:** hanya menguji jalur sukses, mengubah banyak bagian sekaligus, atau tidak mengulang tes setelah perbaikan.
- **Bonus:** lakukan code review berpasangan menggunakan checklist arsitektur dan keterbacaan.

### Topik 16 — Proyek Akhir: Interactive Systems Capstone
- **Tujuan:** Siswa merancang, membangun, menguji, dan mempresentasikan sistem interaktif orisinal.
- **Konsep:** integrasi sesuai kebutuhan dari algoritma, state machine, struktur data, pathfinding/simulasi, AI, event, data, optimasi, dan UX.
- **Proyek:** Interactive Systems Studio; bentuk karya dapat berupa game strategi, simulasi, puzzle prosedural, atau sistem visual interaktif.
- **Uji:** proposal menjelaskan masalah/pengguna; sistem punya arsitektur yang dapat dijelaskan; fitur inti berfungsi; test plan dijalankan; hasil dan keterbatasan dipresentasikan.
- **Diagnosis:** ruang lingkup terlalu besar, data tidak memiliki pemilik, tidak ada kondisi berhenti, atau pengujian hanya dilakukan pada satu skenario.
- **Bonus:** tambahkan satu fitur orisinal yang didukung alasan desain dan hasil uji.

## 5. Standar penulisan 12 learning nodes

Gunakan 12 node untuk setiap topik, dengan isi yang disesuaikan kebutuhan konsep—bukan menyalin paragraf yang sama:
1. Misi dan hasil karya yang akan dibuat.
2. Masalah yang akan diselesaikan dan konteks penggunaannya.
3. Konsep inti pertama.
4. Konsep inti kedua/prasyarat yang diperlukan.
5. Kenali blok Scratch dan data yang digunakan.
6. Rancang sprite, backdrop, List, variabel, dan pesan.
7. Praktik tahap pertama dengan contoh yang dapat dicoba.
8. Praktik tahap kedua dengan perubahan terukur.
9. Integrasi skrip lengkap per sprite/komponen.
10. Pengujian dengan input, kondisi awal, dan hasil yang diharapkan.
11. Debugging: gejala, kemungkinan penyebab, pemeriksaan, dan perbaikan.
12. Rangkuman hasil dan jembatan ke pengembangan/Refleksi.

Node harus memisahkan Materi dan Praktik sesuai maksud instruksinya. Jika siswa diminta menyusun/mengubah/menguji blok, berikan contoh kode yang valid dan dapat disalin. Label sprite atau konteks penjelas bukan bagian dari kode. Skrip lengkap harus konsisten dengan langkah sebelumnya; skrip yang berbeda sprite ditandai jelas. Jangan menyajikan pseudocode sebagai blok Scratch yang seolah-olah valid.

## 6. Kualitas bahasa dan tingkat SMP

- Bahasa Indonesia jelas, lugas, menghargai kecerdasan remaja, dan tidak kekanak-kanakan.
- Istilah teknis diperkenalkan dengan definisi singkat dan contoh konkret.
- Hindari paragraf panjang yang menunda praktik. Materi mengarah cepat ke percobaan dan analisis.
- Tantangan harus meminta alasan, prediksi, pembuktian, perbandingan, atau evaluasi—bukan sekadar menambah sprite.
- Jangan mengklaim fitur Scratch yang tidak tersedia. Uji semua blok, custom block, clone, List, cloud variable, dan perilaku runtime terhadap Scratch 3.0.
- Setiap proyek memiliki kriteria keberhasilan yang dapat diamati dan test case yang dapat diulang.
- Pastikan proyek dapat diselesaikan dalam satu pertemuan dengan ruang lingkup minimum yang jelas; bonus tidak menjadi syarat lulus.

## 7. Gerbang mutu sebelum dianggap selesai

- **Audit urutan:** seluruh 16 topik membangun kompetensi bertahap dan tidak menduplikasi Intermediate.
- **Audit konten:** 16 × 12 = 192 learning nodes; setiap node memiliki tujuan dan penempatan stage yang tepat.
- **Audit proyek:** 16 Project Brief (empat field), 16 proyek utama, 16 bonus opsional; kode dan hasil uji saling cocok.
- **Audit asesmen:** 16 Cek A/B; 80 Quiz formal (5/topik, 4 opsi) dengan distribusi jawaban A/B/C/D 20/20/20/20; satu Refleksi setelah Cek per topik; Final Boss 20 soal dengan 5 kunci per opsi.
- **Audit bahasa:** sesuai siswa SMP, tidak bertele-tele, istilah konsisten.
- **Audit teknis:** blok valid Scratch 3.0, tidak ada kode fiktif, semua contoh lengkap diuji di Scratch Editor.
- **Audit pembelajaran:** uji keterbacaan dan durasi bersama siswa sasaran SMP; revisi berdasarkan hasil nyata.
- **Audit sistem:** gunakan alur, gate, dan tampilan Modul 29; tidak menambah aturan aplikasi.

## 8. Tahapan pengerjaan

1. **Blueprint:** peta 16 topik, kompetensi, proyek, dan kriteria uji — dokumen ini.
2. **Audit progresi:** bandingkan setiap topik dengan seluruh topik Intermediate agar tidak ada pengulangan dangkal.
3. **Authoring batch 1–4:** topik 1–4, masing-masing 12 node, proyek, bonus, Cek A/B, Refleksi, dan 5 Quiz.
4. **Authoring batch 5–8:** format dan kontrak sama.
5. **Authoring batch 9–12:** format dan kontrak sama.
6. **Authoring batch 13–16:** format dan kontrak sama.
7. **Final Boss:** 20 soal integratif setelah 16 topik lolos audit konten.
8. **Audit menyeluruh:** jumlah node/soal, distribusi kunci, validitas blok, konsistensi proyek, bahasa, dan duplikasi.
9. **Handoff:** integrasi runtime, module/topic IDs, assignment, enrollment, dan aktivasi merupakan pekerjaan terpisah yang memerlukan persetujuan eksplisit.

Blueprint ini tidak mengaktifkan modul dan tidak mengubah data runtime.
