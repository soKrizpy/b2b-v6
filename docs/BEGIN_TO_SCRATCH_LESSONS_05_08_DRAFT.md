# Begin to Scratch — Draft Materi Topik 5–8

> Status: editorial draft untuk Lesson Engine Stage 3. Belum menjadi materi final/published dan belum ditulis ke tabel utama Supabase. Sebelum disetujui, semua langkah dan nama blok perlu diuji langsung di Scratch.

## Standar penyajian

Setiap topik memakai enam tahap Lesson Engine: **Brief**, **Materials**, **Practice**, **Check**, **Challenge** (opsional), dan **Submission** (wajib). Formal Quiz tetap terpisah dan hanya terbuka setelah siswa mengirim proyek serta Tutor mengirim laporan sesi. Check adalah refleksi pemahaman, bukan quiz bernilai.

---

## Topik 5 — Butterfly in the Garden

**Gagasan proyek:** siswa membuat kupu-kupu bergerak mengunjungi beberapa bunga di taman.

### 1. Brief
- **Misi:** buat animasi kupu-kupu yang terbang dari satu bunga ke bunga lain.
- **Tujuan belajar:** memilih sprite dan backdrop, mengatur posisi, serta menggabungkan gerakan dengan jeda.
- **Hasil akhir:** kupu-kupu bergerak menuju minimal dua bunga dan berhenti dengan rapi.

### 2. Materials
- **Sprite:** Butterfly dan minimal dua sprite bunga.
- **Stage:** backdrop taman atau kebun.
- **Konsep:** sprite, backdrop, posisi X/Y, urutan instruksi, dan jeda.
- **Blok yang dikenalkan:** Events — when green flag clicked; Motion — glide secs to x/y dan turn; Looks — next costume dan say for seconds; Control — repeat dan wait seconds.
- **Catatan:** angka koordinat dan durasi dipilih siswa; guru menjelaskan bahwa nilai X/Y menentukan posisi pada Stage.

### 3. Practice
1. Buka proyek baru dan pilih backdrop taman.
2. Tambahkan sprite Butterfly dan dua bunga.
3. Letakkan bunga di posisi berbeda; letakkan kupu-kupu di dekat sisi Stage.
4. Pada Butterfly, pasang event when green flag clicked.
5. Tambahkan glide menuju bunga pertama, lalu gunakan next costume atau turn untuk memberi kesan sayap/arah terbang berubah.
6. Tambahkan wait, lalu say pesan singkat seperti “Halo, bunga!”
7. Gunakan repeat untuk mengulang gerakan kecil atau perubahan costume beberapa kali; setelah itu glide menuju bunga kedua dan akhiri dengan pesan penutup.
8. Klik Green Flag beberapa kali untuk memeriksa urutan gerakan.

### 4. Check
- Sprite mana yang menjalankan perintah glide?
- Apa yang berubah jika tujuan X/Y diganti?
- Mengapa wait membuat animasi terasa tidak terburu-buru?
- Minta siswa menjelaskan urutan perjalanan kupu-kupu.

### 5. Challenge (opsional)
Tambahkan satu bunga lagi dan buat kupu-kupu mengunjunginya. Ubah durasi glide agar perjalanan terlihat lebih halus.

### 6. Submission
- **Wajib:** kirim proyek Scratch yang menampilkan kupu-kupu mengunjungi sedikitnya dua bunga.
- **Bukti:** tautan proyek atau tangkapan layar Stage dan skrip Butterfly.
- **Kriteria Tutor:** backdrop taman terlihat; ada minimal dua tujuan; gerakan berjalan berurutan; siswa dapat menjelaskan satu perubahan koordinat.

**Debugging:** jika kupu-kupu tidak bergerak, pastikan skrip menempel pada sprite Butterfly dan dimulai dengan event Green Flag. Jika kupu-kupu keluar Stage, periksa kembali koordinat tujuan.

---

## Topik 6 — Star Shower

**Gagasan proyek:** bintang-bintang turun dari langit dengan gerakan berulang.

### 1. Brief
- **Misi:** buat hujan bintang sederhana yang terus bergerak.
- **Tujuan belajar:** memahami pengulangan (repeat atau forever), perubahan posisi, dan variasi tampilan.
- **Hasil akhir:** satu atau beberapa bintang bergerak turun dan kembali ke area atas sehingga efek hujan bintang berulang.

