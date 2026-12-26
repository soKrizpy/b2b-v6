# Python Intermediate — Materi Lengkap, Batch 08 (Topik 15–16)

**Status:** Draft; menunggu audit akhir seluruh modul Intermediate.
**Sasaran:** SMP kelas 7–9. **Baseline:** Python 3.12+, standard library saja.

---

# Topik 15 — Pengujian, Debugging, dan Refactoring

## Hasil belajar
Siswa dapat menulis pengujian sederhana menggunakan `unittest`, menguji hasil normal dan batas, membaca pesan kegagalan, serta merapikan kode tanpa mengubah perilaku program.

## 12 learning nodes

### 1. Misi Proyek
Buat Laboratorium Uji Program. Kamu akan menguji fungsi penghitung total belanja fiktif, menemukan kesalahan, lalu merapikan fungsi agar mudah dibaca tanpa mengubah hasilnya.

### 2. Kenali Konsep
- **Testing** adalah kegiatan memeriksa apakah program menghasilkan perilaku yang diharapkan.
- **Debugging** adalah mencari dan memperbaiki penyebab masalah.
- **Refactoring** adalah merapikan susunan kode tanpa mengubah hasil atau perilaku yang terlihat oleh pengguna.
- **Unit test** menguji bagian kecil program, misalnya satu fungsi.

Test bukan bukti bahwa program pasti bebas dari semua bug. Test membantu memeriksa kasus yang sudah kita pikirkan.

### 3. Kenali Sintaks
Python menyediakan modul bawaan `unittest`. Test biasanya ditulis sebagai method yang namanya diawali `test_`. Gunakan `assertEqual()` untuk membandingkan hasil yang diharapkan dengan hasil fungsi.

```python
import unittest


def hitung_total(harga, jumlah):
    return harga * jumlah


class TestHitungTotal(unittest.TestCase):
    def test_total_normal(self):
        self.assertEqual(hitung_total(5000, 3), 15000)


if __name__ == "__main__":
    unittest.main()
```
Simpan sebagai `test_total.py`, lalu jalankan dari terminal pada folder proyek:
```text
python test_total.py
```
Contoh hasil saat test lulus:
```text
Ran 1 test
OK
```
Pesan waktu dan jumlah test dapat berbeda. Yang penting, hasil akhirnya menunjukkan `OK`.

### 4. Baca dan Telusuri Kode
```python
def hitung_diskon(total, persen):
    return total - (total * persen / 100)


print(hitung_diskon(100000, 10))
```
Output:
```text
90000.0
```
Sebelum membuat test, tentukan aturan fungsi. Misalnya total tidak boleh negatif dan diskon harus berada di antara 0 sampai 100. Test harus memeriksa hasil biasa sekaligus batas aturan.

### 5. Rancang Solusi
Laboratorium akan menguji fungsi `hitung_total(harga, jumlah)`:
1. Harga dan jumlah harus berupa bilangan bulat nonnegatif.
2. Total adalah harga dikalikan jumlah.
3. Harga atau jumlah nol diperbolehkan.
4. Nilai negatif harus menghasilkan `ValueError`.
5. Test normal, batas nol, dan input tidak valid.
6. Setelah semua test lulus, rapikan nama variabel atau susunan fungsi tanpa mengubah hasil.

### 6. Praktik 1 — Menulis Test Pertama
Buat file `kalkulasi.py`:
```python
def luas_persegi(panjang_sisi):
    return panjang_sisi * panjang_sisi
```
Buat file `test_kalkulasi.py` pada folder yang sama:
```python
import unittest
from kalkulasi import luas_persegi


class TestLuasPersegi(unittest.TestCase):
    def test_sisi_empat(self):
        self.assertEqual(luas_persegi(4), 16)


if __name__ == "__main__":
    unittest.main()
```
Jalankan:
```text
python -m unittest -v
```
Hasil yang diharapkan: satu test berhasil. Pastikan kedua file berada di folder proyek yang sama.

### 7. Praktik 2 — Menguji Kasus Batas
Tambahkan test untuk sisi nol dan sisi negatif. Agar fungsi memiliki aturan jelas, perbarui `luas_persegi()`:
```python
def luas_persegi(panjang_sisi):
    if panjang_sisi < 0:
        raise ValueError("Sisi tidak boleh negatif.")
    return panjang_sisi * panjang_sisi
```
Tambahkan dua test:
```python
def test_sisi_nol(self):
    self.assertEqual(luas_persegi(0), 0)

def test_sisi_negatif_ditolak(self):
    with self.assertRaises(ValueError):
        luas_persegi(-2)
```
Test batas memeriksa nilai di tepi aturan, bukan hanya contoh yang biasa.

### 8. Praktik 3 — Membaca Kegagalan dan Refactoring
Coba ubah sementara hasil yang diharapkan dari 16 menjadi 15. Test akan gagal dan menampilkan perbandingan nilai. Kembalikan nilai yang benar setelah memahami pesannya.

Refactoring kecil:
- Sebelum: nama variabel tidak jelas dan perhitungan ditulis berulang.
- Sesudah: gunakan nama yang menjelaskan tujuan dan satu fungsi untuk satu tugas.
- Jalankan kembali seluruh test setelah refactoring.

Jangan mengubah aturan program saat refactoring. Jika perilaku memang perlu berubah, buat perubahan itu terpisah dan perbarui test dengan sengaja.

### 9. Rangkai Program Lengkap
Simpan sebagai `kalkulasi.py`:
```python
def hitung_total(harga, jumlah):
    if not isinstance(harga, int) or not isinstance(jumlah, int):
        raise ValueError("Harga dan jumlah harus bilangan bulat.")
    if harga < 0 or jumlah < 0:
        raise ValueError("Harga dan jumlah tidak boleh negatif.")

    return harga * jumlah


def buat_ringkasan(nama_barang, harga, jumlah):
    if not nama_barang.strip():
        raise ValueError("Nama barang tidak boleh kosong.")

    total = hitung_total(harga, jumlah)
    return f"{nama_barang.strip()}: {jumlah} x {harga} = {total}"


if __name__ == "__main__":
    print(buat_ringkasan("Buku Catatan", 12000, 3))
```
Simpan sebagai `test_kalkulasi.py`:
```python
import unittest
from kalkulasi import hitung_total, buat_ringkasan


class TestKalkulasi(unittest.TestCase):
    def test_total_normal(self):
        self.assertEqual(hitung_total(12000, 3), 36000)

    def test_harga_nol(self):
        self.assertEqual(hitung_total(0, 4), 0)

    def test_jumlah_nol(self):
        self.assertEqual(hitung_total(5000, 0), 0)

    def test_harga_negatif(self):
        with self.assertRaises(ValueError):
            hitung_total(-1, 2)

    def test_jumlah_negatif(self):
        with self.assertRaises(ValueError):
            hitung_total(1000, -2)

    def test_tipe_salah(self):
        with self.assertRaises(ValueError):
            hitung_total("1000", 2)

    def test_ringkasan(self):
        self.assertEqual(
            buat_ringkasan(" Buku ", 12000, 3),
            "Buku: 3 x 12000 = 36000"
        )

    def test_nama_kosong(self):
        with self.assertRaises(ValueError):
            buat_ringkasan("   ", 1000, 1)


if __name__ == "__main__":
    unittest.main()
```
Jalankan dari folder proyek:
```text
python -m unittest -v
```
Jika semua benar, delapan test lulus. Baris `if __name__ == "__main__":` mencegah contoh cetak ringkasan berjalan saat modul diimpor oleh file test.

### 10. Uji Program
- Harga 12.000 dan jumlah 3 menghasilkan 36.000.
- Harga nol menghasilkan total nol.
- Jumlah nol menghasilkan total nol.
- Harga atau jumlah negatif ditolak.
- Harga berupa teks ditolak.
- Nama barang kosong atau spasi ditolak.
- Jalankan seluruh test sebelum dan sesudah refactoring.

**Kriteria berhasil:** semua test yang ditulis lulus; test yang sengaja dibuat salah gagal dengan pesan yang dapat dibaca; refactoring tidak mengubah hasil.

