# Python Advance — Batch 02 (Topik 03–04)

**Sasaran:** SMA · **Baseline:** Python 3.12+ · **Status:** Draft authoring  
**Penyajian:** Kode Python teks biasa; output terpisah.

---

# Topik 03 — Comprehension dan Transformasi Data

## Project Brief
- **title:** Penganalisis Data Nilai
- **description:** Olah data nilai fiktif untuk menghasilkan daftar nilai lulus, ringkasan nama, dan kelompok nilai.
- **instructions:** Gunakan list/dict/set comprehension untuk membentuk data baru dari sumber. Jangan mengubah list sumber. Jelaskan filter dan transformasi yang dipakai.
- **referenceUrl:** 

## 12 Learning Nodes

### 1. Misi Proyek
Data sering perlu disaring atau diubah sebelum dianalisis. Comprehension menyediakan cara ringkas untuk membentuk koleksi baru dari iterable.

### 2. Kenali Konsep
Pola umum list comprehension adalah “hasil untuk setiap item, jika syarat terpenuhi”. Hasilnya list baru. Dictionary comprehension menghasilkan pasangan key-value, sedangkan set comprehension menghasilkan nilai unik. Pilih bentuk yang membuat maksud kode paling jelas.

### 3. Kenali Sintaks
```python
angka = [2, 5, 8, 11]
kuadrat_genap = [n * n for n in angka if n % 2 == 0]
print(kuadrat_genap)
```

Output:
```text
[4, 64]
```

Bagian sebelum `for` adalah ekspresi hasil. `if` bersifat opsional dan menyaring item.

### 4. Baca dan Telusuri Kode
```python
nilai = {"Alya": 88, "Bima": 72, "Citra": 95}
lulus = {nama: skor for nama, skor in nilai.items() if skor >= 80}
label = {nama: "Lulus" if skor >= 75 else "Perlu latihan"
         for nama, skor in nilai.items()}
print(lulus)
print(label)
```

Output:
```text
{'Alya': 88, 'Citra': 95}
{'Alya': 'Lulus', 'Bima': 'Perlu latihan', 'Citra': 'Lulus'}
```

Perhatikan perbedaan filter pada comprehension pertama dan conditional expression pada comprehension kedua.

### 5. Rancang Solusi
Sumber adalah dictionary nama dan skor. Buat tiga hasil baru: daftar skor minimal 75, dictionary status tiap siswa, dan set kategori unik. Tentukan batas lulus sebelum menulis ekspresi.

### 6. Praktik 1 — List Comprehension
Buat list baru berisi nama yang panjangnya lebih dari empat karakter. Gunakan `for` dan filter `if`.

### 7. Praktik 2 — Dictionary Comprehension
Dari dictionary skor, bentuk dictionary baru berisi skor yang telah ditambah bonus 2, tetapi batasi hasil maksimum 100. Jangan ubah dictionary awal.

### 8. Praktik 3 — Set Comprehension
Dari daftar kategori yang mungkin berulang, bentuk set kategori unik yang sudah dinormalisasi dengan `strip().lower()`.

### 9. Rangkai Program Lengkap
```python
nilai = {
    "Alya": 88,
    "Bima": 72,
    "Citra": 95,
    "Damar": 68,
}

nama_lulus = [nama for nama, skor in nilai.items() if skor >= 75]
skor_bonus = {nama: min(skor + 2, 100) for nama, skor in nilai.items()}
status = {
    nama: ("Lulus" if skor >= 75 else "Perlu latihan")
    for nama, skor in nilai.items()
}
kategori = {label.strip().lower() for label in [" Sains", "Seni ", "sains"]}

print(nama_lulus)
print(skor_bonus)
print(status)
print(kategori)
```

Output:
```text
['Alya', 'Citra']
{'Alya': 90, 'Bima': 74, 'Citra': 97, 'Damar': 70}
{'Alya': 'Lulus', 'Bima': 'Perlu latihan', 'Citra': 'Lulus', 'Damar': 'Perlu latihan'}
{'sains', 'seni'}
```

Urutan elemen set tidak dijamin. Jangan mengandalkan urutan cetaknya.

### 10. Uji Program
Uji dictionary kosong, semua skor di bawah batas, semua skor di atas batas, skor tepat 75, skor 100, nama berulang pada data sumber, dan kategori dengan variasi spasi/kapital.

### 11. Debugging
**Kesalahan:** menulis `if` sebelum `for` pada filter.  
**Perbaikan:** bentuk list comprehension adalah ekspresi, `for`, lalu filter `if`.

**Kesalahan:** mengira set memiliki urutan tetap.  
**Perbaikan:** urutkan hasil jika urutan diperlukan, misalnya `sorted(kategori)`.

### 12. Rangkuman dan Siap Kirim
Sertakan sumber data, tiga comprehension, penjelasan filter versus conditional expression, serta pengujian batas. Pilih loop biasa jika comprehension menjadi terlalu panjang atau bertingkat sulit dibaca.

