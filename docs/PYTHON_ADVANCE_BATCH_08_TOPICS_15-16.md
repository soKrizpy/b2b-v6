# Python Advance — Batch 08 (Topik 15–16)

**Sasaran:** SMA · Python 3.12+ · standard library only. Kode Python teks biasa; output terpisah.

# Topik 15 — Concurrency: Threading dan Asyncio Dasar

## Project Brief
- **title:** Pengumpul Hasil Tugas Simulasi
- **description:** Simulasikan pengumpulan hasil beberapa tugas lokal dengan threading dan asyncio.
- **instructions:** Bandingkan pemrosesan berurutan, ThreadPoolExecutor untuk pekerjaan I/O simulatif, dan coroutine asyncio. Hindari shared mutable state yang tidak perlu dan jangan mengklaim concurrency selalu mempercepat program.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Ada pekerjaan yang menunggu I/O dan ada pekerjaan yang banyak menghitung. Model concurrency membantu program mengatur beberapa tugas, tetapi pendekatannya harus sesuai karakter pekerjaan.

### 2. Kenali Konsep
Threading memungkinkan beberapa thread berjalan dalam satu proses dan dapat membantu pekerjaan I/O-bound. Untuk pekerjaan CPU-bound Python biasa, GIL pada build standar dapat membatasi eksekusi bytecode Python secara paralel. Asyncio memakai event loop dan coroutine untuk mengatur tugas I/O secara kooperatif.

### 3. Kenali Sintaks
```python
from concurrent.futures import ThreadPoolExecutor

def ambil_hasil(nama):
    return f"{nama}: selesai"

with ThreadPoolExecutor(max_workers=2) as pool:
    hasil = list(pool.map(ambil_hasil, ["Tugas A", "Tugas B"]))

print(hasil)
```

Output:
```text
['Tugas A: selesai', 'Tugas B: selesai']
```

Contoh ini hanya menunjukkan pemakaian executor; pekerjaan fungsinya sangat singkat sehingga tidak membuktikan peningkatan kecepatan.

### 4. Baca dan Telusuri Kode
```python
import asyncio

async def tugas(nama):
    await asyncio.sleep(0)
    return f"{nama}: selesai"

async def main():
    hasil = await asyncio.gather(tugas("A"), tugas("B"))
    print(hasil)

asyncio.run(main())
```

Output:
```text
['A: selesai', 'B: selesai']
```

Coroutine berjalan ketika ditunggu dengan `await` dan dijadwalkan pada event loop. `asyncio.run()` menjadi titik masuk program sinkron ke event loop.

### 5. Rancang Solusi
Tentukan apakah tugas menunggu I/O atau menghitung. Pilih sequential untuk tugas kecil/sederhana, thread pool untuk operasi blocking I/O yang sesuai, dan asyncio jika dependensi menyediakan API async. Hindari berbagi list/dictionary mutable antar-thread tanpa sinkronisasi.

### 6. Praktik 1 — Sequential vs Thread Pool
Buat fungsi simulasi yang menunggu singkat menggunakan `time.sleep()`. Bandingkan sequential dan ThreadPoolExecutor. Catat bahwa sleep hanya simulasi I/O, bukan beban CPU.

### 7. Praktik 2 — Coroutine
Buat dua coroutine yang menggunakan `asyncio.sleep()`, lalu jalankan dengan `asyncio.gather()`. Jangan memanggil `time.sleep()` di dalam coroutine karena itu memblokir event loop.

### 8. Praktik 3 — Batas dan Error
Uji satu tugas yang memunculkan exception. Pelajari bagaimana hasil executor atau gather menyampaikan error. Jangan menyembunyikan exception; tangani pada batas aplikasi dengan pesan yang tepat.

### 9. Rangkai Program Lengkap
```python
import asyncio

async def kumpulkan(nama, jeda):
    await asyncio.sleep(jeda)
    return {"tugas": nama, "status": "selesai"}

async def main():
    hasil = await asyncio.gather(
        kumpulkan("laporan", 0.02),
        kumpulkan("ringkasan", 0.01),
        kumpulkan("validasi", 0.015),
    )
    for item in hasil:
        print(item["tugas"], item["status"])

if __name__ == "__main__":
    asyncio.run(main())
```

