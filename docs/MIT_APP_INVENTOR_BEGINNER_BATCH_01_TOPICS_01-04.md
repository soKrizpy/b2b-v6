# MIT App Inventor Beginner — Batch 1 (Topik 1–4)

**Status:** Draft editorial pada branch `preview`; belum diimpor ke database dan belum ditampilkan kepada siswa.  
**Cakupan batch:** 4 topik, 48 learning nodes, 4 Project Brief, 4 produk utama, 4 Misi Bonus, 4 Cek Pemahaman, 4 Refleksi, dan 20 soal Quiz Formal.  
**Target:** Kelas 4–6 SD.

## Standar batch

- Setiap topik memiliki tepat 12 learning nodes.
- Setiap topik menghasilkan satu aplikasi yang dapat diuji melalui MIT AI2 Companion pada HP Android.
- Nama komponen konsisten antara Designer, Blocks, dan instruksi.
- Node 9 berisi susunan Blocks lengkap sebagai rujukan; bukan kode yang ditempel ke App Inventor.
- Quiz Formal memiliki lima soal/topik, empat opsi/soal, satu jawaban benar, dan pembahasan.
- Distribusi kunci batch ini: A=5, B=5, C=5, D=5.
- Satu Cek Pemahaman A/B dan Refleksi tiga prompt per topik.
- Setiap produk utama diselesaikan sebelum Misi Bonus.

---

## Topik 1 — Kenalan dengan MIT App Inventor!

**Kompetensi:** Siswa mengenali area kerja Designer dan Blocks, menambahkan komponen, mengatur properti sederhana, lalu membuat aplikasi panduan interaktif.

### Project Brief
- **title:** Peta Area Kerja Interaktif
- **description:** Aplikasi mini yang mengenalkan bagian utama MIT App Inventor melalui tombol-tombol informasi.
- **instructions:** Buat layar berjudul “Kenalan dengan App Inventor”. Tambahkan empat tombol: Designer, Blocks, Komponen, dan Properti. Saat tombol ditekan, Label informasi menampilkan fungsi bagian tersebut. Uji setiap tombol pada HP Android menggunakan AI2 Companion.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Hari ini kamu membuat Peta Area Kerja Interaktif. Saat tombol Designer ditekan, aplikasi menjelaskan tempat menyusun tampilan. Tombol Blocks menjelaskan tempat menyusun logika.
2. **Kenali Konsep:** App Inventor bekerja dengan dua area utama. Designer dipakai untuk menyusun tampilan aplikasi. Blocks dipakai untuk mengatur apa yang terjadi ketika pengguna menekan tombol atau melakukan tindakan.
3. **Kenali Komponen:** Kenali Palette (daftar komponen), Viewer (pratinjau layar), Components (daftar komponen yang dipakai), Properties (pengaturan komponen), dan tab Blocks. Komponen pertama: Label untuk teks dan Button untuk tombol.
4. **Rancang Tampilan:** Buat project baru bernama `PetaAreaKerja`. Pada Screen1, atur Title menjadi “Peta Area Kerja”. Tambahkan Label_Judul, empat Button (Button_Designer, Button_Blocks, Button_Komponen, Button_Properti), dan Label_Info. Atur teks tombol sesuai namanya.
5. **Lihat Contoh Blocks:** Satu event dimulai dengan blok `when Button_Designer.Click do`. Di dalamnya letakkan `set Label_Info.Text to` lalu isi teks penjelasan. Event tombol lain memakai pola sama, tetapi komponen dan isi pesannya berbeda.
6. **Praktik 1 — Susun Komponen:** Tambahkan komponen sesuai daftar Node 4. Ubah properti Text masing-masing tombol. Atur Label_Info agar teks awalnya berbunyi “Pilih tombol untuk mengenal area kerja.” Pastikan nama komponen di panel Components sama persis.
7. **Praktik 2 — Tombol Designer dan Blocks:** Buka tab Blocks. Buat event Button_Designer.Click untuk menampilkan “Designer digunakan untuk menyusun tampilan aplikasi.” Buat event Button_Blocks.Click untuk menampilkan “Blocks digunakan untuk mengatur tindakan dan logika aplikasi.”
8. **Praktik 3 — Dua Tombol Informasi Lain:** Buat event Button_Komponen.Click untuk menjelaskan komponen dan Button_Properti.Click untuk menjelaskan pengaturan tampilan/perilaku. Tekan keempat tombol bergantian; Label_Info harus berubah mengikuti tombol terakhir.
9. **Rangkai Blocks Lengkap:** Pastikan ada empat event terpisah: Button_Designer.Click → set Label_Info.Text ke penjelasan Designer; Button_Blocks.Click → set Label_Info.Text ke penjelasan Blocks; Button_Komponen.Click → set Label_Info.Text ke penjelasan komponen; Button_Properti.Click → set Label_Info.Text ke penjelasan Properties. Jangan menaruh semua aksi pada satu event.
10. **Uji di Android:** Hubungkan project melalui Connect → AI Companion, lalu pindai QR dengan MIT AI2 Companion. Uji empat tombol. Hasil yang diharapkan: satu tombol menampilkan satu penjelasan yang sesuai; aplikasi tidak perlu dimulai ulang untuk berpindah informasi.
11. **Cari dan Perbaiki:** Jika tombol tidak merespons, periksa apakah event memakai nama komponen yang benar. Jika teks tidak berubah, pastikan blok set Label_Info.Text berada di dalam event tombol. Jika tombol tertukar, cocokkan nama tombol dan isi pesannya.
12. **Rangkuman dan Siap Kirim:** Kamu sudah mengenal Designer, Blocks, Palette, Viewer, Components, dan Properties. Kirim bukti layar aplikasi serta video singkat yang menunjukkan empat tombol bekerja.

