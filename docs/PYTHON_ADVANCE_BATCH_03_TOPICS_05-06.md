# Python Advance — Batch 03 (Topik 05–06)

**Sasaran:** SMA · Python 3.12+ · standard library only. Kode Python teks biasa; output terpisah.

# Topik 05 — Decorator untuk Perilaku yang Dapat Digunakan Ulang

## Project Brief
- **title:** Pencatat Durasi Fungsi
- **description:** Buat decorator yang mencatat kapan sebuah fungsi mulai dan selesai menggunakan waktu simulasi yang terukur.
- **instructions:** Buat decorator sederhana, pertahankan metadata fungsi dengan `functools.wraps`, dan uji pada dua fungsi. Gunakan pengukuran lokal; jangan mengklaim hasil benchmark sebagai ukuran universal.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Beberapa fungsi membutuhkan perilaku tambahan yang sama, misalnya pencatatan, pemeriksaan, atau pengukuran durasi. Daripada menyalin kode tambahan ke setiap fungsi, kita dapat membungkus fungsi menggunakan decorator.

### 2. Kenali Konsep
Decorator menerima fungsi dan mengembalikan fungsi lain. Fungsi pembungkus dapat melakukan pekerjaan sebelum dan sesudah fungsi asli dipanggil. Decorator tidak otomatis membuat fungsi lebih cepat atau aman; gunakan hanya jika perilaku tambahannya memang dibutuhkan.

### 3. Kenali Sintaks
```python
from functools import wraps

def catat_panggilan(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("Mulai:", func.__name__)
        hasil = func(*args, **kwargs)
        print("Selesai:", func.__name__)
        return hasil
    return wrapper
```

`*args` meneruskan argumen posisi dan `**kwargs` meneruskan argumen bernama. `wraps` mempertahankan metadata fungsi seperti nama dan docstring.

### 4. Baca dan Telusuri Kode
```python
@catat_panggilan
def jumlahkan(a, b):
    return a + b

print(jumlahkan(3, 4))
```

Output:
```text
Mulai: jumlahkan
Selesai: jumlahkan
7
```

Penulisan `@catat_panggilan` setara dengan `jumlahkan = catat_panggilan(jumlahkan)`.

### 5. Rancang Solusi
Tentukan perilaku pembungkus: catat waktu sebelum fungsi, panggil fungsi asli, catat waktu sesudahnya, lalu kembalikan hasil. Pertimbangkan juga jika fungsi asli memunculkan exception; pembungkus tidak boleh menyembunyikan error.

### 6. Praktik 1 — Decorator Dasar
Buat decorator yang mencetak nama fungsi sebelum pemanggilan. Uji pada fungsi tanpa argumen dan fungsi dengan dua argumen.

### 7. Praktik 2 — Pertahankan Metadata
Tambahkan `@wraps(func)`. Periksa `fungsi.__name__` dan `fungsi.__doc__` setelah didekorasi. Jelaskan mengapa metadata berguna untuk dokumentasi dan debugging.

### 8. Praktik 3 — Decorator Berparameter
Buat fungsi pembuat decorator yang menerima label, misalnya `buat_pencatat("LAPORAN")`. Struktur fungsi pembuat decorator harus mengembalikan decorator, dan decorator mengembalikan wrapper.

### 9. Rangkai Program Lengkap
```python
from functools import wraps
from time import perf_counter

def ukur_durasi(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        mulai = perf_counter()
        try:
            return func(*args, **kwargs)
        finally:
            selesai = perf_counter()
            print(f"{func.__name__}: {selesai - mulai:.6f} detik")
    return wrapper

@ukur_durasi
def hitung_total(batas):
    return sum(range(batas + 1))

hasil = hitung_total(1000)
print("Hasil:", hasil)
```

Contoh output (angka durasi akan berbeda):
```text
hitung_total: 0.0000XX detik
Hasil: 500500
```

`finally` memastikan waktu akhir dicatat walau fungsi memunculkan exception. Contoh ini tidak menangkap atau menelan exception.

### 10. Uji Program
Uji fungsi yang mengembalikan angka, fungsi dengan keyword argument, fungsi yang memunculkan exception, dan periksa metadata. Jangan mengharapkan nilai durasi identik di setiap komputer atau setiap eksekusi.

### 11. Debugging
**Gejala:** fungsi dekorasi kehilangan nama aslinya.  
**Penyebab:** wrapper tidak menggunakan `wraps`.  
**Perbaikan:** pasang `@wraps(func)` di dalam decorator.

**Gejala:** hasil fungsi menjadi `None`.  
**Penyebab:** wrapper tidak mengembalikan hasil pemanggilan fungsi asli.  
**Perbaikan:** gunakan `return func(*args, **kwargs)`.

### 12. Rangkuman dan Siap Kirim
Serahkan decorator, dua fungsi uji, hasil pemeriksaan metadata, dan skenario exception. Jelaskan bahwa decorator menambahkan perilaku di sekitar fungsi, bukan menggantikan tujuan fungsi tersebut.