### 11. Debugging
- `FAIL`: test berjalan tetapi hasil aktual tidak sesuai harapan.
- `ERROR`: test berhenti karena exception yang tidak ditangani oleh test.
- `ModuleNotFoundError`: pastikan file modul berada di folder proyek dan nama import benar.
- `Ran 0 tests`: periksa nama file dan method test; method harus diawali `test_`.
- Setelah memperbaiki kode, jalankan kembali seluruh test, bukan hanya test yang sebelumnya gagal.

### 12. Rangkuman dan Siap Kirim
- Test memeriksa perilaku yang diharapkan.
- `unittest.TestCase` menjadi tempat mengelompokkan test.
- `assertEqual()` membandingkan nilai.
- `assertRaises()` memeriksa apakah exception yang diharapkan muncul.
- Kasus batas membantu menemukan masalah yang tidak terlihat pada input biasa.
- Refactoring merapikan kode tanpa mengubah perilaku.
- Jalankan ulang test setelah perubahan.

Checklist:
- [ ] Aku dapat menulis test sederhana.
- [ ] Aku dapat menguji nilai normal dan batas.
- [ ] Aku dapat membaca hasil FAIL dan ERROR.
- [ ] Aku memahami refactoring dan tidak mengubah perilaku saat merapikan kode.

## Project Brief
- **title:** Laboratorium Uji Program
- **description:** Buat fungsi perhitungan total barang dan serangkaian unit test untuk memeriksa hasil normal, nilai batas, serta input yang tidak valid.
- **instructions:** Pisahkan fungsi ke kalkulasi.py dan test ke test_kalkulasi.py. Gunakan unittest. Uji total normal, harga/jumlah nol, nilai negatif, tipe salah, nama kosong, dan ringkasan. Jalankan test sebelum dan sesudah refactoring.
- **referenceUrl:** ""

## Proyek utama — Laboratorium Uji Program
Bangun dua file pada satu folder proyek: `kalkulasi.py` berisi fungsi dan `test_kalkulasi.py` berisi delapan test. Jalankan `python -m unittest -v`.

**Skenario uji:** normal, harga nol, jumlah nol, nilai negatif, tipe salah, nama kosong, ringkasan, dan pengulangan test setelah refactoring.
**Kriteria keberhasilan:** delapan test lulus; satu test yang sengaja diubah harus gagal; kode dapat dirapikan lalu kembali lulus tanpa mengubah perilaku.
**Troubleshooting:** periksa nama file, folder kerja, nama method test, import, dan pesan assertion.

## Bonus Mission (opsional)
Tambahkan fungsi `hitung_rata_rata(total_nilai)` yang menerima list angka. Kembalikan 0 untuk list kosong. Buat minimal tiga test: list berisi beberapa angka, satu angka, dan list kosong. Pratinjau: gunakan `assertAlmostEqual()` untuk membandingkan hasil desimal karena angka pecahan dapat memiliki representasi pembulatan.

## Cek Pemahaman
**Apa tujuan utama refactoring?**
- **A:** Menambah fitur baru setiap kali kode dibuka.
- **B:** Merapikan struktur kode tanpa mengubah perilaku program.

**Kunci: B.**  
**Feedback benar:** Tepat! Refactoring memperbaiki susunan kode agar lebih mudah dibaca dan dirawat, sambil menjaga perilaku yang sama.  
**Feedback salah:** Ingat, refactoring bukan menambah fitur atau mengubah hasil program.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

### Soal 1
Apa peran file JSON pada capstone?
- A. Menjalankan seluruh menu tanpa Python.
- B. Menggantikan class dan method.
- C. Menguji setiap fungsi secara otomatis.
- D. Menyimpan data katalog agar dapat dimuat kembali.

**Kunci: D.**

### Soal 2
Mengapa ID buku perlu dibuat unik?
- A. Agar satu buku dapat ditemukan tanpa tertukar dengan buku lain.
- B. Agar semua judul buku sama.
- C. Agar file JSON selalu berisi satu record.
- D. Agar status buku tidak perlu disimpan.

**Kunci: A.**

### Soal 3
Apa yang sebaiknya dilakukan ketika file JSON rusak?
- A. Menganggap semua buku tersedia.
- B. Menimpa file dengan katalog kosong tanpa pemberitahuan.
- C. Menampilkan pesan kesalahan dan menjaga file lama agar tidak tertimpa diam-diam.
- D. Menghapus seluruh folder proyek.

**Kunci: C.**

### Soal 4
Apa manfaat memisahkan logika katalog dan menu ke dua modul?
- A. Membuat program tidak lagi membutuhkan fungsi.
- B. Menghilangkan kebutuhan validasi.
- C. Membuat kode lebih mudah dipahami, diuji, dan dirawat.
- D. Membuat JSON berubah menjadi CSV.

**Kunci: C.**

### Soal 5
Kapan buku boleh dipinjam menurut aturan proyek?
- A. Saat ID buku belum pernah dibuat.
- B. Saat judul buku kosong.
- C. Saat file JSON tidak dapat dibaca.
- D. Saat buku ditemukan dan statusnya tersedia.

**Kunci: D.**

---

# Topik 16 — Capstone: Pengelola Perpustakaan Mini

## Hasil belajar
Siswa mampu menggabungkan struktur data, fungsi, modul, exception, JSON, OOP, dan pengujian dalam aplikasi teks lokal yang mengelola katalog serta peminjaman buku fiktif.

## 12 learning nodes

### 1. Misi Proyek
Buat Pengelola Perpustakaan Mini. Pengguna dapat melihat katalog, menambahkan buku, meminjam buku, mengembalikan buku, dan menyimpan data agar tetap tersedia saat program dibuka kembali.

### 2. Kenali Konsep
Capstone adalah proyek akhir yang menggabungkan beberapa kemampuan dari topik sebelumnya.
- Dictionary menyimpan data satu buku.
- List menyimpan banyak buku.
- Class `Perpustakaan` mengelola kumpulan buku.
- Method melakukan tindakan seperti menambah dan meminjam.
- JSON menyimpan data ke file lokal.
- Exception membantu menangani file rusak dan tindakan yang tidak valid.
- Unit test memeriksa aturan utama program.

Semua data buku dan peminjam pada latihan ini bersifat fiktif.

### 3. Kenali Sintaks
Bentuk satu record buku dapat berupa dictionary:
```python
buku = {
    "id": 1,
    "judul": "Petualangan Sains",
    "tersedia": True
}
```
Ubah dictionary menjadi JSON menggunakan `json.dump()`:
```python
import json

with open("katalog.json", "w", encoding="utf-8") as file:
    json.dump([buku], file, ensure_ascii=False, indent=2)
```
File dibuat pada folder kerja proyek. Jangan gunakan nama file pribadi.

### 4. Baca dan Telusuri Kode
```python
import json

with open("katalog.json", "r", encoding="utf-8") as file:
    data_buku = json.load(file)

for buku in data_buku:
    status = "Tersedia" if buku["tersedia"] else "Dipinjam"
    print(buku["judul"], "-", status)
```
Program membaca list dictionary dan menampilkan judul serta status. File JSON harus memiliki bentuk data yang sesuai; file yang rusak perlu ditangani dengan pesan yang membantu.

### 5. Rancang Solusi
Susun proyek menjadi dua file:
1. `perpustakaan.py`: class, aturan katalog, peminjaman, pengembalian, dan simpan/muat JSON.
2. `main.py`: menu teks dan interaksi pengguna.
3. File data `katalog.json` dibuat otomatis pada folder proyek.
4. Setiap buku memiliki ID integer, judul, dan status tersedia.
5. ID harus unik; judul tidak boleh kosong.
6. Buku yang sudah dipinjam tidak dapat dipinjam lagi.
7. Buku yang belum dipinjam tidak dapat dikembalikan.
8. Data file yang hilang memulai katalog kosong; JSON rusak atau bentuk data salah menampilkan pesan aman dan tidak menimpa file secara diam-diam.

