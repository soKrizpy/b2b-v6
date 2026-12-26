# Python Intermediate — Materi Lengkap, Batch 06 (Topik 11–12)

**Status:** Draft; review editorial dan semantik Topik 11–12 lulus. Pemeriksaan teknis/runtime menyeluruh masih terbuka.
**Sasaran:** SMP kelas 7–9. **Baseline:** Python 3.12+, standard library saja.

---

# Topik 11 — Menyimpan Data Terstruktur dengan JSON

## Hasil belajar
Siswa dapat mengubah list dan dictionary menjadi JSON, menyimpan data ke file, membacanya kembali, serta memeriksa bentuk data dasar sebelum digunakan.

## 12 learning nodes

### 1. Misi Proyek
Buat Penyimpan Konfigurasi Permainan. Program menyimpan pengaturan permainan fiktif, seperti nama karakter, tingkat kesulitan, dan jumlah nyawa. Saat program dibuka lagi, pengaturan dapat dibaca dari file.

### 2. Kenali Konsep
JSON (JavaScript Object Notation) adalah format teks untuk menyimpan data terstruktur. Walaupun namanya memuat JavaScript, JSON dapat digunakan oleh banyak bahasa pemrograman.

JSON cocok untuk data seperti dictionary dan list. File JSON tetap berupa teks, tetapi susunannya memiliki aturan agar program dapat membacanya kembali.

Contoh data fiktif:
```json
{
  "karakter": "Raka",
  "level": 2,
  "suara": true
}
```

### 3. Kenali Sintaks
Python menyediakan modul bawaan `json`. `json.dump()` menulis data ke file, sedangkan `json.load()` membaca data dari file.

```python
import json

pengaturan = {"level": 2, "suara": True}

with open("pengaturan.json", "w", encoding="utf-8") as file:
    json.dump(pengaturan, file, indent=4)
```

Parameter `indent=4` membuat isi file lebih mudah dibaca manusia. File disimpan sebagai teks JSON.

### 4. Baca dan Telusuri Kode
```python
import json

pengaturan = {"level": 3, "mode": "petualangan"}

with open("pengaturan.json", "w", encoding="utf-8") as file:
    json.dump(pengaturan, file, indent=4)

with open("pengaturan.json", "r", encoding="utf-8") as file:
    hasil_baca = json.load(file)

print(hasil_baca["mode"])
print(hasil_baca["level"])
```
Output:
```text
petualangan
3
```

Perhatikan: `dump()` menulis data Python ke file JSON. `load()` mengubah isi file JSON menjadi data Python, seperti dictionary atau list.

### 5. Rancang Solusi
Rancang program dengan urutan:
1. Siapkan dictionary berisi pengaturan permainan.
2. Simpan dictionary ke file JSON di folder latihan.
3. Baca kembali file tersebut.
4. Periksa apakah hasil bacaan memiliki key yang dibutuhkan.
5. Tampilkan pengaturan.

Gunakan data fiktif dan satu file latihan khusus. Jangan meminta atau menyimpan password, token, atau data pribadi.

### 6. Praktik 1 — Menyimpan Dictionary
```python
import json

profil = {
    "karakter": "Nara",
    "level": 4,
    "mode_suara": False
}

with open("profil_latihan.json", "w", encoding="utf-8") as file:
    json.dump(profil, file, indent=4)

print("Pengaturan berhasil disimpan.")
```
Output:
```text
Pengaturan berhasil disimpan.
```
Buka file latihan untuk melihat bentuk JSON yang tersimpan. Jangan gunakan nama file milik orang lain.

### 7. Praktik 2 — Membaca JSON
```python
import json

with open("profil_latihan.json", "r", encoding="utf-8") as file:
    profil = json.load(file)

print("Karakter:", profil["karakter"])
print("Level:", profil["level"])
```
Output:
```text
Karakter: Nara
Level: 4
```
Coba ubah nilai level pada file JSON, simpan file, lalu jalankan program kembali.

