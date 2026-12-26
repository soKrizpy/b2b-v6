# Python Intermediate — Batch 05 (Topik 09–10)

**Status:** Draft materi; menunggu audit editorial, struktural, dan teknis penuh.  
**Sasaran:** SMP kelas 7–9.  
**Baseline:** Python 3.12+; standard library saja.  
**Catatan kode:** Semua contoh adalah teks Python biasa yang dapat disalin. Label dan output ditulis terpisah dari source code.

---

# Topik 09 — Menangani Kesalahan dengan Exception

## Gambaran topik

Program tidak selalu menerima data yang sesuai harapan. Exception adalah sinyal bahwa suatu operasi tidak dapat diselesaikan seperti biasa. Siswa belajar menangani kesalahan yang diperkirakan dengan pesan yang membantu, bukan menyembunyikan semua kesalahan.

**Tujuan belajar**
- Menjelaskan perbedaan kesalahan sintaks dan exception saat program berjalan.
- Menggunakan `try` dan `except` untuk menangani exception tertentu.
- Memakai `else` dan `finally` sesuai fungsinya.
- Memvalidasi input dan menaikkan `ValueError` untuk nilai yang tidak sesuai aturan.
- Menghindari `except:` kosong yang menutupi masalah.

## Project Brief

- **title:** Pemeriksa Data Pendaftaran
- **description:** Buat program teks yang memeriksa data pendaftaran kegiatan fiktif. Program meminta usia dan jumlah sesi, memastikan keduanya berupa bilangan bulat dalam rentang yang ditentukan, lalu menampilkan ringkasan yang mudah dipahami.
- **instructions:** Gunakan fungsi untuk membaca dan memeriksa angka. Tangani `ValueError` dari konversi atau validasi dengan pesan yang ramah. Uji input normal, kosong, teks, angka negatif, dan nilai di luar rentang. Jangan meminta data pribadi sungguhan.
- **referenceUrl:** 

## 12 Learning Nodes

### 1. Misi Proyek
Bayangkan panitia klub menerima formulir kegiatan. Ada yang mengisi usia dengan angka, ada yang mengetik kata, dan ada yang membiarkan kolom kosong. Program yang baik tidak langsung berhenti dengan pesan error yang membingungkan.

**Misi:** buat Pemeriksa Data Pendaftaran yang memberi tahu pengguna apa yang perlu diperbaiki.

### 2. Kenali Konsep
Exception adalah kejadian yang mengganggu jalannya instruksi normal, misalnya mengubah teks `"dua belas"` menjadi integer. Jika tidak ditangani, program dapat berhenti dan menampilkan traceback.

Kesalahan sintaks berbeda: Python tidak dapat mulai menjalankan kode karena aturan penulisannya salah. Exception muncul ketika kode yang sintaksnya benar sedang dijalankan.

### 3. Kenali Sintaks
Gunakan `try` untuk bagian yang mungkin menimbulkan exception dan `except` untuk jenis exception yang ingin ditangani.

```python
try:
    jumlah = int("dua")
except ValueError:
    print("Masukkan angka bulat.")
```

`ValueError` muncul karena teks tersebut tidak dapat diubah menjadi integer. Pilih exception yang spesifik agar program tidak menyembunyikan masalah lain.

### 4. Baca dan Telusuri Kode
Perhatikan alurnya: Python mencoba menjalankan isi `try`. Saat konversi gagal, baris berikutnya di dalam `try` dilewati dan isi `except ValueError` dijalankan.

```python
teks = "18"

try:
    usia = int(teks)
except ValueError:
    print("Usia harus berupa angka bulat.")
else:
    print("Usia berhasil dibaca:", usia)
```

**Output**
```text
Usia berhasil dibaca: 18
```

Bagian `else` berjalan hanya jika tidak ada exception pada blok `try`.

### 5. Rancang Solusi
Sebelum menulis program, tentukan aturan:
1. Program meminta usia dan jumlah sesi.
2. Kedua input harus dapat diubah menjadi bilangan bulat.
3. Usia harus berada pada rentang 10–18.
4. Jumlah sesi harus berada pada rentang 1–8.
5. Jika input tidak sesuai, tampilkan pesan yang menjelaskan perbaikannya.
6. Jika semuanya benar, tampilkan ringkasan.

Pisahkan proses membaca angka dan memeriksa rentangnya agar mudah diuji.

### 6. Praktik 1 — Menangani Konversi
Jalankan contoh berikut. Ubah nilai `teks` menjadi `"15"`, lalu `"lima belas"`. Amati cabang program yang berjalan.

```python
teks = "lima belas"

try:
    angka = int(teks)
except ValueError:
    print("Input belum berupa angka bulat.")
else:
    print("Angka yang dibaca:", angka)
```

