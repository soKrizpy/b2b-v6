# MIT App Inventor Beginner — Batch 2 (Topik 5–8)

**Status:** Draft editorial pada branch `preview`; belum diimpor ke database dan belum ditampilkan kepada siswa.  
**Cakupan batch:** 4 topik, 48 learning nodes, 4 Project Brief, 4 produk utama, 4 Misi Bonus, 4 Cek Pemahaman, 4 Refleksi, dan 20 soal Quiz Formal.  
**Target:** Kelas 4–6 SD.

## Standar batch
- Tepat 12 learning nodes per topik.
- Satu produk utama yang dapat dijalankan di Android; satu Misi Bonus opsional.
- Empat field Project Brief, Cek A/B, Refleksi tiga prompt setelah Cek, dan lima Quiz Formal empat opsi beserta pembahasan per topik.
- Contoh blocks harus mengikuti nama komponen dan urutan praktik.
- Uji dengan AI2 Companion. Kunci Quiz batch: A/B/C/D = 5/5/5/5.

---

## Topik 5 — Kuis Pintar: Uji Pengetahuanmu!

**Kompetensi:** Siswa menggunakan kondisi if/else untuk memeriksa pilihan jawaban dan menampilkan umpan balik yang sesuai.

### Project Brief
- **title:** Kuis Pilihan Ganda
- **description:** Aplikasi kuis sederhana yang menampilkan pertanyaan dan memeriksa pilihan jawaban.
- **instructions:** Buat kuis tiga pertanyaan bertema pengetahuan umum. Setiap pertanyaan memiliki tiga tombol pilihan. Saat tombol dipilih, aplikasi memberi tahu apakah jawaban benar atau belum tepat, lalu tombol Lanjut menampilkan pertanyaan berikutnya. Buat pesan akhir setelah pertanyaan terakhir.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat kuis tiga pertanyaan. Pemain membaca pertanyaan, memilih jawaban, lalu melihat umpan balik. Setelah tiga pertanyaan, aplikasi menampilkan pesan selesai.
2. **Kenali Konsep:** Kondisi if/else membuat aplikasi memilih satu dari dua tindakan. Jika pilihan sama dengan jawaban benar, tampilkan “Benar!”. Jika tidak, tampilkan “Coba lagi!” atau “Belum tepat”.
3. **Kenali Komponen:** Gunakan Label_Pertanyaan, Button_A, Button_B, Button_C, Label_UmpanBalik, Button_Lanjut, dan Label_Nomor. Buat variabel global nomorSoal dengan nilai awal 1 dan jawabanBenar dengan nilai awal “A”.
4. **Rancang Tampilan:** Buat project `KuisPintarMini`. Susun pertanyaan, tiga tombol pilihan, area umpan balik, dan tombol Lanjut. Pastikan teks tombol cukup pendek agar muat di HP.
5. **Lihat Contoh Blocks:** Buat prosedur TampilkanSoal yang mengatur teks pertanyaan, tiga pilihan, nomor soal, dan variabel jawabanBenar sesuai nomorSoal. Event Button_A.Click membandingkan jawabanBenar dengan “A”; jika sama tampilkan “Benar!”, jika tidak tampilkan “Belum tepat.” Tombol B dan C memakai pola yang sama.
6. **Praktik 1 — Buat Pertanyaan Pertama:** Buat tiga soal contoh: (1) “Planet yang paling dekat dengan Matahari?” A Merkurius, B Venus, C Bumi; kunci A. (2) “Hasil 5 × 3 adalah?” A 10, B 15, C 20; kunci B. (3) “Komponen untuk menampilkan tulisan?” A Button, B Label, C Clock; kunci B. Siapkan nomorSoal=1 dan jawabanBenar sesuai soal yang sedang tampil.
7. **Praktik 2 — Periksa Pilihan:** Buat event Button_A/B/C.Click. Masing-masing membandingkan huruf tombol dengan variabel jawabanBenar. Jika sama, tampilkan “Benar!”; jika berbeda, tampilkan “Belum tepat.”
8. **Praktik 3 — Lanjut ke Pertanyaan Berikutnya:** Buat Button_Lanjut untuk menambah nomorSoal satu per satu dan memanggil prosedur TampilkanSoal. Setelah soal ketiga, tampilkan pesan “Kuis selesai!” dan nonaktifkan tombol pilihan serta Lanjut.
9. **Rangkai Blocks Lengkap:** Screen1.Initialize → set nomorSoal=1; call TampilkanSoal. Prosedur TampilkanSoal → jika nomorSoal=1, tampilkan soal 1 dan set jawabanBenar=“A”; jika 2, tampilkan soal 2 dan set jawabanBenar=“B”; jika 3, tampilkan soal 3 dan set jawabanBenar=“B”; perbarui Label_Nomor. Button_A/B/C.Click → bandingkan huruf tombol dengan jawabanBenar dan tampilkan feedback. Button_Lanjut.Click → jika nomorSoal < 3, tambah nomorSoal dan panggil TampilkanSoal; jika nomorSoal=3, tampilkan “Kuis selesai!” serta nonaktifkan tombol.
10. **Uji di Android:** Uji jawaban benar dan salah pada setiap pertanyaan. Pastikan umpan balik sesuai, tombol Lanjut mengubah pertanyaan sesuai urutan, dan soal terakhir menampilkan pesan selesai.
11. **Cari dan Perbaiki:** Jika jawaban benar dinilai salah, periksa teks yang dibandingkan dan spasi. Jika soal melompat, periksa urutan perubahan Label pada Button_Lanjut. Jika semua pilihan menampilkan umpan balik sama, periksa cabang if/else masing-masing tombol.
12. **Rangkuman dan Siap Kirim:** Kamu belajar kondisi if/else untuk membuat keputusan. Kirim screenshot satu pertanyaan, bukti jawaban benar dan salah, serta layar selesai.

