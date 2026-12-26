# MIT App Inventor Beginner — Batch 4 (Topik 13–16)

**Status:** Draft editorial pada branch `preview`; belum diimpor ke database dan belum ditampilkan kepada siswa.  
**Cakupan batch:** 4 topik, 48 learning nodes, 4 Project Brief, 4 produk utama, 4 Misi Bonus, 4 Cek Pemahaman, 4 Refleksi, dan 20 soal Quiz Formal.  
**Target:** Kelas 4–6 SD.

## Standar batch
- Tepat 12 learning nodes per topik.
- Satu produk utama yang dapat dijalankan di Android; satu Misi Bonus opsional.
- Empat field Project Brief, Cek A/B, Refleksi tiga prompt setelah Cek, dan lima Quiz Formal empat opsi beserta pembahasan per topik.
- Uji dengan AI2 Companion. Topik 16 juga memandu Build APK dan pemasangan di Android.
- Kunci Quiz batch: A/B/C/D = 5/5/5/5.

---

## Topik 13 — Game Hindari Rintangan

**Kompetensi:** Siswa mengendalikan pemain, menggerakkan rintangan dengan Clock, dan mengakhiri permainan saat terjadi tabrakan.

### Project Brief
- **title:** Game Hindari Rintangan
- **description:** Game sederhana untuk menggerakkan pemain menghindari benda yang bergerak turun.
- **instructions:** Buat pemain di bagian bawah arena dan satu rintangan yang bergerak turun berulang. Sediakan tombol kiri dan kanan. Jika rintangan menyentuh pemain, hentikan gerakan dan tampilkan Game Over. Jika rintangan mencapai bawah tanpa mengenai pemain, kembalikan ke atas.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Game Hindari Rintangan. Pemain bergerak ke kiri dan kanan untuk menghindari benda yang turun. Jika terkena, permainan selesai.
2. **Kenali Konsep:** ImageSprite dapat bergerak di Canvas. Clock.Timer menggerakkan rintangan secara berkala. CollidedWith mendeteksi tabrakan antara pemain dan rintangan.
3. **Kenali Komponen:** Gunakan Canvas_Arena, ImageSprite_Pemain, ImageSprite_Rintangan, Button_Kiri, Button_Kanan, Clock_Game, dan Label_Status. Atur OriginX dan OriginY kedua sprite menjadi 0 agar X/Y menunjuk sudut kiri atas sprite.
4. **Rancang Tampilan:** Buat project `HindariRintangan`. Letakkan pemain di bawah dan rintangan di atas. Atur pemain di tengah bawah Canvas dan rintangan di posisi acak dekat bagian atas. Tambahkan tombol kiri/kanan dan status “Hindari rintangan!”. Atur OriginX/OriginY kedua sprite ke 0. Atur Clock_Game.TimerInterval=100 ms dan gerakkan rintangan 5 piksel setiap Timer. Gunakan gambar rintangan yang diunggah ke Media.
5. **Lihat Contoh Blocks:** Clock_Game.Timer menambah Y rintangan. Jika rintangan melewati tinggi Canvas, pindahkan kembali ke atas dan pilih X baru. ImageSprite_Pemain.CollidedWith(other) memeriksa apakah other adalah ImageSprite_Rintangan; jika ya, nonaktifkan Clock dan tampilkan Game Over.
6. **Praktik 1 — Siapkan Arena:** Tambahkan Canvas, pemain, rintangan, tombol arah, Clock, dan Label_Status. Atur posisi awal. Pastikan kedua sprite terlihat pada Canvas.
7. **Praktik 2 — Kendalikan Pemain:** Button_Kiri.Click mengurangi X pemain sebesar 20 piksel; Button_Kanan.Click menambah X sebesar 20 piksel. Batasi X antara 0 dan Canvas_Arena.Width − ImageSprite_Pemain.Width. Uji kedua tombol.
8. **Praktik 3 — Gerakkan Rintangan dan Tabrakan:** Aktifkan Clock_Game. Pada Timer, tambah Y rintangan 5 piksel; jika Y > Canvas_Arena.Height, reset Y=0 dan pilih X acak antara 0 dan Canvas_Arena.Width − ImageSprite_Rintangan.Width. Pada CollidedWith, jika lawannya rintangan, hentikan Clock, nonaktifkan Button_Kiri/Kanan, dan tampilkan “Game Over!”.
9. **Rangkai Blocks Lengkap:** Initialize → atur OriginX/OriginY kedua sprite=0; set pemain.X=(Canvas_Arena.Width−ImageSprite_Pemain.Width)/2 dan Y=Canvas_Arena.Height−ImageSprite_Pemain.Height; set rintangan.Y=0 dan X acak dalam batas lebar Canvas; Clock_Game.TimerInterval=100; TimerEnabled=true. Kiri.Click → set X pemain ke max(0, X−20). Kanan.Click → set X pemain ke min(Canvas_Arena.Width−ImageSprite_Pemain.Width, X+20). Clock.Timer → tambah Y rintangan 5; jika Y > Canvas_Arena.Height, set Y=0 dan X=random integer 0 sampai Canvas_Arena.Width−ImageSprite_Rintangan.Width. Pemain.CollidedWith(other) → jika other=rintangan, disable Clock_Game, Button_Kiri, Button_Kanan; set Label_Status.Text=“Game Over!”.
10. **Uji di Android:** Gerakkan pemain ke kiri/kanan, biarkan rintangan turun, dan uji menghindar. Uji juga sengaja terkena rintangan. Hasil yang diharapkan: permainan hanya berhenti ketika tabrakan terjadi.
11. **Cari dan Perbaiki:** Jika rintangan diam, periksa Clock.TimerEnabled. Jika pemain keluar arena, periksa batas X. Jika Game Over tidak muncul, pastikan event CollidedWith berada pada pemain dan membandingkan other dengan rintangan.
12. **Rangkuman dan Siap Kirim:** Kamu menggabungkan kontrol tombol, gerakan berkala, batas arena, dan tabrakan. Kirim video singkat saat berhasil menghindar dan saat Game Over.

