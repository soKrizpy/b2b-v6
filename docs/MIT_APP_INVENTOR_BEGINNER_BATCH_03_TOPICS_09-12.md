# MIT App Inventor Beginner — Batch 3 (Topik 9–12)

**Status:** Draft editorial pada branch `preview`; belum diimpor ke database dan belum ditampilkan kepada siswa.  
**Cakupan batch:** 4 topik, 48 learning nodes, 4 Project Brief, 4 produk utama, 4 Misi Bonus, 4 Cek Pemahaman, 4 Refleksi, dan 20 soal Quiz Formal.  
**Target:** Kelas 4–6 SD.

## Standar batch
- Tepat 12 learning nodes per topik.
- Satu produk utama yang dapat dijalankan di Android; satu Misi Bonus opsional.
- Empat field Project Brief, Cek A/B, Refleksi tiga prompt setelah Cek, dan lima Quiz Formal empat opsi beserta pembahasan per topik.
- Uji proyek dengan AI2 Companion dan perangkat sasaran. Kunci Quiz batch: A/B/C/D = 5/5/5/5.

---

## Topik 9 — Buku Gambar Digital

**Kompetensi:** Siswa menggunakan Canvas untuk menggambar garis dengan sentuhan/seretan dan mengatur warna serta ketebalan garis.

### Project Brief
- **title:** Aplikasi Menggambar
- **description:** Kanvas digital sederhana untuk menggambar garis dengan jari pada layar HP.
- **instructions:** Buat area gambar dan tombol untuk memilih warna serta menghapus gambar. Saat jari digeser pada Canvas, aplikasi menggambar garis mengikuti gerakan. Uji beberapa warna dan ketebalan garis.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Buku Gambar Digital. Kamu dapat menggambar dengan jari, memilih warna, dan membersihkan kanvas untuk mulai menggambar lagi.
2. **Kenali Konsep:** Canvas adalah area untuk menggambar. Saat pengguna menyentuh dan menggeser jari, Canvas memberikan posisi sentuhan. Aplikasi dapat menggambar garis dari posisi sebelumnya ke posisi saat ini.
3. **Kenali Komponen:** Gunakan Canvas_Gambar, Button_Merah, Button_Biru, Button_Hijau, Button_Hapus, dan Label_Petunjuk. Kenali properti PaintColor dan LineWidth.
4. **Rancang Tampilan:** Buat project `BukuGambarDigital`. Letakkan Canvas_Gambar dengan ukuran besar dan latar terang. Letakkan tombol warna serta Hapus di bawahnya. Atur LineWidth awal agar garis terlihat jelas.
5. **Lihat Contoh Blocks:** Pada event Canvas_Gambar.Dragged, panggil Canvas_Gambar.DrawLine dari prevX/prevY menuju currentX/currentY. Gunakan PaintColor yang sedang dipilih.
6. **Praktik 1 — Siapkan Canvas:** Tambahkan Canvas_Gambar dan atur Width serta Height agar memenuhi sebagian besar layar. Tambahkan tombol warna dan Hapus. Uji apakah area gambar terlihat.
7. **Praktik 2 — Gambar Saat Diseret:** Buat event Canvas_Gambar.Dragged. Panggil DrawLine dengan koordinat sebelumnya dan koordinat sekarang. Uji dengan menggeser jari perlahan pada Canvas.
8. **Praktik 3 — Pilih Warna dan Hapus:** Button_Merah.Click mengatur PaintColor ke merah; Button_Biru ke biru; Button_Hijau ke hijau. Button_Hapus.Click memanggil Canvas_Gambar.Clear. Uji setiap tombol sebelum menggambar lagi.
9. **Rangkai Blocks Lengkap:** Canvas_Gambar.Dragged → DrawLine(prevX, prevY, currentX, currentY). Tombol warna → set Canvas_Gambar.PaintColor ke warna yang dipilih. Tombol Hapus → call Canvas_Gambar.Clear. Semua event berdiri sendiri.
10. **Uji di Android:** Gambar garis pendek dan panjang, pilih warna berbeda, lalu gambar lagi. Tekan Hapus; kanvas harus bersih. Uji menggambar di beberapa bagian Canvas.
11. **Cari dan Perbaiki:** Jika garis tidak muncul, pastikan event Dragged memakai Canvas yang benar dan DrawLine menerima empat koordinat. Jika warna tidak berubah, periksa PaintColor. Jika tombol Hapus tidak bekerja, pastikan Clear dipanggil pada Canvas_Gambar.
12. **Rangkuman dan Siap Kirim:** Kamu belajar Canvas, koordinat sentuhan, DrawLine, PaintColor, dan Clear. Kirim screenshot gambar dengan minimal tiga warna serta bukti tombol Hapus.