### Susunan Blocks acuan
- Screen1.Initialize → set global nomorSoal to 1; call TampilkanSoal.
- procedure TampilkanSoal → if nomorSoal=1: set Label_Pertanyaan to “Planet yang paling dekat dengan Matahari?”, Button_A.Text=“Merkurius”, Button_B.Text=“Venus”, Button_C.Text=“Bumi”, jawabanBenar=“A”; else if nomorSoal=2: set pertanyaan “Hasil 5 × 3 adalah?”, pilihan “10”, “15”, “20”, jawabanBenar=“B”; else: set pertanyaan “Komponen untuk menampilkan tulisan?”, pilihan “Button”, “Label”, “Clock”, jawabanBenar=“B”. Set Label_Nomor ke nomor soal aktif.
- when Button_A.Click do → if global jawabanBenar=“A” then set Label_UmpanBalik.Text to “Benar!” else set menjadi “Belum tepat.”
- when Button_B.Click do → gunakan pemeriksaan yang sama dengan “B”.
- when Button_C.Click do → gunakan pemeriksaan yang sama dengan “C”.
- when Button_Lanjut.Click do → if nomorSoal < 3 then set nomorSoal to nomorSoal+1; call TampilkanSoal; else tampilkan “Kuis selesai!” dan set Enabled=false untuk tiga tombol pilihan serta Button_Lanjut.

### Produk, Uji, dan Diagnosis
**Produk:** Kuis Pilihan Ganda tiga pertanyaan.
- Uji 1: pilih jawaban benar; tampil “Benar!”.
- Uji 2: pilih jawaban salah; tampil “Belum tepat.”
- Uji 3: lanjutkan dari soal 1 ke 2 lalu 3.
- Uji 4: tekan Lanjut pada soal 3; pesan selesai tampil.
**Kesalahan umum:** kondisi membandingkan teks yang salah, jawaban benar tidak cocok dengan tombol, atau tombol Lanjut tidak memeriksa soal aktif.

### Misi Bonus
Tambahkan satu pertanyaan keempat dan pastikan urutan tombol Lanjut diperbarui. Bonus tidak boleh merusak tiga pertanyaan utama.

### Cek Pemahaman (A/B)
Apa fungsi if/else pada kuis?
- A. Memilih tindakan berdasarkan kondisi. **(Benar)**
- B. Mengganti nama project.

**Umpan balik:** If/else memeriksa kondisi. Aplikasi menjalankan cabang yang sesuai dengan hasil pemeriksaan.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Jika jawaban pengguna sama dengan kunci, cabang yang dijalankan adalah…  
   A. else.  
   B. then. **(Benar)**  
   C. Properties.  
   D. Designer.  
   **Pembahasan:** Kondisi benar menjalankan bagian then.