### Susunan Blocks acuan
- Screen1.Initialize → set OriginX/OriginY pemain dan rintangan=0; atur posisi awal; set Clock_Game.TimerInterval=100; set Clock_Game.TimerEnabled=true.
- Button_Kiri.Click → set ImageSprite_Pemain.X to max(0, ImageSprite_Pemain.X−20).
- Button_Kanan.Click → set ImageSprite_Pemain.X to min(Canvas_Arena.Width−ImageSprite_Pemain.Width, ImageSprite_Pemain.X+20).
- Clock_Game.Timer → set ImageSprite_Rintangan.Y to Y sekarang+5; jika Y > Canvas_Arena.Height, set Y=0 dan X=random integer 0 sampai Canvas_Arena.Width−ImageSprite_Rintangan.Width.
- ImageSprite_Pemain.CollidedWith(other) → if other=ImageSprite_Rintangan then disable Clock_Game, Button_Kiri, Button_Kanan; set Label_Status.Text to “Game Over!”.

### Produk, Uji, dan Diagnosis
**Produk:** Game Hindari Rintangan.
- Uji 1: tombol kiri dan kanan menggerakkan pemain ke arah benar.
- Uji 2: pemain tidak keluar dari arena.
- Uji 3: rintangan bergerak turun dan kembali ke atas jika terlewat.
- Uji 4: tabrakan menghentikan Clock dan menampilkan Game Over.
**Kesalahan umum:** Clock tidak aktif, arah tombol tertukar, posisi pemain tidak dibatasi, atau event tabrakan memeriksa objek yang salah.

### Misi Bonus
Tambahkan rintangan kedua dengan kecepatan berbeda. Pastikan tabrakan dengan salah satu rintangan mengakhiri permainan.

### Cek Pemahaman (A/B)
Apa yang harus dilakukan ketika pemain bertabrakan dengan rintangan?
- A. Menghentikan gerakan dan menampilkan Game Over. **(Benar)**
- B. Menghapus semua project.

**Umpan balik:** Event tabrakan dapat dipakai untuk mengubah status permainan. Saat pemain terkena rintangan, hentikan Clock agar permainan tidak terus berjalan.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Komponen untuk menggerakkan rintangan secara berkala adalah…  
   A. Label.  
   B. TinyDB.  
   C. Clock. **(Benar)**  
   D. TextBox.  
   **Pembahasan:** Clock menjalankan Timer sesuai interval ketika TimerEnabled aktif.

2. Tombol Kiri sebaiknya mengubah koordinat…  
   A. X menjadi lebih kecil. **(Benar)**  
   B. Y menjadi lebih besar.  
   C. Lebar HP.  
   D. Warna Canvas.  
   **Pembahasan:** Pada sumbu X, nilai yang lebih kecil menggeser objek ke kiri.

3. Event untuk mendeteksi sentuhan antar-sprite adalah…  
   A. AfterPicture.  
   B. Initialize.  
   C. Click.  
   D. CollidedWith. **(Benar)**  
   **Pembahasan:** CollidedWith berjalan ketika sprite bersentuhan dengan sprite lain.

4. Mengapa posisi pemain perlu dibatasi?  
   A. Agar suara lebih keras.  
   B. Agar pemain tidak keluar dari arena. **(Benar)**  
   C. Agar nama project berubah.  
   D. Agar aplikasi tersambung ke internet.  
   **Pembahasan:** Batas koordinat menjaga pemain tetap berada di area permainan.

5. Saat Game Over, Clock sebaiknya…  
   A. Dipercepat.  
   B. Dipindah ke Designer.  
   C. Diganti menjadi Label.  
   D. Dinonaktifkan. **(Benar)**  
   **Pembahasan:** Timer yang dinonaktifkan menghentikan gerakan rintangan setelah permainan selesai.

**Kunci Topik 13:** C, A, D, B, D.

---

## Topik 14 — Game Kejar Skor Tertinggi

**Kompetensi:** Siswa menggabungkan variabel skor dan nyawa dengan timer permainan serta kondisi selesai.