### Susunan Blocks acuan
- when Canvas_Gambar.Dragged(startX, startY, prevX, prevY, currentX, currentY, draggedAnySprite) do → call Canvas_Gambar.DrawLine(x1=prevX, y1=prevY, x2=currentX, y2=currentY)
- when Button_Merah.Click do → set Canvas_Gambar.PaintColor to red
- when Button_Biru.Click do → set Canvas_Gambar.PaintColor to blue
- when Button_Hijau.Click do → set Canvas_Gambar.PaintColor to green
- when Button_Hapus.Click do → call Canvas_Gambar.Clear

### Produk, Uji, dan Diagnosis
**Produk:** Aplikasi Menggambar.
- Uji 1: seret jari pada Canvas; garis mengikuti gerakan.
- Uji 2: pilih merah, biru, dan hijau; garis baru memakai warna terpilih.
- Uji 3: tekan Hapus; semua gambar pada Canvas hilang.
- Uji 4: gambar lagi setelah Canvas dibersihkan.
**Kesalahan umum:** event memakai Canvas yang salah, koordinat prev/current tertukar, PaintColor diatur pada komponen yang bukan Canvas, atau tombol Clear memanggil komponen lain.

### Misi Bonus
Tambahkan tombol untuk mengubah LineWidth menjadi tipis dan tebal. Beri label agar pengguna tahu ketebalan yang sedang dipilih.

### Cek Pemahaman (A/B)
Komponen apa yang menyediakan area untuk menggambar?
- A. Canvas. **(Benar)**
- B. TinyDB.

**Umpan balik:** Canvas adalah area gambar. Event sentuhan dan method DrawLine dapat dipakai untuk membuat coretan.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Canvas digunakan untuk…  
   A. Menyediakan area menggambar. **(Benar)**  
   B. Menyimpan kata sandi.  
   C. Memutar lagu.  
   D. Mengirim email.  
   **Pembahasan:** Canvas menyediakan permukaan yang dapat dipakai untuk menggambar dan menerima sentuhan.

2. Event yang cocok untuk mendeteksi jari sedang digeser adalah…  
   A. Screen.Initialize.  
   B. Canvas.Dragged. **(Benar)**  
   C. Button.LongClick.  
   D. Clock.Timer.  
   **Pembahasan:** Dragged memberikan koordinat saat pengguna menggeser jari pada Canvas.

3. Method untuk menggambar garis adalah…  
   A. Clear.  
   B. Play.  
   C. DrawLine. **(Benar)**  
   D. GetValue.  
   **Pembahasan:** DrawLine menggambar garis dari koordinat awal ke koordinat akhir.

4. Properti untuk mengatur warna garis Canvas adalah…  
   A. Text.  
   B. Source.  
   C. TimerEnabled.  
   D. PaintColor. **(Benar)**  
   **Pembahasan:** PaintColor menentukan warna yang dipakai untuk menggambar pada Canvas.

5. Apa fungsi Canvas.Clear?  
   A. Menghapus gambar pada Canvas. **(Benar)**  
   B. Menghapus semua aplikasi di HP.  
   C. Mematikan layar.  
   D. Mengubah nama project.  
   **Pembahasan:** Clear membersihkan isi gambar pada Canvas.

**Kunci Topik 9:** A, B, C, D, A.

---

## Topik 10 — Kamera dan Album Fotoku

**Kompetensi:** Siswa mengambil foto dengan Camera, menampilkan hasilnya pada Image, dan membuat daftar foto selama sesi aplikasi berjalan.

