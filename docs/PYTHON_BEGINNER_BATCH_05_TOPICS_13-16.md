# Python Beginner — Materi Lengkap, Batch 05 (Topik 13–16)

**Status:** Authoring selesai; audit struktural lulus; seluruh listing kode Python telah dieksekusi atau diperiksa sesuai skenario yang diharapkan.
**Sasaran:** Kelas 4–6 SD. **Baseline:** Python 3.12+, standard library saja.

---

# Topik 13 — Menyimpan Banyak Data dengan List

## Hasil belajar
Siswa membuat list, membaca item dengan indeks, menambah, mengubah, dan menghapus item, serta menelusuri isi list dengan perulangan.

## 12 learning nodes

### 1. Misi Proyek
Buat **Daftar Bekal Petualangan**. Program menyimpan beberapa barang dalam satu list, lalu menampilkan dan memperbarui daftar tersebut.

### 2. Kenali Konsep
Variabel biasa menyimpan satu nilai. List dapat menyimpan beberapa nilai dalam satu wadah yang berurutan. Setiap item memiliki posisi yang disebut indeks. Indeks dimulai dari 0.

### 3. Kenali Sintaks
```python
bekal = ["air", "roti", "apel"]
print(bekal)
print(bekal[0])
print(bekal[2])
```
Output:
```text
['air', 'roti', 'apel']
air
apel
```
Item pertama berada pada indeks 0. Item ketiga berada pada indeks 2.

### 4. Baca dan Telusuri Kode
```python
alat = ["peta", "kompas"]
alat.append("senter")
print(alat)

alat[0] = "peta kecil"
print(alat)

alat.remove("kompas")
print(alat)
```
Output:
```text
['peta', 'kompas', 'senter']
['peta kecil', 'kompas', 'senter']
['peta kecil', 'senter']
```
`append()` menambah item di akhir. Penugasan pada indeks mengganti item. `remove()` menghapus item berdasarkan nilainya.

### 5. Rancang Solusi
Untuk mengelola daftar bekal:
1. buat list berisi beberapa barang,
2. tampilkan item satu per satu,
3. tambahkan barang yang terlupa,
4. ubah nama barang jika perlu,
5. hapus barang yang tidak dibawa.

Periksa bahwa item yang ingin diubah atau dihapus memang ada.

### 6. Praktik 1 — Membaca isi list
```python
buah = ["mangga", "pisang", "jeruk"]
print(buah[0])
print(buah[1])
print(len(buah))
```
Output:
```text
mangga
pisang
3
```
Ubah isi list dan prediksi hasilnya sebelum menjalankan kode.

### 7. Praktik 2 — Menambah dan mengubah item
```python
tugas = ["membaca", "menggambar"]
tugas.append("bersepeda")
tugas[1] = "mewarnai"
print(tugas)
```
Output: `['membaca', 'mewarnai', 'bersepeda']`. Perhatikan bahwa indeks 1 menunjuk item kedua.

### 8. Praktik 3 — Menghapus dan menelusuri
```python
warna = ["merah", "biru", "hijau"]
warna.remove("biru")

for pilihan in warna:
    print("Warna:", pilihan)
```
Output:
```text
Warna: merah
Warna: hijau
```
for mengambil item list satu per satu. `remove()` akan menimbulkan `ValueError` jika nilai yang diminta tidak ada.

### 9. Rangkai Program Lengkap
```python
bekal = ["air", "roti", "apel"]

print("Daftar bekal:")
for barang in bekal:
    print("-", barang)

bekal.append("pisang")
bekal[1] = "roti gandum"
bekal.remove("apel")

print("Daftar bekal terbaru:")
for barang in bekal:
    print("-", barang)
print("Jumlah barang:", len(bekal))
```
Output:
```text
Daftar bekal:
- air
- roti
- apel
Daftar bekal terbaru:
- air
- roti gandum
- pisang
Jumlah barang: 3
```

### 10. Uji Program
| Uji | Tindakan | Hasil yang diharapkan |
|---|---|---|
| 1 | Baca indeks 0 dari `["air", "roti"]` | `air` |
| 2 | Tambahkan `"apel"` | Apel menjadi item terakhir |
| 3 | Ubah indeks 1 menjadi `"biskuit"` | Item kedua berubah |
| 4 | Hapus `"air"` | Air tidak lagi ada |
| 5 | Telusuri list tiga item | Tiga item tampil berurutan |

### 11. Debugging
- **IndexError:** indeks tidak tersedia. Untuk list berisi tiga item, indeksnya 0, 1, dan 2.
- **ValueError saat remove():** nilai yang akan dihapus tidak ditemukan dalam list.
- **Item berubah di posisi yang salah:** ingat indeks dimulai dari 0.
- **List kosong:** list `[]` tidak memiliki indeks yang bisa dibaca; periksa panjangnya sebelum mengakses item.
- **Jumlah item tidak sesuai:** hitung kembali operasi append dan remove.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu list menyimpan beberapa item secara berurutan.
- [ ] Aku dapat membaca item dengan indeks.
- [ ] Aku dapat menambah item memakai append().
- [ ] Aku dapat mengubah item dan menghapus item dengan remove().
- [ ] Aku dapat menelusuri list dengan for dan menghitung item dengan len().