Output:
```text
laporan selesai
ringkasan selesai
validasi selesai
```

Urutan hasil gather mengikuti urutan awaitable yang diberikan, bukan urutan selesainya tugas.

### 10. Uji Program
Uji daftar tugas kosong, satu tugas, beberapa tugas, dan satu tugas yang gagal. Bandingkan hasil sequential dan concurrent. Pastikan hasil logis sama meskipun waktu selesai berbeda.

### 11. Debugging
**Gejala:** coroutine dibuat tetapi tidak berjalan.  
**Penyebab:** coroutine tidak di-await atau tidak dijadwalkan.  
**Perbaikan:** gunakan await, gather, atau task sesuai rancangan.

**Gejala:** event loop terasa macet.  
**Penyebab:** fungsi blocking seperti time.sleep dipanggil di coroutine.  
**Perbaikan:** gunakan API async yang sesuai atau pindahkan operasi blocking ke executor.

### 12. Rangkuman dan Siap Kirim
Serahkan versi sequential, thread pool, dan asyncio. Jelaskan perbedaan I/O-bound dan CPU-bound, batas GIL pada build standar, serta mengapa concurrency tidak menjamin percepatan.

## Bonus Mission
Tambahkan batas waktu dengan `asyncio.wait_for()` untuk satu coroutine simulasi. Tangani `TimeoutError` dan jelaskan bahwa timeout tidak selalu menghentikan operasi eksternal yang sudah berjalan di luar kendali coroutine.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Asyncio dengan coroutine dan await.
- **B:** Menjalankan semua fungsi dengan print saja.

**Kunci: A.** Asyncio mengatur tugas I/O kooperatif melalui event loop, jika operasi yang dipakai mendukung async.

**Feedback benar:** Tepat! Asyncio mengatur tugas I/O kooperatif melalui event loop, jika operasi yang dipakai mendukung async.

**Feedback salah:** Belum tepat. Asyncio mengatur tugas I/O kooperatif melalui event loop, jika operasi yang dipakai mendukung async.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa karakter pekerjaan I/O-bound?  
   A. Tidak pernah menunggu.  
   B. Hanya melakukan perhitungan matematika.  
   C. Selalu membutuhkan GPU.  
   D. Banyak menunggu operasi input/output.  
   **Kunci: D.** Waktu banyak dihabiskan menunggu sumber daya I/O.

2. Apa peran `await`?  
   A. Mengubah coroutine menjadi file.  
   B. Menghapus event loop.  
   C. Menunggu hasil awaitable sambil memberi kesempatan event loop menjalankan tugas lain.  
   D. Membuat fungsi berjalan di proses terpisah.  
   **Kunci: C.** await menangguhkan coroutine saat menunggu operasi asynchronous.

3. Mengapa `time.sleep()` tidak tepat di dalam coroutine?  
   A. Karena time tidak tersedia pada Python.  
   B. Karena ia memblokir thread event loop.  
   C. Karena ia selalu memunculkan SyntaxError.  
   D. Karena ia mengubah hasil menjadi string.  
   **Kunci: B.** Operasi blocking menghentikan event loop dari menjalankan coroutine lain pada thread tersebut.

4. Apa batas umum threading pada pekerjaan CPU-bound Python standar?  
   A. Thread selalu berjalan pada GPU.  
   B. Thread menghapus kebutuhan algoritma.  
   C. Semua thread otomatis menjadi coroutine.  
   D. GIL dapat membatasi paralelisme eksekusi bytecode Python.  
   **Kunci: D.** Pada build standar dengan GIL, thread tidak selalu mempercepat perhitungan Python murni.

5. Apakah concurrency selalu membuat program lebih cepat?  
   A. Tidak; overhead dan karakter tugas menentukan manfaatnya.  
   B. Ya, untuk semua fungsi.  
   C. Ya, jika memakai nama task.  
   D. Tidak, karena concurrency tidak dapat menghasilkan output.  
   **Kunci: A.** Concurrency menambah kompleksitas dan overhead; ukur sesuai beban nyata.

