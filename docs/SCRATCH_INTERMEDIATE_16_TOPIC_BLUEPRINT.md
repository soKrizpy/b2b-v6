# Scratch Intermediate — Blueprint 16 Topik

**Status:** Draft kurikulum disiapkan atas persetujuan pemilik pada 2026-12-20. Belum menjadi modul aktif, belum memiliki module ID, belum diimpor ke Supabase, dan belum ditampilkan kepada siswa.  
**Target:** Kelas besar, dengan asumsi utama kelas 4–6 SD.  
**Struktur:** 16 topik = 16 pertemuan.  
**Prinsip:** Maksimal dua konsep Scratch baru yang utama per topik; satu proyek utama dan satu tantangan bonus per topik.

## 1. Batas implementasi

- Scratch Beginner (module ID 29) tetap satu-satunya kurikulum aktif.
- Dokumen ini adalah rancangan source-controlled untuk persiapan Intermediate. Tidak membuat atau mengubah row database, module/topic ID, assignment, enrollment, jadwal, progres, kuis runtime, Final Boss runtime, atau sertifikat.
- Tidak mengubah autentikasi, MPIN, Supabase, API, backend, environment, deployment, atau Production.
- Tidak menimpa atau mengubah konten Beginner.
- Semua 16 topik mengikuti Student Lesson Workspace bersama: enam workflow stages (Brief, Materi, Latihan, Cek, Tantangan, Kirim Tugas), navigasi slide satu per satu, style Light biru / Dark ungu, aksen lime, panel kode gelap, tombol salin dengan konfirmasi “Tersalin”, dan umpan balik jawaban benar hijau / salah merah.
- Konten tiap modul tetap berbeda. Yang dipakai bersama adalah kerangka dan gaya pengajarannya.

## 2. Kontrak pembelajaran

Setiap topik nantinya memiliki:
- 12 learning nodes yang disusun untuk pembelajaran bertahap.
- 1 proyek utama yang menjadi hasil pertemuan.
- 1 tantangan bonus opsional.
- 1 Cek Pemahaman format A/B, terpisah dari formal Quiz.
- 5 soal formal Quiz, masing-masing 4 opsi, kunci jawaban dan penjelasan, dengan maksimal 2 percobaan mengikuti kontrak Lesson Engine.
- Instruksi langkah demi langkah, contoh blok, kode lengkap, hasil yang diharapkan, pengujian, diagnosis kesalahan umum, dan kriteria keberhasilan.
- Final Boss modul berisi 20 soal integratif setelah seluruh topik memenuhi aturan penyelesaian yang berlaku.

Urutan pengajaran yang dipakai pada learning nodes:
1. Tujuan/misi dan hasil yang akan dibuat.
2. Kenali konsep.
3. Kenali blok Scratch yang digunakan.
4. Lihat contoh perilaku atau demo.
5. Siapkan sprite, backdrop, variabel, dan pesan yang diperlukan.
6. Praktik langkah 1.
7. Praktik langkah 2.
8. Praktik langkah 3 / integrasi.
9. Lihat kode lengkap dan susunan skrip per sprite.
10. Uji proyek dengan skenario yang jelas.
11. Diagnosis dan perbaiki kesalahan umum.
12. Tantangan pengembangan dan refleksi hasil.

Jumlah learning nodes adalah konten authored; enam workflow stages adalah alur progres aplikasi. Keduanya tidak boleh disamakan.

## 3. Peta 16 topik