### Project Brief
- **title:** Game Kejar Skor
- **description:** Game menangkap bintang dengan batas waktu dan jumlah kesempatan.
- **instructions:** Gerakkan pemain untuk menangkap bintang. Setiap tangkapan menambah skor. Jika bintang terlewat, nyawa berkurang. Permainan berlangsung selama 30 detik atau sampai nyawa habis. Tampilkan skor akhir dan pesan hasil.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Game Kejar Skor Tertinggi. Tangkap bintang sebanyak mungkin sebelum waktu habis. Jangan terlalu sering melewatkan bintang karena nyawa terbatas.
2. **Kenali Konsep:** Variabel menyimpan skor, nyawa, dan waktu tersisa. Clock permainan menggerakkan bintang; Clock waktu mengurangi hitungan detik. Kondisi selesai menghentikan kedua Clock.
3. **Kenali Komponen:** Gunakan Canvas_Arena, ImageSprite_Pemain, ImageSprite_Bintang, Button_Kiri, Button_Kanan, Clock_Gerak, Clock_Waktu, Label_Skor, Label_Nyawa, Label_Waktu, dan Label_Status. Atur OriginX/OriginY kedua sprite menjadi 0. Buat variabel global skor, nyawa, waktuSisa, dan permainanAktif.
4. **Rancang Tampilan:** Buat project `KejarSkor`. Letakkan indikator skor, nyawa, dan waktu di bagian atas. Canvas berada di tengah dengan pemain dan bintang. Letakkan Button_Kiri dan Button_Kanan di bawah Canvas. Atur OriginX/OriginY kedua sprite ke 0.
5. **Lihat Contoh Blocks:** Saat bintang bertabrakan dengan pemain, tambah skor dan reset posisi bintang. Saat bintang melewati bawah, kurangi nyawa dan reset bintang. Clock_Waktu mengurangi waktuSisa satu setiap detik. Jika waktuSisa = 0 atau nyawa = 0, hentikan kedua Clock.
6. **Praktik 1 — Inisialisasi Nilai:** Saat Screen1.Initialize, set skor=0, nyawa=3, waktuSisa=30, permainanAktif=true. Atur pemain di tengah bawah Canvas dan bintang di bagian atas dengan X acak yang masih muat. Atur Clock_Gerak.TimerInterval=100 ms dan Clock_Waktu.TimerInterval=1000 ms. Tampilkan nilai awal pada Label masing-masing dan aktifkan kedua Clock.
7. **Praktik 2 — Atur Tangkapan dan Bintang Terlewat:** Button_Kiri/Kanan menggeser pemain 20 piksel dengan batas arena. Saat bintang bertabrakan dengan pemain dan permainanAktif=true, tambah skor satu, perbarui Label_Skor, dan pindahkan bintang ke Y=0 serta X acak dalam batas Canvas. Saat bintang melewati bawah dan permainanAktif=true, kurangi nyawa satu, perbarui Label_Nyawa, dan reset bintang ke atas.
8. **Praktik 3 — Timer dan Akhir Game:** Clock_Waktu.Timer mengurangi waktuSisa satu dan memperbarui Label_Waktu setiap 1000 ms. Jika waktu habis atau nyawa nol, panggil satu prosedur AkhiriGame. Prosedur menonaktifkan kedua Clock dan tombol arah, set permainanAktif=false, dan menampilkan skor akhir.
9. **Rangkai Blocks Lengkap:** Initialize → set skor=0, nyawa=3, waktuSisa=30, permainanAktif=true; set OriginX/OriginY sprite=0; set Clock_Gerak.TimerInterval=100; set Clock_Waktu.TimerInterval=1000; aktifkan kedua Clock. Button_Kiri/Kanan → geser pemain 20 piksel dengan batas 0 sampai Canvas.Width−lebar pemain. Clock_Gerak.Timer → jika permainanAktif, tambah Y bintang 5; jika Y > Canvas_Arena.Height, nyawa=nyawa−1, update Label_Nyawa, set bintang.Y=0 dan bintang.X=random integer 0 sampai Canvas_Arena.Width−ImageSprite_Bintang.Width; jika nyawa<=0 call AkhiriGame. Bintang.CollidedWith(other) → jika other=Pemain dan permainanAktif, skor=skor+1, update Label_Skor, reset bintang. Clock_Waktu.Timer → jika permainanAktif, waktuSisa=waktuSisa−1, update Label_Waktu; jika waktuSisa<=0 call AkhiriGame. procedure AkhiriGame → jika permainanAktif, set false; disable kedua Clock dan tombol arah; tampilkan skor akhir.
10. **Uji di Android:** Uji tangkapan menambah skor, bintang terlewat mengurangi nyawa, dan waktu berkurang setiap detik. Uji akhir game karena waktu habis dan karena nyawa habis. Kedua kondisi harus menghentikan seluruh gerakan.
11. **Cari dan Perbaiki:** Jika waktu berkurang terlalu cepat, periksa TimerInterval Clock_Waktu. Jika nyawa terus berkurang, periksa reset posisi bintang dan apakah satu bintang terlewat dihitung satu kali. Jika gerakan tetap berjalan setelah Game Over, pastikan kedua Clock dinonaktifkan.
12. **Rangkuman dan Siap Kirim:** Kamu belajar mengelola beberapa variabel dan dua timer. Kirim bukti skor bertambah, nyawa berkurang, waktu habis, dan Game Over.

### Susunan Blocks acuan
- Screen1.Initialize → set OriginX/OriginY pemain dan bintang=0; set posisi pemain di tengah bawah Canvas; set posisi bintang di atas dengan X acak dalam batas arena; set skor=0, nyawa=3, waktuSisa=30, permainanAktif=true; update Label_Skor/Label_Nyawa/Label_Waktu; set Clock_Gerak.TimerInterval=100; set Clock_Waktu.TimerInterval=1000; aktifkan kedua Clock.
- Button_Kiri.Click → set ImageSprite_Pemain.X to max(0, X−20). Button_Kanan.Click → set X to min(Canvas_Arena.Width−ImageSprite_Pemain.Width, X+20).
- Clock_Gerak.Timer → jika permainanAktif, tambah Y bintang 5; jika Y > Canvas_Arena.Height, kurangi nyawa satu, update Label_Nyawa, reset Y=0 dan X acak 0 sampai Canvas_Arena.Width−ImageSprite_Bintang.Width; jika nyawa<=0 call AkhiriGame.
- ImageSprite_Bintang.CollidedWith(other) → jika other=ImageSprite_Pemain dan permainanAktif, tambah skor satu, update Label_Skor, reset Y=0 dan X acak dalam batas arena.
- Clock_Waktu.Timer → jika permainanAktif, kurangi waktuSisa satu, update Label_Waktu; jika waktuSisa<=0 call AkhiriGame.
- procedure AkhiriGame → jika permainanAktif, set permainanAktif=false; disable Clock_Gerak, Clock_Waktu, Button_Kiri, Button_Kanan; tampilkan Label_Status “Game Over!” dan skor akhir.