### 6. Praktik 1 — Membuat Class Buku
```python
class Buku:
    def __init__(self, id_buku, judul, tersedia=True):
        if not isinstance(id_buku, int) or id_buku < 1:
            raise ValueError("ID harus bilangan bulat positif.")
        if not judul.strip():
            raise ValueError("Judul tidak boleh kosong.")

        self.id_buku = id_buku
        self.judul = judul.strip()
        self.tersedia = tersedia


buku = Buku(1, "Petualangan Sains")
print(buku.id_buku, buku.judul, buku.tersedia)
```
Output:
```text
1 Petualangan Sains True
```

### 7. Praktik 2 — Mengelola Katalog
```python
class Perpustakaan:
    def __init__(self):
        self.buku = []

    def tambah_buku(self, buku):
        if any(item.id_buku == buku.id_buku for item in self.buku):
            raise ValueError("ID buku sudah digunakan.")
        self.buku.append(buku)


rak = Perpustakaan()
rak.tambah_buku(Buku(1, "Petualangan Sains"))
print(len(rak.buku))
```
Output:
```text
1
```
Method `any()` memeriksa apakah ada buku dengan ID yang sama. Ini pratinjau fungsi bawaan Python untuk memeriksa kumpulan nilai.

### 8. Praktik 3 — Menyimpan dan Memuat JSON
```python
import json
from pathlib import Path


def simpan_buku(daftar_buku, lokasi):
    data = [
        {
            "id": buku.id_buku,
            "judul": buku.judul,
            "tersedia": buku.tersedia
        }
        for buku in daftar_buku
    ]
    lokasi.write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )


def muat_buku(lokasi):
    if not lokasi.exists():
        return []

    data = json.loads(lokasi.read_text(encoding="utf-8"))
    if not isinstance(data, list):
        raise ValueError("Isi file harus berupa list.")

    hasil = []
    for item in data:
        if not isinstance(item, dict):
            raise ValueError("Setiap data buku harus berupa dictionary.")
        hasil.append(Buku(item["id"], item["judul"], item["tersedia"]))
    return hasil
```
`Path` mewakili alamat file. `write_text()` dan `read_text()` memudahkan penulisan serta pembacaan teks UTF-8.

### 9. Rangkai Program Lengkap
Simpan sebagai `perpustakaan.py`:
```python
import json
from pathlib import Path


class Buku:
    def __init__(self, id_buku, judul, tersedia=True):
        if type(id_buku) is not int or id_buku < 1:
            raise ValueError("ID harus bilangan bulat positif.")
        if not isinstance(judul, str) or not judul.strip():
            raise ValueError("Judul tidak boleh kosong.")
        if type(tersedia) is not bool:
            raise ValueError("Status tersedia harus bernilai True atau False.")

        self.id_buku = id_buku
        self.judul = judul.strip()
        self.tersedia = tersedia


class Perpustakaan:
    def __init__(self, lokasi_file):
        self.lokasi_file = Path(lokasi_file)
        self.buku = []

    def tambah_buku(self, buku):
        if not isinstance(buku, Buku):
            raise ValueError("Data harus berupa object Buku.")
        if any(item.id_buku == buku.id_buku for item in self.buku):
            raise ValueError("ID buku sudah digunakan.")
        self.buku.append(buku)

    def pinjam(self, id_buku):
        buku = self.cari_buku(id_buku)
        if buku is None:
            raise ValueError("Buku tidak ditemukan.")
        if not buku.tersedia:
            raise ValueError("Buku sedang dipinjam.")
        buku.tersedia = False

    def kembalikan(self, id_buku):
        buku = self.cari_buku(id_buku)
        if buku is None:
            raise ValueError("Buku tidak ditemukan.")
        if buku.tersedia:
            raise ValueError("Buku ini belum dipinjam.")
        buku.tersedia = True

    def cari_buku(self, id_buku):
        for buku in self.buku:
            if buku.id_buku == id_buku:
                return buku
        return None

    def simpan(self):
        data = [
            {
                "id": buku.id_buku,
                "judul": buku.judul,
                "tersedia": buku.tersedia
            }
            for buku in self.buku
        ]
        teks = json.dumps(data, ensure_ascii=False, indent=2)
        self.lokasi_file.write_text(teks, encoding="utf-8")

    def muat(self):
        if not self.lokasi_file.exists():
            self.buku = []
            return

        try:
            data = json.loads(self.lokasi_file.read_text(encoding="utf-8"))
            if not isinstance(data, list):
                raise ValueError("Data katalog harus berupa list.")

            hasil = []
            for item in data:
                if not isinstance(item, dict):
                    raise ValueError("Record buku harus berupa dictionary.")
                if set(item) != {"id", "judul", "tersedia"}:
                    raise ValueError("Field data buku tidak sesuai.")
                hasil.append(Buku(item["id"], item["judul"], item["tersedia"]))

            id_buku = [buku.id_buku for buku in hasil]
            if len(id_buku) != len(set(id_buku)):
                raise ValueError("Ditemukan ID buku yang duplikat.")

            self.buku = hasil
        except (json.JSONDecodeError, UnicodeDecodeError, OSError, KeyError, TypeError, ValueError) as error:
            raise ValueError(f"File katalog tidak dapat digunakan: {error}") from error


def tampilkan_katalog(rak):
    print("\n=== Katalog Perpustakaan ===")
    if not rak.buku:
        print("Belum ada buku.")
        return

    for buku in rak.buku:
        status = "Tersedia" if buku.tersedia else "Sedang dipinjam"
        print(f"{buku.id_buku}. {buku.judul} — {status}")


def jalankan_menu(rak):
    while True:
        print("\n1. Lihat katalog")
        print("2. Tambah buku")
        print("3. Pinjam buku")
        print("4. Kembalikan buku")
        print("5. Simpan dan keluar")
        pilihan = input("Pilih menu: ").strip()

        try:
            if pilihan == "1":
                tampilkan_katalog(rak)
            elif pilihan == "2":
                id_buku = int(input("ID buku: "))
                judul = input("Judul buku: ")
                rak.tambah_buku(Buku(id_buku, judul))
                print("Buku berhasil ditambahkan.")
            elif pilihan == "3":
                id_buku = int(input("ID buku yang dipinjam: "))
                rak.pinjam(id_buku)
                print("Peminjaman berhasil.")
            elif pilihan == "4":
                id_buku = int(input("ID buku yang dikembalikan: "))
                rak.kembalikan(id_buku)
                print("Pengembalian berhasil.")
            elif pilihan == "5":
                rak.simpan()
                print("Data tersimpan. Sampai jumpa!")
                break
            else:
                print("Pilihan tidak tersedia.")
        except ValueError as error:
            print("Belum berhasil:", error)


def main():
    rak = Perpustakaan("katalog.json")
    try:
        rak.muat()
    except ValueError as error:
        print(error)
        print("Periksa file katalog. Data lama tidak ditimpa.")
        return

    jalankan_menu(rak)


if __name__ == "__main__":
    main()
```
Contoh sesi:
```text
1. Lihat katalog
2. Tambah buku
3. Pinjam buku
4. Kembalikan buku
5. Simpan dan keluar
Pilih menu: 2
ID buku: 1
Judul buku: Petualangan Sains
Buku berhasil ditambahkan.
Pilih menu: 3
ID buku yang dipinjam: 1
Peminjaman berhasil.
Pilih menu: 1
=== Katalog Perpustakaan ===
1. Petualangan Sains — Sedang dipinjam
Pilih menu: 5
Data tersimpan. Sampai jumpa!
```
Saat dijalankan kembali, pilih menu 1 untuk memastikan status buku tetap tersimpan.

### 10. Uji Program
- Jalankan pada folder proyek baru tanpa file JSON: katalog dimulai kosong.
- Tambahkan dua buku dengan ID berbeda.
- Coba ID duplikat dan judul kosong: ditolak.
- Pinjam buku tersedia: status berubah menjadi dipinjam.
- Pinjam buku yang sama lagi: ditolak.
- Kembalikan buku yang sedang dipinjam: status menjadi tersedia.
- Kembalikan buku yang sudah tersedia: ditolak.
- Simpan, tutup, jalankan kembali: data tetap ada.
- Uji file JSON rusak dan bentuk data salah pada salinan file latihan; program memberi pesan dan tidak menimpa file.

