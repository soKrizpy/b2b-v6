# Begin to Scratch — Draft Materi Topik 9–12

> Status: editorial draft untuk Lesson Engine Stage 3. Belum menjadi materi final/published dan belum ditulis ke tabel utama Supabase. Uji setiap urutan blok langsung di Scratch sebelum persetujuan.

Setiap topik memakai enam tahap: **Brief**, **Materials**, **Practice**, **Check**, **Challenge** (opsional), dan **Submission** (wajib). Formal Quiz tetap terpisah; Check bukan quiz bernilai.

---

## Topik 9 — Tebak Gambar

**Gagasan proyek:** pemain menebak objek berdasarkan petunjuk dan mendapat umpan balik.

### 1. Brief
- **Misi:** buat permainan tebak gambar dengan satu pertanyaan dan pilihan jawaban melalui keyboard.
- **Tujuan belajar:** menggunakan pertanyaan, kondisi, dan variabel untuk menyimpan jawaban atau skor.
- **Hasil akhir:** permainan menampilkan petunjuk, menerima jawaban, lalu memberi feedback benar atau coba lagi.

### 2. Materials
- **Sprite:** satu karakter pembawa kuis dan satu gambar objek yang dapat ditampilkan.
- **Stage:** backdrop sederhana agar petunjuk mudah dibaca.
- **Konsep:** ask and wait, answer, if/else, variabel skor, dan feedback.
- **Blok:** Sensing — ask and wait, answer; Control — if/else; Variables — set/change; Looks — say, show, hide; Events — when green flag clicked.
- **Variabel:** buat variabel Skor untuk menyimpan hasil. Tentukan satu jawaban target, misalnya apel, sebelum membuat kondisi.

### 3. Practice
1. Pilih backdrop sederhana dan tambahkan sprite pemandu serta sprite gambar.
2. Atur gambar agar tersembunyi di awal; tampilkan petunjuk terlebih dahulu.
3. Saat Green Flag diklik, atur Skor menjadi 0.
4. Gunakan ask and wait untuk bertanya, misalnya “Buah apa yang berwarna merah dan sering dimakan?”
5. Gunakan if/else untuk membandingkan answer dengan jawaban target.
6. Jika benar, ubah Skor dengan menambah 1, tampilkan gambar, dan ucapkan “Benar!”
7. Jika salah, tampilkan “Belum tepat, coba perhatikan petunjuknya.”
8. Jika jawaban benar, tampilkan sprite gambar dengan show; jika salah, biarkan gambar tersembunyi dan tampilkan petunjuk tambahan atau pesan coba lagi.
9. Jalankan ulang proyek dan coba jawaban benar serta salah.

### 4. Check
- Apa fungsi ask and wait?
- Dari mana blok answer mendapatkan isi jawaban?
- Mengapa Skor diatur menjadi 0 saat permainan dimulai?
- Apa perbedaan feedback pada cabang if dan else?

### 5. Challenge (opsional)
Tambahkan pertanyaan kedua dengan objek berbeda. Pastikan skor tidak di-reset di tengah permainan.

### 6. Submission
- **Wajib:** kirim permainan tebak gambar dengan petunjuk, input jawaban, feedback benar/salah, dan skor.
- **Bukti:** tautan proyek serta tangkapan layar skrip ask/answer dan kondisi if/else.
- **Kriteria Tutor:** pertanyaan dapat dijawab; dua cabang feedback berfungsi; skor dimulai dari 0 dan bertambah hanya saat jawaban benar.

**Debugging:** jika semua jawaban dianggap salah, periksa ejaan dan huruf besar/kecil pada teks pembanding. Jika skor bertambah berulang, pastikan penambahan hanya ada di cabang jawaban benar dan pertanyaan tidak dievaluasi berulang tanpa sengaja.

---

## Topik 10 — Catch the Apple

**Gagasan proyek:** pemain menggerakkan keranjang untuk menangkap apel yang jatuh dan memperoleh skor.

### 1. Brief
- **Misi:** tangkap apel yang jatuh dengan menggerakkan keranjang ke kiri dan kanan.
- **Tujuan belajar:** membaca input keyboard, menggerakkan objek jatuh, mendeteksi sentuhan, dan menghitung skor.
- **Hasil akhir:** apel jatuh dari posisi acak; saat menyentuh keranjang, skor bertambah dan apel muncul kembali di atas.

### 2. Materials
- **Sprite:** Basket dan Apple.
- **Stage:** backdrop kebun atau latar permainan sederhana.
- **Variabel:** Skor.
- **Konsep:** keyboard input, loop, random position, collision, dan reset objek.
- **Blok:** Events — when green flag clicked; Control — forever, if; Sensing — key pressed?, touching Basket?; Motion — change x/y by, go to x/y, pick random; Variables — set/change; Looks — say.