## Project Brief
- **title:** Daftar Bekal Petualangan
- **description:** Program yang menyimpan daftar barang petualangan dan memperlihatkan daftar sebelum serta sesudah diperbarui.
- **instructions:** Buat list berisi tiga barang. Tampilkan semua barang dengan for. Tambahkan satu barang, ubah satu item melalui indeks, hapus satu barang yang ada, lalu tampilkan daftar terbaru dan jumlah barang.
- **referenceUrl:** ""

## Proyek utama — Daftar Bekal Petualangan
```python
bekal = ["air minum", "roti", "pisang"]

print("=== BEKAL AWAL ===")
for barang in bekal:
    print("-", barang)

bekal.append("biskuit")
bekal[1] = "roti isi"
bekal.remove("pisang")

print("=== BEKAL TERBARU ===")
for barang in bekal:
    print("-", barang)

print("Total barang:", len(bekal))
```
Output:
```text
=== BEKAL AWAL ===
- air minum
- roti
- pisang
=== BEKAL TERBARU ===
- air minum
- roti isi
- biskuit
Total barang: 3
```
**Skenario uji:** mulai dengan dua item; tambahkan satu item; ubah item pertama; hapus item yang ada. Coba juga list kosong dan pastikan tidak membaca indeks sebelum ada item.
**Kriteria keberhasilan:** operasi list menghasilkan isi dan jumlah yang tepat; urutan item terjaga; seluruh item dapat ditampilkan.
**Troubleshooting:** periksa indeks sebelum mengubah item dan pastikan nilai yang akan dihapus memang terdapat dalam list.

## Bonus Mission (opsional)
Tambahkan dua barang lagi. Gunakan `if len(bekal) >= 5:` untuk menampilkan pesan “Tas hampir penuh!”. Jangan menghapus barang secara otomatis.

## Cek Pemahaman
**Pertanyaan:** Perintah apa yang menambahkan item baru di akhir list?
- **A:** `remove()`
- **B:** `append()`

**Kunci B.** **Feedback benar:** Betul! append() menambahkan item baru di bagian akhir list. **Feedback salah:** remove() menghapus item; append() digunakan untuk menambahkan item.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa kegunaan list?**
- A. Menyimpan hanya satu angka
- B. Menutup perulangan
- C. Menyimpan beberapa item dalam satu urutan
- D. Mengurutkan item secara otomatis
**Kunci C.** List mengelompokkan beberapa item sehingga dapat dibaca dan dikelola bersama.

**2. Apa hasil dari `buah[0]` jika `buah = ["apel", "jeruk"]`?**
- A. apel
- B. jeruk
- C. 0
- D. Seluruh list
**Kunci A.** Indeks 0 menunjuk item pertama.

**3. Metode untuk menambah item di akhir list adalah...**
- A. `upper()`
- B. `append()`
- C. `strip()`
- D. `remove()`
**Kunci B.** append() menambahkan satu item di akhir list.

**4. Jika `angka = [4, 7, 9]`, apa hasil setelah `angka[1] = 5`?**
- A. [5, 4, 9]
- B. [4, 7, 5]
- C. [4, 5, 9]
- D. [4, 7, 9, 5]
**Kunci C.** Indeks 1 adalah item kedua, sehingga angka 7 diganti menjadi 5.

**5. Apa yang dilakukan `len(["a", "b", "c"])`?**
- A. Menghapus tiga item
- B. Mengambil item terakhir
- C. Menambahkan item
- D. Menghasilkan jumlah item, yaitu 3
**Kunci D.** len() menghitung banyak item dalam list.

---

# Topik 14 — Fungsi: Membuat Bagian Program yang Bisa Dipakai Lagi

## Hasil belajar
Siswa mendefinisikan dan memanggil fungsi, mengirim nilai melalui parameter, mengembalikan hasil dengan `return`, dan membedakan nilai yang dicetak dengan nilai yang dikembalikan.

## 12 learning nodes

### 1. Misi Proyek
Buat **Kotak Peralatan Fungsi**. Program memiliki fungsi untuk menghitung total poin dan fungsi lain untuk menampilkan nama pemain beserta hasilnya.

### 2. Kenali Konsep
Fungsi adalah bagian program yang diberi nama dan dapat dipanggil saat dibutuhkan. Fungsi membantu kita menghindari penulisan instruksi yang sama berkali-kali. Kita dapat mengirim informasi ke fungsi dan menerima hasilnya kembali.

