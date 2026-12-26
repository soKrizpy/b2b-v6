# Python Beginner — Materi Lengkap, Batch 03 (Topik 05–08)

**Status:** Authoring selesai; audit struktural lulus; seluruh listing Python telah dieksekusi pada Python 3.13.5.
**Sasaran:** Kelas 4–6 SD. **Baseline:** Python 3.12+, standard library saja.

---

# Topik 05 — Berhitung dengan Python

## Hasil belajar
Siswa menggunakan operator tambah, kurang, kali, bagi, pembagian bulat, sisa bagi, dan pangkat; memahami urutan operasi dasar; serta menyimpan hasil hitung ke variabel.

## 12 learning nodes

### 1. Misi Proyek
Buat **Kalkulator Poin Misi**. Program menghitung poin setelah beberapa misi, pengurangan poin, dan pembagian hadiah secara merata.

### 2. Kenali Konsep
Python dapat bertindak seperti kalkulator. Operator adalah simbol untuk melakukan operasi. Operator yang umum: + tambah, - kurang, * kali, / bagi, // pembagian bulat, % sisa bagi, dan ** pangkat.

### 3. Kenali Sintaks
~~~python
print(7 + 3)
print(9 - 4)
print(5 * 2)
print(8 / 2)
~~~
Output:
~~~text
10
5
10
4.0
~~~
Operator / menghasilkan nilai pembagian bertipe float, meskipun hasilnya tampak bulat.

### 4. Baca dan Telusuri Kode
~~~python
poin_awal = 10
poin_bonus = 5
total = poin_awal + poin_bonus
print(total)
~~~
Python menyimpan 10 dan 5, menjumlahkannya, lalu menyimpan hasil 15 ke total. print() menampilkan 15.

### 5. Rancang Solusi
Kalkulator misi membutuhkan:
1. poin dari misi pertama,
2. poin dari misi kedua,
3. pengurangan poin karena kesalahan,
4. jumlah anggota untuk membagi hadiah.

Tentukan operasi yang cocok sebelum menulis kode. Gunakan angka kecil agar hasil mudah diperiksa.

### 6. Praktik 1 — Tambah dan kurang
~~~python
poin = 12
bonus = 4
total = poin + bonus
sisa = total - 3

print("Total:", total)
print("Setelah pengurangan:", sisa)
~~~
Hasil: Total 16 dan setelah pengurangan 13. Ubah bonus menjadi 6 dan prediksi hasil sebelum menjalankan.

### 7. Praktik 2 — Kali dan bagi
~~~python
paket = 3
isi_per_paket = 4
jumlah_benda = paket * isi_per_paket
bagi_per_orang = jumlah_benda / 2

print("Jumlah benda:", jumlah_benda)
print("Bagian tiap orang:", bagi_per_orang)
~~~
Hasilnya 12 benda dan 6.0 untuk tiap orang. Pembagian / menghasilkan float.

### 8. Praktik 3 — Pembagian bulat dan sisa
~~~python
jumlah_stiker = 11
jumlah_anak = 3

