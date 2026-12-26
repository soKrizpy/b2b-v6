# MIT App Inventor Intermediate — Batch 1 (Topik 1–4)

**Status:** Diimpor ke Supabase sebagai draft pada 2026-12-26 (module 37; topic IDs 264–279). Belum dipublikasikan dan belum tersedia untuk siswa. Pengujian editor/Companion/perangkat tetap belum dilakukan.
**Target:** Siswa SMP kelas 7–9, dengan prasyarat Beginner atau kemampuan setara.
**Cakupan:** 4 topik, 48 learning nodes, 4 Project Brief, 4 produk utama, 4 Bonus Mission, 4 Cek Pemahaman, 4 Refleksi, dan 20 Quiz Formal.

## Standar batch
- Tepat 12 learning nodes per topik; setiap proyek menghasilkan aplikasi yang dapat diuji.
- Nama Screen, komponen, variabel, tag TinyDB, dan prosedur harus konsisten di semua langkah.
- Node 9 berisi susunan Blocks lengkap yang cocok dengan node praktik.
- Cek Pemahaman A/B satu soal, satu jawaban benar, feedback benar/salah; Refleksi hanya setelah Cek.
- Quiz Formal lima soal/topik, empat opsi dan satu pembahasan per soal.
- Distribusi kunci batch: A=5, B=5, C=5, D=5.
- Pengujian multi-screen harus mencatat versi AI2 Companion; jika alur lintas-Screen tidak berjalan di Companion, verifikasi dengan APK terpasang. Jangan klaim uji perangkat sebelum benar-benar dilakukan.

---

## Topik 1 — Navigasi Multi-Halaman dan Kirim Data

**Kompetensi:** Membuat dua Screen, membuka Screen tujuan dengan start value, membaca nilai yang diterima, lalu mengembalikan hasil ke Screen pemanggil.

### Project Brief
- **title:** Aplikasi Jelajah Informasi Sekolah Fiktif
- **description:** Aplikasi dua halaman yang menampilkan kategori kegiatan sekolah fiktif. Pengguna memilih kategori di halaman utama, membaca detailnya, lalu mengembalikan pilihan ke halaman utama.
- **instructions:** Buat Screen1 sebagai halaman daftar dengan tiga tombol kategori: Klub Sains, Klub Seni, dan Klub Olahraga. Saat tombol dipilih, buka ScreenDetail dan kirim nama kategori menggunakan `open another screen with start value`. ScreenDetail membaca nilai melalui `get start value`, menampilkan deskripsi yang sesuai, dan menyediakan tombol Kembali. Saat kembali, Screen1 menerima nilai melalui event `OtherScreenClosed` dan menampilkan kategori terakhir yang dibuka. Gunakan data sekolah fiktif.
- **referenceUrl:** https://ai2.appinventor.mit.edu/explore/ai2/colored-dots2

### 12 Learning Nodes
1. **Misi Proyek:** Buat aplikasi dua halaman. Halaman pertama berisi pilihan klub sekolah fiktif. Halaman kedua menampilkan detail klub yang dipilih. Saat kembali, halaman pertama memberi tahu kategori yang terakhir dibuka.
2. **Kenali Konsep:** Setiap Screen memiliki Designer dan Blocks sendiri. Screen1 dapat membuka ScreenDetail. Blok `open another screen with start value` mengirim nilai ketika membuka halaman. Screen tujuan membaca nilai itu dengan `get start value`. Saat ScreenDetail ditutup, Screen1 menerima hasil melalui event `OtherScreenClosed`.
3. **Kenali Komponen:** Screen1: Label_Judul, Button_Sains, Button_Seni, Button_Olahraga, Label_Status. ScreenDetail: Label_NamaKlub, Label_Deskripsi, Button_Kembali. Buat Screen bernama persis `ScreenDetail`.
4. **Rancang Tampilan:** Buat project `JelajahKlub`. Screen1 menampilkan judul dan tiga tombol. ScreenDetail menampilkan nama klub, deskripsi singkat, dan tombol Kembali. Gunakan teks klub dan jadwal fiktif.
5. **Lihat Contoh Blocks:** Button_Sains.Click memanggil `open another screen with start value` dengan screenName ScreenDetail dan startValue “Sains”. ScreenDetail.Initialize membaca `get start value`, lalu menentukan deskripsi. Button_Kembali menutup ScreenDetail dengan mengembalikan kategori.
6. **Praktik 1 — Buat Dua Screen:** Buat Screen1 dan tambahkan ScreenDetail melalui Add Screen. Atur komponen di Designer masing-masing. Pastikan ejaan ScreenDetail tepat.
7. **Praktik 2 — Kirim Kategori:** Buat tiga event tombol pada Screen1. Masing-masing membuka ScreenDetail dengan start value “Sains”, “Seni”, atau “Olahraga”. Jangan menaruh ketiga aksi dalam event yang sama.
8. **Praktik 3 — Baca dan Kembalikan Nilai:** Di ScreenDetail.Initialize, baca `get start value`. Gunakan if/else untuk memilih deskripsi. Button_Kembali memanggil `close screen with value`. Di Screen1, event OtherScreenClosed menampilkan parameter result pada Label_Status.
9. **Rangkai Blocks Lengkap:**
   - Screen1.Button_Sains.Click → open another screen with start value (screenName ScreenDetail; startValue “Sains”).
   - Screen1.Button_Seni.Click → nilai “Seni”; Screen1.Button_Olahraga.Click → nilai “Olahraga”.
   - ScreenDetail.Initialize → set kategoriAktif ke get start value; set Label_NamaKlub.Text ke kategoriAktif; if kategoriAktif = “Sains” tampilkan deskripsi Sains; else if = “Seni” tampilkan deskripsi Seni; else tampilkan deskripsi Olahraga.
   - ScreenDetail.Button_Kembali.Click → close screen with value kategoriAktif.
   - Screen1.OtherScreenClosed(otherScreenName, result) → jika otherScreenName = “ScreenDetail”, set Label_Status.Text ke gabungan “Terakhir dibuka: ” dan result.
   Setiap Screen hanya mengakses komponen miliknya sendiri.