### 3. Practice
1. Tambahkan sprite Basket dan Apple.
2. Buat variabel Skor untuk semua sprite; atur nilainya menjadi 0 saat Green Flag diklik.
3. Pada Basket, buat loop forever yang membaca tombol panah kiri dan kanan, lalu mengubah posisi X sedikit.
4. Pada Apple, atur posisi awal ke nilai X acak dan Y di atas Stage.
5. Buat loop forever pada Apple: ubah Y sebesar -5 setiap langkah, lalu periksa sentuhan dengan Basket.
6. Jika menyentuh Basket, tambah Skor satu kali, atur X ke angka acak (misalnya -220 sampai 220), dan Y ke 170.
7. Jika Y kurang dari -170 tanpa menyentuh Basket, atur X ke angka acak dan Y ke 170 tanpa menambah Skor.
8. Tambahkan jeda sangat singkat (misalnya 0.02 detik) di dalam loop agar gerak dan pemeriksaan berjalan teratur.
9. Uji gerakan keranjang, tangkapan apel, dan reset apel.

### 4. Check
- Sprite mana yang membaca tombol panah?
- Mengapa posisi X apel dibuat acak?
- Kapan skor harus bertambah?
- Apa yang harus terjadi jika apel mencapai bawah tanpa tertangkap?

### 5. Challenge (opsional)
Tambahkan apel kedua dengan kecepatan berbeda. Pastikan setiap apel yang tertangkap hanya menambah satu poin.

### 6. Submission
- **Wajib:** kirim game yang dapat dimainkan dengan kontrol keranjang, apel jatuh, deteksi tangkapan, dan skor.
- **Bukti:** tautan proyek serta tangkapan layar skrip Basket, Apple, dan variabel Skor.
- **Kriteria Tutor:** kontrol kiri/kanan bekerja; apel jatuh dan reset; skor bertambah satu kali per tangkapan; apel yang lolos tidak memberi poin.

**Debugging:** jika skor bertambah berkali-kali saat sprite masih bersentuhan, reset posisi apel segera setelah skor bertambah atau gunakan status tangkapan agar satu kontak hanya dihitung sekali. Jika apel tidak jatuh, periksa loop dan arah perubahan Y.

---

## Topik 11 — Broadcast: Mengatur Pergantian Adegan

**Gagasan proyek:** siswa membuat cerita dengan beberapa adegan yang dikendalikan oleh pesan broadcast.

### 1. Brief
- **Misi:** buat cerita pendek dengan minimal dua adegan yang berpindah sesuai urutan.
- **Tujuan belajar:** memahami broadcast, when I receive, dan pembagian tanggung jawab antar-sprite.
- **Hasil akhir:** setiap adegan tampil pada waktu yang tepat; karakter dan backdrop tidak saling tumpang tindih.

### 2. Materials
- **Sprite:** satu karakter utama dan satu sprite pengendali adegan (atau karakter sebagai pengirim pesan).
- **Stage:** dua backdrop bernama Adegan 1 dan Adegan 2.
- **Pesan:** buat nama pesan konsisten, misalnya mulai_adegan_2.
- **Konsep:** event-driven programming, broadcast, penerima pesan, hide/show, dan backdrop switching.
- **Blok:** Events — when green flag clicked, broadcast, when I receive; Looks — switch backdrop to, show, hide, say for seconds.

### 3. Practice
1. Siapkan dua backdrop dan satu karakter.
2. Saat Green Flag diklik, tampilkan Adegan 1 dan atur kondisi awal karakter.
3. Jalankan dialog atau aksi singkat pada adegan pertama.
4. Setelah adegan pertama selesai, kirim pesan mulai_adegan_2.
5. Pada Stage, gunakan when I receive mulai_adegan_2 untuk mengganti backdrop ke Adegan 2.
6. Pada karakter, gunakan pesan yang sama untuk menjalankan aksi atau dialog adegan kedua.
7. Pastikan setiap sprite memiliki kondisi awal yang jelas agar tidak tertinggal di adegan sebelumnya.
8. Uji dengan Green Flag beberapa kali untuk memastikan cerita selalu dimulai dari Adegan 1.

### 4. Check
- Apa yang dilakukan broadcast?
- Mengapa beberapa objek dapat merespons pesan yang sama?
- Mengapa kondisi awal perlu diatur setiap kali Green Flag diklik?
- Bagaimana memastikan pesan adegan kedua tidak dikirim terlalu cepat?

### 5. Challenge (opsional)
Tambahkan adegan ketiga dengan pesan baru. Gunakan pola penamaan pesan yang konsisten.