### 8. Praktik 3 — Memeriksa Bentuk Data
File dapat berisi JSON yang valid tetapi bentuk datanya tidak sesuai kebutuhan program. Periksa tipe dan key sebelum mengaksesnya.

```python
pengaturan = {"level": 2, "suara": True}

if isinstance(pengaturan, dict) and "level" in pengaturan:
    print("Level:", pengaturan["level"])
else:
    print("Format pengaturan belum sesuai.")
```
Output:
```text
Level: 2
```
`isinstance()` memeriksa apakah sebuah nilai termasuk tipe tertentu. Ini adalah pratinjau alat bawaan Python yang berguna saat memeriksa data dari file.

### 9. Rangkai Program Lengkap
```python
import json
from pathlib import Path

folder = Path("konfigurasi_permainan")
folder.mkdir(exist_ok=True)
file_konfigurasi = folder / "pengaturan.json"

pengaturan_awal = {
    "karakter": "Nara",
    "level": 1,
    "suara": True
}


def simpan_pengaturan(data):
    with file_konfigurasi.open("w", encoding="utf-8") as file:
        json.dump(data, file, indent=4, ensure_ascii=False)
    print("Pengaturan disimpan.")


def baca_pengaturan():
    try:
        with file_konfigurasi.open("r", encoding="utf-8") as file:
            data = json.load(file)
    except FileNotFoundError:
        print("File pengaturan belum tersedia.")
        return None
    except json.JSONDecodeError:
        print("Isi file bukan JSON yang valid.")
        return None

    if not isinstance(data, dict):
        print("Pengaturan harus berbentuk dictionary JSON.")
        return None

    if "karakter" not in data or "level" not in data or "suara" not in data:
        print("Ada bagian pengaturan yang belum lengkap.")
        return None

    return data


print("=== Penyimpan Konfigurasi Permainan ===")
if not file_konfigurasi.exists():
    simpan_pengaturan(pengaturan_awal)

hasil = baca_pengaturan()

if hasil is not None:
    print("Karakter:", hasil["karakter"])
    print("Level:", hasil["level"])
    print("Suara aktif:", hasil["suara"])
```
Contoh output:
```text
=== Penyimpan Konfigurasi Permainan ===
Pengaturan disimpan.
Karakter: Nara
Level: 1
Suara aktif: True
```
Program menangani file yang belum ada, JSON rusak, bentuk data yang tidak sesuai, dan key wajib yang hilang.

### 10. Uji Program
Gunakan folder latihan baru untuk setiap pengujian.
- Jalankan program saat file belum ada: program membuat konfigurasi awal.
- Simpan lalu baca kembali: nilai karakter, level, dan suara sama dengan data awal.
- Ubah file menjadi JSON yang tidak valid: program menampilkan pesan JSON tidak valid.
- Ubah isi file menjadi list, bukan object/dictionary: program menolak bentuk tersebut.
- Hapus salah satu key wajib: program memberi pesan data belum lengkap.
- Gunakan karakter seperti `é` atau `→`: karakter tetap terbaca karena UTF-8 dan `ensure_ascii=False`.

**Kriteria berhasil:** data tersimpan dan dapat dibaca kembali; file rusak atau bentuk data yang tidak sesuai tidak membuat program berhenti tanpa penjelasan.

### 11. Debugging
- `FileNotFoundError`: file belum tersedia atau lokasi salah. Periksa folder latihan.
- `json.JSONDecodeError`: isi file bukan JSON yang valid. Periksa tanda kutip, koma, dan kurung.
- `KeyError`: key yang diminta tidak tersedia. Periksa key sebelum mengaksesnya.
- `TypeError` saat `json.dump()`: nilai Python tertentu tidak dapat langsung diubah menjadi JSON. Gunakan tipe dasar yang didukung, seperti dictionary, list, string, angka, boolean, dan `None`.
- Jangan menganggap file JSON valid pasti memiliki struktur yang dibutuhkan program.

