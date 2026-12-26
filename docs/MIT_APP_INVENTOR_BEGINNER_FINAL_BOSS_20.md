# MIT App Inventor Beginner — Final Boss (20 Soal)

**Status:** Draft editorial pada branch `preview`; disusun setelah Batch 1–4 selesai ditulis. Belum menjadi assessment runtime dan belum diimpor ke database.  
**Cakupan:** 20 soal integratif, masing-masing empat opsi, satu jawaban benar, dan pembahasan.  
**Distribusi kunci:** A=5, B=5, C=5, D=5.

## Petunjuk
Pilih satu jawaban yang paling tepat. Soal menguji pemahaman konsep dan keputusan saat membuat aplikasi Android, bukan hafalan nama tombol saja.

### Soal 1 — Designer dan Blocks
Kamu ingin mengubah tampilan tombol dan mengatur apa yang terjadi saat tombol ditekan. Pasangan area yang tepat adalah…
- A. Designer untuk tampilan dan Blocks untuk logika. **(Benar)**
- B. Blocks untuk mengunggah foto dan Designer untuk menghitung skor.
- C. Palette untuk menyimpan data dan Viewer untuk membuat APK.
- D. Properties untuk mengatur internet dan Components untuk mengubah kata sandi.

**Pembahasan:** Designer digunakan untuk menyusun tampilan serta properti komponen. Blocks digunakan untuk menyusun event dan tindakan aplikasi.

### Soal 2 — Event
Aplikasi Salam Ceria harus menampilkan sapaan ketika pengguna menyentuh tombol. Event yang tepat adalah…
- A. Screen.Initialize.
- B. Button_Sapa.Click. **(Benar)**
- C. Clock.Timer.
- D. Camera.AfterPicture.

**Pembahasan:** Button.Click berjalan saat pengguna menekan tombol tersebut. Aksi sapaan diletakkan di dalam event itu.

### Soal 3 — Input dan Output
Pengguna mengetik nama pada TextBox_Nama. Properti yang dibaca untuk mengambil nama tersebut adalah…
- A. TextBox_Nama.Width.
- B. TextBox_Nama.Hint.
- C. TextBox_Nama.Text. **(Benar)**
- D. TextBox_Nama.Visible.

**Pembahasan:** Properti Text berisi nilai yang diketik pengguna. Hint hanya memberi petunjuk ketika kolom belum diisi.

### Soal 4 — Kalkulator
Aplikasi akan membagi angka pertama dengan angka kedua. Apa pemeriksaan penting sebelum melakukan pembagian?
- A. Apakah tombol berwarna biru.
- B. Apakah nama project memiliki spasi.
- C. Apakah Label berada di atas layar.
- D. Apakah angka kedua bernilai nol. **(Benar)**

**Pembahasan:** Pembagian dengan nol harus ditangani lebih dahulu. Jika pembagi nol, tampilkan pesan dan jangan jalankan operasi pembagian.

### Soal 5 — Kondisi
Pada kuis, aplikasi perlu menampilkan “Benar!” jika pilihan sama dengan kunci dan “Belum tepat” jika berbeda. Struktur yang sesuai adalah…
- A. If/else. **(Benar)**
- B. Camera/AfterPicture.
- C. Canvas/DrawLine.
- D. TinyDB/StoreValue.

**Pembahasan:** If/else memilih tindakan berdasarkan hasil pemeriksaan kondisi.

### Soal 6 — Variabel dan Angka Acak
Game Tebak Angka perlu menyimpan angka rahasia yang berbeda pada setiap ronde. Cara yang tepat adalah…
- A. Menulis angka pada judul aplikasi saja.
- B. Menyimpan hasil random integer pada variabel angkaRahasia setiap ronde baru. **(Benar)**
- C. Mengubah warna tombol secara acak.
- D. Menghapus semua komponen saat pemain menebak.

**Pembahasan:** Variabel menyimpan angka rahasia, sedangkan blok random integer memilih nilai baru ketika ronde dimulai.

### Soal 7 — List
Daftar kegiatan harus tetap memuat item lama saat item baru ditambahkan. Tindakan yang tepat adalah…
- A. Membuat project baru setiap kali.
- B. Menghapus List sebelum setiap penambahan.
- C. Menambahkan item ke List yang sudah ada lalu memperbarui ListView.Elements. **(Benar)**
- D. Mengubah TextBox menjadi Label.

