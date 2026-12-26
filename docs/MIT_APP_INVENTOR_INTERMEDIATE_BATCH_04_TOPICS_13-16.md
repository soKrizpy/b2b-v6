# MIT App Inventor Intermediate — Batch 4 Topik 13–16

**Status:** Diimpor ke Supabase sebagai draft pada 2026-12-26 (module 37; topic IDs 264–279). Belum dipublikasikan dan belum tersedia untuk siswa. Pengujian editor/Companion/perangkat tetap belum dilakukan.
**Target:** Siswa SMP kelas 7–9.  
**Blueprint:** [MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md](MIT_APP_INVENTOR_INTERMEDIATE_16_TOPIC_BLUEPRINT.md)

Dokumen ini melengkapi 16 topik kurikulum. Ini bukan data runtime. Nama komponen dan blok perlu diverifikasi pada App Inventor Editor yang digunakan. Accelerometer, File/CSV, izin Android, Companion, dan APK belum diuji pada perangkat nyata.

---

## Topik 13 — Interaksi Sensor Accelerometer

**Kompetensi:** Membaca perubahan percepatan perangkat dan mengubahnya menjadi kontrol permainan yang terukur, dengan kontrol alternatif tanpa sensor.

### Project Brief
- **title:** Game Labirin Miring
- **description:** Pemain menggerakkan bola di dalam labirin dengan memiringkan perangkat. Tombol arah tetap tersedia sebagai kontrol alternatif.
- **instructions:** Buat satu layar permainan dengan Canvas1, ImageSprite_Bola, ImageSprite_Dinding1–3, AccelerometerSensor1, Button_Atas/Bawah/Kiri/Kanan, Button_Kalibrasi, Button_Jeda, dan Button_Reset. Tambahkan aset sederhana `bola.png` dan `dinding.png` melalui Media; gunakan gambar dinding persegi panjang tanpa rotasi. Gunakan XAccel/YAccel untuk menggerakkan bola secara bertahap. Kalibrasikan posisi netral saat permainan dimulai, batasi kecepatan, serta sediakan jeda dan reset.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/components/sensors.html#AccelerometerSensor

### 12 Learning Nodes
1. **Misi Proyek** — Buat labirin kecil yang dapat dimainkan dengan memiringkan perangkat tanpa membuat bola bergerak liar.
2. **Kenali Konsep** — Accelerometer mengukur percepatan pada sumbu X, Y, dan Z. Nilai berubah saat perangkat dimiringkan atau digerakkan. Setiap perangkat dan cara memegangnya dapat menghasilkan nilai berbeda.
3. **Kenali Komponen** — Gunakan Canvas1, ImageSprite_Bola, tiga ImageSprite_Dinding (dinding berbentuk persegi panjang tanpa rotasi), AccelerometerSensor1, tombol atas/bawah/kiri/kanan, jeda, dan reset. Periksa properti Available sebelum mengandalkan sensor.
4. **Rancang Tampilan** — Buat area labirin cukup besar, petunjuk cara memegang perangkat, status permainan, dan tombol kontrol alternatif yang mudah dijangkau.
5. **Lihat Contoh Blocks** — Saat Kalibrasi ditekan, simpan nilai XAccel/YAccel saat itu sebagai titik netral. Pada AccelerationChanged, hitung selisih dari titik netral, kalikan faktor kecil, simpan koordinat bola sebelumnya, batasi perubahan posisi, lalu cek batas Canvas sebelum mengubah koordinat ImageSprite_Bola. Gunakan event ImageSprite_Bola.CollidedWith(other) untuk mengembalikan koordinat sebelumnya saat bola menyentuh salah satu dinding.
6. **Praktik 1** — Tambahkan AccelerometerSensor1 dan tampilkan XAccel, YAccel, serta Available pada Label untuk observasi. Jangan langsung menggerakkan bola sebelum memahami arah nilai.
7. **Praktik 2** — Buat kalibrasi: simpan nilai XAccel dan YAccel sebagai nilai dasar. Ulangi kalibrasi ketika posisi genggaman berubah.
8. **Praktik 3** — Hubungkan selisih nilai sensor ke gerak ImageSprite_Bola. Gunakan pengali kecil dan batas maksimum perubahan koordinat agar bola tidak melompat jauh. Tambahkan tiga ImageSprite_Dinding berbentuk persegi panjang sebagai penghalang.
9. **Rangkai Blocks Lengkap** — Cek `Available`; jika true set `Enabled` true dan lanjutkan kalibrasi, jika false tampilkan pesan serta gunakan tombol alternatif. Setelah mulai, baca `AccelerationChanged` → hitung perubahan relatif → simpan X/Y lama → batasi gerak dan cek batas Canvas → perbarui posisi. Pada `ImageSprite_Bola.CollidedWith(other)`, kembalikan X/Y lama agar bola tidak menembus dinding. Saat jeda atau permainan selesai, hentikan pemrosesan gerak.
10. **Uji di Android** — Uji miring perlahan ke empat arah, posisi netral, kalibrasi ulang, sensor tidak tersedia, dan tombol arah. Arah X/Y dapat berbeda dari dugaan awal dan harus diamati pada perangkat.
11. **Cari dan Perbaiki** — Bola terus bergerak: periksa titik netral dan dead zone kecil. Terlalu cepat: kecilkan faktor gerak dan batas perubahan. Arah terbalik: balik tanda pada sumbu setelah observasi. Tanpa sensor: gunakan tombol.
12. **Rangkuman dan Siap Kirim** — Jelaskan fungsi X/Y, tunjukkan kalibrasi, dan demonstrasikan kontrol sensor serta kontrol alternatif.