10. **Uji di Android:** Uji ketiga tombol, detail yang tampil, tombol Kembali, dan nilai yang diterima Screen1. Catat versi Companion dan perangkat. Jika Companion tidak mendukung alur lintas-Screen pada konfigurasi yang digunakan, build APK dan uji komunikasi pada aplikasi terpasang.
11. **Cari dan Perbaiki:** Screen tidak terbuka: cocokkan nama Screen. Detail selalu sama: periksa start value dan kondisi. Label_Status tidak berubah: pastikan OtherScreenClosed berada di Screen1 dan membaca result. Tombol Kembali menutup aplikasi: gunakan close screen with value, bukan close application.
12. **Rangkuman dan Siap Kirim:** Kamu telah membuat navigasi dua halaman, mengirim nilai saat membuka Screen, dan mengembalikan hasil. Kirim screenshot kedua Screen, blocks navigasi, dan catatan hasil pengujian.

### Susunan Blocks acuan
- Tiga event tombol di Screen1 memanggil `open another screen with start value` dengan ScreenDetail dan nilai kategori masing-masing.
- ScreenDetail.Initialize membaca `get start value`, menyimpan ke kategoriAktif, lalu mengatur nama dan deskripsi melalui if/else.
- ScreenDetail.Button_Kembali.Click memanggil `close screen with value` dan mengirim kategoriAktif.
- Screen1.OtherScreenClosed menerima result dan menampilkan status.
- Untuk komunikasi antar-Screen App Inventor gunakan `close screen with value`, bukan `close screen with plain text` yang ditujukan untuk komunikasi teks dengan aplikasi luar.

### Produk, Uji, dan Diagnosis
**Produk:** Aplikasi Jelajah Informasi Sekolah Fiktif dengan dua Screen.
- Uji 1: tombol Sains, Seni, dan Olahraga masing-masing membuka detail yang benar.
- Uji 2: Kembali mengembalikan pengguna ke Screen1.
- Uji 3: Label_Status menampilkan kategori terakhir.
- Uji 4: buka kategori berbeda berturut-turut; data tidak tertukar.
**Kesalahan umum:** nama Screen salah, start value tidak dikirim, kondisi membandingkan teks yang keliru, atau menggunakan blok penutup untuk aplikasi luar.

### Misi Bonus
Tambahkan tombol “Lihat Semua Klub” yang mengirim nilai “Semua” dan menampilkan ringkasan tiga klub. Tangani nilai “Semua” sebagai kondisi khusus.

### Cek Pemahaman (A/B)
Blok apa yang digunakan ScreenDetail untuk membaca nilai yang dikirim oleh Screen1?
- A. `get start value`. **(Benar)**
- B. `get plain start text`.
**Umpan balik benar:** Tepat! `get start value` membaca nilai yang dikirim Screen App Inventor lain saat dibuka.
**Umpan balik salah:** `get plain start text` digunakan untuk teks yang dikirim aplikasi lain. Komunikasi antar-Screen App Inventor memakai `get start value`.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Blok untuk membuka Screen lain sekaligus mengirim nilai adalah…
   A. open another screen with start value. **(Benar)** B. close application. C. get plain start text. D. open file.
   **Pembahasan:** Blok ini membuka Screen tujuan dan membawa nilai yang dapat dibaca oleh Screen tersebut.
2. Screen tujuan membaca nilai kiriman dengan…
   A. Screen.Initialize. B. get start value. **(Benar)** C. TinyDB.ClearAll. D. Button.Enabled.
   **Pembahasan:** `get start value` mengambil nilai yang diberikan saat Screen dibuka.
3. Event pada Screen pemanggil setelah Screen tujuan ditutup adalah…
   A. Initialize. B. BackPressed. C. OtherScreenClosed. **(Benar)** D. GotText.
   **Pembahasan:** OtherScreenClosed berjalan ketika Screen yang dibuka telah ditutup.
