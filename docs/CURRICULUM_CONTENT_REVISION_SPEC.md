# Scratch Beginner — Spesifikasi Audit dan Revisi Konten

Tanggal: 2026-12-20  
Status: **Audit selesai; revisi P0, P1, P2, dan P3 Topik 13 diterapkan ke runtime module 29 pada 2026-12-20**  
Target: branch `preview`  
Sumber kebenaran: Supabase module `29`, 16 topik Scratch Beginner yang sedang aktif.

## 1. Tujuan dan batasan

Dokumen ini menerjemahkan hasil audit isi materi menjadi spesifikasi koreksi yang dapat diuji. Referensi lesson-engine eksternal hanya digunakan untuk mempelajari pola penyajian, urutan praktik, contoh blok, pengujian, dan debugging. Referensi tersebut **tidak** menjadi sumber judul, urutan, proyek, atau pengganti kurikulum aktif.

Ketentuan yang tidak boleh berubah:
- Tetap hanya Scratch Beginner, module ID `29`, 16 topik.
- Pertahankan judul, urutan, ID topik, `engine_topic_id`, 12 learning nodes/topik, quiz keys, 5 soal formal/topik, Final Boss 20 soal, dan seluruh progres siswa.
- Jangan mengubah gate Quiz, aturan percobaan, evaluasi, penyelesaian topik, atau unlock Final Boss.
- Tidak ada perubahan database, migrasi, backend, autentikasi, MPIN, Supabase config, env, atau secret dalam pekerjaan spesifikasi ini.
- Bahasa dan langkah harus dapat diikuti anak kelas kecil, termasuk kelas 1 SD, tanpa menurunkan target kompetensi yang telah terbukti dapat dikerjakan siswa.
- Materi harus tetap berangkat dari judul dan proyek yang sudah ada di b2b-v6.

## 2. Pola pembelajaran yang dituju

Untuk topik yang mengajarkan praktik Scratch, susunan penjelasan ideal:
1. **Tujuan dan gambaran proyek** — hasil yang akan dibuat, tanpa mengganti judul proyek.
2. **Kenali blok** — nama kategori/blok dan fungsi dengan kalimat singkat.
3. **Siapkan panggung dan sprite** — aset, nama sprite, kostum/latar, serta posisi awal.
4. **Bangun sedikit demi sedikit** — langkah bernomor; satu perubahan penting per langkah.
5. **Contoh blok** — tunjukkan skrip yang sedang dibahas, bukan langsung menumpuk semua skrip.
6. **Rangkai kode** — kode lengkap yang konsisten dengan langkah sebelumnya.
7. **Uji proyek** — tindakan siswa dan hasil yang diharapkan.
8. **Cari dan perbaiki kesalahan** — gejala, penyebab yang mungkin, dan satu perbaikan untuk diuji.
9. **Tantangan** — tambahan opsional yang tidak menghalangi keberhasilan proyek inti.
10. **Kirim tugas** — bukti kerja yang jelas dan sesuai proyek.

Tidak semua topik harus dipaksa memiliki kode Scratch lengkap. Topik desain, debugging, playtesting, dan proyek akhir dapat menggunakan diagram, catatan, atau struktur proyek jika memang itu bentuk hasil belajarnya.

## 3. Temuan dan spesifikasi per topik

### Topik 1 — Mengenal Scratch dan Area Kerja
**Proyek saat ini:** Kartu Perkenalan Interaktif.  
**Temuan:** Contoh dialog Kucing memiliki satu blok `katakan` tanpa durasi; dialog Bola juga tanpa durasi. Ini dapat membuat balon dialog menetap dan menutupi dialog berikutnya.  
**Spesifikasi:** Beri durasi yang eksplisit untuk setiap dialog yang memang harus bergantian. Jelaskan bahwa setiap sprite mempunyai skrip sendiri. Tambahkan hasil yang diharapkan setelah bendera hijau diklik.  
**Uji terima:** Kedua sprite menampilkan kalimat sesuai urutan yang dijelaskan dan tidak ada dialog yang tertinggal tanpa alasan.