### Produk utama: Game Labirin Miring
**Perilaku:** Bola bergerak bertahap mengikuti kemiringan, tidak menembus batas, dapat dijeda/direset, dan tetap bisa dimainkan dengan tombol.

**Kriteria selesai:** Sensor diperiksa melalui Available; titik netral dapat dikalibrasi ulang; kecepatan dibatasi dan ada dead zone; bola tidak melewati batas; tombol menjadi alternatif; permainan dapat dijeda dan direset.

**Uji produk:**
- Perangkat diam setelah kalibrasi: bola relatif diam.
- Miring ke setiap arah: bola bergerak ke arah permainan yang dirancang.
- Perubahan nilai ekstrem: gerak tetap dibatasi.
- Menyentuh salah satu ImageSprite_Dinding/batas Canvas: bola kembali ke koordinat sebelumnya dan tidak menembus penghalang.
- Sensor tidak tersedia: pesan informatif dan tombol tetap berfungsi.
- Jeda aktif: perubahan sensor tidak menggerakkan bola.

**Troubleshooting:** Gerak terlalu sensitif → kecilkan pengali dan atur dead zone. Nilai tidak berubah → periksa Enabled dan ketersediaan sensor. Arah tidak sesuai → amati X/Y pada perangkat, lalu sesuaikan tanda. Jangan menganggap nilai sensor sama di semua ponsel.

### Bonus Mission
Tambahkan pilihan sensitivitas rendah/sedang/tinggi. Ubah faktor gerak, bukan batas keselamatan atau pemeriksaan tabrakan.

### Cek Pemahaman (A/B)
**Pertanyaan:** Mengapa permainan perlu mengkalibrasi nilai sensor?
- A. Agar aplikasi mengetahui posisi netral perangkat yang sedang digunakan. **(Benar)**
- B. Agar sensor berubah menjadi layar sentuh.
**Feedback benar:** Tepat! Kalibrasi membantu permainan membandingkan perubahan terhadap posisi netral perangkat.  
**Feedback salah:** Sensor dapat memiliki nilai dasar berbeda. Kalibrasi membuat kontrol lebih sesuai.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Komponen untuk membaca percepatan perangkat adalah…
   A. TinyDB. B. AccelerometerSensor. **(Benar)** C. ListView. D. File.  
   **Pembahasan:** AccelerometerSensor membaca percepatan pada sumbu X, Y, dan Z.
2. Apa arti kalibrasi pada game ini?
   A. Menghapus semua gambar. B. Mengubah aplikasi menjadi APK. C. Menentukan nilai sensor sebagai posisi netral awal. **(Benar)** D. Mematikan semua tombol.  
   **Pembahasan:** Nilai netral menjadi acuan agar perubahan sensor dihitung secara relatif.
3. Mengapa perubahan posisi bola perlu dibatasi?
   A. Agar bola tidak melompat jauh akibat perubahan sensor besar. **(Benar)** B. Agar Canvas tidak terlihat. C. Agar TinyDB kosong. D. Agar sensor tidak tersedia.  
   **Pembahasan:** Batas gerak membuat kontrol stabil dan mencegah bola melewati area permainan.
4. Jika perangkat tidak memiliki accelerometer, solusi tepat adalah…
   A. Meminta data pribadi. B. Menutup aplikasi tanpa pesan. C. Menghapus labirin. D. Menyediakan kontrol tombol alternatif. **(Benar)**  
   **Pembahasan:** Fitur alternatif membuat permainan tetap dapat digunakan tanpa sensor.
5. Event yang memberi nilai percepatan ketika berubah adalah…
   A. GotText. B. AccelerationChanged. **(Benar)** C. AfterFileSaved. D. Screen.Initialize.  
   **Pembahasan:** AccelerationChanged mengirim nilai percepatan pada sumbu X, Y, dan Z.

**Kunci Topik 13:** B, C, A, D, B.

---

## Topik 14 — Impor dan Ekspor Data CSV

**Kompetensi:** Menyimpan kumpulan data sebagai CSV, membaca data CSV, memeriksa struktur kolom, dan memahami batasan format serta lokasi file Android.

### Project Brief
- **title:** Pengelola Data Kegiatan
- **description:** Aplikasi mengelola daftar kegiatan fiktif, mengekspor daftar menjadi CSV, lalu membaca kembali file contoh.
- **instructions:** Gunakan data fiktif dengan kolom kode, namaKegiatan, kategori, dan durasiMenit. Simpan data utama di TinyDB. Ekspor memakai File.SaveFile dan blok list to csv table. Impor file contoh dari Assets atau lokasi aplikasi yang sesuai, lalu uraikan dengan list from csv table. Periksa header dan jumlah kolom sebelum memasukkan data.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/components/storage.html#File