### Susunan Blocks acuan
- when Button_Designer.Click do → set Label_Info.Text to “Designer digunakan untuk menyusun tampilan aplikasi.”
- when Button_Blocks.Click do → set Label_Info.Text to “Blocks digunakan untuk mengatur tindakan dan logika aplikasi.”
- when Button_Komponen.Click do → set Label_Info.Text to “Komponen adalah bagian yang dipakai untuk membangun aplikasi.”
- when Button_Properti.Click do → set Label_Info.Text to “Properties digunakan untuk mengatur teks, warna, ukuran, dan sifat komponen.”

### Produk, Uji, dan Diagnosis
**Produk:** Peta Area Kerja Interaktif dengan empat tombol informasi.
- Uji 1: tekan Designer; penjelasan Designer tampil.
- Uji 2: tekan Blocks; penjelasan Blocks menggantikan teks sebelumnya.
- Uji 3: tekan Komponen dan Properti; masing-masing menampilkan penjelasan yang tepat.
- Uji 4: tekan tombol secara acak; aplikasi tetap merespons.
**Kesalahan umum:** nama komponen tidak konsisten; blok diletakkan di luar event; Label_Info salah dipilih; teks tombol tidak sesuai. Periksa satu per satu dan uji ulang.

### Misi Bonus
Tambahkan tombol “Bersihkan” yang mengembalikan Label_Info ke pesan awal. Pastikan tombol ini memiliki event sendiri.

### Cek Pemahaman (A/B)
Di bagian mana kita menyusun tindakan ketika tombol ditekan?
- A. Blocks. **(Benar)**
- B. Properties.
  
**Umpan balik:** Blocks adalah tempat menyusun logika dan event. Designer dipakai untuk membuat tampilan aplikasi.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Area untuk menyusun tampilan aplikasi adalah…  
   A. Designer. **(Benar)**  
   B. Blocks.  
   C. Connect.  
   D. Build.  
   **Pembahasan:** Designer menampilkan layar dan komponen yang dapat disusun serta diatur propertinya.

2. Apa fungsi tab Blocks?  
   A. Mengganti nama project.  
   B. Menyusun logika dan tindakan aplikasi. **(Benar)**  
   C. Mengunduh gambar.  
   D. Mengatur koneksi Wi-Fi.  
   **Pembahasan:** Blocks dipakai untuk menentukan apa yang dilakukan aplikasi saat event terjadi.

3. Komponen yang cocok untuk menampilkan tulisan adalah…  
   A. Camera.  
   B. Clock.  
   C. Label. **(Benar)**  
   D. Canvas.  
   **Pembahasan:** Label menampilkan teks pada layar aplikasi.

