# Python Intermediate — Final Boss (20 Soal)

**Status:** Draft asesmen akhir; menunggu review editorial dan verifikasi silang terhadap seluruh materi Intermediate.
**Sasaran:** SMP kelas 7–9.
**Baseline:** Python 3.12+; standard library saja.
**Format:** 20 soal pilihan ganda A–D. Data dan nama pada soal bersifat fiktif.

## Petunjuk
Baca setiap pertanyaan dengan teliti, lalu pilih satu jawaban paling tepat. Beberapa soal meminta kamu menelusuri kode atau menerapkan aturan program, bukan sekadar menghafal istilah.

---

### Soal 1 — Algoritma
Sebuah program harus menghitung jumlah biaya untuk beberapa tiket. Apa langkah terbaik sebelum menulis kode?

- A. Tentukan input, proses, dan output terlebih dahulu.
- B. Pilih warna tampilan program.
- C. Tulis semua perintah secara acak.
- D. Buat nama file sebanyak mungkin.

**Kunci: A.** Menentukan input, proses, dan output membantu kita memahami kebutuhan program dan menyusun algoritma yang runtut.

### Soal 2 — Mengolah Teks
Perhatikan kode berikut:

```python
nama = "  nara   putri  "
rapi = " ".join(nama.split())
print(rapi)
```

Apa outputnya?

- A. `  nara   putri  `
- B. `nara putri`
- C. `NARA PUTRI`
- D. `nara-putri`

**Kunci: B.** `split()` memisahkan kata sekaligus mengabaikan spasi berlebih; `join()` menggabungkannya kembali dengan satu spasi.

### Soal 3 — Tuple
Apa hasil dari kode berikut?

```python
ukuran = (12, 7)
lebar, tinggi = ukuran
print(tinggi)
```

- A. 12
- B. (12, 7)
- C. 7
- D. 2

**Kunci: C.** Unpacking memasangkan item pertama ke `lebar` dan item kedua ke `tinggi`.

### Soal 4 — Set
Diberikan dua set:

```python
robotik = {"Nara", "Bima"}
musik = {"Bima", "Sita"}
print(robotik & musik)
```

Apa yang ditampilkan?

- A. `{"Nara", "Sita"}`
- B. `{"Nara", "Bima", "Sita"}`
- C. `set()`
- D. `{"Bima"}`

**Kunci: D.** Operator `&` menghasilkan irisan, yaitu anggota yang ada pada kedua set.

### Soal 5 — Dictionary
Apa nilai yang dicetak?

```python
stok = {"pensil": 4}
stok["pensil"] = 9
print(stok["pensil"])
```

- A. 9
- B. 4
- C. `pensil`
- D. 2

**Kunci: A.** Assignment ke key yang sudah ada memperbarui value sebelumnya.

### Soal 6 — Struktur Bersarang
Perhatikan data berikut:

```python
tim = [
    {"nama": "Elang", "poin": 8},
    {"nama": "Rusa", "poin": 5}
]
print(tim[1]["nama"])
```

Apa outputnya?

- A. Elang
- B. Rusa
- C. 5
- D. poin

**Kunci: B.** Indeks 1 memilih dictionary kedua, lalu key `nama` mengambil nilai `Rusa`.

### Soal 7 — Fungsi
Apa yang dikembalikan fungsi ini ketika dipanggil dengan `hitung(6)`?

```python
def hitung(jumlah, bonus=2):
    return jumlah + bonus
```

- A. 2
- B. 6
- C. 8
- D. `None`

**Kunci: C.** Karena argumen bonus tidak diberikan, fungsi menggunakan nilai default 2; hasilnya 6 + 2.

### Soal 8 — Modul
Mengapa kode demo sering diletakkan di dalam kondisi berikut?

```python
if __name__ == "__main__":
    jalankan_demo()
```

- A. Agar fungsi tidak dapat dipanggil.
- B. Agar file otomatis berubah menjadi package.
- C. Agar semua import dibatalkan.
- D. Agar demo berjalan saat file dijalankan langsung, bukan saat hanya diimpor.

**Kunci: D.** Kondisi tersebut membedakan file yang dijalankan sebagai program utama dari file yang sedang diimpor sebagai modul.

### Soal 9 — Exception
Apa exception yang umumnya muncul dari `int("delapan")`?

- A. `ValueError`
- B. `KeyError`
- C. `IndexError`
- D. `NameError`

**Kunci: A.** Teks tersebut bukan representasi bilangan bulat yang dapat dikonversi oleh `int()`.

### Soal 10 — File Teks
Mode file apa yang menambahkan teks di akhir file tanpa mengganti isi sebelumnya?

- A. `"r"`
- B. `"a"`
- C. `"w"`
- D. `"x"`

**Kunci: B.** Mode append menambahkan isi baru di bagian akhir file yang sudah ada.

### Soal 11 — JSON
Fungsi apa yang membaca data JSON dari file yang sudah dibuka?

- A. `json.dump()`
- B. `json.write()`
- C. `json.load()`
- D. `json.save()`

**Kunci: C.** `json.load(file)` membaca isi file dan mengubah struktur JSON menjadi object Python yang sesuai.

### Soal 12 — CSV
Apa yang dihasilkan `csv.DictReader()` untuk setiap baris data?