2. Fungsi else adalah…  
   A. Menyimpan gambar.  
   B. Menghapus tombol.  
   C. Menjalankan tindakan saat kondisi tidak terpenuhi. **(Benar)**  
   D. Mengganti nama aplikasi.  
   **Pembahasan:** Else menjadi pilihan tindakan ketika kondisi if bernilai salah.

3. Komponen yang cocok menampilkan pertanyaan adalah…  
   A. Label. **(Benar)**  
   B. Camera.  
   C. Clock.  
   D. Sound.  
   **Pembahasan:** Label menampilkan teks pertanyaan pada layar.

4. Mengapa jawaban perlu diuji dengan pilihan benar dan salah?  
   A. Agar aplikasi punya banyak warna.  
   B. Agar tombol lebih besar.  
   C. Agar nama project berubah.  
   D. Untuk memastikan kedua cabang if/else bekerja. **(Benar)**  
   **Pembahasan:** Menguji dua kemungkinan membuktikan bahwa cabang benar dan salah sama-sama berfungsi.

5. Tombol Lanjut sebaiknya bertugas untuk…  
   A. Memeriksa semua jawaban sekaligus.  
   B. Menampilkan pertanyaan berikutnya atau pesan selesai. **(Benar)**  
   C. Mengubah izin kamera.  
   D. Menutup Companion.  
   **Pembahasan:** Tugas tombol Lanjut adalah menggerakkan alur kuis ke tahap berikutnya.

**Kunci Topik 5:** B, C, A, D, B.

---

## Topik 6 — Tebak Angka Rahasia

**Kompetensi:** Siswa memakai variabel untuk menyimpan angka rahasia dan angka tebakan, serta angka acak dan kondisi perbandingan.