**Kriteria berhasil:** katalog dapat dikelola, aturan peminjaman konsisten, data valid bertahan setelah program dibuka ulang, dan file rusak tidak ditimpa otomatis.

### 11. Debugging
- `ValueError` saat menambah: periksa ID, judul, tipe data, dan ID duplikat.
- Buku tidak ditemukan: pastikan ID yang dimasukkan ada di katalog.
- Status tidak tersimpan: pastikan menu simpan dan keluar dipilih.
- File tidak ditemukan: program memulai katalog kosong; periksa folder kerja untuk mengetahui lokasi file.
- JSON rusak: gunakan salinan file latihan yang valid untuk memulai ulang. Jangan menghapus atau menimpa file pribadi.
- `ModuleNotFoundError`: jalankan `main.py` dari folder proyek yang berisi `perpustakaan.py`.

### 12. Rangkuman dan Siap Kirim
- Dictionary mewakili satu record buku dan list menyimpan banyak record.
- Class Buku mewakili satu buku; class Perpustakaan mengelola katalog.
- Method menegakkan aturan tambah, pinjam, dan kembali.
- JSON menyimpan data di file lokal.
- Exception membuat kegagalan dapat disampaikan dengan jelas.
- Pemisahan modul membuat kode lebih mudah dirawat.
- Test otomatis dapat memeriksa aturan penting sebelum aplikasi digunakan.

Checklist:
- [ ] Aku dapat menambah dan melihat buku.
- [ ] Aku dapat meminjam dan mengembalikan buku sesuai aturan.
- [ ] Aku dapat menyimpan serta memuat katalog JSON.
- [ ] Aku dapat menangani file atau input yang bermasalah.
- [ ] Aku memahami bagian-bagian utama program capstone.

## Project Brief
- **title:** Pengelola Perpustakaan Mini
- **description:** Buat aplikasi teks untuk mengelola katalog buku fiktif, meminjamkan dan mengembalikan buku, serta menyimpan status katalog ke file JSON lokal.
- **instructions:** Pisahkan class dan logika ke perpustakaan.py serta menu ke main.py. Gunakan list/dictionary, class Buku dan Perpustakaan, fungsi/method, exception, pathlib, dan JSON. Terapkan ID unik, judul tidak kosong, aturan pinjam/kembali, serta penanganan file hilang/rusak. Uji data bertahan setelah program dijalankan ulang.
- **referenceUrl:** ""

## Proyek utama — Pengelola Perpustakaan Mini
Buat dua file `perpustakaan.py` dan `main.py`. Jalankan aplikasi dari folder proyek yang memiliki file data latihan sendiri. Mulai dengan katalog kosong, tambah minimal dua buku fiktif, pinjam dan kembalikan buku, lalu simpan dan jalankan ulang.

**Skenario uji:** file hilang; katalog kosong; dua buku; ID duplikat; judul kosong; pinjam valid; pinjam ulang; kembali valid; kembali saat sudah tersedia; simpan/muat ulang; JSON rusak; bentuk record salah.
**Kriteria keberhasilan:** aturan katalog konsisten, data tersimpan, dan file rusak tidak ditimpa otomatis.
**Troubleshooting:** cek folder kerja, nama modul, format JSON, ID, dan status buku.

## Bonus Mission (opsional)
Tambahkan pencarian judul tanpa membedakan huruf besar/kecil dan menu untuk menampilkan hanya buku yang tersedia. Pratinjau: gunakan `casefold()` untuk perbandingan teks yang lebih baik pada berbagai huruf; metode ini serupa dengan `lower()`, tetapi dirancang khusus untuk pencocokan tanpa membedakan kapitalisasi.

## Cek Pemahaman
**Mengapa aplikasi menyimpan katalog ke JSON?**
- **A:** Agar data katalog dapat dibaca kembali saat program dijalankan lagi.
- **B:** Agar Python tidak perlu menggunakan class.

**Kunci: A.**  
**Feedback benar:** Tepat! JSON menyimpan data terstruktur ke file sehingga program dapat memuatnya kembali pada sesi berikutnya.  
**Feedback salah:** Ingat, tujuan penyimpanan adalah menjaga data tetap tersedia setelah program ditutup.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

### Soal 1
Apa peran file JSON pada capstone?
- A. Menjalankan seluruh menu tanpa Python.
- B. Menggantikan class dan method.
- C. Menyimpan data katalog agar dapat dimuat kembali.
- D. Menguji setiap fungsi secara otomatis.

**Kunci: C.** JSON menyimpan data terstruktur ke file sehingga katalog dapat dibaca pada sesi berikutnya.

### Soal 2
Mengapa ID buku perlu dibuat unik?
- A. Agar semua judul buku sama.
- B. Agar satu buku dapat ditemukan tanpa tertukar dengan buku lain.
- C. Agar file JSON selalu berisi satu record.
- D. Agar status buku tidak perlu disimpan.

**Kunci: B.** ID unik menjadi penanda setiap record buku.

### Soal 3
Apa yang sebaiknya dilakukan ketika file JSON rusak?
- A. Menganggap semua buku tersedia.
- B. Menimpa file dengan katalog kosong tanpa pemberitahuan.
- C. Menghapus seluruh folder proyek.
- D. Menampilkan pesan kesalahan dan menjaga file lama agar tidak tertimpa diam-diam.

**Kunci: D.** Data yang rusak perlu ditangani dengan aman; jangan mengganti data lama secara diam-diam.

### Soal 4
Apa manfaat memisahkan logika katalog dan menu ke dua modul?
- A. Membuat kode lebih mudah dipahami, diuji, dan dirawat.
- B. Membuat program tidak lagi membutuhkan fungsi.
- C. Menghilangkan kebutuhan validasi.
- D. Membuat JSON berubah menjadi CSV.

**Kunci: A.** Pemisahan modul memberi tanggung jawab yang lebih jelas pada setiap file.

### Soal 5
Kapan buku boleh dipinjam menurut aturan proyek?
- A. Saat ID buku belum pernah dibuat.
- B. Saat judul buku kosong.
- C. Saat buku ditemukan dan statusnya tersedia.
- D. Saat file JSON tidak dapat dibaca.

**Kunci: C.** Buku harus ada di katalog dan masih tersedia agar dapat dipinjam.

---

## Catatan QA Batch 08

- Jumlah topik: 2 (Topik 15–16).
- Learning nodes: 24 (12 per topik).
- Project Brief: 2, masing-masing tepat empat field.
- Proyek utama: 2.
- Bonus Mission: 2.
- Cek Pemahaman: 2, masing-masing dua opsi A/B.
- Refleksi: 2, masing-masing tiga prompt standar.
- Formal Quiz: 10 soal.
- Kunci Topik 15: C-D-A-B-C.
- Kunci Topik 16: D-A-B-C-D.
- Runtime: belum dinyatakan PASS. Jalankan test proyek utama dan capstone pada interpreter yang versinya dicatat; catat pula keterbatasan skenario.
- Audit editorial, seluruh snippet, seluruh jalur, dan kompatibilitas lintas versi Python masih terbuka.
### Soal 1
Apa fungsi unit test?
- A. Mengubah program Python menjadi aplikasi ponsel.
- B. Menghapus semua file yang tidak digunakan.
- C. Memeriksa bagian kecil program dengan hasil yang diharapkan.
- D. Mengganti interpreter Python secara otomatis.

**Kunci: C.**

### Soal 2
Method test pada unittest umumnya harus diawali dengan nama apa agar ditemukan otomatis?
- A. run_
- B. check_
- C. verify_
- D. test_

**Kunci: D.**

### Soal 3
Apa kegunaan `assertRaises(ValueError)`?
- A. Memeriksa bahwa potongan kode memunculkan ValueError.
- B. Memastikan fungsi selalu mengembalikan ValueError sebagai teks.
- C. Menghapus ValueError dari program.
- D. Mengubah ValueError menjadi angka nol.

