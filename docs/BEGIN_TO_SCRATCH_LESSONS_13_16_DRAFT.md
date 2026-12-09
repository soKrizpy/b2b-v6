# Begin to Scratch — Draft Materi Topik 13–16

> Status: editorial draft untuk Lesson Engine Stage 3. Belum menjadi materi final/published dan belum ditulis ke tabel utama Supabase. Semua urutan blok, variabel, dan perilaku permainan harus diuji langsung di Scratch sebelum persetujuan.

Setiap topik memakai enam tahap: **Brief**, **Materials**, **Practice**, **Check**, **Challenge** (opsional), dan **Submission** (wajib). Formal Quiz tetap terpisah; Check bukan quiz bernilai.

---

## Topik 13 — Skor, Nyawa, dan Timer: Mengelola Status Game

**Gagasan proyek:** siswa menambahkan sistem skor, nyawa, dan timer pada game sederhana.

### 1. Brief
- **Misi:** buat game singkat yang mencatat keberhasilan, membatasi kesempatan, dan menghentikan permainan saat waktunya habis.
- **Tujuan belajar:** membuat dan menginisialisasi variabel, memperbarui status berdasarkan kejadian, serta menentukan kondisi akhir.
- **Hasil akhir:** game memiliki Skor, Nyawa, dan Timer yang berubah sesuai aktivitas dan menampilkan kondisi selesai.

### 2. Materials
- **Sprite:** Player, Target, dan satu sprite penghalang sederhana.
- **Stage:** arena permainan.
- **Variabel untuk semua sprite:** Skor, Nyawa, Timer, GameAktif (1 = permainan berjalan, 0 = selesai).
- **Konsep:** variable scope, initial value, event, collision, countdown, dan end condition.
- **Blok:** Events — when green flag clicked; Control — forever, repeat until, if; Sensing — touching; Variables — set, change; Operators — greater than, less than or equal; Looks — say, show, hide; Control — wait seconds.

### 3. Practice
1. Buat variabel Skor, Nyawa, dan Timer untuk semua sprite.
2. Pada skrip awal permainan, atur Skor menjadi 0, Nyawa menjadi 3, Timer menjadi 30, dan GameAktif menjadi 1.
3. Buat aturan skor: ketika Player menyentuh Target, tambah Skor satu poin lalu pindahkan Target agar kontak yang sama tidak dihitung berkali-kali.
4. Buat aturan nyawa: ketika Player menyentuh penghalang, kurangi Nyawa satu kali untuk kejadian tabrakan tersebut.
5. Setelah pengurangan nyawa, pindahkan Player ke posisi aman atau beri jeda/invulnerability singkat agar satu tabrakan tidak mengurangi banyak nyawa dalam satu sentuhan.
6. Buat skrip countdown terpisah: repeat until Timer = 0, wait 1 seconds, change Timer by -1. Setelah loop, kirim broadcast GAME_SELESAI.
7. Setelah setiap perubahan Nyawa, jika Nyawa <= 0 kirim broadcast GAME_SELESAI. Pada penerima GAME_SELESAI, atur GameAktif menjadi 0 dan tampilkan pesan akhir. Semua loop kontrol, gerak, dan collision harus berjalan dengan syarat GameAktif = 1; dengan demikian seluruh sistem berhenti secara konsisten.
8. Pastikan Timer tidak dikurangi lagi setelah mencapai 0 dan tabrakan tidak mengurangi Nyawa berulang selama satu sentuhan.
9. Uji tangkapan target, tabrakan, dan waktu habis secara terpisah.

### 4. Check
- Mengapa semua variabel diatur ulang saat Green Flag diklik?
- Apa yang mencegah satu tabrakan mengurangi banyak nyawa?
- Kapan Timer harus berhenti?
- Apa perbedaan kondisi game over karena Nyawa habis dan karena Timer habis?

### 5. Challenge (opsional)
Tambahkan bonus skor atau satu nyawa tambahan yang hanya dapat diperoleh satu kali. Pastikan aturan baru tidak membuat status dapat bertambah tanpa batas.

### 6. Submission
- **Wajib:** kirim game dengan Skor, Nyawa, Timer, dan kondisi akhir yang berfungsi.
- **Bukti:** tautan proyek serta tangkapan layar ketiga variabel dan skrip pembaruan/akhir permainan.
- **Kriteria Tutor:** nilai awal benar; skor bertambah sesuai target; satu tabrakan tidak mengurangi nyawa berulang; timer menghitung mundur; game berhenti saat salah satu syarat akhir terpenuhi.

