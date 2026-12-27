# Python Advance — Batch 06 (Topik 11–12)

**Sasaran:** SMA · Python 3.12+ · standard library only. Semua operasi file dibatasi pada folder latihan yang dibuat program.

# Topik 11 — Pemrosesan File dan Folder secara Aman

## Project Brief
- **title:** Pengatur Arsip Digital Lokal
- **description:** Buat inventaris file latihan menggunakan pathlib dan pencarian pola nama file.
- **instructions:** Buat folder latihan khusus, daftar file berdasarkan ekstensi, dan salin ringkasan metadata ke laporan. Jangan menghapus atau memindahkan file di luar folder latihan.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Program sering perlu membaca banyak file. Modul pathlib menyediakan cara berorientasi objek untuk bekerja dengan path lintas sistem operasi.

### 2. Kenali Konsep
Path bukan sekadar string. Objek `Path` menyediakan operasi untuk menggabungkan bagian path, memeriksa keberadaan, mencari file, dan membaca metadata. Selalu tentukan folder kerja secara jelas agar program tidak menyentuh lokasi yang tidak dimaksud.

### 3. Kenali Sintaks
```python
from pathlib import Path

folder = Path("latihan_arsip")
folder.mkdir(exist_ok=True)
tujuan = folder / "catatan.txt"
tujuan.write_text("Contoh latihan\n", encoding="utf-8")
print(tujuan.exists())
```

Output:
```text
True
```

Operator `/` menggabungkan path secara portabel. `mkdir(exist_ok=True)` tidak gagal jika folder sudah ada.

### 4. Baca dan Telusuri Kode
```python
from pathlib import Path

folder = Path("latihan_arsip")
for path in sorted(folder.glob("*.txt")):
    print(path.name, path.stat().st_size)
```

Contoh output (ukuran byte bergantung isi file):
```text
catatan.txt 15
```

`glob()` mencari nama yang sesuai pola. `stat().st_size` memberikan ukuran file dalam byte.

### 5. Rancang Solusi
Program hanya boleh bekerja pada folder latihan relatif yang dibuatnya. Tentukan ekstensi yang dicari, informasi yang ditampilkan, dan bagaimana menangani folder belum ada. Jangan mengikuti symlink atau menghapus data secara rekursif untuk latihan ini.

### 6. Praktik 1 — Membuat Path
Buat objek Path untuk folder latihan dan gabungkan nama file menggunakan operator `/`. Periksa `exists()` dan `is_file()`.

### 7. Praktik 2 — Menelusuri File
Gunakan `glob("*.csv")` untuk menemukan file CSV langsung di folder latihan. Bandingkan dengan `rglob()` secara konseptual; rglob menelusuri subfolder dan harus dipakai dengan cakupan yang jelas.

### 8. Praktik 3 — Ringkasan Metadata
Buat daftar nama dan ukuran file. Tangani kemungkinan file berubah atau hilang di antara pencarian dan pembacaan dengan exception yang sesuai.

### 9. Rangkai Program Lengkap
```python
from pathlib import Path

folder = Path("latihan_arsip_advance")
folder.mkdir(exist_ok=True)

contoh = {
    "jadwal.txt": "Rapat klub\n",
    "ide.txt": "Buat prototipe\n",
    "data.csv": "nama,nilai\nAlya,90\n",
}
for nama, isi in contoh.items():
    path = folder / nama
    if not path.exists():
        path.write_text(isi, encoding="utf-8")

laporan = []
for path in sorted(folder.iterdir()):
    if path.is_file():
        laporan.append(f"{path.name}: {path.stat().st_size} byte")

isi_laporan = "\n".join(laporan)
(folder / "inventaris.txt").write_text(isi_laporan + "\n", encoding="utf-8")
print(isi_laporan)
```

Output:
```text
data.csv: 19 byte
ide.txt: 15 byte
jadwal.txt: 11 byte
```

Ukuran byte di atas adalah ilustrasi berdasarkan teks contoh; verifikasi nilai aktual pada interpreter dan sistem file yang digunakan. File inventaris dibuat setelah daftar awal dikumpulkan sehingga tidak ikut masuk ke laporan pertamanya.

### 10. Uji Program
Uji folder belum ada, folder kosong, file dengan ekstensi berbeda, file berukuran nol, dan file inventaris yang sudah ada. Pastikan program tidak menimpa file contoh yang sudah diubah pengguna.

### 11. Debugging
**Gejala:** path tidak ditemukan.  
**Penyebab:** direktori kerja saat program dijalankan berbeda dari yang diasumsikan.  
**Perbaikan:** tampilkan `Path.cwd()` saat debugging dan gunakan folder latihan yang jelas.

**Gejala:** program menimpa isi file.  
**Penyebab:** memakai `write_text()` tanpa pemeriksaan atau kebijakan overwrite.  
**Perbaikan:** periksa keberadaan file dan tentukan perilaku overwrite secara eksplisit.