**Kunci: A.**

### Soal 4
Sebuah test menunjukkan hasil aktual 12, padahal hasil yang diharapkan 15. Apa arti FAIL tersebut?
- A. Semua test lain pasti salah.
- B. Hasil fungsi tidak sesuai dengan nilai yang diharapkan test.
- C. Python tidak dapat menjalankan fungsi.
- D. File test otomatis terhapus.

**Kunci: B.**

### Soal 5
Apa tindakan yang tepat setelah refactoring?
- A. Menghapus semua test lama.
- B. Menganggap kode pasti benar karena terlihat lebih rapi.
- C. Menjalankan kembali test untuk memastikan perilaku tetap sama.
- D. Mengubah semua hasil yang diharapkan agar test lulus.

**Kunci: C.**

---

# Topik 15 — Pengujian, Debugging, dan Refactoring

## Hasil belajar
Siswa dapat menulis pengujian sederhana menggunakan `unittest`, menguji hasil normal dan batas, membaca pesan kegagalan, serta merapikan kode tanpa mengubah perilaku program.

## 12 learning nodes

### 1. Misi Proyek
Buat Laboratorium Uji Program. Kamu akan menguji fungsi penghitung total belanja fiktif, menemukan kesalahan, lalu merapikan fungsi agar mudah dibaca tanpa mengubah hasilnya.

### 2. Kenali Konsep
- **Testing** adalah kegiatan memeriksa apakah program menghasilkan perilaku yang diharapkan.
- **Debugging** adalah mencari dan memperbaiki penyebab masalah.
- **Refactoring** adalah merapikan susunan kode tanpa mengubah hasil atau perilaku yang terlihat oleh pengguna.
- **Unit test** menguji bagian kecil program, misalnya satu fungsi.

Test bukan bukti bahwa program pasti bebas dari semua bug. Test membantu memeriksa kasus yang sudah kita pikirkan.

### 3. Kenali Sintaks
Python menyediakan modul bawaan `unittest`. Test biasanya ditulis sebagai method yang namanya diawali `test_`. Gunakan `assertEqual()` untuk membandingkan hasil yang diharapkan dengan hasil fungsi.

```python
import unittest


def hitung_total(harga, jumlah):
    return harga * jumlah


class TestHitungTotal(unittest.TestCase):
    def test_total_normal(self):
        self.assertEqual(hitung_total(5000, 3), 15000)


if __name__ == "__main__":
    unittest.main()
```
Simpan sebagai `test_total.py`, lalu jalankan dari terminal pada folder proyek:
```text
python test_total.py
```
Contoh hasil saat test lulus:
```text
Ran 1 test
OK
```
Pesan waktu dan jumlah test dapat berbeda. Yang penting, hasil akhirnya menunjukkan `OK`.

### 4. Baca dan Telusuri Kode
```python
def hitung_diskon(total, persen):
    return total - (total * persen / 100)


print(hitung_diskon(100000, 10))
```
Output:
```text
90000.0
```
Sebelum membuat test, tentukan aturan fungsi. Misalnya total tidak boleh negatif dan diskon harus berada di antara 0 sampai 100. Test harus memeriksa hasil biasa sekaligus batas aturan.

### 5. Rancang Solusi
Laboratorium akan menguji fungsi `hitung_total(harga, jumlah)`:
1. Harga dan jumlah harus berupa bilangan bulat nonnegatif.
2. Total adalah harga dikalikan jumlah.
3. Harga atau jumlah nol diperbolehkan.
4. Nilai negatif harus menghasilkan `ValueError`.
5. Test normal, batas nol, dan input tidak valid.
6. Setelah semua test lulus, rapikan nama variabel atau susunan fungsi tanpa mengubah hasil.

### 6. Praktik 1 — Menulis Test Pertama
Buat file `kalkulasi.py`:
```python
def luas_persegi(panjang_sisi):
    return panjang_sisi * panjang_sisi
```
Buat file `test_kalkulasi.py` pada folder yang sama:
```python
import unittest
from kalkulasi import luas_persegi


class TestLuasPersegi(unittest.TestCase):
    def test_sisi_empat(self):
        self.assertEqual(luas_persegi(4), 16)


if __name__ == "__main__":
    unittest.main()
```
Jalankan:
```text
python -m unittest -v
```
Hasil yang diharapkan: satu test berhasil. Pastikan kedua file berada di folder proyek yang sama.

### 7. Praktik 2 — Menguji Kasus Batas
Tambahkan test untuk sisi nol dan sisi negatif. Agar fungsi memiliki aturan jelas, perbarui `luas_persegi()`:
```python
def luas_persegi(panjang_sisi):
    if panjang_sisi < 0:
        raise ValueError("Sisi tidak boleh negatif.")
    return panjang_sisi * panjang_sisi
```
Tambahkan dua test:
```python
def test_sisi_nol(self):
    self.assertEqual(luas_persegi(0), 0)

def test_sisi_negatif_ditolak(self):
    with self.assertRaises(ValueError):
        luas_persegi(-2)
```
Test batas memeriksa nilai di tepi aturan, bukan hanya contoh yang biasa.

### 8. Praktik 3 — Membaca Kegagalan dan Refactoring
Coba ubah sementara hasil yang diharapkan dari 16 menjadi 15. Test akan gagal dan menampilkan perbandingan nilai. Kembalikan nilai yang benar setelah memahami pesannya.

Refactoring kecil:
- Sebelum: nama variabel tidak jelas dan perhitungan ditulis berulang.
- Sesudah: gunakan nama yang menjelaskan tujuan dan satu fungsi untuk satu tugas.
- Jalankan kembali seluruh test setelah refactoring.

Jangan mengubah aturan program saat refactoring. Jika perilaku memang perlu berubah, buat perubahan itu terpisah dan perbarui test dengan sengaja.

### 9. Rangkai Program Lengkap
Simpan sebagai `kalkulasi.py`:
```python
def hitung_total(harga, jumlah):
    if not isinstance(harga, int) or not isinstance(jumlah, int):
        raise ValueError("Harga dan jumlah harus bilangan bulat.")
    if harga < 0 or jumlah < 0:
        raise ValueError("Harga dan jumlah tidak boleh negatif.")

    return harga * jumlah


def buat_ringkasan(nama_barang, harga, jumlah):
    if not nama_barang.strip():
        raise ValueError("Nama barang tidak boleh kosong.")

    total = hitung_total(harga, jumlah)
    return f"{nama_barang.strip()}: {jumlah} x {harga} = {total}"


if __name__ == "__main__":
    print(buat_ringkasan("Buku Catatan", 12000, 3))
```
Simpan sebagai `test_kalkulasi.py`:
```python
import unittest
from kalkulasi import hitung_total, buat_ringkasan


class TestKalkulasi(unittest.TestCase):
    def test_total_normal(self):
        self.assertEqual(hitung_total(12000, 3), 36000)

    def test_harga_nol(self):
        self.assertEqual(hitung_total(0, 4), 0)

    def test_jumlah_nol(self):
        self.assertEqual(hitung_total(5000, 0), 0)

    def test_harga_negatif(self):
        with self.assertRaises(ValueError):
            hitung_total(-1, 2)

    def test_jumlah_negatif(self):
        with self.assertRaises(ValueError):
            hitung_total(1000, -2)

    def test_tipe_salah(self):
        with self.assertRaises(ValueError):
            hitung_total("1000", 2)

    def test_ringkasan(self):
        self.assertEqual(
            buat_ringkasan(" Buku ", 12000, 3),
            "Buku: 3 x 12000 = 36000"
        )

    def test_nama_kosong(self):
        with self.assertRaises(ValueError):
            buat_ringkasan("   ", 1000, 1)


if __name__ == "__main__":
    unittest.main()
```
Jalankan dari folder proyek:
```text
python -m unittest -v
```
Jika semua benar, delapan test lulus. Baris `if __name__ == "__main__":` mencegah contoh cetak ringkasan berjalan saat modul diimpor oleh file test.