### 3. Kenali Sintaks
```python
def sapa():
    print("Halo, petualang!")

sapa()
sapa()
```
Output:
```text
Halo, petualang!
Halo, petualang!
```
`def` digunakan untuk mendefinisikan fungsi. Baris `sapa()` memanggil fungsi tersebut.

### 4. Baca dan Telusuri Kode
```python
def sapa(nama):
    print("Halo,", nama)

sapa("Nara")
sapa("Bimo")
```
Output:
```text
Halo, Nara
Halo, Bimo
```
`nama` adalah parameter, yaitu tempat menerima nilai. "Nara" dan "Bimo" adalah argumen yang dikirim saat fungsi dipanggil.

### 5. Rancang Solusi
Untuk membuat fungsi penghitung poin:
1. tentukan nama fungsi yang menjelaskan tugasnya,
2. tentukan parameter yang dibutuhkan,
3. tulis proses di dalam fungsi,
4. gunakan return jika hasil perlu dipakai lagi,
5. panggil fungsi dengan nilai contoh.

### 6. Praktik 1 — Fungsi tanpa parameter
```python
def tampilkan_judul():
    print("=== PESTA ANGKA ===")

tampilkan_judul()
```
Ubah teks judul lalu panggil fungsi dua kali. Perhatikan bahwa isi fungsi baru berjalan ketika dipanggil.

### 7. Praktik 2 — Menggunakan parameter
```python
def tampilkan_poin(nama, poin):
    print(nama, "mendapat", poin, "poin")

tampilkan_poin("Luna", 10)
```
Output: `Luna mendapat 10 poin`. Coba panggil lagi dengan nama dan nilai berbeda.

### 8. Praktik 3 — Mengembalikan nilai
```python
def tambah_poin(poin, bonus):
    total = poin + bonus
    return total

hasil = tambah_poin(8, 2)
print("Total:", hasil)
```
Output: `Total: 10`. return mengirim nilai kembali ke bagian program yang memanggil fungsi. Nilai tersebut dapat disimpan di variabel.

### 9. Rangkai Program Lengkap
```python
def hitung_total(poin_awal, bonus):
    return poin_awal + bonus

def tampilkan_hasil(nama, total):
    print(nama, "memiliki", total, "poin")

poin = hitung_total(12, 3)
tampilkan_hasil("Raka", poin)
```
Output: `Raka memiliki 15 poin`. Fungsi pertama menghitung dan mengembalikan hasil. Fungsi kedua menampilkan hasil.

### 10. Uji Program
| Pemanggilan | Hasil yang diharapkan |
|---|---|
| `hitung_total(5, 2)` | 7 |
| `hitung_total(0, 0)` | 0 |
| `hitung_total(10, 1)` | 11 |
| `tampilkan_hasil("Ayu", 9)` | Ayu memiliki 9 poin |
| Memanggil fungsi sapaan dua kali | Sapaan tampil dua kali |

### 11. Debugging
- **Nama fungsi tidak dikenal:** pastikan definisi fungsi sudah ditulis sebelum fungsi dipanggil.
- **Kurang argumen:** cocokkan jumlah argumen dengan parameter yang diperlukan.
- **Hasil menjadi None:** fungsi mungkin hanya memakai print() dan tidak mengembalikan nilai dengan return.
- **IndentationError:** isi fungsi harus menjorok ke dalam blok def.
- **Return tidak tercapai:** periksa apakah return berada di jalur instruksi yang dijalankan.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu fungsi dibuat dengan def.
- [ ] Aku dapat memanggil fungsi menggunakan namanya.
- [ ] Aku tahu parameter menerima nilai dari argumen.
- [ ] Aku dapat memakai return untuk mengirim hasil.
- [ ] Aku dapat membedakan print() dan return.

## Project Brief
- **title:** Kotak Peralatan Fungsi
- **description:** Program dengan fungsi untuk menghitung total poin dan menampilkan hasil pemain.
- **instructions:** Buat fungsi hitung_total dengan dua parameter dan return. Buat fungsi tampilkan_hasil dengan dua parameter untuk mencetak nama dan total poin. Panggil kedua fungsi menggunakan data contoh.
- **referenceUrl:** ""

## Proyek utama — Kotak Peralatan Fungsi
```python
def hitung_total(poin_awal, bonus):
    return poin_awal + bonus

def tampilkan_hasil(nama, total):
    print(nama, "mengumpulkan", total, "poin.")

poin_luna = hitung_total(10, 5)

print("=== HASIL PETUALANG ===")
tampilkan_hasil("Luna", poin_luna)
```
Output:
```text
=== HASIL PETUALANG ===
Luna mengumpulkan 15 poin.
```
**Skenario uji:** panggil `hitung_total()` dengan poin 0, bonus 0, dan nilai lain. Gunakan hasil yang dikembalikan sebagai argumen untuk `tampilkan_hasil()`. Pastikan total yang ditampilkan benar.
**Kriteria keberhasilan:** fungsi dapat dipanggil; parameter menerima nilai; `return` menghasilkan total; hasil dapat disimpan dan dikirim ke fungsi lain.
**Troubleshooting:** jika hasil tidak bisa disimpan, pastikan fungsi memakai `return`, bukan hanya `print()`.