### Project Brief
- **title:** Game Tebak Angka
- **description:** Game sederhana yang memilih angka rahasia dan memberi petunjuk apakah tebakan terlalu kecil, terlalu besar, atau tepat.
- **instructions:** Buat aplikasi dengan satu kolom tebakan, tombol Periksa, dan Label petunjuk. Saat game dimulai, aplikasi memilih angka acak dari 1 sampai 10. Pemain memasukkan tebakan. Aplikasi memberi petunjuk “Terlalu kecil”, “Terlalu besar”, atau “Tepat!”. Sediakan tombol Main Lagi.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Game Tebak Angka. Aplikasi menyimpan angka rahasia yang tidak ditampilkan. Pemain menebak dan menerima petunjuk.
2. **Kenali Konsep:** Variabel adalah tempat menyimpan nilai. Angka rahasia disimpan dalam variabel; angka yang diketik pemain menjadi tebakan. Angka acak membuat nilai rahasia dapat berbeda setiap ronde.
3. **Kenali Komponen:** Gunakan TextBox_Tebakan, Button_Periksa, Button_MainLagi, dan Label_Petunjuk. Atur NumbersOnly menjadi true. Siapkan variabel global `angkaRahasia` dan `tebakan`.
4. **Rancang Tampilan:** Buat project `TebakAngka`. Atur Hint TextBox_Tebakan menjadi “Masukkan angka 1–10” dan NumbersOnly menjadi true. Properti ini membatasi keyboard, tetapi masih mengizinkan desimal dan tanda minus; Blocks tetap harus memeriksa bahwa tebakan adalah bilangan bulat 1–10. Tambahkan petunjuk aturan permainan.
5. **Lihat Contoh Blocks:** Saat Screen1.Initialize dan Button_MainLagi.Click, pilih angkaRahasia dengan blok random integer dari 1 sampai 10. Saat Button_Periksa.Click, periksa input kosong; jika terisi, ubah teks angka menjadi nilai numerik dengan blok 0 + TextBox_Tebakan.Text, pastikan bilangan bulat 1–10, lalu bandingkan dengan angkaRahasia.
6. **Praktik 1 — Buat Variabel:** Buat variabel global angkaRahasia dengan nilai awal 1. Buat variabel tebakan dengan nilai awal 0. Variabel akan diisi ulang saat ronde dimulai.
7. **Praktik 2 — Pilih Angka Acak:** Pada Screen1.Initialize, set angkaRahasia ke random integer from 1 to 10. Kosongkan TextBox dan tampilkan “Ayo tebak angka 1 sampai 10!”.
8. **Praktik 3 — Bandingkan Tebakan:** Pada Button_Periksa.Click, jika input kosong tampilkan “Masukkan angka 1–10”. Jika tidak kosong, set tebakan to (0 + TextBox_Tebakan.Text). Jika tebakan < 1 atau tebakan > 10 atau tebakan ≠ round(tebakan), tampilkan “Masukkan bilangan bulat 1–10”. Jika valid, bandingkan dengan angkaRahasia: lebih kecil → “Terlalu kecil”; lebih besar → “Terlalu besar”; sama → “Tepat! Kamu berhasil!”.
9. **Rangkai Blocks Lengkap:** Initialize → pilih angka acak 1–10 dan set petunjuk awal. Periksa.Click → jika input kosong, tampilkan pesan; jika terisi, set tebakan=(0 + TextBox_Tebakan.Text); tolak nilai di luar 1–10 atau bukan bilangan bulat (tebakan ≠ round(tebakan)); jika valid, bandingkan dengan angkaRahasia dan tampilkan petunjuk. MainLagi.Click → pilih angka acak baru, set tebakan=0, kosongkan input, dan kembalikan petunjuk awal. Pastikan angka rahasia tidak ditampilkan sebelum pemain berhasil.
10. **Uji di Android:** Mainkan beberapa ronde. Untuk menguji semua cabang, sementara gunakan angkaRahasia tetap (misalnya 6), lalu masukkan 3, 9, dan 6. Setelah semua cabang terbukti, kembalikan pemilihan angka acak.
11. **Cari dan Perbaiki:** Jika petunjuk selalu sama, periksa operator perbandingan. Jika angka rahasia tidak berubah saat Main Lagi, pastikan blok random berada pada event MainLagi.Click. Jika muncul error bad arguments, periksa input kosong dan konversi 0 + TextBox.Text. Jika tebakan di luar aturan, pastikan validasi rentang dan bilangan bulat dilakukan sebelum perbandingan.
12. **Rangkuman dan Siap Kirim:** Kamu belajar variabel, angka acak, dan perbandingan. Kirim screenshot aplikasi dan bukti tiga hasil petunjuk yang berbeda.

### Susunan Blocks acuan
- when Screen1.Initialize do → set global angkaRahasia to random integer 1 to 10; set Label_Petunjuk.Text to “Ayo tebak angka 1 sampai 10!”
- when Button_Periksa.Click do → if TextBox_Tebakan.Text = "" then tampilkan “Masukkan angka 1–10”; else set global tebakan to (0 + TextBox_Tebakan.Text); if tebakan < 1 or tebakan > 10 or tebakan ≠ round(tebakan) then tampilkan “Masukkan bilangan bulat 1–10”; else if tebakan < angkaRahasia then “Terlalu kecil” else if tebakan > angkaRahasia then “Terlalu besar” else “Tepat!”
- when Button_MainLagi.Click do → pilih angkaRahasia acak baru; kosongkan TextBox_Tebakan; set Label_Petunjuk.Text ke pesan awal.

### Produk, Uji, dan Diagnosis
**Produk:** Game Tebak Angka.
- Uji 1: angka rahasia 6, tebakan 3 → terlalu kecil.
- Uji 2: angka rahasia 6, tebakan 9 → terlalu besar.
- Uji 3: angka rahasia 6, tebakan 6 → tepat.
- Uji 4: Main Lagi memilih angka baru dan mengosongkan kolom.
- Uji 5: input kosong meminta pemain memasukkan angka.
- Uji 6: angka 0, 11, bilangan negatif, atau angka desimal ditolak dengan pesan rentang/format.
**Kesalahan umum:** variabel tidak diinisialisasi, operator tertukar, random hanya dibuat sekali dan tidak diulang saat Main Lagi, atau input kosong ikut dibandingkan.

### Misi Bonus
Tambahkan penghitung jumlah tebakan menggunakan variabel `jumlahTebakan`. Reset penghitung saat Main Lagi dan tampilkan jumlah tebakan saat pemain berhasil.