## Bonus Mission
Buat dictionary yang mengelompokkan nama siswa berdasarkan kategori nilai. Gunakan comprehension hanya bila hasilnya tetap mudah dipahami; solusi loop biasa juga boleh dan bandingkan keterbacaannya.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Filter `if` memilih item yang masuk; conditional expression menentukan nilai hasil untuk setiap item.
- **B:** Keduanya selalu menghapus item yang nilainya salah.

**Kunci: A.** Filter menentukan apakah item diproses, sedangkan conditional expression memilih ekspresi hasil.

**Feedback benar:** Tepat! Filter menentukan apakah item diproses, sedangkan conditional expression memilih ekspresi hasil.

**Feedback salah:** Belum tepat. Filter menentukan apakah item diproses, sedangkan conditional expression memilih ekspresi hasil.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa hasil dari `[x * 2 for x in [1, 3] if x > 1]`?  
   A. `[2, 6]`  
   B. `[6]`  
   C. `[1, 3]`  
   D. `[3]`  
   **Kunci: B.** Hanya 3 lolos filter, lalu dikalikan dua.

2. Struktur apa yang dihasilkan oleh `{x for x in data}`?  
   A. Tuple  
   B. Dictionary  
   C. Generator  
   D. Set  
   **Kunci: D.** Kurung kurawal tanpa pasangan key-value membentuk set comprehension.

3. Apa fungsi `min(skor + 2, 100)`?  
   A. Menjamin hasil tidak lebih dari 100.  
   B. Mengubah skor menjadi teks.  
   C. Menghapus skor di bawah 2.  
   D. Menjamin skor minimal 100.  
   **Kunci: A.** `min` memilih nilai yang lebih kecil antara skor bonus dan 100.

4. Mengapa urutan hasil set tidak boleh diasumsikan?  
   A. Set selalu kosong.  
   B. Set hanya menerima angka.  
   C. Set adalah koleksi unik yang tidak menjanjikan urutan berdasarkan posisi.  
   D. Set otomatis mengurutkan data alfabetis.  
   **Kunci: C.** Jika urutan diperlukan, gunakan struktur berurutan atau `sorted()`.

5. Kapan loop biasa lebih tepat daripada comprehension?  
   A. Saat ingin membuat list kosong.  
   B. Saat transformasi panjang, bertingkat, atau memerlukan beberapa efek samping.  
   C. Saat setiap item harus dikalikan dua.  
   D. Saat sumber data berupa list.  
   **Kunci: B.** Kejelasan lebih penting daripada memadatkan semua logika ke satu baris.

---

# Topik 04 — Iterator dan Generator

## Project Brief
- **title:** Pembaca Log Bertahap
- **description:** Simulasikan pembacaan catatan proses satu per satu tanpa membuat salinan list tambahan.
- **instructions:** Gunakan iterable, iterator, `iter()`, `next()`, dan generator dengan `yield`. Tangani akhir iterator dengan benar dan bandingkan pemrosesan langsung dengan list hasil.
- **referenceUrl:** 

## 12 Learning Nodes

### 1. Misi Proyek
Ketika data banyak, program tidak selalu perlu menyiapkan seluruh hasil sekaligus. Iterator dan generator memungkinkan data diproses bertahap.

### 2. Kenali Konsep
Iterable adalah objek yang dapat menghasilkan iterator, misalnya list dan tuple. Iterator mengingat posisi berikutnya. Generator adalah cara praktis membuat iterator menggunakan fungsi dengan `yield`. Nilai dihasilkan saat diminta.

### 3. Kenali Sintaks
```python
data = ["mulai", "proses", "selesai"]
it = iter(data)
print(next(it))
print(next(it))
```

Output:
```text
mulai
proses
```

Pemanggilan `next()` setelah item terakhir memunculkan `StopIteration`. Perulangan `for` menangani akhir iterator secara otomatis.

### 4. Baca dan Telusuri Kode
```python
def baris_penting(baris_log):
    for baris in baris_log:
        if "ERROR" in baris:
            yield baris

log = [
    "INFO: mulai",
    "ERROR: file tidak ditemukan",
    "INFO: selesai",
]
for item in baris_penting(log):
    print(item)
```

Output:
```text
ERROR: file tidak ditemukan
```

Fungsi generator berhenti sementara pada `yield`, lalu melanjutkan dari posisi tersebut saat nilai berikutnya diminta.

### 5. Rancang Solusi
Buat sumber data berisi baris log fiktif. Generator hanya mengeluarkan baris yang memuat label tertentu. Jangan membuat list hasil kecuali memang perlu menyimpan atau mengaksesnya berulang kali.

### 6. Praktik 1 — Iterator Manual
Buat iterator dari tuple tiga status. Panggil `next()` dua kali dan jelaskan nilai yang akan keluar berikutnya. Jangan memanggil `next()` melebihi jumlah item tanpa penanganan.

### 7. Praktik 2 — Generator Filter
Buat generator `ambil_peringatan(baris)` yang memakai `yield` untuk mengeluarkan baris yang memuat `"WARN"`. Uji dengan list kosong dan list tanpa peringatan.