### Produk, Uji, dan Diagnosis
**Produk:** Game Kejar Skor.
- Uji 1: tangkap bintang; skor bertambah satu.
- Uji 2: biarkan bintang lewat; nyawa berkurang satu.
- Uji 3: waktu turun setiap detik.
- Uji 4: waktu mencapai nol; kedua Clock berhenti.
- Uji 5: nyawa mencapai nol; kedua Clock berhenti.
- Uji 6: Game Over hanya muncul satu kali.
**Kesalahan umum:** timer memakai interval yang salah, nyawa berkurang berulang sebelum bintang di-reset, prosedur akhir dipanggil berkali-kali, atau salah satu Clock tetap aktif.

### Misi Bonus
Tambahkan tingkat kesulitan kedua saat skor mencapai 5 dengan menaikkan kecepatan bintang. Pastikan timer dan nyawa tetap berjalan sesuai aturan.

### Cek Pemahaman (A/B)
Kapan permainan harus berakhir?
- A. Hanya ketika tombol warna ditekan.
- B. Ketika waktu habis atau nyawa mencapai nol. **(Benar)**

**Umpan balik:** Permainan memiliki dua kondisi selesai. Keduanya harus menghentikan seluruh timer agar game tidak terus berjalan.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Variabel yang cocok untuk menyimpan jumlah kesempatan pemain adalah…  
   A. nyawa. **(Benar)**  
   B. warna.  
   C. nama project.  
   D. lebar layar.  
   **Pembahasan:** Nyawa menyimpan jumlah kesempatan yang masih dimiliki pemain.

2. Jika nyawa mencapai nol, tindakan yang tepat adalah…  
   A. Menambah waktu.  
   B. Mempercepat Clock.  
   C. Mengakhiri permainan. **(Benar)**  
   D. Mengganti judul project.  
   **Pembahasan:** Nyawa nol adalah salah satu kondisi Game Over.

3. Mengapa prosedur AkhiriGame memeriksa permainanAktif?  
   A. Agar warna bintang berubah.  
   B. Agar Game Over tidak diproses berulang kali. **(Benar)**  
   C. Agar TextBox menerima angka.  
   D. Agar foto tersimpan.  
   **Pembahasan:** Status permainan mencegah proses akhir dijalankan berkali-kali.

4. Jika waktuSisa berkurang satu setiap detik, Clock_Waktu sebaiknya memiliki interval…  
   A. 10 milidetik.  
   B. 100 milidetik.  
   C. 500 milidetik.  
   D. 1000 milidetik. **(Benar)**  
   **Pembahasan:** 1000 milidetik sama dengan satu detik.

5. Apa yang harus dihentikan saat permainan selesai?  
   A. Clock yang menggerakkan objek dan Clock yang menghitung waktu. **(Benar)**  
   B. Hanya Label_Skor.  
   C. Hanya tombol warna.  
   D. Hanya Designer.  
   **Pembahasan:** Semua timer yang mengubah keadaan permainan harus dihentikan.

**Kunci Topik 14:** A, C, B, D, A.

---

## Topik 15 — Game Petualangan Labirin

**Kompetensi:** Siswa membuat permainan labirin dengan kontrol arah, sprite dinding, titik tujuan, dan deteksi tabrakan.

