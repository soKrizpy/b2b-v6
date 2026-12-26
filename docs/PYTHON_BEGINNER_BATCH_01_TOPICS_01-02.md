# Python Beginner — Materi Lengkap, Batch 01 (Topik 01–02)

**Status:** Authoring selesai; audit struktural lulus; seluruh listing Python telah dieksekusi pada Python 3.13.5.
**Sasaran:** Kelas 4–6 SD. **Baseline:** Python 3.12+, standard library saja.  
**Batas:** Materi untuk digunakan pada lingkungan Python terpisah. Tidak membuat atau mengintegrasikan editor/runtime Bits2Bytes.

---

# Topik 01 — Kenalan dengan Python: Program Pertamaku

## Hasil belajar
Siswa memahami program sebagai instruksi berurutan, memakai print() untuk menampilkan teks, dan menulis komentar sederhana.

## 12 learning nodes

### 1. Misi Proyek
Buat **Kartu Perkenalan Digital**. Program menampilkan judul, nama panggilan rekaan, hobi rekaan, dan kalimat positif.

Contoh hasil:
~~~text
====================
KARTU PERKENALAN
====================
Nama panggilan: Bintang
Hobi: Menggambar
Aku suka belajar hal baru!
~~~

### 2. Kenali Konsep
Program adalah kumpulan instruksi untuk komputer. Python menjalankan instruksi dari atas ke bawah. Komputer tidak menebak maksud kita, jadi setiap instruksi harus ditulis dengan jelas.

### 3. Kenali Sintaks
Gunakan print() untuk menampilkan teks. Teks diapit tanda kutip.

~~~python
print("Halo!")
print("Aku sedang belajar Python.")
~~~

Output:
~~~text
Halo!
Aku sedang belajar Python.
~~~

Satu pemanggilan print() menampilkan satu baris baru. Tanda kurung membungkus isi perintah dan tanda kutip menandai teks.

### 4. Baca dan Telusuri Kode
~~~python
print("Selamat datang!")
print("Ayo belajar.")
print("Kita mulai sekarang.")
~~~

Output memiliki tiga baris dalam urutan yang sama. Jika urutan perintah ditukar, urutan output juga berubah.

### 5. Rancang Solusi
Rencanakan empat bagian kartu: judul, nama panggilan rekaan, hobi rekaan, dan kalimat positif. Susun di kertas sebelum mengetik. Jangan gunakan nama lengkap, alamat, nomor telepon, kata sandi, atau informasi pribadi.

### 6. Praktik 1 — Tampilkan salam
1. Tulis print("Halo, teman!").
2. Jalankan program.
3. Amati satu baris output.
Ubah teks di dalam tanda kutip dan jalankan lagi. Pertahankan tanda kutip dan kurung.

### 7. Praktik 2 — Tampilkan beberapa baris
~~~python
print("Halo, teman!")
print("Hari ini aku belajar Python.")
print("Belajar sedikit demi sedikit itu hebat.")
~~~
Hasil yang diharapkan: tiga baris sesuai urutan kode. Ubah kalimat kedua dan ketiga.