---

# Topik 16 — Capstone: Aplikasi Pengelola Data Terintegrasi

## Project Brief
- **title:** Aplikasi Manajemen Proyek Lokal
- **description:** Bangun aplikasi CLI untuk mengelola daftar proyek fiktif dengan data terstruktur, penyimpanan JSON, logging, dan pengujian.
- **instructions:** Pisahkan model, layanan, penyimpanan, dan antarmuka CLI ke modul berbeda. Validasi input, pertahankan file lama jika JSON rusak, dan tulis unit test untuk aturan bisnis. Semua data contoh bersifat fiktif.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Capstone menggabungkan keterampilan Advance: desain modular, dataclass, type hints, comprehension, generator, context manager, exception, pathlib, JSON, logging, dan testing.

### 2. Kenali Konsep
Aplikasi kecil pun lebih mudah dirawat jika tanggung jawabnya dipisahkan:
- model menyimpan bentuk data;
- service menjalankan aturan bisnis;
- storage membaca/menulis file;
- CLI menerima perintah dan menampilkan hasil.

Jangan mencampur seluruh logika ke satu fungsi menu.

### 3. Kenali Sintaks
Dataclass dan type hints dapat memperjelas record. JSON menyimpan data sederhana seperti string, angka, boolean, list, dictionary, dan None. Objek dataclass perlu diubah menjadi dictionary sebelum disimpan.

### 4. Baca dan Telusuri Kode
```python
from dataclasses import dataclass, asdict
import json

@dataclass
class Proyek:
    kode: str
    judul: str
    status: str

item = Proyek("PRJ-01", "Pameran Sains", "rencana")
teks = json.dumps(asdict(item), ensure_ascii=False)
print(teks)
```

Output:
```text
{"kode": "PRJ-01", "judul": "Pameran Sains", "status": "rencana"}
```

JSON menyimpan representasi data, bukan class Python itu sendiri. Saat dibaca, data perlu divalidasi dan dibentuk kembali menjadi objek.

### 5. Rancang Solusi
Rancang modul:
- `models.py`: dataclass Proyek;
- `services.py`: validasi dan operasi daftar;
- `storage.py`: load/save JSON dengan penanganan error;
- `main.py`: menu CLI.

Aturan keselamatan data: bila file JSON rusak, jangan menimpa file tersebut dengan daftar kosong. Laporkan error dan minta tindakan pemulihan yang disengaja.

### 6. Praktik 1 — Model dan Service
Buat dataclass Proyek dan fungsi tambah/cari/update status. Uji kode duplikat dan status yang tidak dikenal.

### 7. Praktik 2 — Storage
Gunakan pathlib dan json. Simpan ke file sementara lalu ganti file tujuan hanya setelah serialisasi sukses, jika strategi atomic write diajarkan. Untuk latihan ini, simpan file backup atau gunakan file baru saat menguji; jangan merusak data penting.

### 8. Praktik 3 — Pengujian
Tulis test untuk tambah, cari, update, data kosong, JSON tidak valid, dan field wajib hilang. Gunakan temporary directory pada pengujian agar file latihan tidak bercampur dengan file lain.

### 9. Rangkai Program Lengkap
Buat empat file berikut dalam satu folder proyek. Jalankan `python main.py` dari folder tersebut.

**models.py**
```python
from dataclasses import dataclass, asdict

@dataclass
class Proyek:
    kode: str
    judul: str
    status: str = "rencana"

    def ke_dict(self):
        return asdict(self)
```

**services.py**
```python
from models import Proyek

STATUS_VALID = {"rencana", "berjalan", "selesai"}

def tambah_proyek(daftar: list[Proyek], proyek: Proyek) -> None:
    if not proyek.kode.strip() or not proyek.judul.strip():
        raise ValueError("Kode dan judul wajib diisi")
    if proyek.status not in STATUS_VALID:
        raise ValueError("Status tidak dikenal")
    if any(item.kode == proyek.kode for item in daftar):
        raise ValueError("Kode proyek sudah digunakan")
    daftar.append(proyek)

def cari_proyek(daftar: list[Proyek], kode: str) -> Proyek | None:
    return next((item for item in daftar if item.kode == kode), None)
```