print("Stiker tiap anak:", jumlah_stiker // jumlah_anak)
print("Stiker tersisa:", jumlah_stiker % jumlah_anak)
~~~
Hasil: setiap anak mendapat 3 stiker dan tersisa 2. Operator // mengambil hasil bagi bulat; % menghitung sisanya.

### 9. Rangkai Program Lengkap
~~~python
poin_misi_1 = 12
poin_misi_2 = 8
pengurangan = 3
jumlah_pemain = 2

total_awal = poin_misi_1 + poin_misi_2
poin_akhir = total_awal - pengurangan
poin_per_pemain = poin_akhir // jumlah_pemain
sisa_poin = poin_akhir % jumlah_pemain

print("Total sebelum pengurangan:", total_awal)
print("Poin akhir:", poin_akhir)
print("Poin per pemain:", poin_per_pemain)
print("Sisa poin:", sisa_poin)
~~~

Output:
~~~text
Total sebelum pengurangan: 20
Poin akhir: 17
Poin per pemain: 8
Sisa poin: 1
~~~

### 10. Uji Program
| Uji | Nilai | Hasil yang diharapkan |
|---|---|---|
| 1 | 12 + 8 | 20 |
| 2 | 20 - 3 | 17 |
| 3 | 17 // 2 | 8 |
| 4 | 17 % 2 | 1 |
| 5 | 5 / 2 | 2.5 |

### 11. Debugging
- **ZeroDivisionError:** pembagi bernilai 0. Pastikan angka pembagi bukan nol.
- **Hasil pembagian berbeda dugaan:** / menghasilkan float, sedangkan // menghasilkan hasil bagi bulat.
- **Sisa tidak sesuai:** gunakan % untuk mendapatkan sisa pembagian, bukan /.
- **Urutan hitung membingungkan:** gunakan tanda kurung untuk memperjelas bagian yang harus dihitung lebih dahulu.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat memakai +, -, *, dan /.
- [ ] Aku dapat membedakan // dan %.
- [ ] Aku tahu ** digunakan untuk pangkat.
- [ ] Aku dapat menyimpan hasil hitung dalam variabel.
- [ ] Aku dapat memeriksa hasil dengan contoh angka sederhana.

## Project Brief
- **title:** Kalkulator Poin Misi
- **description:** Program yang menghitung total poin dua misi, mengurangi penalti, lalu membagi poin akhir secara merata.
- **instructions:** Simpan poin misi, penalti, dan jumlah pemain dalam variabel. Gunakan operasi hitung untuk menghitung poin akhir, poin per pemain, dan sisa poin.
- **referenceUrl:** ""

## Proyek utama — Kalkulator Poin Misi
~~~python
poin_misi_1 = 12
poin_misi_2 = 8
penalti = 3
jumlah_pemain = 2

total = poin_misi_1 + poin_misi_2
poin_akhir = total - penalti
per_pemain = poin_akhir // jumlah_pemain
sisa = poin_akhir % jumlah_pemain

print("=== HASIL MISI ===")
print("Total poin:", total)
print("Poin akhir:", poin_akhir)
print("Setiap pemain:", per_pemain)
print("Sisa poin:", sisa)
~~~

Output:
~~~text
=== HASIL MISI ===
Total poin: 20
Poin akhir: 17
Setiap pemain: 8
Sisa poin: 1
~~~

**Skenario uji:** ubah poin misi pertama menjadi 10; ubah penalti menjadi 0; coba jumlah pemain 3. Pastikan hasil pembagian bulat dan sisanya masuk akal.
**Kriteria keberhasilan:** seluruh hasil berasal dari operasi, bukan angka hasil yang diketik langsung; pembagi bukan nol; output diberi label jelas.
**Troubleshooting:** periksa operator dan nilai pembagi. Jangan gunakan // jika yang diperlukan hasil desimal.

## Bonus Mission (opsional)
Hitung bonus pangkat dua dari angka 3 menggunakan **, lalu tampilkan hasilnya. Tambahkan satu baris yang menghitung sisa pembagian 14 oleh 4.

## Cek Pemahaman
**Pertanyaan:** Operator mana yang menghasilkan sisa pembagian?
- **A:** //
- **B:** %

**Kunci B.** **Feedback benar:** Tepat! % menghasilkan sisa pembagian. **Feedback salah:** // menghasilkan hasil bagi bulat; % menghasilkan sisanya.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa hasil dari 8 + 5?**
- A. 13
- B. 3
- C. 40
- D. 85
**Kunci A.** Operator + menjumlahkan kedua angka.

**2. Operator untuk perkalian adalah...**
- A. /
- B. *
- C. %
- D. //
**Kunci B.** Tanda bintang * adalah operator perkalian dalam Python.

**3. Apa hasil dari 11 // 3?**
- A. 3.666...
- B. 2
- C. 3
- D. 1
**Kunci C.** Pembagian bulat // mengambil hasil bagi bulat, yaitu 3.

**4. Apa hasil dari 11 % 3?**
- A. 3
- B. 4
- C. 3.6
- D. 2
**Kunci D.** Tiga kelompok berisi 3 menggunakan 9; tersisa 2.

**5. Apa yang terjadi pada 7 / 2?**
- A. Menghasilkan 3.5
- B. Menghasilkan 3
- C. Menghasilkan 1
- D. Menyebabkan error
**Kunci A.** Operator / melakukan pembagian biasa dan menghasilkan 3.5.

---

# Topik 06 — Membandingkan Nilai dan Logika

## Hasil belajar
Siswa menggunakan operator perbandingan ==, !=, >, <, >=, <= serta operator logika and, or, not; memahami bahwa hasil perbandingan adalah Boolean.

## 12 learning nodes

### 1. Misi Proyek
Buat **Pemeriksa Syarat Misi**. Program memeriksa apakah jumlah bintang cukup, apakah dua syarat terpenuhi bersama-sama, atau apakah salah satu pilihan tersedia.

### 2. Kenali Konsep
Perbandingan membandingkan dua nilai dan menghasilkan True atau False. Operator logika menggabungkan atau membalik hasil benar/salah. Program dapat menggunakan hasil ini untuk menentukan tindakan pada topik berikutnya.

### 3. Kenali Sintaks
~~~python
print(8 > 5)
print(4 == 4)
print(3 != 3)
print(6 <= 9)
~~~
Output:
~~~text
True
True
False
True
~~~
== berarti sama dengan untuk membandingkan. Satu tanda = digunakan untuk menyimpan nilai ke variabel.

### 4. Baca dan Telusuri Kode
~~~python
bintang = 7
cukup = bintang >= 5
print(cukup)
~~~
Python membandingkan 7 dengan 5. Karena 7 lebih besar atau sama dengan 5, variabel cukup berisi True.

### 5. Rancang Solusi
Syarat misi:
- minimal 5 bintang,
- memiliki peta dan kompas untuk misi gabungan,
- boleh memilih jalur sungai atau jalur hutan.

Pilih operator yang sesuai: >= untuk batas minimal, and untuk dua syarat wajib, or untuk pilihan alternatif.

### 6. Praktik 1 — Operator perbandingan
~~~python
umur_level = 9
print(umur_level > 7)
print(umur_level < 7)
print(umur_level == 9)
print(umur_level != 9)
print(umur_level >= 9)
print(umur_level <= 8)
~~~
Hasil berturut-turut: True, False, True, False, True, False. Periksa satu per satu dengan membandingkan angkanya.

### 7. Praktik 2 — Logika and dan or
~~~python
punya_peta = True
punya_kompas = False

print(punya_peta and punya_kompas)
print(punya_peta or punya_kompas)
~~~
Hasil: False lalu True. and memerlukan kedua kondisi True. or cukup jika minimal satu kondisi True.

### 8. Praktik 3 — Logika not
~~~python
hujan = False
print(not hujan)
~~~
Hasil: True. not membalik nilai Boolean. Jika hujan False, maka not hujan bernilai True.

### 9. Rangkai Program Lengkap
~~~python
bintang = 7
punya_peta = True
punya_kompas = False
jalur_sungai_aman = True
jalur_hutan_aman = False

bintang_cukup = bintang >= 5
peralatan_lengkap = punya_peta and punya_kompas
ada_jalur = jalur_sungai_aman or jalur_hutan_aman

print("Bintang cukup:", bintang_cukup)
print("Peralatan lengkap:", peralatan_lengkap)
print("Ada jalur aman:", ada_jalur)
print("Belum punya kompas:", not punya_kompas)
~~~

Output:
~~~text
Bintang cukup: True
Peralatan lengkap: False
Ada jalur aman: True
Belum punya kompas: True
~~~

### 10. Uji Program
| Uji | Kondisi | Hasil |
|---|---|---|
| 1 | bintang 7 dibandingkan minimal 5 | True |
| 2 | peta True dan kompas False dengan and | False |
| 3 | peta True atau kompas False dengan or | True |
| 4 | not False | True |

### 11. Debugging
- **Memakai = saat membandingkan:** gunakan == untuk membandingkan dua nilai. Satu = adalah assignment.
- **Hasil and False:** periksa semua kondisi; and hanya True jika keduanya True.
- **Hasil or False:** or bernilai False hanya jika kedua sisi False.
- **Boolean tertukar:** not membalik True menjadi False dan sebaliknya.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu == berbeda dari =.
- [ ] Aku dapat memakai >, <, >=, <=, dan !=.
- [ ] Aku tahu hasil perbandingan adalah True atau False.
- [ ] Aku dapat memakai and, or, dan not.
- [ ] Aku dapat menjelaskan hasil sebuah kondisi.

## Project Brief
- **title:** Pemeriksa Syarat Misi
- **description:** Program yang memeriksa kecukupan bintang, kelengkapan alat, dan ketersediaan jalur aman menggunakan perbandingan dan logika.
- **instructions:** Buat variabel kondisi. Hitung apakah bintang memenuhi batas minimal, apakah semua alat tersedia, dan apakah setidaknya satu jalur aman tersedia. Tampilkan hasil Boolean.
- **referenceUrl:** ""

## Proyek utama — Pemeriksa Syarat Misi
~~~python
bintang = 7
punya_peta = True
punya_kompas = False
jalur_sungai = True
jalur_hutan = False

bintang_cukup = bintang >= 5
alat_lengkap = punya_peta and punya_kompas
jalur_tersedia = jalur_sungai or jalur_hutan

print("Bintang cukup:", bintang_cukup)
print("Alat lengkap:", alat_lengkap)
print("Jalur tersedia:", jalur_tersedia)
print("Tidak punya kompas:", not punya_kompas)
~~~

Output:
~~~text
Bintang cukup: True
Alat lengkap: False
Jalur tersedia: True
Tidak punya kompas: True
~~~

**Skenario uji:** ubah bintang menjadi 4; ubah punya_kompas menjadi True; ubah kedua jalur menjadi False. Prediksi dan periksa hasil.
**Kriteria keberhasilan:** perbandingan memakai operator yang tepat; and/or/not digunakan sesuai arti syarat; output Boolean sesuai kondisi.
**Troubleshooting:** periksa apakah syarat memerlukan semua kondisi (and) atau cukup satu (or).

## Bonus Mission (opsional)
Buat kondisi apakah nilai misi berada di antara 5 dan 10, termasuk kedua batasnya. Gunakan >=, <=, dan and.

## Cek Pemahaman
**Pertanyaan:** Jika dua kondisi wajib sama-sama benar, operator mana yang digunakan?
- **A:** or
- **B:** and

**Kunci B.** **Feedback benar:** Betul! and memerlukan kedua kondisi bernilai True. **Feedback salah:** or cukup dengan satu kondisi True; untuk dua syarat wajib gunakan and.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa arti operator ==?**
- A. Menyimpan nilai
- B. Membandingkan apakah dua nilai sama
- C. Mengalikan dua nilai
- D. Membalik Boolean
**Kunci B.** == membandingkan kesamaan dua nilai; assignment memakai satu tanda =.

**2. Apa hasil dari 6 > 9?**
- A. True
- B. 9
- C. False
- D. 6
**Kunci C.** Enam tidak lebih besar dari sembilan sehingga hasilnya False.

**3. Operator and menghasilkan True jika...**
- A. Kedua kondisi True
- B. Salah satu kondisi True
- C. Kedua kondisi False
- D. Tidak ada kondisi
**Kunci A.** and memerlukan kedua sisi bernilai True.

**4. Apa hasil dari not True?**
- A. True
- B. 1
- C. None
- D. False
**Kunci D.** not membalik nilai Boolean.

**5. Operator yang cocok untuk dua pilihan alternatif adalah...**
- A. and
- B. or
- C. not
- D. ==
**Kunci B.** or bernilai True jika setidaknya satu kondisi True.

---

# Topik 07 — Membuat Keputusan dengan if

## Hasil belajar
Siswa menulis percabangan if, if-else, dan if-elif-else; memahami indentasi; serta menghubungkan kondisi Boolean dengan tindakan program.

## 12 learning nodes

### 1. Misi Proyek
Buat **Penentu Lencana Petualang**. Program memeriksa jumlah bintang dan menampilkan lencana sesuai pencapaian.

### 2. Kenali Konsep
Program tidak selalu menjalankan semua pilihan. Percabangan membuat program memilih instruksi berdasarkan kondisi. Jika kondisi benar, blok if dijalankan. Jika salah, program dapat menjalankan blok else.

### 3. Kenali Sintaks
~~~python
bintang = 6

if bintang >= 5:
    print("Lencana Bintang!")
~~~
Output: Lencana Bintang! Tanda titik dua mengakhiri baris kondisi. Baris di dalam blok if harus menjorok ke dalam (indentasi).

### 4. Baca dan Telusuri Kode
~~~python
nilai = 4

if nilai >= 5:
    print("Misi terbuka")
else:
    print("Ayo kumpulkan poin lagi")
~~~
Karena 4 tidak memenuhi batas 5, Python melewati blok if dan menjalankan blok else.

### 5. Rancang Solusi
Buat tiga tingkat lencana:
- 10 bintang atau lebih: Lencana Emas.
- 5 sampai 9 bintang: Lencana Perak.
- kurang dari 5: Lencana Perunggu.

Urutkan kondisi dari batas tertinggi ke bawah agar setiap nilai masuk ke kategori yang tepat.

### 6. Praktik 1 — if
~~~python
energi = 8

if energi > 5:
    print("Energi cukup")
~~~
Coba ubah energi menjadi 4. Ketika kondisi False, tidak ada pesan yang dicetak oleh blok if.

### 7. Praktik 2 — if dan else
~~~python
energi = 4

if energi > 5:
    print("Siap berpetualang")
else:
    print("Isi energi dahulu")
~~~
Coba nilai 8 dan 5. Ingat bahwa kondisi > 5 tidak mencakup angka 5.

### 8. Praktik 3 — if, elif, else
~~~python
bintang = 7

if bintang >= 10:
    print("Lencana Emas")
elif bintang >= 5:
    print("Lencana Perak")
else:
    print("Lencana Perunggu")
~~~
Hasil: Lencana Perak. Python memeriksa kondisi dari atas; blok pertama yang benar dijalankan dan sisanya dilewati.

### 9. Rangkai Program Lengkap
~~~python
bintang = 7

print("=== PEMILIH LENCANA ===")
if bintang >= 10:
    print("Lencana Emas")
elif bintang >= 5:
    print("Lencana Perak")
else:
    print("Lencana Perunggu")

print("Jumlah bintang:", bintang)
~~~
Output:
~~~text
=== PEMILIH LENCANA ===
Lencana Perak
Jumlah bintang: 7
~~~

### 10. Uji Program
| Nilai bintang | Hasil |
|---|---|
| 12 | Lencana Emas |
| 10 | Lencana Emas |
| 7 | Lencana Perak |
| 5 | Lencana Perak |
| 4 | Lencana Perunggu |
| 0 | Lencana Perunggu |

Uji nilai batas 10 dan 5. Nilai batas sering membantu menemukan kesalahan kondisi.

### 11. Debugging
- **IndentationError:** baris dalam if/elif/else tidak menjorok dengan benar. Gunakan empat spasi secara konsisten.
- **SyntaxError:** lupa tanda titik dua setelah kondisi. Tambahkan : di akhir baris if/elif/else.
- **Kategori salah:** urutan kondisi kurang tepat atau memakai > ketika seharusnya >=. Periksa nilai batas.
- **Dua pesan tampil:** gunakan if/elif/else untuk pilihan yang hanya boleh menghasilkan satu kategori.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat menulis if dengan titik dua.
- [ ] Aku tahu blok keputusan memakai indentasi.
- [ ] Aku dapat memakai else untuk kondisi selain if.
- [ ] Aku dapat memakai elif untuk pilihan tambahan.
- [ ] Aku menguji nilai batas.

## Project Brief
- **title:** Penentu Lencana Petualang
- **description:** Program yang menentukan lencana berdasarkan jumlah bintang dengan tiga kategori.
- **instructions:** Buat variabel bintang. Gunakan if/elif/else untuk memberi Emas jika minimal 10, Perak jika minimal 5, dan Perunggu jika di bawah 5. Tampilkan lencana dan jumlah bintang.
- **referenceUrl:** ""

## Proyek utama — Penentu Lencana Petualang
~~~python
bintang = 7

print("=== HASIL PETUALANG ===")
if bintang >= 10:
    lencana = "Emas"
elif bintang >= 5:
    lencana = "Perak"
else:
    lencana = "Perunggu"

print("Jumlah bintang:", bintang)
print("Lencana:", lencana)
~~~

Output:
~~~text
=== HASIL PETUALANG ===
Jumlah bintang: 7
Lencana: Perak
~~~

**Skenario uji:** jalankan untuk 12, 10, 7, 5, 4, dan 0 bintang. Pastikan setiap nilai masuk kategori sesuai batas.
**Kriteria keberhasilan:** hanya satu kategori dipilih; titik dua dan indentasi benar; nilai batas diuji.
**Troubleshooting:** jika terjadi IndentationError, periksa spasi di awal baris blok. Jika kategori salah, cek urutan dan operator perbandingan.

## Bonus Mission (opsional)
Tambahkan kategori khusus "Lencana Istimewa" untuk 20 bintang atau lebih. Letakkan kondisinya di urutan yang benar sebelum kategori Emas.

## Cek Pemahaman
**Pertanyaan:** Apa fungsi else pada percabangan?
- **A:** Menjalankan blok ketika kondisi if tidak terpenuhi.
- **B:** Mengulang blok berkali-kali.

**Kunci A.** **Feedback benar:** Tepat! else menjadi pilihan ketika kondisi sebelumnya tidak terpenuhi. **Feedback salah:** Pengulangan dilakukan dengan loop; else pada contoh ini menyediakan jalur pilihan lain.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Kata kunci untuk memulai percabangan adalah...**
- A. print
- B. input
- C. if
- D. type
**Kunci C.** if memeriksa kondisi sebelum menjalankan blok.

**2. Tanda yang ditulis setelah kondisi if adalah...**
- A. Titik koma (;)
- B. Titik dua (:)
- C. Tanda tanya (?)
- D. Koma (,)
**Kunci B.** Titik dua menandai awal blok yang mengikuti kondisi.

**3. Apa kegunaan elif?**
- A. Menambahkan kondisi pilihan lain
- B. Mengakhiri Python
- C. Menampilkan komentar
- D. Mengubah angka menjadi teks
**Kunci A.** elif memungkinkan Python memeriksa kondisi alternatif jika kondisi sebelumnya False.

**4. Pada struktur sederhana `if ... else` tanpa `elif`, blok mana yang berjalan jika kondisi `if` bernilai False?**
- A. Blok if
- B. Semua blok sekaligus
- C. Tidak ada blok
- D. Blok else
**Kunci D.** Dalam struktur sederhana `if ... else`, blok else berjalan ketika kondisi if bernilai False.

**5. Mengapa indentasi penting?**
- A. Untuk memperbesar huruf
- B. Untuk memberi tahu Python baris mana yang termasuk blok
- C. Untuk mengubah angka menjadi desimal
- D. Untuk membuat komentar
**Kunci B.** Indentasi menentukan struktur blok kode Python.

---

# Topik 08 — Keputusan Bertingkat dan Input Aman

## Hasil belajar
Siswa membuat percabangan di dalam percabangan, menggabungkan kondisi dengan and/or, memeriksa rentang nilai, serta menangani input angka yang tidak sesuai secara sederhana menggunakan isdecimal().

## 12 learning nodes

### 1. Misi Proyek
Buat **Gerbang Misi Aman**. Program meminta kode level berupa angka, memeriksa apakah input berisi digit, lalu menentukan apakah pemain memenuhi syarat untuk masuk ke misi.

### 2. Kenali Konsep
Keputusan bertingkat adalah keputusan di dalam keputusan lain. Misalnya, sebelum memeriksa apakah pemain punya energi cukup, program lebih dulu memeriksa apakah tiket masuk tersedia. Input juga perlu diperiksa agar program tidak langsung mengubah teks sembarang menjadi angka.

### 3. Kenali Sintaks
~~~python
tiket = True
energi = 8

if tiket:
    if energi >= 5:
        print("Misi dibuka")
    else:
        print("Energi belum cukup")
else:
    print("Periksa tiket dahulu")
~~~
Hasil: Misi dibuka. Python memeriksa tiket lebih dulu. Pemeriksaan energi hanya dilakukan jika tiket True.

### 4. Baca dan Telusuri Kode
~~~python
kode = input("Masukkan angka level: ")

if kode.isdecimal():
    level = int(kode)
    print("Level:", level)
else:
    print("Masukkan angka bulat 0 atau lebih")
~~~
isdecimal() memeriksa apakah semua karakter dalam teks adalah digit desimal yang dapat dikonversi menjadi bilangan bulat. Jika benar, teks dapat diubah dengan int(). Jika tidak, program menampilkan pesan yang membantu.

### 5. Rancang Solusi
Gerbang misi memiliki aturan:
1. Input level harus berupa digit.
2. Level harus berada pada rentang 1 sampai 5.
3. Pemain harus memiliki tiket dan energi minimal 5.
4. Program harus menampilkan alasan ketika misi belum dapat dibuka.

Buat urutan pemeriksaan dari validasi input, rentang level, lalu syarat pemain.

### 6. Praktik 1 — Percabangan bertingkat
~~~python
punya_tiket = True
energi = 3

if punya_tiket:
    if energi >= 5:
        print("Boleh masuk")
    else:
        print("Isi energi dulu")
else:
    print("Tiket belum ada")
~~~
Hasil: Isi energi dulu. Ubah energi menjadi 6; sekarang hasilnya Boleh masuk.

### 7. Praktik 2 — Memeriksa beberapa kondisi
~~~python
punya_tiket = True
energi = 7

if punya_tiket and energi >= 5:
    print("Syarat lengkap")
else:
    print("Syarat belum lengkap")
~~~
and memastikan kedua syarat terpenuhi. Ubah punya_tiket menjadi False untuk melihat jalur else.

### 8. Praktik 3 — Memeriksa input sebelum konversi
~~~python
teks_level = input("Level (angka bulat 0 atau lebih): ")

if teks_level.isdecimal():
    level = int(teks_level)
    print("Level diterima:", level)
else:
    print("Input belum valid. Coba gunakan angka.")
~~~
Coba masukkan 3, lalu coba kata tiga. Angka diterima; kata ditolak dengan pesan yang ramah. isdecimal() menerima teks yang seluruh karakternya berupa digit; latihan ini menerima angka bulat 0 atau lebih, bukan bilangan negatif atau desimal.

### 9. Rangkai Program Lengkap
~~~python
print("=== GERBANG MISI AMAN ===")
teks_level = input("Pilih level 1 sampai 5: ")

if teks_level.isdecimal():
    level = int(teks_level)

    if level >= 1 and level <= 5:
        punya_tiket = True
        energi = 6

        if punya_tiket and energi >= 5:
            print("Level", level, "dibuka. Selamat bermain!")
        else:
            print("Syarat pemain belum lengkap.")
    else:
        print("Pilih angka dari 1 sampai 5.")
else:
    print("Input harus berupa angka bulat.")
~~~

Contoh sesi dengan input 3:
~~~text
=== GERBANG MISI AMAN ===
Pilih level 1 sampai 5: 3
Level 3 dibuka. Selamat bermain!
~~~

### 10. Uji Program
| Input | Hasil yang diharapkan |
|---|---|
| 3 | Level diterima dan misi dibuka |
| 1 | Level batas bawah diterima |
| 5 | Level batas atas diterima |
| 0 | Pesan pilih angka 1 sampai 5 |
| 6 | Pesan pilih angka 1 sampai 5 |
| tiga | Pesan input harus berupa angka |
| kosong lalu Enter | Pesan input harus berupa angka |

### 11. Debugging
- **ValueError:** int() dijalankan sebelum memeriksa teks. Pastikan konversi berada di dalam blok if setelah isdecimal().
- **Level di luar batas diterima:** tambahkan pemeriksaan level >= 1 and level <= 5.
- **IndentationError:** periksa indentasi setiap blok if di dalam blok lain.
- **Input negatif ditolak:** isdecimal() tidak menerima tanda minus atau titik desimal. Untuk latihan ini, aturan memang hanya menerima angka bulat 0 atau lebih.
- **Syarat dianggap lengkap padahal satu tidak:** gunakan and ketika semua syarat wajib benar.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat membuat if di dalam if.
- [ ] Aku dapat menggabungkan syarat dengan and.
- [ ] Aku dapat memeriksa rentang angka.
- [ ] Aku tahu isdecimal() memeriksa isi teks.
- [ ] Aku memeriksa input sebelum mengubahnya dengan int().

## Project Brief
- **title:** Gerbang Misi Aman
- **description:** Program yang memeriksa input level, batas level, tiket, dan energi sebelum membuka misi.
- **instructions:** Minta input angka level. Periksa dengan isdecimal() sebelum int(). Terima level 1–5. Periksa tiket dan energi dengan and, lalu tampilkan pesan sesuai hasil.
- **referenceUrl:** ""

## Proyek utama — Gerbang Misi Aman
~~~python
print("=== GERBANG MISI AMAN ===")
teks_level = input("Pilih level 1 sampai 5: ")

if teks_level.isdecimal():
    level = int(teks_level)

    if level >= 1 and level <= 5:
        punya_tiket = True
        energi = 6

        if punya_tiket and energi >= 5:
            print("Level", level, "dibuka. Selamat bermain!")
        else:
            print("Syarat pemain belum lengkap.")
    else:
        print("Pilih angka dari 1 sampai 5.")
else:
    print("Input harus berupa angka bulat.")
~~~

**Skenario uji:** input 3, 1, 5, 0, 6, kata tiga, dan input kosong. Pastikan input tidak valid tidak menyebabkan ValueError.
**Kriteria keberhasilan:** input diperiksa sebelum int(), rentang 1–5 diterapkan, kondisi tiket dan energi digabungkan dengan and, serta setiap jalur memberi pesan yang sesuai.
**Troubleshooting:** periksa urutan validasi → konversi → rentang → syarat pemain. Pastikan setiap blok memiliki indentasi yang benar.

## Bonus Mission (opsional)
Tambahkan pilihan jalur A atau B. Minta pemain memasukkan huruf A atau B. Bandingkan input secara langsung dengan "A" atau "B", lalu gunakan or dan percabangan untuk memberi pesan berbeda sesuai jalur yang dipilih. Untuk latihan ini, minta pemain memakai huruf kapital agar belum perlu menggunakan metode string yang dipelajari pada topik berikutnya.

## Cek Pemahaman
**Pertanyaan:** Mengapa teks input perlu diperiksa dengan isdecimal() sebelum int() pada contoh ini?
- **A:** Agar teks otomatis menjadi huruf besar.
- **B:** Agar program memastikan teks berisi digit sebelum konversi angka.

**Kunci B.** **Feedback benar:** Tepat! Pemeriksaan membantu mencegah ValueError ketika pengguna mengetik kata atau input kosong. **Feedback salah:** isdecimal() bukan pengubah huruf; fungsinya memeriksa apakah string berisi digit.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa yang dimaksud percabangan bertingkat?**
- A. Mengulang instruksi selama kondisi bernilai True
- B. Membandingkan dua nilai
- C. Menulis keputusan di dalam blok keputusan lain
- D. Menyimpan beberapa nilai dalam list
**Kunci C.** Percabangan bertingkat berarti ada if di dalam blok if atau else lainnya.

**2. Apa hasil dari True and False?**
- A. True
- B. False
- C. 1
- D. Error
**Kunci B.** and hanya True jika kedua sisi True.

**3. Apa fungsi isdecimal() pada string?**
- A. Memeriksa apakah isinya digit
- B. Menghitung jumlah karakter
- C. Mengubah teks menjadi huruf besar
- D. Menghapus spasi
**Kunci A.** isdecimal() menghasilkan Boolean True jika seluruh karakter string berupa digit desimal yang dapat dipakai untuk membentuk bilangan bulat.

**4. Mengapa int(teks) sebaiknya dilakukan setelah validasi?**
- A. Agar angka dapat ditampilkan di layar
- B. Agar teks berubah menjadi huruf besar
- C. Agar konversi dilakukan berulang kali
- D. Agar teks yang bukan angka tidak langsung menyebabkan ValueError
**Kunci D.** Konversi teks seperti "tiga" dengan int() menimbulkan ValueError, sehingga input perlu diperiksa dahulu.

**5. Jika level harus minimal 1 dan maksimal 5, kondisi yang tepat adalah...**
- A. level < 1 or level > 5
- B. level >= 1 and level <= 5
- C. level == 1 and level == 5
- D. level >= 5 or level <= 1
**Kunci B.** Kedua batas harus dipenuhi bersamaan, sehingga digunakan and.