### 12 Learning Nodes
1. **Misi Proyek** — Buat aplikasi yang dapat menyimpan data kegiatan ke file CSV dan membaca kembali data contoh.
2. **Kenali Konsep** — CSV adalah teks berbentuk tabel. Baris memisahkan record dan kolom memisahkan nilai. Nilai yang mengandung koma, tanda kutip, atau baris baru memerlukan aturan quoting; jangan memecah setiap baris hanya dengan split koma.
3. **Kenali Komponen** — Gunakan TinyDB1, File1, ListView1, tombol Ekspor/Impor, Label status, dan List blocks. Untuk dataset latihan lebih kompleks, DataFile dapat membaca CSV dan menyediakan Rows/Columns setelah sumber diproses.
4. **Rancang Tampilan** — Tampilkan daftar kegiatan, jumlah record, status file, dan konfirmasi sebelum mengganti data. Beri label bahwa data latihan bersifat fiktif.
5. **Lihat Contoh Blocks** — Ambil List of Dictionaries dari TinyDB, ubah menjadi List of Lists dengan urutan kolom tetap, gunakan `list to csv table`, lalu `File1.SaveFile(teksCSV, namaFile)`. Untuk impor, panggil `File1.ReadFrom("//kegiatan_contoh.csv")` pada file contoh yang sudah ditambahkan ke Assets. Proses hasilnya di event `File1.GotText(text)`: gunakan `list from csv table` pada parameter `text`, validasi header dan panjang setiap baris, lalu ubah baris valid menjadi record.
6. **Praktik 1** — Tetapkan header: kode, namaKegiatan, kategori, durasiMenit. Buat minimal empat record fiktif dan pastikan setiap record memiliki empat field. Siapkan file `kegiatan_contoh.csv` berisi header dan data contoh, lalu unggah melalui bagian Media/Assets project.
7. **Praktik 2** — Buat proses konversi Dictionary menjadi baris List dengan urutan kolom yang sama. Tambahkan header sebagai baris pertama dan konversi tabel menggunakan blok CSV.
8. **Praktik 3** — Ekspor ke nama file jelas, misalnya kegiatan_latihan.csv. Tampilkan status setelah event AfterFileSaved. Jangan menyatakan file berhasil sebelum event tersebut.
9. **Rangkai Blocks Lengkap** — Ekspor: muat data → buat header dan baris → `list to csv table` → `File1.SaveFile(teksCSV, "kegiatan_latihan.csv")` → tampilkan status berhasil hanya pada `File1.AfterFileSaved(fileName)`. Impor: `File1.ReadFrom("//kegiatan_contoh.csv")` → event `File1.GotText(text)` → `list from csv table(text)` → cek header → cek jumlah kolom dan tipe nilai → pratinjau → konfirmasi → simpan ke TinyDB.
10. **Uji di Android** — Uji impor file Assets `//kegiatan_contoh.csv` terlebih dahulu. Pastikan blok `list from csv table` dijalankan dari event `File1.GotText`, bukan langsung setelah `ReadFrom`. Uji lokasi penyimpanan hasil ekspor pada Companion dan APK secara terpisah karena lokasi dan batasan akses dapat berbeda menurut Scope dan versi Android. Jangan menjadikan akses folder publik sebagai syarat utama.
11. **Cari dan Perbaiki** — Kolom bergeser: periksa urutan field. Data terpotong: periksa jumlah kolom. Nama kegiatan berisi koma: gunakan konversi CSV, bukan split sederhana. File tidak ditemukan: periksa nama, Scope, dan lokasi.
12. **Rangkuman dan Siap Kirim** — Jelaskan struktur baris/kolom, tunjukkan ekspor dan impor, serta periksa data sebelum mengganti koleksi lokal.

### Produk utama: Pengelola Data Kegiatan
**Perilaku:** Daftar kegiatan fiktif dapat diekspor sebagai CSV, file contoh dapat dibaca kembali, dan data hanya diimpor setelah lolos pemeriksaan.

**Kriteria selesai:** Header dan urutan kolom konsisten; ekspor memakai konversi CSV; status berhasil tampil setelah AfterFileSaved; impor memeriksa header, jumlah kolom, dan durasi; pratinjau tersedia sebelum data lokal diganti; data tidak memuat informasi pribadi.

**Uji produk:**
- Empat record valid dapat diekspor.
- CSV memiliki header dan jumlah baris sesuai.
- File contoh dengan header benar dapat dibaca.
- Baris dengan kolom kurang/lebih ditolak atau ditandai.
- Durasi bukan angka ditolak dengan pesan jelas.
- File tidak ditemukan menghasilkan pesan bantuan, bukan status sukses.
- Data lama tetap aman jika impor dibatalkan atau gagal validasi.

**Troubleshooting:** File tidak muncul → periksa File.Scope dan lokasi Companion/APK. Kolom kacau → gunakan blok konversi CSV. Data tidak cocok → periksa urutan header dan tipe. Hindari mengimpor file dari sumber tidak dikenal.

### Bonus Mission
Tambahkan ekspor data yang sudah difilter saja. Header tetap sama meskipun jumlah record hasil filter lebih sedikit.

### Cek Pemahaman (A/B)
**Pertanyaan:** Mengapa kita tidak boleh selalu memisahkan CSV dengan split berdasarkan koma?
- A. Karena CSV tidak boleh memiliki baris.
- B. Karena nilai dapat mengandung koma atau tanda kutip sehingga perlu aturan CSV yang benar. **(Benar)**
**Feedback benar:** Betul! Konversi CSV memahami aturan tabel lebih baik daripada memecah teks sembarang.  
**Feedback salah:** Koma bisa menjadi bagian dari isi kolom. Gunakan blok konversi CSV dan validasi.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. CSV digunakan untuk menyimpan…
   A. Data berbentuk baris dan kolom sebagai teks. **(Benar)** B. Hanya gambar. C. Kode sensor. D. File instalasi Android.  
   **Pembahasan:** CSV menyimpan nilai tabel dalam baris dan kolom.
2. Mengapa urutan header harus konsisten?
   A. Agar nilai setiap kolom dibaca pada field tepat. **(Benar)** B. Agar ukuran layar berubah. C. Agar aplikasi tidak perlu validasi. D. Agar file menjadi gambar.  
   **Pembahasan:** Urutan kolom menentukan cara data diubah kembali menjadi record.