### 12. Rangkuman dan Siap Kirim
- JSON adalah format teks untuk data terstruktur.
- `json.dump()` menulis data Python ke file JSON.
- `json.load()` membaca file JSON menjadi data Python.
- Gunakan UTF-8 dan folder latihan khusus.
- Tangani file hilang dan `JSONDecodeError`.
- Periksa tipe data serta key wajib sebelum menggunakannya.

Checklist:
- [ ] Aku dapat menyimpan dictionary sebagai JSON.
- [ ] Aku dapat membaca JSON kembali.
- [ ] Aku dapat memeriksa bentuk data dan key.
- [ ] Aku dapat memberi pesan saat file rusak atau tidak lengkap.

## Project Brief
- **title:** Penyimpan Konfigurasi Permainan
- **description:** Program menyimpan pengaturan permainan fiktif ke file JSON dan membaca kembali pengaturan tersebut.
- **instructions:** Buat dictionary dengan key karakter, level, dan suara. Simpan menggunakan json.dump() ke file di folder latihan. Baca menggunakan json.load(), lalu periksa bentuk dictionary dan key wajib. Uji file hilang, JSON rusak, dan key yang tidak lengkap.
- **referenceUrl:** ""

## Proyek utama — Penyimpan Konfigurasi Permainan
Gunakan program lengkap pada node 9. Kembangkan dengan mengubah level atau mode suara pada dictionary awal, lalu pastikan nilai yang dibaca sama dengan nilai yang disimpan.

**Skenario uji:** file belum tersedia; simpan dan baca data valid; JSON rusak; JSON berisi list; key wajib hilang; karakter non-ASCII.
**Kriteria keberhasilan:** data dapat dibaca kembali, struktur diperiksa, dan masalah file/data ditangani dengan pesan yang jelas.
**Troubleshooting:** periksa lokasi file, sintaks JSON, nama key, dan tipe data.

## Bonus Mission (opsional)
Tambahkan key `tema` dengan nilai `"gelap"` atau `"terang"`. Saat membaca file, pastikan nilai tema termasuk salah satu pilihan tersebut. Jika nilainya tidak sesuai, gunakan tema default `"terang"`. Pratinjau: operator `in` dapat memeriksa apakah sebuah nilai terdapat di dalam tuple atau list pilihan.

## Cek Pemahaman
**Fungsi apa yang digunakan untuk membaca isi file JSON dan mengubahnya menjadi data Python?**
- **A:** `json.dump()`
- **B:** `json.load()`

**Kunci: B.**  
**Feedback benar:** Tepat! `json.load()` membaca file JSON dan mengubah isinya menjadi data Python.  
**Feedback salah:** Ingat, `dump()` menulis data ke file, sedangkan `load()` membaca data dari file.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

### Soal 1
Apa kegunaan utama format JSON?
- A. Mengubah program menjadi gambar.
- B. Menghapus seluruh file sementara.
- C. Menyimpan data terstruktur dalam bentuk teks.
- D. Menjalankan perulangan secara otomatis.

**Kunci: C.** JSON menyimpan data terstruktur dalam format teks yang dapat dibaca dan diproses oleh berbagai bahasa pemrograman.

### Soal 2
Fungsi apa yang menulis objek Python ke file JSON?
- A. `json.load()`
- B. `json.open()`
- C. `json.read()`
- D. `json.dump()`

**Kunci: D.** `json.dump()` menulis data Python ke file yang sudah dibuka untuk penulisan.

### Soal 3
Apa hasil umum dari `json.load(file)` ketika file berisi JSON object?
- A. Menghasilkan dictionary Python.
- B. Menghasilkan fungsi baru.
- C. Selalu menghasilkan string biasa.
- D. Menghasilkan nama file.

**Kunci: A.** JSON object dibaca sebagai dictionary Python, sehingga key dapat digunakan untuk mengakses nilainya.