### 6. Submission
- **Wajib:** kirim cerita dua adegan dengan pergantian backdrop yang dikendalikan broadcast.
- **Bukti:** tautan proyek dan tangkapan layar skrip pengirim, Stage, serta penerima pesan.
- **Kriteria Tutor:** urutan adegan konsisten; pesan diterima; backdrop dan aksi karakter selaras; proyek dapat diulang dari awal.

**Debugging:** jika backdrop tidak berubah, cocokkan nama pesan pada broadcast dan when I receive. Jika sprite tertinggal dari adegan sebelumnya, atur hide/show atau posisi awal secara eksplisit.

---

## Topik 12 — Game Hindari Rintangan: Kontrol dan Tabrakan

**Gagasan proyek:** pemain menghindari rintangan yang bergerak dan kembali ke kondisi aman ketika terjadi tabrakan.

### 1. Brief
- **Misi:** gerakkan karakter untuk menghindari rintangan selama mungkin atau sampai mencapai tujuan.
- **Tujuan belajar:** menggabungkan kontrol keyboard, gerakan rintangan, deteksi sentuhan, dan restart yang adil.
- **Hasil akhir:** pemain dapat bergerak, rintangan bergerak, dan tabrakan memicu respons yang jelas.

### 2. Materials
- **Sprite:** Player dan Obstacle.
- **Stage:** arena permainan dengan area gerak yang jelas.
- **Konsep:** keyboard input, loop, obstacle movement, touching, reset position, dan jeda setelah tabrakan.
- **Blok:** Events — when green flag clicked; Control — forever, if, wait; Sensing — key pressed?, touching Player?; Motion — change x/y by, go to x/y; Looks — say, hide, show.

### 3. Practice
1. Tambahkan Player dan Obstacle, lalu atur posisi awal yang tidak saling bersentuhan.
2. Saat Green Flag diklik, atur Player ke titik mulai dan Obstacle ke titik awal lintasannya.
3. Pada Player, buat loop forever untuk membaca tombol panah dan mengubah posisi sesuai arah.
4. Pada Obstacle, buat loop yang menggerakkan rintangan melintasi arena.
5. Atur agar rintangan kembali ke titik awal setelah melewati batas arena.
6. Pada Player, setelah setiap perubahan posisi, periksa touching [Obstacle]?. Jika benar, kembalikan Player ke posisi awal, lalu tunggu sekitar 0.5 detik sebelum kontrol berlanjut.
7. Pada Obstacle, pastikan gerakannya memiliki batas dan kembali ke titik awal setelah melewati arena.
8. Uji tabrakan dari beberapa arah dan pastikan reset tidak berjalan terus-menerus.

### 4. Check
- Skrip mana yang membaca tombol pemain?
- Bagaimana rintangan bergerak tanpa dikendalikan pemain?
- Apa yang harus terjadi ketika Player menyentuh Obstacle?
- Mengapa reset harus memberi kesempatan pemain memahami penyebabnya?

### 5. Challenge (opsional)
Tambahkan rintangan kedua dengan lintasan berbeda. Pastikan setiap tabrakan ditangani dengan cara yang konsisten.

### 6. Submission
- **Wajib:** kirim game dengan kontrol pemain, rintangan bergerak, deteksi tabrakan, dan restart yang dapat diuji.
- **Bukti:** tautan proyek serta tangkapan layar skrip kontrol, gerak rintangan, dan kondisi tabrakan.
- **Kriteria Tutor:** input bekerja; rintangan bergerak dan reset; tabrakan terdeteksi; restart tidak membuat proyek macet atau memicu reset terus-menerus.

**Debugging:** jika tabrakan tidak terdeteksi, periksa nama sprite pada blok touching. Jika reset berulang, pastikan Player dipindahkan keluar dari area sentuhan sebelum loop memeriksa kondisi lagi atau gunakan jeda/status tabrakan yang terkontrol.

---

## Checklist QA sebelum materi dipublikasikan

- [ ] Semua nama sprite, variabel, pesan, dan backdrop didefinisikan sebelum digunakan.
- [ ] Blok Scratch dan kategori cocok dengan versi Scratch yang digunakan.
- [ ] Tebak Gambar diuji dengan input benar dan salah.
- [ ] Catch the Apple diuji untuk satu kali skor per tangkapan.
- [ ] Broadcast diuji pada pengulangan Green Flag dan tidak meninggalkan sprite dalam kondisi salah.
- [ ] Game Hindari Rintangan diuji untuk tabrakan, reset, dan pemulihan permainan.
- [ ] Setiap Submission menghasilkan bukti yang dapat dinilai Tutor.
- [ ] Formal Quiz tetap terpisah dari materi dan Check.
