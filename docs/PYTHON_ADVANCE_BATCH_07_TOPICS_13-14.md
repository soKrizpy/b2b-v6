# Python Advance — Batch 07 (Topik 13–14)

**Sasaran:** SMA · Python 3.12+ · standard library only. Kode Python teks biasa; output terpisah.

# Topik 13 — Pengujian Lanjutan dan Mock

## Project Brief
- **title:** Laboratorium Pengujian Aplikasi
- **description:** Buat kumpulan pengujian untuk fungsi pengolah data, termasuk kondisi batas dan dependensi yang disimulasikan.
- **instructions:** Gunakan unittest, setUp, subTest, dan unittest.mock. Pisahkan pengujian logika dari dependensi eksternal; semua contoh tetap lokal dan fiktif.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Program yang tampak berjalan belum tentu benar untuk semua kondisi. Pengujian otomatis membantu memeriksa perilaku berulang kali setelah kode berubah.

### 2. Kenali Konsep
Unit test menguji bagian kecil program. Test case yang baik memeriksa hasil normal, batas, dan input tidak valid. Mock menggantikan dependensi saat pengujian agar perilaku dapat dikendalikan tanpa memanggil layanan sungguhan.

### 3. Kenali Sintaks
```python
import unittest

def diskon(harga, persen):
    if harga < 0 or not 0 <= persen <= 100:
        raise ValueError("Input tidak valid")
    return harga - (harga * persen // 100)

class TestDiskon(unittest.TestCase):
    def test_tanpa_diskon(self):
        self.assertEqual(diskon(100, 0), 100)

if __name__ == "__main__":
    unittest.main()
```

Simpan sebagai file Python dan jalankan dengan interpreter. Test runner menampilkan ringkasan hasil.

### 4. Baca dan Telusuri Kode
```python
from unittest.mock import Mock

pembaca = Mock(return_value={"status": "siap"})
hasil = pembaca("data-demo")
print(hasil["status"])
print(pembaca.call_count)
```

Output:
```text
siap
1
```

Mock dapat mengembalikan hasil yang ditentukan dan merekam pemanggilannya.

### 5. Rancang Solusi
Tentukan perilaku yang diuji, data input, hasil yang diharapkan, dan dependensi yang perlu disimulasikan. Jangan membuat test hanya untuk meniru implementasi internal; uji perilaku yang dijanjikan fungsi.

### 6. Praktik 1 — setUp dan SubTest
Gunakan `setUp()` untuk membuat data uji baru bagi setiap test. Gunakan `subTest` untuk menguji beberapa input serupa dengan pesan kegagalan yang lebih mudah dilacak.

### 7. Praktik 2 — Mock Return Value
Ganti fungsi pembaca data dengan Mock yang mengembalikan data fiktif. Pastikan fungsi utama memproses hasil sesuai harapan.

### 8. Praktik 3 — Assert Pemanggilan
Gunakan `assert_called_once_with()` untuk memeriksa bahwa dependensi dipanggil dengan argumen yang tepat. Jangan menganggap mock membuktikan layanan eksternal sungguhan tersedia.

### 9. Rangkai Program Lengkap
```python
import unittest
from unittest.mock import Mock

def ambil_ringkasan(pembaca, kode):
    data = pembaca(kode)
    if data is None:
        return "Tidak ditemukan"
    return f"{data['nama']}: {data['jumlah']}"

class TestRingkasan(unittest.TestCase):
    def setUp(self):
        self.pembaca = Mock(return_value={"nama": "Sensor", "jumlah": 3})

    def test_data_diformat(self):
        hasil = ambil_ringkasan(self.pembaca, "AST-01")
        self.assertEqual(hasil, "Sensor: 3")
        self.pembaca.assert_called_once_with("AST-01")

    def test_data_tidak_ada(self):
        pembaca_kosong = Mock(return_value=None)
        self.assertEqual(ambil_ringkasan(pembaca_kosong, "X"), "Tidak ditemukan")

    def test_beberapa_kode(self):
        for kode in ["A", "B", "C"]:
            with self.subTest(kode=kode):
                self.assertEqual(ambil_ringkasan(self.pembaca, kode), "Sensor: 3")

if __name__ == "__main__":
    unittest.main()
```