### Topik 2 — Gerak Sprite dan Koordinat Panggung
**Proyek saat ini:** Jelajahi Empat Titik.  
**Temuan:** Contoh perpindahan empat titik dan kembali ke tengah sudah konsisten. Sebagian instruksi praktik masih sangat ringkas.  
**Spesifikasi:** Pertahankan titik koordinat yang ada. Tambahkan tabel kecil titik tujuan (X, Y), instruksi membaca tanda positif/negatif, dan pemeriksaan bahwa sprite kembali ke (0,0).  
**Uji terima:** Siswa dapat mencocokkan empat titik pada panggung dengan pasangan X/Y dan menguji posisi awal serta posisi akhir.

### Topik 3 — Event dan Urutan Skrip
**Proyek saat ini:** Kartu Ucapan dengan Dua Pemicu.  
**Temuan:** Contoh bendera hijau, klik sprite, dan tombol spasi tersedia, tetapi pemisahan dua skrip pada sprite yang sama perlu dibuat lebih eksplisit.  
**Spesifikasi:** Tunjukkan bahwa setiap topi event memulai skrip terpisah. Beri langkah untuk menambahkan dua skrip pada sprite yang sama dan uji masing-masing pemicu secara terpisah. Jangan menyatukan event menjadi satu skrip.  
**Uji terima:** Bendera hijau, klik sprite, dan tombol spasi hanya menjalankan aksi yang dipasangkan dengan event masing-masing.

### Topik 4 — Tampilan, Kostum, dan Latar
**Proyek saat ini:** Cerita dengan Dua Latar.  
**Temuan:** Contoh menunjukkan dua kostum, tetapi skrip Panggung hanya mengganti latar ke `rumah`; tidak ada contoh perpindahan ke `hutan` untuk adegan kedua.  
**Spesifikasi:** Lengkapi contoh Panggung agar kedua latar benar-benar digunakan dan urutannya jelas. Pisahkan skrip Panggung dari skrip sprite. Jelaskan kapan latar berubah dan kapan kostum berubah.  
**Uji terima:** Proyek menampilkan dua latar yang berbeda dan perubahan kostum/dialog terjadi pada adegan yang sesuai.

### Topik 5 — Suara, Jeda, dan Pengulangan
**Proyek saat ini:** Animasi dengan Irama.  
**Temuan:** Materi praktik dan kode hanya menggunakan kostum berikutnya, tunggu, dan ulangi. Tidak ada blok suara walaupun judul secara eksplisit mencakup suara.  
**Spesifikasi:** Tambahkan blok suara yang sesuai, misalnya `mulai suara` atau `mainkan suara sampai selesai`, dengan penjelasan perbedaan perilakunya. Integrasikan suara ke animasi yang sudah ada; jangan mengganti proyek atau judul. Instruksi harus menyebut cara memilih suara pada tab Suara.  
**Uji terima:** Saat proyek dijalankan, siswa dapat mendengar suara yang dipilih dan menjelaskan peran jeda serta pengulangan. Suara tidak boleh membuat urutan animasi menjadi tidak terprediksi.

### Topik 6 — Sensing dan Kondisi if/else
**Proyek saat ini:** Target yang Memberi Respons.  
**Temuan:** Dalam `ulangi terus`, cabang `kalau tidak` terus-menerus menjalankan `katakan [Coba lagi!] selama 1 detik`. Ini berpotensi membuat balon dialog berulang/berkedip.  
**Spesifikasi:** Pertahankan pembelajaran menyentuh objek dan if/else, tetapi atur respons agar dapat dibaca. Pertimbangkan mengganti tampilan status atau memindahkan pesan “Coba lagi” ke event yang tepat. Jangan menambahkan kompleksitas yang belum diajarkan.  
**Uji terima:** Saat tidak menyentuh target, instruksi tetap terbaca; saat menyentuh target, respons berhasil tampil jelas dan tidak berkedip.