### Cek Pemahaman (A/B)
Apa kegunaan variabel angkaRahasia?
- A. Mengubah warna tombol.
- B. Menyimpan angka yang harus ditebak. **(Benar)**

**Umpan balik:** Variabel menyimpan nilai yang dapat dibaca dan diubah oleh blocks selama aplikasi berjalan.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Variabel digunakan untuk…  
   A. Menyimpan nilai. **(Benar)**  
   B. Mengganti baterai HP.  
   C. Menghapus layar.  
   D. Memasang aplikasi.  
   **Pembahasan:** Variabel menyimpan data seperti angka rahasia dan tebakan.

2. Blok angka acak 1 sampai 10 dapat menghasilkan…  
   A. Hanya angka 1.  
   B. Angka 0 sampai 100 saja.  
   C. Salah satu bilangan bulat dari 1 sampai 10. **(Benar)**  
   D. Selalu angka 10.  
   **Pembahasan:** Batas bawah dan atas menentukan rentang nilai acak.

3. Jika tebakan lebih kecil daripada angka rahasia, petunjuk yang tepat adalah…  
   A. Tepat.  
   B. Terlalu kecil. **(Benar)**  
   C. Terlalu besar.  
   D. Game selesai.  
   **Pembahasan:** Perbandingan lebih kecil menghasilkan petunjuk “Terlalu kecil”.

4. Kapan angka rahasia baru sebaiknya dipilih?  
   A. Setiap kali Label disentuh.  
   B. Saat tombol kamera ditekan.  
   C. Ketika aplikasi ditutup saja.  
   D. Saat ronde baru dimulai. **(Benar)**  
   **Pembahasan:** Ronde baru membutuhkan angka rahasia baru agar permainan dapat diulang.

5. Mengapa input kosong perlu diperiksa?  
   A. Agar layar berubah menjadi gelap.  
   B. Agar aplikasi menghapus variabel.  
   C. Supaya pemain tidak membandingkan tebakan yang belum diisi. **(Benar)**  
   D. Agar suara otomatis diputar.  
   **Pembahasan:** Pemeriksaan input membuat aplikasi memberi arahan yang jelas sebelum melakukan perbandingan.

**Kunci Topik 6:** A, C, B, D, C.

---

## Topik 7 — Daftar Kegiatan Harianku

**Kompetensi:** Siswa menggunakan List untuk menambahkan beberapa teks dan menampilkannya sebagai daftar sederhana.

### Project Brief
- **title:** Daftar Kegiatan
- **description:** Aplikasi daftar kegiatan harian yang menerima kegiatan baru dan menampilkannya kepada pengguna.
- **instructions:** Buat kolom untuk mengetik kegiatan, tombol Tambah, area daftar, dan tombol Hapus Semua. Setiap kali Tambah ditekan, kegiatan masuk ke List dan tampil pada daftar. Jika kolom kosong, aplikasi meminta pengguna mengetik kegiatan terlebih dahulu.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Daftar Kegiatan Harianku. Pengguna dapat menambahkan beberapa kegiatan dan melihat semuanya dalam satu daftar.
2. **Kenali Konsep:** List adalah kumpulan beberapa nilai dalam satu tempat. Setiap item memiliki posisi. Kita dapat menambah item ke List dan menampilkan daftar tersebut. Pada proyek ini daftar disimpan selama aplikasi berjalan; belum disimpan permanen setelah aplikasi ditutup.
3. **Kenali Komponen:** Gunakan TextBox_Kegiatan, Button_Tambah, Button_HapusSemua, ListView_Kegiatan, dan Label_Status. Buat variabel global `daftarKegiatan` sebagai list kosong.
4. **Rancang Tampilan:** Buat project `DaftarKegiatan`. Letakkan kolom input, tombol Tambah, ListView, tombol Hapus Semua, dan Label_Status. Gunakan Hint “Contoh: membaca buku”.
5. **Lihat Contoh Blocks:** Saat Button_Tambah.Click ditekan, jika TextBox_Kegiatan.Text tidak kosong, tambahkan teks tersebut ke global daftarKegiatan lalu set ListView_Kegiatan.Elements ke daftarKegiatan.
6. **Praktik 1 — Siapkan List:** Buat variabel global daftarKegiatan sebagai create empty list. Saat Screen1.Initialize, atur ListView_Kegiatan.Elements ke daftar kosong dan tampilkan status “Belum ada kegiatan”.
7. **Praktik 2 — Tambahkan Item:** Buat event Button_Tambah.Click. Periksa input tidak kosong. Tambahkan TextBox_Kegiatan.Text ke akhir List. Perbarui Elements ListView dan kosongkan TextBox.
8. **Praktik 3 — Hapus Semua:** Buat Button_HapusSemua.Click. Set daftarKegiatan menjadi list kosong, perbarui ListView_Kegiatan.Elements, dan tampilkan status bahwa daftar sudah dibersihkan.
9. **Rangkai Blocks Lengkap:** Initialize → list kosong dan ListView kosong. Tambah.Click → jika input kosong tampilkan arahan; jika tidak, add item to list, update ListView.Elements, kosongkan input. HapusSemua.Click → set list kosong, update ListView, dan ubah status. Gunakan nama variabel yang sama pada semua event.
10. **Uji di Android:** Tambahkan “Membaca”, “Belajar”, dan “Bermain”. Pastikan ketiganya tampil sebagai item berbeda. Hapus semua dan pastikan ListView kosong. Tambahkan kegiatan lagi setelah daftar dibersihkan.
11. **Cari dan Perbaiki:** Jika item baru menggantikan item lama, periksa apakah memakai add item to list, bukan membuat list baru. Jika ListView tidak berubah, set Elements setelah List diperbarui. Jika item kosong masuk, periksa kondisi input.
12. **Rangkuman dan Siap Kirim:** Kamu belajar membuat List, menambah item, dan menampilkan Elements. Kirim screenshot daftar dengan minimal tiga kegiatan dan kondisi daftar kosong setelah dihapus.

