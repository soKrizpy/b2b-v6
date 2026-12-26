# Python Beginner — Final Boss (20 Soal)

**Status:** Final — audit editorial, struktural, kunci, penjelasan, dan eksekusi listing selesai.  
**Sasaran:** Kelas 4–6 SD.  
**Baseline:** Python 3.12+; konsep hanya dari Topik 1–16.  
**Aturan:** 20 soal, masing-masing empat opsi, tepat satu jawaban benar. Distribusi kunci A/B/C/D masing-masing lima soal.

## Petunjuk untuk siswa

Baca setiap soal dengan teliti. Pilih satu jawaban yang paling tepat. Beberapa soal meminta kamu menelusuri kode atau memilih cara memperbaiki program. Tidak perlu menebak cepat; pikirkan urutan instruksinya.

---

## Soal 1 — Output program

Perhatikan kode berikut:

```python
print("Mulai")
print("Belajar Python")
```

Apa yang tampil?

- A. Dua baris: `Mulai`, lalu `Belajar Python`
- B. Satu baris: `Mulai Belajar Python`
- C. Dua baris dengan urutan terbalik
- D. Tidak ada teks yang tampil

**Kunci: A.** Setiap pemanggilan `print()` menampilkan teks dan berpindah ke baris berikutnya. Karena itu, kedua teks muncul pada dua baris sesuai urutan instruksi.

## Soal 2 — Tipe data

Perhatikan:

```python
jumlah = 8
pesan = "8"
```

Pernyataan yang benar adalah...

- A. Kedua nilai bertipe `float`
- B. `jumlah` adalah bilangan bulat, sedangkan `pesan` adalah teks
- C. Keduanya bertipe `bool`
- D. `jumlah` adalah teks, sedangkan `pesan` bilangan bulat

**Kunci: B.** Angka 8 tanpa tanda kutip adalah bilangan bulat (`int`). Nilai "8" di dalam tanda kutip adalah teks (`str`), walaupun bentuknya terlihat seperti angka.

## Soal 3 — Memperbarui variabel

Apa hasil kode berikut?

```python
poin = 4
poin = poin + 3
print(poin)
```

- A. 3
- B. 4
- C. 7
- D. 43

**Kunci: C.** Python mengambil nilai lama `poin` yaitu 4, menambahkan 3, lalu menyimpan hasil 7 kembali ke variabel yang sama.

## Soal 4 — Input dan konversi

Program menerima jumlah benda dari `input()`. Baris mana yang tepat jika hasil input akan dipakai untuk penjumlahan angka?

- A. `jumlah = print(input("Jumlah: "))`
- B. `jumlah = str(input("Jumlah: "))`
- C. `jumlah = bool(input("Jumlah: "))`
- D. `jumlah = int(input("Jumlah: "))`

**Kunci: D.** `input()` menghasilkan teks. `int()` mengubah teks angka seperti "5" menjadi bilangan bulat sehingga dapat dihitung secara numerik.

## Soal 5 — Operasi hitung

Satu kotak berisi 6 pensil. Ada 4 kotak. Berapa hasil dari `6 * 4`?

- A. 24
- B. 10
- C. 2
- D. 64

**Kunci: A.** Perkalian menghitung jumlah pensil dalam beberapa kotak yang isinya sama: 6 pensil × 4 kotak = 24 pensil.

## Soal 6 — Perbandingan dan logika

Diketahui:

```python
umur = 11
punya_tiket = True
boleh_masuk = umur >= 10 and punya_tiket
print(boleh_masuk)
```

Apa hasilnya?

- A. `False`, karena umur harus lebih dari 11
- B. `True`, karena kedua syarat bernilai benar
- C. `11`, karena umur adalah angka
- D. Terjadi `SyntaxError`

**Kunci: B.** Operator `and` menghasilkan True jika kedua bagian benar. Umur 11 memenuhi `umur >= 10`, dan `punya_tiket` juga True.

## Soal 7 — Percabangan

Perhatikan:

```python
nilai = 75

if nilai >= 80:
    print("Hebat")
elif nilai >= 70:
    print("Bagus")
else:
    print("Coba lagi")
```

Apa yang tercetak?

- A. Hebat
- B. Coba lagi
- C. Tidak ada output
- D. Bagus