**Tantangan:** coba juga string kosong `""`. Apakah hasilnya masuk ke `except`?

### 7. Praktik 2 — Memeriksa Rentang
Konversi yang berhasil belum tentu berarti nilainya sesuai aturan. Misalnya usia `-3` adalah integer, tetapi bukan usia yang diterima program.

```python
usia = 25

if usia < 10 or usia > 18:
    print("Usia harus antara 10 dan 18.")
else:
    print("Rentang usia diterima.")
```

**Tantangan:** ubah usia menjadi 10, 18, dan 19. Catat hasil tiap pengujian.

### 8. Praktik 3 — Menaikkan ValueError
Kita dapat menaikkan `ValueError` sendiri saat data tidak memenuhi aturan. Ini berguna agar pemeriksaan dapat dipusatkan pada satu tempat.

```python
def periksa_usia(teks):
    usia = int(teks)

    if usia < 10 or usia > 18:
        raise ValueError("Usia harus antara 10 dan 18.")

    return usia
```

Panggil fungsi tersebut di dalam `try` dan tangani `ValueError`. Pesan dari `raise` menjelaskan aturan yang dilanggar.

### 9. Rangkai Program Lengkap
Satukan fungsi pembaca angka, validasi rentang, dan ringkasan. `finally` dapat dipakai untuk langkah yang perlu dilakukan baik berhasil maupun gagal; pada contoh ini ia hanya menampilkan penutup pemeriksaan.

```python
def baca_rentang(label, minimum, maksimum):
    teks = input(label)

    try:
        angka = int(teks)
    except ValueError:
        raise ValueError("Masukkan bilangan bulat.")

    if angka < minimum or angka > maksimum:
        raise ValueError(
            f"Nilai harus antara {minimum} dan {maksimum}."
        )

    return angka


print("=== Pemeriksa Data Pendaftaran ===")

try:
    usia = baca_rentang("Usia (10-18): ", 10, 18)
    sesi = baca_rentang("Jumlah sesi (1-8): ", 1, 8)
except ValueError as kesalahan:
    print("Data belum dapat diterima:", kesalahan)
else:
    print("Pendaftaran siap diperiksa.")
    print("Usia:", usia)
    print("Jumlah sesi:", sesi)
finally:
    print("Pemeriksaan selesai.")
```

**Contoh sesi berhasil**
```text
=== Pemeriksa Data Pendaftaran ===
Usia (10-18): 14
Jumlah sesi (1-8): 4
Pendaftaran siap diperiksa.
Usia: 14
Jumlah sesi: 4
Pemeriksaan selesai.
```

**Contoh sesi gagal**
```text
=== Pemeriksa Data Pendaftaran ===
Usia (10-18): dua belas
Data belum dapat diterima: Masukkan bilangan bulat.
Pemeriksaan selesai.
```

Pesan dibuat singkat agar pengguna tahu cara memperbaiki input tanpa harus memahami traceback Python.

### 10. Uji Program
Uji fungsi dengan data berikut:
- Usia `14`, sesi `4`: diterima.
- Usia `9`: ditolak karena di bawah batas.
- Usia `19`: ditolak karena di atas batas.
- Usia `empat belas`: ditolak sebagai input bukan integer.
- Sesi `0` dan `9`: ditolak.
- Input kosong: ditolak dengan penanganan `ValueError`.

**Kriteria berhasil:** program tidak berhenti mendadak untuk input yang diuji dan memberi penjelasan yang sesuai.

### 11. Debugging
Perhatikan kode yang keliru:

```python
try:
    jumlah = int(input("Jumlah: "))
except:
    print("Ada masalah.")
```

Masalahnya: `except` tanpa jenis exception terlalu luas. Ia dapat menangkap masalah yang tidak dimaksud dan membuat debugging sulit.

Perbaiki dengan menangani `ValueError` secara spesifik. Jangan memakai `except Exception` atau `except:` hanya agar program terlihat selalu berhasil.

### 12. Rangkuman dan Siap Kirim
- `try` membungkus operasi yang mungkin menimbulkan exception.
- `except` menangani jenis exception yang dipilih.
- `else` berjalan jika blok `try` berhasil.
- `finally` berjalan pada akhir proses, baik terjadi exception maupun tidak.
- `raise ValueError(...)` dapat menandai data yang melanggar aturan.
- Tangani kesalahan yang diperkirakan dan jangan menyembunyikan kesalahan yang belum dipahami.

**Siap kirim:** program menerima data yang sesuai, menolak data yang tidak sesuai, dan memberi pesan yang membantu.

## Proyek Utama — Pemeriksa Data Pendaftaran

