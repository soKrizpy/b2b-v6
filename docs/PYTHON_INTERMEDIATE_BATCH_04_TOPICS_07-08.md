# Python Intermediate — Materi Lengkap, Batch 04 (Topik 07–08)

**Status:** Draft; audit editorial, struktural, teknis, dan runtime belum ditutup.
**Sasaran:** SMP kelas 7–9. **Baseline:** Python 3.12+, standard library saja.

---

# Topik 07 — Fungsi Lebih Fleksibel dan Terstruktur

## Hasil belajar
Siswa dapat memakai parameter default, keyword arguments, return yang konsisten, dan scope sederhana.

## 12 learning nodes

### 1. Misi Proyek
Buat Kalkulator Biaya Kegiatan. Program menghitung biaya kegiatan klub berdasarkan jumlah peserta, biaya per peserta, dan biaya tambahan. Fungsi dipakai ulang untuk beberapa kegiatan.

### 2. Kenali Konsep
Parameter adalah nama tempat menerima data pada definisi fungsi. Argumen adalah nilai yang dikirim saat fungsi dipanggil. Parameter default memiliki nilai cadangan jika argumen tidak diberikan. Keyword argument mengirim nilai dengan menyebut nama parameternya.

### 3. Kenali Sintaks
```python
def sapa(nama, sapaan="Halo"):
    print(f"{sapaan}, {nama}!")

sapa("Nara")
sapa("Bima", "Selamat pagi")
```
Output:
```text
Halo, Nara!
Selamat pagi, Bima!
```
Parameter default ditempatkan setelah parameter wajib.

### 4. Baca dan Telusuri Kode
```python
def hitung_total(jumlah, harga, diskon=0):
    subtotal = jumlah * harga
    return subtotal - diskon

hasil = hitung_total(harga=12000, jumlah=3, diskon=2000)
print(hasil)
```
Output:
```text
34000
```
return mengirim nilai kembali kepada pemanggil. Nilai itu dapat disimpan atau dipakai dalam perhitungan lain. print() hanya menampilkan informasi.

### 5. Rancang Solusi
Fungsi hitung_biaya menerima jumlah peserta dan biaya per peserta. Biaya tambahan bersifat opsional dan default-nya 0.
```python
def hitung_biaya(jumlah_peserta, biaya_per_peserta, biaya_tambahan=0):
    return jumlah_peserta * biaya_per_peserta + biaya_tambahan

print(hitung_biaya(10, 15000))
print(hitung_biaya(10, 15000, biaya_tambahan=25000))
```
Output:
```text
150000
175000
```
Rancang fungsi untuk menghitung biaya dua kegiatan tanpa menyalin rumus.

### 6. Praktik 1 — Parameter default
```python
def buat_label(nama, kategori="Umum"):
    return f"{nama} ({kategori})"

print(buat_label("Kertas"))
print(buat_label("Robot", "Elektronik"))
```
Output:
```text
Kertas (Umum)
Robot (Elektronik)
```
Coba ubah nilai default dan amati pemanggilan yang tidak mengirim kategori.

### 7. Praktik 2 — Keyword arguments
```python
def ringkas_kegiatan(nama, peserta, lokasi):
    return f"{nama}: {peserta} peserta di {lokasi}"

print(ringkas_kegiatan(lokasi="Aula", nama="Pameran", peserta=20))
```
Output:
```text
Pameran: 20 peserta di Aula
```
Nama keyword harus sama dengan nama parameter.

### 8. Praktik 3 — Nilai balik dan scope
```python
tarif_dasar = 5000

def hitung_tiket(jumlah):
    subtotal = jumlah * tarif_dasar
    return subtotal

total = hitung_tiket(4)
print(total)
```
Output:
```text
20000
```
subtotal dibuat di dalam fungsi dan bersifat lokal. tarif_dasar dibuat di luar fungsi dan dapat dibaca di sini. Untuk fungsi yang mudah diuji, utamakan mengirim data melalui parameter.