## Bonus Mission (opsional)
Buat fungsi `hitung_selisih(nilai_pertama, nilai_kedua)` yang mengembalikan nilai pertama dikurangi nilai kedua. Uji dengan pasangan 10 dan 3, lalu 3 dan 10.

## Cek Pemahaman
**Pertanyaan:** Apa kegunaan `return` di dalam fungsi?
- **A:** Mengirim nilai kembali kepada pemanggil fungsi.
- **B:** Mengulang fungsi tanpa henti.

**Kunci A.** **Feedback benar:** Tepat! Nilai dari return dapat disimpan atau digunakan oleh bagian program lain. **Feedback salah:** return bukan perintah untuk mengulang; return mengirim hasil kembali dan mengakhiri fungsi pada titik itu.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Kata kunci untuk mendefinisikan fungsi adalah...**
- A. if
- B. for
- C. while
- D. def
**Kunci D.** def memperkenalkan definisi fungsi beserta nama dan blok instruksinya.

**2. Apa yang dilakukan pemanggilan `sapa()` setelah fungsi sapa didefinisikan?**
- A. Menyiapkan fungsi agar bisa dipanggil nanti tanpa menjalankannya
- B. Menjalankan isi fungsi
- C. Mengirim nilai ke parameter fungsi
- D. Mengembalikan nilai dari fungsi tanpa menjalankan isi fungsi
**Kunci B.** Pemanggilan fungsi membuat instruksi di dalam fungsi dijalankan.

**3. Dalam `def sapa(nama):`, apa peran nama?**
- A. Parameter yang menerima nilai
- B. Argumen yang dikirim saat fungsi dipanggil
- C. Nama fungsi yang dipanggil dari bagian program lain
- D. Teks yang otomatis ditampilkan ke layar
**Kunci A.** Parameter adalah variabel pada definisi fungsi yang menerima argumen saat fungsi dipanggil.

**4. Apa perbedaan utama print() dan return?**
- A. print() dan return selalu menampilkan hasil dengan cara yang sama
- B. print() mengembalikan nilai yang dapat disimpan, sedangkan return hanya menampilkan teks
- C. print() menampilkan; return mengirim nilai kembali
- D. return menghentikan seluruh program, sedangkan print() menghentikan fungsi
**Kunci C.** print() ditujukan untuk menampilkan informasi, sedangkan return memberi hasil kepada pemanggil fungsi.

**5. Apa hasil dari fungsi berikut jika dipanggil dengan `jumlah(4, 3)`?**
```python
def jumlah(a, b):
    return a + b
```
- A. 4
- B. 3
- C. 43
- D. 7
**Kunci D.** Fungsi menjumlahkan dua angka, sehingga hasilnya 4 + 3 = 7.

---

# Topik 15 — Berpikir Sistematis: Uji dan Perbaiki Program

## Hasil belajar
Siswa memecah masalah menjadi langkah, mengenali kesalahan sintaks dan logika sederhana, membaca petunjuk error, serta menguji program dengan beberapa kasus termasuk nilai batas.

## 12 learning nodes

### 1. Misi Proyek
Buat **Tim Detektif Kode**. Siswa memeriksa program kecil yang memiliki kesalahan, mencari penyebabnya, memperbaikinya, lalu membuktikan perbaikannya melalui beberapa pengujian.

### 2. Kenali Konsep
Debugging adalah kegiatan mencari dan memperbaiki kesalahan. Program yang bisa berjalan belum tentu menghasilkan jawaban yang benar. Karena itu, kita perlu menguji hasilnya, bukan hanya melihat apakah program berhenti dengan normal.

### 3. Kenali Sintaks
Ada beberapa jenis kesalahan pemula:
- **SyntaxError:** aturan penulisan Python tidak tepat, misalnya tanda titik dua terlupa.
- **NameError:** nama variabel atau fungsi belum dikenal, mungkin karena salah ketik.
- **TypeError:** operasi dilakukan pada jenis nilai yang tidak cocok.
- **Kesalahan logika:** program berjalan, tetapi hasilnya tidak sesuai tujuan.

Contoh kesalahan sintaks:
```python
skor = 12
if skor >= 10
    print("Hebat!")
```
Perbaikan: tambahkan titik dua setelah kondisi.
```python
skor = 12
if skor >= 10:
    print("Hebat!")
```

### 4. Baca dan Telusuri Kode
Program berikut berjalan, tetapi hasilnya salah:
```python
harga = 5
jumlah = 3
total = harga + jumlah
print(total)
```
Program mencetak 8. Jika tujuan kita menghitung harga untuk tiga barang, operasi yang tepat adalah perkalian:
```python
harga = 5
jumlah = 3
total = harga * jumlah
print(total)
```
Hasilnya 15. Tidak semua bug menyebabkan pesan error.