### Susunan Blocks acuan
- when Screen1.Initialize do → set global daftarKegiatan to create empty list; set ListView_Kegiatan.Elements to global daftarKegiatan.
- when Button_Tambah.Click do → if TextBox_Kegiatan.Text = “” then tampilkan “Ketik kegiatan dulu” else add items to list global daftarKegiatan (TextBox_Kegiatan.Text); set ListView_Kegiatan.Elements to global daftarKegiatan; set TextBox_Kegiatan.Text to “” .
- when Button_HapusSemua.Click do → set global daftarKegiatan to create empty list; set ListView_Kegiatan.Elements to global daftarKegiatan.

### Produk, Uji, dan Diagnosis
**Produk:** Daftar Kegiatan.
- Uji 1: tambahkan tiga kegiatan; semua muncul.
- Uji 2: tambahkan kegiatan keempat; tiga item lama tetap ada.
- Uji 3: tekan Tambah dengan kolom kosong; item kosong tidak ditambahkan.
- Uji 4: Hapus Semua mengosongkan daftar.
- Uji 5: setelah dihapus, kegiatan baru bisa ditambahkan.
**Kesalahan umum:** list dibuat ulang setiap kali menambah, Elements tidak diperbarui, atau input kosong lolos. Periksa urutan: validasi → tambah → perbarui tampilan → kosongkan input.

### Misi Bonus
Tambahkan Label_Jumlah yang menampilkan jumlah kegiatan. Perbarui nilainya setelah menambah atau menghapus item.

### Cek Pemahaman (A/B)
Apa fungsi List pada aplikasi?
- A. Memutar musik.
- B. Menyimpan kumpulan beberapa item. **(Benar)**

**Umpan balik:** List menyimpan banyak nilai dalam satu kumpulan sehingga aplikasi dapat menambah dan menampilkan daftar.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. List adalah…  
   A. Satu tombol saja.  
   B. Satu gambar latar.  
   C. Kumpulan beberapa nilai/item. **(Benar)**  
   D. Nama koneksi internet.  
   **Pembahasan:** List mengelompokkan beberapa item agar dapat dikelola sebagai satu kumpulan.

2. Blok untuk menambahkan item ke List adalah…  
   A. add items to list. **(Benar)**  
   B. play sound.  
   C. set Screen.Title.  
   D. open camera.  
   **Pembahasan:** Add items to list menambahkan nilai ke kumpulan yang dipilih.