Output ringkas test runner:
```text
Ran 3 tests
OK
```

Baris ringkasan aktual dapat berbeda sesuai versi dan cara menjalankan unittest. SubTest mengelompokkan beberapa pemeriksaan di dalam satu test method.

### 10. Uji Program
Uji hasil normal, data None, pemanggilan dependensi yang benar, dan kasus batas. Jalankan test lebih dari sekali untuk memastikan hasil tidak bergantung pada urutan atau state test sebelumnya.

### 11. Debugging
**Gejala:** test bergantung pada internet atau file sungguhan.  
**Penyebab:** dependensi tidak diisolasi.  
**Perbaikan:** injeksikan fungsi/objek dependensi dan gunakan mock untuk mengendalikan perilakunya.

**Gejala:** test lulus tetapi bug masih terjadi pada layanan eksternal.  
**Penyebab:** mock hanya meniru kontrak yang dibuat pada test.  
**Perbaikan:** pisahkan unit test dan pengujian integrasi yang memang diotorisasi pada lingkungan aman.

### 12. Rangkuman dan Siap Kirim
Serahkan test case, mock, assert pemanggilan, dan hasil test runner. Jelaskan apa yang dibuktikan unit test dan apa yang tidak dibuktikan oleh mock.

## Bonus Mission
Uji exception menggunakan `assertRaises`. Buat mock yang memunculkan exception tertentu dan pastikan aplikasi mengubahnya menjadi pesan aman tanpa membocorkan detail internal.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Bahwa kode berperilaku sesuai skenario ketika dependensi pengganti memberikan perilaku yang ditentukan.
- **B:** Bahwa layanan eksternal sungguhan pasti tersedia.

**Kunci: A.** Mock mengisolasi unit dan memungkinkan skenario terkendali; ia bukan bukti integrasi nyata.

**Feedback benar:** Tepat! Mock mengisolasi unit dan memungkinkan skenario terkendali; ia bukan bukti integrasi nyata.

**Feedback salah:** Belum tepat. Mock mengisolasi unit dan memungkinkan skenario terkendali; ia bukan bukti integrasi nyata.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa tujuan utama unit test?  
   A. Menguji bagian kecil program secara terisolasi.  
   B. Menyebarkan program ke internet.  
   C. Mengganti semua dokumentasi.  
   D. Menjamin tidak ada bug dalam semua keadaan.  
   **Kunci: A.** Unit test memeriksa perilaku bagian kecil, tetapi tidak menjamin seluruh kemungkinan bebas bug.

2. Kapan `setUp()` dipanggil pada unittest?  
   A. Hanya setelah semua test selesai.  
   B. Saat modul Python dihapus.  
   C. Sebelum setiap method test pada instance test.  
   D. Hanya ketika test gagal.  
   **Kunci: C.** setUp menyiapkan kondisi awal untuk masing-masing test method.

3. Apa kegunaan `subTest`?  
   A. Menjalankan test di komputer lain.  
   B. Mengelompokkan beberapa variasi pemeriksaan dalam satu test method.  
   C. Menghapus test yang gagal.  
   D. Membuat database sementara.  
   **Kunci: B.** subTest membantu menunjukkan variasi input yang gagal tanpa membuat method terpisah untuk tiap kasus.

4. Apa fungsi `assert_called_once_with`?  
   A. Memastikan fungsi dipanggil berkali-kali.  
   B. Memastikan hasil selalu None.  
   C. Menjalankan mock pada thread.  
   D. Memeriksa satu pemanggilan dengan argumen yang ditentukan.  
   **Kunci: D.** Assertion tersebut memeriksa jumlah dan argumen pemanggilan mock.