4. Panel yang menampilkan daftar komponen dalam layar adalah…  
   A. Viewer.  
   B. Palette.  
   C. Properties.  
   D. Components. **(Benar)**  
   **Pembahasan:** Components memperlihatkan komponen yang sudah ditambahkan ke Screen.

5. Jika ingin mengubah tulisan pada tombol, properti yang diubah adalah…  
   A. Text. **(Benar)**  
   B. Enabled.  
   C. Visible.  
   D. Width.  
   **Pembahasan:** Properti Text menentukan tulisan yang terlihat pada komponen seperti Button dan Label.

**Kunci Topik 1:** A, B, C, D, A.

---

## Topik 2 — Aplikasi Pertamaku: Halo, Dunia!

**Kompetensi:** Siswa membuat aplikasi sederhana yang merespons sentuhan tombol dengan mengubah teks pada Label.

### Project Brief
- **title:** Aplikasi Salam Ceria
- **description:** Aplikasi Android sederhana yang menyapa pengguna ketika tombol ditekan.
- **instructions:** Buat layar dengan judul “Halo, Teman!”. Tampilkan satu Label pesan dan satu Button bertuliskan “Sapa Aku”. Saat tombol ditekan, Label menampilkan sapaan yang ramah. Uji pada HP Android.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat aplikasi yang menyapa pengguna. Ketika tombol disentuh, tulisan pada layar berubah. Ini adalah aplikasi pertamamu yang memiliki interaksi.
2. **Kenali Konsep:** Event adalah kejadian yang memicu tindakan. `Button.Click` berarti pengguna menekan tombol. Blok di dalam event dijalankan setelah tombol ditekan.
3. **Kenali Komponen:** Gunakan Screen1, Label_Judul, Label_Pesan, dan Button_Sapa. Label menampilkan tulisan; Button menerima sentuhan.
4. **Rancang Tampilan:** Buat project `SalamCeria`. Atur Screen1.Title menjadi “Salam Ceria”. Susun Label_Judul dengan teks “Halo, Teman!”, Label_Pesan dengan teks awal “Tekan tombol di bawah.”, dan Button_Sapa dengan teks “Sapa Aku”.
5. **Lihat Contoh Blocks:** Event `when Button_Sapa.Click do` berisi blok `set Label_Pesan.Text to` dengan teks “Hai! Senang bertemu denganmu!”. Event adalah bagian luar; aksi mengubah teks berada di dalamnya.
6. **Praktik 1 — Buat Layar:** Tambahkan dua Label dan satu Button. Atur nama komponen dan teksnya sesuai Node 4. Pastikan Button_Sapa mudah disentuh dan tulisan terbaca.
7. **Praktik 2 — Buat Event Klik:** Pada Blocks, ambil `when Button_Sapa.Click do`. Letakkan `set Label_Pesan.Text to` di dalamnya dan isi teks sapaan. Jangan letakkan blok set di luar event.
8. **Praktik 3 — Buat Sapaan Kedua:** Ubah isi teks menjadi sapaan yang kamu sukai, misalnya “Semangat belajar hari ini!”. Uji lagi. Satu klik harus menampilkan satu pesan baru.
9. **Rangkai Blocks Lengkap:** when Button_Sapa.Click do → set Label_Pesan.Text to “Hai! Senang bertemu denganmu!”. Tidak perlu membuat variabel untuk proyek ini.
10. **Uji di Android:** Jalankan dengan AI2 Companion. Saat aplikasi dibuka, pesan awal terlihat. Setelah Button_Sapa disentuh, pesan berubah menjadi sapaan. Tekan beberapa kali; aplikasi tetap merespons.
11. **Cari dan Perbaiki:** Jika pesan tidak berubah, periksa event Button_Sapa.Click. Jika muncul tulisan di Label yang salah, periksa komponen pada blok set. Jika tombol tidak terlihat, periksa properti Visible dan ukuran komponen.
12. **Rangkuman dan Siap Kirim:** Kamu belajar event klik dan mengubah properti Text melalui Blocks. Kirim screenshot sebelum dan sesudah tombol ditekan serta bukti aplikasi berjalan di HP.

