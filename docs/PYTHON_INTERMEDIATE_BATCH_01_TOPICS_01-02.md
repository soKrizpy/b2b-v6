# Python Intermediate — Materi Lengkap, Batch 01 (Topik 01–02)

**Status:** Draft; review editorial dan semantik Topik 01–02 lulus. Pemeriksaan teknis/runtime menyeluruh masih terbuka.
**Sasaran:** SMP kelas 7–9. **Baseline:** Python 3.12+, standard library saja.
**Prasyarat:** Python Beginner atau kompetensi setara.
**Batas:** Kurikulum dan materi; tidak membuat atau mengintegrasikan editor/runtime Bits2Bytes.

---

# Topik 01 — Merancang Algoritma dan Memecah Masalah

## Hasil belajar
Siswa dapat menentukan input, proses, dan output; memecah tugas menjadi langkah kecil; menulis pseudocode sederhana; serta menelusuri nilai variabel untuk menemukan kesalahan alur.

## 12 learning nodes

### 1. Misi Proyek
Buat **Perencana Turnamen Mini**. Program menghitung berapa tim yang dapat dibentuk dari jumlah pemain dan jumlah pemain per tim, lalu menghitung sisa pemain.

Contoh: 23 pemain dibagi menjadi tim berisi 5 orang menghasilkan 4 tim dan 3 pemain tersisa.

### 2. Kenali Konsep
Algoritma adalah urutan langkah untuk menyelesaikan masalah. Sebelum menulis kode, tentukan:
- **Input:** informasi yang dibutuhkan.
- **Proses:** perhitungan atau keputusan.
- **Output:** hasil yang ingin ditampilkan.

Masalah besar lebih mudah dikerjakan jika dipecah menjadi langkah kecil. Setiap langkah harus punya tujuan yang jelas.

### 3. Kenali Sintaks
Kita sudah mengenal operator pembagian bulat // dan sisa bagi % di Beginner. Keduanya membantu membagi pemain menjadi tim.

~~~python
jumlah_pemain = 23
anggota_per_tim = 5

jumlah_tim = jumlah_pemain // anggota_per_tim
sisa_pemain = jumlah_pemain % anggota_per_tim

print("Jumlah tim:", jumlah_tim)
print("Pemain tersisa:", sisa_pemain)
~~~

Output:
~~~text
Jumlah tim: 4
Pemain tersisa: 3
~~~

### 4. Baca dan Telusuri Kode
Telusuri nilai setelah setiap langkah:

~~~python
jumlah_pemain = 18
anggota_per_tim = 4
jumlah_tim = jumlah_pemain // anggota_per_tim
sisa_pemain = jumlah_pemain % anggota_per_tim
~~~

| Langkah | Variabel | Nilai |
|---|---|---:|
| 1 | jumlah_pemain | 18 |
| 2 | anggota_per_tim | 4 |
| 3 | jumlah_tim | 4 |
| 4 | sisa_pemain | 2 |

Tabel penelusuran membantu kita melihat apakah setiap langkah menghasilkan nilai yang masuk akal.

### 5. Rancang Solusi
Sebelum mengetik kode, tulis rencana:
1. Tentukan jumlah pemain.
2. Tentukan jumlah anggota setiap tim.
3. Hitung jumlah tim penuh dengan pembagian bulat.
4. Hitung pemain tersisa dengan sisa bagi.
5. Tampilkan kedua hasil.

Pseudocode adalah rencana langkah dengan bahasa sederhana, bukan kode Python yang harus langsung dijalankan.

~~~text
MULAI
  baca jumlah pemain
  baca anggota per tim
  hitung jumlah tim penuh
  hitung pemain tersisa
  tampilkan hasil
SELESAI
~~~

### 6. Praktik 1 — Tentukan input dan output
Gunakan angka rekaan: 17 pemain dan 4 anggota per tim. Tuliskan dua input dan dua output yang dibutuhkan. Belum perlu mengetik kode.

Hasil yang diharapkan: jumlah tim penuh adalah 4 dan sisa pemain adalah 1.

### 7. Praktik 2 — Susun proses
Gunakan dua baris berikut untuk menghitung hasil:

~~~python
jumlah_tim = jumlah_pemain // anggota_per_tim
sisa_pemain = jumlah_pemain % anggota_per_tim
~~~

Coba hitung dengan 26 pemain dan 6 anggota per tim. Hasilnya 4 tim dan 2 pemain tersisa.