### Topik 7 — Variabel, Skor, dan Status Permainan
**Proyek saat ini:** Kumpul Bintang.  
**Temuan:** Kode menambah skor satu lalu menunggu satu detik. Jika pemain tetap menyentuh bintang, skor dapat bertambah lagi setelah jeda. Penjelasan sekarang menyatakan jeda mencegah penambahan berulang, sehingga klaimnya tidak akurat.  
**Spesifikasi:** Terapkan pola satu sentuhan menghasilkan satu poin. Salah satu pola yang dapat diuji: setelah skor bertambah, tunggu sampai sprite tidak lagi menyentuh bintang sebelum menerima sentuhan berikutnya. Pastikan bintang berpindah/di-reset bila itu bagian dari desain proyek. Sesuaikan penjelasan dengan perilaku kode yang benar-benar dipakai.  
**Uji terima:** Menahan pemain pada bintang yang sama tidak terus menambah skor; melepaskan lalu menyentuh kembali menghasilkan satu poin baru.

### Topik 8 — Operator, Perbandingan, dan Angka Acak
**Proyek saat ini:** Bintang di Tempat Acak.  
**Temuan:** Kode memakai kondisi `Skor > 5`; nilai tepat 5 masuk cabang `kalau tidak`. Materi belum menerangkan batas ini secara eksplisit.  
**Spesifikasi:** Pertahankan operator yang dipilih atau ubah hanya jika tujuan pembelajaran memang menghendaki batas berbeda. Jelaskan contoh nilai 4, 5, dan 6 serta hasil cabangnya. Pastikan teks tantangan dan kriteria keberhasilan konsisten dengan operator.  
**Uji terima:** Siswa dapat memprediksi hasil untuk skor 4, 5, dan 6 tanpa ambigu.

### Topik 9 — Broadcast dan Komunikasi Antar-Sprite
**Proyek saat ini:** Adegan Terkoordinasi.  
**Temuan:** Skrip pengirim `kirim pesan dan tunggu` dan penerima `ketika menerima pesan` sudah selaras.  
**Spesifikasi:** Pertahankan logika. Perjelas urutan membuat nama pesan yang sama pada pengirim dan penerima serta cara menguji bahwa pengirim menunggu penerima.  
**Uji terima:** Dialog penerima terjadi sebelum dialog lanjutan pengirim.

### Topik 10 — Klon Sprite dan Pengelolaan Objek
**Proyek saat ini:** Hujan Objek Terkendali.  
**Temuan:** Kode membuat 10 klon, menurunkan masing-masing klon, lalu menghapus klon. Perlu pemeriksaan visual dan instruksi uji jumlah/akhir klon.  
**Spesifikasi:** Pertahankan pola sprite asli dan perilaku klon. Pisahkan jelas skrip pembuat klon dan skrip saat klon mulai. Jelaskan bahwa `hapus salinan ini` menghapus klon, bukan sprite asli.  
**Uji terima:** Sepuluh klon dibuat sesuai jeda, bergerak turun, dan menghilang; sprite asli tetap tersedia.

### Topik 11 — Debugging dan Desain Interaksi
**Proyek saat ini:** Uji dan Perbaiki untuk Pengguna.  
**Temuan:** Format catatan debugging sudah tepat; contoh perubahan memindahkan inisialisasi skor ke atas loop.  
**Spesifikasi:** Pertahankan pendekatan berbasis reproduksi bug. Tambahkan pemisahan eksplisit antara langkah reproduksi, hasil yang diharapkan, hasil aktual, satu perubahan, dan uji ulang. Jangan memaksa topik ini menjadi tutorial blok baru.  
**Uji terima:** Catatan memungkinkan tutor/teman mengulang bug dan memverifikasi perbaikannya.

### Topik 12 — Game Design: Menulis Aturan Sebelum Coding
**Proyek saat ini:** Rancangan Satu Halaman.  
**Temuan:** Diagram alur merupakan rencana, bukan kode Scratch; hal ini sudah disebutkan.  
**Spesifikasi:** Pertahankan hasil berupa rancangan. Pastikan simbol/arah alur, aturan menang, kontrol, skor, dan kondisi selesai dijelaskan dengan contoh sederhana. Tegaskan bahwa diagram bukan skrip yang ditempel ke Scratch.  
**Uji terima:** Rancangan cukup jelas untuk menjadi acuan implementasi pada proyek berikutnya.