### Susunan Blocks acuan
- when Button_Sapa.Click do
  - set Label_Pesan.Text to “Hai! Senang bertemu denganmu!”

### Produk, Uji, dan Diagnosis
**Produk:** Aplikasi Salam Ceria.
- Uji 1: saat aplikasi dibuka, pesan awal terlihat.
- Uji 2: tekan Sapa Aku; pesan berubah.
- Uji 3: tekan kembali; aplikasi tetap menampilkan pesan dengan benar.
**Kesalahan umum:** nama event salah, blok set berada di luar event, Label yang diubah bukan Label_Pesan, atau teks awal terlalu panjang. Cocokkan komponen dan uji kembali.

### Misi Bonus
Tambahkan Button_Semangat. Saat ditekan, Label_Pesan menampilkan kalimat penyemangat yang berbeda. Kedua tombol harus bekerja sendiri-sendiri.

### Cek Pemahaman (A/B)
Apa yang membuat blok di dalam Button_Sapa.Click dijalankan?
- A. Aplikasi sedang diunduh.
- B. Pengguna menekan Button_Sapa. **(Benar)**

**Umpan balik:** Event Click berjalan ketika pengguna menyentuh tombol. Tanpa event yang tepat, aksi tidak dipicu oleh tombol itu.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Event `Button.Click` terjadi ketika…  
   A. Layar berubah warna.  
   B. Aplikasi ditutup.  
   C. Pengguna menekan tombol. **(Benar)**  
   D. HP diisi daya.  
   **Pembahasan:** Click adalah event yang dipicu oleh sentuhan/klik pada komponen tombol.

2. Komponen untuk menampilkan sapaan adalah…  
   A. Label. **(Benar)**  
   B. Camera.  
   C. Clock.  
   D. TinyDB.  
   **Pembahasan:** Label menampilkan teks yang dapat dibaca pengguna.

3. Blok yang mengubah tulisan Label adalah…  
   A. set Button.Enabled.  
   B. set Label_Pesan.Text. **(Benar)**  
   C. open another screen.  
   D. set Clock.TimerEnabled.  
   **Pembahasan:** Properti Text menentukan tulisan yang ditampilkan Label.

4. Di mana blok pengubah pesan diletakkan agar berjalan saat tombol ditekan?  
   A. Di Palette.  
   B. Di Properties.  
   C. Di luar semua event.  
   D. Di dalam event Button_Sapa.Click. **(Benar)**  
   **Pembahasan:** Aksi yang ingin dijalankan setelah tombol ditekan harus berada di dalam event Click tombol tersebut.

5. Mengapa nama komponen perlu konsisten?  
   A. Agar warna HP berubah.  
   B. Agar aplikasi otomatis online.  
   C. Agar blok mengarah ke komponen yang benar. **(Benar)**  
   D. Agar ukuran APK selalu kecil.  
   **Pembahasan:** Nama yang konsisten membantu siswa memilih komponen yang tepat di Blocks.

**Kunci Topik 2:** C, A, B, D, C.

---

## Topik 3 — Aplikasi Profil Diriku

**Kompetensi:** Siswa mengambil input teks dari TextBox dan menampilkannya pada Label setelah tombol ditekan.