| No. | Topik | Konsep utama | Proyek utama |
|---:|---|---|---|
| 1 | Kontrol Karakter | Event keyboard; gerakan sprite | Karakter yang bisa dikendalikan pemain |
| 2 | Gerakan dan Batas Arena | Koordinat x/y; batas layar | Labirin dengan area gerak yang terkontrol |
| 3 | Komunikasi Antar-Sprite | Broadcast; receive | Tombol yang mengirim pesan untuk menggerakkan karakter |
| 4 | Perpindahan Level | Backdrop; broadcast | Game dengan beberapa arena/level |
| 5 | Sistem Skor | Variabel; perubahan nilai | Game mengumpulkan benda dan menghitung skor |
| 6 | Nyawa dan Waktu | Variabel; timer | Game bertahan hidup dengan batas nyawa dan waktu |
| 7 | Membuat Keputusan | If; if-else | Game dengan kondisi berhasil/gagal |
| 8 | Deteksi Tabrakan | Sensing/touching; kondisi | Game menghindari rintangan |
| 9 | Logika dan Perbandingan | Operator perbandingan; operator logika | Game tebak angka dengan petunjuk |
| 10 | Membuat Banyak Objek | Cloning; perilaku clone | Game menangkap objek yang jatuh |
| 11 | Musuh yang Bergerak | Forever; sensing; kondisi | Game menghindari musuh yang mengejar/patroli |
| 12 | Sistem Serangan | Input; proyektil; collision | Game menembakkan proyektil ke target |
| 13 | Tingkat Kesulitan | Skor; variabel; kondisi | Game dengan kesulitan yang meningkat bertahap |
| 14 | Menang dan Kalah | Game state; broadcast | Game dengan layar mulai, menang, dan kalah |
| 15 | Debugging dan Penyempurnaan | Pengujian; pelacakan kesalahan | Memperbaiki dan menyempurnakan game yang sengaja diberi bug |
| 16 | Proyek Akhir: Game Lengkap | Integrasi konsep dari topik 1–15 | Game buatan siswa dengan aturan, level, skor, dan akhir permainan |

## 4. Spesifikasi pengajaran per topik

### Topik 1 — Kontrol Karakter
- **Tujuan:** Siswa membuat kontrol yang responsif dengan tombol keyboard.
- **Konsep/blok:** `when [key] pressed`, `change x by`, `change y by`.
- **Langkah inti:** pilih karakter; tentukan tombol; buat skrip gerak horizontal dan vertikal; uji setiap tombol; rapikan kecepatan.
- **Uji:** setiap tombol menggerakkan karakter ke arah yang benar; tombol tidak tertukar.
- **Diagnosis:** event salah memilih tombol, arah x/y tertukar, atau gerak terlalu cepat.
- **Bonus:** tambahkan gerak diagonal dengan dua tombol.

### Topik 2 — Gerakan dan Batas Arena
- **Tujuan:** Siswa memahami koordinat dan menjaga sprite tetap di area permainan.
- **Konsep/blok:** koordinat x/y; kondisi batas dengan `if`.
- **Langkah inti:** amati posisi; gerakkan sprite; tentukan batas arena; hentikan atau pantulkan gerak saat batas tercapai.
- **Uji:** sprite tidak keluar arena dan posisi awal konsisten.
- **Diagnosis:** batas memakai sumbu yang salah, angka batas tidak sesuai ukuran arena, atau pemeriksaan hanya satu sisi.
- **Bonus:** buat labirin dengan titik awal dan tujuan.

### Topik 3 — Komunikasi Antar-Sprite
- **Tujuan:** Siswa mengoordinasikan aksi beberapa sprite tanpa menumpuk semua skrip pada satu sprite.
- **Konsep/blok:** `broadcast [message]`; `when I receive [message]`.
- **Langkah inti:** buat tombol dan karakter; tentukan nama pesan; kirim pesan dari tombol; tangkap pesan pada karakter; uji alur.
- **Uji:** satu aksi tombol memicu respons sprite yang benar.
- **Diagnosis:** nama pesan berbeda, skrip receive tidak aktif, atau pesan dikirim sebelum kondisi siap.
- **Bonus:** tambahkan pesan kedua untuk aksi alternatif.

