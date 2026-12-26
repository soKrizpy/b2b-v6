# Python Advance — Batch 05 (Topik 09–10)

**Sasaran:** SMA · Python 3.12+ · standard library only. Kode Python teks biasa; output terpisah.

# Topik 09 — Pencarian dan Pengurutan Data

## Project Brief
- **title:** Mesin Pencari Koleksi Buku
- **description:** Cari buku pada katalog fiktif menggunakan pencarian linear dan binary search.
- **instructions:** Implementasikan linear search, binary search pada data yang sudah diurutkan, dan pengurutan dengan key function. Bandingkan prasyarat serta hasilnya.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Katalog perlu mendukung pencarian yang benar dan mudah dipahami. Kita akan membandingkan pencarian sederhana dan pencarian yang memanfaatkan data terurut.

### 2. Kenali Konsep
Linear search memeriksa item satu per satu dan dapat digunakan pada data yang belum terurut. Binary search membagi ruang pencarian menjadi dua, tetapi membutuhkan data terurut berdasarkan kunci yang sama dengan kriteria pencarian.

### 3. Kenali Sintaks
```python
buku = ["Algoritma Dasar", "Belajar Python", "Cerita Sains"]
urut = sorted(buku, key=str.casefold)
print(urut)
```

Output:
```text
['Algoritma Dasar', 'Belajar Python', 'Cerita Sains']
```

`key=str.casefold` memberi kunci perbandingan yang lebih ramah terhadap variasi kapital.

### 4. Baca dan Telusuri Kode
```python
def cari_linear(data, target):
    for indeks, item in enumerate(data):
        if item == target:
            return indeks
    return -1

print(cari_linear(["A", "B", "C"], "B"))
print(cari_linear(["A", "B", "C"], "Z"))
```

Output:
```text
1
-1
```

Indeks -1 di sini adalah konvensi fungsi contoh untuk menandai tidak ditemukan; bukan indeks valid yang boleh dipakai untuk mengakses hasil.

### 5. Rancang Solusi
Tentukan kunci pencarian, normalisasi teks, dan representasi hasil tidak ditemukan. Untuk binary search, pastikan list sudah terurut berdasarkan normalisasi yang sama.

### 6. Praktik 1 — Linear Search
Buat pencarian berdasarkan kode buku. Uji item pertama, terakhir, dan kode yang tidak ada.

### 7. Praktik 2 — Binary Search
Implementasikan binary search iteratif pada list angka terurut. Perbarui batas kiri/kanan dengan benar dan uji list kosong serta target di luar rentang.

### 8. Praktik 3 — Key Function
Urutkan dictionary buku berdasarkan tahun, kemudian berdasarkan judul. Jelaskan bahwa key function menghasilkan nilai pembanding, bukan mengubah objek sumber.

### 9. Rangkai Program Lengkap
```python
def binary_search(data, target):
    kiri, kanan = 0, len(data) - 1
    while kiri <= kanan:
        tengah = (kiri + kanan) // 2
        if data[tengah] == target:
            return tengah
        if data[tengah] < target:
            kiri = tengah + 1
        else:
            kanan = tengah - 1
    return -1

buku = [
    {"judul": "Kebun Sains", "tahun": 2022},
    {"judul": "Algoritma Dasar", "tahun": 2021},
    {"judul": "Belajar Python", "tahun": 2023},
]
urut = sorted(buku, key=lambda item: item["judul"].casefold())
judul = [item["judul"].casefold() for item in urut]
target = "belajar python"
posisi = binary_search(judul, target)

print([item["judul"] for item in urut])
print("Posisi:", posisi)
```

Output:
```text
['Algoritma Dasar', 'Belajar Python', 'Kebun Sains']
Posisi: 1
```

Binary search dilakukan pada daftar judul yang telah dinormalisasi dan terurut. Jika data berubah, urutan perlu dibuat ulang sebelum pencarian.

### 10. Uji Program
Uji data kosong, satu item, target di awal/tengah/akhir, target tidak ditemukan, duplikasi, dan kapitalisasi. Pastikan binary search hanya menerima data dengan urutan prasyarat yang benar.

### 11. Debugging
**Gejala:** binary search melewatkan item.  
**Penyebab:** batas kiri/kanan atau pembaruan indeks salah.  
**Perbaikan:** gunakan kondisi `kiri <= kanan` dan pastikan setiap iterasi mempersempit rentang.

**Gejala:** hasil tidak ditemukan padahal item ada.  
**Penyebab:** data diurutkan dengan kunci berbeda dari kunci pencarian.  
**Perbaikan:** gunakan normalisasi yang sama untuk pengurutan dan target.