### 9. Rangkai Program Lengkap
```python
print("=== KALKULATOR BIAYA KEGIATAN ===")

def hitung_biaya(jumlah_peserta, biaya_per_peserta, biaya_tambahan=0):
    subtotal = jumlah_peserta * biaya_per_peserta
    return subtotal + biaya_tambahan

def tampilkan_rincian(nama, jumlah_peserta, biaya_per_peserta, biaya_tambahan=0):
    total = hitung_biaya(
        jumlah_peserta=jumlah_peserta,
        biaya_per_peserta=biaya_per_peserta,
        biaya_tambahan=biaya_tambahan
    )
    print(f"{nama}: {jumlah_peserta} peserta")
    print(f"Total biaya: Rp{total}")

tampilkan_rincian("Klub Robotik", 12, 15000)
print()
tampilkan_rincian("Klub Sains", 10, 12000, biaya_tambahan=20000)
```
Output:
```text
=== KALKULATOR BIAYA KEGIATAN ===
Klub Robotik: 12 peserta
Total biaya: Rp180000

Klub Sains: 10 peserta
Total biaya: Rp140000
```
Fungsi hitung_biaya mengembalikan angka. Fungsi tampilkan_rincian mengatur tampilan. Keduanya memiliki tanggung jawab berbeda.

### 10. Uji Program
| Uji | Peserta | Biaya/orang | Tambahan | Hasil |
|---|---:|---:|---:|---:|
| 1 | 10 | 10000 | 0 | 100000 |
| 2 | 5 | 12000 | 10000 | 70000 |
| 3 | 0 | 15000 | 5000 | 5000 |
Pastikan default digunakan ketika biaya tambahan tidak diberikan.

### 11. Debugging
- TypeError karena argumen kurang atau berlebih: cocokkan argumen dengan parameter wajib dan opsional.
- Keyword tidak dikenal: periksa ejaan nama parameter.
- Hasil None: pastikan fungsi menggunakan return jika hasil akan dihitung lagi.
- Variabel tidak dikenal: periksa apakah variabel dibuat di dalam atau di luar fungsi.
- Hindari mengubah objek list/dictionary yang digunakan sebagai nilai default.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku memahami perbedaan parameter dan argumen.
- [ ] Aku dapat membuat parameter default.
- [ ] Aku dapat memakai keyword arguments.
- [ ] Aku memahami print() dan return.
- [ ] Aku mengenali variabel lokal dan variabel di luar fungsi.
- [ ] Aku dapat membagi tugas program ke beberapa fungsi.

Jelaskan kapan parameter default membuat pemanggilan fungsi lebih praktis.

## Project Brief
- **title:** Kalkulator Biaya Kegiatan
- **description:** Program yang menghitung biaya dua kegiatan klub fiktif dengan fungsi yang dapat digunakan ulang.
- **instructions:** Buat fungsi hitung_biaya dengan parameter jumlah peserta, biaya per peserta, dan biaya tambahan default 0. Buat fungsi ringkasan yang memanggil fungsi perhitungan. Uji tanpa biaya tambahan, dengan biaya tambahan, dan jumlah peserta nol.
- **referenceUrl:** ""

## Proyek utama — Kalkulator Biaya Kegiatan
Gunakan kode lengkap pada node 9. Siswa dapat mengembangkan program dengan menambahkan kegiatan ketiga.

**Skenario uji:** tanpa biaya tambahan; dengan biaya tambahan; peserta nol; beberapa pemanggilan dengan keyword arguments; simpan hasil return ke variabel.
**Kriteria keberhasilan:** fungsi memiliki tugas jelas, parameter default bekerja, hasil hitung dikembalikan, dan beberapa kegiatan dihitung tanpa menyalin rumus.
**Troubleshooting:** periksa urutan parameter, nama keyword, nilai default, dan penggunaan return.

## Bonus Mission (opsional)
Tambahkan parameter default biaya_diskon=0. Kurangi diskon dari total dan pastikan hasil tidak negatif. Pratinjau: max(a, b) mengembalikan nilai terbesar dari dua nilai; gunakan untuk menjaga total minimum 0.

## Cek Pemahaman
**Pertanyaan:** Apa kegunaan return pada sebuah fungsi?
- **A:** Menghentikan seluruh program secara paksa
- **B:** Mengubah nama semua parameter
- **C:** Mengirim nilai hasil fungsi kembali kepada pemanggil
- **D:** Menampilkan teks langsung ke layar tanpa print()
**Kunci: C.** **Feedback benar:** Tepat! Nilai return dapat disimpan atau dipakai dalam perhitungan lain. **Feedback salah:** print() menampilkan informasi; return mengirim nilai hasil fungsi.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