### Project Brief
- **title:** Game Labirin
- **description:** Game untuk mengarahkan karakter dari titik mulai menuju tujuan tanpa menembus dinding.
- **instructions:** Buat arena labirin, karakter pemain, beberapa dinding, dan titik tujuan. Sediakan tombol atas, bawah, kiri, dan kanan. Jika karakter menyentuh dinding, kembalikan ke posisi sebelumnya. Jika menyentuh tujuan, tampilkan pesan menang.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Game Petualangan Labirin. Arahkan karakter dari Start ke Finish dengan melewati jalur yang benar.
2. **Kenali Konsep:** Posisi sprite ditentukan oleh X dan Y. Tombol arah mengubah koordinat. Tabrakan dengan dinding membatalkan gerakan; tabrakan dengan tujuan menandai permainan selesai.
3. **Kenali Komponen:** Gunakan Canvas_Labirin, ImageSprite_Pemain, ImageSprite_Dinding1, ImageSprite_Dinding2, ImageSprite_Dinding3, ImageSprite_Tujuan, Button_Atas, Button_Bawah, Button_Kiri, Button_Kanan, dan Label_Status. Atur OriginX/OriginY seluruh sprite menjadi 0. Buat variabel posisiSebelumX, posisiSebelumY, dan selesai=false.
4. **Rancang Tampilan:** Buat project `GameLabirin`. Susun Canvas dengan latar labirin sederhana. Unggah satu gambar dinding sederhana ke Media dan gunakan file itu sebagai Picture untuk tiga ImageSprite_Dinding. Tempatkan pemain di Start, dinding membentuk jalur, dan sprite tujuan di Finish. Atur OriginX/OriginY seluruh sprite=0. Letakkan tombol arah di bawah Canvas.
5. **Lihat Contoh Blocks:** Sebelum mengubah posisi, simpan X dan Y pemain ke posisiSebelumX/Y. Setelah bergerak, event CollidedWith memeriksa objek lain. Jika menyentuh salah satu dinding, kembalikan X dan Y ke posisi sebelumnya. Jika menyentuh Tujuan, tampilkan “Kamu berhasil!”.
6. **Praktik 1 — Bangun Labirin:** Tambahkan Canvas, pemain, tiga sprite dinding, dan sprite tujuan. Atur ukuran dan posisi sehingga ada jalur yang dapat dilewati. Pastikan pemain tidak mulai menempel pada dinding.
7. **Praktik 2 — Buat Kontrol Arah:** Setiap tombol menyimpan posisi pemain terlebih dahulu, lalu mengubah X atau Y sebesar 5 piksel sesuai arah. Uji satu tombol demi satu tombol. Gunakan langkah kecil agar gerakan mudah dikendalikan.
8. **Praktik 3 — Cegah Menembus Dinding:** Pada ImageSprite_Pemain.CollidedWith(other), jika other adalah salah satu dinding, kembalikan X/Y ke posisiSebelumX/Y. Jika other adalah ImageSprite_Tujuan, set selesai=true, tampilkan pesan menang, dan nonaktifkan keempat tombol arah.
9. **Rangkai Blocks Lengkap:** Initialize → set selesai=false dan atur posisi awal. Setiap event tombol: jika selesai=false, simpan X/Y lama sebelum bergerak 5 piksel ke arah yang sesuai. CollidedWith(other) → jika other=Dinding1 atau Dinding2 atau Dinding3, pulihkan X/Y lama; jika other=Tujuan, set selesai=true, tampilkan “Kamu berhasil!”, dan set Enabled=false untuk keempat tombol. Pastikan sprite dinding dan tujuan berada di Canvas dan tidak saling menutupi jalur.
10. **Uji di Android:** Coba bergerak ke empat arah. Sengaja sentuh dinding; karakter harus kembali ke posisi aman. Ikuti jalur menuju tujuan; pesan menang tampil dan kontrol berhenti.
11. **Cari dan Perbaiki:** Jika karakter menembus dinding, pastikan posisi lama disimpan sebelum gerak dan pemulihan dilakukan saat tabrakan. Jika tidak bisa mencapai tujuan, periksa apakah dinding menutup jalur. Jika masih bergerak setelah menang, periksa status selesai pada setiap tombol.
12. **Rangkuman dan Siap Kirim:** Kamu belajar koordinat, kontrol arah, tabrakan, dan status menang. Kirim screenshot labirin serta video perjalanan dari Start sampai Finish.

### Susunan Blocks acuan
- Screen1.Initialize → set selesai=false; atur OriginX/OriginY seluruh sprite=0; atur posisi awal pemain.
- Button_Atas.Click → jika selesai=false, simpan X/Y lama; set Y pemain ke Y−5.
- Button_Bawah.Click → jika selesai=false, simpan X/Y lama; set Y pemain ke Y+5.
- Button_Kiri.Click → jika selesai=false, simpan X/Y lama; set X pemain ke X−5.
- Button_Kanan.Click → jika selesai=false, simpan X/Y lama; set X pemain ke X+5.
- ImageSprite_Pemain.CollidedWith(other) → jika other=Dinding1/Dinding2/Dinding3, pulihkan X/Y lama; jika other=Tujuan, set selesai=true, tampilkan “Kamu berhasil!”, dan disable empat tombol arah.

### Produk, Uji, dan Diagnosis
**Produk:** Game Labirin.
- Uji 1: setiap tombol menggerakkan pemain ke arah yang benar.
- Uji 2: sentuh dinding; pemain kembali ke posisi sebelum gerak.
- Uji 3: pemain dapat mengikuti jalur tanpa menembus dinding.
- Uji 4: sentuh tujuan; pesan menang muncul.
- Uji 5: setelah menang, tombol arah tidak lagi menggerakkan pemain.
**Kesalahan umum:** posisi lama disimpan setelah gerakan, objek dinding tidak masuk Canvas, jalur tertutup, atau status selesai tidak diperiksa.

### Misi Bonus
Tambahkan satu dinding bergerak yang berpindah perlahan. Tambahkan Clock_Bonus untuk mengubah posisi dinding secara berkala. Uji agar jalur tetap bisa dilewati dan tabrakan dengan dinding bergerak juga membatalkan gerakan.

### Cek Pemahaman (A/B)
Mengapa posisi pemain disimpan sebelum bergerak?
- A. Agar warna karakter berubah.
- B. Agar aplikasi bisa mengembalikan pemain jika menabrak dinding. **(Benar)**

**Umpan balik:** Posisi sebelumnya menjadi titik aman untuk memulihkan pemain setelah gerakan mengenai dinding.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Koordinat X digunakan untuk mengatur gerakan…  
   A. Atas dan bawah.  
   B. Kiri dan kanan. **(Benar)**  
   C. Suara.  
   D. Warna.  
   **Pembahasan:** X mengatur posisi horizontal, yaitu kiri dan kanan.

2. Mengapa posisi sebelumnya disimpan sebelum pemain bergerak?  
   A. Untuk mengubah nama sprite.  
   B. Untuk menghapus dinding.  
   C. Untuk mengembalikan pemain jika menabrak dinding. **(Benar)**  
   D. Untuk memutar musik.  
   **Pembahasan:** Posisi sebelumnya menjadi titik aman ketika gerakan harus dibatalkan.

3. Jika pemain menyentuh dinding, tindakan yang tepat adalah…  
   A. Mengembalikan X dan Y ke posisi sebelumnya. **(Benar)**  
   B. Menambah skor.  
   C. Menutup aplikasi.  
   D. Mengganti nama project.  
   **Pembahasan:** Pemulihan koordinat mencegah pemain melewati dinding.

