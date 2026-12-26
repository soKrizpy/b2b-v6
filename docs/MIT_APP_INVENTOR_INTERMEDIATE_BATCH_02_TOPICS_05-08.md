# MIT App Inventor Intermediate — Batch 2 (Topik 5–8)

**Status:** Diimpor ke Supabase sebagai draft pada 2026-12-26 (module 37; topic IDs 264–279). Belum dipublikasikan dan belum tersedia untuk siswa. Pengujian editor/Companion/perangkat tetap belum dilakukan.
**Target:** Siswa SMP kelas 7–9, dengan prasyarat Beginner atau kemampuan setara.
**Cakupan:** 4 topik, 48 learning nodes, 4 Project Brief, 4 produk utama, 4 Bonus Mission, 4 Cek Pemahaman, 4 Refleksi, dan 20 Quiz Formal.

## Standar batch
- Tepat 12 learning nodes per topik; praktik menghasilkan aplikasi yang dapat dijalankan.
- Data latihan sepenuhnya fiktif. Jangan meminta nama lengkap, nomor telepon, alamat, atau data pribadi siswa.
- Topik 5–8 memakai konsep List, Dictionary, TinyDB, procedure, dan multi-Screen dari Batch 1; jangan mengulang pengajaran dasar.
- Nama komponen, variabel, tag, prosedur, dan field harus konsisten antara Designer, praktik, contoh Blocks, dan uji.
- Cek Pemahaman tepat dua opsi A/B, satu jawaban benar, feedback benar/salah; Refleksi hanya setelah Cek.
- Quiz Formal lima soal/topik, empat opsi, satu kunci, dan pembahasan per soal.
- Distribusi kunci Quiz Batch 2: A=5, B=5, C=5, D=5.
- Static authoring bukan bukti runtime. Tandai uji editor, AI2 Companion, dan perangkat Android sebagai **Belum diuji** sampai benar-benar dijalankan.

---

## Topik 5 — ListView Dinamis dan Halaman Detail

**Kompetensi:** Mengubah koleksi Dictionary menjadi daftar pilihan, menampilkan data yang dipilih, dan menjaga indeks pilihan tetap sesuai dengan record.

### Project Brief
- **title:** Katalog Klub dan Ekstrakurikuler Fiktif
- **description:** Aplikasi katalog yang menampilkan daftar klub dari koleksi data. Saat pengguna memilih klub, panel detail menampilkan deskripsi, jadwal simulasi, dan lokasi fiktif.
- **instructions:** Buat data awal berisi sedikitnya empat klub fiktif. Setiap klub adalah Dictionary dengan key `nama`, `deskripsi`, `jadwal`, dan `lokasi`. Simpan kumpulan record dalam List global `daftarKlub`. Isi ListView_Klub.Elements dengan nama klub. Saat pilihan berubah, gunakan SelectionIndex untuk mengambil Dictionary yang benar dan tampilkan detailnya. Sediakan tombol Muat Ulang untuk membangun ulang daftar setelah data berubah. Data sekolah dan jadwal harus fiktif.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/components/userinterface.html#ListView

### 12 Learning Nodes
1. **Misi Proyek:** Buat katalog klub sekolah fiktif. Daftar nama klub tampil di satu sisi/area, lalu detail klub terpilih muncul pada panel informasi. Pengguna dapat memilih klub lain tanpa membuat ulang seluruh layar.
2. **Kenali Konsep:** ListView menampilkan kumpulan pilihan. Properti Elements berisi daftar teks yang terlihat. SelectionIndex menunjukkan posisi item yang dipilih, dimulai dari 1. Data lengkap tetap disimpan di List berisi Dictionary; ListView hanya menampilkan nama sebagai label pilihan.
3. **Kenali Komponen:** Gunakan ListView_Klub, Label_Nama, Label_Deskripsi, Label_Jadwal, Label_Lokasi, Button_MuatUlang, dan Notifier1. Buat global `daftarKlub` serta global `indeksKlubTerpilih`.
4. **Rancang Tampilan:** Buat project `KatalogKlubSekolah`. Letakkan judul, ListView_Klub, panel detail dengan empat Label, dan tombol Muat Ulang. Atur tinggi ListView agar beberapa item terlihat dan aktifkan tampilan yang mudah dibaca.
5. **Lihat Contoh Blocks:** Isi `daftarKlub` dengan empat Dictionary. Buat procedure `muatDaftarKlub` yang mengumpulkan key “nama” dari setiap Dictionary menjadi List teks, lalu mengatur ListView_Klub.Elements. Pada ListView_Klub.AfterPicking, simpan SelectionIndex dan tampilkan field dari Dictionary pada posisi tersebut.
6. **Praktik 1 — Siapkan Record Klub:** Buat empat Dictionary klub dengan key yang sama: nama, deskripsi, jadwal, lokasi. Masukkan semuanya ke global daftarKlub. Periksa bahwa setiap record memiliki keempat key.
7. **Praktik 2 — Bangun ListView:** Buat procedure `muatDaftarKlub`. Inisialisasi list nama kosong, gunakan for each item in list untuk membaca key “nama” dari setiap record, tambahkan nama ke list nama, lalu set ListView_Klub.Elements. Panggil procedure saat Screen1.Initialize.
8. **Praktik 3 — Tampilkan Detail:** Pada ListView_Klub.AfterPicking, simpan SelectionIndex ke indeksKlubTerpilih. Jika indeks berada dalam rentang 1 sampai panjang daftarKlub, ambil Dictionary pada indeks itu dan atur Label_Nama, Label_Deskripsi, Label_Jadwal, dan Label_Lokasi. Jika belum ada pilihan, tampilkan petunjuk untuk memilih klub.
9. **Rangkai Blocks Lengkap:**
   - initialize global daftarKlub to make a list berisi empat Dictionary; initialize global indeksKlubTerpilih to 0.
   - procedure muatDaftarKlub: initialize local listNama to create empty list; for each record in daftarKlub → add items to list (get value for key “nama” in record); set ListView_Klub.Elements to listNama.
   - Screen1.Initialize → call muatDaftarKlub; set Label_Nama.Text ke “Pilih klub untuk melihat detail”; kosongkan Label_Deskripsi, Label_Jadwal, Label_Lokasi.
   - ListView_Klub.AfterPicking → set indeksKlubTerpilih to ListView_Klub.SelectionIndex; if indeks valid, set setiap Label dari Dictionary pada select list item daftarKlub indeksKlubTerpilih; else tampilkan pesan.
   - Button_MuatUlang.Click → call muatDaftarKlub; jika indeksKlubTerpilih lebih besar dari panjang daftarKlub, set indeks ke 0 dan bersihkan panel detail.
   - Gunakan nama key yang sama persis pada semua Dictionary dan blok get value for key.