### 2. Materials
- **Sprite:** Star; siswa boleh menambahkan beberapa salinan sprite jika siap.
- **Stage:** backdrop malam atau langit.
- **Konsep:** clones, koordinat acak, loop, timing, dan pembuatan objek berulang.
- **Blok yang dikenalkan:** Events — when green flag clicked, when I start as a clone; Control — forever, create clone of myself, delete this clone, if; Operators — pick random; Motion — go to x/y dan change y by; Control — wait seconds.
- **Catatan:** gunakan satu sprite Star sebagai template. Sembunyikan template; setiap clone menampilkan dirinya sendiri, bergerak turun, lalu menghapus dirinya saat mencapai batas bawah. Efek hujan berulang karena template terus membuat clone baru.

### 3. Practice
1. Pilih backdrop langit malam dan tambahkan sprite Star.
2. Letakkan bintang dekat bagian atas Stage.
3. Pada skrip when green flag clicked, sembunyikan template Star, lalu jalankan forever.
4. Di dalam forever, atur posisi template ke x acak (misalnya -220 sampai 220) dan y 170, buat clone of myself, lalu tunggu sekitar 0.4 detik.
5. Buat skrip when I start as a clone: show, lalu forever ubah y sebesar -4.
6. Di dalam loop clone, jika y position kurang dari -170, jalankan delete this clone. Dengan begitu setiap clone dibersihkan setelah keluar dari Stage.
7. Uji beberapa kali dan amati apakah bintang muncul pada posisi acak serta jatuh dengan jeda teratur.

### 4. Check
- Apa perbedaan loop repeat dan forever?
- Mengapa posisi awal perlu diatur?
- Apa yang terjadi jika perubahan Y terlalu besar?
- Minta siswa menunjukkan bagian skrip yang membuat bintang kembali ke atas.

### 5. Challenge (opsional)
Tambahkan dua bintang dengan posisi awal atau kecepatan berbeda. Pastikan gerakannya tidak semuanya tampak serempak.

### 6. Submission
- **Wajib:** kirim proyek dengan efek hujan bintang yang berulang.
- **Bukti:** tautan proyek atau rekaman singkat Stage dan tangkapan layar loop.
- **Kriteria Tutor:** template tidak terlihat; clone muncul pada X acak; clone turun; clone dihapus di bawah Stage; template terus membuat clone baru.

**Debugging:** jika template ikut terlihat, pastikan hide dijalankan pada skrip Green Flag sebelum membuat clone. Jika clone tidak terlihat, pastikan skrip when I start as a clone menjalankan show. Jika clone menumpuk, pastikan kondisi y position kurang dari -170 berada di dalam loop clone dan menjalankan delete this clone.

---

## Topik 7 — Animated Intro

**Gagasan proyek:** siswa membuat layar pembuka animasi untuk game atau cerita.

### 1. Brief
- **Misi:** buat intro singkat yang memperkenalkan judul proyek sebelum karakter muncul.
- **Tujuan belajar:** mengatur urutan tampilan, menggunakan costume atau efek visual, serta mengirim pesan antar-sprite.
- **Hasil akhir:** judul tampil terlebih dahulu, lalu karakter muncul setelah menerima pesan.

### 2. Materials
- **Sprite:** satu sprite judul (misalnya teks sebagai sprite) dan satu karakter.
- **Stage:** backdrop yang sesuai dengan tema proyek.
- **Konsep:** urutan adegan, costume, event, broadcast, dan sinkronisasi.
- **Blok yang dikenalkan:** Events — when green flag clicked, broadcast message, when I receive message; Looks — show, hide, switch costume to, dan say for seconds.
- **Catatan:** nama pesan broadcast harus sama pada pengirim dan penerima.

### 3. Practice
1. Pilih backdrop untuk intro.
2. Tambahkan sprite judul dan sprite karakter.
3. Atur karakter agar tersembunyi saat proyek dimulai menggunakan hide.
4. Atur sprite judul agar terlihat dan menampilkan nama proyek.
5. Setelah judul selesai, kirim pesan dengan broadcast.
6. Pada karakter, gunakan when I receive untuk menjalankan show.
7. Tambahkan gerakan atau dialog singkat setelah karakter muncul.
8. Uji beberapa kali agar urutan intro konsisten.

### 4. Check
- Apa fungsi broadcast?
- Mengapa karakter disembunyikan di awal?
- Apa yang harus sama antara blok broadcast dan when I receive?
- Minta siswa menjelaskan urutan kejadian dari Green Flag sampai karakter muncul.

### 5. Challenge (opsional)
Tambahkan sprite tombol atau teks “Mulai”, lalu buat karakter menyampaikan instruksi singkat sebelum cerita/game dimulai.

### 6. Submission
- **Wajib:** kirim intro dengan judul tampil sebelum karakter.
- **Bukti:** tautan proyek dan tangkapan layar skrip pengirim serta penerima pesan.
- **Kriteria Tutor:** urutan tampilan benar; karakter tidak muncul terlalu awal; broadcast diterima; siswa mampu menjelaskan hubungan kedua skrip.