### Topik 13 — Timer, Nyawa, dan Kondisi Game Over
**Proyek saat ini:** Game Waktu dan Nyawa.  
**Temuan:** Timer, pemeriksaan Game Over, dan pengurangan Nyawa menggunakan tiga skrip paralel. Timer hanya berhenti pada nol; saat Nyawa habis, timer masih dapat berjalan. Kode saat ini membatasi Nyawa agar tidak turun di bawah nol.  
**Spesifikasi:** Audit ulang hubungan status permainan dengan timer. Tentukan satu kondisi status selesai yang menghentikan semua perilaku yang seharusnya berhenti. Pertahankan perilaku Nyawa minimum nol sampai pemilik kurikulum memutuskan lain; jangan mengubah keputusan itu diam-diam. Buat urutan pemasangan tiga skrip dan nama variabel sangat jelas.  
**Keputusan pemilik (2026-12-20):** Timer berhenti ketika Nyawa mencapai 0 atau kurang. Nilai Nyawa negatif tetap diperbolehkan untuk latihan debugging; kondisi Game Over harus menggunakan `Nyawa <= 0`, bukan hanya `Nyawa = 0`.  
**Uji terima:** Game Over hanya tampil sekali; timer dan pengurangan Nyawa mengikuti aturan akhir permainan yang disepakati; reset bendera hijau menginisialisasi semua variabel. Nilai Nyawa negatif, bila dipakai sebagai latihan debugging, harus disengaja dan dijelaskan.

### Topik 14 — Level dan Progres Pemain
**Proyek saat ini:** Dua Level.  
**Temuan:** Kode memakai `Skor > 4` untuk berpindah dari Level 1 ke Level 2.  
**Spesifikasi:** Pertahankan aturan minimal lima poin jika itu memang desain proyek. Jelaskan bahwa `lebih dari 4` berarti 5 atau lebih untuk skor bilangan bulat. Pastikan pesan broadcast dan reaksi sprite lain hanya terjadi saat transisi level.  
**Uji terima:** Skor 4 belum menaikkan level; skor 5 menaikkan level satu kali; sprite penerima bereaksi sesuai pesan.

### Topik 15 — Playtesting dan Showcase: Menguji Game Sebelum Rilis
**Proyek saat ini:** Uji dan Tunjukkan.  
**Temuan:** Skenario menang dan format temuan tersedia, tetapi perlu kriteria penilaian hasil uji yang konsisten.  
**Spesifikasi:** Tambahkan daftar skenario minimum (mulai, berhasil/menang, gagal/kalah), kolom hasil aktual, temuan, perbaikan, dan uji ulang. Pertahankan kegiatan meminta orang lain mencoba proyek.  
**Uji terima:** Siswa menyertakan hasil uji yang dapat diperiksa, bukan hanya menyatakan proyek sudah berhasil.

### Topik 16 — Proyek Akhir: Buat Karya Scratch Interaktif
**Proyek saat ini:** Karya Scratch Interaktif.  
**Temuan:** Contoh kode adalah struktur sprite dan tanggung jawabnya, bukan kode lengkap. Itu sesuai untuk proyek terbuka, tetapi labelnya harus tetap jelas.  
**Spesifikasi:** Pertahankan proyek terbuka dan kebebasan karya. Tegaskan bahwa contoh adalah peta struktur, bukan kode siap salin. Tambahkan rubrik minimum: instruksi awal, interaksi, dua sprite, variabel, kondisi, dan pesan/pemicu sesuai rancangan.  
**Uji terima:** Karya dapat dimainkan, tujuan permainan jelas, dan siswa dapat menjelaskan bagian-bagian utama proyeknya.

## 4. Aturan konsistensi lintas topik