4. Mengapa setiap Screen memiliki Blocks sendiri?
   A. Semua komponen otomatis bisa dipakai lintas-Screen. B. Aplikasi tidak perlu diuji. C. Nama project berubah otomatis. D. Tiap Screen mengelola komponen dan logikanya sendiri. **(Benar)**
   **Pembahasan:** Komponen pada satu Screen tidak dapat langsung diperlakukan sebagai komponen milik Screen lain.
5. Blok untuk menutup ScreenDetail dan mengirim nilai kembali adalah…
   A. close screen with value. **(Benar)** B. close application. C. close screen with plain text. D. open another screen.
   **Pembahasan:** close screen with value menutup Screen saat ini dan mengirim hasil ke Screen yang membukanya.

**Kunci Topik 1:** A, B, C, D, A.

---

## Topik 2 — Prosedur, Argumen, dan Nilai Balik

**Kompetensi:** Membuat prosedur dengan argumen untuk menghindari blok berulang, serta procedure result untuk menghitung dan mengembalikan nilai.

### Project Brief
- **title:** Kalkulator Biaya Kegiatan
- **description:** Aplikasi simulasi yang menghitung biaya kegiatan berdasarkan biaya per peserta, jumlah peserta, dan biaya tambahan.
- **instructions:** Buat form dengan TextBox_BiayaPeserta, TextBox_JumlahPeserta, TextBox_BiayaTambahan, Button_Hitung, dan Label_Rincian. Buat procedure result `hitungTotal` dengan tiga argumen numerik. Buat procedure `tampilkanRincian` untuk menampilkan hasil. Validasi input kosong dan nilai negatif sebelum memanggil prosedur. Gunakan angka simulasi, bukan transaksi sungguhan.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/blocks/procedures.html

### 12 Learning Nodes
1. **Misi Proyek:** Buat kalkulator biaya kegiatan kelas fiktif. Kamu memasukkan biaya per peserta, jumlah peserta, dan biaya tambahan. Aplikasi menghitung total tanpa menyalin rumus yang sama ke banyak event.
2. **Kenali Konsep:** Procedure mengelompokkan beberapa blok agar dapat dipanggil berulang. Argumen adalah nilai yang dikirim ke prosedur. Procedure result mirip procedure biasa, tetapi mengembalikan sebuah nilai yang bisa dipakai oleh blok lain.
3. **Kenali Komponen:** Gunakan TextBox_BiayaPeserta, TextBox_JumlahPeserta, TextBox_BiayaTambahan, Button_Hitung, Label_Rincian, dan Notifier1. Atur NumbersOnly pada TextBox sebagai bantuan keyboard; tetap periksa kolom kosong dan nilai negatif di Blocks.
4. **Rancang Tampilan:** Buat project `KalkulatorKegiatan`. Susun tiga input berlabel jelas, tombol Hitung, dan Label_Rincian. Tampilkan contoh format angka pada Hint. Jangan meminta data pembayaran atau identitas asli.
5. **Lihat Contoh Blocks:** Buat procedure result bernama `hitungTotal` dengan argumen `biaya`, `peserta`, dan `tambahan`. Pasang ekspresi biaya × peserta + tambahan pada soket hasil (`result`) di blok procedure result. Buat procedure `tampilkanRincian` yang menerima total dan mengatur Label_Rincian.Text.
6. **Praktik 1 — Siapkan Input:** Tambahkan tiga TextBox dan komponen hasil. Atur Hint, NumbersOnly, dan tombol. Pastikan kolom jumlah peserta tidak menerima nilai kosong saat dihitung.
7. **Praktik 2 — Buat Procedure Result:** Pada Blocks → Procedures, buat procedure result `hitungTotal`. Tambahkan tiga argumen melalui mutator. Susun operasi perkalian biaya dan peserta, lalu tambahkan biaya tambahan pada ekspresi yang dipasang ke soket hasil (`result`).
8. **Praktik 3 — Panggil Prosedur:** Buat procedure `tampilkanRincian` dengan argumen total. Pada Button_Hitung.Click, periksa input kosong dan nilai negatif. Jika valid, konversikan teks angka, panggil hitungTotal, lalu kirim hasilnya ke tampilkanRincian.
9. **Rangkai Blocks Lengkap:**
   - procedure result hitungTotal(biaya, peserta, tambahan) → isi soket hasil (`result`) dengan ekspresi (biaya × peserta) + tambahan.
   - procedure tampilkanRincian(total) → set Label_Rincian.Text ke join “Total simulasi: ” dan total.
   - Button_Hitung.Click → jika ada input kosong tampilkan pesan; else jika salah satu nilai negatif tampilkan pesan; else set totalHitung ke call hitungTotal(0 + BiayaPeserta.Text, 0 + JumlahPeserta.Text, 0 + BiayaTambahan.Text), lalu call tampilkanRincian(totalHitung).
   - Semua argumen diisi melalui soket argumen pada call block, bukan diketik menjadi teks kode.