10. **Uji di Android:** Pastikan empat nama klub muncul. Pilih item pertama, kedua, dan terakhir; semua detail harus cocok. Muat ulang daftar dan pilih item lain. Uji kondisi daftar kosong dengan mengosongkan data contoh sementara; aplikasi harus menampilkan petunjuk, bukan error.
11. **Cari dan Perbaiki:** Nama tampil tetapi detail kosong: cocokkan key “nama”, “deskripsi”, “jadwal”, “lokasi”. Detail klub tertukar: pastikan SelectionIndex dipakai untuk mengambil record dari daftar yang urutannya sama dengan Elements. Item tidak muncul: panggil muatDaftarKlub setelah data diubah. Error saat belum memilih: periksa indeks 0 sebelum select list item.
12. **Rangkuman dan Siap Kirim:** Kamu sudah membangun ListView dari data terstruktur dan menampilkan detail berdasarkan pilihan. Kirim screenshot katalog, panel detail, Dictionary contoh, dan hasil uji minimal tiga pilihan.

### Susunan Blocks acuan
- `daftarKlub` adalah List berisi Dictionary; urutan record sama dengan urutan label ListView.
- `muatDaftarKlub` membangun List teks dari key “nama” dan mengatur ListView_Klub.Elements.
- `ListView_Klub.AfterPicking` membaca SelectionIndex, memeriksa batas indeks, lalu mengambil record dan field detail.
- Jangan mengambil item pada indeks 0; SelectionIndex yang valid dimulai dari 1.

### Produk, Uji, dan Diagnosis
**Produk:** Katalog Klub dan Ekstrakurikuler Fiktif.
- Uji 1: empat nama klub muncul di ListView.
- Uji 2: memilih setiap item menampilkan detail record yang cocok.
- Uji 3: item pertama dan terakhir dapat dipilih tanpa salah indeks.
- Uji 4: daftar kosong menampilkan petunjuk yang sesuai.
- Uji 5: setelah data contoh diubah dan daftar dimuat ulang, label mengikuti data terbaru.
**Kesalahan umum:** urutan Elements berbeda dari urutan daftar record, key Dictionary tidak konsisten, atau indeks 0 dipakai untuk mengambil item.

### Misi Bonus
Tambahkan kategori klub sebagai key “kategori”. Buat dua tombol filter kategori dan tampilkan hanya klub yang sesuai. Pastikan pilihan yang sudah tidak ada di hasil filter dibersihkan dari panel detail.

### Cek Pemahaman (A/B)
Mengapa SelectionIndex harus diperiksa sebelum mengambil item dari daftar?
- A. Karena indeks valid ListView dimulai dari 1 dan pilihan bisa belum ada. **(Benar)**
- B. Karena ListView selalu menghapus item pertama.
**Umpan balik benar:** Tepat! Periksa indeks agar aplikasi tidak mengambil posisi 0 atau posisi di luar jumlah record.
**Umpan balik salah:** SelectionIndex dapat bernilai 0 ketika belum ada pilihan. List memakai indeks mulai dari 1, jadi periksa batasnya terlebih dahulu.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Fungsi utama ListView pada proyek ini adalah…
A. Mengubah Dictionary menjadi database online. B. Menghapus semua record. C. Membuat Screen otomatis. D. Menampilkan daftar pilihan dari kumpulan teks. **(Benar)**
   **Pembahasan:** ListView menampilkan pilihan yang berasal dari Elements; data detail tetap disimpan pada koleksi record.
2. Properti yang berisi daftar teks untuk ditampilkan ListView adalah…
A. Elements. **(Benar)** B. Width. C. Selection. D. BackgroundColor.
   **Pembahasan:** Elements berisi kumpulan teks yang menjadi item pilihan ListView.
3. SelectionIndex yang valid untuk item pertama adalah…
   A. 0. B. -1. C. 2. D. 1. **(Benar)**
   **Pembahasan:** Indeks List dan SelectionIndex dimulai dari 1; nilai 0 menandakan belum ada item terpilih.
4. Mengapa urutan daftar record harus sama dengan urutan Elements?
   A. Agar SelectionIndex menunjuk Dictionary yang benar. **(Benar)** B. Agar warna ListView berubah. C. Agar aplikasi dapat offline. D. Agar TinyDB menghapus tag.
   **Pembahasan:** SelectionIndex digunakan untuk mengambil record pada posisi yang sama dengan label yang dipilih.
5. Kapan procedure muatDaftarKlub perlu dipanggil kembali?
   A. Hanya ketika aplikasi dihapus. B. Saat warna layar berubah. C. Setelah data klub ditambah atau diubah. **(Benar)** D. Setiap kali tombol volume ditekan.
   **Pembahasan:** ListView perlu dibangun ulang ketika sumber datanya berubah agar pilihan yang terlihat tetap sesuai.