### Project Brief
- **title:** Album Foto Sederhana
- **description:** Aplikasi untuk mengambil foto dan memilih foto yang sudah diambil selama aplikasi masih terbuka.
- **instructions:** Buat tombol Ambil Foto, area pratinjau, dan daftar foto. Setelah foto diambil, tampilkan foto terbaru dan tambahkan alamat file foto ke daftar. Saat salah satu item dipilih, tampilkan kembali foto tersebut. Jelaskan bahwa daftar pada versi latihan ini hanya disimpan selama sesi aplikasi; penyimpanan permanen akan dipelajari pada topik TinyDB.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Album Foto Sederhana. Kamu mengambil foto, melihat pratinjau, dan memilih kembali foto yang sudah diambil selama aplikasi terbuka.
2. **Kenali Konsep:** Camera membuka kamera perangkat dan mengambil gambar. Setelah foto diambil, event AfterPicture memberikan lokasi file gambar. Image menampilkan gambar dari lokasi tersebut.
3. **Kenali Komponen:** Gunakan Camera_Kamera, Button_AmbilFoto, Image_Pratinjau, ListView_Foto, dan variabel global daftarFoto (list). Camera adalah komponen non-visible.
4. **Rancang Tampilan:** Buat project `AlbumFotoku`. Tambahkan judul, Image_Pratinjau, Button_AmbilFoto, dan ListView_Foto. Pastikan area Image cukup besar untuk melihat foto.
5. **Lihat Contoh Blocks:** Button_AmbilFoto.Click memanggil Camera_Kamera.TakePicture. Pada Camera_Kamera.AfterPicture(image), set Image_Pratinjau.Picture ke image, tambahkan image ke daftarFoto, lalu perbarui ListView_Foto.Elements.
6. **Praktik 1 — Siapkan Layar dan Kamera:** Tambahkan komponen sesuai Node 4. Tambahkan Camera_Kamera dari komponen Media. Buat daftar kosong daftarFoto saat Screen1.Initialize.
7. **Praktik 2 — Ambil dan Tampilkan Foto:** Buat event Button_AmbilFoto.Click untuk memanggil TakePicture. Pada AfterPicture, tampilkan gambar yang diterima pada Image_Pratinjau.
8. **Praktik 3 — Isi Daftar Foto:** Pada AfterPicture, tambahkan path gambar ke daftarFoto dan set ListView_Foto.Elements ke daftarFoto. Pada ListView_Foto.AfterPicking, set Image_Pratinjau.Picture ke ListView_Foto.Selection. Uji mengambil lebih dari satu foto.
9. **Rangkai Blocks Lengkap:** Initialize → daftarFoto kosong. AmbilFoto.Click → TakePicture. AfterPicture(image) → Image.Picture = image; add image to daftarFoto; update ListView.Elements. ListView.AfterPicking → tampilkan Selection pada Image.Picture. Pastikan nilai image yang dikembalikan Camera digunakan apa adanya.
10. **Uji di Android:** Jalankan pada HP dengan kamera yang berfungsi. Ambil dua atau tiga foto. Pastikan foto terbaru tampil dan item daftar bertambah. Pilih item sebelumnya dan pastikan pratinjau berubah.
11. **Cari dan Perbaiki:** Jika kamera tidak terbuka, periksa izin kamera dan kompatibilitas perangkat. Jika gambar tidak tampil, periksa nilai path dari AfterPicture. Jika daftar tidak bertambah, periksa add items to list dan pembaruan Elements. Jika aplikasi ditutup, daftar sesi dapat hilang; itu memang batas proyek ini.
12. **Rangkuman dan Siap Kirim:** Kamu belajar Camera.TakePicture, AfterPicture, Image.Picture, dan ListView. Kirim bukti foto hasil kamera serta daftar foto. Jangan mengunggah foto pribadi orang lain tanpa izin.

### Susunan Blocks acuan
- when Screen1.Initialize do → set global daftarFoto to create empty list; set ListView_Foto.Elements to global daftarFoto
- when Button_AmbilFoto.Click do → call Camera_Kamera.TakePicture
- when Camera_Kamera.AfterPicture(image) do → set Image_Pratinjau.Picture to image; add items to list global daftarFoto (image); set ListView_Foto.Elements to global daftarFoto
- when ListView_Foto.AfterPicking do → set Image_Pratinjau.Picture to ListView_Foto.Selection