10. **Uji di Android:** Uji biaya 15000, peserta 20, tambahan 50000; total harus 350000. Uji jumlah peserta 1; total 65000. Uji kolom kosong dan nilai negatif; aplikasi harus memberi pesan, bukan menghitung.
11. **Cari dan Perbaiki:** Hasil selalu nol: periksa apakah argumen tersambung ke call block. Nilai tidak berubah saat input diubah: pastikan procedure membaca argumen, bukan angka tetap. Hasil tidak tampil: periksa apakah procedure result benar-benar mengembalikan nilai dan hasil call dipakai.
12. **Rangkuman dan Siap Kirim:** Kamu sudah mengemas rumus menjadi procedure result dan memakai procedure lain untuk menampilkan hasil. Kirim tampilan, definisi dua prosedur, dan tabel uji input-hasil.

### Susunan Blocks acuan
- `to hitungTotal biaya peserta tambahan result`: isi soket hasil (`result`) dengan ekspresi (biaya × peserta) + tambahan.
- `to tampilkanRincian total do`: set Label_Rincian.Text ke join teks keterangan dan total.
- Button_Hitung.Click: validasi tiga input; jika valid, panggil hitungTotal dengan tiga angka; masukkan nilai balik ke tampilkanRincian.

### Produk, Uji, dan Diagnosis
**Produk:** Kalkulator Biaya Kegiatan.
- Uji 1: 15000 × 20 + 50000 = 350000.
- Uji 2: 15000 × 1 + 50000 = 65000.
- Uji 3: input kosong menghasilkan pesan.
- Uji 4: nilai negatif ditolak.
- Uji 5: ubah argumen input; hasil ikut berubah tanpa mengubah definisi prosedur.
**Kesalahan umum:** argumen tidak tersambung, urutan argumen tertukar, prosedur dibuat sebagai procedure biasa padahal perlu nilai balik, atau input kosong dikonversi sebelum divalidasi.

### Misi Bonus
Tambahkan argumen diskon nominal. Ubah procedure result agar mengurangi diskon setelah subtotal dihitung, tetapi total tidak boleh menjadi negatif. Uji diskon nol, sebagian, dan lebih besar dari subtotal.

### Cek Pemahaman (A/B)
Apa kelebihan procedure result dibanding procedure biasa?
- A. Selalu membuka Screen baru.
- B. Dapat mengembalikan nilai untuk dipakai blok lain. **(Benar)**
**Umpan balik benar:** Betul! Nilai balik dapat dipasang ke soket input blok lain, misalnya untuk menampilkan total.
**Umpan balik salah:** Procedure biasa menjalankan serangkaian aksi. Procedure result juga mengembalikan nilai setelah perhitungan selesai.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Tujuan utama procedure adalah…
   A. Menghapus semua variabel. B. Mengelompokkan blok agar dapat dipanggil kembali. **(Benar)** C. Mengganti Screen. D. Mengubah warna Android.
   **Pembahasan:** Procedure mengemas rangkaian aksi agar tidak perlu menyusun ulang blok yang sama.
2. Nilai yang dikirim saat procedure dipanggil disebut…
   A. Event. B. Komponen. C. Argumen. **(Benar)** D. Screen.
   **Pembahasan:** Argumen menyediakan data yang dipakai prosedur saat dijalankan.
3. Procedure result memiliki kemampuan tambahan untuk…
   A. Menutup aplikasi. B. Mengirim SMS. C. Menghapus Screen. D. Mengembalikan sebuah nilai. **(Benar)**
   **Pembahasan:** Nilai balik dapat disambungkan ke input blok lain atau disimpan pada variabel.
4. Rumus biaya 12000 untuk 10 peserta ditambah 30000 adalah…
   A. 150000. **(Benar)** B. 42000. C. 120000. D. 300000.
   **Pembahasan:** 12000 × 10 = 120000, lalu ditambah 30000 menjadi 150000.
5. Mengapa input kosong diperiksa sebelum memanggil hitungTotal?
   A. Agar tombol berubah warna. B. Agar perhitungan tidak memakai masukan yang belum lengkap. **(Benar)** C. Agar procedure terhapus. D. Agar Screen bertambah.
   **Pembahasan:** Validasi mencegah perhitungan berjalan dengan data yang belum diberikan.

**Kunci Topik 2:** B, C, D, A, B.

---

## Topik 3 — Dictionary: Data yang Memiliki Struktur

**Kompetensi:** Membuat Dictionary berisi pasangan key-value, membaca nilai berdasarkan key, memeriksa keberadaan key, dan memperbarui field.

### Project Brief
- **title:** Kartu Koleksi Buku Digital
- **description:** Aplikasi yang menyimpan satu record buku sebagai Dictionary dan menampilkan informasi berdasarkan nama field.
- **instructions:** Buat form judul, penulis fiktif, dan kategori. Saat tombol Simpan ditekan, buat Dictionary dengan key `judul`, `penulis`, dan `kategori`. Tampilkan data dengan mengambil nilai berdasarkan key. Tambahkan tombol Ubah Kategori dan tombol Periksa Data untuk memeriksa apakah key tersedia. Topik ini fokus pada struktur Dictionary; penyimpanan permanen akan dipelajari pada topik berikutnya.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/blocks/dictionaries.html