### Project Brief
- **title:** Kartu Profil Digital
- **description:** Aplikasi profil sederhana yang menampilkan nama dan hobi yang diisi pengguna.
- **instructions:** Buat aplikasi dengan dua TextBox untuk nama dan hobi, satu tombol “Tampilkan Profil”, serta Label untuk hasil. Ketika tombol ditekan, aplikasi menampilkan kalimat profil berdasarkan input pengguna. Uji dengan beberapa nama dan hobi.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Kartu Profil Digital. Pengguna mengetik nama dan hobi, lalu aplikasi menampilkan profil singkat.
2. **Kenali Konsep:** TextBox menerima masukan teks dari pengguna. Nilai yang diketik dapat dibaca melalui properti Text. Tombol akan memicu proses mengambil dan menampilkan masukan.
3. **Kenali Komponen:** Gunakan TextBox_Nama, TextBox_Hobi, Button_Tampilkan, dan Label_Hasil. Atur Hint pada TextBox agar pengguna tahu apa yang perlu diketik.
4. **Rancang Tampilan:** Buat project `ProfilDiriku`. Tambahkan Label_Judul, Label_Nama, TextBox_Nama, Label_Hobi, TextBox_Hobi, Button_Tampilkan, dan Label_Hasil. Isi Hint nama “Ketik namamu” dan Hint hobi “Contoh: menggambar”.
5. **Lihat Contoh Blocks:** Event Button_Tampilkan.Click mengambil TextBox_Nama.Text dan TextBox_Hobi.Text. Gunakan blok join untuk menggabungkan teks “Namaku ”, nama, “. Hobiku ”, hobi, dan “.” menjadi satu kalimat.
6. **Praktik 1 — Siapkan Input:** Tambahkan komponen sesuai Node 4. Pastikan kedua TextBox dapat menerima tulisan dan Hint tampil saat kolom kosong.
7. **Praktik 2 — Ambil Nama:** Buat event Button_Tampilkan.Click. Untuk latihan awal, ubah Label_Hasil.Text menjadi gabungan “Halo, ” dan TextBox_Nama.Text. Uji dengan satu nama.
8. **Praktik 3 — Gabungkan Hobi:** Lengkapi blok join agar Label_Hasil menampilkan nama dan hobi. Contoh hasil: “Namaku Rani. Hobiku membaca.” Pastikan semua bagian teks berada dalam urutan yang benar.
9. **Rangkai Blocks Lengkap:** when Button_Tampilkan.Click do → set Label_Hasil.Text to join (“Namaku ”, TextBox_Nama.Text, “. Hobiku ”, TextBox_Hobi.Text, “.”). Jika salah satu input kosong, hasil dapat menjadi kurang lengkap; penanganan input kosong menjadi pemeriksaan tambahan sebelum kirim.
10. **Uji di Android:** Jalankan melalui AI2 Companion. Masukkan nama dan hobi, tekan Tampilkan Profil, lalu cocokkan hasilnya. Uji dengan nama pendek, nama panjang, dan hobi lebih dari satu kata.
11. **Cari dan Perbaiki:** Jika nama tidak muncul, periksa apakah blok mengambil TextBox_Nama.Text. Jika hobi hilang, pastikan TextBox_Hobi.Text masuk ke blok join. Jika urutan kalimat kacau, susun ulang potongan join.
12. **Rangkuman dan Siap Kirim:** Kamu belajar membaca input TextBox dan menggabungkan beberapa teks. Kirim screenshot Designer, Blocks, dan hasil profil di HP.

### Susunan Blocks acuan
- when Button_Tampilkan.Click do
  - set Label_Hasil.Text to join
    - “Namaku ”
    - TextBox_Nama.Text
    - “. Hobiku ”
    - TextBox_Hobi.Text
    - “.”

### Produk, Uji, dan Diagnosis
**Produk:** Kartu Profil Digital.
- Uji 1: isi “Rani” dan “membaca”; hasil sesuai.
- Uji 2: isi nama dan hobi berbeda; hasil ikut berubah.
- Uji 3: isi hobi dengan dua kata; spasi tetap terbaca.
- Uji 4: kosongkan satu input; amati hasil dan diskusikan mengapa input perlu diisi.
**Kesalahan umum:** mengambil Text dari komponen yang salah, potongan join terbalik, atau lupa menambahkan spasi/tanda baca. Periksa isi join dari kiri ke kanan.

### Misi Bonus
Tambahkan TextBox_Kelas dan tampilkan kelas pengguna di akhir profil. Uji dengan dua nilai kelas berbeda.

### Cek Pemahaman (A/B)
Properti apa yang dibaca untuk mengambil tulisan yang diketik pengguna di TextBox?
- A. TextBox.Visible.
- B. TextBox.Text. **(Benar)**

**Umpan balik:** Properti Text berisi tulisan yang dimasukkan pengguna. Hint hanya petunjuk saat kolom belum diisi.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Komponen yang menerima masukan tulisan adalah…  
   A. Label.  
   B. TextBox. **(Benar)**  
   C. Image.  
   D. Canvas.  
   **Pembahasan:** TextBox menyediakan kolom agar pengguna dapat mengetik.