### Produk, Uji, dan Diagnosis
**Produk:** Album Foto Sederhana.
- Uji 1: tekan Ambil Foto; kamera terbuka dan dapat mengambil foto.
- Uji 2: foto terbaru tampil pada Image_Pratinjau.
- Uji 3: ambil foto kedua; daftar memiliki dua item.
- Uji 4: pilih item pertama; pratinjau menampilkan foto pertama.
- Uji 5: tutup dan buka ulang aplikasi; jelaskan bahwa daftar sesi belum disimpan permanen.
**Kesalahan umum:** izin kamera belum diberikan, event AfterPicture salah nama/komponen, path foto tidak dipakai pada Image.Picture, atau ListView tidak diperbarui.

### Misi Bonus
Tambahkan tombol “Foto Berikutnya” yang memilih item berikut dalam daftar. Jika daftar kosong atau sudah di akhir, tampilkan pesan yang sesuai. Jangan meminta izin penyimpanan yang tidak diperlukan.

### Cek Pemahaman (A/B)
Event apa yang menerima hasil setelah Camera selesai mengambil foto?
- A. Camera.Initialize.
- B. Camera.AfterPicture. **(Benar)**

**Umpan balik:** AfterPicture berjalan setelah foto diambil dan memberikan nilai lokasi gambar yang dapat ditampilkan.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Method Camera untuk memulai pengambilan gambar adalah…  
   A. Play.  
   B. Clear.  
   C. TakePicture. **(Benar)**  
   D. GetValue.  
   **Pembahasan:** TakePicture meminta komponen Camera mengambil gambar menggunakan kamera perangkat.

2. Event yang menerima hasil foto adalah…  
   A. AfterPicture. **(Benar)**  
   B. Timer.  
   C. Click.  
   D. Dragged.  
   **Pembahasan:** AfterPicture berjalan setelah foto selesai diambil dan memberikan lokasi file gambar.

3. Komponen untuk menampilkan foto adalah…  
   A. Label.  
   B. Button.  
   C. Clock.  
   D. Image. **(Benar)**  
   **Pembahasan:** Image menampilkan gambar dari sumber yang ditentukan pada properti Picture.

4. Mengapa daftar foto pada proyek ini dapat hilang setelah aplikasi ditutup?  
   A. Kamera tidak bisa mengambil foto.  
   B. Daftar hanya disimpan dalam variabel selama sesi aplikasi. **(Benar)**  
   C. Image tidak memiliki warna.  
   D. Tombol tidak bisa diklik.  
   **Pembahasan:** List di memori aplikasi tidak otomatis tersimpan permanen. Penyimpanan lokal dipelajari pada topik TinyDB.

5. Jika kamera tidak terbuka, hal pertama yang perlu diperiksa adalah…  
   A. Warna Label.  
   B. Izin kamera dan dukungan perangkat. **(Benar)**  
   C. Nama variabel skor.  
   D. Urutan Quiz Formal.  
   **Pembahasan:** Kamera memerlukan izin dan perangkat yang mendukung penggunaan kamera.

**Kunci Topik 10:** C, A, D, B, B.

---

## Topik 11 — Catatan Pintarku

**Kompetensi:** Siswa menyimpan dan membaca teks sederhana menggunakan TinyDB agar catatan tetap tersedia setelah aplikasi dibuka kembali.