**Debugging:** jika timer menjadi negatif, gunakan kondisi berhenti pada nol dan hentikan loop countdown. Jika nyawa berkurang berkali-kali, tambahkan jeda atau status kebal sementara setelah tabrakan. Jika skor bertambah terus, pindahkan Target setelah satu tangkapan.

---

## Topik 14 — Level dan Tingkat Kesulitan: Membuat Progres Game

**Gagasan proyek:** game meningkatkan level dan tantangan setelah pemain mencapai target skor.

### 1. Brief
- **Misi:** buat game yang naik level ketika skor mencapai batas tertentu.
- **Tujuan belajar:** menggunakan variabel Level, kondisi ambang (threshold), dan broadcast untuk mengatur perubahan kesulitan.
- **Hasil akhir:** level bertambah tepat satu kali saat target skor tercapai dan game mengubah tingkat kesulitan.

### 2. Materials
- **Sprite:** Player dan Obstacle atau Target.
- **Stage:** arena game.
- **Variabel untuk semua sprite:** Skor, Level, TargetLevel, dan Kecepatan.
- **Pesan:** level_naik.
- **Konsep:** threshold, state transition, broadcast, dan perubahan kecepatan.
- **Blok:** Events — when green flag clicked, broadcast, when I receive; Control — forever, if; Operators — greater than or equal; Variables — set/change; Motion — change x/y by atau variabel kecepatan.
- **Catatan:** gunakan penanda agar satu ambang skor tidak menaikkan Level berkali-kali saat skor tetap berada di atas ambang.

### 3. Practice
1. Buat variabel Skor, Level, TargetLevel, dan Kecepatan untuk semua sprite; atur Skor menjadi 0, Level menjadi 1, TargetLevel menjadi 5, dan Kecepatan ke nilai awal yang mudah diuji saat permainan dimulai.
2. Tentukan target awal, misalnya Skor mencapai 5 untuk naik level.
3. Buat pemeriksaan kondisi Skor yang berjalan selama permainan.
4. Buat variabel TargetLevel dan atur menjadi 5 saat permainan dimulai. Saat Skor >= TargetLevel, tambah Level satu kali.
5. Setelah Level berubah, tambahkan 5 pada TargetLevel sebelum pemeriksaan berikutnya, lalu kirim broadcast level_naik.
6. Pada Obstacle, gunakan when I receive level_naik untuk meningkatkan variabel Kecepatan satu kali; skrip gerak memakai Kecepatan tersebut. Pastikan skrip pemeriksa level dan gerak berjalan di dalam loop selama GameAktif = 1 jika variabel GameAktif digunakan.
7. Uji bahwa skor 5 menaikkan Level ke 2, skor 10 menaikkan Level ke 3, dan skor yang tetap di atas ambang tidak menaikkan Level terus-menerus.

### 4. Check
- Apa yang dimaksud threshold skor?
- Mengapa kondisi kenaikan level tidak boleh terus benar tanpa penanda?
- Bagaimana broadcast memberi tahu sprite lain bahwa level berubah?
- Apa yang harus berubah setelah level naik agar pemain merasakan progres?

### 5. Challenge (opsional)
Tambahkan backdrop berbeda untuk level berikutnya. Pastikan perubahan backdrop terjadi satu kali setiap kali Level naik.

### 6. Submission
- **Wajib:** kirim game dengan minimal dua level dan perubahan kesulitan yang terpicu oleh skor.
- **Bukti:** tautan proyek serta tangkapan layar variabel Skor/Level, kondisi threshold, dan penerima broadcast.
- **Kriteria Tutor:** Level dimulai dari 1; naik satu kali per threshold; perubahan kesulitan terjadi setelah pesan diterima; permainan tetap dapat dimainkan setelah level berubah.

**Debugging:** jika level naik terus-menerus, pastikan ambang berikutnya diperbarui atau gunakan penanda level yang sudah diproses. Jika kecepatan tidak berubah, cocokkan nama broadcast dan pastikan skrip penerima berada pada sprite yang benar.

---

## Topik 15 — Efek Suara dan Umpan Balik Game