### Topik 4 — Perpindahan Level
- **Tujuan:** Siswa membuat perpindahan arena yang terkoordinasi.
- **Konsep/blok:** `switch backdrop to`; broadcast/receive.
- **Langkah inti:** siapkan dua backdrop; tentukan kondisi pindah; kirim pesan level; ubah backdrop dan posisi awal sprite; uji kedua arah bila didukung.
- **Uji:** backdrop dan posisi sprite berubah sebagai satu transisi.
- **Diagnosis:** backdrop berubah tetapi sprite tertinggal, atau event level terpanggil berulang.
- **Bonus:** tambahkan layar transisi singkat sebelum level berikutnya.

### Topik 5 — Sistem Skor
- **Tujuan:** Siswa menyimpan dan memperbarui nilai permainan.
- **Konsep/blok:** variabel; `change [Skor] by`; `set [Skor] to`.
- **Langkah inti:** buat variabel Skor; reset saat game dimulai; tambah skor saat objek dikumpulkan; tampilkan nilai; uji pengumpulan berulang.
- **Uji:** skor mulai dari nilai yang ditetapkan dan bertambah tepat satu kali per objek.
- **Diagnosis:** skor tidak di-reset, bertambah berkali-kali saat menyentuh objek, atau variabel dibuat untuk sprite yang salah.
- **Bonus:** berikan nilai berbeda untuk dua jenis benda.

### Topik 6 — Nyawa dan Waktu
- **Tujuan:** Siswa membangun batas permainan menggunakan dua variabel.
- **Konsep/blok:** variabel Nyawa dan Waktu; `timer`; kondisi.
- **Langkah inti:** inisialisasi variabel; mulai timer; kurangi nyawa saat terkena bahaya; perbarui waktu; tentukan kondisi berhenti.
- **Uji:** nyawa/waktu berubah sesuai kejadian dan permainan berhenti saat batas tercapai.
- **Diagnosis:** variabel tidak diinisialisasi, timer tidak di-reset, atau pengurangan nyawa berulang saat sprite masih bersentuhan.
- **Bonus:** tambahkan item pemulih nyawa dengan batas maksimum yang jelas.

### Topik 7 — Membuat Keputusan
- **Tujuan:** Siswa membuat respons berbeda berdasarkan kondisi.
- **Konsep/blok:** `if`; `if else`; kondisi boolean sederhana.
- **Langkah inti:** tentukan kondisi; buat cabang benar; buat cabang salah; hubungkan ke aturan game; uji kedua hasil.
- **Uji:** setiap cabang dapat dipicu dan menghasilkan respons berbeda.
- **Diagnosis:** kondisi tidak pernah benar, urutan blok salah, atau aksi diletakkan di luar cabang.
- **Bonus:** buat pintu yang hanya terbuka jika syarat tertentu terpenuhi.

### Topik 8 — Deteksi Tabrakan
- **Tujuan:** Siswa mendeteksi sentuhan dan mengubahnya menjadi peristiwa game.
- **Konsep/blok:** `touching [sprite/edge]?`; kondisi dalam loop.
- **Langkah inti:** tentukan objek yang bertabrakan; periksa sentuhan; jalankan respons; cegah respons berulang yang tidak diinginkan.
- **Uji:** tabrakan terdeteksi pada objek yang benar dan tidak terpicu oleh objek lain.
- **Diagnosis:** target touching salah, pemeriksaan tidak berada dalam loop, atau sprite tidak pernah berpisah setelah tabrakan.
- **Bonus:** buat dua jenis rintangan dengan efek berbeda.

### Topik 9 — Logika dan Perbandingan
- **Tujuan:** Siswa menggabungkan perbandingan untuk membuat aturan yang lebih kaya.
- **Konsep/blok:** `>`, `<`, `=`; `and`, `or`, `not`.
- **Langkah inti:** tentukan nilai yang dibandingkan; buat petunjuk; gabungkan dua syarat; tampilkan hasil yang sesuai.
- **Uji:** kasus di bawah, sama dengan, dan di atas batas menghasilkan hasil yang tepat.
- **Diagnosis:** operator terbalik, batas inklusif/eksklusif keliru, atau dua kondisi digabung dengan operator yang salah.
- **Bonus:** tambahkan tingkat petunjuk berdasarkan rentang angka.