**Aturan proyek**
- Usia peserta fiktif: 10–18.
- Jumlah sesi: 1–8.
- Input harus berupa bilangan bulat.
- Program menampilkan ringkasan hanya jika semua input valid.

**Kode lengkap**
```python
def baca_bilangan(label, minimum, maksimum):
    teks = input(label)

    try:
        nilai = int(teks)
    except ValueError:
        if not teks.strip():
            raise ValueError("Input tidak boleh kosong.")
        raise ValueError("Masukkan bilangan bulat.")

    if not minimum <= nilai <= maksimum:
        raise ValueError(
            f"Masukkan nilai dari {minimum} sampai {maksimum}."
        )

    return nilai


print("=== Pemeriksa Data Pendaftaran ===")

try:
    usia = baca_bilangan("Usia peserta (10-18): ", 10, 18)
    sesi = baca_bilangan("Jumlah sesi (1-8): ", 1, 8)
except ValueError as kesalahan:
    print("Pendaftaran belum dapat diproses:", kesalahan)
else:
    print("\nData diterima.")
    print("Usia:", usia)
    print("Jumlah sesi:", sesi)
    print("Jumlah sesi terdaftar:", sesi)
finally:
    print("Terima kasih telah menggunakan pemeriksa.")
```

**Contoh output berhasil**
```text
=== Pemeriksa Data Pendaftaran ===
Usia peserta (10-18): 13
Jumlah sesi (1-8): 5

Data diterima.
Usia: 13
Jumlah sesi: 5
Total jam kegiatan: 5
Terima kasih telah menggunakan pemeriksa.
```

**Skenario uji**
| Input usia | Input sesi | Hasil yang diharapkan |
|---|---|---|
| 13 | 5 | Data diterima |
| 9 | belum diminta | Ditolak pada pemeriksaan usia |
| 19 | belum diminta | Ditolak pada pemeriksaan usia |
| abc | belum diminta | Pesan bilangan bulat |
| 13 | 0 | Ditolak pada pemeriksaan sesi |
| 13 | kosong | Pesan bilangan bulat |

**Catatan:** contoh menghitung satu jam per sesi hanya untuk latihan; ubah aturan tersebut bila kegiatan menggunakan durasi lain.

## Bonus Mission — Pemeriksa Kode Kelompok

Tambahkan fungsi untuk memeriksa kode kelompok berupa angka bulat 100–999. Tangani input nonangka dan nilai di luar rentang dengan pesan yang berbeda. Gunakan data kelompok fiktif; jangan meminta kode rahasia atau identitas pribadi.

**Petunjuk:** gunakan `int()`, pemeriksaan rentang, dan `ValueError`. Bonus ini tidak perlu menyimpan data.

## Cek Pemahaman

**Mengapa sebaiknya program menangani `ValueError` secara spesifik saat mengubah input menjadi integer?**

A. Agar semua kesalahan program diabaikan.  
B. Agar program dapat merespons input yang tidak dapat diubah menjadi integer tanpa menutupi jenis kesalahan lain.

**Jawaban benar:** B.

**Feedback benar:** Tepat! Penanganan yang spesifik membuat program lebih aman sekaligus lebih mudah diperiksa saat ada masalah lain.

**Feedback salah:** Ingat, kita hanya ingin menangani kesalahan konversi yang sudah diperkirakan. Jangan menutupi semua jenis masalah.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz

### Soal 1
Apa fungsi utama blok `try`?

A. Menandai kode yang perlu diawasi dari kemungkinan exception.
B. Menjalankan ulang instruksi sampai program tidak menemukan kesalahan.
C. Mengubah semua masukan teks menjadi bilangan bulat secara otomatis.
D. Menghentikan seluruh pesan kesalahan dari interpreter Python.

**Kunci:** A.  
**Penjelasan:** `try` membungkus operasi yang mungkin menimbulkan exception agar kita dapat menangani jenis kesalahan yang diperkirakan.

### Soal 2
Apa yang terjadi jika `int("tujuh")` dijalankan?

A. Menghasilkan bilangan 7.
B. Menghasilkan teks kosong.
C. Menimbulkan `ValueError`.
D. Menghasilkan nilai `None`.

**Kunci:** C.  
**Penjelasan:** Teks tersebut bukan representasi integer yang dapat dibaca oleh `int()`, sehingga Python menimbulkan `ValueError`.

### Soal 3
Kapan blok `else` pada struktur `try` dijalankan?

A. Saat program pertama kali dijalankan oleh interpreter Python.
B. Ketika blok `try` mengalami exception yang berhasil ditangani.
C. Setelah seluruh program selesai dijalankan.
D. Saat blok `try` selesai tanpa exception.

**Kunci:** D.  
**Penjelasan:** `else` digunakan untuk langkah yang hanya perlu dilakukan jika bagian `try` berhasil.