### 12. Rangkuman dan Siap Kirim
Sertakan dua algoritma pencarian, fungsi pengurutan, prasyarat binary search, dan hasil uji batas. Jelaskan trade-off linear search O(n) dan binary search O(log n) pada data terurut.

## Bonus Mission
Buat pencarian rentang tahun dan urutkan hasil berdasarkan tahun lalu judul. Pastikan hasil berupa list baru.

## Cek Pemahaman
Apa prasyarat utama binary search?

A. Data harus selalu berupa set.  
B. Data harus terurut berdasarkan kunci yang digunakan pencarian.

**Kunci: B.** Binary search mengandalkan urutan untuk membuang separuh ruang pencarian pada setiap langkah.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Kapan linear search dapat digunakan?  
   A. Hanya pada list kosong.  
   B. Hanya pada tuple terurut.  
   C. Pada data berurutan atau belum terurut.  
   D. Hanya pada dictionary.  
   **Kunci: C.** Linear search memeriksa item satu per satu tanpa membutuhkan urutan awal.

2. Kompleksitas umum binary search pada data terurut adalah apa?  
   A. O(log n)  
   B. O(n²)  
   C. O(n)  
   D. O(2ⁿ)  
   **Kunci: A.** Ruang pencarian dibagi dua pada setiap langkah.

3. Apa fungsi parameter `key` pada `sorted()`?  
   A. Menghapus item duplikat.  
   B. Mengubah semua data menjadi string.  
   C. Menentukan file tujuan.  
   D. Menentukan nilai pembanding untuk pengurutan.  
   **Kunci: D.** Key function menghasilkan kunci yang dipakai untuk membandingkan item.

4. Mengapa normalisasi harus konsisten pada binary search?  
   A. Agar list berubah menjadi tuple.  
   B. Agar target dan elemen dibandingkan dengan aturan yang sama.  
   C. Agar indeks selalu nol.  
   D. Agar pencarian berjalan paralel.  
   **Kunci: B.** Perbedaan aturan pembandingan dapat membuat item yang ada tidak ditemukan.

5. Apa arti nilai -1 pada contoh linear search?  
   A. Posisi pertama.  
   B. Jumlah data.  
   C. Penanda bahwa target tidak ditemukan.  
   D. Nilai tahun negatif.  
   **Kunci: C.** Itu konvensi return yang dipilih fungsi, bukan indeks list yang valid untuk hasil pencarian.

---

# Topik 10 — Regular Expression untuk Validasi dan Ekstraksi

## Project Brief
- **title:** Penganalisis Catatan Terstruktur
- **description:** Ekstrak kode dan tag dari baris catatan fiktif dengan pola teks.
- **instructions:** Gunakan modul `re` untuk pencarian, grup, substitusi, dan validasi format. Jelaskan batas regex dan jangan menggunakannya sebagai satu-satunya validasi aturan bisnis.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Data teks sering memiliki pola seperti kode inventaris atau label. Regular expression membantu mencari dan mengekstrak pola tersebut.

### 2. Kenali Konsep
Regex adalah bahasa pola untuk teks. Simbol seperti `\d` cocok dengan digit, `+` berarti satu atau lebih, `^` dan `$` menandai awal/akhir string, dan tanda kurung membuat grup.

### 3. Kenali Sintaks
```python
import re

kode = re.compile(r"^LAB-\d{3}$")
print(bool(kode.fullmatch("LAB-042")))
print(bool(kode.fullmatch("LAB-42")))
```

Output:
```text
True
False
```

Raw string `r"..."` mengurangi masalah escape antara Python dan regex.

### 4. Baca dan Telusuri Kode
```python
import re

baris = "INFO kode=LAB-042 status=aktif"
hasil = re.search(r"kode=(LAB-\d{3})", baris)
if hasil:
    print(hasil.group(1))
```

Output:
```text
LAB-042
```

Grup pertama diambil dengan `group(1)`.

### 5. Rancang Solusi
Tentukan format kode yang diizinkan, pola ekstraksi, dan perilaku jika tidak ada kecocokan. Validasi panjang, daftar kode yang benar-benar terdaftar, atau aturan bisnis lain tetap dilakukan terpisah.

### 6. Praktik 1 — Pencocokan Penuh
Buat pola kode `EVT-` diikuti empat digit. Gunakan `fullmatch()` agar seluruh teks harus sesuai pola.

### 7. Praktik 2 — Ekstraksi Grup
Ambil kode dan status dari satu baris catatan. Tangani hasil `None` sebelum mengakses grup.

### 8. Praktik 3 — Substitusi
Gunakan `re.sub()` untuk menyamarkan kode dalam laporan demo, misalnya mengganti digit dengan tanda bintang. Jangan menyamarkan data lalu menganggapnya sudah dihapus secara aman dari sumber.