### 5. Rancang Solusi
Sebelum memperbaiki program:
1. baca tujuan program,
2. tentukan input yang digunakan,
3. tulis hasil yang seharusnya,
4. jalankan atau telusuri kode,
5. bandingkan hasil nyata dan hasil harapan,
6. ubah satu bagian yang menjadi penyebab,
7. uji lagi agar perbaikan tidak menimbulkan masalah baru.

### 6. Praktik 1 — Temukan kesalahan sintaks
Kode:
```python
nama = "Ayu"
print("Halo", nama
```
Perbaiki dengan menambahkan tanda kurung tutup:
```python
nama = "Ayu"
print("Halo", nama)
```
Output: `Halo Ayu`.

### 7. Praktik 2 — Temukan nama yang salah
Kode:
```python
poin = 10
bonus = 2
total = poin + bonuz
print(total)
```
Petunjuk: Python tidak mengenal nama `bonuz`. Perbaiki menjadi:
```python
poin = 10
bonus = 2
total = poin + bonus
print(total)
```
Output: `12`.

### 8. Praktik 3 — Uji kesalahan logika
Kode:
```python
nilai = 80
if nilai > 80:
    print("Lulus")
else:
    print("Coba lagi")
```
Jika nilai 80 seharusnya lulus, kondisi harus menggunakan `>= 80`. Uji nilai 79, 80, dan 81 untuk memeriksa batas.

### 9. Rangkai Program Lengkap
```python
def hitung_total(harga, jumlah):
    return harga * jumlah

harga = 5
jumlah = 3
total = hitung_total(harga, jumlah)

print("Harga satu barang:", harga)
print("Jumlah barang:", jumlah)
print("Total belanja:", total)
```
Output:
```text
Harga satu barang: 5
Jumlah barang: 3
Total belanja: 15
```
Program dibagi menjadi fungsi perhitungan dan bagian yang menampilkan hasil. Uji dengan beberapa pasangan nilai.

### 10. Uji Program
| Kasus | Harga | Jumlah | Hasil yang diharapkan |
|---|---:|---:|---:|
| Normal | 5 | 3 | 15 |
| Jumlah satu | 7 | 1 | 7 |
| Jumlah nol | 9 | 0 | 0 |
| Harga nol | 0 | 4 | 0 |
| Nilai batas kelulusan | 80 | — | Lulus jika syaratnya >= 80 |

Pengujian batas membantu menemukan kesalahan seperti memakai `>` ketika seharusnya `>=`.

### 11. Debugging
- **SyntaxError:** baca baris yang ditunjuk dan periksa tanda kurung, tanda kutip, titik dua, serta susunan instruksi.
- **NameError:** periksa ejaan nama variabel; Python membedakan huruf besar dan kecil.
- **TypeError:** periksa apakah operasi menerima jenis nilai yang sesuai.
- **Hasil salah tanpa error:** telusuri rumus dan kondisi dengan contoh angka kecil.
- **Hanya menguji satu nilai:** tambahkan kasus normal, nol, dan nilai batas yang relevan.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat menjelaskan tujuan program sebelum mengubah kode.
- [ ] Aku dapat membedakan SyntaxError, NameError, TypeError, dan kesalahan logika sederhana.
- [ ] Aku membaca petunjuk error dan memeriksa baris terkait.
- [ ] Aku menuliskan hasil yang diharapkan sebelum menguji.
- [ ] Aku menguji kasus normal dan kasus batas.

## Project Brief
- **title:** Tim Detektif Kode
- **description:** Latihan memperbaiki program penghitung total belanja yang memiliki kesalahan, kemudian menguji hasilnya dengan beberapa data.
- **instructions:** Periksa fungsi penghitung total. Pastikan harga dikalikan jumlah barang. Perbaiki nama atau operasi yang keliru jika ada. Uji setidaknya tiga pasangan harga dan jumlah, termasuk jumlah nol.
- **referenceUrl:** ""

## Proyek utama — Tim Detektif Kode
Versi awal yang perlu diperiksa:
```python
def hitung_total(harga, jumlah):
    return harga + jumlah

harga = 6
jumlah = 4
total = hitung_total(harga, jumlah)
print("Total:", total)
```
Masalah: program menjumlahkan harga dan jumlah, padahal total belanja harus menghitung harga dikali jumlah.

