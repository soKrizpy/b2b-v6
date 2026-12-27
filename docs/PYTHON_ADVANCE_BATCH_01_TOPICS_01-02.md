# Python Advance — Batch 01 (Topik 01–02)

**Sasaran:** SMA · **Baseline:** Python 3.12+ · **Status:** Draft authoring  
**Catatan kode:** Python berbasis teks biasa. Label dan output dipisahkan dari blok kode.

---

# Topik 01 — Merancang Program Modular dan Kontrak Fungsi

## Project Brief
- **title:** Sistem Registrasi Kegiatan Modular
- **description:** Buat program teks untuk mendaftarkan peserta ke kegiatan sekolah menggunakan fungsi-fungsi dengan tanggung jawab yang jelas.
- **instructions:** Program menerima nama samaran dan pilihan kegiatan, memeriksa input, membuat ringkasan pendaftaran, dan menampilkan hasil. Pisahkan validasi, pembuatan data, dan tampilan ke fungsi berbeda. Gunakan data fiktif.
- **referenceUrl:** 

## 12 Learning Nodes

### 1. Misi Proyek
Kita akan membangun program registrasi yang tidak menumpuk semua pekerjaan dalam satu bagian kode. Program yang modular lebih mudah dibaca, diuji, dan diperbaiki. Setiap fungsi memiliki satu tanggung jawab utama.

### 2. Kenali Konsep
Bayangkan panitia kegiatan. Ada petugas yang memeriksa formulir, petugas yang menyusun data, dan petugas yang membacakan konfirmasi. Program juga dapat dibagi seperti itu:
- validasi memeriksa apakah masukan layak dipakai;
- pembuat data menyusun record;
- fungsi tampilan menyajikan informasi.

Kontrak fungsi adalah kesepakatan tentang masukan, hasil, dan perilaku fungsi. Fungsi validasi, misalnya, menerima teks dan menghasilkan nilai boolean.

### 3. Kenali Sintaks
Parameter menerima data dari pemanggil. `return` mengirim hasil kembali. Gunakan nama fungsi yang menjelaskan pekerjaan. Hindari mengandalkan variabel global untuk membawa data antarbagian.

Contoh kontrak sederhana:

```python
def nama_valid(nama: str) -> bool:
    return bool(nama.strip())
```

Anotasi tipe di sini adalah petunjuk bagi pembaca dan alat bantu; Python tidak otomatis memaksa semua nilai sesuai anotasi saat fungsi dipanggil.

### 4. Baca dan Telusuri Kode
Perhatikan urutan validasi, pembuatan record, lalu tampilan.

```python
def kegiatan_valid(pilihan):
    daftar = ("Robotika", "Fotografi", "Teater")
    return pilihan in daftar

def buat_pendaftaran(nama, kegiatan):
    return {"nama": nama.strip(), "kegiatan": kegiatan}

data = buat_pendaftaran("  Raka  ", "Robotika")
print(data)
```

Output:

```text
{'nama': 'Raka', 'kegiatan': 'Robotika'}
```

Fungsi `buat_pendaftaran` tidak meminta input dan tidak mencetak. Ia hanya membentuk data. Pemisahan ini membuatnya mudah diuji.

### 5. Rancang Solusi
Rancang alur berikut:
1. Siapkan daftar kegiatan yang tersedia.
2. Terima nama samaran dan pilihan kegiatan.
3. Periksa nama tidak kosong setelah spasi tepi dihapus.
4. Periksa pilihan termasuk daftar kegiatan.
5. Jika keduanya valid, bentuk dictionary pendaftaran.
6. Tampilkan ringkasan; jika tidak, berikan pesan yang ramah.

### 6. Praktik 1 — Validasi Nama
Buat fungsi `nama_valid(nama)`. Fungsi mengembalikan `True` jika nama berisi setidaknya satu karakter selain spasi tepi, dan `False` jika kosong atau hanya spasi.

Contoh uji:

```python
print(nama_valid("Nara"))
print(nama_valid("   "))
```

Output yang diharapkan:

```text
True
False
```

### 7. Praktik 2 — Validasi Kegiatan
Buat fungsi `kegiatan_valid(pilihan, daftar)`. Gunakan membership `in`. Jangan mengubah daftar sumber di dalam fungsi.

Contoh:

```python
kegiatan = ("Robotika", "Fotografi", "Teater")
print(kegiatan_valid("Teater", kegiatan))
print(kegiatan_valid("Balet", kegiatan))
```

Output:

```text
True
False
```

### 8. Praktik 3 — Susun Record
Buat fungsi `buat_pendaftaran(nama, kegiatan)` yang mengembalikan dictionary dengan kunci `nama` dan `kegiatan`. Rapikan spasi tepi nama menggunakan `strip()`. Fungsi ini tidak boleh memanggil `input()` atau `print()`.

### 9. Rangkai Program Lengkap
Simpan sebagai satu file, misalnya `registrasi.py`.

```python
KEGIATAN = ("Robotika", "Fotografi", "Teater")

def nama_valid(nama):
    return bool(nama.strip())

def kegiatan_valid(pilihan):
    return pilihan in KEGIATAN

def buat_pendaftaran(nama, kegiatan):
    return {"nama": nama.strip(), "kegiatan": kegiatan}

def tampilkan_pendaftaran(data):
    print("Pendaftaran berhasil")
    print("Nama:", data["nama"])
    print("Kegiatan:", data["kegiatan"])

def main():
    nama = input("Nama samaran: ")
    pilihan = input("Pilih Robotika/Fotografi/Teater: ")

    if not nama_valid(nama):
        print("Nama tidak boleh kosong.")
        return
    if not kegiatan_valid(pilihan):
        print("Pilihan kegiatan belum tersedia.")
        return

    data = buat_pendaftaran(nama, pilihan)
    tampilkan_pendaftaran(data)

if __name__ == "__main__":
    main()
```

Contoh sesi:

```text
Nama samaran:  Nara
Pilih Robotika/Fotografi/Teater: Robotika
Pendaftaran berhasil
Nama: Nara
Kegiatan: Robotika
```

### 10. Uji Program
Uji setidaknya:
- nama normal dan pilihan tersedia;
- nama hanya spasi;
- pilihan kegiatan tidak dikenal;
- nama memiliki spasi di awal/akhir;
- huruf besar/kecil berbeda dari pilihan yang terdaftar.

Program ini sengaja memakai pilihan yang harus cocok persis. Jika ingin menerima variasi kapital, rancang normalisasi secara eksplisit dan konsisten.

### 11. Debugging
**Gejala:** semua fungsi membaca input sendiri.  
**Masalah:** fungsi sulit diuji karena input dan logika bercampur.  
**Perbaikan:** ambil input di `main()`, lalu kirim nilai ke fungsi melalui parameter.

**Gejala:** fungsi pembuat record mencetak hasil dan tidak mengembalikan data.  
**Masalah:** pemanggil tidak dapat menggunakan record untuk proses lain.  
**Perbaikan:** gunakan `return` untuk menghasilkan data; lakukan tampilan di fungsi terpisah.

### 12. Rangkuman dan Siap Kirim
Pastikan fungsi memiliki tanggung jawab jelas, menerima data melalui parameter, mengembalikan hasil yang konsisten, dan tidak bergantung pada variabel global yang berubah-ubah. Lampirkan kode, contoh sesi, serta hasil uji input valid dan tidak valid.

## Bonus Mission
Tambahkan fungsi `ringkasan_pendaftaran(data)` yang mengembalikan satu string konfirmasi. Jangan mencetak dari fungsi tersebut. Uji hasilnya secara terpisah.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Agar pemanggil dapat menentukan respons yang sesuai berdasarkan hasil validasi.
- **B:** Agar fungsi dapat menghapus semua input pengguna.