**Kunci: D.** Nilai 75 tidak memenuhi syarat pertama (minimal 80), tetapi memenuhi syarat kedua (minimal 70). Maka cabang `elif` dijalankan.

## Soal 8 — Input aman

Program meminta angka pilihan dari pengguna. Mengapa program perlu memeriksa apakah teks input berisi angka sebelum mengubahnya dengan `int()`?

- A. Agar semua input menjadi huruf besar
- B. Agar program otomatis mengulang tanpa kondisi
- C. Agar teks seperti "apel" tidak langsung menyebabkan kesalahan saat dikonversi
- D. Agar `int()` menghasilkan bilangan desimal

**Kunci: C.** `int()` dapat mengubah teks angka, tetapi teks seperti "apel" bukan bentuk bilangan bulat yang valid. Pemeriksaan input membantu program memberi pesan yang ramah.

## Soal 9 — Perulangan while

Apa output kode berikut?

```python
hitung = 1
while hitung <= 3:
    print(hitung)
    hitung = hitung + 1
```

- A. 1, 2, dan 3 pada baris terpisah
- B. 1 saja
- C. 1, 2, 3, dan 4
- D. Program mengulang tanpa berhenti

**Kunci: A.** Nilai dimulai dari 1 dan bertambah satu setiap putaran. Saat nilainya menjadi 4, kondisi `4 <= 3` salah sehingga loop berhenti.

## Soal 10 — Perulangan for dan range

Apa angka yang dicetak oleh kode berikut?

```python
for nomor in range(2, 5):
    print(nomor)
```

- A. 2, 3, 4, 5
- B. 1, 2, 3, 4
- C. 2, 3, 4
- D. 5 saja

**Kunci: C.** `range(2, 5)` dimulai dari 2 dan berhenti sebelum 5. Jadi angka yang dihasilkan adalah 2, 3, dan 4.

## Soal 11 — Mengendalikan perulangan

Perhatikan:

```python
for angka in range(1, 6):
    if angka == 3:
        continue
    print(angka)
```

Angka mana yang tidak dicetak?

- A. 1
- B. 3
- C. 4
- D. 5

**Kunci: B.** Saat `angka` bernilai 3, `continue` melewati sisa instruksi pada putaran itu dan melanjutkan ke putaran berikutnya.

## Soal 12 — String

Apa hasil kode berikut?

```python
kata = "Python"
print(kata.upper())
```

- A. `python`
- B. `Python`
- C. `6`
- D. `PYTHON`

**Kunci: D.** Metode `upper()` menghasilkan teks dengan semua huruf menjadi kapital. Nilai string aslinya tidak perlu ditulis ulang untuk menampilkan hasil tersebut.

## Soal 13 — List dan indeks

Perhatikan:

```python
buah = ["apel", "mangga", "jeruk"]
print(buah[1])
```

Apa yang tampil?

- A. mangga
- B. apel
- C. jeruk
- D. 1

**Kunci: A.** Indeks list dimulai dari 0. Indeks 0 berisi apel, indeks 1 berisi mangga, dan indeks 2 berisi jeruk.

## Soal 14 — Menambah item list

Apa isi list setelah kode ini dijalankan?

```python
tugas = ["membaca"]
tugas.append("menggambar")
```

- A. `["menggambar"]`
- B. `["membaca"]`
- C. `["membaca", "menggambar"]`
- D. `["membaca", "menggambar", "append"]`

**Kunci: C.** `append()` menambahkan satu item ke bagian akhir list. Item lama tetap ada, lalu "menggambar" ditambahkan setelahnya.

## Soal 15 — Fungsi dan parameter

Perhatikan:

```python
def sapa(nama):
    print("Halo", nama)

sapa("Rani")
```

Apa yang dilakukan program?

- A. Menyimpan fungsi tanpa menjalankannya
- B. Menampilkan `Halo Rani`
- C. Menghapus variabel nama
- D. Menampilkan `Halo nama`

**Kunci: B.** Pemanggilan `sapa("Rani")` mengirim teks "Rani" sebagai argumen. Nilai itu diterima parameter `nama`, lalu dicetak oleh fungsi.

## Soal 16 — Return

Apa hasil kode berikut?