3. Blok yang sesuai untuk mengubah tabel List menjadi teks CSV adalah…
   A. TinyDB.GetValue. B. list to csv table. **(Benar)** C. AccelerometerSensor.Shaking. D. Screen.OpenAnotherScreen.  
   **Pembahasan:** list to csv table mengubah kumpulan baris dan kolom menjadi teks CSV.
4. Kapan aplikasi boleh menampilkan status ekspor berhasil?
   A. Saat tombol disentuh. B. Sebelum SaveFile dipanggil. C. Saat file belum dibuat. D. Setelah event AfterFileSaved diterima. **(Benar)**  
   **Pembahasan:** Event tersebut menandakan proses penulisan file telah selesai.
5. Jika satu baris impor memiliki jumlah kolom tidak sesuai, aplikasi sebaiknya…
   A. Memasukkannya tanpa pemeriksaan. B. Menghapus seluruh TinyDB. C. Menandai/menolak baris dan memberi pesan jelas. **(Benar)** D. Mengubahnya menjadi gambar.  
   **Pembahasan:** Validasi mencegah record rusak masuk ke koleksi utama.

**Kunci Topik 14:** A, A, B, D, C.

---

## Topik 15 — Modularisasi, Aksesibilitas, dan Pengujian

**Kompetensi:** Merapikan aplikasi dengan prosedur reusable, meningkatkan aksesibilitas dan keterbacaan, serta menyusun matriks uji.

### Project Brief
- **title:** Audit dan Perbaikan Aplikasi
- **description:** Siswa membangun atau memperbaiki aplikasi katalog kegiatan fiktif yang memiliki logika berulang, label kurang jelas, dan kasus uji yang belum ditangani.
- **instructions:** Buat aplikasi katalog kegiatan fiktif satu layar. Gunakan TextBox_NamaKegiatan, Button_Tambah, ListView_Kegiatan, Label_Status, dan TinyDB1. Data disimpan sebagai List berisi Dictionary dengan key `nama`; nama ganda ditolak sehingga tidak memerlukan ID tambahan. Buat prosedur `validasiKegiatan`, `simpanKegiatan`, `muatKegiatan`, dan `tampilkanPesan`; rapikan teks, kontras, ukuran, dan status; lalu isi matriks uji untuk input kosong, data valid, duplikat, teks panjang, restart, dan perangkat offline. Jika sudah memiliki aplikasi katalog dari topik sebelumnya, siswa boleh mengaudit aplikasi itu dengan kriteria yang sama.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/

### 12 Learning Nodes
1. **Misi Proyek** — Jadikan aplikasi lebih mudah dipahami, konsisten, dan siap diuji orang lain.
2. **Kenali Konsep** — Modularisasi memecah tugas menjadi prosedur kecil dengan nama dan tanggung jawab jelas. Aksesibilitas membantu lebih banyak orang menggunakan aplikasi. Pengujian memeriksa perilaku nyata, bukan hanya tampilan Designer.
3. **Kenali Komponen** — Untuk starter app gunakan TextBox_NamaKegiatan, Button_Tambah, ListView_Kegiatan, Label_Status, dan TinyDB1. Buat global `daftarKegiatan`. Periksa Text, Hint, FontSize, Enabled, ukuran, warna teks/latar, serta urutan fokus jika tersedia.
4. **Rancang Tampilan** — Gunakan judul jelas, teks terbaca, tombol dengan kata kerja, area sentuh memadai, kontras cukup, dan pesan status dengan teks/ikon—bukan warna saja. Jangan menyampaikan error hanya dengan merah/hijau.
5. **Lihat Contoh Blocks** — `validasiKegiatan(nama)` memeriksa nama tidak kosong setelah trim dan tidak duplikat. `simpanKegiatan` menyimpan global daftarKegiatan ke TinyDB tag `latihanKegiatan`. `muatKegiatan` membaca daftar dari TinyDB lalu membangun ListView_Kegiatan.Elements. `tampilkanPesan(pesan)` mengatur Label_Status.Text. Satu prosedur memiliki satu tujuan yang dapat dijelaskan dan diuji.
6. **Praktik 1** — Buat starter app satu layar dan variabel global daftarKegiatan. Pada Screen1.Initialize, ambil data dari TinyDB tag `latihanKegiatan`; jika belum ada, gunakan list kosong. Buat prosedur `muatKegiatan` untuk mengisi ListView dari key `nama` setiap Dictionary.
7. **Praktik 2** — Buat procedure result `validasiKegiatan(nama)` yang mengembalikan false jika nama kosong setelah trim atau sudah ada pada daftar. Button_Tambah.Click memanggil prosedur ini; jika valid, buat Dictionary baru dengan key `nama`, tambahkan ke daftarKegiatan, simpan dengan TinyDB, lalu panggil muatKegiatan. Jika tidak valid, tampilkan pesan lewat `tampilkanPesan`.
8. **Praktik 3** — Audit teks dan tampilan: tombol menyebut tindakan, Hint menjelaskan format, Label memberi konteks, pesan error menjelaskan cara memperbaiki. Pastikan teks terbaca dan tidak terpotong. Buat tabel kasus uji dengan kolom ID, kondisi awal, langkah, hasil yang diharapkan, hasil aktual, status, dan catatan.
9. **Rangkai Blocks Lengkap** — `Screen1.Initialize` → `TinyDB1.GetValue("latihanKegiatan", list kosong)` → set global daftarKegiatan → call `muatKegiatan`. Procedure `muatKegiatan` → buat list nama kosong → untuk setiap Dictionary di daftarKegiatan, tambahkan value key `nama` → set `ListView_Kegiatan.Elements` → perbarui status kosong/jumlah. Procedure result `validasiKegiatan(nama)` → cek hasil trim tidak kosong dan tidak ada nama sama. Procedure `simpanKegiatan` → `TinyDB1.StoreValue("latihanKegiatan", daftarKegiatan)` → call `muatKegiatan`. `Button_Tambah.Click` → jika valid, buat Dictionary dengan key `nama` → tambah ke daftarKegiatan → call `simpanKegiatan`; jika tidak valid, call `tampilkanPesan`. Jalankan setiap kasus uji satu per satu, catat hasil aktual, perbaiki satu masalah, lalu ulangi kasus terkait dan regresi dasar.
10. **Uji di Android** — Uji ukuran layar berbeda jika tersedia, orientasi, teks panjang, keyboard terbuka, tombol, dan AI2 Companion. Catat perangkat/versi Android serta perbedaan.
11. **Cari dan Perbaiki** — Tombol membingungkan: ubah label menjadi tindakan spesifik. Status hanya dibedakan warna: tambahkan teks/ikon. Prosedur terlalu besar: pecah menurut tanggung jawab. Kasus gagal: simpan langkah reproduksi.
12. **Rangkuman dan Siap Kirim** — Serahkan aplikasi yang lebih rapi, daftar prosedur dan fungsinya, matriks uji terisi, serta catatan masalah yang belum terselesaikan.