**Kunci Topik 5:** D, A, D, A, C.

---

## Topik 6 — Pencarian, Filter, dan Pengurutan

**Kompetensi:** Mencari teks pada kumpulan record, menyaring berdasarkan kategori, dan mengurutkan hasil tanpa merusak koleksi sumber.

### Project Brief
- **title:** Pencari Koleksi Buku
- **description:** Aplikasi pencarian buku fiktif yang dapat mencari judul, memfilter kategori, dan mengurutkan hasil berdasarkan judul.
- **instructions:** Buat sedikitnya enam record buku sebagai Dictionary dengan key `judul`, `penulis`, dan `kategori`. Simpan sumber pada global `semuaBuku`. Buat TextBox_Cari, Spinner_Kategori, ListView_Hasil, Button_Cari, Button_Reset, dan Label_Status. Pencarian judul tidak membedakan huruf besar/kecil. Filter kategori dan pencarian harus dapat dipakai bersamaan. Hasil ditampilkan di ListView_Hasil; jangan menghapus record dari semuaBuku saat filter digunakan. Data buku dan penulis harus fiktif.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/blocks/lists.html

### 12 Learning Nodes
1. **Misi Proyek:** Buat aplikasi yang membantu menemukan buku dari katalog fiktif. Pengguna mengetik kata, memilih kategori, lalu melihat hasil yang cocok. Tombol Reset mengembalikan seluruh katalog.
2. **Kenali Konsep:** Pencarian mencocokkan kata dengan teks. Filter memilih record yang memenuhi syarat tertentu. Pengurutan mengubah urutan tampilan. Simpan data asli di semuaBuku dan bangun list hasil baru agar pencarian berikutnya selalu dimulai dari sumber lengkap.
3. **Kenali Komponen:** Gunakan TextBox_Cari, Spinner_Kategori, ListView_Hasil, Button_Cari, Button_Reset, Label_Status, dan Notifier1. Buat global semuaBuku, hasilBuku, dan namaHasil.
4. **Rancang Tampilan:** Buat project `PencariKoleksiBuku`. Letakkan input pencarian, Spinner kategori dengan pilihan “Semua”, “Sains”, “Seni”, “Cerita”, tombol Cari dan Reset, ListView hasil, serta Label_Status.
5. **Lihat Contoh Blocks:** Buat procedure `bangunHasil` yang mengosongkan hasilBuku dan namaHasil, lalu memeriksa setiap record di semuaBuku. Ambil judul dan kategori. Record dimasukkan jika judul mengandung kata cari dan kategori cocok atau filter “Semua”. Gunakan operasi teks lowercase untuk pencarian tanpa membedakan kapital. Setelah loop, urutkan namaHasil secara alfabetis dan atur ListView_Hasil.Elements.
6. **Praktik 1 — Buat Dataset:** Buat enam Dictionary buku dengan key judul, penulis, kategori. Masukkan semuanya ke semuaBuku. Pastikan setiap kategori sesuai salah satu pilihan Spinner.
7. **Praktik 2 — Buat Pencarian Judul:** Pada Button_Cari.Click, baca TextBox_Cari.Text dan ubah ke lowercase. Buat procedure bangunHasil yang memeriksa apakah teks pencarian kosong atau terdapat pada judul yang juga diubah ke lowercase. Record yang cocok ditambahkan ke hasilBuku.
8. **Praktik 3 — Gabungkan Filter dan Urutkan:** Baca Spinner_Kategori.Selection. Record hanya masuk jika syarat judul dan kategori sama-sama cocok. Bangun namaHasil dari judul record hasil, urutkan namaHasil menaik, lalu atur ListView_Hasil.Elements. Jika hasil kosong, tampilkan “Tidak ada buku yang cocok”.
9. **Rangkai Blocks Lengkap:**
   - initialize global semuaBuku to list enam Dictionary; initialize global hasilBuku dan namaHasil to empty list.
   - Button_Cari.Click → call bangunHasil.
   - procedure bangunHasil: set hasilBuku dan namaHasil ke empty list; set kataCari ke downcase(TextBox_Cari.Text); set kategoriDipilih ke Spinner_Kategori.Selection.
   - for each record in semuaBuku: set judulKecil ke downcase(get value for key “judul” in record); set kategoriRecord ke get value for key “kategori” in record.
   - set cocokJudul ke (kataCari = empty text) OR (kataCari ditemukan dalam judulKecil); set cocokKategori ke (kategoriDipilih = “Semua”) OR (kategoriDipilih = kategoriRecord).
   - if cocokJudul AND cocokKategori → add record to hasilBuku; add judul asli to namaHasil.
   - sort list namaHasil in ascending order; set ListView_Hasil.Elements to namaHasil.
   - if length of hasilBuku = 0 → set Label_Status.Text “Tidak ada buku yang cocok”; else tampilkan jumlah hasil.
   - Button_Reset.Click → kosongkan TextBox_Cari, pilih kategori “Semua”, lalu call bangunHasil.
   Catatan: urutan namaHasil perlu konsisten dengan hasilBuku jika hasil pilihan akan dipakai untuk membuka detail. Untuk proyek ini ListView menampilkan hasil; detail lanjutan tidak diwajibkan.
10. **Uji di Android:** Cari kata “sains”; hasil harus mencakup judul yang mengandung kata tersebut tanpa memedulikan kapital. Pilih kategori Seni tanpa kata pencarian; semua buku Seni muncul. Gabungkan kata “bintang” dan kategori Sains; hanya record yang memenuhi keduanya muncul. Uji kata yang tidak ada dan tombol Reset.
11. **Cari dan Perbaiki:** Hasil pencarian berikutnya kehilangan buku: pastikan loop selalu membaca semuaBuku, bukan hasilBuku. Filter tidak bekerja bersama pencarian: periksa operator AND antara cocokJudul dan cocokKategori. Kapital membuat hasil hilang: gunakan downcase pada input dan judul. Urutan nama tidak cocok dengan record: urutkan pasangan/record dengan prosedur pembanding yang konsisten, atau jangan gunakan indeks hasil untuk detail.
12. **Rangkuman dan Siap Kirim:** Kamu telah membuat pencarian tanpa membedakan kapital, filter kategori, dan hasil urut. Kirim screenshot tiga skenario pencarian, filter, serta hasil kosong.