### 12 Learning Nodes
1. **Misi Proyek:** Buat satu kartu buku digital. Informasi buku disimpan sebagai satu record yang memiliki field judul, penulis, dan kategori. Kamu dapat menampilkan dan memperbarui salah satu field.
2. **Kenali Konsep:** List menyimpan urutan item berdasarkan posisi. Dictionary menyimpan pasangan key-value: key adalah nama field, value adalah isinya. Dengan key “judul”, aplikasi dapat mengambil judul tanpa mengingat nomor urut item.
3. **Kenali Komponen:** Gunakan TextBox_Judul, TextBox_Penulis, TextBox_Kategori, Button_BuatKartu, Button_UbahKategori, Button_Periksa, dan Label_Kartu. Buat variabel global dataBuku untuk menampung Dictionary.
4. **Rancang Tampilan:** Buat project `KartuBukuDigital`. Susun tiga input, tiga tombol, dan satu area hasil. Tambahkan petunjuk bahwa data yang dimasukkan hanya contoh buku fiktif.
5. **Lihat Contoh Blocks:** Gunakan blok Dictionaries `make a dictionary` untuk membuat key “judul”, “penulis”, “kategori” dengan value dari input. Gunakan `get value for key` untuk membaca field. Gunakan `set value for key` untuk memperbarui kategori.
6. **Praktik 1 — Bentuk Dictionary:** Buat variabel global dataBuku memakai blok `create empty dictionary`. Pada Button_BuatKartu.Click, periksa input kosong. Jika lengkap, set dataBuku menjadi Dictionary dengan tiga pasangan key-value dari TextBox.
7. **Praktik 2 — Baca Field:** Setelah Dictionary dibuat, ambil value untuk key “judul”, “penulis”, dan “kategori”. Gabungkan ketiganya ke Label_Kartu dengan baris baru agar informasi mudah dibaca.
8. **Praktik 3 — Periksa dan Ubah:** Button_Periksa.Click memeriksa apakah key “penulis” ada di dataBuku. Jika ada, tampilkan penulis. Button_UbahKategori.Click mengubah value untuk key “kategori”, lalu tampilkan kembali seluruh kartu.
9. **Rangkai Blocks Lengkap:**
   - initialize global dataBuku to `create empty dictionary`.
   - Button_BuatKartu.Click → jika salah satu input kosong, tampilkan pesan; else set global dataBuku to make a dictionary: “judul” → TextBox_Judul.Text; “penulis” → TextBox_Penulis.Text; “kategori” → TextBox_Kategori.Text; kemudian panggil tampilkanKartu.
   - procedure tampilkanKartu do → set Label_Kartu.Text ke join “Judul: ” + get value for key “judul” in dataBuku + baris baru + “Penulis: ” + get value for key “penulis” + baris baru + “Kategori: ” + get value for key “kategori”.
   - Button_Periksa.Click → if is key “penulis” in dictionary dataBuku, tampilkan value penulis; else tampilkan “Data buku belum dibuat”.
   - Button_UbahKategori.Click → jika dataBuku sudah memiliki key “kategori”, set value for key “kategori” in dataBuku to “Referensi”; panggil tampilkanKartu.
   Pastikan blok pemeriksaan key menggunakan dictionary yang sama dengan blok pembaruan.
10. **Uji di Android:** Masukkan judul “Langit dan Sains”, penulis “Raka Contoh”, kategori “Sains”. Buat kartu dan periksa tiga field. Ubah kategori menjadi “Referensi”; kartu harus menampilkan kategori baru. Tekan Periksa sebelum membuat kartu; aplikasi harus memberi pesan.
11. **Cari dan Perbaiki:** Field kosong: periksa input sebelum membuat Dictionary. Nilai tampil kosong: cocokkan ejaan key, termasuk huruf besar/kecil. Perubahan tidak terlihat: pastikan set value for key menargetkan dataBuku dan prosedur tampilkanKartu dipanggil setelahnya.
12. **Rangkuman dan Siap Kirim:** Kamu memahami perbedaan List dan Dictionary, membuat record dengan key-value, membaca field, memeriksa key, dan memperbarui nilai. Kirim screenshot kartu dan blocks pembuat/pembaca Dictionary.

### Susunan Blocks acuan
- dataBuku adalah satu Dictionary, bukan teks JSON yang diketik manual.
- Key yang dipakai konsisten: `judul`, `penulis`, `kategori`.
- `get value for key` membaca field; `is key in dictionary?` memeriksa ketersediaan; `set value for key` memperbarui field.
- Buat procedure tampilkanKartu agar tampilan kartu diperbarui dari Dictionary yang sama.

### Produk, Uji, dan Diagnosis
**Produk:** Kartu Koleksi Buku Digital (data fiktif, satu record).
- Uji 1: buat Dictionary dari tiga input lengkap.
- Uji 2: tampilkan setiap field dengan key yang tepat.
- Uji 3: periksa key penulis saat Dictionary sudah dibuat.
- Uji 4: ubah kategori dan pastikan tampilan ikut berubah.
- Uji 5: tekan Periksa sebelum membuat data; tampilkan pesan yang sesuai.
**Kesalahan umum:** salah eja key, memakai blok List untuk membaca Dictionary, memperbarui Dictionary berbeda, atau lupa memanggil prosedur tampilan setelah perubahan.