Versi perbaikan:
```python
def hitung_total(harga, jumlah):
    return harga * jumlah

harga = 6
jumlah = 4
total = hitung_total(harga, jumlah)
print("Total:", total)
```
Output:
```text
Total: 24
```
**Skenario uji:** (6, 4) menghasilkan 24; (5, 1) menghasilkan 5; (8, 0) menghasilkan 0; (3, 2) menghasilkan 6.
**Kriteria keberhasilan:** siswa dapat menunjukkan kesalahan logika, memperbaiki operasi, dan menjelaskan bukti melalui hasil uji.
**Troubleshooting:** jangan mengubah beberapa hal sekaligus. Ubah bagian yang dicurigai, jalankan lagi, dan bandingkan dengan hasil yang sudah dihitung.

## Bonus Mission (opsional)
Buat fungsi `cek_kelulusan(nilai)` yang mengembalikan True jika nilai minimal 75 dan False jika kurang. Uji nilai 74, 75, dan 76. Periksa apakah batasnya tepat.

## Cek Pemahaman
**Pertanyaan:** Program berjalan tanpa error, tetapi hasil hitungnya salah. Jenis masalah ini disebut...
- **A:** Kesalahan logika
- **B:** SyntaxError

**Kunci A.** **Feedback benar:** Betul! Program dapat berjalan, tetapi instruksi atau rumusnya tidak sesuai tujuan. **Feedback salah:** SyntaxError terjadi ketika aturan penulisan kode keliru. Jika program berjalan tetapi hasilnya salah, periksa rumus atau kondisi karena itu kesalahan logika.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa tujuan debugging?**
- A. Mengubah nama variabel agar terlihat rapi
- B. Menjalankan program tanpa memeriksa hasilnya
- C. Mengganti semua perintah dengan komentar
- D. Menemukan dan memperbaiki kesalahan
**Kunci D.** Debugging membantu kita mencari penyebab masalah dan memperbaikinya.

**2. Kesalahan karena tanda titik dua setelah if terlupa biasanya termasuk...**
- A. Kesalahan logika
- B. SyntaxError
- C. Kesalahan warna
- D. IndexError
**Kunci B.** Python membutuhkan tanda titik dua untuk memulai blok if.

**3. Pesan NameError dapat muncul ketika...**
- A. Program mencetak teks
- B. List memiliki tiga item
- C. Nama variabel yang dipakai belum dikenal
- D. Angka dijumlahkan dengan angka
**Kunci C.** Periksa apakah nama variabel sudah dibuat dan ejaannya sama.

**4. Mengapa kita perlu menguji nilai batas?**
- A. Untuk memeriksa perilaku program di sekitar batas kondisi
- B. Agar program selalu lebih panjang
- C. Untuk mengganti semua variabel
- D. Agar tidak perlu membaca kode
**Kunci A.** Nilai batas dapat mengungkap kesalahan operator seperti > dan >=.

**5. Program menghasilkan 11 padahal seharusnya 24. Apa langkah yang paling tepat?**
- A. Menghapus semua kode
- B. Mengganti nama file saja
- C. Mengabaikan hasil
- D. Menelusuri rumus dan membandingkan hasil harapan dengan hasil nyata
**Kunci D.** Periksa proses perhitungan dan uji lagi setelah memperbaiki bagian yang salah.

---

# Topik 16 — Capstone: Aplikasi Teks Interaktif

## Hasil belajar
Siswa merancang dan membuat aplikasi berbasis teks sederhana yang menggabungkan variabel, input-output, kondisi, perulangan, string, list, dan fungsi. Siswa juga menguji beberapa pilihan dan memperbaiki kesalahan.

## 12 learning nodes

### 1. Misi Proyek
Buat **Pengelola Misi Harian**. Pengguna dapat melihat daftar misi, menambahkan misi, dan keluar melalui menu teks. Program memakai fungsi agar setiap tugas memiliki bagian yang jelas.

### 2. Kenali Konsep
Capstone adalah proyek akhir yang menggabungkan hal-hal yang sudah dipelajari. Kita tidak perlu mempelajari fitur baru yang rumit. Kita merancang alur:
1. tampilkan menu,
2. minta pilihan,
3. jalankan tindakan sesuai pilihan,
4. ulangi sampai pengguna memilih keluar.

List menyimpan misi. Fungsi membagi program menjadi bagian kecil. while menjaga menu tetap tampil sampai pengguna selesai.

### 3. Kenali Sintaks
Contoh menu:
```python
print("1. Lihat misi")
print("2. Tambah misi")
print("3. Keluar")

pilihan = input("Pilih menu: ")
```
Input dari `input()` selalu berupa string. Karena itu, bandingkan pilihan dengan teks seperti `"1"`, bukan angka 1, kecuali input diubah terlebih dahulu.

### 4. Baca dan Telusuri Kode
```python
misi = ["Membaca", "Menggambar"]

def tampilkan_misi():
    for item in misi:
        print("-", item)

tampilkan_misi()
```
Output:
```text
- Membaca
- Menggambar
```
Fungsi membaca list yang sudah dibuat. for menampilkan setiap item satu per satu.