### 10. Uji Program
- Harga 12.000 dan jumlah 3 menghasilkan 36.000.
- Harga nol menghasilkan total nol.
- Jumlah nol menghasilkan total nol.
- Harga atau jumlah negatif ditolak.
- Harga berupa teks ditolak.
- Nama barang kosong atau spasi ditolak.
- Jalankan seluruh test sebelum dan sesudah refactoring.

**Kriteria berhasil:** semua test yang ditulis lulus; test yang sengaja dibuat salah gagal dengan pesan yang dapat dibaca; refactoring tidak mengubah hasil.

### 11. Debugging
- `FAIL`: test berjalan tetapi hasil aktual tidak sesuai harapan.
- `ERROR`: test berhenti karena exception yang tidak ditangani oleh test.
- `ModuleNotFoundError`: pastikan file modul berada di folder proyek dan nama import benar.
- `Ran 0 tests`: periksa nama file dan method test; method harus diawali `test_`.
- Setelah memperbaiki kode, jalankan kembali seluruh test, bukan hanya test yang sebelumnya gagal.

### 12. Rangkuman dan Siap Kirim
- Test memeriksa perilaku yang diharapkan.
- `unittest.TestCase` menjadi tempat mengelompokkan test.
- `assertEqual()` membandingkan nilai.
- `assertRaises()` memeriksa apakah exception yang diharapkan muncul.
- Kasus batas membantu menemukan masalah yang tidak terlihat pada input biasa.
- Refactoring merapikan kode tanpa mengubah perilaku.
- Jalankan ulang test setelah perubahan.

Checklist:
- [ ] Aku dapat menulis test sederhana.
- [ ] Aku dapat menguji nilai normal dan batas.
- [ ] Aku dapat membaca hasil FAIL dan ERROR.
- [ ] Aku memahami refactoring dan tidak mengubah perilaku saat merapikan kode.

## Project Brief
- **title:** Laboratorium Uji Program
- **description:** Buat fungsi perhitungan total barang dan serangkaian unit test untuk memeriksa hasil normal, nilai batas, serta input yang tidak valid.
- **instructions:** Pisahkan fungsi ke kalkulasi.py dan test ke test_kalkulasi.py. Gunakan unittest. Uji total normal, harga/jumlah nol, nilai negatif, tipe salah, nama kosong, dan ringkasan. Jalankan test sebelum dan sesudah refactoring.
- **referenceUrl:** ""

## Proyek utama — Laboratorium Uji Program
Bangun dua file pada satu folder proyek: `kalkulasi.py` berisi fungsi dan `test_kalkulasi.py` berisi delapan test. Jalankan `python -m unittest -v`.

**Skenario uji:** normal, harga nol, jumlah nol, nilai negatif, tipe salah, nama kosong, ringkasan, dan pengulangan test setelah refactoring.
**Kriteria keberhasilan:** delapan test lulus; satu test yang sengaja diubah harus gagal; kode dapat dirapikan lalu kembali lulus tanpa mengubah perilaku.
**Troubleshooting:** periksa nama file, folder kerja, nama method test, import, dan pesan assertion.

## Bonus Mission (opsional)
Tambahkan fungsi `hitung_rata_rata(total_nilai)` yang menerima list angka. Kembalikan 0 untuk list kosong. Buat minimal tiga test: list berisi beberapa angka, satu angka, dan list kosong. Pratinjau: gunakan `assertAlmostEqual()` untuk membandingkan hasil desimal karena angka pecahan dapat memiliki representasi pembulatan.

## Cek Pemahaman
**Apa tujuan utama refactoring?**
- **A:** Menambah fitur baru setiap kali kode dibuka.
- **B:** Merapikan struktur kode tanpa mengubah perilaku program.

**Kunci: B.**  
**Feedback benar:** Tepat! Refactoring memperbaiki susunan kode agar lebih mudah dibaca dan dirawat, sambil menjaga perilaku yang sama.  
**Feedback salah:** Ingat, refactoring bukan menambah fitur atau mengubah hasil program.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

### Soal 1
Apa fungsi unit test?
- A. Memeriksa bagian kecil program dengan hasil yang diharapkan.
- B. Mengubah program Python menjadi aplikasi ponsel.
- C. Menghapus semua file yang tidak digunakan.
- D. Mengganti interpreter Python secara otomatis.

**Kunci: A.** Unit test memeriksa bagian kecil program, misalnya satu fungsi, terhadap perilaku yang diharapkan.

### Soal 2
Method test pada unittest umumnya harus diawali dengan nama apa agar ditemukan otomatis?
- A. run_
- B. check_
- C. verify_
- D. test_

**Kunci: D.** unittest menemukan method test berdasarkan awalan `test_`.

### Soal 3
Apa kegunaan `assertRaises(ValueError)`?
- A. Memastikan fungsi selalu mengembalikan ValueError sebagai teks.
- B. Memeriksa bahwa potongan kode memunculkan ValueError.
- C. Menghapus ValueError dari program.
- D. Mengubah ValueError menjadi angka nol.

**Kunci: B.** Assertion tersebut lulus jika kode di dalamnya memunculkan exception yang disebutkan.

### Soal 4
Sebuah test menunjukkan hasil aktual 12, padahal hasil yang diharapkan 15. Apa arti FAIL tersebut?
- A. Semua test lain pasti salah.
- B. Python tidak dapat menjalankan fungsi.
- C. Hasil fungsi tidak sesuai dengan nilai yang diharapkan test.
- D. File test otomatis terhapus.

**Kunci: C.** FAIL menunjukkan assertion berjalan tetapi perbandingan hasilnya tidak sesuai.

### Soal 5
Apa tindakan yang tepat setelah refactoring?
- A. Menghapus semua test lama.
- B. Menganggap kode pasti benar karena terlihat lebih rapi.
- C. Mengubah semua hasil yang diharapkan agar test lulus.
- D. Menjalankan kembali test untuk memastikan perilaku tetap sama.

**Kunci: D.** Test dijalankan kembali untuk memeriksa bahwa refactoring tidak mengubah perilaku program.

---

# Topik 16 — Capstone: Pengelola Perpustakaan Mini

## Hasil belajar
Siswa mampu menggabungkan struktur data, fungsi, modul, exception, JSON, OOP, dan pengujian dalam aplikasi teks lokal yang mengelola katalog serta peminjaman buku fiktif.

## 12 learning nodes

### 1. Misi Proyek
Buat Pengelola Perpustakaan Mini. Pengguna dapat melihat katalog, menambahkan buku, meminjam buku, mengembalikan buku, dan menyimpan data agar tetap tersedia saat program dibuka kembali.

### 2. Kenali Konsep
Capstone adalah proyek akhir yang menggabungkan beberapa kemampuan dari topik sebelumnya.
- Dictionary menyimpan data satu buku.
- List menyimpan banyak buku.
- Class `Perpustakaan` mengelola kumpulan buku.
- Method melakukan tindakan seperti menambah dan meminjam.
- JSON menyimpan data ke file lokal.
- Exception membantu menangani file rusak dan tindakan yang tidak valid.
- Unit test memeriksa aturan utama program.

Semua data buku dan peminjam pada latihan ini bersifat fiktif.

### 3. Kenali Sintaks
Bentuk satu record buku dapat berupa dictionary:
```python
buku = {
    "id": 1,
    "judul": "Petualangan Sains",
    "tersedia": True
}
```
Ubah dictionary menjadi JSON menggunakan `json.dump()`:
```python
import json

with open("katalog.json", "w", encoding="utf-8") as file:
    json.dump([buku], file, ensure_ascii=False, indent=2)
```
File dibuat pada folder kerja proyek. Jangan gunakan nama file pribadi.

### 4. Baca dan Telusuri Kode
```python
import json

with open("katalog.json", "r", encoding="utf-8") as file:
    data_buku = json.load(file)

for buku in data_buku:
    status = "Tersedia" if buku["tersedia"] else "Dipinjam"
    print(buku["judul"], "-", status)
```
Program membaca list dictionary dan menampilkan judul serta status. File JSON harus memiliki bentuk data yang sesuai; file yang rusak perlu ditangani dengan pesan yang membantu.