**Gagasan proyek:** siswa menambahkan suara dan respons visual yang terhubung dengan kejadian dalam game.

### 1. Brief
- **Misi:** buat game yang memberi respons suara dan visual ketika pemain berhasil, gagal, atau berpindah level.
- **Tujuan belajar:** memilih suara, memicu efek pada event yang tepat, serta mencegah suara berulang atau bertumpuk.
- **Hasil akhir:** suara dan efek visual muncul sesuai kejadian, bukan terus-menerus tanpa alasan.

### 2. Materials
- **Sprite:** Player, Target, dan Obstacle.
- **Stage:** arena game yang sudah memiliki aturan dasar.
- **Sounds:** pilih atau rekam suara singkat untuk berhasil dan tabrakan.
- **Konsep:** sound event, play until done vs start sound, visual feedback, dan event deduplication.
- **Blok:** Sound — start sound, play sound until done, stop all sounds; Looks — change effect by, clear graphic effects, say; Events — when green flag clicked, broadcast, when I receive; Control — if, wait; Sensing — touching.
- **Catatan:** gunakan start sound untuk respons cepat yang boleh berjalan bersamaan; gunakan play sound until done jika urutan suara harus selesai sebelum langkah berikutnya.

### 3. Practice
1. Tambahkan suara berhasil dan suara tabrakan pada sprite yang sesuai.
2. Pastikan aturan dasar game sudah bekerja sebelum menambahkan efek.
3. Pada event Player menyentuh Target, jalankan suara berhasil dan berikan efek visual singkat.
4. Setelah efek visual, gunakan clear graphic effects agar tampilan kembali normal.
5. Pada event tabrakan, jalankan suara tabrakan dan tampilkan feedback yang jelas.
6. Pastikan pemeriksaan tabrakan hanya memicu suara satu kali per kejadian; pindahkan sprite atau gunakan status tabrakan sebelum pemeriksaan berikutnya.
7. Jika game memiliki level, gunakan broadcast level_naik untuk memicu suara transisi atau perubahan backdrop.
8. Setelah satu event dipicu, reset kondisi sentuhan atau gunakan penanda agar suara tidak diputar berulang selama sprite masih bersentuhan.
9. Uji setiap event secara terpisah dan pastikan suara tidak bertumpuk tanpa kendali.

### 4. Check
- Kapan sebaiknya memakai start sound dan kapan play sound until done?
- Mengapa efek visual perlu dibersihkan setelah dipakai?
- Apa yang menyebabkan suara tabrakan terpicu berkali-kali?
- Bagaimana event atau broadcast menghubungkan suara dengan kejadian game?

### 5. Challenge (opsional)
Tambahkan suara khusus untuk game over atau kemenangan. Atur agar suara akhir tidak bercampur dengan efek lain yang masih berjalan.

### 6. Submission
- **Wajib:** kirim game dengan minimal dua event yang memiliki suara dan feedback visual yang sesuai.
- **Bukti:** tautan proyek serta tangkapan layar blok suara dan kondisi pemicunya.
- **Kriteria Tutor:** suara berhasil dan tabrakan berbeda; pemicu sesuai event; efek visual kembali normal; suara tidak berulang terus akibat satu sentuhan.

**Debugging:** jika suara tidak terdengar, periksa apakah sound sudah ditambahkan ke sprite yang benar. Jika suara bertumpuk, periksa loop dan kondisi sentuhan; gunakan reset posisi atau penanda event. Jika efek visual menetap, tambahkan clear graphic effects setelah efek selesai.

---

## Topik 16 — Final Project: Game Scratch dengan Aturan Lengkap

**Gagasan proyek:** siswa mengintegrasikan kontrol, rintangan, variabel, progres level, feedback, dan kondisi menang/kalah ke dalam satu game.

### 1. Brief
- **Misi:** rancang dan buat game Scratch orisinal dengan aturan yang dapat dijelaskan dan diuji.
- **Tujuan belajar:** menggabungkan keterampilan dari topik sebelumnya menjadi satu proyek utuh, merencanakan sistem game, dan memperbaiki bug berdasarkan pengujian.
- **Hasil akhir:** game yang dapat dimulai ulang, dimainkan, memiliki tantangan dan status yang jelas, serta mempunyai kondisi menang dan/atau kalah.