### Produk utama: Audit dan Perbaikan Aplikasi
**Perilaku:** Aplikasi katalog lebih mudah dipakai, logika berulang lebih terstruktur, dan hasil pengujian dapat ditelusuri.

**Kriteria selesai:** Minimal tiga prosedur dengan tanggung jawab jelas; tidak ada duplikasi logika penting yang dapat diganti prosedur; label/tombol/Hint konkret; status tidak hanya mengandalkan warna; teks terbaca; matriks uji mencatat kondisi, langkah, hasil harapan, dan hasil aktual; masalah belum selesai dicatat.

**Matriks uji minimum:**
| ID | Kondisi | Hasil yang diharapkan |
|---|---|---|
| T15-01 | Koleksi kosong | Pesan kosong dan tindakan tambah terlihat |
| T15-02 | Masukan wajib kosong | Data tidak disimpan; field yang perlu diperbaiki dijelaskan |
| T15-03 | Data valid | Record tersimpan dan daftar diperbarui |
| T15-04 | Record duplikat | Duplikat ditolak atau dikonfirmasi sesuai aturan |
| T15-05 | Teks sangat panjang | UI tetap terbaca; teks tidak menutupi tombol |
| T15-06 | Tambah beberapa record berturut-turut | ListView tetap sesuai dengan koleksi tersimpan |
| T15-07 | Tutup dan buka ulang | Data lokal tetap tersedia |
| T15-08 | Perangkat tanpa koneksi internet | Fungsi katalog lokal tetap berjalan |
| T15-09 | Layar lebih kecil | Kontrol utama tetap dapat dijangkau |
| T15-10 | Prosedur dipanggil dari dua alur | Hasil konsisten dan tidak menggandakan penyimpanan |

**Troubleshooting:** Hasil tidak konsisten → ulangi dengan data awal sama. Perbaikan memunculkan bug baru → jalankan tes regresi. Teks tidak terbaca → perbaiki ukuran, kontras, dan panjang pesan.

### Bonus Mission
Tambahkan halaman Tentang dan Bantuan yang menjelaskan tujuan aplikasi, tombol utama, arti status, dan cara mengatasi tiga masalah umum.

### Cek Pemahaman (A/B)
**Pertanyaan:** Apa manfaat utama membuat matriks pengujian?
- A. Membuat tampilan otomatis lebih berwarna.
- B. Mencatat kondisi dan hasil agar perilaku aplikasi dapat diperiksa sistematis. **(Benar)**
**Feedback benar:** Tepat! Matriks membantu mengulang tes dan melihat apakah perbaikan berhasil.  
**Feedback salah:** Pengujian bukan sekadar mencoba secara acak. Catat kondisi, langkah, dan hasil.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Tujuan modularisasi adalah…
   A. Memecah logika menjadi prosedur dengan tanggung jawab jelas. **(Benar)** B. Menghapus semua event. C. Mengubah aplikasi menjadi situs web. D. Menghindari pengujian.  
   **Pembahasan:** Prosedur reusable membuat kode lebih mudah dipahami, dipakai ulang, dan diperbaiki.
2. Mengapa status tidak boleh dibedakan hanya dengan warna?
   A. Semua warna selalu sama. B. Warna membuat aplikasi offline. C. Pengguna dapat kesulitan membedakan warna atau menangkap makna tanpa teks. **(Benar)** D. Label tidak dapat menampilkan teks.  
   **Pembahasan:** Teks dan ikon memberi informasi tambahan sehingga status lebih mudah dipahami.
3. Kasus uji yang baik harus mencatat…
   A. Hanya warna latar. B. Kondisi awal, langkah, hasil yang diharapkan, dan hasil aktual. **(Benar)** C. Nama pembuat saja. D. Jumlah gambar.  
   **Pembahasan:** Catatan tersebut membuat tes dapat diulang dan dibandingkan.