**Pembahasan:** Add items to list menambahkan item tanpa menghapus item lama. ListView.Elements perlu diperbarui agar tampilan mengikuti isi List.

### Soal 8 — Audio
Tombol Bel harus memainkan file audio dari komponen Sound_Bel. Blocks yang tepat adalah…
- A. set Label.Text.
- B. call Camera.TakePicture.
- C. call Canvas.Clear.
- D. call Sound_Bel.Play. **(Benar)**

**Pembahasan:** Method Play memulai pemutaran audio pada komponen Sound yang dipilih.

### Soal 9 — Canvas
Aplikasi menggambar garis mengikuti gerakan jari. Event dan method yang paling sesuai adalah…
- A. Canvas.Dragged dan Canvas.DrawLine. **(Benar)**
- B. Button.Click dan TinyDB.GetValue.
- C. Camera.AfterPicture dan Sound.Play.
- D. Screen.Initialize dan Clock.Timer.

**Pembahasan:** Dragged menyediakan koordinat gerakan jari. DrawLine menghubungkan koordinat sebelumnya dengan koordinat saat ini.

### Soal 10 — Kamera
Setelah Camera.TakePicture selesai, aplikasi ingin menampilkan foto. Event dan komponen yang sesuai adalah…
- A. Clock.Timer lalu Label.Text.
- B. Camera.AfterPicture lalu Image.Picture. **(Benar)**
- C. Button.Click lalu Canvas.Clear.
- D. TinyDB.StoreValue lalu Sound.Play.

**Pembahasan:** AfterPicture memberikan lokasi file gambar. Properti Image.Picture digunakan untuk menampilkan foto.

### Soal 11 — TinyDB
Catatan disimpan dengan tag “catatanUtama”. Agar catatan dapat dibaca kembali, aplikasi harus…
- A. Menggunakan tag baru setiap kali.
- B. Menghapus TinyDB setelah menyimpan.
- C. Memanggil GetValue dengan tag “catatanUtama” yang sama. **(Benar)**
- D. Memanggil Camera.TakePicture.

**Pembahasan:** Tag menjadi penanda data. StoreValue dan GetValue harus menggunakan tag yang sama agar nilai yang benar ditemukan.

### Soal 12 — Gerakan Berkala
Bintang pada game bergerak sedikit demi sedikit setiap interval waktu. Komponen yang tepat adalah…
- A. TextBox.
- B. Label.
- C. TinyDB.
- D. Clock dengan event Timer. **(Benar)**

**Pembahasan:** Clock.Timer berjalan secara berkala saat TimerEnabled aktif dan dapat digunakan untuk memperbarui posisi sprite.

### Soal 13 — Tabrakan
Dalam Game Tangkap Bintang, skor hanya boleh bertambah ketika bintang menyentuh pemain. Logika yang tepat adalah…
- A. Tambah skor pada event CollidedWith jika objek lain adalah pemain. **(Benar)**
- B. Tambah skor setiap kali aplikasi dibuka.
- C. Tambah skor setiap kali Label berubah warna.
- D. Tambah skor setiap kali Clock berhenti.

**Pembahasan:** Event tabrakan harus memeriksa objek yang disentuh. Dengan begitu, skor hanya bertambah ketika pemain benar-benar menangkap bintang.

### Soal 14 — Game Over
Game memiliki waktu dan nyawa. Waktu mencapai nol. Apa yang harus dilakukan?
- A. Mengubah nama aplikasi.
- B. Menghentikan semua Clock yang menggerakkan permainan dan menampilkan hasil. **(Benar)**
- C. Menambah nyawa tanpa batas.
- D. Membiarkan timer berjalan agar skor terus berubah.

**Pembahasan:** Ketika kondisi selesai tercapai, semua timer yang mengubah permainan harus dihentikan agar keadaan akhir tidak berubah lagi.

### Soal 15 — Labirin
Pemain bergerak ke kanan lalu menyentuh dinding. Cara sederhana untuk mencegah pemain menembus dinding adalah…
- A. Menghapus semua sprite.
- B. Menambah skor.
- C. Mengembalikan koordinat X dan Y ke posisi sebelum bergerak. **(Benar)**
- D. Mengubah nama tombol.