### 8. Praktik 3 — Periksa kasus batas
Uji tiga situasi:
- 20 pemain, 5 anggota per tim: tidak ada sisa.
- 22 pemain, 5 anggota per tim: tersisa 2.
- 3 pemain, 5 anggota per tim: belum terbentuk satu tim penuh.

Perhatikan bahwa jumlah tim penuh dapat bernilai 0. Itu bukan kesalahan perhitungan.

### 9. Rangkai Program Lengkap
~~~python
print("=== PERENCANA TURNAMEN MINI ===")

jumlah_pemain = 23
anggota_per_tim = 5

jumlah_tim = jumlah_pemain // anggota_per_tim
sisa_pemain = jumlah_pemain % anggota_per_tim

print("Jumlah pemain:", jumlah_pemain)
print("Anggota per tim:", anggota_per_tim)
print("Tim yang terbentuk:", jumlah_tim)
print("Pemain tersisa:", sisa_pemain)
~~~

Output:
~~~text
=== PERENCANA TURNAMEN MINI ===
Jumlah pemain: 23
Anggota per tim: 5
Tim yang terbentuk: 4
Pemain tersisa: 3
~~~

### 10. Uji Program
| Uji | Jumlah pemain | Anggota per tim | Hasil tim | Sisa |
|---|---:|---:|---:|---:|
| 1 | 20 | 5 | 4 | 0 |
| 2 | 22 | 5 | 4 | 2 |
| 3 | 3 | 5 | 0 | 3 |
| 4 | 26 | 6 | 4 | 2 |

Pastikan hasil hitung cocok dengan tabel sebelum mengubah angka pada program.

### 11. Debugging
- **Hasil tim terlalu besar:** periksa apakah menggunakan / padahal yang dibutuhkan jumlah tim penuh dengan //.
- **Sisa tidak sesuai:** gunakan % untuk menghitung sisa pembagian.
- **Nilai tertukar:** periksa apakah hasil // disimpan ke jumlah_tim dan % ke sisa_pemain.
- **Angka tidak masuk akal:** periksa input dan pastikan jumlah anggota per tim lebih dari 0.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat membedakan input, proses, dan output.
- [ ] Aku dapat memecah masalah menjadi langkah kecil.
- [ ] Aku dapat menulis pseudocode sederhana.
- [ ] Aku dapat menelusuri perubahan nilai dengan tabel.
- [ ] Aku dapat menguji hasil normal dan kasus batas.

Jelaskan mengapa kita membuat rencana sebelum menulis kode.

## Project Brief
- **title:** Perencana Turnamen Mini
- **description:** Program teks yang menghitung jumlah tim penuh dan pemain tersisa berdasarkan jumlah pemain dan ukuran tim.
- **instructions:** Tentukan jumlah pemain dan anggota per tim. Gunakan pembagian bulat untuk menghitung tim penuh dan sisa bagi untuk menghitung pemain tersisa. Tampilkan input dan hasilnya, lalu uji beberapa kombinasi angka.
- **referenceUrl:** ""

## Proyek utama — Perencana Turnamen Mini
Kode lengkap:
~~~python
print("=== PERENCANA TURNAMEN MINI ===")

jumlah_pemain = 23
anggota_per_tim = 5

jumlah_tim = jumlah_pemain // anggota_per_tim
sisa_pemain = jumlah_pemain % anggota_per_tim

print("Jumlah pemain:", jumlah_pemain)
print("Anggota per tim:", anggota_per_tim)
print("Tim yang terbentuk:", jumlah_tim)
print("Pemain tersisa:", sisa_pemain)
~~~

Contoh output:
~~~text
=== PERENCANA TURNAMEN MINI ===
Jumlah pemain: 23
Anggota per tim: 5
Tim yang terbentuk: 4
Pemain tersisa: 3
~~~

**Skenario uji:** jalankan angka contoh; ubah menjadi 20 dan 5; ubah menjadi 3 dan 5; pastikan hasil tim penuh dan sisa sesuai.
**Kriteria keberhasilan:** input dan proses dapat dijelaskan, kedua operasi hitung digunakan pada tempat yang tepat, output terbaca, dan kasus tanpa sisa maupun pemain kurang dari satu tim ditangani benar.
**Troubleshooting:** periksa operator // dan %, nama variabel, serta nilai anggota per tim agar tidak nol.