**Kunci: A.** Kunci: A. Boolean memberi hasil yang dapat dipakai kembali oleh bagian program lain; tampilan pesan dapat dikelola terpisah.

**Feedback benar:** Tepat! Kunci: A. Boolean memberi hasil yang dapat dipakai kembali oleh bagian program lain; tampilan pesan dapat dikelola terpisah.

**Feedback salah:** Belum tepat. Kunci: A. Boolean memberi hasil yang dapat dipakai kembali oleh bagian program lain; tampilan pesan dapat dikelola terpisah.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa manfaat utama memisahkan validasi dan tampilan ke fungsi berbeda?  
   A. Membuat semua variabel menjadi global.  
   B. Menghilangkan kebutuhan pengujian.  
   C. Memudahkan fungsi digunakan dan diuji secara terpisah.  
   D. Membuat program selalu berjalan lebih cepat.  
   **Kunci: C.** Pemisahan tanggung jawab membuat perilaku lebih terfokus dan mudah diuji.

2. Apa arti nilai yang dikirim oleh `return`?  
   A. Nilai hasil fungsi yang dapat digunakan pemanggil.  
   B. Pesan yang selalu ditampilkan di terminal.  
   C. Perintah untuk mengulang fungsi.  
   D. Variabel yang otomatis menjadi global.  
   **Kunci: A.** `return` mengakhiri pemanggilan fungsi dan mengirim hasil kepada pemanggil.

3. Apa yang diperiksa oleh `bool(nama.strip())`?  
   A. Apakah nama hanya berisi angka.  
   B. Apakah nama memiliki spasi di tengah.  
   C. Apakah nama sama dengan nama fungsi.  
   D. Apakah teks setelah spasi tepi dihapus masih tidak kosong.  
   **Kunci: D.** `strip()` menghapus spasi tepi, lalu `bool` menguji apakah masih ada isi.

4. Mengapa fungsi pembuat record sebaiknya tidak memanggil `input()`?  
   A. Karena `input()` hanya dapat dipakai di dalam class.  
   B. Karena pemisahan input dan logika membuat fungsi lebih mudah diuji.  
   C. Karena input selalu menghasilkan bilangan.  
   D. Karena fungsi pembuat data harus memakai perulangan.  
   **Kunci: B.** Nilai diberikan melalui parameter sehingga fungsi dapat diuji dengan banyak data tanpa interaksi terminal.

5. Apa fungsi blok `if __name__ == "__main__":`?  
   A. Mengubah file menjadi package.  
   B. Menghapus fungsi yang tidak dipanggil.  
   C. Menjalankan `main()` saat file dijalankan langsung, bukan saat diimpor.  
   D. Menjamin semua input valid.  
   **Kunci: C.** Kondisi ini memisahkan perilaku saat file menjadi program utama dan saat modul diimpor.

---

# Topik 02 — Type Hints dan Dataclass

## Project Brief
- **title:** Katalog Aset Terstruktur
- **description:** Buat katalog sederhana untuk mencatat aset fiktif milik laboratorium sekolah dengan struktur data yang jelas.
- **instructions:** Definisikan dataclass untuk aset, gunakan type hints pada fungsi, validasi nilai penting, dan tampilkan ringkasan katalog. Gunakan data contoh fiktif.
- **referenceUrl:** 

## 12 Learning Nodes

### 1. Misi Proyek
Kita akan menyimpan data aset dengan bentuk yang konsisten. Jika semua data memakai dictionary bebas, salah ketik nama kunci dapat sulit diketahui. Dataclass membantu mendefinisikan bentuk record.

### 2. Kenali Konsep
Type hints menjelaskan tipe yang diharapkan. Contohnya, fungsi dapat menerima `str` dan mengembalikan `bool`. Anotasi bukan validasi otomatis saat runtime. Program tetap perlu memeriksa data yang datang dari input atau file.

Dataclass adalah dekorator dari standard library `dataclasses` yang membantu membuat class penyimpan data dengan metode dasar seperti inisialisasi dan representasi teks.