- Nama blok harus konsisten dengan label Scratch berbahasa Indonesia yang dipakai dalam materi.
- Setiap kode lengkap harus dapat ditelusuri ke langkah praktik sebelumnya; jangan ada blok baru tanpa pengantar.
- Bedakan skrip Panggung dan skrip sprite, serta sprite asli dan klon.
- Sebutkan nama sprite, variabel, pesan, kostum, dan latar secara konsisten dari persiapan sampai pengujian.
- Setiap langkah uji harus berisi tindakan siswa dan hasil yang diharapkan.
- Tantangan bersifat opsional dan tidak boleh menjadi syarat menyelesaikan proyek inti.
- Jangan menambah atau mengurangi jumlah learning nodes, soal Quiz, atau kunci Quiz hanya untuk menampung revisi teks.

## 5. Rencana validasi sebelum publikasi

1. Periksa bahwa judul dan urutan 16 topik tetap identik dengan module 29.
2. Periksa 12 learning nodes pada setiap topik tetap ada dan urutannya stabil.
3. Periksa semua contoh kode cocok dengan langkah praktik dan nama aset/variabel.
4. Uji logika yang rawan: satu sentuhan-satu poin (Topik 7), batas skor 5 (Topik 8), klon terhapus (Topik 10), dan status Game Over (Topik 13).
5. Minta tutor memeriksa keterbacaan instruksi dan minta siswa mencoba tugas inti; jangan mengklaim child-tested sebelum uji benar-benar dilakukan.
6. Jalankan test suite yang diwajibkan repo untuk perubahan konten/UI terkait.
7. Verifikasi tidak ada perubahan pada progres siswa, Quiz attempts, quiz keys, Final Boss, gate, atau aturan evaluasi.
8. Laporkan file, node, dan perubahan secara rinci sebelum publikasi.

## 6. Status implementasi

- Revisi P0 untuk Topik 4, 5, 6, dan 7 telah diterapkan pada `public.topics.lesson_content` di Supabase module 29.
- Salinan sebelum perubahan disimpan pada `backup_m29_20261218.topic_p0_20261220_before` (4 baris: topic IDs 149–152).
- Verifikasi setelah perubahan: setiap topik tetap memiliki 12 learning nodes dan 5 soal Quiz; seluruh node IDs/order dan `answer_index` Quiz tetap sama.
- Tidak ada perubahan pada Final Boss, progres siswa, Quiz attempts, gate, aturan evaluasi, Auth/MPIN, backend, atau Production.
- Topik 13 tidak disentuh. Keputusan timer saat Game Over karena Nyawa habis tetap menunggu keputusan pemilik.

## 7. Rincian revisi P0 yang diterapkan

| Topik | Perubahan runtime |
|---|---|
| 4 | Contoh kode Stage sekarang memulai dari latar rumah, menunggu dua detik, lalu berpindah ke hutan. Project brief menyatakan urutan dua adegan secara eksplisit. |
| 5 | Suara pendek dipilih melalui tab Suara dan dimainkan sampai selesai di setiap putaran animasi. Objective, review, project brief, challenge, contoh kode, praktik, pengujian, dan troubleshooting diselaraskan. |
| 6 | Contoh kode dan project brief menggunakan blok `katakan` tanpa durasi agar respons berubah sesuai kondisi tanpa hitungan satu detik yang terus dimulai ulang. Praktik dan pengujian diselaraskan. |
| 7 | Skrip penghitungan ditempatkan pada sprite Bintang. Setelah menambah satu poin, Bintang menunggu sampai tidak menyentuh Pemain sebelum berpindah ke posisi acak. Reset Skor dilakukan sekali pada sprite Pemain; skrip Bintang menghitung satu poin per kontak dan menunggu sampai Pemain terpisah sebelum berpindah. Project brief, challenge, praktik, pengujian, troubleshooting, review, dan penjelasan Quiz diselaraskan. |

Topik 13 tetap ditahan. Perubahan pada topik lain yang berstatus P1/P2 belum diterapkan.

## 8. Status revisi P1 — diterapkan 2026-12-20

Backup sebelum perubahan: `backup_m29_20261218.topic_p1_20261220_before` (4 baris: topic IDs 148, 153, 155, 192).