## Bonus Mission (opsional)
Tambahkan perhitungan jumlah pemain minimum yang dibutuhkan agar semua pemain yang tersisa dapat membentuk satu tim lagi. Gunakan data contoh yang berbeda dan jelaskan rumus yang kamu pilih.

## Cek Pemahaman
**Pertanyaan:** Bagian algoritma yang berisi langkah perhitungan disebut...
- **A:** Input
- **B:** Proses

**Kunci: B.** **Feedback benar:** Tepat! Proses adalah langkah yang mengolah input menjadi hasil. **Feedback salah:** Input adalah data awal; langkah perhitungan termasuk proses.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

**1. Apa tujuan utama memecah masalah menjadi beberapa bagian kecil?**
- A. Agar setiap langkah lebih mudah dipahami dan diperiksa
- B. Agar program selalu memiliki lebih banyak baris
- C. Agar semua variabel memiliki nama yang sama
- D. Agar komputer tidak perlu menjalankan instruksi
**Kunci A.** Pembagian masalah membantu kita memahami tugas, menyusun urutan, dan menemukan kesalahan pada bagian yang lebih kecil.

**2. Dalam algoritma, data yang dibutuhkan sebelum proses dimulai disebut...**
- A. Output
- B. Input
- C. Debugging
- D. Perulangan
**Kunci B.** Input adalah data awal yang digunakan oleh langkah-langkah proses.

**3. Apa kegunaan pseudocode?**
- A. Menggantikan Python saat program dijalankan
- B. Menghapus kesalahan sintaks secara otomatis
- C. Menuliskan rencana algoritma dengan bahasa sederhana
- D. Menyimpan data ke file
**Kunci C.** Pseudocode membantu merancang langkah tanpa harus langsung menulis sintaks bahasa pemrograman.

**4. Mengapa tabel penelusuran berguna?**
- A. Membuat output selalu berwarna
- B. Mengubah tipe data secara otomatis
- C. Mengganti kebutuhan pengujian
- D. Memperlihatkan perubahan nilai pada setiap langkah
**Kunci D.** Tabel penelusuran memperlihatkan bagaimana nilai berubah sehingga alur program lebih mudah diperiksa.

**5. Jika 19 peserta dibagi ke tim berisi 4 orang, berapa tim penuh yang terbentuk?**
- A. 4
- B. 3
- C. 5
- D. 19
**Kunci A.** Pembagian bulat 19 // 4 menghasilkan 4 tim penuh; ada 3 peserta tersisa.

---

# Topik 02 — Mengolah Teks dan Membuat Format Dinamis

## Hasil belajar
Siswa dapat menyusun teks dinamis dengan f-string serta mengolah kata menggunakan split(), join(), replace(), startswith(), dan endswith().

## 12 learning nodes

### 1. Misi Proyek
Buat **Pembuat Kartu Acara**. Program menerima judul dan tema acara rekaan, merapikan teks, lalu membuat tag sederhana yang dapat dipakai pada poster digital.

### 2. Kenali Konsep
String bukan hanya teks yang ditampilkan apa adanya. Program dapat menyusun teks dari beberapa nilai, memisahkan kalimat menjadi kata, menggabungkan kata, dan mengganti bagian tertentu.

Gunakan data rekaan. Jangan masukkan nama lengkap, nomor telepon, alamat, atau informasi pribadi.

### 3. Kenali Sintaks
f-string memudahkan kita memasukkan nilai variabel ke dalam teks. Awali teks dengan huruf f, lalu tulis nama variabel di dalam kurung kurawal.

~~~python
nama_acara = "Pekan Sains"
jumlah_kegiatan = 4

print(f"Acara: {nama_acara}")
print(f"Jumlah kegiatan: {jumlah_kegiatan}")
~~~

Output:
~~~text
Acara: Pekan Sains
Jumlah kegiatan: 4
~~~

### 4. Baca dan Telusuri Kode
Metode split() memisahkan string menjadi list kata. Metode join() menggabungkan beberapa teks dengan pemisah yang kita tentukan.

~~~python
tema = "sains dan kreativitas"
kata = tema.split()
tag = "-".join(kata)

print(kata)
print(tag)
~~~

Output:
~~~text
['sains', 'dan', 'kreativitas']
sains-dan-kreativitas
~~~

split() menghasilkan list, sedangkan join() bekerja pada string pemisah untuk menggabungkan item teks.