### 2. Materials
- **Sprite:** Player, minimal satu Target atau Obstacle, dan elemen tambahan sesuai tema.
- **Stage:** satu atau lebih backdrop yang mendukung tema game.
- **Variabel minimum:** Skor dan satu status tambahan seperti Nyawa, Timer, atau Level.
- **Pesan:** gunakan broadcast untuk perpindahan adegan atau perubahan level jika diperlukan.
- **Konsep:** input, collision, variables, loop, conditionals, broadcast, sound/visual feedback, reset, testing, dan debugging.
- **Blok:** pilih blok Events, Motion, Looks, Sound, Control, Sensing, Operators, dan Variables yang benar-benar dibutuhkan oleh desain siswa.
- **Catatan:** jangan menambahkan fitur hanya untuk memenuhi daftar. Setiap fitur harus punya fungsi dalam aturan game.

### 3. Practice
1. Buat rancangan singkat: nama game, tujuan pemain, cara mengontrol, rintangan/target, cara mendapat skor, dan kondisi selesai.
2. Buat Stage dan sprite utama; pastikan semua aset memiliki nama yang mudah dikenali.
3. Implementasikan kontrol pemain dan uji gerakan sebelum menambah fitur lain.
4. Tambahkan satu rintangan atau target dan buat aturan collision yang dapat diuji.
5. Tambahkan variabel status dan atur nilai awal saat Green Flag diklik.
6. Tambahkan aturan progres, misalnya level atau timer, jika sesuai dengan desain.
7. Tambahkan suara atau feedback visual untuk kejadian penting.
8. Buat kondisi menang/kalah dan pastikan semua loop yang relevan berhenti atau masuk ke state akhir.
9. Uji game dari awal hingga selesai. Catat setidaknya satu bug yang ditemukan dan bagaimana memperbaikinya.
10. Jalankan ulang dari Green Flag dan pastikan semua posisi, variabel, efek, dan suara kembali ke kondisi awal.

### 4. Check
- Apa tujuan utama game dan bagaimana pemain mencapainya?
- Variabel apa yang menyimpan status permainan?
- Apa yang terjadi saat pemain menang atau kalah?
- Bagian mana yang paling sulit diuji dan bug apa yang berhasil diperbaiki?
- Apakah game dapat dimulai ulang tanpa membawa skor, posisi, atau efek dari sesi sebelumnya?

### 5. Challenge (opsional)
Tambahkan satu fitur orisinal yang memperkaya pengalaman pemain, misalnya power-up, level bonus, atau pilihan karakter. Jelaskan aturan dan uji agar tidak merusak kondisi menang/kalah.

### 6. Submission
- **Wajib:** kirim satu game Scratch yang dapat dimainkan dari awal sampai kondisi akhir.
- **Bukti:** tautan proyek yang dapat dibuka, ringkasan aturan game, daftar kontrol, dan tangkapan layar skrip inti.
- **Kriteria Tutor:** kontrol berfungsi; collision dan aturan game konsisten; variabel diinisialisasi; progres/tingkat kesulitan bekerja bila digunakan; feedback relevan; kondisi menang/kalah dapat dicapai; Green Flag memulai ulang game dengan bersih; siswa dapat menjelaskan bagian utama proyek dan satu bug yang diperbaiki.

**Debugging:** jika status lama terbawa saat restart, periksa semua inisialisasi variabel dan posisi di event Green Flag. Jika game tidak berhenti setelah menang/kalah, tentukan skrip mana yang masih berjalan dan hentikan loop yang relevan. Jika fitur saling mengganggu, uji satu sistem pada satu waktu lalu integrasikan kembali.

---

## Checklist QA sebelum materi dipublikasikan

- [ ] Variabel memiliki nilai awal yang eksplisit dan konsisten.
- [ ] Skor/nyawa hanya berubah satu kali untuk satu kejadian collision.
- [ ] Timer berhenti pada batas yang ditentukan.
- [ ] Level naik tepat satu kali per threshold dan pesan perubahan diterima.
- [ ] Suara/efek visual hanya dipicu oleh event yang sesuai dan tidak berulang tanpa kendali.
- [ ] Final Project memiliki reset yang bersih, aturan yang dapat dijelaskan, dan kondisi akhir yang bisa diuji.
- [ ] Setiap Submission menghasilkan bukti yang dapat dinilai Tutor.
- [ ] Formal Quiz tetap terpisah dari materi dan Check.