### Susunan Blocks acuan
- Semua pencarian membaca sumber tetap `semuaBuku`; hasil selalu dibangun ulang.
- `cocokJudul` dan `cocokKategori` digabung dengan AND.
- “Semua” berarti kategori tidak membatasi hasil.
- Jangan mengurutkan hanya nama jika indeks hasil juga digunakan untuk mengambil record. Untuk proyek ini hasil detail tidak bergantung pada indeks nama yang telah diurutkan.

### Produk, Uji, dan Diagnosis
**Produk:** Pencari Koleksi Buku.
- Uji 1: pencarian kata cocok tanpa membedakan kapital.
- Uji 2: filter tiap kategori menampilkan record yang benar.
- Uji 3: pencarian dan filter aktif bersamaan.
- Uji 4: kata yang tidak ditemukan menampilkan pesan hasil kosong.
- Uji 5: Reset mengembalikan seluruh buku.
**Kesalahan umum:** mencari pada list hasil yang sudah terfilter, memakai OR saat kedua syarat harus terpenuhi, atau mengurutkan label tanpa mempertahankan hubungan ke record.

### Misi Bonus
Tambahkan Spinner untuk mengurutkan berdasarkan judul menaik atau menurun. Jika ingin memilih detail berdasarkan indeks, urutkan List record beserta labelnya dengan prosedur pembanding yang sama, bukan mengurutkan label secara terpisah.

### Cek Pemahaman (A/B)
Mengapa setiap pencarian sebaiknya dimulai lagi dari semuaBuku?
- A. Agar data sumber tetap utuh dan hasil filter sebelumnya tidak membatasi pencarian baru. **(Benar)**
- B. Agar aplikasi menghapus semua buku setelah dicari.
**Umpan balik benar:** Betul! semuaBuku adalah sumber lengkap. hasilBuku hanya salinan hasil yang cocok untuk pencarian saat ini.
**Umpan balik salah:** Jika pencarian berikutnya memakai hasil sebelumnya, buku yang tersaring tadi tidak dapat muncul kembali. Mulailah dari semuaBuku.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Mengapa pencarian dimulai dari semuaBuku?
A. Agar ListView tidak bisa dipilih. B. Agar Screen bertambah. C. Agar TinyDB terhapus. D. Agar data sumber tetap lengkap untuk pencarian berikutnya. **(Benar)**
   **Pembahasan:** List sumber tidak diubah oleh filter, sehingga setiap pencarian baru dapat memeriksa seluruh record.
2. Jika judul harus mengandung kata pencarian dan kategori juga harus sesuai, operator logika yang tepat adalah…
A. OR. B. NOT. C. AND. **(Benar)** D. XOR.
   **Pembahasan:** Kedua syarat harus benar bersamaan agar record masuk ke hasil.
3. Apa manfaat mengubah input dan judul menjadi lowercase sebelum dibandingkan?
A. ListView otomatis mengurutkan data. B. Semua judul menjadi kosong. C. Pencarian tidak membedakan huruf besar dan kecil. **(Benar)** D. Kategori berubah.
   **Pembahasan:** Menyamakan kapitalisasi membuat “Sains” dan “sains” dapat dicocokkan.
4. Apa arti pilihan kategori “Semua”?
A. Hanya buku pertama. B. Tidak membatasi hasil berdasarkan kategori. **(Benar)** C. Menampilkan pesan error. D. Menghapus kategori.
   **Pembahasan:** Filter kategori dilewati ketika pengguna memilih “Semua”; pencarian judul tetap dapat berlaku.
5. Mengapa hasil pencarian sebaiknya disimpan pada list terpisah?
   A. Agar semuaBuku otomatis hilang. B. Agar data sumber tetap utuh dan hasil saat ini dapat dibangun ulang. **(Benar)** C. Agar tidak perlu memeriksa syarat. D. Agar aplikasi selalu online.
   **Pembahasan:** Memisahkan sumber dan hasil mencegah filter lama menghilangkan record dari pencarian berikutnya.

**Kunci Topik 6:** D, C, C, B, B.

---

## Topik 7 — Form Cerdas dan Validasi Data

**Kompetensi:** Memeriksa input kosong, format dan rentang nilai, mendeteksi duplikasi, serta memberi feedback sebelum menyimpan record.

### Project Brief
- **title:** Form Pendaftaran Kegiatan Simulasi
- **description:** Aplikasi latihan pendaftaran peserta fiktif ke kegiatan sekolah. Form memeriksa kelengkapan dan kewajaran input serta mencegah kode peserta ganda.
- **instructions:** Buat form dengan TextBox_Kode, TextBox_NamaPanggilan, Spinner_Kegiatan, TextBox_Usia, Button_Daftar, ListView_Peserta, dan Label_Status. Data hanya simulasi; gunakan kode seperti P001 dan nama panggilan rekaan, bukan identitas asli. Validasi kode dan nama tidak kosong, kegiatan sudah dipilih, usia berupa angka dalam rentang latihan 12–18, dan kode belum ada pada daftar. Jika semua valid, buat Dictionary dan simpan ke TinyDB dengan tag `pesertaSimulasi`. Tampilkan status yang jelas untuk setiap kegagalan.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/components/userinterface.html#TextBox