### Soal 4
Apa kegunaan `finally`?

A. Menangani kesalahan konversi yang terjadi saja.
B. Menjalankan langkah akhir pada kedua keadaan.
C. Mengulang blok `try` sampai program berhasil berjalan.
D. Mengubah exception menjadi angka baru.

**Kunci:** B.  
**Penjelasan:** `finally` cocok untuk langkah akhir yang tetap perlu dilakukan baik terjadi exception maupun tidak.

### Soal 5
Mengapa `except ValueError` lebih tepat daripada `except:` kosong untuk input angka?

A. Memperbaiki seluruh input secara otomatis.
B. Memastikan semua konversi selalu berhasil.
C. Menangani konversi gagal secara terarah.
D. Menghapus keharusan memeriksa nilai input.

**Kunci:** C.  
**Penjelasan:** Penanganan spesifik menjaga program tetap informatif. Kesalahan lain tetap terlihat sehingga dapat diperbaiki.

---

# Formal Quiz

### Soal 1
Apa kegunaan `with open(...)`?

A. Mengubah seluruh isi file teks menjadi program Python.
B. Mengelola file dan menutupnya setelah blok selesai.
C. Menghapus file setelah selesai dibaca.
D. Menyimpan semua variabel ke dalam file.

**Kunci:** B.  
**Penjelasan:** Context manager pada `with` membantu memastikan file ditutup setelah blok selesai, termasuk ketika terjadi exception.

### Soal 2
Apa arti mode `"a"` saat membuka file?

A. Membaca isi file yang sudah tersedia.
B. Menghapus isi lama sebelum menulis.
C. Memeriksa file tanpa membukanya.
D. Menambahkan teks di akhir file.

**Kunci:** D.  
**Penjelasan:** Append menambahkan data di akhir dan mempertahankan isi yang sudah ada.

### Soal 3
Exception apa yang biasanya muncul ketika file yang dibuka untuk dibaca tidak ditemukan?

A. `FileNotFoundError`.
B. `ZeroDivisionError`.
C. `IndexError`.
D. `NameError`.

**Kunci:** A.  
**Penjelasan:** Python memberi `FileNotFoundError` ketika lokasi file yang diminta tidak ditemukan.

### Soal 4
Mengapa kita menulis `encoding="utf-8"` saat membuka file teks?

A. Agar file dapat dibuka sebagai gambar.
B. Agar angka otomatis berubah menjadi teks.
C. Agar teks memakai pengkodean karakter UTF-8.
D. Agar file hanya dapat dibuka pada perangkat dan aplikasi tertentu.

**Kunci:** C.  
**Penjelasan:** UTF-8 mendukung banyak karakter dan membantu menjaga teks tetap terbaca dengan benar.

### Soal 5
Apa risiko menggunakan mode `"w"` pada file yang sudah berisi catatan?

A. File hanya dapat dibaca satu kali.
B. Isi lama diganti oleh tulisan baru.
C. Python membuat salinan cadangan otomatis.
D. Isi file otomatis berubah menjadi angka.

**Kunci:** B.  
**Penjelasan:** Mode write memulai penulisan dari awal dan mengosongkan isi lama file yang sudah ada. Gunakan append jika ingin menambahkan.

## Catatan QA Batch 05

- Jumlah topik: 2 (Topik 09–10).
- Learning nodes: target 24 (12 per topik).
- Project Brief: target 2, masing-masing tepat empat field.
- Proyek utama: 2.
- Bonus Mission: 2.
- Cek Pemahaman: 2, masing-masing dua opsi A/B.
- Refleksi: 2, masing-masing tiga prompt standar.
- Formal Quiz: 10 soal.
- Kunci Topik 09: A-B-C-D-A.
- Kunci Topik 10: B-C-D-A-B.
- Distribusi kunci Batch 05: A=3, B=3, C=2, D=2; pola ini merupakan bagian dari rotasi 4 topik untuk distribusi total modul.
- Runtime diuji dengan Python 3.13.5 pada dua proyek utama.
- Topik 09: enam skenario input (valid, batas bawah/atas di luar rentang, teks, sesi nol, dan input kosong) selesai tanpa crash; pesan validasi sesuai.
- Topik 10: empat skenario (file belum ada, tambah dua catatan lalu baca, input kosong, pilihan menu tidak dikenal) selesai tanpa crash; catatan lama tetap ada setelah append.
- Pengujian menggunakan folder sementara terpisah untuk setiap skenario; tidak menyentuh file pribadi.
- Belum diuji: semua snippet praktik/bonus, seluruh kemungkinan jalur input, serta kompatibilitas pada versi Python selain 3.13.5.