**1. Apa yang terjadi jika parameter default tidak diberi argumen saat fungsi dipanggil?**
- A. Python selalu memberi TypeError
- B. Fungsi tidak dijalankan
- C. Parameter dihapus
- D. Nilai default digunakan
**Kunci D.** Nilai default dipakai ketika argumen untuk parameter tersebut tidak diberikan.

**2. Apa hasil dari kode berikut?**
```python
def luas(panjang, lebar=4):
    return panjang * lebar

print(luas(5))
```
- A. 20
- B. 9
- C. 5
- D. 4
**Kunci A.** Argumen lebar tidak diberikan sehingga nilai default 4 digunakan; 5 dikali 4 menghasilkan 20.

**3. Apa perbedaan utama print() dan return dalam fungsi?**
- A. return mengirim nilai kembali, sedangkan print() menampilkan
- B. Keduanya selalu mengembalikan angka
- C. print() membuat parameter baru
- D. return hanya dapat digunakan di luar fungsi
**Kunci A.** print() menampilkan informasi; return memberikan nilai kepada pemanggil.

**4. Bagaimana cara mengirim argumen dengan menyebut nama parameternya?**
- A. Menggunakan indeks list
- B. Menggunakan keyword argument
- C. Menggunakan kurung kurawal
- D. Menggunakan nama file
**Kunci B.** Keyword argument menyebut nama parameter saat nilai dikirim.

**5. Di mana variabel lokal dibuat?**
- A. Hanya di dalam dictionary
- B. Selalu di awal program
- C. Di dalam fungsi tempat variabel tersebut ditetapkan
- D. Hanya di dalam perulangan
**Kunci C.** Variabel lokal dibuat di dalam fungsi dan digunakan pada ruang lingkup fungsi tersebut.

---

# Topik 08 — Memecah Program Menjadi Modul

## Hasil belajar
Siswa dapat memahami modul, mengimpor modul standard library, membagi program sederhana ke beberapa file Python, menggunakan import dan from ... import, serta menjaga demo agar tidak berjalan saat modul diimpor.

## 12 learning nodes

### 1. Misi Proyek
Buat Aplikasi Agenda Modular. Program agenda klub dipisah menjadi file utama dan file helper yang berisi fungsi untuk menambah serta menampilkan agenda.

### 2. Kenali Konsep
Modul adalah file Python yang berisi kode dan dapat digunakan dari file Python lain. Modul standard library disediakan bersama Python. Kita juga dapat membuat modul sendiri di folder proyek. File utama mengatur alur aplikasi; modul helper menyimpan fungsi yang berkaitan.

### 3. Kenali Sintaks
```python
import math

hasil = math.sqrt(81)
print(hasil)
```
Output:
```text
9.0
```
import math membuat fungsi di modul math dapat diakses melalui nama modul, misalnya math.sqrt().

### 4. Baca dan Telusuri Kode
```python
from math import ceil

print(ceil(4.2))
```
Output:
```text
5
```
Gunakan bentuk import yang jelas. Hindari from modul import * karena asal setiap nama menjadi sulit dilacak.

### 5. Rancang Solusi
Buat folder agenda_klub dengan dua file. File agenda_tools.py berisi fungsi tambah_agenda() dan tampilkan_agenda(). File main.py mengimpor fungsi tersebut dan menjalankan aplikasi.
Isi agenda_tools.py:
```python
def tambah_agenda(daftar, kegiatan):
    daftar.append(kegiatan)

def tampilkan_agenda(daftar):
    for nomor, kegiatan in enumerate(daftar, start=1):
        print(f"{nomor}. {kegiatan}")
```
Isi main.py:
```python
from agenda_tools import tambah_agenda, tampilkan_agenda

agenda = []
tambah_agenda(agenda, "Latihan Robotik")
tampilkan_agenda(agenda)
```
Letakkan kedua file pada folder proyek yang sama agar import sederhana dapat menemukannya saat main.py dijalankan dari folder proyek.

### 6. Praktik 1 — Impor modul standard library
```python
import random

angka = random.randint(1, 6)
print(1 <= angka <= 6)
```
Output:
```text
True
```
Angka yang dipilih berbeda-beda, tetapi pemeriksaan rentangnya selalu True.