5. Mengapa mock tidak membuktikan integrasi sungguhan berhasil?  
   A. Mock hanya mengembalikan atau menjalankan perilaku simulasi yang ditentukan test.  
   B. Mock selalu membutuhkan internet.  
   C. Mock tidak bisa dipanggil.  
   D. Mock menghapus source code.  
   **Kunci: A.** Mock tidak berkomunikasi dengan sistem eksternal yang sebenarnya.

---

# Topik 14 — Mengukur Kinerja dan Refactoring

## Project Brief
- **title:** Optimasi Pengolah Data
- **description:** Bandingkan dua pendekatan pengolahan data dan lakukan refactoring tanpa mengubah hasil yang dijanjikan.
- **instructions:** Gunakan timeit atau cProfile untuk eksperimen lokal, ukur beberapa kali, dan tulis keterbatasan pengukuran. Refactor hanya setelah perilaku diuji.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Program yang benar dapat ditingkatkan agar lebih mudah dirawat atau lebih efisien. Kita akan belajar mengukur sebelum mengoptimasi.

### 2. Kenali Konsep
Refactoring mengubah struktur internal tanpa mengubah perilaku yang diharapkan. Profiling membantu menemukan bagian yang paling banyak menggunakan waktu. Optimasi prematur dapat menambah kompleksitas tanpa manfaat terukur.

### 3. Kenali Sintaks
```python
from timeit import timeit

waktu = timeit("sum(range(1000))", number=1000)
print(waktu > 0)
```

Output:
```text
True
```

Nilai waktu bergantung perangkat dan beban sistem. Contoh hanya memeriksa bahwa pengukuran menghasilkan durasi positif.

### 4. Baca dan Telusuri Kode
```python
def total_loop(data):
    hasil = 0
    for nilai in data:
        hasil += nilai
    return hasil

def total_bawaan(data):
    return sum(data)

data = list(range(100))
print(total_loop(data) == total_bawaan(data))
```

Output:
```text
True
```

Kesetaraan hasil perlu diperiksa sebelum membandingkan waktu.

### 5. Rancang Solusi
Pilih satu tugas, buat baseline, tulis test, ukur beberapa kali, analisis bottleneck, lalu lakukan perubahan kecil. Bandingkan hasil dan keterbacaan setelah refactoring.

### 6. Praktik 1 — timeit
Gunakan `timeit` untuk membandingkan dua fungsi yang menghasilkan hasil sama. Lakukan beberapa pengulangan dan hindari menyimpulkan dari satu angka.

### 7. Praktik 2 — cProfile
Jalankan profil pada program kecil menggunakan modul `cProfile`. Amati jumlah pemanggilan dan waktu kumulatif. Jangan memprofilkan data pribadi atau program yang tidak dipahami.

### 8. Praktik 3 — Refactoring
Pecah fungsi panjang menjadi fungsi lebih kecil dengan nama yang jelas. Jalankan test sebelum dan sesudah perubahan untuk memastikan perilaku tidak berubah.

### 9. Rangkai Program Lengkap
```python
from timeit import repeat

def kuadrat_loop(data):
    hasil = []
    for nilai in data:
        hasil.append(nilai * nilai)
    return hasil

def kuadrat_comprehension(data):
    return [nilai * nilai for nilai in data]

data = list(range(5000))
assert kuadrat_loop(data) == kuadrat_comprehension(data)

hasil_loop = repeat(lambda: kuadrat_loop(data), number=100, repeat=3)
hasil_comp = repeat(lambda: kuadrat_comprehension(data), number=100, repeat=3)

print("Hasil sama:", kuadrat_loop(data) == kuadrat_comprehension(data))
print("Pengukuran tersedia:", len(hasil_loop), len(hasil_comp))
```

Output:
```text
Hasil sama: True
Pengukuran tersedia: 3 3
```

Kode menampilkan jumlah sampel pengukuran, bukan menetapkan satu pendekatan selalu lebih cepat. Untuk membandingkan, analisis nilai median atau rentang hasil dan dokumentasikan lingkungan.