4. Apa yang menandai keberhasilan menyelesaikan labirin?  
   A. Menekan tombol Hapus.  
   B. Mengubah warna Canvas.  
   C. Membuka Designer.  
   D. Menyentuh sprite Tujuan. **(Benar)**  
   **Pembahasan:** Sprite tujuan menjadi penanda akhir jalur labirin.

5. Setelah pemain mencapai tujuan, sebaiknya…  
   A. Dinding dihapus tanpa pesan.  
   B. Status selesai diaktifkan dan kontrol dihentikan. **(Benar)**  
   C. Clock dipercepat tanpa batas.  
   D. Koordinat pemain diacak.  
   **Pembahasan:** Status selesai mencegah permainan terus menerima gerakan setelah menang.

**Kunci Topik 15:** B, C, A, D, B.

---

## Topik 16 — Proyek Akhir: Aplikasi atau Game Karyaku!

**Kompetensi:** Siswa merancang, membangun, menguji, memperbaiki, dan memasang aplikasi Android dengan mengintegrasikan kemampuan dari topik sebelumnya.

### Project Brief
- **title:** Aplikasi atau Game Karyaku
- **description:** Proyek akhir untuk menunjukkan kemampuan membuat aplikasi Android. Siswa mengikuti satu contoh lengkap Kuis Pintar, lalu merancang aplikasi atau game pilihannya sendiri.
- **instructions:** Selesaikan proyek contoh Kuis Pintar terlebih dahulu. Kuis memiliki halaman pembuka, tiga pertanyaan, empat pilihan jawaban per pertanyaan, pemeriksaan benar/salah, skor, halaman hasil, dan tombol Main Lagi. Setelah contoh berhasil diuji, buat satu aplikasi atau game pilihan sendiri dengan brief, fitur inti, pengujian, dan bukti berjalan di HP Android. Bangun APK dan pasang pada HP jika perangkat mendukung instalasi.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Hari ini kamu menjadi pembuat aplikasi. Kamu akan menyelesaikan contoh Kuis Pintar dari awal sampai bisa dijalankan di HP, lalu membuat satu karya pilihan sendiri.
2. **Kenali Konsep:** Proyek lengkap menggabungkan tampilan, event, input, kondisi, variabel, dan pengujian. Aplikasi perlu memiliki alur mulai → bermain → hasil. Setelah selesai, APK dapat dibangun untuk dipasang pada perangkat Android yang kompatibel.
3. **Kenali Komponen:** Untuk Kuis Pintar gunakan Screen1, Label_Judul, Label_Pertanyaan, empat Button_JawabanA/B/C/D, Button_Mulai, Button_Lanjut, Button_MainLagi, Label_UmpanBalik, Label_Skor, dan variabel global nomorSoal, skor, sudahMenjawab, serta jawabanBenar. Siapkan prosedur TampilkanSoal, PeriksaJawaban, dan AkhiriKuis.
4. **Rancang Tampilan:** Buat project `KuisPintarFinal`. Rancang area pembuka, area kuis, dan area hasil pada Screen1. Atur komponen agar tidak bertumpuk pada layar HP. Pada Screen1.Initialize, tampilkan Label_Judul dan Button_Mulai; sembunyikan area pertanyaan, pilihan jawaban, umpan balik, Button_Lanjut, Label_Skor, dan Button_MainLagi sampai tahapnya diperlukan.
5. **Lihat Contoh Blocks:** Saat Mulai ditekan, set nomorSoal=1, skor=0, sembunyikan halaman pembuka, tampilkan area kuis, dan panggil TampilkanSoal. Prosedur TampilkanSoal mengatur pertanyaan, empat pilihan, serta jawabanBenar. Setiap tombol jawaban memanggil prosedur PeriksaJawaban dengan pilihan A/B/C/D. Prosedur memeriksa kunci untuk nomorSoal, memberi feedback, menambah skor jika benar, lalu menandai sudahMenjawab agar satu soal tidak dihitung berulang.
6. **Praktik 1 — Bangun Tampilan dan Data Soal:** Buat layar pembuka dan area kuis. Siapkan tiga pertanyaan bertema teknologi dengan empat pilihan masing-masing. Tentukan kunci jawaban pada rancangan sebelum menyusun Blocks. Buat variabel nomorSoal=0, skor=0, dan sudahMenjawab=false.
7. **Praktik 2 — Mulai dan Tampilkan Soal:** Buat event Button_Mulai.Click untuk menginisialisasi nilai, menampilkan area kuis, dan memanggil TampilkanSoal. Prosedur TampilkanSoal mengatur teks pertanyaan, empat pilihan, dan jawabanBenar sesuai nomorSoal, lalu menyembunyikan Button_Lanjut sampai siswa menjawab. Uji agar soal 1 tampil setelah Mulai.
8. **Praktik 3 — Periksa Jawaban dan Hitung Skor:** Buat prosedur PeriksaJawaban(pilihan). Jika sudahMenjawab=true, abaikan input. Jika belum, cocokkan pilihan dengan kunci soal aktif. Tampilkan “Benar!” atau “Belum tepat”. Jika benar, tambah skor dan perbarui Label_Skor. Set sudahMenjawab=true, nonaktifkan empat tombol jawaban, dan tampilkan Button_Lanjut.
9. **Rangkai Blocks Lengkap:** Screen1.Initialize → tampilkan halaman pembuka dan sembunyikan area kuis/hasil. Button_Mulai → set nomorSoal=1, skor=0, sudahMenjawab=false; tampilkan area kuis; call TampilkanSoal. TampilkanSoal → jika nomorSoal=1 tampilkan soal 1, pilihan Designer/Blocks/Clock/TinyDB, jawabanBenar=“A”; jika 2 tampilkan soal 2, pilihan Button/Label/Camera/Canvas, jawabanBenar=“B”; jika 3 tampilkan soal 3, pilihan Sound/Image/TinyDB/Clock, jawabanBenar=“C”; update Label_Skor dan Label_Pertanyaan; sembunyikan Button_Lanjut. Button_JawabanA/B/C/D → call PeriksaJawaban dengan huruf tombol. PeriksaJawaban(pilihan) → jika sudahMenjawab=false, bandingkan pilihan dengan jawabanBenar; jika sama skor=skor+1, update Label_Skor dan feedback benar; jika tidak feedback belum tepat; set sudahMenjawab=true; disable empat tombol jawaban; tampilkan Button_Lanjut. Button_Lanjut → jika nomorSoal<3, tambah nomorSoal, set sudahMenjawab=false, enable empat tombol jawaban, call TampilkanSoal; jika nomorSoal=3 call AkhiriKuis. AkhiriKuis → sembunyikan area kuis, tampilkan hasil dan skor akhir, tampilkan Button_MainLagi. Button_MainLagi → set nomorSoal=0, skor=0, sudahMenjawab=false; sembunyikan halaman hasil/kuis dan Button_MainLagi; tampilkan halaman pembuka serta Button_Mulai.
10. **Uji di Android:** Jalankan Kuis Pintar melalui AI2 Companion. Uji jawaban benar, salah, menekan dua pilihan pada soal yang sama, pindah soal, hasil akhir, dan Main Lagi. Setelah itu uji proyek pilihan sendiri. Catat hasil yang diharapkan dan hasil aktual.
11. **Cari dan Perbaiki:** Jika skor bertambah dua kali, periksa sudahMenjawab. Jika soal tidak berganti, periksa nomorSoal dan Button_Lanjut. Jika jawaban benar salah dinilai, periksa kunci setiap nomor. Jika tampilan terpotong di HP, atur ulang ukuran/penempatan komponen di Designer.
12. **Rangkuman dan Siap Kirim:** Selesaikan Kuis Pintar, lalu tunjukkan aplikasi/game pilihanmu. Uji di HP Android, perbaiki temuan, Build → Android App (.apk), unduh APK, lalu pasang pada HP sesuai pengaturan keamanan perangkat. Jangan mengirim APK dari sumber yang tidak dikenal. Kirim screenshot Designer, Blocks, hasil Companion, dan bukti APK berhasil dibuka.