### 5. Rancang Solusi
Rencanakan kartu acara:
1. Terima judul dan tema.
2. Rapikan spasi berlebih pada judul dengan split() dan join().
3. Pisahkan tema menjadi kata dengan split().
4. Ubah tema menjadi huruf kecil dan gabungkan dengan tanda hubung memakai join().
5. Tampilkan kartu menggunakan f-string.
6. Periksa apakah judul diawali kata tertentu atau tema diakhiri kata yang ditentukan.

### 6. Praktik 1 — Sisipkan nilai ke dalam teks
~~~python
nama = "Pameran Robot"
lokasi_rekaan = "Aula Klub"

print(f"{nama} diadakan di {lokasi_rekaan}.")
~~~

Output:
~~~text
Pameran Robot diadakan di Aula Klub.
~~~

Ganti kedua nilai dan amati bagian teks yang ikut berubah.

### 7. Praktik 2 — Pisahkan dan gabungkan kata
~~~python
tema = "robot mini kreatif"
daftar_kata = tema.split()
tag = "-".join(daftar_kata)

print(daftar_kata)
print(tag)
~~~

Output:
~~~text
['robot', 'mini', 'kreatif']
robot-mini-kreatif
~~~

Ubah tema menjadi tiga kata lain. Pastikan pemisah tag tetap berupa tanda hubung.

### 8. Praktik 3 — Ganti teks dan periksa awalan/akhiran
~~~python
judul = "Klub  Robot Mini"
judul = " ".join(judul.split())
judul = judul.replace("Robot", "Robo")
tema = "sains kreatif"

print(judul)
print(judul.startswith("Klub"))
print(tema.endswith("kreatif"))
~~~

Output:
~~~text
Klub Robo Mini
True
True
~~~

replace() menghasilkan string baru dengan mengganti bagian teks yang cocok. Karena string bersifat immutable, simpan hasilnya kembali ke variabel jika ingin memakai teks yang sudah diperbarui. startswith() dan endswith() menghasilkan Boolean.

### 9. Rangkai Program Lengkap
~~~python
judul = input("Judul acara rekaan: ").strip()
tema = input("Tema acara: ").strip()

judul = " ".join(judul.split())
tag = "-".join(tema.lower().split())

print("\n=== KARTU ACARA ===")
print(f"Judul: {judul}")
print(f"Tema: {tema}")
print(f"Tag: #{tag}")

if judul.startswith("Klub"):
    print("Kategori: Acara klub")
else:
    print("Kategori: Acara umum")

if tema.lower().endswith("sains"):
    print("Catatan: Tema berakhir dengan kata sains.")
~~~

Contoh sesi:
~~~text
Judul acara rekaan: Klub Robot Mini
Tema acara: Robot dan Sains
=== KARTU ACARA ===
Judul: Klub Robot Mini
Tema: Robot dan Sains
Tag: #robot-dan-sains
Kategori: Acara klub
Catatan: Tema berakhir dengan kata sains.
~~~

### 10. Uji Program
| Uji | Judul | Tema | Hasil yang diharapkan |
|---|---|---|---|
| 1 | Klub Robot Mini | Robot dan Sains | Kategori acara klub |
| 2 | Pekan Kreatif | Seni dan Musik | Kategori acara umum |
| 3 | Klub Sains | Eksperimen sains | Catatan tema berakhir dengan sains |
| 4 | Judul dengan dua spasi | Sains | Spasi ganda pada judul contoh dirapikan |

Coba juga input kosong dan amati bahwa program tetap dapat berjalan, tetapi kartu memiliki bagian yang kosong.

### 11. Debugging
- **Nama variabel tampil apa adanya:** periksa apakah string memakai awalan f dan variabel berada di dalam {}.
- **Tag tidak terpisah:** pastikan split() dipakai sebelum join().
- **Tanda hubung tidak muncul:** pastikan tanda hubung menjadi string pemisah, misalnya "-".join(...).
- **Pemeriksaan awalan False:** startswith() peka terhadap huruf besar/kecil dan spasi.
- **Teks asli tidak berubah:** replace() menghasilkan string baru; simpan hasilnya kembali jika ingin memakai teks yang sudah diperbarui.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat memakai f-string untuk menyusun teks dinamis.
- [ ] Aku dapat memisahkan kata dengan split().
- [ ] Aku dapat menggabungkan kata dengan join().
- [ ] Aku dapat mengganti bagian teks dengan replace().
- [ ] Aku dapat memeriksa awalan dan akhiran string.

Jelaskan perbedaan tugas split() dan join().