4. Apa yang sebaiknya dilakukan setelah memperbaiki bug?
   A. Menghapus semua kasus uji. B. Menganggap semua fitur otomatis benar. C. Mengubah data asli pengguna. D. Mengulang tes terkait dan tes regresi dasar. **(Benar)**  
   **Pembahasan:** Perbaikan dapat memengaruhi bagian lain, sehingga pengujian ulang diperlukan.
5. Label tombol yang paling membantu adalah…
   A. Tekan ini untuk melakukan sesuatu. B. Klik. C. Simpan Kegiatan. **(Benar)** D. Tombol 1.  
   **Pembahasan:** Label spesifik menyebut tindakan yang akan dilakukan pengguna.

**Kunci Topik 15:** A, C, B, D, C.

---

## Topik 16 — Proyek Akhir: Aplikasi Katalog Aktivitas SMP

**Kompetensi:** Mengintegrasikan navigasi multi-screen, prosedur, Dictionary, TinyDB, ListView, pencarian/filter, validasi, dan pengujian. Aplikasi inti harus berjalan tanpa internet.

### Project Brief
- **title:** Aplikasi Katalog Aktivitas SMP
- **description:** Aplikasi katalog aktivitas sekolah fiktif yang memungkinkan pengguna melihat, mencari, menambah, mengubah, dan menghapus kegiatan dari penyimpanan lokal.
- **instructions:** Buat Screen bernama `ScreenBeranda` dan `ScreenDetail`. ScreenBeranda memakai ListView_Aktivitas, TextBox_Cari, Spinner_Kategori, Button_Tambah, Label_Jumlah, dan Label_Status. ScreenDetail memakai TextBox_ID, TextBox_Nama, Spinner_Kategori, TextBox_Deskripsi, TextBox_Durasi, Button_Simpan, Button_Hapus, Button_Batal, Label_Status, dan Notifier1. Gunakan Dictionary dengan field id, nama, kategori, deskripsi, dan durasiMenit; simpan kumpulan record di TinyDB. Button_Tambah membuka form mode baru; pilihan daftar membuka form mode ubah. Sediakan CRUD, pencarian/filter, validasi, prosedur reusable, pesan status, dan matriks uji. Data harus fiktif. API hanya pengayaan opsional.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/

### 12 Learning Nodes
1. **Misi Proyek** — Gabungkan keterampilan Intermediate untuk membuat katalog aktivitas SMP fiktif yang tetap berguna tanpa internet.
2. **Kenali Konsep** — Capstone mengintegrasikan beberapa keterampilan. Struktur data konsisten, tampilan membaca data yang sama, perubahan disimpan, dan pengujian membuktikan alur bekerja.
3. **Kenali Komponen** — Buat Screen bernama persis `ScreenBeranda` dan `ScreenDetail`. ScreenBeranda memakai ListView_Aktivitas, TextBox_Cari, Spinner_Kategori, Button_Tambah, Label_Jumlah, Label_Status, dan TinyDB1. ScreenDetail memakai TextBox_ID, TextBox_Nama, Spinner_Kategori, TextBox_Deskripsi, TextBox_Durasi, Button_Simpan, Button_Hapus, Button_Batal, Label_Status, Notifier1, dan TinyDB1. Web component hanya opsional.
4. **Rancang Tampilan** — Beranda menampilkan daftar, pencarian/filter, jumlah aktivitas, dan tombol tambah. Form/detail menampilkan field, simpan, ubah, hapus untuk record terpilih, batal, serta pesan validasi.
5. **Lihat Contoh Blocks** — Gunakan record konsisten: id unik, nama, kategori, deskripsi, durasiMenit. Buat prosedur muatSemuaAktivitas, validasiAktivitas, simpanAktivitas, cariAktivitas, dan perbaruiTampilan. Gunakan start value/result atau TinyDB sebagai mekanisme lintas-Screen; jangan mengandalkan global variable antar-Screen.
6. **Praktik 1** — Buat `ScreenBeranda` dan `ScreenDetail`. Button_Tambah membuka ScreenDetail dengan start value `NEW`. Saat item dipilih, ambil ID dari record yang dipetakan ke baris ListView, lalu buka ScreenDetail dengan ID tersebut. ScreenDetail membaca nilai melalui `get start value`; `NEW` berarti form kosong, sedangkan ID lain berarti memuat record yang cocok.
7. **Praktik 2** — Buat data awal fiktif jika TinyDB belum memiliki koleksi. Tampilkan daftar dari List of Dictionaries melalui ListView_Aktivitas.Elements. Buat `hasilAktivitas` untuk data yang sedang ditampilkan dan pertahankan urutan pemetaan baris ListView ke record; jangan menganggap SelectionIndex sebagai ID permanen.
8. **Praktik 3** — Implementasikan tambah, lihat, ubah, dan hapus. Pada mode `NEW`, kosongkan form dan sembunyikan Button_Hapus; validasi semua field dan pastikan ID belum dipakai. Pada mode ubah, ID tetap dan set TextBox_ID.Enabled ke false; validasi field lain. Button_Simpan menambah atau mengganti record berdasarkan mode. Button_Hapus meminta konfirmasi melalui `Notifier1.ShowChooseDialog("Hapus aktivitas ini?", "Konfirmasi", "Ya", "Tidak", true)` dan hanya menghapus record dengan ID terpilih jika pilihan pada `Notifier1.AfterChoosing(choice)` adalah `Ya`. Simpan ke TinyDB sebelum menutup Screen atau memperbarui tampilan.
9. **Rangkai Blocks Lengkap** — `ScreenBeranda.Initialize` → `TinyDB1.GetValue` → jika belum ada data, buat seed list fiktif dan simpan → call `muatSemuaAktivitas` → call `perbaruiTampilan`. `Button_Tambah.Click` → buka ScreenDetail dengan start value `NEW`. `ListView_Aktivitas.AfterPicking` → ambil record dari `hasilAktivitas` memakai SelectionIndex → kirim key `id` ke ScreenDetail. `ScreenDetail.Initialize` → baca start value; jika `NEW`, siapkan form kosong; selain itu cari record berdasarkan ID, isi field, dan kunci TextBox_ID. `Button_Simpan.Click` → validasi → tambah record baru atau ganti record lama berdasarkan ID → StoreValue → close screen with value `updated`. `Button_Hapus.Click` → `Notifier1.ShowChooseDialog("Hapus aktivitas ini?", "Konfirmasi", "Ya", "Tidak", true)`; pada `Notifier1.AfterChoosing(choice)`, jika choice = `Ya`, hapus record berdasarkan ID → StoreValue → close screen with value `updated`. `Button_Batal.Click` → close screen. `ScreenBeranda.OtherScreenClosed` → jika result `updated`, muat ulang data dan tampilan. Sediakan keadaan kosong dan cegah indeks pilihan di luar rentang.
10. **Uji di Android** — Jalankan matriks uji pada AI2 Companion. Jika perangkat dan waktu memungkinkan, build APK dan ulangi uji simpan, restart, navigasi, dan tampilan. Catat hasil aktual.
11. **Cari dan Perbaiki** — Daftar tidak berubah: panggil ulang prosedur tampilan. Data salah setelah kembali: periksa ID yang dikirim dan sumber data. Data hilang: pastikan StoreValue sebelum navigasi. Record terhapus salah: periksa pemetaan SelectionIndex dan record terpilih.
12. **Rangkuman dan Siap Kirim** — Presentasikan aplikasi, jelaskan struktur record, tunjukkan CRUD dan pencarian/filter, lalu serahkan matriks uji dan batasan yang masih ada.