### 12 Learning Nodes
1. **Misi Proyek:** Buat form pendaftaran simulasi yang tidak langsung menyimpan semua input. Aplikasi harus memeriksa data terlebih dahulu, memberi tahu bagian yang perlu diperbaiki, dan hanya menyimpan record yang valid.
2. **Kenali Konsep:** Validasi adalah pemeriksaan sebelum data dipakai. Periksa berurutan: field kosong, pilihan, format angka, rentang, lalu duplikasi. Jangan mengandalkan NumbersOnly saja; properti itu membantu keyboard, tetapi Blocks tetap perlu memeriksa input.
3. **Kenali Komponen:** Gunakan TextBox_Kode, TextBox_NamaPanggilan, Spinner_Kegiatan, TextBox_Usia, Button_Daftar, ListView_Peserta, Label_Status, Notifier1, dan TinyDB1. Buat global daftarPeserta.
4. **Rancang Tampilan:** Buat project `PendaftaranKegiatanSimulasi`. Setiap TextBox memiliki Hint yang jelas. Spinner_Kegiatan berisi “Pilih kegiatan”, “Klub Sains”, “Klub Seni”, “Klub Olahraga”. Atur TextBox_Usia.NumbersOnly sebagai bantuan input; tetap validasi dengan Blocks.
5. **Lihat Contoh Blocks:** Button_Daftar.Click memanggil procedure `validasiDanDaftar`. Procedure memeriksa field satu per satu. Jika ada masalah, set Label_Status.Text dan hentikan alur simpan. Jika semua lolos, buat Dictionary, tambahkan ke daftarPeserta, simpan ke TinyDB, dan bangun ulang ListView.
6. **Praktik 1 — Periksa Kelengkapan:** Buat procedure `validasiDanDaftar`. Periksa kode dan nama panggilan setelah trim; periksa Spinner_Kegiatan.Selection bukan “Pilih kegiatan”. Jika kosong, tampilkan pesan yang menyebut field yang perlu dilengkapi.
7. **Praktik 2 — Periksa Format dan Rentang:** Pastikan TextBox_Usia.Text dapat dikonversi menjadi angka. Setelah dipastikan tidak kosong dan numerik, periksa usia antara 12 dan 18. Jika di luar rentang, tampilkan pesan. Jangan mengonversi teks kosong sebelum memeriksanya.
8. **Praktik 3 — Cegah Kode Ganda dan Simpan:** Telusuri daftarPeserta dan bandingkan key “kode” dengan kode input. Jika sudah ada, tolak pendaftaran. Jika belum ada, buat Dictionary dengan key kode, namaPanggilan, kegiatan, usia; tambahkan ke daftar, TinyDB.StoreValue dengan tag pesertaSimulasi, lalu perbarui ListView.
9. **Rangkai Blocks Lengkap:**
   - Screen1.Initialize → set daftarPeserta to TinyDB1.GetValue(tag “pesertaSimulasi”, valueIfTagNotThere empty list); call tampilkanPeserta.
   - Button_Daftar.Click → call validasiDanDaftar.
   - procedure validasiDanDaftar: set kodeBersih dan namaBersih menggunakan trim; jika kode kosong → status “Isi kode peserta”; else jika nama kosong → “Isi nama panggilan”; else jika Spinner_Kegiatan.Selection = “Pilih kegiatan” → “Pilih kegiatan”; else jika usia kosong atau bukan angka → “Isi usia dengan angka”; else jika usia < 12 OR usia > 18 → “Usia latihan harus 12–18”; else telusuri daftarPeserta untuk mencari kode yang sama.
   - Jika kode ditemukan → status “Kode sudah terdaftar”; jika tidak ditemukan → buat Dictionary (kode, namaPanggilan, kegiatan, usia); add items to list daftarPeserta; TinyDB1.StoreValue(tag “pesertaSimulasi”, value daftarPeserta); call tampilkanPeserta; set Label_Status.Text “Pendaftaran simulasi tersimpan”.
   - procedure tampilkanPeserta → buat list nama/kode untuk ListView_Peserta.Elements berdasarkan daftarPeserta.
   - Setelah berhasil, bersihkan input dan kembalikan Spinner ke “Pilih kegiatan”.
   - Gunakan if/else berurutan agar penyimpanan hanya terjadi ketika seluruh syarat lolos.
10. **Uji di Android:** Uji setiap field kosong satu per satu. Uji kegiatan belum dipilih. Uji usia “abc”, 11, 12, 18, dan 19. Uji kode yang sama dua kali. Hanya data valid dengan kode unik yang boleh muncul di ListView dan tetap ada setelah aplikasi dibuka kembali.
11. **Cari dan Perbaiki:** Data kosong tersimpan: pastikan seluruh pemeriksaan berada sebelum blok StoreValue. Usia salah diterima: periksa urutan cek kosong/numerik sebelum perbandingan. Duplikasi lolos: bandingkan kode bersih dengan key kode pada setiap record. ListView tidak diperbarui: panggil tampilkanPeserta setelah penyimpanan.
12. **Rangkuman dan Siap Kirim:** Kamu telah membuat form dengan validasi bertahap, pengecekan duplikasi, dan penyimpanan lokal. Kirim screenshot form, pesan untuk input salah, daftar data valid, dan bukti kode ganda ditolak.

### Susunan Blocks acuan
- Button_Daftar.Click hanya memanggil validasiDanDaftar.
- Validasi dilakukan berurutan dan semua cabang gagal berhenti sebelum StoreValue.
- Usia baru dikonversi setelah dipastikan tidak kosong dan berupa angka.
- Duplikasi diperiksa terhadap key “kode” pada setiap Dictionary.
- Hanya cabang valid yang membuat record dan menyimpan TinyDB.