### 12. Rangkuman dan Siap Kirim
Sertakan struktur folder latihan, kode inventaris, daftar file, dan penanganan kondisi folder/file. Jelaskan perbedaan path, file, dan direktori.

## Bonus Mission
Buat laporan terpisah untuk file CSV saja dan urutkan berdasarkan nama. Jangan mengubah atau menghapus file sumber.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Menyediakan operasi path yang lebih jelas dan portabel daripada merangkai string manual.
- **B:** Mengubah semua file menjadi database.

**Kunci: A.** Pathlib menyediakan abstraksi path yang sesuai dengan sistem operasi.

**Feedback benar:** Tepat! Pathlib menyediakan abstraksi path yang sesuai dengan sistem operasi.

**Feedback salah:** Belum tepat. Pathlib menyediakan abstraksi path yang sesuai dengan sistem operasi.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa hasil dari `folder / "data.txt"` ketika folder adalah objek Path?  
   A. Path anak bernama data.txt.  
   B. File langsung terhapus.  
   C. Dictionary baru.  
   D. String selalu absolut.  
   **Kunci: A.** Operator slash pada Path menggabungkan bagian path.

2. Apa fungsi `glob("*.csv")`?  
   A. Mengubah CSV menjadi JSON.  
   B. Menghapus file CSV.  
   C. Mencari path yang cocok dengan pola nama tersebut.  
   D. Menghitung baris CSV.  
   **Kunci: C.** glob menghasilkan path yang cocok dengan pola.

3. Apa satuan `stat().st_size`?  
   A. Jumlah baris.  
   B. Byte.  
   C. Detik.  
   D. Jumlah kolom.  
   **Kunci: B.** st_size menyatakan ukuran file dalam byte.

4. Mengapa folder latihan khusus diperlukan?  
   A. Agar file menjadi terenkripsi otomatis.  
   B. Agar program bisa mengakses semua folder komputer.  
   C. Agar path menjadi URL.  
   D. Untuk membatasi dampak operasi file pada lokasi yang disengaja.  
   **Kunci: D.** Batas lokasi membantu mencegah perubahan tak sengaja pada file lain.

5. Apa risiko memanggil `write_text()` pada file yang sudah ada?  
   A. Isi lama dapat diganti.  
   B. File otomatis dikompresi.  
   C. Semua file di folder terhapus.  
   D. File berubah menjadi folder.  
   **Kunci: A.** write_text menulis ulang isi file; kebijakan overwrite perlu jelas.

---

# Topik 12 — Logging dan Diagnostik Program

## Project Brief
- **title:** Monitor Proses Data
- **description:** Tambahkan logging pada program pemrosesan data fiktif agar proses dan kegagalannya dapat ditelusuri.
- **instructions:** Gunakan modul logging, level yang sesuai, dan pencatatan exception. Jangan menulis data pribadi, password, token, atau rahasia ke log.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Saat program memiliki banyak langkah, print berulang kurang fleksibel untuk diagnostik. Logging menyediakan level pesan dan pengaturan output yang dapat disesuaikan.

### 2. Kenali Konsep
Level umum: DEBUG untuk detail diagnostik, INFO untuk kejadian normal, WARNING untuk kondisi yang perlu perhatian, ERROR untuk kegagalan operasi, dan CRITICAL untuk masalah sangat serius. Pilih level sesuai makna, bukan agar log terlihat ramai.

### 3. Kenali Sintaks
```python
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
logging.info("Proses dimulai")
logging.warning("Ada baris yang dilewati")
```

Output:
```text
INFO: Proses dimulai
WARNING: Ada baris yang dilewati
```

Konfigurasi dasar biasanya dilakukan sekali pada awal aplikasi.

### 4. Baca dan Telusuri Kode
```python
import logging

logger = logging.getLogger(__name__)

def bagi(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        logger.exception("Pembagian gagal")
        raise
```

`logger.exception()` mencatat pesan beserta traceback dan sebaiknya dipanggil di dalam blok exception. Exception diteruskan lagi agar pemanggil dapat menentukan respons.

### 5. Rancang Solusi
Tentukan peristiwa yang perlu dicatat, level, dan informasi aman yang boleh dimasukkan. Jangan menaruh input rahasia atau seluruh record pribadi di pesan log.

### 6. Praktik 1 — Level Log
Tambahkan pesan DEBUG, INFO, WARNING, dan ERROR. Ubah level konfigurasi untuk melihat bagaimana pesan tersaring.

### 7. Praktik 2 — Logger Bernama
Gunakan `logging.getLogger(__name__)` di modul. Jelaskan mengapa logger per modul membantu mengatur aplikasi yang terdiri dari beberapa file.

### 8. Praktik 3 — Exception Logging
Tangani exception pada batas aplikasi. Gunakan `logger.exception()` untuk merekam traceback, lalu tentukan apakah error dipulihkan atau diteruskan.

### 9. Rangkai Program Lengkap
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger("monitor_data")