### Susunan Blocks acuan — Kuis Pintar
- Button_Mulai.Click → set nomorSoal=1; set skor=0; set sudahMenjawab=false; sembunyikan Button_Mulai; tampilkan area kuis; call TampilkanSoal.
- procedure TampilkanSoal → atur pertanyaan, empat pilihan, dan jawabanBenar untuk nomorSoal aktif sesuai bank soal di bawah; update Label_Skor; sembunyikan Button_Lanjut.
- Button_JawabanA/B/C/D.Click → call PeriksaJawaban dengan teks “A”/“B”/“C”/“D”.
- procedure PeriksaJawaban(pilihan) → jika sudahMenjawab=false, bandingkan pilihan dengan jawabanBenar; jika sama tambah skor, update Label_Skor, dan tampilkan “Benar!”; jika berbeda tampilkan “Belum tepat”; set sudahMenjawab=true, nonaktifkan semua tombol jawaban, dan tampilkan Button_Lanjut.
- Button_Lanjut.Click → jika nomorSoal < 3, tambah nomorSoal, set sudahMenjawab=false, aktifkan tombol jawaban, call TampilkanSoal; jika nomorSoal=3, call AkhiriKuis. AkhiriKuis menyembunyikan area kuis, menampilkan halaman hasil/skor akhir, dan menampilkan Button_MainLagi.
- Button_MainLagi.Click → set nomorSoal=0, skor=0, sudahMenjawab=false; sembunyikan halaman hasil/kuis dan Button_MainLagi; tampilkan halaman pembuka serta Button_Mulai.

**Contoh isi tiga pertanyaan Kuis Pintar**
1. Bagian App Inventor untuk menyusun tampilan adalah Designer. Pilihan: Designer / Blocks / Clock / TinyDB. Kunci: A.
2. Komponen untuk menampilkan tulisan adalah Label. Pilihan: Button / Label / Camera / Canvas. Kunci: B.
3. TinyDB digunakan untuk menyimpan data lokal. Pilihan: Sound / Image / TinyDB / Clock. Kunci: C.

### Proyek mandiri siswa
Setelah Kuis Pintar selesai, siswa memilih satu karya:
- aplikasi bermanfaat (misalnya jadwal belajar, kamus mini, daftar belanja, penghitung tabungan), atau
- game sederhana (misalnya tebak gambar, tangkap benda, atau labirin mini).

Siswa mengisi brief singkat: nama karya, siapa yang akan memakai, masalah/hiburan yang ingin dibuat, dan tiga fitur inti. Tutor memeriksa agar ruang lingkup sesuai waktu dan kemampuan. Siswa tidak wajib membuat aplikasi yang sama dengan teman.