**Pembahasan:** Posisi sebelum gerakan menjadi titik aman untuk memulihkan pemain ketika tabrakan dengan dinding terjadi.

### Soal 16 — Proyek Akhir
Kuis Pintar sudah selesai dibuat. Apa langkah berikutnya agar siswa dapat menunjukkan hasil pada HP Android?
- A. Menghapus Blocks.
- B. Mengganti semua komponen menjadi Label.
- C. Menutup project tanpa pengujian.
- D. Menguji dengan AI2 Companion, memperbaiki masalah, lalu Build APK dan memasangnya dengan aman. **(Benar)**

**Pembahasan:** Pengujian di HP membantu menemukan masalah sebelum APK dibangun. APK kemudian dipasang pada perangkat yang kompatibel dengan memperhatikan peringatan keamanan.

### Soal 17 — Diagnosis
Tombol Simpan Catatan terlihat, tetapi catatan tidak ditemukan saat dibuka kembali. Pemeriksaan pertama yang paling masuk akal adalah…
- A. Memastikan StoreValue dan GetValue memakai tag yang sama. **(Benar)**
- B. Mengubah warna Screen1.
- C. Menambah gambar pada Media.
- D. Mengubah posisi tombol.

**Pembahasan:** Jika tag berbeda, GetValue mencari data di tempat lain. Periksa tag dan value yang disimpan.

### Soal 18 — Kualitas Produk
Aplikasi dapat berjalan, tetapi tulisan tombol terpotong pada HP. Perbaikan yang tepat adalah…
- A. Menghapus seluruh event.
- B. Mengatur ulang ukuran, teks, dan susunan komponen di Designer lalu menguji kembali. **(Benar)**
- C. Mematikan Clock.
- D. Mengganti TinyDB dengan Camera.

**Pembahasan:** Tampilan harus diuji pada ukuran layar nyata. Designer digunakan untuk menyesuaikan ukuran dan susunan komponen.

### Soal 19 — Keamanan Proyek
Siswa menerima file APK dari orang yang tidak dikenal dan diminta memasangnya. Tindakan paling aman adalah…
- A. Memasang tanpa bertanya.
- B. Mematikan semua perlindungan Android.
- C. Tidak memasang file tersebut; hanya pasang APK dari project sendiri atau sumber tepercaya dengan pendampingan. **(Benar)**
- D. Mengirim file itu kepada semua teman.

**Pembahasan:** APK dapat berisi aplikasi yang tidak aman. Sumber file harus diketahui dan peringatan keamanan perangkat tidak boleh diabaikan.

### Soal 20 — Kemandirian
Setelah mengikuti contoh Kuis Pintar, siswa membuat aplikasi pilihan sendiri. Bukti bahwa siswa memahami proses pembuatan aplikasi adalah…
- A. Hanya menghafal nama komponen.
- B. Hanya menyalin screenshot teman.
- C. Hanya mengganti warna tombol.
- D. Dapat menjelaskan tujuan, menunjukkan fitur yang bekerja, menguji di Android, dan memperbaiki setidaknya satu temuan. **(Benar)**

**Pembahasan:** Proyek mandiri membuktikan siswa dapat menerapkan konsep, menguji hasil, dan memperbaiki masalah, bukan sekadar menyalin tampilan.

---

## Kunci jawaban Final Boss
| No. | Kunci | No. | Kunci |
|---:|:---:|---:|:---:|
| 1 | A | 11 | C |
| 2 | B | 12 | D |
| 3 | C | 13 | A |
| 4 | D | 14 | B |
| 5 | A | 15 | C |
| 6 | B | 16 | D |
| 7 | C | 17 | A |
| 8 | D | 18 | B |
| 9 | A | 19 | C |
| 10 | B | 20 | D |

**Verifikasi:** 20 soal; 80 opsi; 20 kunci; 20 pembahasan; distribusi A=5, B=5, C=5, D=5.

**Catatan:** Final Boss ini adalah draft editorial. Sebelum dipakai di runtime, lakukan review kesesuaian tingkat kesulitan, bahasa, dan cakupan materi dengan seluruh 16 topik. Tidak ada assessment/database/runtime yang dibuat atau diubah.