### 10. Uji Program
Uji input kosong, data besar, data berulang, dan hasil yang sama. Jalankan beberapa sampel. Pastikan pengukuran tidak memasukkan pekerjaan setup yang tidak ingin dibandingkan.

### 11. Debugging
**Gejala:** versi baru lebih cepat tetapi hasil berbeda.  
**Penyebab:** perubahan perilaku tersembunyi.  
**Perbaikan:** prioritaskan kesetaraan hasil dan test sebelum membandingkan performa.

**Gejala:** waktu berubah-ubah.  
**Penyebab:** beban perangkat, proses lain, cache, dan variasi lingkungan.  
**Perbaikan:** lakukan beberapa pengulangan dan laporkan kondisi pengukuran.

### 12. Rangkuman dan Siap Kirim
Serahkan baseline, test kesetaraan, pengukuran berulang, perubahan refactoring, dan keterbatasan. Jangan klaim optimasi hanya dari satu angka.

## Bonus Mission
Jalankan cProfile pada fungsi yang memproses list dan identifikasi fungsi dengan waktu kumulatif terbesar. Tulis satu usulan perbaikan dan ukur ulang.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Setelah ada pengukuran atau bukti bottleneck dan test menjaga perilaku.
- **B:** Sebelum memahami perilaku program.

**Kunci: A.** Ukur dan pastikan kebenaran lebih dahulu agar optimasi tepat sasaran.

**Feedback benar:** Tepat! Ukur dan pastikan kebenaran lebih dahulu agar optimasi tepat sasaran.

**Feedback salah:** Belum tepat. Ukur dan pastikan kebenaran lebih dahulu agar optimasi tepat sasaran.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa tujuan refactoring?  
   A. Mengubah perilaku program secara acak.  
   B. Menghapus semua test.  
   C. Memperbaiki struktur internal sambil mempertahankan perilaku.  
   D. Membuat program selalu berjalan paralel.  
   **Kunci: C.** Refactoring meningkatkan struktur tanpa mengubah hasil yang dijanjikan.

2. Apa kegunaan timeit?  
   A. Mengukur waktu eksekusi potongan kode secara terkontrol.  
   B. Membuat diagram class otomatis.  
   C. Menyimpan data JSON.  
   D. Menghapus file lama.  
   **Kunci: A.** timeit membantu melakukan pengukuran mikro dengan pengulangan.

3. Mengapa pengukuran perlu diulang?  
   A. Agar hasil selalu sama persis.  
   B. Agar program menjadi asynchronous.  
   C. Agar semua cache dihapus.  
   D. Untuk melihat variasi dan mengurangi ketergantungan pada satu sampel.  
   **Kunci: D.** Pengukuran berulang memberi gambaran lebih baik tentang variasi lingkungan.

4. Apa yang ditunjukkan cProfile?  
   A. Skor akademik pengguna.  
   B. Profil pemanggilan fungsi dan waktu yang terkait.  
   C. Semua bug keamanan.  
   D. Urutan alfabetis file.  
   **Kunci: B.** cProfile membantu mengidentifikasi bagian program yang banyak menghabiskan waktu.

5. Mengapa hasil harus diuji sebelum dan sesudah refactoring?  
   A. Agar nama fungsi tidak berubah.  
   B. Agar file menjadi lebih kecil.  
   C. Untuk memastikan perubahan struktur tidak mengubah perilaku.  
   D. Agar interpreter menggunakan lebih banyak memori.  
   **Kunci: C.** Test menjaga kontrak perilaku selama perubahan internal.

---

## Catatan QA Batch 07
- 2 topik; 24 learning nodes.
- 2 Project Brief, proyek utama, Bonus Mission, Cek A/B, refleksi.
- 10 Formal Quiz; kunci batch ini A/B/C/D = 3/3/2/2.
- Kunci kumulatif Batch 01–07 = A/B/C/D 18/21/17/14.
- Belum ada klaim runtime PASS.