2. Untuk membaca isi yang diketik pengguna, gunakan properti…  
   A. Width.  
   B. Hint.  
   C. Text. **(Benar)**  
   D. Visible.  
   **Pembahasan:** Properti Text menyimpan nilai tulisan yang sedang ada di TextBox.

3. Apa fungsi blok join?  
   A. Menggabungkan beberapa teks menjadi satu. **(Benar)**  
   B. Mengambil foto.  
   C. Memutar suara.  
   D. Menghapus aplikasi.  
   **Pembahasan:** Join menggabungkan beberapa bagian teks sesuai urutannya.

4. Jika hobi tidak tampil pada hasil profil, apa yang sebaiknya diperiksa?  
   A. Warna Screen1.  
   B. Nama project.  
   C. Koneksi Wi-Fi.  
   D. Apakah TextBox_Hobi.Text sudah dimasukkan ke join. **(Benar)**  
   **Pembahasan:** Semua input yang ingin ditampilkan harus menjadi bagian dari teks hasil.

5. Hint pada TextBox berguna untuk…  
   A. Menghitung skor.  
   B. Memberi petunjuk isi kolom. **(Benar)**  
   C. Menyimpan data permanen.  
   D. Mengubah event.  
   **Pembahasan:** Hint memberi contoh atau petunjuk ketika kolom belum diisi.

**Kunci Topik 3:** B, C, A, D, B.

---

## Topik 4 — Kalkulator Mini

**Kompetensi:** Siswa menggunakan blok matematika untuk melakukan empat operasi dasar dan memakai kondisi untuk mencegah pembagian dengan nol.

### Project Brief
- **title:** Kalkulator Empat Operasi
- **description:** Aplikasi kalkulator yang menjumlahkan, mengurangkan, mengalikan, dan membagi dua angka.
- **instructions:** Buat dua kolom angka dan empat tombol operasi. Saat tombol ditekan, aplikasi menghitung hasil dan menampilkannya. Jika pengguna membagi dengan angka nol, tampilkan pesan bahwa pembagian dengan nol tidak dapat dilakukan.
- **referenceUrl:** ""

### 12 Learning Nodes
1. **Misi Proyek:** Buat Kalkulator Mini yang dapat menghitung tambah, kurang, kali, dan bagi. Dua angka dimasukkan pengguna; hasil muncul setelah tombol operasi dipilih.
2. **Kenali Konsep:** Blok matematika melakukan perhitungan. Operator tambah, kurang, kali, dan bagi menerima dua nilai. Kondisi if/else membantu aplikasi memilih tindakan sesuai keadaan, misalnya memeriksa apakah pembagi bernilai nol.
3. **Kenali Komponen:** Gunakan TextBox_Angka1, TextBox_Angka2, Button_Tambah, Button_Kurang, Button_Kali, Button_Bagi, dan Label_Hasil. Atur properti NumbersOnly menjadi true pada kedua TextBox agar keyboard membatasi masukan ke angka. NumbersOnly membatasi masukan keyboard, bukan semua cara mengubah properti Text; karena itu input kosong tetap harus diperiksa di Blocks.
4. **Rancang Tampilan:** Buat project `KalkulatorMini`. Tambahkan judul, dua label petunjuk angka, dua TextBox, empat tombol operasi, dan Label_Hasil. Atur Hint “Angka pertama” dan “Angka kedua”.
5. **Lihat Contoh Blocks:** Pada event Button_Tambah.Click, set Label_Hasil.Text ke hasil blok matematika tambah yang memakai TextBox_Angka1.Text dan TextBox_Angka2.Text sebagai input. App Inventor dapat memakai teks angka pada soket matematika; jika ingin memaksa konversi numerik, tambahkan 0 pada nilai TextBox. Pastikan input kosong diperiksa sebelum operasi.
6. **Praktik 1 — Siapkan Layar:** Tambahkan semua komponen dan beri nama konsisten. Atur Text tombol menjadi “+”, “−”, “×”, dan “÷”. Uji apakah kedua kolom dapat diisi angka.
7. **Praktik 2 — Tambah dan Kurang:** Buat event Button_Tambah.Click dan Button_Kurang.Click. Masing-masing mengambil dua input lalu memakai blok matematika yang sesuai. Tampilkan hasil di Label_Hasil.
8. **Praktik 3 — Kali, Bagi, dan Cek Nol:** Buat event perkalian. Sebelum setiap operasi, periksa apakah kedua TextBox tidak kosong. Jika ada yang kosong, tampilkan “Isi kedua angka terlebih dahulu”. Jika lengkap, hitung hasilnya. Untuk pembagian, periksa nilai TextBox_Angka2 sebelum menghitung. Jika sama dengan 0, tampilkan “Tidak bisa membagi dengan nol”. Jika tidak, tampilkan hasil pembagian.
9. **Rangkai Blocks Lengkap:** Empat event tombol berdiri sendiri. Pada setiap event, periksa lebih dahulu apakah TextBox_Angka1.Text atau TextBox_Angka2.Text kosong. Jika salah satu kosong, tampilkan “Isi kedua angka terlebih dahulu” dan jangan menjalankan operasi. Jika keduanya terisi, gunakan blok matematika dengan TextBox.Text sebagai operand; untuk konversi eksplisit, gunakan blok tambah 0 + TextBox.Text. Tambah: A + B. Kurang: A − B. Kali: A × B. Bagi: periksa B = 0 terlebih dahulu; jika ya tampilkan pesan, jika tidak hitung A ÷ B.
10. **Uji di Android:** Uji 8 + 2 = 10; 8 − 2 = 6; 8 × 2 = 16; 8 ÷ 2 = 4. Uji juga 8 ÷ 0; aplikasi harus menampilkan pesan dan tidak mencoba menampilkan hasil pembagian.
11. **Cari dan Perbaiki:** Jika muncul error bad arguments, periksa input kosong terlebih dahulu. Jika hasil tidak numerik, gunakan pola 0 + TextBox.Text untuk konversi. Jika hasil operasi salah, cocokkan blok operator. Jika pembagian nol tetap dihitung, pastikan pemeriksaan B = 0 berada sebelum blok pembagian pada cabang else.
12. **Rangkuman dan Siap Kirim:** Kamu belajar empat operasi matematika dan kondisi untuk mencegah pembagian dengan nol. Kirim screenshot layar kalkulator, blocks empat tombol, serta tabel hasil pengujian.