- A. Integer
- B. Tuple tanpa nama kolom
- C. Satu string panjang
- D. Dictionary dengan nama header sebagai key

**Kunci: D.** DictReader menggunakan nama kolom pada header sebagai key untuk setiap record.

### Soal 13 — Class dan Object
Apa hubungan class dan object dalam Python?

- A. Class adalah rancangan; object adalah instance yang dibuat dari rancangan itu.
- B. Object selalu menjadi nama lain untuk file.
- C. Class hanya dapat menyimpan angka.
- D. Object tidak dapat memiliki attribute.

**Kunci: A.** Class mendefinisikan attribute dan perilaku; object merupakan instance konkret dari class tersebut.

### Soal 14 — Hubungan Antarobjek
Sebuah object `Tim` menyimpan beberapa object `Anggota` dalam sebuah list. Pola ini merupakan contoh...

- A. Rekursi.
- B. Komposisi.
- C. Konversi tipe.
- D. Pengurutan.

**Kunci: B.** Komposisi terjadi ketika satu object memiliki atau mengelola object lain sebagai bagian dari strukturnya.

### Soal 15 — Unit Test
Assertion apa yang tepat untuk memastikan `luas_persegi(4)` menghasilkan 16?

- A. `self.assertRaises(16, luas_persegi(4))`
- B. `self.assertTrue(luas_persegi, 16)`
- C. `self.assertEqual(luas_persegi(4), 16)`
- D. `self.assertPrint(luas_persegi(4), 16)`

**Kunci: C.** `assertEqual(actual, expected)` membandingkan nilai aktual dengan hasil yang diharapkan.

### Soal 16 — Refactoring
Apa arti refactoring dalam pengembangan program?

- A. Menambahkan fitur tanpa memeriksa dampaknya.
- B. Menghapus seluruh test.
- C. Mengubah output agar terlihat berbeda.
- D. Merapikan struktur kode sambil mempertahankan perilakunya.

**Kunci: D.** Refactoring memperbaiki susunan internal agar kode lebih mudah dibaca dan dirawat, tanpa mengubah perilaku yang diharapkan.

### Soal 17 — Validasi Data
Sebuah fungsi menerima skor kuis dari 0 sampai 100. Pemeriksaan mana yang tepat untuk menolak nilai di luar rentang?

- A. `if not 0 <= skor <= 100:`
- B. `if skor == 0 or 100:`
- C. `if skor < 0 and skor > 100:`
- D. `if skor in range(0, 100):`

**Kunci: A.** Kondisi rentang tersebut bernilai benar jika skor kurang dari 0 atau lebih dari 100.

### Soal 18 — Persistensi Data
Mengapa aplikasi katalog menyimpan data ke file JSON?

- A. Agar semua menu berjalan tanpa kode.
- B. Agar data dapat dimuat kembali setelah program ditutup.
- C. Agar object Python tidak lagi diperlukan.
- D. Agar file otomatis terlindungi dari semua kerusakan.

**Kunci: B.** Penyimpanan membuat data tetap tersedia pada sesi berikutnya, selama file masih valid dan dapat dibaca.

### Soal 19 — Penanganan File Rusak
Saat file JSON tidak valid, tindakan apa yang paling aman?

- A. Menganggap semua data pasti benar.
- B. Menimpa file lama dengan data kosong tanpa pemberitahuan.
- C. Menampilkan pesan yang jelas dan menjaga file lama agar tidak tertimpa diam-diam.
- D. Menghapus seluruh folder proyek.

**Kunci: C.** Data yang tidak dapat dibaca harus ditangani dengan aman agar informasi lama tidak hilang tanpa disadari.

### Soal 20 — Integrasi Capstone
Dalam aplikasi perpustakaan, buku yang sudah dipinjam tidak boleh dipinjam lagi. Di mana aturan tersebut paling tepat diterapkan?

- A. Hanya pada teks judul menu.
- B. Pada nama file JSON.
- C. Di komentar yang tidak dijalankan.
- D. Pada method peminjaman yang memeriksa status buku sebelum mengubahnya.

**Kunci: D.** Aturan bisnis sebaiknya dijaga oleh method yang melakukan peminjaman sehingga semua pemanggil mengikuti pemeriksaan yang sama.

---

## Rekap Kunci Jawaban

| Soal | Kunci | Soal | Kunci |
|---:|:---:|---:|:---:|
| 1 | A | 11 | C |
| 2 | B | 12 | D |
| 3 | C | 13 | A |
| 4 | D | 14 | B |
| 5 | A | 15 | C |
| 6 | B | 16 | D |
| 7 | C | 17 | A |
| 8 | D | 18 | B |
| 9 | A | 19 | C |
| 10 | B | 20 | D |

**Distribusi kunci:** A = 5, B = 5, C = 5, D = 5.

## Catatan QA
- Jumlah soal: 20.
- Setiap soal memiliki empat opsi.
- Distribusi kunci sudah disusun seimbang: 5 jawaban benar untuk setiap huruf.
- Pembahasan menjelaskan alasan jawaban, bukan hanya menyatakan benar/salah.
- Audit editorial akhir, kesesuaian seluruh soal terhadap materi final, dan pemeriksaan bahwa panjang opsi benar tidak menjadi pola masih terbuka.