### Produk utama: Aplikasi Katalog Aktivitas SMP
**Perilaku:** Pengguna mengelola katalog aktivitas fiktif secara lokal. Aplikasi dapat dibuka kembali tanpa kehilangan data dan tidak memerlukan koneksi untuk fungsi inti.

**Struktur data minimum:** id (kode unik), nama (nama aktivitas fiktif), kategori, deskripsi singkat, dan durasiMenit (angka masuk akal).

**Fitur wajib:**
1. Minimal dua Screen dengan navigasi dan data terpilih yang benar.
2. Data awal contoh yang seluruhnya fiktif.
3. Daftar dinamis dari List of Dictionaries.
4. Tambah, lihat, ubah, dan hapus record.
5. Pencarian atau filter dari sumber data utama, bukan hasil filter sebelumnya.
6. Validasi field wajib, angka/rentang durasi, dan ID duplikat.
7. Penyimpanan TinyDB dan pemuatan ulang setelah restart.
8. Minimal tiga prosedur reusable dengan fungsi jelas.
9. Pesan keadaan kosong, berhasil, gagal, dan konfirmasi hapus.
10. Matriks uji serta catatan hasil aktual.

**Matriks penerimaan capstone:**
| ID | Skenario | Kriteria lulus |
|---|---|---|
| CAP-01 | Pertama kali dibuka | Data contoh atau keadaan kosong yang jelas tampil |
| CAP-02 | Tambah record valid | Record baru muncul dan tersimpan |
| CAP-03 | Field wajib kosong | Penyimpanan ditolak dengan pesan membantu |
| CAP-04 | Durasi bukan angka/di luar rentang | Penyimpanan ditolak |
| CAP-05 | ID duplikat | Record duplikat tidak ditambahkan |
| CAP-06 | Buka detail dari daftar | Detail sesuai record terpilih |
| CAP-07 | Ubah record | Perubahan tersimpan dan daftar diperbarui |
| CAP-08 | Hapus record | Konfirmasi muncul; hanya record terpilih dihapus |
| CAP-09 | Pencarian/filter | Hasil sesuai kriteria dan dapat kembali ke seluruh data |
| CAP-10 | Tutup/buka ulang | Data lokal tetap tersedia |
| CAP-11 | Koleksi kosong | Pengguna mendapat pesan dan cara menambah data |
| CAP-12 | Navigasi bolak-balik | Data dan pilihan tidak tertukar |
| CAP-13 | Teks panjang | Tampilan tetap terbaca dan kontrol dapat dijangkau |
| CAP-14 | Tanpa internet | Semua fitur inti tetap berjalan |

**Troubleshooting:** Record tertukar → jangan gunakan SelectionIndex sebagai ID permanen; petakan ke record sumber. Hasil filter makin sedikit → selalu filter dari koleksi utama. Data hilang → cek tag TinyDB dan urutan StoreValue. Form tidak konsisten → gunakan prosedur validasi sama untuk tambah dan ubah.

### Bonus Mission
Tambahkan ekspor CSV katalog sesuai pola Topik 14 atau rekomendasi aktivitas berbasis kategori. Bonus bukan syarat CRUD dan penyimpanan lokal selesai.