## Bonus Mission
Buat decorator berparameter untuk memberi label log. Pastikan `wraps` tetap dipakai dan exception fungsi asli tetap diteruskan ke pemanggil.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Mempertahankan metadata fungsi asli pada wrapper.
- **B:** Menjalankan fungsi dua kali untuk membandingkan hasil.

**Kunci: A.** `wraps` membantu menjaga nama, docstring, dan atribut metadata lain dari fungsi yang dibungkus.

**Feedback benar:** Tepat! `wraps` membantu menjaga nama, docstring, dan atribut metadata lain dari fungsi yang dibungkus.

**Feedback salah:** Belum tepat. `wraps` membantu menjaga nama, docstring, dan atribut metadata lain dari fungsi yang dibungkus.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Decorator pada dasarnya menerima apa?  
   A. Fungsi atau callable yang akan dibungkus.  
   B. Hanya bilangan bulat.  
   C. Nama file Python.  
   D. Hanya objek dataclass.  
   **Kunci: A.** Decorator bekerja dengan callable dan biasanya mengembalikan callable lain.

2. Apa kegunaan `*args` dan `**kwargs` pada wrapper?  
   A. Menghapus semua argumen.  
   B. Mengubah fungsi menjadi generator.  
   C. Mengubah hasil menjadi tuple.  
   D. Meneruskan argumen posisi dan bernama.  
   **Kunci: D.** Keduanya membuat wrapper dapat menerima berbagai pola pemanggilan fungsi.

3. Mengapa wrapper perlu mengembalikan hasil fungsi asli?  
   A. Agar nama modul berubah.  
   B. Agar pemanggil menerima hasil yang sama seperti sebelum dibungkus.  
   C. Agar fungsi dipanggil saat import saja.  
   D. Agar exception otomatis dihapus.  
   **Kunci: B.** Tanpa return, hasil fungsi dapat hilang dan pemanggil menerima None.

4. Apa tujuan `finally` pada contoh pengukur durasi?  
   A. Mengulang fungsi sampai sukses.  
   B. Mengganti exception dengan angka nol.  
   C. Menghentikan interpreter.  
   D. Menjalankan pencatatan akhir baik fungsi sukses maupun gagal.  
   **Kunci: D.** finally berjalan ketika alur keluar dari blok try, termasuk saat exception terjadi.

5. Apakah decorator selalu meningkatkan performa fungsi?  
   A. Ya, karena semua wrapper dikompilasi lebih cepat.  
   B. Ya, tetapi hanya pada fungsi angka.  
   C. Tidak; decorator menambah perilaku dan dapat menambah overhead.  
   D. Tidak, karena decorator hanya bekerja pada class.  
   **Kunci: C.** Decorator adalah alat struktur dan reuse, bukan jaminan optimasi.

---

# Topik 06 — Context Manager dan Pengelolaan Sumber Daya

## Project Brief
- **title:** Pengelola Sesi Berkas
- **description:** Simulasikan pencatatan sesi kerja ke file teks dengan pengelolaan file yang aman.
- **instructions:** Gunakan `with` untuk file, pelajari protokol context manager, dan buat context manager sederhana yang melaporkan awal serta akhir sesi. Semua file dibuat dalam folder latihan.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
File dan sumber daya lain perlu ditutup walau terjadi error. Context manager membantu mengatur awal dan akhir penggunaan sumber daya dengan pola `with`.

### 2. Kenali Konsep
Context manager menjalankan persiapan saat masuk dan pembersihan saat keluar dari blok. File Python mendukung pola ini secara langsung. Dengan `with open(...)`, file ditutup otomatis setelah blok selesai.

### 3. Kenali Sintaks
```python
with open("catatan_latihan.txt", "w", encoding="utf-8") as file:
    file.write("Sesi belajar dimulai\n")
```

File ditutup ketika blok `with` berakhir, termasuk jika terjadi exception.

### 4. Baca dan Telusuri Kode
```python
from contextlib import contextmanager

@contextmanager
def sesi(label):
    print("Mulai:", label)
    try:
        yield
    finally:
        print("Tutup:", label)

with sesi("praktik"):
    print("Sedang bekerja")
```

Output:
```text
Mulai: praktik
Sedang bekerja
Tutup: praktik
```

Bagian sebelum `yield` adalah persiapan; bagian setelahnya adalah pembersihan.

### 5. Rancang Solusi
Gunakan file latihan lokal. Tentukan kapan file dibuka, kapan data ditulis, dan bagaimana memastikan file ditutup. Jangan menulis ke folder sistem atau menghapus file di luar folder latihan.

### 6. Praktik 1 — File dengan with
Buka file latihan dengan mode `w`, tulis dua baris, tutup otomatis, lalu buka kembali dengan mode `r` untuk membacanya.

### 7. Praktik 2 — Context Manager dengan contextlib
Buat context manager memakai `@contextmanager`. Pastikan kode pembersihan berada di `finally`, sehingga tetap dijalankan ketika blok pemakai memunculkan exception.

### 8. Praktik 3 — Penanganan Exception
Panggil context manager dan sengaja munculkan `ValueError` di dalam blok. Amati bahwa pembersihan berlangsung dan exception tetap dapat ditangani oleh pemanggil. Jangan menelan exception tanpa alasan.