### 8. Praktik 3 — yield from
Gunakan `yield from` untuk meneruskan item dari dua kelompok data berurutan. Jelaskan bahwa `yield from` meneruskan nilai iterable, bukan menggabungkan semuanya menjadi list secara otomatis.

### 9. Rangkai Program Lengkap
```python
def baca_pesan(*kelompok):
    for daftar in kelompok:
        yield from daftar

def pilih_error(pesan):
    for baris in pesan:
        if "ERROR" in baris:
            yield baris

kelompok_a = ["INFO: boot", "ERROR: sensor A"]
kelompok_b = ["WARN: baterai", "ERROR: sensor B"]

semua_pesan = baca_pesan(kelompok_a, kelompok_b)
for error in pilih_error(semua_pesan):
    print(error)
```

Output:
```text
ERROR: sensor A
ERROR: sensor B
```

Generator `semua_pesan` dikonsumsi satu kali oleh `pilih_error`. Jika perlu mengulang pembacaan, buat generator baru atau simpan hasilnya secara sadar.

### 10. Uji Program
Uji sumber kosong, tidak ada pesan ERROR, satu pesan ERROR, banyak pesan, dan konsumsi iterator dua kali. Pastikan siswa memahami bahwa iterator yang sudah habis tidak otomatis kembali ke awal.

### 11. Debugging
**Gejala:** pemanggilan kedua pada generator tidak menghasilkan data.  
**Penyebab:** generator sebelumnya sudah dikonsumsi.  
**Perbaikan:** buat generator baru dari sumber yang dapat diulang atau simpan hasil menjadi list jika ukuran data sesuai.

**Gejala:** `StopIteration` muncul pada pemanggilan `next()` terakhir.  
**Perbaikan:** gunakan `for` atau berikan nilai default pada `next(iterator, default)` jika akhir iterator memang diharapkan.

### 12. Rangkuman dan Siap Kirim
Kumpulkan iterator manual, generator filter, contoh `yield from`, serta pengujian iterator kosong dan habis. Jelaskan manfaat lazy evaluation dan kapan hasil perlu disimpan.

## Bonus Mission
Buat generator nomor halaman yang menghasilkan rentang angka per 10 item. Hentikan generator setelah batas tertentu tanpa membangun seluruh daftar nomor di awal.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Generator dapat menghasilkan nilai saat diminta sehingga tidak perlu membangun seluruh hasil sekaligus.
- **B:** Generator selalu menyimpan semua hasil di memori sejak awal.

**Kunci: A.** Generator mendukung pemrosesan lazy; nilai dihasilkan saat iterasi memintanya.

**Feedback benar:** Tepat! Generator mendukung pemrosesan lazy; nilai dihasilkan saat iterasi memintanya.

**Feedback salah:** Belum tepat. Generator mendukung pemrosesan lazy; nilai dihasilkan saat iterasi memintanya.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa yang dikembalikan oleh `iter([4, 5])`?  
   A. Iterator untuk menelusuri elemen list.  
   B. Elemen pertama list.  
   C. Dictionary baru.  
   D. Salinan string list.  
   **Kunci: A.** `iter()` meminta iterator dari iterable.

2. Apa yang terjadi jika `next()` dipanggil pada iterator yang sudah habis tanpa default?  
   A. Iterator otomatis mengulang.  
   B. Menghasilkan None selamanya.  
   C. Menghapus sumber data.  
   D. Memunculkan StopIteration.  
   **Kunci: D.** StopIteration menandai bahwa tidak ada item berikutnya.

3. Kata kunci apa yang membuat fungsi menjadi generator?  
   A. `return`  
   B. `yield`  
   C. `async`  
   D. `class`  
   **Kunci: B.** Fungsi yang menghasilkan nilai dengan yield menjadi generator function.

4. Apa perilaku `yield from daftar`?  
   A. Mengubah daftar menjadi dictionary.  
   B. Menghapus item duplikat.  
   C. Meneruskan nilai dari iterable tersebut satu per satu.  
   D. Menjalankan daftar pada thread terpisah.  
   **Kunci: C.** yield from mendelegasikan iterasi ke iterable yang diberikan.

5. Kapan mengubah generator menjadi list masuk akal?  
   A. Saat hasil perlu disimpan dan ditelusuri berulang kali serta ukurannya sesuai memori.  
   B. Setiap kali generator dibuat.  
   C. Agar generator berjalan secara paralel.  
   D. Agar StopIteration tidak pernah ada pada iterator lain.  
   **Kunci: A.** List menyimpan hasil, tetapi menggunakan memori untuk seluruh elemen.

---

## Catatan QA Batch 02
- 2 topik; 24 learning nodes.
- 2 Project Brief empat field, 2 proyek utama, 2 Bonus Mission, 2 Cek Pemahaman A/B, dan 2 refleksi.
- 10 Formal Quiz. Kunci batch ini: A/B/C/D = 2/3/3/2.
- Kunci kumulatif Batch 01–02: A/B/C/D = 4/6/6/4. Distribusi global 20/20/20/20 akan diseimbangkan setelah 80 soal lengkap.
- Belum ada klaim runtime PASS.