**Debugging:** jika karakter tidak muncul, periksa nama pesan dan pastikan blok when I receive memakai pesan yang sama. Jika karakter terlihat sejak awal, pastikan hide berjalan saat Green Flag.

---

## Topik 8 — Build a Maze

**Gagasan proyek:** siswa membuat labirin sederhana dan menggerakkan karakter menuju tujuan.

### 1. Brief
- **Misi:** bantu karakter mencapai tujuan tanpa menembus dinding labirin.
- **Tujuan belajar:** membaca input keyboard, mengubah posisi, dan menggunakan deteksi sentuhan untuk aturan permainan.
- **Hasil akhir:** karakter dapat dikendalikan dengan tombol panah, tidak boleh melewati dinding, dan dapat mencapai area tujuan.

### 2. Materials
- **Sprite:** karakter pemain.
- **Stage:** backdrop labirin dengan jalur dan dinding yang jelas; atau sprite dinding terpisah.
- **Konsep:** input keyboard, koordinat, kondisi, sensing, dan aturan menang.
- **Blok yang dikenalkan:** Events — when green flag clicked; Control — forever dan if; Sensing — key pressed? serta touching wall?; Motion — change x/y by; Looks — say.
- **Pilihan implementasi untuk draft ini:** gunakan satu sprite bernama Wall dengan kostum dinding yang membentuk labirin. Dengan begitu siswa cukup memakai sensing touching [Wall]?; jangan mencampur metode touching color pada latihan dasar.

### 3. Practice
1. Siapkan backdrop labirin dengan jalur yang cukup lebar dan titik mulai serta tujuan yang jelas.
2. Tambahkan sprite pemain dan letakkan di titik mulai.
3. Saat Green Flag diklik, kembalikan pemain ke titik mulai.
4. Buat loop forever untuk membaca tombol panah.
5. Saat tombol kanan/kiri ditekan, ubah X sedikit; saat tombol atas/bawah ditekan, ubah Y sedikit.
6. Untuk setiap tombol, gerakkan Player sedikit saja pada satu sumbu (misalnya change x by 4 untuk kanan).
7. Tepat setelah gerakan pada sumbu itu, periksa touching [Wall]?. Jika benar, batalkan gerakan dengan change x by -4. Terapkan pola yang sama untuk kiri, atas, dan bawah dengan membalik nilai perubahan sumbu.
8. Tambahkan sprite Goal di ujung jalur. Jika Player menyentuh Goal, tampilkan pesan “Berhasil!” dan hentikan kontrol permainan agar pemain tidak terus bergerak setelah menang.
9. Uji setiap arah dan sudut labirin; pastikan ketebalan dinding cukup untuk mendeteksi sentuhan.

### 4. Check
- Blok apa yang membaca tombol keyboard?
- Apa fungsi kondisi if?
- Bagaimana proyek mengetahui bahwa pemain menyentuh dinding?
- Mengapa gerakan perlu diuji di setiap arah?

### 5. Challenge (opsional)
Tambahkan timer sederhana atau buat jalur kedua yang lebih menantang. Fitur tambahan tidak boleh menghilangkan aturan tabrakan dinding.

### 6. Submission
- **Wajib:** kirim labirin yang bisa dimainkan, memiliki dinding, titik mulai, dan tujuan.
- **Bukti:** tautan proyek serta tangkapan layar skrip kontrol dan deteksi dinding.
- **Kriteria Tutor:** empat arah dapat dikendalikan; setiap gerakan dibatalkan saat menyentuh Wall; Player tidak menembus dinding; Goal memicu kondisi menang satu kali.

**Debugging:** jika pemain menembus dinding, periksa urutan gerak dan deteksi tabrakan. Jika kontrol tidak merespons, pastikan pemeriksaan tombol berada di dalam loop yang terus berjalan. Jika pesan menang muncul terlalu awal, periksa posisi awal dan sprite Goal.

---

## Checklist QA sebelum materi dipublikasikan

- [ ] Semua nama blok dan kategori cocok dengan versi Scratch yang digunakan.
- [ ] Langkah praktik diuji langsung, bukan hanya diperiksa dari teks.
- [ ] Koordinat, arah perubahan Y, dan batas Stage tidak saling bertentangan.
- [ ] Untuk Topik 6, mekanisme reset bintang diuji agar loop tidak macet.
- [ ] Untuk Topik 7, broadcast dan penerima memakai nama pesan yang identik.
- [ ] Untuk Topik 8, metode deteksi dinding dipilih satu dan diuji pada sudut/tepi.
- [ ] Bukti submission dapat diperiksa Tutor tanpa harus menebak hasil yang diminta.
- [ ] Formal Quiz tetap terpisah dari materi dan Check.