**storage.py**
```python
import json
from pathlib import Path
from models import Proyek

def simpan(path: Path, daftar: list[Proyek]) -> None:
    data = [item.ke_dict() for item in daftar]
    teks = json.dumps(data, ensure_ascii=False, indent=2)
    sementara = path.with_suffix(path.suffix + ".tmp")
    sementara.write_text(teks, encoding="utf-8")
    sementara.replace(path)

def muat(path: Path) -> list[Proyek]:
    if not path.exists():
        return []
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, list):
        raise ValueError("Format katalog harus berupa list")

    hasil = []
    for item in data:
        if not isinstance(item, dict):
            raise ValueError("Record proyek harus berupa object")
        if not {"kode", "judul", "status"} <= item.keys():
            raise ValueError("Field proyek tidak lengkap")
        if not all(isinstance(item[kunci], str) for kunci in ("kode", "judul", "status")):
            raise ValueError("Field proyek harus berupa teks")
        if item["status"] not in {"rencana", "berjalan", "selesai"}:
            raise ValueError("Status proyek tidak dikenal")
        hasil.append(Proyek(**item))
    return hasil
```

**main.py**
```python
import logging
from pathlib import Path
from models import Proyek
from services import tambah_proyek, cari_proyek
from storage import simpan, muat

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
logger = logging.getLogger("manajemen_proyek")
FILE_DATA = Path("data_proyek.json")

def main():
    try:
        daftar = muat(FILE_DATA)
    except (OSError, ValueError, TypeError) as error:
        logger.error("Data tidak dapat dibaca: %s", error)
        print("Data bermasalah. File lama tidak ditimpa.")
        return

    while True:
        print("\n1. Lihat proyek")
        print("2. Tambah proyek")
        print("3. Simpan dan keluar")
        pilihan = input("Pilih: ").strip()

        if pilihan == "1":
            for item in daftar:
                print(item.kode, "|", item.judul, "|", item.status)
        elif pilihan == "2":
            kode = input("Kode: ").strip()
            judul = input("Judul: ").strip()
            try:
                tambah_proyek(daftar, Proyek(kode, judul))
                logger.info("Proyek ditambahkan")
            except ValueError as error:
                print("Tidak dapat menambahkan:", error)
        elif pilihan == "3":
            simpan(FILE_DATA, daftar)
            print("Data tersimpan.")
            break
        else:
            print("Pilihan tidak tersedia.")

if __name__ == "__main__":
    main()
```

Contoh sesi pertama:
```text
1. Lihat proyek
2. Tambah proyek
3. Simpan dan keluar
Pilih: 2
Kode: PRJ-01
Judul: Pameran Sains
INFO: Proyek ditambahkan

1. Lihat proyek
2. Tambah proyek
3. Simpan dan keluar
Pilih: 3
Data tersimpan.
```

Contoh sesi berikutnya:
```text
1. Lihat proyek
2. Tambah proyek
3. Simpan dan keluar
Pilih: 1
PRJ-01 | Pameran Sains | rencana
```

File data dibuat di folder kerja saat program dijalankan. Jalankan dari folder proyek latihan. Contoh ini adalah fondasi capstone; tambahkan penanganan error penyimpanan dan pengujian lengkap sebelum menyatakan proyek siap.

### 10. Uji Program
Uji folder tanpa file data, data valid, JSON rusak, JSON bukan list, record tanpa field, kode duplikat, status tidak valid, judul kosong, simpan dan muat ulang. Pastikan JSON rusak tidak ditimpa oleh program.

### 11. Debugging
**Gejala:** import modul gagal.  
**Penyebab:** file modul tidak berada pada folder proyek atau nama file berbeda.  
**Perbaikan:** pastikan empat file berada pada direktori yang sama dan jalankan dari folder proyek.