### 3. Kenali Sintaks
Contoh:

```python
from dataclasses import dataclass

@dataclass
class Aset:
    kode: str
    nama: str
    jumlah: int
    aktif: bool = True
```

Field tanpa nilai default diletakkan sebelum field yang memiliki default. Tipe `int` memberi petunjuk, tetapi nilai yang salah tetap dapat diberikan kecuali program memvalidasinya.

### 4. Baca dan Telusuri Kode
```python
from dataclasses import dataclass

@dataclass
class Aset:
    kode: str
    nama: str
    jumlah: int

alat = Aset("LAB-01", "Mikroskop", 4)
print(alat.nama)
print(alat)
```

Output:

```text
Mikroskop
Aset(kode='LAB-01', nama='Mikroskop', jumlah=4)
```

Dataclass menghasilkan representasi yang berguna untuk inspeksi. Untuk tampilan pengguna, buat fungsi format tersendiri.

### 5. Rancang Solusi
Tentukan:
- data: kode, nama aset, jumlah, status aktif;
- aturan: kode dan nama tidak boleh kosong; jumlah tidak boleh negatif;
- fungsi: validasi satu aset, hitung jumlah aset aktif, dan tampilkan ringkasan;
- pengujian: jumlah nol, jumlah positif, jumlah negatif, dan teks kosong.

### 6. Praktik 1 — Anotasi Fungsi
Tulis fungsi dengan anotasi berikut:

```python
def kode_valid(kode: str) -> bool:
    return bool(kode.strip())
```

Coba panggil dengan teks biasa dan teks kosong. Ingat, anotasi membantu dokumentasi dan pemeriksaan statis, bukan menggantikan validasi.

### 7. Praktik 2 — Dataclass
Buat dataclass `Aset` dengan field `kode: str`, `nama: str`, dan `jumlah: int`. Buat dua instance dan akses atributnya menggunakan notasi titik.

### 8. Praktik 3 — Validasi Record
Buat fungsi `aset_valid(aset: Aset) -> bool`. Pastikan kode dan nama tidak kosong serta jumlah lebih besar atau sama dengan nol. Gunakan kondisi yang jelas.

### 9. Rangkai Program Lengkap
```python
from dataclasses import dataclass

@dataclass
class Aset:
    kode: str
    nama: str
    jumlah: int
    aktif: bool = True

def aset_valid(aset: Aset) -> bool:
    return (
        bool(aset.kode.strip())
        and bool(aset.nama.strip())
        and aset.jumlah >= 0
    )

def jumlah_aset_aktif(daftar: list[Aset]) -> int:
    return sum(aset.jumlah for aset in daftar if aset.aktif)

def main():
    katalog = [
        Aset("LAB-01", "Mikroskop", 4),
        Aset("LAB-02", "Sensor suhu", 8),
        Aset("LAB-03", "Kabel rusak", 0, False),
    ]

    for aset in katalog:
        if aset_valid(aset):
            print(f"{aset.kode} | {aset.nama} | {aset.jumlah}")

    print("Total aset aktif:", jumlah_aset_aktif(katalog))

if __name__ == "__main__":
    main()
```

Output:

```text
LAB-01 | Mikroskop | 4
LAB-02 | Sensor suhu | 8
LAB-03 | Kabel rusak | 0
Total aset aktif: 12
```

Catatan: contoh menampilkan seluruh record yang valid, termasuk yang nonaktif. Perhitungan total hanya menjumlahkan aset aktif. Jika tampilan juga harus menyaring status aktif, tambahkan kondisi tersebut secara eksplisit.

### 10. Uji Program
Uji aset dengan kode kosong, nama berisi spasi, jumlah nol, jumlah negatif, dan status nonaktif. Pastikan validasi dan perhitungan total menguji aturan yang berbeda: record dengan jumlah nol dapat valid, tetapi tidak menambah total.