### 7. Praktik 2 — Buat modul sendiri
Buat file salam_tools.py:
```python
def buat_salam(nama):
    return f"Halo, {nama}!"
```
Buat file main.py pada folder yang sama:
```python
from salam_tools import buat_salam

print(buat_salam("Nara"))
```
Output:
```text
Halo, Nara!
```
Jalankan main.py. Jangan menamai file proyek sama dengan modul standard library seperti random.py atau math.py.

### 8. Praktik 3 — Blok pemanggilan utama
File dapat diimpor atau dijalankan langsung. Blok berikut memastikan demo hanya berjalan saat file dijalankan sebagai program utama.
```python
def buat_pesan():
    return "Modul siap digunakan."

if __name__ == "__main__":
    print(buat_pesan())
```
Output ketika file dijalankan langsung:
```text
Modul siap digunakan.
```
Pratinjau: __name__ adalah nama khusus dari Python. Saat file dijalankan langsung, nilainya __main__; saat diimpor, nilainya menjadi nama modul.

### 9. Rangkai Program Lengkap
Buat dua file dalam folder proyek yang sama.
File agenda_tools.py:
```python
def tambah_agenda(daftar, kegiatan):
    daftar.append(kegiatan)

def tampilkan_agenda(daftar):
    print("Daftar agenda:")
    if not daftar:
        print("Belum ada agenda.")
    else:
        for nomor, kegiatan in enumerate(daftar, start=1):
            print(f"{nomor}. {kegiatan}")

if __name__ == "__main__":
    contoh = ["Latihan Robotik", "Pameran Sains"]
    tampilkan_agenda(contoh)
```
File main.py:
```python
from agenda_tools import tambah_agenda, tampilkan_agenda

agenda = []
tambah_agenda(agenda, "Latihan Robotik")
tambah_agenda(agenda, "Pameran Sains")
tampilkan_agenda(agenda)
```
Output saat menjalankan main.py:
```text
Daftar agenda:
1. Latihan Robotik
2. Pameran Sains
```
Demo dalam agenda_tools.py tidak berjalan saat modul diimpor oleh main.py karena berada di dalam blok if __name__ == "__main__":.

### 10. Uji Program
| Uji | Tindakan | Hasil yang diharapkan |
|---|---|---|
| 1 | Jalankan main.py | Dua agenda tampil |
| 2 | Jalankan agenda_tools.py langsung | Demo agenda tampil |
| 3 | Impor agenda_tools dari main.py | Fungsi tersedia tanpa menjalankan demo modul |
| 4 | Ubah sementara nama fungsi yang diimpor | Python memberi ImportError |
| 5 | Pindahkan file helper keluar folder proyek | Import sederhana tidak menemukan modul |

### 11. Debugging
- ModuleNotFoundError: periksa nama file, folder kerja, dan lokasi kedua file.
- ImportError: pastikan nama fungsi yang diimpor tersedia.
- Nama file bertabrakan: jangan beri nama file proyek seperti math.py, random.py, atau json.py.
- Demo berjalan saat import: pindahkan kode demo ke blok if __name__ == "__main__":.
- Perubahan tidak terlihat: simpan kedua file dan jalankan ulang program utama dari folder proyek yang benar.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku memahami fungsi modul.
- [ ] Aku dapat mengimpor modul standard library.
- [ ] Aku dapat membuat file helper sendiri.
- [ ] Aku dapat menggunakan import dan from ... import.
- [ ] Aku memahami blok if __name__ == "__main__":.
- [ ] Aku dapat memeriksa kesalahan import sederhana.

Jelaskan manfaat memisahkan fungsi bantuan dari file program utama.

## Project Brief
- **title:** Aplikasi Agenda Modular
- **description:** Aplikasi agenda klub fiktif yang memisahkan fungsi pengelolaan agenda ke modul helper dan alur program ke file utama.
- **instructions:** Buat folder proyek berisi agenda_tools.py dan main.py. Modul helper menyediakan fungsi untuk menambah serta menampilkan agenda. File utama mengimpor fungsi tersebut, menambahkan dua agenda, lalu menampilkan hasil. Uji menjalankan file utama dan file helper secara langsung.
- **referenceUrl:** ""