| Topik | Perubahan runtime |
|---|---|
| 3 | Memperjelas bahwa dua pemicu utama harus menjadi dua skrip terpisah. Tombol panah kanan dijelaskan sebagai latihan pemicu tambahan, bukan pengganti struktur proyek utama. Langkah praktik, pengujian, dan troubleshooting diselaraskan. |
| 8 | Menjelaskan secara eksplisit bahwa `Skor > 5` berarti 0–5 masuk cabang kalau tidak dan 6+ masuk cabang Hebat. Praktik menguji nilai 4, 5, dan 6. |
| 10 | Sprite sumber disembunyikan; setiap klon menjalankan tampilkan, bergerak, lalu menghapus dirinya. Praktik uji membedakan sprite asli dari klon dan memeriksa klon yang tertinggal. |
| 14 | Menambahkan skrip reset Level ke 1 saat bendera hijau, menjelaskan ambang Skor 5, dan menambahkan jeda sampai pemain terpisah agar sentuhan tidak diproses berulang tanpa henti. Pengujian mencakup reset, skor 4/5, dan pesan Level2 satu kali. |

Verifikasi setelah perubahan: keempat topik tetap memiliki 12 learning nodes dan 5 soal Quiz. Node IDs/order dan Quiz `answer_index` tetap sama. Backup sebelum perubahan tersedia. Tidak ada perubahan Final Boss, progres siswa, Quiz attempts, gate, aturan evaluasi, Auth/MPIN, backend, atau Production.


## 9. Status revisi P2 — diterapkan 2026-12-20

Backup sebelum perubahan: `backup_m29_20261218.topic_p2_20261220_before` (7 baris: topic IDs 146, 147, 154, 156, 190, 193, 157).

| Topik | Perubahan runtime |
|---|---|
| 1 | Dialog kedua sprite memakai durasi dua detik; instruksi tidak lagi mengandaikan urutan antar-sprite. Bonus memakai sprite ketiga dengan skrip mandiri. |
| 2 | Latihan koordinat diberi contoh empat titik aman dan contoh jalur sprite kedua. |
| 9 | Peran pengirim/penerima, kesamaan nama pesan, dan urutan tunggu diperjelas pada instruksi proyek. |
| 11 | Siswa mendapat cara membuat bug latihan aman pada salinan proyek jika guru belum menyediakan proyek rusak; catatan debugging mencakup langkah, hasil, perubahan, dan uji ulang. |
| 12 | Perancangan difokuskan pada satu tujuan yang terukur; isi dokumen satu halaman dan kriteria dapat diuji diperjelas. |
| 15 | Ketidaksesuaian jumlah perbaikan diselesaikan: satu perbaikan utama wajib, temuan kedua menjadi bonus. |
| 16 | Kriteria proyek akhir dibuat lebih terukur dan mengakomodasi game maupun cerita interaktif, termasuk pengujian dua respons/akhir berbeda. |

Verifikasi: seluruh tujuh topik tetap memiliki 12 learning nodes dan 5 soal Quiz; node IDs/order dan Quiz `answer_index` tidak berubah. Backup tujuh baris tersedia. Tidak ada perubahan Final Boss, progres siswa, Quiz attempts, gate, aturan evaluasi, Auth/MPIN, backend, atau Production.


## 2026-12-20 — Scratch Beginner P3 content corrections (module 29)
- Implementasi memakai blok Scratch `Nyawa < 1` untuk kondisi nol atau negatif karena Scratch tidak menyediakan operator `<=`; secara matematis ini setara dengan `Nyawa <= 0` untuk nilai bilangan bulat.
- Pemilik memilih aturan: Timer berhenti ketika Nyawa mencapai 0 atau kurang; Game Over dipicu jika Waktu = 0 ATAU Nyawa <= 0.
- Nilai Nyawa negatif tetap diperbolehkan sebagai bagian latihan debugging. Tidak ada batas bawah nol yang dipaksakan.
- Timer memakai pemeriksaan Waktu > 0 DAN Nyawa > 0. Setelah jeda satu detik, kondisi diperiksa ulang sebelum Waktu dikurangi, sehingga jika Nyawa habis selama jeda, hitungan Waktu tidak berkurang lagi.
- Variabel Berakhir memastikan pesan Game Over hanya muncul satu kali. Skrip pengurangan Nyawa menunggu pemain tidak lagi menyentuh rintangan agar satu kontak dihitung satu kali.
- Backup sebelum perubahan: `backup_m29_20261218.topic_p3_20261220_before` (1 row, topic ID 191).
- Verifikasi runtime: Topik 13 tetap published; 12 learning nodes dan 5 soal Quiz; node IDs/order serta Quiz answer_index dipertahankan. Tidak ada perubahan pada Final Boss, progres siswa, Quiz attempts, gate, aturan evaluasi, schema/migration, Auth/MPIN, atau Production.
- Contoh kode belum diuji di Scratch Editor dan belum dilakukan child-testing.