3. Setelah List berubah, agar daftar pada layar ikut berubah kita perlu…  
   A. Menutup aplikasi.  
   B. Mengganti nama project.  
   C. Menghapus ListView.  
   D. Memperbarui ListView.Elements. **(Benar)**  
   **Pembahasan:** ListView menampilkan nilai dari properti Elements.

4. Mengapa input kosong perlu dicegah?  
   A. Agar tombol tidak terlihat.  
   B. Agar item kosong tidak masuk ke daftar. **(Benar)**  
   C. Agar List menjadi angka.  
   D. Agar HP restart.  
   **Pembahasan:** Validasi sederhana menjaga isi daftar tetap berguna dan mudah dibaca.

5. Apa yang dilakukan Hapus Semua?  
   A. Mengganti warna HP.  
   B. Menambah item baru.  
   C. Menutup Designer.  
   D. Mengosongkan List dan memperbarui tampilan. **(Benar)**  
   **Pembahasan:** List harus dikosongkan dan ListView diperbarui agar hasilnya terlihat di layar.

**Kunci Topik 7:** C, A, D, B, D.

---

## Topik 8 — Studio Suara Mini

**Kompetensi:** Siswa menggunakan komponen Sound/Player dan event tombol untuk memainkan efek suara.

### Project Brief
- **title:** Papan Tombol Suara
- **description:** Aplikasi sederhana dengan beberapa tombol yang memainkan efek suara berbeda.
- **instructions:** Buat tiga tombol suara, misalnya tepuk tangan, bel, dan bunyi lucu. Tambahkan file audio pendek yang sesuai. Ketika tombol ditekan, aplikasi memainkan suara yang dipasangkan. Uji setiap tombol dan pastikan file audio tersedia di project.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Studio Suara Mini. Setiap tombol memainkan satu efek suara. Pengguna dapat mencoba semua suara dari satu layar.
2. **Kenali Konsep:** Komponen Sound cocok untuk efek suara pendek. Komponen Player dapat digunakan untuk audio yang lebih panjang. Untuk proyek ini pilih Sound dan file pendek agar perilaku mudah diuji.
3. **Kenali Komponen:** Gunakan Button_Tepuk, Button_Bel, Button_Lucu, dan tiga komponen Sound (Sound_Tepuk, Sound_Bel, Sound_Lucu). Komponen non-visible seperti Sound berada di area non-visible components.
4. **Rancang Tampilan:** Buat project `StudioSuaraMini`. Tambahkan judul dan tiga tombol dengan tulisan jelas. Unggah tiga file audio pendek ke bagian Media, lalu atur Source pada masing-masing komponen Sound sesuai file yang benar.
5. **Lihat Contoh Blocks:** Event Button_Tepuk.Click memanggil Sound_Tepuk.Play. Tombol Bel dan Lucu memanggil komponen Sound masing-masing.
6. **Praktik 1 — Siapkan Media:** Pilih tiga file suara pendek yang aman digunakan untuk pembelajaran. Unggah ke Media. Catat nama file dan pasangkan dengan komponen Sound yang tepat.
7. **Praktik 2 — Pasangkan Tombol:** Tambahkan tiga tombol dan tiga komponen Sound. Atur Source Sound_Tepuk ke file tepuk, Sound_Bel ke file bel, dan Sound_Lucu ke file lucu. Periksa nama file dengan teliti.
8. **Praktik 3 — Buat Event Play:** Pada Blocks, buat event Click untuk setiap tombol dan panggil method Play pada Sound yang cocok. Jangan menukar pasangan tombol dan suara.
9. **Rangkai Blocks Lengkap:** Button_Tepuk.Click → call Sound_Tepuk.Play; Button_Bel.Click → call Sound_Bel.Play; Button_Lucu.Click → call Sound_Lucu.Play. Jika suara terlalu panjang atau terpotong, periksa durasi dan karakteristik file, bukan menambahkan banyak event tanpa tujuan.
10. **Uji di Android:** Jalankan lewat AI2 Companion dan uji ketiga tombol. Pastikan volume HP aktif dan perangkat audio tersedia. Hasil yang diharapkan: setiap tombol memainkan suara yang sesuai.
11. **Cari dan Perbaiki:** Jika tidak ada suara, periksa volume, Source, nama file Media, dan koneksi Companion. Jika suara tertukar, periksa komponen Sound yang dipanggil event. Jika file tidak ditemukan, unggah ulang file dengan nama yang benar.
12. **Rangkuman dan Siap Kirim:** Kamu belajar menghubungkan tombol dengan komponen audio. Kirim screenshot Designer, daftar file Media, Blocks, dan video singkat tiga suara dimainkan.