### Soal 4
Exception apa yang perlu ditangani jika isi file bukan JSON yang valid?
- A. `NameError`
- B. `json.JSONDecodeError`
- C. `IndexError`
- D. `ZeroDivisionError`

**Kunci: B.** `json.JSONDecodeError` muncul ketika teks file tidak mengikuti aturan sintaks JSON.

### Soal 5
Mengapa program perlu memeriksa key sebelum mengakses `data["level"]`?
- A. Agar file otomatis berubah menjadi CSV.
- B. Agar JSON tidak perlu dibaca.
- C. Agar program dapat menghindari akses key yang tidak tersedia.
- D. Agar semua angka menjadi string.

**Kunci: C.** Memeriksa keberadaan key membantu mencegah `KeyError` saat data tidak lengkap.

---

# Topik 12 — Mengolah Data CSV

## Hasil belajar
Siswa dapat membaca dan menulis data tabel menggunakan modul `csv`, mengakses baris dan kolom, serta menangani file CSV yang belum tersedia atau memiliki data tidak lengkap.

## 12 learning nodes

### 1. Misi Proyek
Buat Rekap Hasil Kuis. Program membaca data nilai kuis fiktif dari file CSV, menghitung ringkasan sederhana, dan menyimpan rekap ke file CSV lain.

### 2. Kenali Konsep
CSV (Comma-Separated Values) adalah format teks untuk menyimpan data berbentuk tabel. Setiap baris mewakili satu record, sedangkan pemisah memisahkan nilai kolom.

Contoh:
```text
nama,skor
Nara,85
Bima,92
Sita,78
```

CSV cocok untuk data tabel yang dapat dibuka dengan aplikasi spreadsheet atau dibaca oleh program. CSV berbeda dari JSON: CSV berfokus pada baris dan kolom.

### 3. Kenali Sintaks
Python menyediakan modul bawaan `csv`. `csv.reader()` membaca baris sebagai list, sedangkan `csv.DictReader()` membaca baris sebagai dictionary dengan nama kolom sebagai key.

```python
import csv

with open("nilai.csv", "r", newline="", encoding="utf-8") as file:
    pembaca = csv.DictReader(file)
    for baris in pembaca:
        print(baris["nama"], baris["skor"])
```
Parameter `newline=""` membantu modul CSV mengelola pergantian baris dengan benar.

### 4. Baca dan Telusuri Kode
```python
import csv

with open("nilai.csv", "r", newline="", encoding="utf-8") as file:
    pembaca = csv.reader(file)
    for baris in pembaca:
        print(baris)
```
Jika file berisi:
```text
nama,skor
Nara,85
Bima,92
```
Output:
```text
['nama', 'skor']
['Nara', '85']
['Bima', '92']
```
Nilai dari CSV dibaca sebagai teks. Jika ingin menghitung skor, ubah dengan `int()` setelah memeriksa bahwa nilainya sesuai.

### 5. Rancang Solusi
Rancang aplikasi dengan langkah:
1. Siapkan file CSV latihan dengan header `nama,skor`.
2. Baca setiap record menggunakan `csv.DictReader()`.
3. Periksa nama dan skor yang dibutuhkan.
4. Ubah skor menjadi integer dan hitung jumlah serta rata-rata.
5. Tulis hasil ringkasan ke file CSV baru menggunakan `csv.DictWriter()`.

Gunakan nama dan nilai fiktif. Jangan memakai data nilai atau identitas siswa sungguhan.

### 6. Praktik 1 — Membaca Tabel dengan DictReader
```python
import csv

with open("nilai_latihan.csv", "r", newline="", encoding="utf-8") as file:
    pembaca = csv.DictReader(file)
    for baris in pembaca:
        print(baris["nama"], "-", baris["skor"])
```
Jika file berisi:
```text
nama,skor
Nara,85
Bima,92
```
Output:
```text
Nara - 85
Bima - 92
```
Nama kolom pada file harus sama dengan key yang digunakan dalam program.