### Topik 10 — Membuat Banyak Objek
- **Tujuan:** Siswa membuat banyak objek dari satu sprite dengan clone.
- **Konsep/blok:** `create clone of myself`; `when I start as a clone`; `delete this clone`.
- **Langkah inti:** buat sprite sumber; atur kapan clone dibuat; tentukan perilaku clone; hapus clone saat selesai; uji jumlah clone.
- **Uji:** clone muncul sesuai aturan dan tidak menumpuk tanpa batas.
- **Diagnosis:** clone tidak dihapus, skrip clone tidak dimulai, atau clone mewarisi posisi/efek yang tidak diinginkan.
- **Bonus:** variasikan kecepatan atau tampilan clone secara acak.

### Topik 11 — Musuh yang Bergerak
- **Tujuan:** Siswa membuat musuh bergerak dengan pola dan merespons pemain.
- **Konsep/blok:** `forever`; sensing; kondisi gerak.
- **Langkah inti:** buat jalur patroli sederhana; ulangi gerak; deteksi pemain; tentukan respons saat dekat/menyentuh.
- **Uji:** musuh bergerak konsisten dan responsnya hanya aktif pada kondisi yang ditentukan.
- **Diagnosis:** loop tidak berhenti, musuh bergerak terlalu cepat, atau deteksi pemain terlalu sensitif.
- **Bonus:** buat dua pola musuh yang berbeda.

### Topik 12 — Sistem Serangan
- **Tujuan:** Siswa menghubungkan input pemain, proyektil, dan deteksi target.
- **Konsep/blok:** event input; clone proyektil; collision.
- **Langkah inti:** buat input serang; munculkan proyektil; arahkan gerak; deteksi target; hapus proyektil setelah mengenai target atau keluar arena.
- **Uji:** satu input menghasilkan satu proyektil; target terkena satu kali; proyektil dibersihkan.
- **Diagnosis:** proyektil muncul berulang, arah tidak mengikuti pemain, atau target menerima beberapa hit dari satu proyektil.
- **Bonus:** tambahkan cooldown sederhana atau dua jenis proyektil.

### Topik 13 — Tingkat Kesulitan
- **Tujuan:** Siswa menyesuaikan tantangan berdasarkan perkembangan skor.
- **Konsep/blok:** variabel Skor/Level; kondisi perbandingan.
- **Langkah inti:** tetapkan ambang skor; tentukan perubahan kesulitan; perbarui kecepatan/jumlah objek; hindari perubahan level yang berulang pada skor yang sama.
- **Uji:** level naik hanya saat ambang tercapai dan tidak meloncat tanpa aturan.
- **Diagnosis:** ambang salah, level naik berkali-kali, atau nilai kesulitan tidak di-reset saat game baru.
- **Bonus:** buat tiga tingkat kesulitan dengan parameter yang berbeda.

### Topik 14 — Menang dan Kalah
- **Tujuan:** Siswa mengelola keadaan game dan layar akhir.
- **Konsep/blok:** variabel/status game; broadcast.
- **Langkah inti:** tentukan status mulai/bermain/menang/kalah; kirim pesan saat kondisi akhir tercapai; hentikan aksi gameplay; tampilkan layar yang sesuai.
- **Uji:** hanya satu keadaan akhir aktif; timer dan gerak tidak terus berjalan setelah game selesai.
- **Diagnosis:** dua kondisi akhir aktif bersamaan, pesan akhir dikirim berulang, atau skrip gameplay tetap berjalan.
- **Bonus:** tambahkan tombol main lagi yang menginisialisasi ulang semua variabel.