### Project Brief
- **title:** Aplikasi Catatan
- **description:** Aplikasi catatan sederhana yang menyimpan satu catatan pada penyimpanan lokal perangkat.
- **instructions:** Buat kolom untuk menulis catatan, tombol Simpan, tombol Buka Catatan, dan area hasil. Simpan teks menggunakan TinyDB dengan tag yang konsisten. Tutup dan buka kembali aplikasi untuk menguji apakah catatan masih tersedia.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Catatan Pintarku. Kamu dapat menulis satu catatan, menyimpannya, lalu membukanya lagi setelah aplikasi dijalankan ulang.
2. **Kenali Konsep:** Variabel menyimpan nilai selama aplikasi berjalan. TinyDB menyimpan nilai secara lokal sehingga dapat dibaca kembali saat aplikasi dibuka lagi. Setiap data disimpan menggunakan tag sebagai nama penanda.
3. **Kenali Komponen:** Gunakan TextBox_Catatan, Button_Simpan, Button_Buka, Label_Status, dan TinyDB_Penyimpanan. TinyDB adalah komponen non-visible.
4. **Rancang Tampilan:** Buat project `CatatanPintarku`. Tambahkan judul, TextBox_Catatan dengan Hint “Tulis catatanmu”, tombol Simpan, tombol Buka Catatan, dan Label_Status.
5. **Lihat Contoh Blocks:** Button_Simpan.Click memanggil TinyDB_Penyimpanan.StoreValue dengan tag “catatanUtama” dan value TextBox_Catatan.Text. Button_Buka.Click mengambil value dengan GetValue dan menampilkan hasilnya.
6. **Praktik 1 — Tambahkan TinyDB:** Tambahkan komponen TinyDB_Penyimpanan. Tentukan satu tag tetap: “catatanUtama”. Jangan memakai tag berbeda saat menyimpan dan membaca.
7. **Praktik 2 — Simpan Catatan:** Buat event Button_Simpan.Click. Jika TextBox_Catatan.Text tidak kosong, panggil StoreValue dengan tag “catatanUtama” dan value dari TextBox. Tampilkan status “Catatan tersimpan”.
8. **Praktik 3 — Baca Catatan:** Buat event Button_Buka.Click. Panggil GetValue dengan tag “catatanUtama” dan valueIfTagNotThere berupa teks “Belum ada catatan”. Tampilkan hasil pada Label_Status atau isi kembali TextBox_Catatan.
9. **Rangkai Blocks Lengkap:** Simpan.Click → validasi input → StoreValue(tag “catatanUtama”, value TextBox_Catatan.Text) → status tersimpan. Buka.Click → GetValue(tag “catatanUtama”, valueIfTagNotThere “Belum ada catatan”) → tampilkan nilai yang dikembalikan. Tag saat StoreValue dan GetValue harus sama.
10. **Uji di Android:** Ketik catatan, tekan Simpan, tutup aplikasi, lalu buka kembali dan tekan Buka Catatan. Catatan yang disimpan harus muncul. Uji juga saat belum pernah menyimpan; pesan default harus tampil.
11. **Cari dan Perbaiki:** Jika catatan tidak ditemukan, periksa ejaan tag. Jika hasil kosong, pastikan StoreValue dipanggil setelah input terisi. Jika data lama muncul, pastikan tag yang dipakai sama dan uji dengan catatan baru. Saat memakai AI2 Companion, data TinyDB dapat dipakai bersama oleh beberapa project yang sedang diuji; gunakan tag yang jelas atau bersihkan data Companion sebelum menguji project lain.
12. **Rangkuman dan Siap Kirim:** Kamu belajar penyimpanan lokal dengan TinyDB, StoreValue, dan GetValue. Kirim screenshot catatan sebelum disimpan, status tersimpan, dan catatan setelah aplikasi dibuka kembali.

### Susunan Blocks acuan
- when Button_Simpan.Click do → if TextBox_Catatan.Text = “” then set Label_Status.Text to “Tulis catatan dulu” else call TinyDB_Penyimpanan.StoreValue(tag=”catatanUtama”, value=TextBox_Catatan.Text); set Label_Status.Text to “Catatan tersimpan”
- when Button_Buka.Click do → set Label_Status.Text to TinyDB_Penyimpanan.GetValue(tag=”catatanUtama”, valueIfTagNotThere=”Belum ada catatan”)

### Produk, Uji, dan Diagnosis
**Produk:** Aplikasi Catatan.
- Uji 1: simpan “Belajar membuat aplikasi”.
- Uji 2: tutup dan buka ulang aplikasi; tekan Buka Catatan.
- Uji 3: catatan yang sama muncul kembali.
- Uji 4: instal/jalankan pertama kali tanpa data; pesan “Belum ada catatan” tampil.
- Uji 5: simpan catatan baru; hasil baca menampilkan catatan terbaru.
**Kesalahan umum:** tag simpan dan baca berbeda, value tidak mengambil TextBox.Text, atau GetValue tidak menyediakan nilai default. TinyDB bersifat lokal pada perangkat/aplikasi, bukan sinkronisasi online.

### Misi Bonus
Tambahkan tag kedua “pengingat” untuk menyimpan satu pengingat singkat. Buat tombol terpisah untuk menyimpan dan membaca pengingat tersebut.

### Cek Pemahaman (A/B)
Apa fungsi TinyDB?
- A. Mengambil foto.
- B. Menyimpan dan membaca data secara lokal. **(Benar)**