### 7. Praktik 2 — Menghitung Data
```python
skor = ["85", "92", "78"]
angka = [int(nilai) for nilai in skor]

total = sum(angka)
rata_rata = total / len(angka)

print("Total:", total)
print("Rata-rata:", rata_rata)
```
Output:
```text
Total: 255
Rata-rata: 85.0
```
Pratinjau: list comprehension adalah cara ringkas membentuk list baru dari setiap item. Di sini setiap teks skor diubah menjadi integer. Bentuk lengkapnya akan diperdalam pada materi lanjutan bila diperlukan.

### 8. Praktik 3 — Menulis Tabel dengan DictWriter
```python
import csv

baris_rekap = [
    {"kategori": "Tinggi", "jumlah": 2},
    {"kategori": "Perlu latihan", "jumlah": 1}
]

with open("rekap_latihan.csv", "w", newline="", encoding="utf-8") as file:
    kolom = ["kategori", "jumlah"]
    penulis = csv.DictWriter(file, fieldnames=kolom)
    penulis.writeheader()
    penulis.writerows(baris_rekap)

print("Rekap berhasil dibuat.")
```
Output:
```text
Rekap berhasil dibuat.
```
`writeheader()` menulis nama kolom, sedangkan `writerows()` menulis beberapa record.

### 9. Rangkai Program Lengkap
Program berikut membaca nilai fiktif, memeriksa kolom dan skor, lalu menyimpan ringkasan ke CSV baru.

```python
import csv
from pathlib import Path

folder = Path("rekap_kuis")
folder.mkdir(exist_ok=True)
file_masuk = folder / "nilai.csv"
file_keluar = folder / "ringkasan.csv"


def baca_nilai():
    daftar = []

    try:
        with file_masuk.open("r", newline="", encoding="utf-8") as file:
            pembaca = csv.DictReader(file)

            if not pembaca.fieldnames or not {"nama", "skor"}.issubset(pembaca.fieldnames):
                print("Header harus memiliki kolom nama dan skor.")
                return None

            for nomor, baris in enumerate(pembaca, start=1):
                nama = (baris.get("nama") or "").strip()
                teks_skor = (baris.get("skor") or "").strip()

                if not nama:
                    print(f"Baris {nomor}: nama kosong.")
                    return None

                try:
                    skor = int(teks_skor)
                except ValueError:
                    print(f"Baris {nomor}: skor harus berupa bilangan bulat.")
                    return None

                if not 0 <= skor <= 100:
                    print(f"Baris {nomor}: skor harus 0 sampai 100.")
                    return None

                daftar.append({"nama": nama, "skor": skor})

    except FileNotFoundError:
        print("File nilai.csv belum tersedia.")
        return None

    return daftar


def simpan_ringkasan(daftar):
    if not daftar:
        print("Belum ada data untuk diringkas.")
        return

    total = sum(item["skor"] for item in daftar)
    rata_rata = total / len(daftar)

    hasil = [
        {"metrik": "Jumlah peserta", "nilai": len(daftar)},
        {"metrik": "Total skor", "nilai": total},
        {"metrik": "Rata-rata", "nilai": round(rata_rata, 2)}
    ]

    with file_keluar.open("w", newline="", encoding="utf-8") as file:
        penulis = csv.DictWriter(file, fieldnames=["metrik", "nilai"])
        penulis.writeheader()
        penulis.writerows(hasil)

    print("Ringkasan disimpan ke:", file_keluar)


print("=== Rekap Hasil Kuis ===")
data_nilai = baca_nilai()

if data_nilai is not None:
    for item in data_nilai:
        print(item["nama"], ":", item["skor"])
    simpan_ringkasan(data_nilai)
```

**Contoh isi file masuk — nilai.csv**
```text
nama,skor
Nara,85
Bima,92
Sita,78
```