### Topik 15 — Debugging dan Penyempurnaan
- **Tujuan:** Siswa menguji proyek secara sistematis dan memperbaiki bug.
- **Konsep/blok:** strategi pengujian; pelacakan nilai variabel dan urutan event.
- **Langkah inti:** jalankan test case; catat hasil aktual; bandingkan dengan hasil harapan; isolasi satu penyebab; perbaiki; uji regresi.
- **Uji:** siswa dapat menjelaskan bug, penyebab, perubahan, dan hasil uji ulang.
- **Diagnosis:** mengubah banyak bagian sekaligus, tidak mengulang test case, atau hanya menguji jalur sukses.
- **Bonus:** lakukan playtest teman dan prioritaskan satu perbaikan berdasarkan temuan.

### Topik 16 — Proyek Akhir: Game Lengkap
- **Tujuan:** Siswa merancang dan membangun game mandiri yang mengintegrasikan konsep dari topik sebelumnya.
- **Konsep/blok:** integrasi event, gerak, kondisi, variabel, komunikasi sprite, clone, dan game state sesuai kebutuhan desain.
- **Langkah inti:** tulis ide dan aturan; buat versi minimum yang bisa dimainkan; tambahkan skor/level/akhir game; uji; perbaiki; presentasikan.
- **Uji:** game memiliki tujuan jelas, kontrol, aturan, umpan balik, kondisi akhir, dan dapat dimainkan orang lain.
- **Diagnosis:** terlalu banyak fitur sejak awal, aturan tidak konsisten, atau proyek belum memiliki kondisi menang/kalah yang teruji.
- **Bonus:** tambahkan fitur orisinal dengan alasan desain yang dapat dijelaskan.

## 5. Kriteria mutu materi

Sebelum topik dianggap siap ditulis sebagai materi final:
- Tujuan dapat diamati dan dicapai dalam satu pertemuan.
- Maksimal dua konsep baru utama; konsep prasyarat boleh dipakai kembali.
- Semua nama blok sesuai Scratch 3.0 dan contoh skrip tidak mengandalkan blok/fitur fiktif.
- Instruksi berupa tindakan kecil, satu perubahan kode per langkah bila memungkinkan.
- Kode lengkap konsisten dengan instruksi langkah demi langkah.
- Setiap proyek memiliki hasil yang bisa diamati dan skenario uji.
- Diagnosis menjelaskan gejala, penyebab yang mungkin, dan langkah pemeriksaan.
- Tantangan bonus memperluas ide tanpa menjadi syarat penyelesaian.
- Quiz menguji pemahaman topik, bukan jebakan bahasa; opsi seimbang dan hanya satu jawaban benar.
- Bahasa sesuai kelas 4–6 SD, tanpa menganggap semua siswa sudah mahir membaca kode panjang.

## 6. Tahapan lanjutan

1. **Blueprint (dokumen ini):** urutan, konsep, proyek, tujuan, uji, diagnosis, bonus — selesai sebagai draft awal.
2. **Authoring materi:** lengkapi 12 learning nodes, contoh blok, instruksi, kode lengkap, 5 soal formal Quiz, satu Cek A/B, proyek, dan bonus untuk setiap topik.
3. **Validasi teknis:** periksa blok terhadap Scratch 3.0; jalankan proyek di editor Scratch; cek edge case dan integrasi antar-topik.
4. **Validasi pembelajaran:** uji keterbacaan dan waktu pengerjaan dengan siswa sasaran kelas 4–6 SD; revisi berdasarkan bukti.
5. **Handoff integrasi:** setelah konten disetujui, agent pengembang utama dapat merencanakan module/topic IDs, migrasi/seed, assignment, dan aktivasi secara terpisah dengan persetujuan operasi yang diperlukan.

Tidak ada tahap di atas yang otomatis mengaktifkan modul atau mengubah data runtime.