## 2026-12-20 — Static technical audit of Scratch Beginner projects
- Static review covered all 16 published module 29 topics, their project instructions, learning-node examples, and project deliverables.
- Two initialization-order risks were corrected in runtime content:
  - Topic 13 (ID 191): a single green-flag initialization script sets Waktu=30, Nyawa=3, Berakhir=0, then broadcasts Mulai. Timer, Game Over monitor, and Nyawa collision scripts start only on receiving Mulai. The timer rechecks Waktu > 0 AND Nyawa > 0 after its one-second wait before decrementing; Game Over is Waktu = 0 OR Nyawa < 1. This keeps Nyawa values below zero valid for debugging.
  - Topic 14 (ID 192): one green-flag initialization script sets Skor=0 and Level=1, then broadcasts MulaiLevel. Level checking and Bintang behavior start only after that broadcast, avoiding stale values from a previous run.
- Backup before these validation corrections: `backup_m29_20261218.topic_validation_20261220_before` (3 rows: topic IDs 153, 191, 192). Earlier P3 backup for Topic 13 is also retained.
- Database verification after corrections: 16/16 topics published; 12 nodes and 5 Quiz questions per topic; 192 nodes and 80 Quiz questions total. Node IDs/order and Quiz answer_index were preserved for Topics 13 and 14.
- Static syntax scan found no `<=` or `>=` comparison operators in code examples; Topic 13 uses Scratch's `Nyawa < 1` to represent zero or negative integer values.
- Topics 12 and 15 intentionally use design/test artifacts rather than executable Scratch projects; Topic 16 provides a project architecture example. These are appropriate deliverables for their learning goals.
- This is a content/static review only. No claim of execution in Scratch Editor or child-testing; those remain outstanding. No app source, schema/migration, student progress, Quiz attempts, Final Boss, gates, evaluation rules, Auth/MPIN, or Production changes.


**Editor test matrix:** [docs/SCRATCH_BEGINNER_EDITOR_TEST_MATRIX.md](./SCRATCH_BEGINNER_EDITOR_TEST_MATRIX.md) — 16-topic checklist for Scratch Editor execution and separate child-testing; all runtime execution checks remain pending.


## 2026-12-22 — Runtime content audit and Workspace classification

Read-only verification of Supabase module 29:
- 16/16 topics published, `order_index` 0–15, 12 learning nodes/topic (192 total), and no missing or duplicate `engine_topic_id` values.
- Module 29 is already active (`is_active = true`). No status write was required.
- Every topic has a project title/instructions and a challenge with a title/instructions. Fourteen challenges contain Scratch starter code; Topic 12's paper-based game design and Topic 15's playtesting are intentional non-code challenges.
- 123/192 learning nodes have a non-empty code example. The `code` field is also present on lesson/practice nodes, so code rendering must remain independent from the node's type.
- Thirteen `Coba Dulu!` nodes are stored as `type: lesson` although their objective is hands-on experimentation. The shared Workspace now routes them to Praktik without changing database types or node order.
- The first overview node on each topic is folded into Brief. Topic-specific Refleksi nodes are rendered in the single optional Reflection stage. No authored content is deleted.
- Stable engine IDs are not display sequence numbers: Topic 16 retains `scratch-foundation-12` and Topics 12–15 retain `-13` through `-16`. Preserve this mapping; display numbering is `order_index + 1`.
- This audit is static/read-only. Scratch Editor execution and child-testing remain outstanding; do not claim the 16 projects have been run in Scratch or tested with children.