### 11. Debugging
**Gejala:** program menerima jumlah negatif walau anotasinya `int`.  
**Penyebab:** type hint tidak memeriksa aturan bisnis.  
**Perbaikan:** tulis validasi eksplisit seperti `aset.jumlah >= 0`.

**Gejala:** dataclass gagal dibuat karena field wajib berada setelah field default.  
**Perbaikan:** letakkan field tanpa default lebih dahulu, kemudian field dengan default.

### 12. Rangkuman dan Siap Kirim
Kumpulkan definisi dataclass, fungsi beranotasi, katalog contoh, dan hasil uji batas. Jelaskan perbedaan type hint dan validasi runtime.

## Bonus Mission
Tambahkan field `lokasi: str = "Belum ditentukan"`. Buat fungsi yang mengembalikan daftar kode aset aktif. Jangan mengubah objek sumber saat membuat daftar hasil.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Type hints mendokumentasikan tipe yang diharapkan, tetapi validasi runtime tetap perlu bila data harus diperiksa.
- **B:** Type hints otomatis menolak semua nilai yang tipenya berbeda saat fungsi dipanggil.

**Kunci: A.** Anotasi tidak otomatis memaksa tipe pada pemanggilan fungsi Python biasa.

**Feedback benar:** Tepat! Anotasi tidak otomatis memaksa tipe pada pemanggilan fungsi Python biasa.

**Feedback salah:** Belum tepat. Anotasi tidak otomatis memaksa tipe pada pemanggilan fungsi Python biasa.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa kegunaan utama dataclass?  
   A. Mengubah Python menjadi database.  
   B. Membuat objek data dengan boilerplate yang lebih sedikit.  
   C. Menjalankan fungsi secara paralel.  
   D. Memastikan semua nilai selalu valid.  
   **Kunci: B.** Dataclass membuat pola class penyimpan data lebih ringkas, tetapi aturan validasi tetap perlu ditulis.

2. Apa hasil anotasi `-> bool` pada definisi fungsi?  
   A. Python otomatis mengubah hasil menjadi boolean.  
   B. Fungsi hanya dapat dipanggil satu kali.  
   C. Fungsi harus mencetak True atau False.  
   D. Anotasi menyatakan tipe hasil yang diharapkan.  
   **Kunci: D.** Anotasi return adalah informasi tipe, bukan konversi otomatis.

3. Mengapa jumlah negatif harus diperiksa secara terpisah?  
   A. Karena type hint `int` tidak menyatakan batas nilai yang diperbolehkan.  
   B. Karena semua integer negatif sebenarnya string.  
   C. Karena dataclass tidak dapat menyimpan angka.  
   D. Karena nilai negatif membuat `print()` gagal.  
   **Kunci: A.** Aturan bisnis seperti non-negatif membutuhkan kondisi validasi.

4. Bagaimana mengakses field `nama` dari objek `aset`?  
   A. `aset->nama`  
   B. `aset["nama"]`  
   C. `aset.nama`  
   D. `nama.aset`  
   **Kunci: C.** Instance class menggunakan notasi titik untuk mengakses atribut.

5. Apa yang dilakukan ekspresi `sum(a.jumlah for a in daftar if a.aktif)`?  
   A. Menghitung jumlah record tanpa melihat status.  
   B. Menjumlahkan field jumlah dari aset yang aktif.  
   C. Mengubah semua aset menjadi aktif.  
   D. Menghapus aset yang nonaktif.  
   **Kunci: B.** Generator expression memilih record aktif lalu `sum` menjumlahkan nilai jumlahnya.

---

## Catatan QA Batch 01
- 2 topik; 24 learning nodes.
- 2 Project Brief dengan empat field.
- 2 proyek utama dan 2 Bonus Mission.
- 2 Cek Pemahaman A/B dan 2 refleksi.
- 10 Formal Quiz; distribusi kunci batch ini sementara: A=2, B=3, C=3, D=2. Distribusi final harus diseimbangkan secara global pada 80 soal.
- Status: draft; belum dilakukan runtime execution pada Python 3.12.