### 5. Rancang Solusi
Rancang aplikasi dengan bagian:
- data: list bernama `daftar_misi`,
- fungsi tampilan: memperlihatkan semua misi,
- fungsi tambah: menerima teks dan menambahkannya ke list,
- menu: menerima pilihan pengguna,
- loop utama: mengulang menu hingga pilihan keluar.

Jangan memakai data pribadi. Gunakan nama misi rekaan atau aktivitas umum.

### 6. Praktik 1 — Membuat fungsi daftar
```python
daftar_misi = ["Membaca buku", "Merawat tanaman"]

def lihat_misi():
    print("Daftar misi:")
    for misi in daftar_misi:
        print("-", misi)

lihat_misi()
```
Tambahkan satu item langsung ke list lalu panggil fungsi lagi.

### 7. Praktik 2 — Menambah data
```python
daftar_misi = ["Membaca buku"]

def tambah_misi(teks):
    daftar_misi.append(teks)

tambah_misi("Menggambar")
print(daftar_misi)
```
Output: `['Membaca buku', 'Menggambar']`. Parameter teks menerima misi baru.

### 8. Praktik 3 — Mengulang menu
```python
pilihan = ""

while pilihan != "3":
    print("1. Halo")
    print("3. Keluar")
    pilihan = input("Pilih: ")

print("Sampai jumpa!")
```
Loop berlanjut selama pilihan bukan "3". Ketika pengguna memasukkan "3", kondisi menjadi False dan program keluar dari loop.

### 9. Rangkai Program Lengkap
Versi capstone berikut memiliki tiga pilihan: melihat misi, menambah misi, dan keluar.
```python
daftar_misi = ["Membaca buku", "Menggambar"]

def lihat_misi():
    print("\nDaftar misi:")
    if len(daftar_misi) == 0:
        print("Belum ada misi.")
    else:
        for indeks in range(len(daftar_misi)):
            print(indeks + 1, "-", daftar_misi[indeks])

def tambah_misi(teks):
    teks = teks.strip()
    if teks != "":
        daftar_misi.append(teks)
        print("Misi berhasil ditambahkan.")
    else:
        print("Misi tidak boleh kosong.")

pilihan = ""

while pilihan != "3":
    print("\n=== PENGELOLA MISI HARIAN ===")
    print("1. Lihat misi")
    print("2. Tambah misi")
    print("3. Keluar")

    pilihan = input("Pilih menu: ")

    if pilihan == "1":
        lihat_misi()
    elif pilihan == "2":
        teks_baru = input("Tulis misi baru: ")
        tambah_misi(teks_baru)
    elif pilihan == "3":
        print("Sampai jumpa!")
    else:
        print("Pilihan belum tersedia. Coba lagi.")
```

### 10. Uji Program
| Skenario | Langkah | Hasil yang diharapkan |
|---|---|---|
| Lihat daftar awal | Pilih 1 | Dua misi awal tampil |
| Tambah misi | Pilih 2, masukkan "Bermain bola" | Pesan berhasil ditambahkan |
| Lihat setelah tambah | Pilih 1 | Misi baru ikut tampil |
| Input kosong | Pilih 2, tekan Enter tanpa teks | Pesan misi tidak boleh kosong |
| Menu tidak dikenal | Masukkan 9 | Pesan pilihan belum tersedia |
| Keluar | Pilih 3 | Pesan sampai jumpa dan loop selesai |

### 11. Debugging
- **Menu tidak berhenti:** pastikan pilihan keluar dibandingkan sebagai string yang benar, yaitu `"3"`.
- **Misi kosong masuk ke list:** periksa hasil `strip()` dan kondisi teks tidak kosong.
- **Misi baru tidak tampil:** pastikan fungsi tambah memakai `append()` pada list yang sama.
- **Input menu tidak cocok:** input() menghasilkan string; bandingkan dengan "1", "2", dan "3".
- **Nama fungsi tidak dikenal:** pastikan fungsi didefinisikan sebelum loop menu memanggilnya.
- **Aplikasi terasa sulit diperbaiki:** uji satu fungsi lebih dulu sebelum menguji seluruh menu.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat menjelaskan tujuan aplikasi dan alur menunya.
- [ ] Aku menggunakan list untuk menyimpan beberapa misi.
- [ ] Aku menggunakan fungsi untuk melihat dan menambah misi.
- [ ] Aku menggunakan kondisi untuk memilih tindakan.
- [ ] Aku menggunakan loop agar menu dapat dipakai berulang.
- [ ] Aku menguji pilihan normal, input kosong, pilihan salah, dan keluar.

## Project Brief
- **title:** Pengelola Misi Harian
- **description:** Aplikasi teks sederhana untuk melihat daftar misi, menambahkan misi baru, dan keluar melalui menu.
- **instructions:** Buat list untuk menyimpan misi. Buat fungsi untuk menampilkan isi list dan menambah misi yang tidak kosong. Gunakan while untuk menampilkan menu berulang. Gunakan if/elif/else untuk menjalankan pilihan lihat, tambah, keluar, atau pesan pilihan salah.
- **referenceUrl:** ""