### Produk, Uji, dan Diagnosis
**Produk:** Form Pendaftaran Kegiatan Simulasi.
- Uji 1: setiap field wajib yang kosong ditolak.
- Uji 2: kegiatan default “Pilih kegiatan” ditolak.
- Uji 3: usia nonangka, 11, dan 19 ditolak; 12 dan 18 diterima.
- Uji 4: kode peserta yang sama ditolak saat didaftarkan kedua kali.
- Uji 5: record valid muncul dan tetap tersimpan setelah restart.
**Kesalahan umum:** mengonversi teks kosong, hanya mengandalkan NumbersOnly, menyimpan sebelum semua validasi selesai, atau membandingkan nama alih-alih kode unik.

### Misi Bonus
Tambahkan pemeriksaan nama panggilan yang hanya boleh berisi huruf dan spasi. Buat pesan spesifik jika ditemukan angka atau simbol. Jangan meminta nama lengkap atau data identitas nyata.

### Cek Pemahaman (A/B)
Kapan aplikasi boleh menjalankan StoreValue untuk pendaftaran?
- A. Setelah seluruh validasi berhasil dan kode peserta terbukti belum digunakan. **(Benar)**
- B. Begitu tombol Daftar ditekan, apa pun isi form.
**Umpan balik benar:** Betul! Simpan hanya setelah field lengkap, format benar, rentang masuk akal, dan kode tidak duplikat.
**Umpan balik salah:** Tombol Daftar memulai pemeriksaan, bukan langsung menyimpan. Record hanya dibuat jika semua syarat lolos.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Mengapa input kosong harus diperiksa sebelum dikonversi menjadi angka?
A. Agar proses konversi tidak memakai nilai yang belum tersedia. **(Benar)** B. Agar aplikasi membuka Screen. C. Agar ListView berubah warna. D. Agar TinyDB menghapus tag.
   **Pembahasan:** Validasi kosong lebih dulu mencegah perhitungan atau perbandingan memakai masukan yang belum ada.
2. Properti NumbersOnly pada TextBox sebaiknya dianggap sebagai…
   A. Pengganti seluruh validasi. B. Bantuan keyboard, bukan satu-satunya pemeriksaan data. **(Benar)** C. Penyimpanan permanen. D. Pemeriksa kode ganda.
   **Pembahasan:** Pengaturan keyboard membantu input, tetapi data tetap perlu diperiksa di Blocks.
3. Cara yang tepat untuk mencegah kode peserta ganda adalah…
A. Mengubah warna tombol. B. Menghapus daftar sebelum mendaftar. C. Membandingkan kode input dengan key kode pada setiap record. **(Benar)** D. Membandingkan jadwal kegiatan.
   **Pembahasan:** Kode unik dibandingkan dengan kode yang telah tersimpan agar satu kode tidak dipakai dua kali.
4. Jika usia latihan harus 12 sampai 18, nilai yang diterima adalah…
   A. 11. B. 19. C. 20. D. 12 dan 18. **(Benar)**
   **Pembahasan:** Batas 12 dan 18 termasuk rentang yang diperbolehkan; angka di bawah atau di atasnya ditolak.
5. Mengapa blok StoreValue diletakkan setelah seluruh validasi?
   A. Agar hanya record yang memenuhi aturan yang disimpan. **(Benar)** B. Agar input selalu kosong. C. Agar semua data, termasuk yang salah, tersimpan. D. Agar aplikasi memerlukan internet.
   **Pembahasan:** Menyimpan setelah validasi menjaga koleksi tetap berisi record yang lengkap dan sesuai aturan.

**Kunci Topik 7:** A, B, C, D, A.

---

## Topik 8 — State Aplikasi dan Alur Pengguna

**Kompetensi:** Mengelola state terpilih dan data agenda, menjaga tampilan tetap sinkron setelah tambah/ubah/hapus, serta mengatur navigasi antarhalaman.

### Project Brief
- **title:** Dashboard Agenda Belajar
- **description:** Aplikasi agenda belajar fiktif dengan halaman Dashboard, Daftar Agenda, dan Detail Agenda. Pengguna dapat memilih filter status, melihat ringkasan jumlah tugas, dan mengubah status agenda.
- **instructions:** Buat data agenda fiktif sebagai List berisi Dictionary dengan key `id`, `judul`, `mataPelajaran`, `status`, dan `catatan`. Simpan pada TinyDB tag `agendaBelajar`. Kelola global `agendaList`, `filterAktif`, dan `idTerpilih`. Buat Screen1 untuk ringkasan dan navigasi, ScreenAgenda untuk daftar dan filter, serta ScreenDetail untuk mengubah status agenda. Kirim id agenda menggunakan start value dan baca pada Screen tujuan. Setelah perubahan, simpan data dan pastikan ringkasan/daftar dimuat ulang dari sumber terbaru. Semua agenda adalah contoh fiktif.
- **referenceUrl:** https://ai2.appinventor.mit.edu/reference/components/