### Susunan Blocks acuan
Untuk setiap tombol operasi, gunakan pola pemeriksaan input berikut sebelum menghitung:
- if TextBox_Angka1.Text = "" or TextBox_Angka2.Text = "" → set Label_Hasil.Text to “Isi kedua angka terlebih dahulu” dan jangan lanjutkan operasi.
- else → lanjutkan ke blok matematika.

Rincian event:
- when Button_Tambah.Click do → jika kedua input terisi, set Label_Hasil.Text to (0 + TextBox_Angka1.Text) + (0 + TextBox_Angka2.Text).
- when Button_Kurang.Click do → jika kedua input terisi, set Label_Hasil.Text to (0 + TextBox_Angka1.Text) − (0 + TextBox_Angka2.Text).
- when Button_Kali.Click do → jika kedua input terisi, set Label_Hasil.Text to (0 + TextBox_Angka1.Text) × (0 + TextBox_Angka2.Text).
- when Button_Bagi.Click do → jika kedua input terisi, periksa (0 + TextBox_Angka2.Text) = 0; jika benar tampilkan “Tidak bisa membagi dengan nol”; jika salah set Label_Hasil.Text to (0 + TextBox_Angka1.Text) ÷ (0 + TextBox_Angka2.Text).

**Catatan implementasi:** Angka 0 + TextBox.Text adalah pola konversi eksplisit untuk teks angka menjadi nilai numerik dalam blok matematika. Susun dengan blok Math yang tersedia; notasi di atas menjelaskan hubungan blok, bukan teks yang diketik ke dalam editor.

### Produk, Uji, dan Diagnosis
**Produk:** Kalkulator Empat Operasi.
- Uji 1: 8 + 2 menghasilkan 10.
- Uji 2: 8 − 2 menghasilkan 6.
- Uji 3: 8 × 2 menghasilkan 16.
- Uji 4: 8 ÷ 2 menghasilkan 4.
- Uji 5: 8 ÷ 0 menampilkan pesan peringatan.
- Uji 6: kosongkan salah satu input lalu tekan setiap tombol; pesan pengisian tampil dan tidak ada operasi yang dijalankan.
- Uji 7: ganti angka dengan 12 dan 3; semua operasi ikut berubah.
- Uji 8: coba angka desimal dan bilangan negatif; hasil mengikuti operasi matematika.
**Kesalahan umum:** input dianggap teks, operator tertukar, blok hasil masuk ke event yang salah, atau kondisi pembagi nol diletakkan setelah pembagian. Uji setiap tombol dengan angka kecil yang hasilnya mudah diperiksa.