### 5. Rancang Solusi
Susun proyek menjadi dua file:
1. `perpustakaan.py`: class, aturan katalog, peminjaman, pengembalian, dan simpan/muat JSON.
2. `main.py`: menu teks dan interaksi pengguna.
3. File data `katalog.json` dibuat otomatis pada folder proyek.
4. Setiap buku memiliki ID integer, judul, dan status tersedia.
5. ID harus unik; judul tidak boleh kosong.
6. Buku yang sudah dipinjam tidak dapat dipinjam lagi.
7. Buku yang belum dipinjam tidak dapat dikembalikan.
8. Data file yang hilang memulai katalog kosong; JSON rusak atau bentuk data salah menampilkan pesan aman dan tidak menimpa file secara diam-diam.

### 6. Praktik 1 — Membuat Class Buku
```python
class Buku:
    def __init__(self, id_buku, judul, tersedia=True):
        if not isinstance(id_buku, int) or id_buku < 1:
            raise ValueError("ID harus bilangan bulat positif.")
        if not judul.strip():
            raise ValueError("Judul tidak boleh kosong.")

        self.id_buku = id_buku
        self.judul = judul.strip()
        self.tersedia = tersedia


buku = Buku(1, "Petualangan Sains")
print(buku.id_buku, buku.judul, buku.tersedia)
```
Output:
```text
1 Petualangan Sains True
```

### 7. Praktik 2 — Mengelola Katalog
```python
class Perpustakaan:
    def __init__(self):
        self.buku = []

    def tambah_buku(self, buku):
        if any(item.id_buku == buku.id_buku for item in self.buku):
            raise ValueError("ID buku sudah digunakan.")
        self.buku.append(buku)


rak = Perpustakaan()
rak.tambah_buku(Buku(1, "Petualangan Sains"))
print(len(rak.buku))
```
Output:
```text
1
```
Method `any()` memeriksa apakah ada buku dengan ID yang sama. Ini pratinjau fungsi bawaan Python untuk memeriksa kumpulan nilai.

### 8. Praktik 3 — Menyimpan dan Memuat JSON
```python
import json
from pathlib import Path


def simpan_buku(daftar_buku, lokasi):
    data = [
        {
            "id": buku.id_buku,
            "judul": buku.judul,
            "tersedia": buku.tersedia
        }
        for buku in daftar_buku
    ]
    lokasi.write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )


def muat_buku(lokasi):
    if not lokasi.exists():
        return []

    data = json.loads(lokasi.read_text(encoding="utf-8"))
    if not isinstance(data, list):
        raise ValueError("Isi file harus berupa list.")

    hasil = []
    for item in data:
        if not isinstance(item, dict):
            raise ValueError("Setiap data buku harus berupa dictionary.")
        hasil.append(Buku(item["id"], item["judul"], item["tersedia"]))
    return hasil
```
`Path` mewakili alamat file. `write_text()` dan `read_text()` memudahkan penulisan serta pembacaan teks UTF-8.

### 9. Rangkai Program Lengkap
Simpan sebagai `perpustakaan.py`:
```python
import json
from pathlib import Path


class Buku:
    def __init__(self, id_buku, judul, tersedia=True):
        if type(id_buku) is not int or id_buku < 1:
            raise ValueError("ID harus bilangan bulat positif.")
        if not isinstance(judul, str) or not judul.strip():
            raise ValueError("Judul tidak boleh kosong.")
        if type(tersedia) is not bool:
            raise ValueError("Status tersedia harus bernilai True atau False.")

        self.id_buku = id_buku
        self.judul = judul.strip()
        self.tersedia = tersedia


class Perpustakaan:
    def __init__(self, lokasi_file):
        self.lokasi_file = Path(lokasi_file)
        self.buku = []

    def tambah_buku(self, buku):
        if not isinstance(buku, Buku):
            raise ValueError("Data harus berupa object Buku.")
        if any(item.id_buku == buku.id_buku for item in self.buku):
            raise ValueError("ID buku sudah digunakan.")
        self.buku.append(buku)

    def pinjam(self, id_buku):
        buku = self.cari_buku(id_buku)
        if buku is None:
            raise ValueError("Buku tidak ditemukan.")
        if not buku.tersedia:
            raise ValueError("Buku sedang dipinjam.")
        buku.tersedia = False

    def kembalikan(self, id_buku):
        buku = self.cari_buku(id_buku)
        if buku is None:
            raise ValueError("Buku tidak ditemukan.")
        if buku.tersedia:
            raise ValueError("Buku ini belum dipinjam.")
        buku.tersedia = True

    def cari_buku(self, id_buku):
        for buku in self.buku:
            if buku.id_buku == id_buku:
                return buku
        return None

    def simpan(self):
        data = [
            {
                "id": buku.id_buku,
                "judul": buku.judul,
                "tersedia": buku.tersedia
            }
            for buku in self.buku
        ]
        teks = json.dumps(data, ensure_ascii=False, indent=2)
        self.lokasi_file.write_text(teks, encoding="utf-8")

    def muat(self):
        if not self.lokasi_file.exists():
            self.buku = []
            return

        try:
            data = json.loads(self.lokasi_file.read_text(encoding="utf-8"))
            if not isinstance(data, list):
                raise ValueError("Data katalog harus berupa list.")

            hasil = []
            for item in data:
                if not isinstance(item, dict):
                    raise ValueError("Record buku harus berupa dictionary.")
                if set(item) != {"id", "judul", "tersedia"}:
                    raise ValueError("Field data buku tidak sesuai.")
                hasil.append(Buku(item["id"], item["judul"], item["tersedia"]))

            id_buku = [buku.id_buku for buku in hasil]
            if len(id_buku) != len(set(id_buku)):
                raise ValueError("Ditemukan ID buku yang duplikat.")

            self.buku = hasil
        except (json.JSONDecodeError, UnicodeDecodeError, OSError, KeyError, TypeError, ValueError) as error:
            raise ValueError(f"File katalog tidak dapat digunakan: {error}") from error


def tampilkan_katalog(rak):
    print("\n=== Katalog Perpustakaan ===")
    if not rak.buku:
        print("Belum ada buku.")
        return

    for buku in rak.buku:
        status = "Tersedia" if buku.tersedia else "Sedang dipinjam"
        print(f"{buku.id_buku}. {buku.judul} — {status}")


def jalankan_menu(rak):
    while True:
        print("\n1. Lihat katalog")
        print("2. Tambah buku")
        print("3. Pinjam buku")
        print("4. Kembalikan buku")
        print("5. Simpan dan keluar")
        pilihan = input("Pilih menu: ").strip()

        try:
            if pilihan == "1":
                tampilkan_katalog(rak)
            elif pilihan == "2":
                id_buku = int(input("ID buku: "))
                judul = input("Judul buku: ")
                rak.tambah_buku(Buku(id_buku, judul))
                print("Buku berhasil ditambahkan.")
            elif pilihan == "3":
                id_buku = int(input("ID buku yang dipinjam: "))
                rak.pinjam(id_buku)
                print("Peminjaman berhasil.")
            elif pilihan == "4":
                id_buku = int(input("ID buku yang dikembalikan: "))
                rak.kembalikan(id_buku)
                print("Pengembalian berhasil.")
            elif pilihan == "5":
                rak.simpan()
                print("Data tersimpan. Sampai jumpa!")
                break
            else:
                print("Pilihan tidak tersedia.")
        except ValueError as error:
            print("Belum berhasil:", error)


def main():
    rak = Perpustakaan("katalog.json")
    try:
        rak.muat()
    except ValueError as error:
        print(error)
        print("Periksa file katalog. Data lama tidak ditimpa.")
        return

    jalankan_menu(rak)


if __name__ == "__main__":
    main()
```
Contoh sesi:
```text
1. Lihat katalog
2. Tambah buku
3. Pinjam buku
4. Kembalikan buku
5. Simpan dan keluar
Pilih menu: 2
ID buku: 1
Judul buku: Petualangan Sains
Buku berhasil ditambahkan.
Pilih menu: 3
ID buku yang dipinjam: 1
Peminjaman berhasil.
Pilih menu: 1
=== Katalog Perpustakaan ===
1. Petualangan Sains — Sedang dipinjam
Pilih menu: 5
Data tersimpan. Sampai jumpa!
```
Saat dijalankan kembali, pilih menu 1 untuk memastikan status buku tetap tersimpan.