### Misi Bonus
Tambahkan key `tahunTerbit` dan `statusBaca`. Tampilkan kedua field jika tersedia. Jika key belum dibuat, berikan nilai awal yang masuk akal tanpa membuat data pribadi.

### Cek Pemahaman (A/B)
Apa yang digunakan Dictionary untuk menemukan sebuah nilai?
- A. Nomor posisi item saja.
- B. Nama key yang dipasangkan dengan value. **(Benar)**
**Umpan balik benar:** Tepat! Key seperti “judul” menunjukkan field yang nilainya ingin dibaca.
**Umpan balik salah:** Dictionary menggunakan pasangan key-value. Nama key membantu menemukan field, berbeda dari List yang mengandalkan posisi item.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Dictionary menyimpan data dalam bentuk…
   A. Hanya gambar. B. Urutan Screen. C. Pasangan key-value. **(Benar)** D. Daftar event.
   **Pembahasan:** Setiap key menjadi nama field yang dipasangkan dengan sebuah value.
2. Jika ingin membaca judul buku dari Dictionary, key yang dipakai adalah…
   A. 1. B. “Button”. C. “Screen1”. D. “judul”. **(Benar)**
   **Pembahasan:** Key harus sama dengan nama field yang digunakan ketika Dictionary dibuat.
3. Blok untuk memeriksa apakah key tersedia adalah…
   A. is key in dictionary? **(Benar)** B. make a list. C. open another screen. D. TinyDB.StoreValue.
   **Pembahasan:** Blok tersebut menghasilkan nilai benar/salah berdasarkan keberadaan key di Dictionary.
4. Apa akibat jika ejaan key “penulis” berbeda saat data dibaca?
   A. Screen otomatis berganti. B. Field yang diminta tidak ditemukan atau hasilnya kosong/default. **(Benar)** C. Semua data terhapus. D. Aplikasi langsung membangun APK.
   **Pembahasan:** Key harus cocok dengan key yang disimpan agar field yang benar dapat ditemukan.
5. Blok untuk mengubah nilai pada key yang sudah ada adalah…
   A. get start value. B. make a list. C. set value for key. **(Benar)** D. close screen.
   **Pembahasan:** set value for key memperbarui value pada pasangan key yang dipilih.

**Kunci Topik 3:** C, D, A, B, C.

---

## Topik 4 — TinyDB untuk Data Terstruktur

**Kompetensi:** Menyimpan dan memuat List berisi Dictionary ke TinyDB, serta menerapkan operasi tambah, lihat, ubah, dan hapus record lokal.

### Project Brief
- **title:** Koleksi Buku Pribadi Fiktif
- **description:** Aplikasi katalog lokal untuk menambah, menampilkan, memperbarui, dan menghapus koleksi buku contoh. Data tetap tersedia setelah aplikasi ditutup dan dibuka kembali.
- **instructions:** Buat input judul dan kategori, tombol Tambah, Tampilkan, Ubah Kategori, dan Hapus. Setiap buku disimpan sebagai Dictionary dengan key `judul` dan `kategori`. Kumpulan buku disimpan sebagai List pada TinyDB dengan tag `koleksiBuku`. Gunakan data fiktif saja. Jelaskan bahwa TinyDB menyimpan data pada perangkat, bukan mengirimkannya ke server.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/components/storage.html#TinyDB