def proses_nilai(teks):
    logger.info("Mulai memproses satu nilai")
    try:
        nilai = int(teks)
    except ValueError:
        logger.warning("Nilai dilewati karena bukan integer")
        return None

    if not 0 <= nilai <= 100:
        logger.warning("Nilai berada di luar rentang")
        return None

    logger.info("Nilai berhasil divalidasi")
    return nilai

print("Hasil:", proses_nilai("87"))
print("Hasil:", proses_nilai("rahasia-tidak-dicatat"))
```

Contoh output (timestamp berbeda):
```text
2026-12-26 10:00:00 INFO monitor_data: Mulai memproses satu nilai
2026-12-26 10:00:00 INFO monitor_data: Nilai berhasil divalidasi
Hasil: 87
2026-12-26 10:00:00 INFO monitor_data: Mulai memproses satu nilai
2026-12-26 10:00:00 WARNING monitor_data: Nilai dilewati karena bukan integer
Hasil: None
```

Pesan log tidak mencatat isi teks yang gagal. Timestamp hanya ilustrasi.

### 10. Uji Program
Uji nilai valid, bukan angka, negatif, lebih dari 100, dan input kosong. Pastikan log tidak membocorkan nilai sensitif. Periksa bahwa level log dapat mengurangi detail tanpa mengubah hasil program.

### 11. Debugging
**Gejala:** pesan DEBUG tidak terlihat.  
**Penyebab:** level logger disetel lebih tinggi daripada DEBUG.  
**Perbaikan:** sesuaikan level konfigurasi saat diagnostik.

**Gejala:** log muncul dua kali.  
**Penyebab:** handler ditambahkan berulang atau logger meneruskan pesan ke handler induk yang juga mencetak.  
**Perbaikan:** konfigurasi handler secara konsisten dan hindari menambahkannya berulang.

### 12. Rangkuman dan Siap Kirim
Serahkan konfigurasi logger, pemilihan level, contoh exception, dan uji input. Jelaskan mengapa log harus berguna tetapi tidak membocorkan data.

## Bonus Mission
Tulis log ke file dalam folder latihan dengan encoding UTF-8. Batasi informasi yang dicatat dan jangan menyimpan token, password, atau data pribadi.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Di dalam blok penanganan exception untuk mencatat pesan dan traceback.
- **B:** Pada setiap baris program meskipun tidak ada error.

**Kunci: A.** logger.exception dirancang untuk merekam konteks exception yang sedang ditangani.

**Feedback benar:** Tepat! logger.exception dirancang untuk merekam konteks exception yang sedang ditangani.

**Feedback salah:** Belum tepat. logger.exception dirancang untuk merekam konteks exception yang sedang ditangani.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Level apa yang lazim dipakai untuk kejadian normal aplikasi?  
   A. CRITICAL  
   B. ERROR  
   C. INFO  
   D. DEBUG saja  
   **Kunci: C.** INFO menandai kejadian normal yang penting untuk diketahui.

2. Apa manfaat logger bernama per modul?  
   A. Membantu mengatur dan memfilter log berdasarkan bagian aplikasi.  
   B. Mengubah Python menjadi multi-thread.  
   C. Menghapus traceback.  
   D. Menyimpan semua password.  
   **Kunci: A.** Nama logger membantu mengidentifikasi sumber pesan.

3. Apa yang ditambahkan `logger.exception()` dibanding pesan error biasa?  
   A. File CSV otomatis.  
   B. Perintah untuk mengulang fungsi.  
   C. Hasil pengurutan.  
   D. Informasi traceback exception aktif.  
   **Kunci: D.** Pemanggilan ini menyertakan informasi exception yang sedang ditangani.

4. Mengapa rahasia tidak boleh dicatat ke log?  
   A. Karena log hanya menerima angka.  
   B. Karena log dapat tersimpan atau diakses lebih luas dan membocorkan rahasia.  
   C. Karena logger menghapus rahasia otomatis.  
   D. Karena pesan INFO tidak mendukung teks.  
   **Kunci: B.** Log adalah data operasional yang perlu diperlakukan hati-hati.

5. Apakah logging sebaiknya menggantikan penanganan exception?  
   A. Ya, cukup catat lalu abaikan semua error.  
   B. Ya, karena logger memperbaiki data.  
   C. Tidak; logging merekam kejadian, sedangkan program tetap perlu menentukan pemulihan atau penerusan error.  
   D. Tidak, karena logging hanya untuk aplikasi web.  
   **Kunci: C.** Mencatat error tidak sama dengan menyelesaikan atau menangani dampaknya.

---

## Catatan QA Batch 06
- 2 topik; 24 learning nodes.
- 2 Project Brief, proyek utama, Bonus Mission, Cek A/B, refleksi.
- 10 Formal Quiz; kunci batch ini A/B/C/D = 3/3/2/2.
- Kunci kumulatif Batch 01–06 = A/B/C/D 15/18/15/12.
- Belum ada klaim runtime PASS.