### 10. Uji Program
- Jalankan pada folder proyek baru tanpa file JSON: katalog dimulai kosong.
- Tambahkan dua buku dengan ID berbeda.
- Coba ID duplikat dan judul kosong: ditolak.
- Pinjam buku tersedia: status berubah menjadi dipinjam.
- Pinjam buku yang sama lagi: ditolak.
- Kembalikan buku yang sedang dipinjam: status menjadi tersedia.
- Kembalikan buku yang sudah tersedia: ditolak.
- Simpan, tutup, jalankan kembali: data tetap ada.
- Uji file JSON rusak dan bentuk data salah pada salinan file latihan; program memberi pesan dan tidak menimpa file.

**Kriteria berhasil:** katalog dapat dikelola, aturan peminjaman konsisten, data valid bertahan setelah program dibuka ulang, dan file rusak tidak ditimpa otomatis.

### 11. Debugging
- `ValueError` saat menambah: periksa ID, judul, tipe data, dan ID duplikat.
- Buku tidak ditemukan: pastikan ID yang dimasukkan ada di katalog.
- Status tidak tersimpan: pastikan menu simpan dan keluar dipilih.
- File tidak ditemukan: program memulai katalog kosong; periksa folder kerja untuk mengetahui lokasi file.
- JSON rusak: gunakan salinan file latihan yang valid untuk memulai ulang. Jangan menghapus atau menimpa file pribadi.
- `ModuleNotFoundError`: jalankan `main.py` dari folder proyek yang berisi `perpustakaan.py`.

### 12. Rangkuman dan Siap Kirim
- Dictionary mewakili satu record buku dan list menyimpan banyak record.
- Class Buku mewakili satu buku; class Perpustakaan mengelola katalog.
- Method menegakkan aturan tambah, pinjam, dan kembali.
- JSON menyimpan data di file lokal.
- Exception membuat kegagalan dapat disampaikan dengan jelas.
- Pemisahan modul membuat kode lebih mudah dirawat.
- Test otomatis dapat memeriksa aturan penting sebelum aplikasi digunakan.

Checklist:
- [ ] Aku dapat menambah dan melihat buku.
- [ ] Aku dapat meminjam dan mengembalikan buku sesuai aturan.
- [ ] Aku dapat menyimpan serta memuat katalog JSON.
- [ ] Aku dapat menangani file atau input yang bermasalah.
- [ ] Aku memahami bagian-bagian utama program capstone.

## Project Brief
- **title:** Pengelola Perpustakaan Mini
- **description:** Buat aplikasi teks untuk mengelola katalog buku fiktif, meminjamkan dan mengembalikan buku, serta menyimpan status katalog ke file JSON lokal.
- **instructions:** Pisahkan class dan logika ke perpustakaan.py serta menu ke main.py. Gunakan list/dictionary, class Buku dan Perpustakaan, fungsi/method, exception, pathlib, dan JSON. Terapkan ID unik, judul tidak kosong, aturan pinjam/kembali, serta penanganan file hilang/rusak. Uji data bertahan setelah program dijalankan ulang.
- **referenceUrl:** ""

## Proyek utama — Pengelola Perpustakaan Mini
Buat dua file `perpustakaan.py` dan `main.py`. Jalankan aplikasi dari folder proyek yang memiliki file data latihan sendiri. Mulai dengan katalog kosong, tambah minimal dua buku fiktif, pinjam dan kembalikan buku, lalu simpan dan jalankan ulang.

**Skenario uji:** file hilang; katalog kosong; dua buku; ID duplikat; judul kosong; pinjam valid; pinjam ulang; kembali valid; kembali saat sudah tersedia; simpan/muat ulang; JSON rusak; bentuk record salah.
**Kriteria keberhasilan:** aturan katalog konsisten, data tersimpan, dan file rusak tidak ditimpa otomatis.
**Troubleshooting:** cek folder kerja, nama modul, format JSON, ID, dan status buku.

## Bonus Mission (opsional)
Tambahkan pencarian judul tanpa membedakan huruf besar/kecil dan menu untuk menampilkan hanya buku yang tersedia. Pratinjau: gunakan `casefold()` untuk perbandingan teks yang lebih baik pada berbagai huruf; metode ini serupa dengan `lower()`, tetapi dirancang khusus untuk pencocokan tanpa membedakan kapitalisasi.

## Cek Pemahaman
**Mengapa aplikasi menyimpan katalog ke JSON?**
- **A:** Agar data katalog dapat dibaca kembali saat program dijalankan lagi.
- **B:** Agar Python tidak perlu menggunakan class.

**Kunci: A.**  
**Feedback benar:** Tepat! JSON menyimpan data terstruktur ke file sehingga program dapat memuatnya kembali pada sesi berikutnya.  
**Feedback salah:** Ingat, tujuan penyimpanan adalah menjaga data tetap tersedia setelah program ditutup.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

### Soal 1
Apa peran file JSON pada capstone?
- A. Menjalankan seluruh menu tanpa Python.
- B. Menggantikan class dan method.
- C. Menyimpan data katalog agar dapat dimuat kembali.
- D. Menguji setiap fungsi secara otomatis.

**Kunci: C.** JSON menyimpan data terstruktur ke file sehingga katalog dapat dibaca pada sesi berikutnya.

### Soal 2
Mengapa ID buku perlu dibuat unik?
- A. Agar semua judul buku sama.
- B. Agar satu buku dapat ditemukan tanpa tertukar dengan buku lain.
- C. Agar file JSON selalu berisi satu record.
- D. Agar status buku tidak perlu disimpan.

**Kunci: B.** ID unik menjadi penanda setiap record buku.

### Soal 3
Apa yang sebaiknya dilakukan ketika file JSON rusak?
- A. Menganggap semua buku tersedia.
- B. Menimpa file dengan katalog kosong tanpa pemberitahuan.
- C. Menghapus seluruh folder proyek.
- D. Menampilkan pesan kesalahan dan menjaga file lama agar tidak tertimpa diam-diam.

**Kunci: D.** Data yang rusak perlu ditangani dengan aman; jangan mengganti data lama secara diam-diam.

### Soal 4
Apa manfaat memisahkan logika katalog dan menu ke dua modul?
- A. Membuat kode lebih mudah dipahami, diuji, dan dirawat.
- B. Membuat program tidak lagi membutuhkan fungsi.
- C. Menghilangkan kebutuhan validasi.
- D. Membuat JSON berubah menjadi CSV.

**Kunci: A.** Pemisahan modul memberi tanggung jawab yang lebih jelas pada setiap file.

### Soal 5
Kapan buku boleh dipinjam menurut aturan proyek?
- A. Saat ID buku belum pernah dibuat.
- B. Saat judul buku kosong.
- C. Saat buku ditemukan dan statusnya tersedia.
- D. Saat file JSON tidak dapat dibaca.

**Kunci: C.** Buku harus ada di katalog dan masih tersedia agar dapat dipinjam.

---

## Catatan QA Batch 08

- Jumlah topik: 2 (Topik 15–16).
- Learning nodes: 24 (12 per topik).
- Project Brief: 2, masing-masing tepat empat field.
- Proyek utama: 2.
- Bonus Mission: 2.
- Cek Pemahaman: 2, masing-masing dua opsi A/B.
- Refleksi: 2, masing-masing tiga prompt standar.
- Formal Quiz: 10 soal.
- Kunci Topik 15: C-D-A-B-C.
- Kunci Topik 16: D-A-B-C-D.
- Runtime: belum dinyatakan PASS. Jalankan test proyek utama dan capstone pada interpreter yang versinya dicatat; catat pula keterbatasan skenario.
- Audit editorial, seluruh snippet, seluruh jalur, dan kompatibilitas lintas versi Python masih terbuka.