### Cek Pemahaman (A/B)
**Pertanyaan:** Mengapa aplikasi capstone harus tetap bisa menjalankan fitur inti tanpa API?
- A. Agar aplikasi tidak perlu memiliki tampilan.
- B. Agar katalog tetap dapat digunakan ketika internet tidak tersedia. **(Benar)**
**Feedback benar:** Betul! Penyimpanan lokal membuat fitur inti tetap berjalan walaupun koneksi terputus.  
**Feedback salah:** API boleh menjadi pengayaan, tetapi fungsi utama katalog tidak boleh bergantung pada jaringan.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Data record katalog paling tepat disimpan sebagai…
   A. Satu Label panjang tanpa struktur. B. Dictionary dengan field konsisten. **(Benar)** C. Nama warna saja. D. File gambar.  
   **Pembahasan:** Dictionary menyimpan pasangan key-value sehingga setiap aktivitas memiliki field yang dapat diakses.
2. Mengapa SelectionIndex tidak cocok dijadikan ID permanen?
   A. Karena SelectionIndex selalu teks. B. Karena TinyDB tidak mendukung angka. C. Karena posisi item dapat berubah saat data diurutkan atau difilter. **(Benar)** D. Karena Screen tidak memiliki tombol.  
   **Pembahasan:** Indeks menunjukkan posisi dalam daftar saat itu, bukan identitas record yang stabil.
3. Setelah record berhasil diubah, apa langkah penting agar daftar sesuai data terbaru?
   A. Muat ulang data dan perbarui tampilan daftar. **(Benar)** B. Menutup aplikasi paksa. C. Menghapus seluruh TinyDB. D. Mengubah warna layar.  
   **Pembahasan:** UI perlu membaca sumber data terbaru setelah perubahan disimpan.
4. Fitur inti capstone sebaiknya tetap bekerja tanpa internet karena…
   A. Semua API selalu salah. B. Aplikasi tidak boleh memakai tombol. C. TinyDB hanya bekerja saat online. D. Pengguna tetap dapat mengelola data lokal saat koneksi tidak tersedia. **(Benar)**  
   **Pembahasan:** TinyDB mendukung fungsi inti sehingga API tidak menjadi ketergantungan.
5. Bukti terbaik bahwa capstone siap dipresentasikan adalah…
   A. Hanya screenshot Designer. B. Nama aplikasi menarik. C. Jumlah blok sebanyak mungkin. D. Fitur utama berjalan dan matriks uji mencatat hasil aktual. **(Benar)**  
   **Pembahasan:** Proyek dinilai dari perilaku yang didemonstrasikan dan pengujian yang dapat ditelusuri.

**Kunci Topik 16:** B, C, A, D, D.

---

## Ringkasan audit struktural Batch 4

- Topik: 4/4 (13–16).
- Learning nodes: 48/48 (12 per topik).
- Project Brief empat field: 4/4.
- Produk utama dengan kriteria dan test case: 4/4.
- Bonus Mission: 4/4.
- Cek Pemahaman A/B dan feedback benar/salah: 4/4.
- Refleksi tiga prompt setelah Cek: 4/4.
- Quiz Formal: 20/20 (5 per topik, empat opsi, satu jawaban benar, pembahasan).
- Kunci Quiz Batch 4 berdasarkan penanda (Benar): A=5, B=5, C=5, D=5.
- Batch 4 melengkapi authoring 16 topik dan 192 learning nodes. Final Boss 20 soal telah selesai ditulis dan diaudit pada [dokumen Final Boss](MIT_APP_INVENTOR_INTERMEDIATE_FINAL_BOSS.md).
- CSV memakai blok konversi CSV dan validasi struktur; jangan mengajarkan pemisahan teks hanya dengan koma.
- Accelerometer membutuhkan uji perangkat fisik; sediakan tombol alternatif.
- File Scope dan perilaku Companion/APK harus diuji terpisah.
- Tidak ada pengujian App Inventor Editor, AI2 Companion, Android, atau APK dilakukan; seluruh status runtime tetap **Belum diuji**.

## Catatan teknis dan batas validasi

1. Dokumentasi AccelerometerSensor menjelaskan Available, Enabled, XAccel/YAccel/ZAccel, serta event AccelerationChanged dan Shaking. Nilai sumbu dan arah harus diamati pada perangkat uji; materi menggunakan kalibrasi relatif dan pembatasan gerak. Referensi: https://ai2.appinventor.mit.edu/reference/components/sensors.html#AccelerometerSensor
2. Dokumentasi File menjelaskan SaveFile, ReadFrom, AfterFileSaved, dan bahwa lokasi file bergantung pada Scope, Companion/compiled app, serta versi Android. Materi mengutamakan file latihan dalam Assets/private app scope dan mewajibkan verifikasi perangkat. Referensi: https://ai2.appinventor.mit.edu/reference/components/storage.html#File
3. Dokumentasi Storage juga menyediakan DataFile untuk membaca CSV/JSON serta Rows, Columns, dan ColumnNames. SourceFile/ReadFile memproses file secara asinkron; DataFile tidak menyediakan event selesai, sehingga alur harus memastikan data sudah siap sebelum membaca properti hasil. Referensi: https://ai2.appinventor.mit.edu/reference/components/storage.html#DataFile
4. Nama blok CSV resmi pada Blocks adalah `list to csv table` untuk ekspor tabel dan `list from csv table` untuk impor tabel. Blok ekspor mengutip field dengan tanda kutip ganda; jangan menggantinya dengan pemisahan teks berdasarkan koma. Referensi: https://appinventor.mit.edu/explore/ai2/support/blocks/lists.html
5. Semua contoh data harus fiktif. Jangan meminta nama lengkap, nomor telepon, alamat, lokasi presisi, akun, atau foto pribadi siswa.
6. Tidak ada klaim sensor, CSV, izin file, AI2 Companion, Android, atau APK telah diuji. Audit runtime tetap pekerjaan terpisah.