### 9. Rangkai Program Lengkap
```python
from contextlib import contextmanager
from pathlib import Path

@contextmanager
def sesi_catatan(path: Path):
    file = path.open("a", encoding="utf-8")
    try:
        yield file
    finally:
        file.close()

folder = Path("latihan_context")
folder.mkdir(exist_ok=True)
tujuan = folder / "sesi.txt"

with sesi_catatan(tujuan) as catatan:
    catatan.write("Sesi 1: membaca materi\n")
    catatan.write("Sesi 1: menyelesaikan latihan\n")

with tujuan.open(encoding="utf-8") as file:
    print(file.read(), end="")
```

Output:
```text
Sesi 1: membaca materi
Sesi 1: menyelesaikan latihan
```

Untuk file biasa, `with path.open(...)` sudah cukup. Context manager buatan sendiri berguna ketika ada beberapa langkah persiapan/pembersihan yang perlu dibungkus sebagai satu protokol.

### 10. Uji Program
Uji file baru, file yang sudah ada dalam mode append, blok normal, dan blok yang menghasilkan exception. Pastikan isi lama tidak hilang saat memakai mode append.

### 11. Debugging
**Gejala:** file tetap terbuka setelah proses selesai.  
**Penyebab:** file dibuka tanpa context manager dan tidak ditutup.  
**Perbaikan:** gunakan `with` atau pastikan penutupan dalam `finally`.

**Gejala:** isi file lama hilang.  
**Penyebab:** mode `w` memotong isi file saat dibuka.  
**Perbaikan:** gunakan mode `a` untuk menambahkan data, jika memang itu perilaku yang diinginkan.

### 12. Rangkuman dan Siap Kirim
Sertakan contoh file context manager bawaan, context manager buatan, dan hasil uji exception. Jelaskan mengapa pembersihan sumber daya perlu dirancang eksplisit.

## Bonus Mission
Buat context manager sederhana untuk mengukur durasi suatu blok dengan `perf_counter()`. Pastikan catatan akhir tetap muncul jika blok memunculkan exception.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Menjamin file ditutup saat blok selesai, termasuk ketika terjadi exception.
- **B:** Mengubah file menjadi list secara otomatis.

**Kunci: A.** Context manager mengelola siklus hidup sumber daya agar pembersihan tidak bergantung pada ingatan pemrogram.

**Feedback benar:** Tepat! Context manager mengelola siklus hidup sumber daya agar pembersihan tidak bergantung pada ingatan pemrogram.

**Feedback salah:** Belum tepat. Context manager mengelola siklus hidup sumber daya agar pembersihan tidak bergantung pada ingatan pemrogram.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa yang dilakukan context manager saat blok `with` berakhir?  
   A. Menghapus file secara otomatis.  
   B. Mengulang blok dari awal.  
   C. Mengubah encoding menjadi default.  
   D. Menjalankan tahap keluar/pembersihan.  
   **Kunci: D.** Protokol context manager mengatur proses masuk dan keluar.

2. Mode file apa yang menambahkan teks tanpa memotong isi lama?  
   A. `a`  
   B. `w`  
   C. `x`  
   D. `r`  
   **Kunci: A.** Mode append menulis di akhir file yang sudah ada.

3. Pada context manager berbasis `@contextmanager`, apa fungsi `yield`?  
   A. Menghapus fungsi generator.  
   B. Mengganti file menjadi iterator.  
   C. Menghentikan interpreter.  
   D. Memisahkan tahap persiapan dan tahap setelah blok pemakai.  
   **Kunci: D.** Context manager menjalankan kode sebelum yield saat masuk dan melanjutkan sesudahnya saat keluar.

4. Mengapa pembersihan sering ditempatkan pada `finally`?  
   A. Agar exception selalu disembunyikan.  
   B. Agar pembersihan tetap berjalan saat terjadi exception.  
   C. Agar blok dijalankan dua kali.  
   D. Agar file dibuka dalam mode baca saja.  
   **Kunci: B.** finally dirancang untuk pekerjaan yang harus dijalankan saat keluar dari alur try.

5. Apakah semua file harus dikelola dengan context manager buatan sendiri?  
   A. Ya, open biasa tidak dapat menutup file.  
   B. Ya, karena with hanya untuk class.  
   C. Tidak; file sudah mendukung with, context manager khusus dibuat jika ada kebutuhan tambahan.  
   D. Tidak; file tidak perlu ditutup.  
   **Kunci: C.** Gunakan fasilitas bawaan bila cukup, dan buat abstraksi khusus saat memberi manfaat nyata.

---

## Catatan QA Batch 03
- 2 topik; 24 learning nodes.
- 2 Project Brief, proyek utama, Bonus Mission, Cek A/B, dan refleksi.
- 10 Formal Quiz; kunci batch ini A/B/C/D = 2/3/3/2.
- Kunci kumulatif Batch 01–03 = A/B/C/D 6/9/9/6.
- Belum ada klaim runtime PASS.