## Project Brief
- **title:** Pembuat Kartu Acara
- **description:** Program teks yang merapikan judul acara rekaan, mengolah tema menjadi tag, dan menampilkan kartu acara dinamis.
- **instructions:** Terima judul dan tema rekaan. Rapikan spasi judul dengan split() dan join(), pisahkan tema dengan split(), gabungkan kata menjadi tag dengan join(), dan tampilkan nilai menggunakan f-string. Gunakan startswith() atau endswith() untuk menampilkan kategori tambahan.
- **referenceUrl:** ""

## Proyek utama — Pembuat Kartu Acara
Kode lengkap:
~~~python
judul = input("Judul acara rekaan: ").strip()
tema = input("Tema acara: ").strip()

judul = " ".join(judul.split())
tag = "-".join(tema.lower().split())

print("\n=== KARTU ACARA ===")
print(f"Judul: {judul}")
print(f"Tema: {tema}")
print(f"Tag: #{tag}")

if judul.startswith("Klub"):
    print("Kategori: Acara klub")
else:
    print("Kategori: Acara umum")

if tema.lower().endswith("sains"):
    print("Catatan: Tema berakhir dengan kata sains.")
~~~

Contoh sesi:
~~~text
Judul acara rekaan: Klub Robot Mini
Tema acara: Robot dan Sains
=== KARTU ACARA ===
Judul: Klub Robot Mini
Tema: Robot dan Sains
Tag: #robot-dan-sains
Kategori: Acara klub
Catatan: Tema berakhir dengan kata sains.
~~~

**Skenario uji:** judul berawalan Klub; judul biasa; tema berakhiran sains; tema lain; input kosong.
**Kriteria keberhasilan:** f-string menampilkan nilai aktual, tag tersusun dengan pemisah yang tepat, judul dirapikan, dan kategori serta catatan mengikuti hasil pemeriksaan string.
**Troubleshooting:** periksa awalan f, kurung kurawal, urutan split/join, kapitalisasi pada startswith/endswith, dan penugasan ulang hasil replace.

## Bonus Mission (opsional)
Tambahkan baris tag kedua yang memakai garis bawah sebagai pemisah. Bandingkan hasilnya dengan tag bertanda hubung dan jelaskan kapan masing-masing lebih mudah dibaca.

## Cek Pemahaman
**Pertanyaan:** Metode yang memisahkan sebuah string menjadi beberapa bagian berdasarkan pemisah adalah...
- **A:** join()
- **B:** split()

**Kunci: B.** **Feedback benar:** Betul! split() memisahkan teks dan menghasilkan list. **Feedback salah:** join() menggabungkan item teks; split() memisahkan string menjadi beberapa bagian.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

**1. Apa fungsi f-string?**
- A. Menghapus seluruh variabel dari program
- B. Menyisipkan nilai variabel ke dalam teks dengan format yang mudah dibaca
- C. Mengubah semua angka menjadi bilangan bulat
- D. Mengulang teks tanpa batas
**Kunci B.** f-string mengevaluasi ekspresi di dalam kurung kurawal sehingga nilai variabel dapat tampil di dalam teks.

**2. Apa hasil dari "apel jeruk".split()?**
- A. "apel-jeruk"
- B. ["apel jeruk"]
- C. ["apel", "jeruk"]
- D. "apel jeruk" tanpa perubahan
**Kunci C.** split() tanpa argumen memisahkan teks berdasarkan kelompok spasi dan menghasilkan list berisi kata.

**3. Apa kegunaan "-".join(["merah", "biru"])?**
- A. Menghapus kata merah
- B. Memisahkan satu string menjadi karakter
- C. Mengurutkan kata berdasarkan abjad
- D. Menggabungkan kedua kata dengan tanda hubung
**Kunci D.** join() menyisipkan string pemisah di antara item teks dan menghasilkan satu string.

**4. Apa hasil dari "Klub Sains".startswith("Klub")?**
- A. True
- B. False
- C. "Klub"
- D. 2
**Kunci A.** Teks dimulai dengan rangkaian karakter "Klub", sehingga startswith() menghasilkan True.

**5. Apa yang dilakukan "Kelas  Robot".replace("  ", " ")?**
- A. Mengubah semua huruf menjadi kapital
- B. Mengganti dua spasi berurutan dengan satu spasi
- C. Menghapus semua huruf
- D. Membagi string menjadi list
**Kunci B.** replace() mencari bagian teks yang cocok dan menggantinya dengan teks baru; pada contoh ini dua spasi menjadi satu.