**Gejala:** data lama hilang setelah file rusak dibaca.  
**Penyebab:** program mengganti data gagal baca dengan list kosong lalu menyimpan.  
**Perbaikan:** hentikan proses simpan saat load gagal; simpan hanya setelah data berhasil dimuat dan operasi pengguna valid.

### 12. Rangkuman dan Siap Kirim
Serahkan empat modul, file data contoh, test suite, dan panduan menjalankan CLI. Jelaskan arsitektur, validasi, strategi penyimpanan, serta batas aplikasi lokal.

## Bonus Mission
Tambahkan generator untuk mengekspor proyek yang selesai saja, dan buat laporan ringkas. Tambahkan logging yang tidak menyimpan isi sensitif. Tulis test untuk generator kosong dan generator dengan beberapa item.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Menghentikan proses penyimpanan otomatis, melaporkan masalah, dan mempertahankan file lama.
- **B:** Langsung menimpa file dengan list kosong.

**Kunci: A.** File yang rusak harus dipertahankan agar data dapat dipulihkan; jangan menggantinya diam-diam dengan data kosong.

**Feedback benar:** Tepat! File yang rusak harus dipertahankan agar data dapat dipulihkan; jangan menggantinya diam-diam dengan data kosong.

**Feedback salah:** Belum tepat. File yang rusak harus dipertahankan agar data dapat dipulihkan; jangan menggantinya diam-diam dengan data kosong.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa tanggung jawab modul model pada capstone?  
   A. Menampilkan menu terminal.  
   B. Menyimpan struktur data dan representasi record.  
   C. Mengatur koneksi internet.  
   D. Menjalankan seluruh test runner.  
   **Kunci: B.** Model mendefinisikan bentuk data dan perilaku yang melekat pada record.

2. Mengapa objek dataclass diubah menjadi dictionary sebelum disimpan sebagai JSON?  
   A. JSON tidak mengenal class Python secara langsung.  
   B. Agar file otomatis terenkripsi.  
   C. Agar kode berjalan pada browser.  
   D. Agar data menjadi generator.  
   **Kunci: A.** JSON mendukung tipe data dasar, sehingga objek perlu diserialisasi ke struktur yang didukung.

3. Apa manfaat memisahkan storage dan service?  
   A. Menghilangkan kebutuhan validasi.  
   B. Membuat semua fungsi global.  
   C. Memisahkan aturan bisnis dari detail baca/tulis data.  
   D. Menjalankan program tanpa file.  
   **Kunci: C.** Pemisahan tanggung jawab membuat aturan bisnis dapat diuji tanpa bergantung langsung pada file.

4. Mengapa file JSON rusak tidak boleh otomatis ditimpa dengan list kosong?  
   A. Karena list tidak dapat disimpan JSON.  
   B. Karena file kosong selalu lebih besar.  
   C. Karena logging akan gagal.  
   D. Karena data lama mungkin masih dapat dipulihkan dan harus dipertahankan.  
   **Kunci: D.** Mengganti file rusak dapat menghancurkan satu-satunya salinan data.

5. Apa fungsi blok `if __name__ == "__main__":` di main.py?  
   A. Menjalankan main hanya ketika file dieksekusi langsung.  
   B. Mengubah semua import menjadi relatif.  
   C. Membuat file JSON otomatis.  
   D. Mengaktifkan logging DEBUG.  
   **Kunci: A.** Blok ini mencegah aplikasi CLI berjalan otomatis ketika modul diimpor oleh test.

---

## Catatan QA Batch 08
- 2 topik; 24 learning nodes.
- 2 Project Brief, proyek utama, Bonus Mission, Cek A/B, refleksi.
- 10 Formal Quiz; kunci batch ini A/B/C/D = 3/3/2/2.
- Kunci kumulatif seluruh 8 batch: A/B/C/D = 21/24/19/16. Distribusi global belum sesuai; perlu penyeimbangan kunci pada tahap audit asesmen sebelum status FINAL.
- Belum ada klaim runtime PASS.