**Umpan balik:** TinyDB menyimpan nilai pada perangkat sehingga aplikasi dapat membacanya lagi pada penggunaan berikutnya.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. TinyDB digunakan untuk…  
   A. Memainkan suara.  
   B. Menggambar garis.  
   C. Menyimpan dan membaca data lokal. **(Benar)**  
   D. Menggerakkan sprite.  
   **Pembahasan:** TinyDB menyimpan nilai pada perangkat untuk digunakan lagi oleh aplikasi.

2. Tag pada TinyDB berfungsi sebagai…  
   A. Nama penanda untuk menemukan data. **(Benar)**  
   B. Warna tombol.  
   C. Jenis kamera.  
   D. Ukuran layar.  
   **Pembahasan:** Tag menjadi kunci/nama yang dipakai untuk menyimpan dan mengambil nilai.

3. Method untuk menyimpan data adalah…  
   A. GetValue.  
   B. Clear.  
   C. TakePicture.  
   D. StoreValue. **(Benar)**  
   **Pembahasan:** StoreValue menyimpan nilai dengan tag yang dipilih.

4. Method untuk membaca data adalah…  
   A. Play.  
   B. GetValue. **(Benar)**  
   C. DrawLine.  
   D. Stop.  
   **Pembahasan:** GetValue mengambil nilai yang sebelumnya disimpan dengan tag yang sama.

5. Mengapa tag saat menyimpan dan membaca harus sama?  
   A. Agar kamera aktif.  
   B. Agar tombol berubah warna.  
   C. Agar data yang dicari cocok dengan data yang disimpan. **(Benar)**  
   D. Agar layar menjadi lebih besar.  
   **Pembahasan:** Tag yang berbeda menunjuk ke lokasi data yang berbeda, sehingga nilai yang disimpan tidak ditemukan.

**Kunci Topik 11:** C, A, D, B, C.

---

## Topik 12 — Game Tangkap Bintang

**Kompetensi:** Siswa membuat game sederhana menggunakan Canvas, ImageSprite, Clock, sentuhan, tabrakan, dan skor.