## Proyek utama — Aplikasi Agenda Modular
File agenda_tools.py:
```python
def tambah_agenda(daftar, kegiatan):
    daftar.append(kegiatan)

def tampilkan_agenda(daftar):
    print("Daftar agenda:")
    if not daftar:
        print("Belum ada agenda.")
    else:
        for nomor, kegiatan in enumerate(daftar, start=1):
            print(f"{nomor}. {kegiatan}")

if __name__ == "__main__":
    contoh = ["Latihan Robotik", "Pameran Sains"]
    tampilkan_agenda(contoh)
```
File main.py:
```python
from agenda_tools import tambah_agenda, tampilkan_agenda

agenda = []
tambah_agenda(agenda, "Latihan Robotik")
tambah_agenda(agenda, "Pameran Sains")
tampilkan_agenda(agenda)
```
Contoh output main.py:
```text
Daftar agenda:
1. Latihan Robotik
2. Pameran Sains
```

**Skenario uji:** jalankan main.py; jalankan agenda_tools.py langsung; coba daftar kosong; tambahkan agenda ketiga; pastikan demo helper tidak tampil saat helper diimpor.
**Kriteria keberhasilan:** kedua file berada di folder proyek yang sama, fungsi dapat diimpor, main.py mengatur alur, dan demo helper hanya berjalan saat file helper dijalankan langsung.
**Troubleshooting:** periksa nama file, lokasi folder, nama fungsi, dan kemungkinan bentrok nama dengan modul standard library.

## Bonus Mission (opsional)
Buat modul ketiga agenda_format.py yang berisi fungsi untuk membuat judul agenda. Impor fungsi tersebut ke main.py. Pastikan nama modul berbeda dari modul standard library.

## Cek Pemahaman
**Pertanyaan:** Apa manfaat utama memisahkan fungsi ke dalam modul sendiri?
- **A:** Membuat semua kode berjalan lebih lambat
- **B:** Menghilangkan kebutuhan nama fungsi
- **C:** Mengubah Python menjadi bahasa visual
- **D:** Membuat kode lebih terorganisasi dan dapat digunakan ulang
**Kunci: D.** **Feedback benar:** Tepat! Modul membantu memisahkan tanggung jawab dan memakai kembali fungsi. **Feedback salah:** Modul bukan pengubah bahasa atau penghapus fungsi; modul membantu mengatur kode.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

**1. Apa yang disebut modul Python?**
- A: File Python yang berisi kode dan dapat digunakan dari file lain
- B: Hanya sebuah variabel angka
- C: Perintah untuk menghapus folder
- D: Jenis perulangan khusus
**Kunci: A.** Modul adalah file yang dapat diimpor untuk menggunakan kode di dalamnya.

**2. Apa hasil dari kode berikut?**
```python
from math import ceil
print(ceil(2.1))
```
- A: 2.1
- B: 2
- C: 3
- D: 1
**Kunci: C.** ceil() membulatkan ke bilangan bulat ke atas, sehingga 2.1 menjadi 3.

**3. Mengapa nama file proyek sebaiknya tidak memakai nama seperti random.py?**
- A: Karena semua file harus bernama main.py
- B: Karena nama tersebut dapat bertabrakan dengan modul standard library
- C: Karena Python tidak dapat membaca huruf acak
- D: Karena file tersebut otomatis menjadi folder
**Kunci: B.** Nama file yang sama dapat membuat Python mengimpor file proyek, bukan modul standard library yang dimaksud.

**4. Kapan blok if __name__ == "__main__": dijalankan?**
- A: Setiap kali file diimpor
- B: Hanya ketika file dihapus
- C: Ketika file dijalankan langsung sebagai program utama
- D: Saat komputer dinyalakan
**Kunci: C.** Saat file dijalankan langsung, __name__ bernilai __main__.

**5. Apa yang perlu diperiksa ketika Python memberi ModuleNotFoundError untuk modul buatan sendiri?**
- A: Warna layar terminal
- B: Jumlah komentar dalam file
- C: Nama variabel angka
- D: Nama file, lokasi file, dan folder tempat program dijalankan
**Kunci: D.** Python harus dapat menemukan file modul pada lokasi pencarian yang sesuai.

---

**Catatan audit awal Batch 04:** Materi dua topik telah ditulis. Hitung node, brief, asesmen, distraktor, seluruh snippet, dan runtime belum diaudit penuh. Jangan tandai batch FINAL atau nyatakan semua kode telah diuji sebelum audit.