### 12 Learning Nodes
1. **Misi Proyek:** Buat katalog buku fiktif yang tetap tersimpan setelah aplikasi ditutup. Kamu dapat menambah buku, melihat daftar, mengubah kategori, dan menghapus buku yang dipilih.
2. **Kenali Konsep:** Variabel global hilang ketika aplikasi dimulai ulang. TinyDB menyimpan pasangan tag-value secara lokal di perangkat. Kita akan menyimpan satu List berisi Dictionary pada tag `koleksiBuku`. Dengan begitu, satu tag dapat mewakili seluruh koleksi.
3. **Kenali Komponen:** Gunakan TextBox_Judul, TextBox_Kategori, Button_Tambah, ListPicker_Koleksi, Button_UbahKategori, Button_Hapus, Label_Status, dan TinyDB1. Buat global daftarBuku dan global indeksTerpilih.
4. **Rancang Tampilan:** Buat project `KoleksiBukuLokal`. Tambahkan dua input, tombol Tambah, ListPicker untuk memilih buku, tombol Ubah Kategori dan Hapus, serta Label_Status. Tambahkan TinyDB1 dari Storage; komponen ini tidak terlihat di layar.
5. **Lihat Contoh Blocks:** Screen1.Initialize memuat daftarBuku dari TinyDB1.GetValue dengan tag “koleksiBuku” dan valueIfTagNotThere berupa list kosong. Button_Tambah membuat Dictionary baru lalu menambahkannya ke daftarBuku, menyimpan kembali dengan StoreValue, dan memperbarui ListPicker.
6. **Praktik 1 — Muat Data:** Inisialisasi daftarBuku dari TinyDB saat Screen1.Initialize. Jika belum ada tag, gunakan list kosong. Buat procedure simpanDanPerbarui yang menyimpan daftarBuku ke tag “koleksiBuku” lalu mengisi Elements ListPicker dari judul setiap record.
7. **Praktik 2 — Tambah dan Pilih:** Button_Tambah.Click memeriksa judul/kategori tidak kosong, membuat Dictionary baru, menambahkannya ke daftarBuku, lalu memanggil simpanDanPerbarui. Saat ListPicker_Koleksi.AfterPicking, simpan SelectionIndex ke indeksTerpilih dan tampilkan detail buku.
8. **Praktik 3 — Ubah dan Hapus:** Button_UbahKategori memperbarui key “kategori” pada Dictionary di indeksTerpilih, lalu simpan. Button_Hapus menghapus item pada indeksTerpilih dari daftarBuku, menyimpan ulang, dan membersihkan status pilihan. Jika belum ada pilihan, tampilkan pesan.
9. **Rangkai Blocks Lengkap:**
   - initialize global daftarBuku to create empty list; initialize global indeksTerpilih to 0.
   - Screen1.Initialize → set daftarBuku to TinyDB1.GetValue(tag “koleksiBuku”, valueIfTagNotThere create empty list); call simpanDanPerbarui.
   - procedure simpanDanPerbarui → TinyDB1.StoreValue(tag “koleksiBuku”, value daftarBuku); buat list judul kosong; for each record in daftarBuku, add item (get value for key “judul” in record) to list judul; set ListPicker_Koleksi.Elements to list judul.
   - Button_Tambah.Click → jika input kosong tampilkan pesan; else buat Dictionary (judul, kategori), add items to list daftarBuku, lalu call simpanDanPerbarui dan bersihkan input.
   - ListPicker_Koleksi.AfterPicking → set indeksTerpilih to ListPicker_Koleksi.SelectionIndex; ambil record pada indeks tersebut dan tampilkan judul/kategori.
   - Button_UbahKategori.Click → jika indeksTerpilih berada antara 1 dan length of list daftarBuku, ambil record pada indeks itu, set value for key “kategori” to TextBox_Kategori.Text, lalu replace list item pada indeks tersebut dengan record yang diperbarui; simpan dan perbarui.
   - Button_Hapus.Click → jika indeks valid, remove list item pada indeksTerpilih; set indeksTerpilih ke 0; simpan dan perbarui. Jika tidak valid, tampilkan “Pilih buku terlebih dahulu”.
   Periksa batas indeks sebelum mengambil, mengganti, atau menghapus item.
10. **Uji di Android:** Tambahkan dua buku contoh. Pilih buku pertama dan ubah kategorinya. Pilih buku kedua dan hapus. Tutup aplikasi lalu buka kembali; data yang tersisa harus tetap tampil. Uji pula kondisi koleksi kosong dan tombol Ubah/Hapus tanpa pilihan.
11. **Cari dan Perbaiki:** Data hilang setelah restart: periksa StoreValue dan tag yang sama saat GetValue. ListPicker kosong: pastikan procedure simpanDanPerbarui membangun Elements dari daftarBuku. Item salah berubah: periksa SelectionIndex (dimulai dari 1) dan pastikan indeks pilihan masih valid setelah penghapusan. Data ganda: periksa apakah tombol Tambah dipanggil lebih dari sekali.
12. **Rangkuman dan Siap Kirim:** Kamu telah membuat penyimpanan lokal untuk koleksi terstruktur dan menerapkan operasi tambah, lihat, ubah, serta hapus. Kirim bukti sebelum/sesudah perubahan dan uji data setelah aplikasi dibuka kembali.

### Susunan Blocks acuan
- TinyDB1.GetValue(tag “koleksiBuku”, valueIfTagNotThere empty list) untuk memuat.
- TinyDB1.StoreValue(tag “koleksiBuku”, value daftarBuku) untuk menyimpan.
- Satu record adalah Dictionary; seluruh record berada dalam List.
- Indeks ListPicker.SelectionIndex digunakan untuk memilih record. Periksa indeks sebelum operasi.
- Setelah setiap mutasi List, simpan ulang daftar dan bangun ulang ListPicker.Elements.

### Produk, Uji, dan Diagnosis
**Produk:** Koleksi Buku Pribadi Fiktif.
- Uji 1: tambah dua record dan pastikan keduanya tampil.
- Uji 2: pilih record dan ubah kategori; perubahan terlihat.
- Uji 3: hapus satu record; record lain tetap ada.
- Uji 4: tutup dan buka kembali aplikasi; data tersimpan.
- Uji 5: koleksi kosong dan aksi tanpa pilihan menampilkan pesan yang sesuai.
- Uji 6: setelah penghapusan, pilih record lain; indeks tetap menunjuk item yang benar.
**Kesalahan umum:** tag GetValue dan StoreValue berbeda, lupa menyimpan setelah perubahan, indeks pilihan tidak valid, atau hanya mengubah Dictionary tanpa mengganti record pada List.