## Proyek utama — Pengelola Misi Harian
Kode lengkap:
```python
daftar_misi = ["Membaca buku", "Menggambar"]

def lihat_misi():
    print("\nDaftar misi:")
    if len(daftar_misi) == 0:
        print("Belum ada misi.")
    else:
        for indeks in range(len(daftar_misi)):
            print(indeks + 1, "-", daftar_misi[indeks])

def tambah_misi(teks):
    teks = teks.strip()
    if teks != "":
        daftar_misi.append(teks)
        print("Misi berhasil ditambahkan.")
    else:
        print("Misi tidak boleh kosong.")

pilihan = ""

while pilihan != "3":
    print("\n=== PENGELOLA MISI HARIAN ===")
    print("1. Lihat misi")
    print("2. Tambah misi")
    print("3. Keluar")

    pilihan = input("Pilih menu: ")

    if pilihan == "1":
        lihat_misi()
    elif pilihan == "2":
        teks_baru = input("Tulis misi baru: ")
        tambah_misi(teks_baru)
    elif pilihan == "3":
        print("Sampai jumpa!")
    else:
        print("Pilihan belum tersedia. Coba lagi.")
```

Contoh sesi:
```text
=== PENGELOLA MISI HARIAN ===
1. Lihat misi
2. Tambah misi
3. Keluar
Pilih menu: 1

Daftar misi:
1 - Membaca buku
2 - Menggambar

=== PENGELOLA MISI HARIAN ===
1. Lihat misi
2. Tambah misi
3. Keluar
Pilih menu: 2
Tulis misi baru: Bermain bola
Misi berhasil ditambahkan.

=== PENGELOLA MISI HARIAN ===
1. Lihat misi
2. Tambah misi
3. Keluar
Pilih menu: 3
Sampai jumpa!
```
**Skenario uji:** coba lihat daftar, tambah teks, tambah input kosong, masukkan pilihan tak dikenal, lihat daftar kembali, lalu keluar.
**Kriteria keberhasilan:** menu terus tampil sampai keluar; daftar dapat dibaca dan ditambah; input kosong ditolak; pilihan tidak dikenal diberi pesan; data list tetap konsisten selama program berjalan.
**Troubleshooting:** pastikan semua pilihan dibandingkan sebagai string. Periksa indentasi blok while dan kondisi if/elif/else. Uji fungsi lihat dan tambah secara terpisah sebelum menguji seluruh aplikasi.

## Bonus Mission (opsional)
Tambahkan pilihan keempat untuk menghitung jumlah misi menggunakan `len(daftar_misi)`. Jangan menghapus pilihan keluar. Uji jumlah sebelum dan sesudah menambah misi.

## Cek Pemahaman
**Pertanyaan:** Bagian mana yang membuat menu capstone dapat ditampilkan berulang kali sampai pengguna memilih keluar?
- **A:** `len()`
- **B:** `while`

**Kunci B.** **Feedback benar:** Betul! while mengulang menu selama kondisi keluar belum terpenuhi. **Feedback salah:** len() menghitung jumlah item; while mengatur pengulangan menu.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Struktur data yang digunakan untuk menyimpan banyak misi adalah...**
- A. float
- B. bool
- C. list
- D. komentar
**Kunci C.** List menyimpan banyak item dalam satu urutan.

**2. Mengapa aplikasi menggunakan fungsi?**
- A. Agar bagian program dapat dipisah dan dipanggil saat diperlukan
- B. Agar menu dapat mengulang tanpa perlu kondisi
- C. Agar data otomatis tersimpan ke file
- D. Agar setiap fungsi berjalan otomatis tanpa dipanggil
**Kunci A.** Fungsi membantu membagi program menjadi bagian yang memiliki tugas jelas.

**3. Mengapa pilihan menu dibandingkan dengan `"1"` dan bukan `1` pada contoh?**
- A. Karena angka 1 tidak boleh digunakan Python
- B. Karena input() menghasilkan string
- C. Karena list hanya berisi teks
- D. Karena while hanya menerima string
**Kunci B.** input() mengembalikan teks, sehingga pilihan dibandingkan dengan string.

**4. Apa yang menjaga menu tetap berjalan sampai pilihan keluar diberikan?**
- A. append()
- B. len()
- C. upper()
- D. while
**Kunci D.** while mengulang blok menu selama kondisi masih True.

**5. Mengapa fungsi tambah_misi memeriksa teks setelah strip()?**
- A. Agar semua huruf menjadi besar
- B. Agar list selalu kosong
- C. Agar input yang hanya berisi spasi tidak dianggap sebagai misi
- D. Agar program langsung keluar
**Kunci C.** strip() menghapus spasi tepi; setelah itu teks kosong dapat ditolak.