**Contoh output**
```text
=== Rekap Hasil Kuis ===
Nara : 85
Bima : 92
Sita : 78
Ringkasan disimpan ke: rekap_kuis/ringkasan.csv
```

**Contoh isi file keluar — ringkasan.csv**
```text
metrik,nilai
Jumlah peserta,3
Total skor,255
Rata-rata,85.0
```

### 10. Uji Program
Buat file latihan baru di folder proyek dan uji:
- File belum ada: program memberi pesan yang jelas.
- Header benar dan tiga skor valid: ringkasan berisi jumlah 3, total 255, rata-rata 85.
- Header tidak memiliki kolom skor: program menolak file.
- Nama kosong: program menolak baris.
- Skor berisi teks, kosong, atau angka di luar 0–100: program memberi pesan kesalahan.
- File hanya berisi header tanpa data: program memberi tahu belum ada data untuk diringkas.

**Kriteria berhasil:** data tabel terbaca dengan benar, skor divalidasi, dan ringkasan CSV dibuat dengan header yang sesuai.

### 11. Debugging
- `FileNotFoundError`: periksa nama dan lokasi file.
- `KeyError`: pastikan header CSV memiliki nama kolom yang digunakan.
- `ValueError`: periksa apakah skor dapat diubah menjadi integer.
- Jika angka tetap berupa teks, lakukan konversi setelah validasi.
- Jika baris kosong atau kolom bergeser, periksa pemisah dan isi file.
- Gunakan `newline=""` saat membuka file CSV untuk membaca atau menulis.

### 12. Rangkuman dan Siap Kirim
- CSV menyimpan data dalam bentuk tabel.
- `csv.DictReader()` membaca setiap baris sebagai dictionary.
- `csv.DictWriter()` menulis dictionary ke file CSV.
- Data angka yang dibaca dari CSV biasanya masih berupa teks.
- Periksa header, nilai kosong, dan rentang skor sebelum menghitung.
- Gunakan `newline=""` dan encoding UTF-8.

Checklist:
- [ ] Aku dapat membaca CSV dengan DictReader.
- [ ] Aku dapat mengubah teks angka menjadi integer setelah validasi.
- [ ] Aku dapat menghitung ringkasan tabel.
- [ ] Aku dapat menulis CSV dengan header dan beberapa baris.

## Project Brief
- **title:** Rekap Hasil Kuis
- **description:** Program membaca tabel nilai kuis fiktif dari CSV, memeriksa data, menghitung ringkasan, dan menyimpan hasilnya ke CSV baru.
- **instructions:** Buat file nilai.csv dengan kolom nama dan skor. Baca memakai csv.DictReader(), periksa header, nama, dan skor 0–100. Hitung jumlah peserta, total, dan rata-rata. Tulis ringkasan memakai csv.DictWriter(). Uji file hilang, header salah, skor tidak valid, dan file tanpa record.
- **referenceUrl:** ""

## Proyek utama — Rekap Hasil Kuis
Gunakan program lengkap pada node 9. Buat tiga hingga lima record fiktif. Periksa bahwa ringkasan yang disimpan sesuai dengan data sumber.

**Skenario uji:** file hilang; data valid; header hilang; nama kosong; skor kosong/teks/di luar rentang; file tanpa record.
**Kriteria keberhasilan:** program membaca record, memvalidasi data, menghitung ringkasan yang benar, dan menghasilkan CSV dengan header yang benar.
**Troubleshooting:** periksa nama kolom, lokasi file, konversi integer, rentang skor, dan `newline=""`.

## Bonus Mission (opsional)
Tambahkan kolom `status` pada ringkasan untuk menghitung berapa peserta memperoleh skor minimal 80 dan berapa yang masih perlu latihan. Gunakan perulangan dan dictionary untuk mengumpulkan jumlah tiap kategori. Jangan menyimpan data pribadi.

## Cek Pemahaman
**Objek apa yang dihasilkan oleh `csv.DictReader()` untuk setiap baris data?**
- **A:** Sebuah integer
- **B:** Sebuah dictionary dengan nama kolom sebagai key