### 12 Learning Nodes
1. **Misi Proyek:** Buat dashboard agenda yang tetap konsisten saat pengguna berpindah halaman dan mengubah status tugas. Jumlah agenda selesai dan belum selesai harus sesuai dengan isi daftar, bukan angka yang diketik tetap.
2. **Kenali Konsep:** State adalah informasi yang sedang dipakai aplikasi, seperti filter yang dipilih atau id record yang dibuka. UI adalah tampilan yang harus mencerminkan state. Setelah data berubah, simpan sumber data lalu bangun ulang ringkasan dan daftar dari sumber terbaru.
3. **Kenali Komponen:** Screen1 memakai Label_Total, Label_Selesai, Label_BelumSelesai, Button_BukaAgenda. ScreenAgenda memakai ListView_Agenda, Spinner_Filter, Button_Kembali. ScreenDetail memakai Label_Judul, Label_Mapel, Label_Status, Button_TandaiSelesai, Button_Kembali. Setiap Screen juga memiliki TinyDB1 dengan tag yang sama `agendaBelajar`.
4. **Rancang Tampilan:** Buat project `DashboardAgendaBelajar`. Screen1 berisi tiga ringkasan dan tombol buka agenda. ScreenAgenda menampilkan filter “Semua”, “Belum selesai”, “Selesai” serta ListView. ScreenDetail menampilkan detail record dan tombol ubah status. Gunakan warna/label status yang jelas; jangan hanya mengandalkan warna untuk membedakan status.
5. **Lihat Contoh Blocks:** Screen1.Initialize membaca agendaList dari TinyDB dan memanggil `perbaruiDashboard`. ScreenAgenda.Initialize memuat sumber data yang sama dan memanggil `muatDaftarAgenda`. Saat item dipilih, buka ScreenDetail dengan start value berisi id agenda. ScreenDetail mencari record dengan id itu, mengubah status, menyimpan TinyDB, lalu menutup Screen dengan value “updated”.
6. **Praktik 1 — Buat State dan Data Awal:** Buat tiga agenda fiktif dengan id unik seperti A01, A02, A03. Simpan List Dictionary ke TinyDB tag agendaBelajar. Buat variabel global agendaList, filterAktif, dan idTerpilih pada Screen yang membutuhkannya. Karena global antar-Screen tidak otomatis sama, setiap Screen memuat ulang sumber yang sama dari TinyDB.
7. **Praktik 2 — Bangun Dashboard dan Filter:** Buat procedure perbaruiDashboard yang menghitung total, selesai, dan belum selesai dari agendaList. Di ScreenAgenda buat procedure muatDaftarAgenda yang menerapkan Spinner_Filter dan mengisi ListView dari record yang cocok.
8. **Praktik 3 — Kirim ID dan Sinkronkan Perubahan:** Saat ListView_Agenda.AfterPicking, ambil id record yang sesuai dan buka ScreenDetail dengan start value id. ScreenDetail.Initialize membaca id tersebut dan mencari record. Button_TandaiSelesai mengubah status, menyimpan seluruh agendaList ke TinyDB, lalu menutup Screen dengan value “updated”. ScreenAgenda.OtherScreenClosed memuat ulang data jika result = “updated”; Screen1 juga memuat ulang dashboard saat pengguna kembali dari daftar.
9. **Rangkai Blocks Lengkap:**
   - Pada setiap Screen, TinyDB1 memakai tag yang sama “agendaBelajar”; tiap Screen membaca data melalui GetValue pada Initialize.
   - Screen1.Initialize → set agendaList to TinyDB1.GetValue(tag “agendaBelajar”, valueIfTagNotThere seed list); call perbaruiDashboard.
   - procedure perbaruiDashboard → loop agendaList; hitung total, selesai jika status = “Selesai”, belum selesai jika status = “Belum selesai”; set tiga Label ringkasan.
   - Screen1.Button_BukaAgenda.Click → open another screen “ScreenAgenda”.
   - ScreenAgenda.Initialize → muat agendaList dari TinyDB; set filterAktif ke Spinner_Filter.Selection; call muatDaftarAgenda.
   - Spinner_Filter.AfterSelecting → set filterAktif; call muatDaftarAgenda.
   - procedure muatDaftarAgenda → buat list tampilan; loop agendaList; jika filter “Semua” atau status cocok, tambahkan judul ke ListView_Agenda.Elements dan simpan pasangan id dalam list idTampilan pada urutan yang sama.
   - ListView_Agenda.AfterPicking → ambil id dari idTampilan menggunakan SelectionIndex; open another screen with start value “ScreenDetail” dan id tersebut.
   - ScreenDetail.Initialize → set idTerpilih to get start value; muat agendaList dari TinyDB; cari record dengan id sama; tampilkan field.
   - ScreenDetail.Button_TandaiSelesai.Click → ubah key “status” menjadi “Selesai” pada Dictionary yang cocok; replace record di agendaList; TinyDB1.StoreValue(tag “agendaBelajar”, value agendaList); close screen with value “updated”.
   - ScreenAgenda.OtherScreenClosed → jika result = “updated”, muat ulang agendaList dan call muatDaftarAgenda.
   - Saat kembali ke Screen1, muat ulang agendaList dari TinyDB dan panggil perbaruiDashboard agar angka ringkasan tidak basi.
   Perhatikan setiap Screen memiliki variabel dan komponen sendiri; data lintas-Screen dibagikan melalui start value atau TinyDB, bukan dengan mengakses komponen Screen lain.
10. **Uji di Android:** Buka dashboard dan catat angka awal. Masuk daftar, filter “Belum selesai”, buka satu agenda, tandai selesai, lalu kembali. Pastikan agenda berpindah filter dan ringkasan selesai bertambah satu. Buka kembali detail yang sama; status harus tetap “Selesai”. Uji navigasi kembali tanpa perubahan juga.
11. **Cari dan Perbaiki:** Ringkasan tidak berubah: muat ulang dari TinyDB sebelum menghitung. Daftar menampilkan status lama: jalankan muatDaftarAgenda setelah OtherScreenClosed. Detail salah: pastikan idTampilan dan SelectionIndex sejajar. Perubahan hilang: StoreValue harus dijalankan sebelum menutup Screen. Variabel global berbeda antar-Screen: setiap Screen harus memuat sumber dari TinyDB atau menerima nilai secara eksplisit.
12. **Rangkuman dan Siap Kirim:** Kamu telah mengelola state filter, id terpilih, data agenda, dan ringkasan yang dihitung dari sumber. Kirim screenshot tiga Screen, alur perubahan status, dan bukti angka dashboard berubah sesuai data.