### Misi Bonus
Tambahkan tombol “Hapus Semua” dengan konfirmasi Notifier sebelum menjalankan TinyDB1.ClearTag untuk tag “koleksiBuku”. Setelah penghapusan, muat ulang daftar kosong. Jangan memakai ClearAll karena TinyDB dapat berisi tag lain milik aplikasi.

### Cek Pemahaman (A/B)
Apa fungsi TinyDB pada aplikasi ini?
- A. Mengirim data buku ke internet.
- B. Menyimpan data secara lokal agar tersedia saat aplikasi dibuka kembali. **(Benar)**
**Umpan balik benar:** Betul! TinyDB menyimpan data pada perangkat menggunakan tag dan value.
**Umpan balik salah:** TinyDB bukan database online. Data disimpan secara lokal di perangkat dan dapat dibaca kembali oleh aplikasi yang sama.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. TinyDB menyimpan data menggunakan pasangan…
   A. Screen dan Button. B. URL dan password. C. Event dan warna. D. Tag dan value. **(Benar)**
   **Pembahasan:** Tag adalah nama penyimpanan, sedangkan value adalah data yang disimpan.
2. Mengapa aplikasi memuat TinyDB saat Screen1.Initialize?
   A. Agar data tersimpan sebelumnya muncul saat aplikasi dimulai. **(Benar)** B. Untuk menghapus semua data. C. Untuk membuka kamera. D. Agar project berganti nama.
   **Pembahasan:** GetValue membaca kembali value yang disimpan pada tag.
3. Jika satu List berisi beberapa Dictionary, struktur itu cocok untuk…
   A. Menyimpan hanya satu angka. B. Mengelola kumpulan record dengan field masing-masing. **(Benar)** C. Menampilkan wallpaper. D. Mengganti Screen.
   **Pembahasan:** List menampung banyak record, sementara tiap Dictionary menyimpan field pada satu record.
4. Setelah kategori buku diubah, langkah penting agar perubahan bertahan setelah aplikasi ditutup adalah…
   A. Mengubah warna tombol. B. Membuka Screen baru. C. Menyimpan kembali daftar ke TinyDB. **(Benar)** D. Menghapus aplikasi.
   **Pembahasan:** Perubahan di variabel belum otomatis tersimpan; StoreValue harus dijalankan setelah mutasi.
5. Mengapa indeks pilihan perlu diperiksa sebelum menghapus item?
   A. Agar judul menjadi tebal. B. Agar TinyDB tersambung internet. C. Agar aplikasi membuat Screen baru. D. Agar aplikasi tidak mengakses posisi yang tidak ada atau item yang salah. **(Benar)**
   **Pembahasan:** Indeks yang tidak valid dapat menyebabkan error atau mengubah record yang tidak dimaksud.

**Kunci Topik 4:** D, A, B, C, D.

---

## Verifikasi struktur Batch 1

- Topik: 4/4.
- Learning nodes: 48/48 (12 per topik).
- Project Brief empat field: 4/4.
- Produk utama: 4/4.
- Misi Bonus: 4/4.
- Cek Pemahaman A/B beserta feedback benar/salah: 4/4.
- Refleksi tiga prompt setelah Cek: 4/4.
- Quiz Formal: 20/20 (5 per topik, empat opsi, satu kunci, pembahasan).
- Distribusi kunci Quiz: A=5, B=5, C=5, D=5.
- Final Boss: telah selesai ditulis dan diaudit secara statis pada [dokumen Final Boss](MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md): 20 soal, kunci A/B/C/D = 5/5/5/5.
- Pengujian editor, AI2 Companion, perangkat Android, dan APK: **Belum diuji**. Ini adalah authoring dan pemeriksaan statis, bukan bukti runtime.

## Catatan teknis yang wajib dipertahankan saat revisi atau validasi lanjutan

1. Untuk komunikasi antar-Screen gunakan `open another screen with start value`, `get start value`, event `OtherScreenClosed`, dan `close screen with value`. Setiap Screen mengelola komponen miliknya sendiri.
2. Uji multi-screen pada Companion versi yang dipakai. Jika komunikasi lintas-Screen tidak berjalan pada jalur Companion yang tersedia, uji APK terpasang dan catat hasil sebenarnya.
3. Procedure result mengembalikan nilai melalui soket hasil (`result`) pada blok prosedur; tidak ada blok `return` terpisah. Procedure biasa hanya menjalankan aksi.
4. Dictionary memakai key yang konsisten; jangan menyamakan Dictionary dengan List atau teks JSON.
5. TinyDB menggunakan tag-value. Simpan satu List berisi Dictionary pada tag yang sama; setiap mutasi harus diikuti StoreValue.
6. TinyDB pada AI Companion dapat berbagi penyimpanan antar-project yang berjalan melalui Companion. Gunakan tag khusus dan data uji, jangan menganggap data Companion sebagai data produksi.
7. Periksa indeks ListPicker sebelum get/replace/remove. SelectionIndex berbasis satu, bukan nol.
8. Belum ada pengujian langsung di editor MIT App Inventor, perangkat Android, atau APK untuk batch ini.