### Project Brief
- **title:** Game Tangkap Bintang
- **description:** Game menangkap bintang yang muncul dan bergerak di area permainan.
- **instructions:** Buat pemain yang dapat digeser ke kiri dan kanan pada Canvas. Bintang bergerak turun secara berkala. Jika bintang menyentuh pemain, skor bertambah dan bintang berpindah ke posisi acak di atas. Jika bintang melewati bagian bawah, bintang kembali ke atas tanpa menambah skor.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Game Tangkap Bintang. Pemain menggeser karakter untuk menangkap bintang yang jatuh. Setiap tangkapan menambah skor.
2. **Kenali Konsep:** ImageSprite adalah gambar yang dapat bergerak pada Canvas. Clock.Timer menjalankan aksi berulang sesuai interval. Event CollidedWith mendeteksi saat dua sprite bersentuhan.
3. **Kenali Komponen:** Gunakan Canvas_Arena, ImageSprite_Pemain, ImageSprite_Bintang, Clock_Game, dan Label_Skor. Buat variabel global skor. Siapkan gambar pemain dan bintang pada Media.
4. **Rancang Tampilan:** Buat project `TangkapBintang`. Letakkan Canvas_Arena di layar. Tambahkan ImageSprite_Pemain di bagian bawah dan ImageSprite_Bintang di atas. Atur OriginX dan OriginY kedua sprite menjadi 0 agar koordinat X/Y menunjuk sudut kiri atas sprite. Tambahkan Label_Skor di luar area arena atau pada posisi yang tidak menghalangi permainan.
5. **Lihat Contoh Blocks:** Clock_Game.Timer menambah Y bintang. Jika bintang melewati Canvas_Arena.Height, atur kembali Y ke posisi atas dan pilih X acak yang masih berada di area. Saat bintang bertabrakan dengan pemain, skor bertambah dan bintang kembali ke atas.
6. **Praktik 1 — Siapkan Arena dan Sprite:** Tambahkan Canvas, pemain, dan bintang. Atur posisi awal pemain di bawah dan bintang di atas. Buat skor awal 0 saat Screen1.Initialize.
7. **Praktik 2 — Gerakkan Pemain dan Bintang:** Gunakan Canvas_Arena.Dragged untuk mengatur posisi X pemain mengikuti sentuhan. Kurangi setengah lebar pemain agar jari berada di tengah sprite, lalu batasi X antara 0 dan Canvas_Arena.Width − ImageSprite_Pemain.Width. Atur Clock_Game.TimerInterval menjadi 100 ms dan aktifkan Timer. Pada Timer, tambahkan 5 piksel pada Y bintang.
8. **Praktik 3 — Tangkap dan Hitung Skor:** Pada ImageSprite_Bintang.CollidedWith(other), periksa bahwa other adalah ImageSprite_Pemain. Tambahkan skor satu, perbarui Label_Skor, dan pindahkan bintang ke Y=0 dengan X acak dari 0 sampai Canvas_Arena.Width − ImageSprite_Bintang.Width. Jika bintang mencapai bawah tanpa tertangkap, pindahkan kembali ke atas tanpa menambah skor.
9. **Rangkai Blocks Lengkap:** Initialize → skor=0; atur OriginX/OriginY kedua sprite ke 0; letakkan pemain di bawah dan bintang di atas; set Clock_Game.TimerInterval=100 dan TimerEnabled=true. Canvas.Dragged → set X pemain ke currentX − ImageSprite_Pemain.Width/2, lalu batasi antara 0 dan Canvas_Arena.Width − ImageSprite_Pemain.Width. Clock.Timer → tambah Y bintang sebesar 5; jika Y bintang > Canvas_Arena.Height, set Y=0 dan X=random integer 0 sampai Canvas_Arena.Width − ImageSprite_Bintang.Width. Bintang.CollidedWith → jika other adalah pemain, tambah skor, perbarui Label_Skor, set Y=0 dan pilih X acak dengan batas yang sama.
10. **Uji di Android:** Jalankan di HP. Geser pemain ke kiri/kanan, tunggu bintang turun, tangkap beberapa kali, dan biarkan satu bintang lewat. Skor hanya bertambah ketika tabrakan dengan pemain terjadi.
11. **Cari dan Perbaiki:** Jika bintang tidak bergerak, periksa TimerEnabled dan TimerInterval. Jika pemain keluar arena, periksa OriginX/OriginY dan batas X. Jika bintang muncul sebagian di luar sisi arena, periksa rentang X acak. Jika skor bertambah tanpa tabrakan, periksa event CollidedWith dan komponen other. Jika bintang tidak kembali, periksa kondisi Y melewati tinggi Canvas.
12. **Rangkuman dan Siap Kirim:** Kamu menggabungkan Canvas, ImageSprite, Clock, tabrakan, dan variabel skor. Kirim screenshot game dan video singkat yang menunjukkan satu tangkapan serta skor bertambah.

### Susunan Blocks acuan
- when Screen1.Initialize do → set global skor to 0; set Label_Skor.Text to “Skor: 0”; set OriginX/OriginY pemain dan bintang to 0; atur posisi awal; set Clock_Game.TimerInterval to 100; set Clock_Game.TimerEnabled to true.
- when Canvas_Arena.Dragged(startX,startY,prevX,prevY,currentX,currentY,draggedAnySprite) do → set ImageSprite_Pemain.X to currentX − ImageSprite_Pemain.Width/2; jika X < 0 set X=0; jika X > Canvas_Arena.Width − ImageSprite_Pemain.Width set X ke batas maksimum.
- when Clock_Game.Timer do → set ImageSprite_Bintang.Y to ImageSprite_Bintang.Y + 5; if Y bintang > Canvas_Arena.Height then set Y=0 dan X=random integer 0 sampai Canvas_Arena.Width − ImageSprite_Bintang.Width.
- when ImageSprite_Bintang.CollidedWith(other) do → if other = ImageSprite_Pemain then set global skor to skor + 1; update Label_Skor; set bintang.Y=0 dan pilih X acak dalam batas arena.