### Produk, Uji, dan Diagnosis
**Produk wajib 1:** Kuis Pintar yang lengkap dan berjalan.
**Produk wajib 2:** Satu aplikasi atau game pilihan siswa.
- Uji 1: tombol Mulai membuka pertanyaan pertama.
- Uji 2: empat pilihan jawaban dapat dipilih dan feedback benar/salah sesuai.
- Uji 3: satu pertanyaan hanya menambah skor paling banyak satu kali.
- Uji 4: tombol Lanjut menampilkan soal berikutnya.
- Uji 5: hasil akhir menampilkan skor dan tombol Main Lagi bekerja.
- Uji 6: proyek pilihan sendiri memiliki fitur inti yang dapat diuji.
- Uji 7: proyek diuji melalui AI2 Companion.
- Uji 8: APK berhasil dibangun dan dipasang/dijalankan pada HP Android yang kompatibel.
**Kesalahan umum:** skor bertambah berulang, kunci jawaban tidak sesuai soal, tombol Lanjut melompati hasil, komponen bertumpuk pada layar kecil, atau APK tidak kompatibel dengan perangkat. Catat pesan error dan perangkat/versi Android sebelum meminta bantuan; jangan mencoba mengabaikan peringatan keamanan.

### Misi Bonus
Tambahkan suara singkat untuk jawaban benar dan animasi/warna berbeda pada halaman hasil. Pastikan fitur tambahan tidak mengganggu fungsi kuis dan tetap dapat dimatikan bila perangkat tidak mendukung audio.

### Cek Pemahaman (A/B)
Apa bukti terpenting bahwa proyek akhir sudah siap digunakan?
- A. Hanya tampilan Designer yang sudah rapi.
- B. Aplikasi berhasil diuji dan berjalan pada HP Android. **(Benar)**

**Umpan balik:** Tampilan saja belum cukup. Aplikasi harus menjalankan fitur utamanya dan diuji pada perangkat Android.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Mengapa proyek perlu diuji melalui AI2 Companion sebelum membuat APK?  
   A. Agar nama project berubah.  
   B. Agar semua gambar otomatis dibuat.  
   C. Agar aplikasi bisa diuji langsung di HP selama proses pembuatan. **(Benar)**  
   D. Agar tidak perlu membuat Blocks.  
   **Pembahasan:** Companion membantu mencoba perubahan pada perangkat sebelum membangun APK.

2. Apa fungsi Build Android App (.apk)?  
   A. Membuat paket aplikasi Android yang dapat dipasang pada perangkat kompatibel. **(Benar)**  
   B. Menghapus semua Blocks.  
   C. Mengganti akun Google.  
   D. Membuat koneksi Wi-Fi.  
   **Pembahasan:** APK adalah paket aplikasi Android yang dapat dipasang jika kompatibel dan diizinkan perangkat.

3. Mengapa tombol jawaban perlu dicegah agar tidak menghitung satu soal berulang?  
   A. Agar warna tombol tetap sama.  
   B. Agar ukuran layar tidak berubah.  
   C. Agar suara tidak berbunyi.  
   D. Agar skor hanya bertambah sekali untuk satu pertanyaan. **(Benar)**  
   **Pembahasan:** Status sudahMenjawab mencegah satu soal dihitung lebih dari satu kali.

4. Jika APK menampilkan peringatan saat akan dipasang, tindakan yang benar adalah…  
   A. Mengabaikan semua peringatan tanpa membaca.  
   B. Memastikan APK berasal dari project sendiri dan mengikuti pengaturan keamanan perangkat dengan pendampingan. **(Benar)**  
   C. Mengirim APK ke orang tak dikenal.  
   D. Mematikan semua perlindungan perangkat.  
   **Pembahasan:** Pemasangan harus dilakukan dengan aman dan hanya untuk APK yang sumbernya diketahui.

5. Setelah Kuis Pintar selesai, siswa sebaiknya…  
   A. Menghapus project contoh.  
   B. Berhenti tanpa menguji.  
   C. Membuat aplikasi/game pilihannya dan menguji fitur inti. **(Benar)**  
   D. Mengubah semua jawaban menjadi benar.  
   **Pembahasan:** Proyek mandiri menunjukkan siswa dapat menerapkan konsep pada ide sendiri.

**Kunci Topik 16:** C, A, D, B, C.

---

## Verifikasi struktur Batch 4
- Topik: 4/4 (Topik 13–16).
- Learning nodes: 48/48.
- Project Brief empat field: 4/4.
- Produk utama: 4/4; Topik 16 memiliki dua hasil wajib (contoh Kuis Pintar + proyek pilihan).
- Misi Bonus: 4/4.
- Cek Pemahaman A/B: 4/4.
- Refleksi: 4/4.
- Quiz Formal: 20/20.
- Distribusi kunci Quiz: A=5, B=5, C=5, D=5.
- Build APK, pemasangan, dan uji perangkat nyata: instruksi telah ditulis, eksekusi teknis masih pending.

## Catatan audit teknis
1. Topik 13: verifikasi ImageSprite.CollidedWith dan reset rintangan pada Clock.Timer.
2. Topik 14: verifikasi dua Clock, status permainanAktif, dan prosedur AkhiriGame agar tidak dipanggil berulang.
3. Topik 15: pastikan seluruh sprite dinding berada di Canvas dan pemulihan koordinat tidak membuat karakter terjebak.
4. Topik 16: uji prosedur dengan parameter, empat tombol jawaban, pencegahan skor ganda, navigasi pertanyaan, dan layar hasil.
5. Periksa Build APK dan pemasangan pada beberapa perangkat Android sasaran. Jangan menyatakan kompatibilitas universal tanpa pengujian.
6. Batch 4 adalah draft editorial; uji langsung pada App Inventor/Companion dan perangkat nyata tetap menjadi gate sebelum runtime final.