### Susunan Blocks acuan
- TinyDB menjadi sumber data bersama; variabel global tetap lokal pada masing-masing Screen.
- ScreenDetail menerima id agenda melalui get start value, mencari record berdasarkan key id, lalu memperbarui status.
- Simpan perubahan dengan StoreValue sebelum close screen with value.
- Screen pemanggil membaca result pada OtherScreenClosed dan memuat ulang data serta UI.
- Ringkasan selalu dihitung ulang dari agendaList; jangan menaikkan angka secara manual tanpa memeriksa record.

### Produk, Uji, dan Diagnosis
**Produk:** Dashboard Agenda Belajar.
- Uji 1: dashboard menghitung total, selesai, dan belum selesai dari seed data.
- Uji 2: filter Semua/Belum selesai/Selesai menampilkan item yang tepat.
- Uji 3: pilih satu agenda; ScreenDetail menampilkan id dan field yang benar.
- Uji 4: tandai agenda selesai; status tersimpan setelah kembali.
- Uji 5: daftar dan dashboard memuat data baru setelah navigasi kembali.
- Uji 6: tutup dan buka ulang aplikasi; status tetap sesuai TinyDB.
**Kesalahan umum:** mengira variabel global dibagi antar-Screen, lupa menyimpan sebelum menutup Screen, atau tidak memuat ulang UI setelah menerima result.

### Misi Bonus
Tambahkan aksi “Kembalikan ke Belum selesai” dan konfirmasi sebelum mengubah status. Setelah perubahan, daftar, filter, dan ringkasan harus diperbarui melalui alur yang sama.

### Cek Pemahaman (A/B)
Mengapa Screen pemanggil perlu memuat ulang data setelah menerima result “updated”?
- A. Karena perubahan pada Screen lain tidak otomatis memperbarui variabel dan tampilan Screen pemanggil. **(Benar)**
- B. Karena TinyDB selalu menghapus semua data ketika Screen ditutup.
**Umpan balik benar:** Betul! Setiap Screen memiliki state dan komponen sendiri. Baca lagi sumber data terbaru, lalu bangun ulang tampilan.
**Umpan balik salah:** Perubahan di ScreenDetail tidak otomatis mengubah variabel global ScreenAgenda atau Screen1. Gunakan result sebagai tanda untuk memuat ulang data.

### Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

### Quiz Formal
1. Apa contoh state pada Dashboard Agenda Belajar?
   A. Nama warna editor. B. Ukuran file APK saja. C. Filter aktif dan id agenda yang dipilih. **(Benar)** D. Nomor versi Android.
   **Pembahasan:** State adalah informasi yang sedang dipakai aplikasi untuk menentukan alur dan tampilan.
2. Mengapa variabel global Screen1 tidak otomatis menjadi variabel global ScreenDetail?
   A. Karena setiap Screen memiliki ruang Blocks dan variabelnya sendiri. **(Benar)** B. Karena TinyDB tidak dapat menyimpan teks. C. Karena ListView tidak memiliki Elements. D. Karena Android tidak mendukung variabel.
   **Pembahasan:** Variabel global berada pada Screen tempat variabel itu dibuat; antar-Screen perlu mengirim nilai atau membaca sumber data bersama.
3. Apa yang sebaiknya dilakukan setelah menerima result “updated”?
   A. Menghapus project. B. Memuat ulang data dan membangun ulang daftar/tampilan. **(Benar)** C. Mengabaikan perubahan. D. Mengubah semua id.
   **Pembahasan:** Pemanggil harus membaca data terbaru agar UI tidak menampilkan state lama.
4. Mengapa perubahan TinyDB disimpan sebelum ScreenDetail ditutup?
   A. Agar tombol kembali berubah warna. B. Agar Screen pemanggil dapat membaca data terbaru setelah kembali. **(Benar)** C. Agar aplikasi membuka browser. D. Agar daftar menjadi alfabetis.
   **Pembahasan:** StoreValue harus selesai sebelum Screen pemanggil memuat ulang sumber data.
5. Cara yang tepat menghitung jumlah agenda selesai adalah…
   A. Menetapkan angka tetap pada Label. B. Menambah satu setiap kali dashboard dibuka. C. Menghitung jumlah tombol. D. Menghitung record yang statusnya “Selesai” dari agendaList. **(Benar)**
   **Pembahasan:** Ringkasan harus berasal dari data aktual, bukan angka tetap atau penambahan manual yang dapat tidak sinkron.

**Kunci Topik 8:** C, A, B, B, D.

---

## Verifikasi struktur Batch 2

- Topik: 4/4 (Topik 5–8).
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

## Catatan teknis untuk revisi atau validasi lanjutan

1. ListView.Elements adalah list teks; data lengkap tetap disimpan pada List berisi Dictionary. SelectionIndex berbasis satu dan harus diperiksa sebelum select list item.
2. Jangan membangun pencarian baru dari hasil filter sebelumnya; selalu mulai dari list sumber.
3. Filter gabungan harus menerapkan syarat dengan AND jika semua kriteria wajib terpenuhi. Pilihan “Semua” melewati syarat kategori.
4. NumbersOnly hanya membantu keyboard; tetap validasi input kosong, numerik, rentang, dan duplikasi di Blocks.
5. TinyDB tag-value dipakai untuk menyimpan koleksi simulasi secara lokal. Jangan gunakan ClearAll untuk membersihkan hanya satu dataset.
6. Variabel global tidak dibagi antar-Screen. Gunakan start value/result atau baca sumber TinyDB yang sama.
7. Setelah perubahan data, simpan dahulu lalu muat ulang daftar/ringkasan agar UI konsisten.
8. Uji filter kosong, indeks tidak valid, data duplikat, restart aplikasi, dan navigasi kembali.
9. Belum ada pengujian langsung di editor MIT App Inventor, perangkat Android, atau APK untuk batch ini.