### 9. Rangkai Program Lengkap
```python
import re

POLA = re.compile(r"^EVT-(\d{4})\s+status=(aktif|arsip)$")

def uraikan_catatan(teks):
    hasil = POLA.fullmatch(teks.strip())
    if hasil is None:
        return None
    nomor, status = hasil.groups()
    return {"kode": f"EVT-{nomor}", "status": status}

contoh = [
    "EVT-0042 status=aktif",
    "EVT-91 status=aktif",
    "EVT-1020 status=arsip",
]

for baris in contoh:
    data = uraikan_catatan(baris)
    print(data if data is not None else "Format tidak sesuai")
```

Output:
```text
{'kode': 'EVT-0042', 'status': 'aktif'}
Format tidak sesuai
{'kode': 'EVT-1020', 'status': 'arsip'}
```

Pola ini memeriksa format teks, bukan memastikan kode benar-benar tercatat di sistem katalog.

### 10. Uji Program
Uji format tepat, digit kurang/lebih, status tak dikenal, spasi tambahan, teks kosong, dan baris dengan tambahan karakter. Pastikan input tidak cocok menghasilkan penanganan yang jelas.

### 11. Debugging
**Gejala:** pola cocok hanya sebagian string.  
**Penyebab:** memakai search ketika seluruh string seharusnya cocok.  
**Perbaikan:** gunakan fullmatch atau anchor yang tepat.

**Gejala:** backslash menghasilkan peringatan escape.  
**Perbaikan:** gunakan raw string untuk pola regex.

### 12. Rangkuman dan Siap Kirim
Serahkan pola, fungsi ekstraksi, contoh cocok/tidak cocok, dan penjelasan batas regex. Hindari pola yang terlalu rumit bila beberapa pemeriksaan sederhana lebih mudah dipelihara.

## Bonus Mission
Buat parser baris laporan dengan dua grup bernama. Gunakan `groupdict()` dan uji field yang hilang.

## Cek Pemahaman
Mengapa `fullmatch()` tepat untuk memeriksa format seluruh kode?

A. Karena ia memastikan seluruh teks cocok dengan pola, bukan hanya sebagian.  
B. Karena ia mengubah teks menjadi angka otomatis.

**Kunci: A.** Validasi format penuh perlu memastikan tidak ada karakter tambahan di luar pola.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa arti pola `\d{4}`?  
   A. Empat huruf kecil.  
   B. Tepat empat digit.  
   C. Maksimal empat spasi.  
   D. Satu digit atau lebih tanpa batas.  
   **Kunci: B.** `\d` mewakili digit dan quantifier `{4}` meminta tepat empat kali.

2. Apa perbedaan umum `search()` dan `fullmatch()`?  
   A. Keduanya selalu sama.  
   B. search hanya untuk angka.  
   C. fullmatch mengharuskan seluruh string cocok.  
   D. search menghapus teks yang tidak cocok.  
   **Kunci: C.** search mencari kecocokan di bagian string, sedangkan fullmatch memeriksa keseluruhan.

3. Apa kegunaan grup pada regex?  
   A. Mengelompokkan bagian pola agar dapat diambil sebagai hasil.  
   B. Menjalankan pola pada thread.  
   C. Menyimpan file teks.  
   D. Mengurutkan hasil pencarian.  
   **Kunci: A.** Grup memungkinkan bagian teks yang cocok diakses terpisah.

4. Mengapa raw string sering dipakai untuk pola regex?  
   A. Agar regex otomatis case-insensitive.  
   B. Agar semua digit dihapus.  
   C. Agar pola berjalan lebih cepat selalu.  
   D. Agar backslash pada pola tidak diproses sebagai escape string biasa oleh Python.  
   **Kunci: D.** Raw string memudahkan penulisan pola yang mengandung banyak backslash.

5. Apakah regex saja cukup untuk memastikan sebuah kode benar-benar terdaftar?  
   A. Ya, semua pola memeriksa database.  
   B. Tidak; regex memeriksa bentuk teks, sedangkan keberadaan data perlu dicek pada sumber data.  
   C. Ya, jika memakai fullmatch.  
   D. Tidak, karena regex tidak dapat membaca teks.  
   **Kunci: B.** Format yang valid belum tentu merupakan kode yang terdaftar.

---

## Catatan QA Batch 05
- 2 topik; 24 learning nodes.
- 2 Project Brief, proyek utama, Bonus Mission, Cek A/B, refleksi.
- 10 Formal Quiz; kunci batch ini A/B/C/D = 3/3/2/2.
- Kunci kumulatif Batch 01–05 = A/B/C/D 12/15/13/10.
- Belum ada klaim runtime PASS.