### Misi Bonus
Tambahkan tombol “Hapus” yang mengosongkan kedua TextBox dan mengembalikan Label_Hasil ke “Hasil akan tampil di sini.” Buat event terpisah untuk tombol tersebut.

### Cek Pemahaman (A/B)
Apa yang harus dilakukan aplikasi jika angka kedua adalah 0 saat pengguna memilih pembagian?
- A. Tetap membagi seperti biasa.
- B. Menampilkan pesan bahwa pembagian dengan nol tidak dapat dilakukan. **(Benar)**

**Umpan balik:** Pembagian dengan nol tidak menghasilkan nilai yang dapat dipakai. Periksa pembagi terlebih dahulu, baru lakukan pembagian jika nilainya bukan nol.

### Refleksi
1. Apa hal baru yang kamu pelajari?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang paling sulit?

### Quiz Formal
1. Blok matematika untuk menjumlahkan dua angka adalah…  
   A. ×  
   B. ÷  
   C. −  
   D. + **(Benar)**  
   **Pembahasan:** Operator + menjumlahkan dua nilai.

2. Jika angka pertama 9 dan angka kedua 3, hasil perkalian adalah…  
   A. 12.  
   B. 27. **(Benar)**  
   C. 6.  
   D. 3.  
   **Pembahasan:** 9 dikali 3 sama dengan 27.

3. Mengapa aplikasi perlu memeriksa pembagi sebelum operasi bagi?  
   A. Agar tombol berubah warna.  
   B. Agar layar menjadi penuh.  
   C. Agar aplikasi tidak melakukan pembagian dengan nol. **(Benar)**  
   D. Agar nama project tersimpan.  
   **Pembahasan:** Kondisi pembagi nol perlu ditangani sebelum menghitung hasil pembagian.

4. Hasil dari 15 − 7 adalah…  
   A. 8. **(Benar)**  
   B. 22.  
   C. 105.  
   D. 2.  
   **Pembahasan:** Pengurangan 15 dengan 7 menghasilkan 8.

5. Jika 20 dibagi 5, hasilnya adalah…  
   A. 25.  
   B. 100.  
   C. 15.  
   D. 4. **(Benar)**  
   **Pembahasan:** 5 × 4 = 20, jadi 20 ÷ 5 = 4.

**Kunci Topik 4:** D, B, C, A, D.

---

## Verifikasi struktur Batch 1

- Topik: 4/4.
- Learning nodes: 48/48 (12 per topik).
- Project Brief empat field: 4/4.
- Produk utama: 4/4.
- Misi Bonus: 4/4.
- Cek Pemahaman A/B: 4/4.
- Refleksi tiga prompt: 4/4.
- Quiz Formal: 20/20 (5 per topik, 4 opsi per soal, pembahasan tersedia).
- Distribusi kunci Quiz: A=5, B=5, C=5, D=5.
- Final Boss modul: belum ditulis; dikerjakan setelah Batch 1–4 selesai.
- Validasi langsung di MIT App Inventor/AI2 Companion dan uji APK: belum dilakukan. Dokumen ini belum boleh dinyatakan sebagai materi runtime final.

## Catatan audit teknis sebelum batch dianggap final

1. Audit statis mengonfirmasi TextBox.Text adalah properti input teks; NumbersOnly membatasi keyboard saja. Karena itu input kosong tetap harus ditangani sebelum operasi.
2. Uji empat operasi kalkulator pada AI2 Companion, termasuk pembagi nol, input kosong, desimal, dan bilangan negatif.
3. Pastikan susunan komponen dan event berjalan di perangkat Android yang dipakai siswa.
4. Periksa kembali seluruh instruksi dengan tutor/siswa sasaran untuk memastikan istilah UI mudah ditemukan.