### 8. Praktik 3 — Tambahkan komentar
Komentar diawali tanda pagar (#). Python mengabaikan komentar saat menjalankan program.

~~~python
# Salam pembuka
print("Halo, teman!")

# Kalimat penyemangat
print("Aku siap mencoba.")
~~~

Output hanya dua baris. Komentar tidak ikut tampil.

### 9. Rangkai Program Lengkap
~~~python
# Kartu perkenalan sederhana
print("====================")
print("KARTU PERKENALAN")
print("====================")
print("Nama panggilan: Bintang")
print("Hobi: Menggambar")
print("Aku suka belajar hal baru!")
~~~

Output:
~~~text
====================
KARTU PERKENALAN
====================
Nama panggilan: Bintang
Hobi: Menggambar
Aku suka belajar hal baru!
~~~

Ganti nama dan hobi dengan contoh rekaan. Struktur print() tetap dipertahankan.

### 10. Uji Program
| Uji | Yang dilakukan | Hasil yang diharapkan |
|---|---|---|
| 1 | Jalankan tanpa perubahan | Enam baris tampil |
| 2 | Ganti nama panggilan | Hanya baris nama berubah |
| 3 | Tambahkan komentar | Komentar tidak tampil |

Jika hasil berbeda, periksa ejaan teks dan tanda kutip.

### 11. Debugging
- **SyntaxError:** tanda kutip belum berpasangan atau kurung belum ditutup. Cocokkan setiap tanda kutip dan kurung.
- **Teks tidak tampil:** perintah print salah eja atau tanda kurung tidak lengkap. Pastikan bentuknya print("teks").
- **Komentar dianggap kode:** tanda # belum ditulis. Awali catatan dengan #.

Pesan error adalah petunjuk untuk mencari bagian yang perlu diperiksa.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu program berisi instruksi.
- [ ] Aku tahu Python menjalankan baris secara berurutan.
- [ ] Aku dapat memakai print() untuk menampilkan teks.
- [ ] Aku dapat menulis komentar dengan #.
- [ ] Kartu perkenalanku tampil rapi.

Ceritakan satu hal yang kamu ubah dan pengaruhnya pada output.

## Project Brief
- **title:** Kartu Perkenalan Digital
- **description:** Program teks yang menampilkan kartu perkenalan menggunakan beberapa perintah print().
- **instructions:** Tampilkan judul, nama panggilan rekaan, hobi rekaan, dan satu kalimat positif. Susun setiap informasi pada baris yang sesuai. Tambahkan komentar untuk menandai bagian program.
- **referenceUrl:** ""

## Proyek utama — Kartu Perkenalan Digital
**Tujuan:** membuat tampilan teks yang rapi dan mudah dibaca.

Langkah:
1. Tentukan nama panggilan dan hobi rekaan.
2. Tulis garis pembatas dan judul.
3. Tampilkan dua informasi.
4. Tambahkan kalimat positif.
5. Beri komentar pada bagian judul dan isi.

Kode lengkap:
~~~python
# Bagian judul
print("--------------------")
print("KARTU PERKENALAN")
print("--------------------")

# Bagian informasi
print("Nama panggilan: Bintang")
print("Hobi: Menggambar")
print("Aku senang mencoba hal baru!")
~~~

Contoh output:
~~~text
--------------------
KARTU PERKENALAN
--------------------
Nama panggilan: Bintang
Hobi: Menggambar
Aku senang mencoba hal baru!
~~~

**Skenario uji:** jalankan kode; ganti nama panggilan; tambahkan komentar. Pastikan jumlah baris dan isi yang berubah sesuai tindakan.
**Kriteria keberhasilan:** print() digunakan benar, tanda kutip lengkap, urutan output sesuai rancangan, dan tidak ada data pribadi.
**Troubleshooting:** periksa tanda kutip, kurung tutup, ejaan perintah, dan teks yang salah ketik.

## Bonus Mission (opsional)
Buat Kartu Klub Imajinasi dengan nama klub rekaan, moto, dan tiga kegiatan. Gunakan minimal satu komentar.

## Cek Pemahaman
**Pertanyaan:** Perintah mana yang digunakan untuk menampilkan teks?
- **A:** print("Halo!")
- **B:** # Halo!

**Kunci:** A. **Feedback benar:** Tepat! print() menampilkan isi ke layar. **Feedback salah:** Tanda # memulai komentar; print() menampilkan teks.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa yang dimaksud program komputer?**
- A. Kumpulan instruksi untuk komputer
- B. Kumpulan gambar yang disimpan sebagai satu berkas
- C. Perintah untuk mengubah tampilan layar
- D. Alat untuk mengetik instruksi
**Kunci A.** Program berisi instruksi yang dijalankan komputer; pilihan lain bukan pengertian program.

**2. Apa fungsi print()?**
- A. Menyimpan teks ke dalam variabel
- B. Menampilkan informasi ke layar
- C. Memeriksa tipe data
- D. Mengulang instruksi beberapa kali
**Kunci B.** print() menampilkan nilai atau teks, bukan menghapus kode atau mengatur perangkat.

**3. Apa urutan teks yang muncul dari dua perintah print() berikut?**
~~~python
print("Pagi")
print("Ceria")
~~~
- A. Ceria lalu Pagi
- B. PagiCeria pada satu baris
- C. Pagi lalu Ceria pada baris berikutnya
- D. Tidak ada output
**Kunci C.** Python menjalankan perintah dari atas ke bawah dan setiap print() membuat baris baru.

**4. Tanda apa yang memulai komentar satu baris?**
- A. @
- B. $
- C. &
- D. #
**Kunci D.** Tanda pagar # membuat sisa baris menjadi komentar.

**5. Mengapa teks pada print() diapit tanda kutip?**
- A. Agar Python mengenalinya sebagai teks
- B. Agar Python menampilkan teks sebagai baris baru
- C. Agar Python mengenali teks sebagai perintah
- D. Agar baris menjadi komentar
**Kunci A.** Tanda kutip menandai data teks. Tanpanya, Python dapat menganggap kata sebagai nama variabel.

---

# Topik 02 — Mengenal Nilai dan Tipe Data

## Hasil belajar
Siswa membedakan teks (str), bilangan bulat (int), bilangan desimal (float), dan nilai benar/salah (bool); menggunakan type() untuk memeriksa tipe; serta memilih tipe yang sesuai.

## 12 learning nodes

### 1. Misi Proyek
Buat **Papan Info Klub** yang menampilkan nama klub, jumlah anggota, rata-rata poin, dan status pendaftaran.

~~~text
INFO KLUB ROBOT MINI
Nama klub: Robot Mini
Jumlah anggota: 12
Rata-rata poin: 8.5
Pendaftaran dibuka: True
~~~

### 2. Kenali Konsep
Program menggunakan berbagai jenis nilai. Nama klub adalah teks. Jumlah anggota adalah bilangan bulat. Rata-rata poin dapat memakai desimal. Status pendaftaran memiliki dua kemungkinan: benar atau salah. Jenis nilai disebut tipe data.

### 3. Kenali Sintaks
~~~python
print("Robot Mini")  # str: teks
print(12)            # int: bilangan bulat
print(8.5)           # float: bilangan desimal
print(True)          # bool: benar
print(False)         # bool: salah
~~~

Teks memakai tanda kutip. Bilangan tidak memakai tanda kutip. Desimal Python memakai titik. Boolean ditulis True atau False dengan huruf awal kapital.

### 4. Baca dan Telusuri Kode
Fungsi type() membantu melihat tipe nilai.

~~~python
print(type("Robot Mini"))
print(type(12))
print(type(8.5))
print(type(True))
~~~

Output:
~~~text
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
~~~

Baris pertama memeriksa teks, kedua bilangan bulat, ketiga desimal, dan keempat Boolean.

### 5. Rancang Solusi
Pilih tipe yang sesuai:
1. Nama klub → teks.
2. Jumlah anggota → bilangan bulat.
3. Rata-rata poin → desimal.
4. Apakah klub menerima anggota baru? → benar/salah.

Jangan menulis semua nilai sebagai teks. Program perlu mengetahui apakah nilai dimaksudkan sebagai kata, angka, atau status.

### 6. Praktik 1 — Kenali teks dan angka
~~~python
print("12")
print(12)
print(type("12"))
print(type(12))
~~~

Dua baris pertama tampak mirip saat ditampilkan, tetapi tipenya berbeda. Hasil pemeriksaan adalah str lalu int.

### 7. Praktik 2 — Kenali bilangan desimal
~~~python
print(8.5)
print(type(8.5))
~~~
Hasilnya menampilkan angka 8.5 dan tipe float. Coba ganti menjadi 3.25. Gunakan titik untuk memisahkan bagian desimal.

### 8. Praktik 3 — Gunakan nilai Boolean
~~~python
print(True)
print(False)
print(type(True))
~~~
True berarti benar dan False berarti salah. Keduanya berguna untuk menyatakan keadaan, misalnya apakah permainan selesai.

### 9. Rangkai Program Lengkap
~~~python
nama_klub = "Robot Mini"
jumlah_anggota = 12
rata_rata_poin = 8.5
pendaftaran_dibuka = True

print("INFO KLUB ROBOT MINI")
print("Nama klub:", nama_klub)
print("Jumlah anggota:", jumlah_anggota)
print("Rata-rata poin:", rata_rata_poin)
print("Pendaftaran dibuka:", pendaftaran_dibuka)

print(type(nama_klub))
print(type(jumlah_anggota))
print(type(rata_rata_poin))
print(type(pendaftaran_dibuka))
~~~

Output:
~~~text
INFO KLUB ROBOT MINI
Nama klub: Robot Mini
Jumlah anggota: 12
Rata-rata poin: 8.5
Pendaftaran dibuka: True
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
~~~

Nama seperti nama_klub adalah variabel; topik berikutnya akan membahasnya lebih dalam. Untuk saat ini, perhatikan tipe setiap nilai.

### 10. Uji Program
| Uji | Perubahan | Hasil yang diharapkan |
|---|---|---|
| 1 | Ubah "Robot Mini" menjadi "Klub Bintang" | Tipe tetap str |
| 2 | Ubah 12 menjadi 15 | Tipe tetap int |
| 3 | Ubah 8.5 menjadi 9.25 | Tipe tetap float |
| 4 | Ubah True menjadi False | Tipe tetap bool |

Perubahan isi nilai tidak selalu mengubah tipe datanya.

### 11. Debugging
- **NameError pada true:** Python membedakan huruf besar dan kecil. Tulis True atau False.
- **Desimal tidak dikenali:** gunakan titik, misalnya 8.5, bukan koma.
- **type("12") menghasilkan str:** angka berada di dalam tanda kutip. Untuk integer, tulis 12 tanpa kutip.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat membedakan str, int, float, dan bool.
- [ ] Aku tahu teks ditulis dengan tanda kutip.
- [ ] Aku tahu desimal memakai titik.
- [ ] Aku tahu Boolean ditulis True atau False.
- [ ] Aku dapat memakai type().

Jelaskan mengapa 12 dan "12" bukan tipe data yang sama.

## Project Brief
- **title:** Papan Info Klub
- **description:** Program yang menampilkan empat informasi klub dengan tipe data teks, bilangan bulat, desimal, dan Boolean.
- **instructions:** Buat nama klub, jumlah anggota, rata-rata poin, dan status pendaftaran. Tampilkan semua nilai dan gunakan type() untuk memeriksa jenis setiap nilai.
- **referenceUrl:** ""

## Proyek utama — Papan Info Klub
Kode lengkap:
~~~python
nama_klub = "Robot Mini"
jumlah_anggota = 12
rata_rata_poin = 8.5
pendaftaran_dibuka = True

print("=== PAPAN INFO KLUB ===")
print("Nama:", nama_klub)
print("Anggota:", jumlah_anggota)
print("Rata-rata poin:", rata_rata_poin)
print("Pendaftaran dibuka:", pendaftaran_dibuka)

print("Tipe nama:", type(nama_klub))
print("Tipe anggota:", type(jumlah_anggota))
print("Tipe poin:", type(rata_rata_poin))
print("Tipe pendaftaran:", type(pendaftaran_dibuka))
~~~

Contoh output:
~~~text
=== PAPAN INFO KLUB ===
Nama: Robot Mini
Anggota: 12
Rata-rata poin: 8.5
Pendaftaran dibuka: True
Tipe nama: <class 'str'>
Tipe anggota: <class 'int'>
Tipe poin: <class 'float'>
Tipe pendaftaran: <class 'bool'>
~~~

**Skenario uji:** ubah nama klub; ubah jumlah anggota; ubah nilai desimal; ubah status ke False. Pastikan tipe masing-masing tetap sesuai.
**Kriteria keberhasilan:** empat informasi tampil, tipe masing-masing tepat, dan kode berjalan tanpa error.
**Troubleshooting:** periksa tanda kutip pada teks, titik pada desimal, dan kapitalisasi True/False.

## Bonus Mission (opsional)
Tambahkan jumlah pertemuan (integer) dan apakah klub memiliki ruang latihan (Boolean). Tampilkan tipe keduanya. Jangan menambahkan data pribadi anggota.

## Cek Pemahaman
**Pertanyaan:** Nilai mana yang bertipe Boolean?
- **A:** "False"
- **B:** False

**Kunci B.** **Feedback benar:** Benar! False tanpa tanda kutip adalah Boolean. **Feedback salah:** "False" adalah teks karena diapit tanda kutip.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Tipe data untuk menyimpan teks adalah...**
- A. int
- B. bool
- C. float
- D. str
**Kunci D.** str digunakan untuk teks; tipe lain digunakan untuk bilangan bulat, desimal, dan Boolean.

**2. Manakah contoh bilangan bulat?**
- A. "7"
- B. 7.5
- C. 7
- D. True
**Kunci C.** 7 tanpa tanda kutip dan tanpa bagian desimal adalah integer. "7" adalah teks, 7.5 float, dan True Boolean.

**3. Apa hasil tipe dari type(4.25)?**
- A. <class 'float'>
- B. <class 'str'>
- C. <class 'bool'>
- D. <class 'int'>
**Kunci A.** Angka dengan bagian desimal seperti 4.25 bertipe float.

**4. Penulisan Boolean yang benar adalah...**
- A. "True"
- B. true
- C. TRUE
- D. True
**Kunci D.** Python memakai True dan False dengan huruf awal kapital, tanpa tanda kutip.

**5. Apa perbedaan "12" dan 12?**
- A. Keduanya selalu bertipe sama
- B. Yang pertama teks, yang kedua bilangan bulat
- C. Yang pertama Boolean, yang kedua teks
- D. Yang pertama desimal, yang kedua bilangan bulat
**Kunci B.** Tanda kutip membuat "12" menjadi string. Tanpa tanda kutip, 12 adalah integer dan dapat digunakan dalam operasi hitung.