### Susunan Blocks acuan
- when Button_Tepuk.Click do → call Sound_Tepuk.Play
- when Button_Bel.Click do → call Sound_Bel.Play
- when Button_Lucu.Click do → call Sound_Lucu.Play

### Produk, Uji, dan Diagnosis
**Produk:** Papan Tombol Suara.
- Uji 1: tombol Tepuk memainkan efek tepuk.
- Uji 2: tombol Bel memainkan efek bel.
- Uji 3: tombol Lucu memainkan efek lucu.
- Uji 4: tekan tombol secara bergantian; setiap suara sesuai pasangannya.
**Kesalahan umum:** nama file Source salah, file belum diunggah, event memanggil Sound yang keliru, atau volume perangkat mati.

### Misi Bonus
Tambahkan tombol “Diam” yang memanggil Stop pada komponen audio yang sesuai. Jika menggunakan Sound untuk efek pendek, uji perilaku Stop pada perangkat; jangan menjanjikan penghentian instan bila file/perangkat tidak mendukung perilaku yang sama. Alternatif bonus: tambahkan satu efek suara keempat.

### Cek Pemahaman (A/B)
Method apa yang dipanggil untuk memainkan suara dari komponen Sound?
- A. Clear.
- B. Play. **(Benar)**

**Umpan balik:** Play memulai pemutaran audio pada komponen Sound yang dipilih.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Komponen Sound digunakan untuk…  
   A. Menggambar garis.  
   B. Menyimpan catatan.  
   C. Memainkan efek suara. **(Benar)**  
   D. Mengambil foto.  
   **Pembahasan:** Sound memainkan file audio pendek sebagai respons terhadap event.

2. Method untuk memulai suara adalah…  
   A. Play. **(Benar)**  
   B. Rename.  
   C. Delete.  
   D. Connect.  
   **Pembahasan:** Play memulai pemutaran audio dari komponen Sound.

3. Jika tombol Bel memainkan suara tepuk tangan, hal pertama yang perlu diperiksa adalah…  
   A. Ukuran Screen1.  
   B. Warna Label.  
   C. Nama project.  
   D. Source dan komponen Sound yang dipanggil event. **(Benar)**  
   **Pembahasan:** Pasangan tombol, komponen Sound, dan file Source harus sesuai.

4. Di mana file audio project diunggah?  
   A. Properties of Screen only.  
   B. Media. **(Benar)**  
   C. Components tree.  
   D. Blocks drawer.  
   **Pembahasan:** File aset project seperti audio diunggah pada bagian Media.

5. Jika tidak terdengar suara saat diuji, pemeriksaan awal yang tepat adalah…  
   A. Periksa volume perangkat, Source, dan file audio. **(Benar)**  
   B. Hapus seluruh tombol.  
   C. Ganti nama akun.  
   D. Ubah angka acak.  
   **Pembahasan:** Audio yang tidak terdengar sering berkaitan dengan volume, sumber file, atau pemanggilan komponen yang salah.

**Kunci Topik 8:** C, A, D, B, A.

---

## Verifikasi struktur Batch 2
- Topik: 4/4 (Topik 5–8).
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
1. Kuis memakai tiga soal berurutan yang disusun eksplisit. Pastikan state/urutan pertanyaan tidak melompat dan setiap tombol pilihan mengacu ke kunci soal yang sedang aktif.
2. Pada Tebak Angka, verifikasi konversi TextBox.Text ke angka dan perilaku input kosong sebelum membandingkan.
3. Pada Daftar Kegiatan, pastikan ListView.Elements menerima list yang sesuai dan pembaruan tampilan terjadi setelah List berubah.
4. Uji tiga file audio pada perangkat Android sasaran; jangan mengasumsikan volume atau kebijakan audio semua perangkat sama.
5. Batch 2 adalah draft editorial, bukan bukti eksekusi proyek atau materi runtime final.