```python
def kali_dua(angka):
    return angka * 2

hasil = kali_dua(5)
print(hasil)
```

- A. 5
- B. 2
- C. 25
- D. 10

**Kunci: D.** Fungsi mengembalikan hasil 5 × 2, yaitu 10. Nilai itu disimpan di `hasil`, lalu ditampilkan.

## Soal 17 — Debugging nama variabel

Program berikut menghasilkan `NameError`. Perbaikan yang tepat adalah...

```python
skor = 12
print(skor_total)
```

- A. Ubah baris kedua menjadi `print(skor)`
- B. Ubah `print` menjadi `input`
- C. Tambahkan tanda kutip pada seluruh program
- D. Ganti angka 12 menjadi 0

**Kunci: A.** Variabel yang dibuat bernama `skor`, tetapi program mencoba memakai `skor_total` yang belum pernah dibuat. Gunakan nama yang sama atau definisikan variabel yang memang diperlukan.

## Soal 18 — Menguji nilai batas

Sebuah program menyatakan peserta lulus jika nilainya minimal 70. Kondisi mana yang tepat agar nilai 70 juga lulus?

- A. `nilai > 70`
- B. `nilai == 70`
- C. `nilai >= 70`
- D. `nilai < 70`

**Kunci: C.** "Minimal 70" berarti 70 atau lebih. Operator `>=` mencakup nilai yang sama dengan 70 dan nilai di atasnya.

## Soal 19 — Menggabungkan konsep

Perhatikan:

```python
daftar_poin = [2, 4, 3]
total = 0

for poin in daftar_poin:
    total = total + poin

print(total)
```

Apa hasilnya?

- A. 3
- B. 9
- C. 24
- D. 0

**Kunci: B.** Loop mengambil setiap nilai dalam list secara berurutan dan menambahkannya ke `total`: 0 + 2 + 4 + 3 = 9.

## Soal 20 — Memilih rancangan program

Kamu ingin membuat menu teks yang dapat dipakai berulang kali. Pengguna bisa melihat daftar, menambah item, atau memilih keluar. Rancangan yang paling sesuai adalah...

- A. Hanya memakai satu `print()` tanpa input
- B. Menghapus list setiap kali menu ditampilkan
- C. Memakai `return` tanpa mendefinisikan fungsi
- D. Menyimpan item dalam list, memakai fungsi untuk tugas menu, kondisi untuk pilihan, dan loop sampai pengguna keluar

**Kunci: D.** Rancangan ini membagi tugas dengan jelas: list menyimpan data, fungsi mengelompokkan pekerjaan, kondisi memilih tindakan, dan loop mengulang menu. Ini menggabungkan konsep yang dipelajari tanpa membutuhkan fitur di luar Beginner.

---

## Rekap kunci jawaban

| No. | Kunci | No. | Kunci |
|---:|:---:|---:|:---:|
| 1 | A | 11 | B |
| 2 | B | 12 | D |
| 3 | C | 13 | A |
| 4 | D | 14 | C |
| 5 | A | 15 | B |
| 6 | B | 16 | D |
| 7 | D | 17 | A |
| 8 | C | 18 | C |
| 9 | A | 19 | B |
| 10 | C | 20 | D |

**Distribusi:** A = 5, B = 5, C = 5, D = 5.

## Cakupan kompetensi

- Soal 1–4: instruksi, tipe data, variabel, input dan konversi.
- Soal 5–8: operasi hitung, logika, percabangan, dan validasi input.
- Soal 9–11: `while`, `for`, `range()`, dan `continue`.
- Soal 12–16: string, list, fungsi, parameter, dan `return`.
- Soal 17–20: debugging, pengujian batas, penelusuran list, dan integrasi capstone.

**Catatan QA:** Distribusi kunci A/B/C/D telah diverifikasi 5/5/5/5. Seluruh 15 listing kode yang ada dalam dokumen ini telah diperiksa pada Python 3.13.5: 14 listing deterministik berjalan dan contoh debugging pada Soal 17 menghasilkan `NameError` yang memang diharapkan. Review editorial akhir tetap memeriksa satu jawaban benar per soal, kesesuaian konsep dengan 16 topik Beginner, kejelasan distraktor, dan panjang opsi.