**Kunci: B.**  
**Feedback benar:** Benar! Nama header menjadi key sehingga nilai pada kolom dapat diakses dengan nama yang mudah dipahami.  
**Feedback salah:** Ingat, DictReader membaca setiap record sebagai dictionary, bukan angka tunggal.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

### Soal 1
Apa bentuk data yang cocok disimpan dalam CSV?
- A. Gambar dengan lapisan transparan.
- B. Rekaman suara.
- C. Kumpulan instruksi untuk menjalankan Python.
- D. Tabel dengan baris dan kolom.

**Kunci: D.** CSV dirancang untuk menyimpan data tabular, yaitu data yang tersusun dalam baris dan kolom.

### Soal 2
Apa yang dilakukan `csv.DictReader()`?
- A. Membaca setiap baris sebagai dictionary berdasarkan nama kolom.
- B. Mengurutkan file berdasarkan angka secara otomatis.
- C. Menghapus seluruh header CSV.
- D. Mengubah file menjadi gambar.

**Kunci: A.** DictReader menggunakan header sebagai key dictionary untuk setiap record.

### Soal 3
Mengapa nilai skor dari CSV perlu dikonversi sebelum dijumlahkan?
- A. Karena file CSV tidak dapat menyimpan angka.
- B. Karena nilai yang dibaca umumnya berupa teks.
- C. Karena semua CSV hanya berisi angka negatif.
- D. Karena DictReader selalu menghasilkan tuple.

**Kunci: B.** Data dari CSV dibaca sebagai teks. Konversi ke integer diperlukan agar skor dapat dihitung secara numerik.

### Soal 4
Apa fungsi `writeheader()` pada DictWriter?
- A. Mengubah setiap nilai menjadi integer.
- B. Menghapus semua baris data.
- C. Menulis baris nama kolom ke file.
- D. Mengurutkan record menurut nama.

**Kunci: C.** writeheader() menulis header sesuai daftar fieldnames yang diberikan.

### Soal 5
Mengapa skor perlu diperiksa berada pada rentang 0 sampai 100?
- A. Agar file CSV selalu memiliki dua kolom.
- B. Agar program tidak perlu membaca header.
- C. Agar nama peserta menjadi unik.
- D. Agar nilai yang tidak sesuai aturan tidak ikut dihitung.

**Kunci: D.** Validasi rentang mencegah nilai yang tidak masuk akal atau di luar aturan kuis ikut masuk ke ringkasan.

---

## Catatan QA Batch 06

- Jumlah topik: 2 (Topik 11–12).
- Learning nodes: target 24 (12 per topik).
- Project Brief: target 2, masing-masing tepat empat field.
- Proyek utama: 2.
- Bonus Mission: 2.
- Cek Pemahaman: 2, masing-masing dua opsi A/B.
- Refleksi: 2, masing-masing tiga prompt standar.
- Formal Quiz: 10 soal.
- Kunci Topik 11: C-D-A-B-C.
- Kunci Topik 12: D-A-B-C-D.
- Posisi kunci telah diselaraskan dengan rotasi global blueprint; jawaban benar tetap pada opsi yang sama setelah label diperbarui.
- Kunci setiap soal telah dicocokkan dengan opsi jawaban yang benar, bukan hanya posisi huruf.
- Runtime Python 3.13.5: proyek JSON lulus empat skenario (simpan/baca valid, JSON rusak, tipe JSON salah, key wajib hilang); proyek CSV lulus tujuh skenario (file hilang, data valid, header salah, nama kosong, skor teks, skor di luar rentang, tanpa record). Pengujian memakai folder sementara terpisah. Ini bukan bukti bahwa semua snippet atau semua jalur telah diuji.
- Review editorial dan semantik 10 soal Formal Quiz lulus. Belum semua snippet/jalur input diuji dan kompatibilitas lintas versi Python belum diverifikasi.