### Produk, Uji, dan Diagnosis
**Produk:** Game Tangkap Bintang.
- Uji 1: pemain dapat digeser pada arena.
- Uji 2: bintang bergerak turun secara berkala.
- Uji 3: bintang menyentuh pemain; skor bertambah tepat satu.
- Uji 4: bintang melewati batas bawah; bintang kembali ke atas dan skor tidak berubah.
- Uji 5: tangkap tiga bintang; skor akhir menunjukkan 3.
**Kesalahan umum:** Clock tidak aktif, interval terlalu cepat, koordinat pemain tidak dibatasi, event tabrakan tidak memeriksa sprite lawan, atau skor bertambah lebih dari sekali pada satu tabrakan. Setelah tabrakan, pindahkan bintang segera agar satu pertemuan dihitung satu kali.

### Misi Bonus
Tambahkan target skor 5. Ketika skor mencapai 5, hentikan Clock_Game.TimerEnabled dan tampilkan “Kamu Menang!”. Pastikan pesan menang hanya muncul sekali.

### Cek Pemahaman (A/B)
Komponen apa yang menjalankan event berulang berdasarkan interval waktu?
- A. Label.
- B. Clock. **(Benar)**

**Umpan balik:** Clock dapat menjalankan event Timer secara berkala. Timer dipakai untuk menggerakkan bintang sedikit demi sedikit.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. ImageSprite digunakan untuk…  
   A. Menyimpan teks catatan.  
   B. Mengatur izin kamera.  
   C. Memutar file suara.  
   D. Menampilkan objek gambar yang dapat bergerak pada Canvas. **(Benar)**  
   **Pembahasan:** ImageSprite adalah objek gambar pada Canvas yang memiliki posisi dan dapat bergerak.

2. Clock.Timer berguna untuk…  
   A. Menjalankan aksi berulang sesuai interval. **(Benar)**  
   B. Mengambil foto.  
   C. Menyimpan data lokal.  
   D. Mengubah nama aplikasi.  
   **Pembahasan:** Clock menghasilkan event Timer secara berkala ketika TimerEnabled aktif.

3. Event untuk mengetahui dua ImageSprite bersentuhan adalah…  
   A. Click.  
   B. Initialize.  
   C. CollidedWith. **(Benar)**  
   D. AfterPicture.  
   **Pembahasan:** CollidedWith berjalan ketika sprite bertabrakan dengan komponen lain.

4. Kapan skor harus bertambah pada Game Tangkap Bintang?  
   A. Setiap kali Clock berjalan.  
   B. Saat bintang menyentuh pemain. **(Benar)**  
   C. Saat aplikasi dibuka.  
   D. Saat bintang melewati bawah arena.  
   **Pembahasan:** Skor hanya bertambah ketika kondisi tangkapan benar-benar terjadi.

5. Jika bintang melewati bagian bawah arena tanpa tertangkap, tindakan yang tepat adalah…  
   A. Menambah skor.  
   B. Menghapus aplikasi.  
   C. Menghentikan HP.  
   D. Memindahkan bintang kembali ke atas tanpa menambah skor. **(Benar)**  
   **Pembahasan:** Bintang yang terlewat di-reset ke atas, tetapi tidak dihitung sebagai tangkapan.

**Kunci Topik 12:** D, A, C, B, D.

---

## Verifikasi struktur Batch 3
- Topik: 4/4 (Topik 9–12).
- Learning nodes: 48/48.
- Project Brief empat field: 4/4.
- Produk utama: 4/4.
- Misi Bonus: 4/4.
- Cek Pemahaman A/B: 4/4.
- Refleksi: 4/4.
- Quiz Formal: 20/20.
- Distribusi kunci Quiz: A=5, B=5, C=5, D=5.
- Validasi runtime AI2 Companion dan perangkat Android: belum dilakukan.

## Catatan audit teknis
1. Topik 9: uji parameter Canvas.Dragged dan DrawLine di versi App Inventor yang dipakai; pastikan koordinat prev/current dipasangkan dengan benar.
2. Topik 10: Camera.AfterPicture mengembalikan lokasi file; uji Image.Picture dan ListView.Selection di Android sasaran. Daftar foto pada topik ini memang belum persisten.
3. Topik 11: TinyDB menyimpan data lokal. Uji StoreValue/GetValue, tag, nilai default, dan pembukaan ulang aplikasi.
4. Topik 12: verifikasi event ImageSprite.CollidedWith, pembatasan koordinat, Clock.Timer, dan pencegahan satu tabrakan dihitung berulang. Uji pada Companion dan APK.
5. Batch 3 adalah draft editorial, bukan bukti eksekusi proyek atau materi runtime final.
