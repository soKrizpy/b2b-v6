# Python Advance — Batch 04 (Topik 07–08)

**Sasaran:** SMA · Python 3.12+ · standard library only. Kode Python teks biasa; output terpisah.

# Topik 07 — Rekursi dan Pemecahan Masalah

## Project Brief
- **title:** Penjelajah Struktur Folder Simulasi
- **description:** Telusuri struktur folder buatan program secara rekursif untuk menghitung berkas dan subfolder.
- **instructions:** Gunakan struktur dictionary/list bersarang sebagai simulasi folder. Buat solusi rekursif dengan base case yang jelas, lalu bandingkan dengan pendekatan iteratif. Batasi kedalaman untuk menjaga proses tetap terkendali.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Struktur bersarang sering memiliki pola yang berulang. Rekursi menyelesaikan masalah dengan memanggil fungsi yang sama pada bagian masalah yang lebih kecil.

### 2. Kenali Konsep
Fungsi rekursif membutuhkan base case agar berhenti dan recursive case agar bergerak menuju base case. Tanpa base case yang tercapai, fungsi dapat terus memanggil dirinya sampai batas rekursi Python.

### 3. Kenali Sintaks
```python
def hitung_mundur(n):
    if n <= 0:
        print("Mulai!")
        return
    print(n)
    hitung_mundur(n - 1)

hitung_mundur(3)
```

Output:
```text
3
2
1
Mulai!
```

Setiap pemanggilan menggunakan nilai yang lebih dekat ke base case.

### 4. Baca dan Telusuri Kode
```python
def jumlah_bersarang(data):
    total = 0
    for item in data:
        if isinstance(item, list):
            total += jumlah_bersarang(item)
        else:
            total += item
    return total

print(jumlah_bersarang([2, [3, 4], [5, [6]]]))
```

Output:
```text
20
```

Setiap list menjadi submasalah. Untuk proyek nyata, tipe data masukan harus divalidasi agar hanya angka atau list bersarang yang diterima.

### 5. Rancang Solusi
Representasikan folder sebagai dictionary: nilai berupa list berisi nama file atau dictionary subfolder. Fungsi menerima satu folder, menghitung file langsung, lalu memanggil dirinya untuk setiap subfolder. Tentukan perilaku untuk folder kosong.

### 6. Praktik 1 — Base Case
Buat fungsi rekursif yang menghitung jumlah item dari 1 sampai n. Tentukan hasil untuk n <= 0 dan pastikan pemanggilan berikutnya mendekati base case.

### 7. Praktik 2 — Struktur Bersarang
Buat fungsi yang menghitung jumlah file pada struktur list/dictionary sederhana. Uji struktur kosong, satu tingkat, dan beberapa tingkat.

### 8. Praktik 3 — Batas Kedalaman
Tambahkan parameter kedalaman dan batas maksimum. Jika batas tercapai, hentikan penelusuran dan kembalikan indikator yang jelas. Jelaskan bahwa batas tersebut adalah kebijakan aplikasi, bukan pengganti desain base case.

### 9. Rangkai Program Lengkap
```python
struktur = {
    "root": [
        "README.txt",
        {"materi": ["bab1.txt", "bab2.txt"]},
        {"latihan": ["soal1.py", {"arsip": ["lama.txt"]}]},
    ]
}

def hitung_file(folder, kedalaman=0, batas=10):
    if kedalaman > batas:
        raise ValueError("Struktur terlalu dalam")

    total = 0
    for item in folder:
        if isinstance(item, str):
            total += 1
        elif isinstance(item, dict):
            for isi in item.values():
                total += hitung_file(isi, kedalaman + 1, batas)
        else:
            raise TypeError("Isi folder harus berupa teks atau subfolder")
    return total

print("Jumlah file:", hitung_file(struktur["root"]))
```

Output:
```text
Jumlah file: 5
```

Struktur ini adalah simulasi dalam memori, bukan penjelajah file sungguhan. Program menolak tipe data yang tidak dikenali.

### 10. Uji Program
Uji folder kosong, hanya file, satu subfolder, beberapa subfolder, tipe data tidak valid, dan kedalaman di atas batas. Bandingkan hasil fungsi rekursif dengan implementasi iteratif pada data kecil.

### 11. Debugging
**Gejala:** rekursi tidak berhenti.  
**Penyebab:** base case hilang atau nilai tidak bergerak ke arah base case.  
**Perbaikan:** tentukan base case dan buktikan setiap pemanggilan mengurangi ukuran masalah.

**Gejala:** `RecursionError`.  
**Penyebab:** kedalaman pemanggilan terlalu besar atau terdapat siklus data.  
**Perbaikan:** validasi struktur, gunakan batas, atau pilih solusi iteratif untuk struktur sangat dalam.

### 12. Rangkuman dan Siap Kirim
Serahkan struktur simulasi, fungsi rekursif, batas kedalaman, dan perbandingan hasil dengan pendekatan iteratif. Jelaskan trade-off keterbacaan dan kedalaman pemanggilan.

## Bonus Mission
Buat fungsi rekursif untuk mencari nama file tertentu dalam struktur simulasi dan mengembalikan jalur logisnya. Jika tidak ditemukan, kembalikan `None`.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Base case dan recursive case.
- **B:** Import dan export.

**Kunci: A.** Base case menghentikan proses, sedangkan recursive case memecah masalah dan mendekatkannya ke kondisi berhenti.

**Feedback benar:** Tepat! Base case menghentikan proses, sedangkan recursive case memecah masalah dan mendekatkannya ke kondisi berhenti.

**Feedback salah:** Belum tepat. Base case menghentikan proses, sedangkan recursive case memecah masalah dan mendekatkannya ke kondisi berhenti.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa tujuan base case?  
   A. Mengimpor fungsi dari modul lain.  
   B. Menghentikan pemanggilan rekursif pada kondisi tertentu.  
   C. Mengubah list menjadi dictionary.  
   D. Menambah kedalaman tanpa batas.  
   **Kunci: B.** Tanpa base case yang tercapai, pemanggilan dapat terus berlanjut.

2. Apa yang harus terjadi pada recursive case yang dirancang baik?  
   A. Selalu memanggil fungsi dengan input yang sama.  
   B. Menghapus base case.  
   C. Memanggil fungsi secara paralel.  
   D. Mengurangi atau menyederhanakan masalah menuju base case.  
   **Kunci: D.** Setiap langkah harus membuat kemajuan menuju kondisi berhenti.

3. Kapan pendekatan iteratif patut dipertimbangkan?  
   A. Saat struktur sangat dalam atau rekursi berisiko mencapai batas kedalaman.  
   B. Saat fungsi memiliki nama panjang.  
   C. Saat semua data berupa string.  
   D. Saat program hanya memiliki satu fungsi.  
   **Kunci: A.** Loop dapat menghindari banyak pemanggilan bertumpuk pada struktur dalam.

4. Apa penyebab umum `RecursionError`?  
   A. File tidak memiliki ekstensi.  
   B. Set memiliki data unik.  
   C. Kedalaman pemanggilan rekursif melampaui batas.  
   D. Fungsi menggunakan return.  
   **Kunci: C.** Python membatasi kedalaman rekursi untuk melindungi proses.

5. Mengapa struktur input bersarang perlu divalidasi?  
   A. Agar nama fungsi otomatis berubah.  
   B. Agar print tidak mengeluarkan newline.  
   C. Agar semua data menjadi global.  
   D. Agar fungsi hanya memproses bentuk data yang memang didukung.  
   **Kunci: D.** Validasi mencegah tipe yang tidak diharapkan merusak asumsi algoritma.

---

# Topik 08 — Kompleksitas Algoritma dan Struktur Data

## Project Brief
- **title:** Pengatur Prioritas Tugas
- **description:** Buat antrean tugas sederhana yang memilih tugas berprioritas tertinggi menggunakan struktur data yang sesuai.
- **instructions:** Bandingkan list biasa dengan heap dari modul `heapq`. Jelaskan konsep kompleksitas Big-O secara intuitif dan gunakan urutan stabil untuk tugas dengan prioritas sama.
- **referenceUrl:**

## 12 Learning Nodes

### 1. Misi Proyek
Dua program dapat menghasilkan jawaban yang sama tetapi membutuhkan jumlah langkah yang berbeda. Kita akan belajar menilai pertumbuhan kerja algoritma dan memilih struktur data.

### 2. Kenali Konsep
Big-O menggambarkan bagaimana kebutuhan kerja bertumbuh saat ukuran input membesar. Ini bukan hitungan detik yang pasti. Contoh: pencarian linear dapat memeriksa hingga n item, sedangkan binary search pada data terurut membagi ruang pencarian kira-kira menjadi dua setiap langkah.

### 3. Kenali Sintaks
```python
import heapq

tugas = []
heapq.heappush(tugas, (2, "Siapkan poster"))
heapq.heappush(tugas, (1, "Periksa jadwal"))
print(heapq.heappop(tugas))
```

Output:
```text
(1, 'Periksa jadwal')
```

Heap Python adalah min-heap: tuple dengan nilai prioritas lebih kecil keluar lebih dahulu. Untuk prioritas angka yang lebih besar harus didahulukan, ubah representasi prioritas dengan hati-hati.

### 4. Baca dan Telusuri Kode
```python
angka = [8, 3, 5, 1]
print(3 in angka)
print(3 in {8, 3, 5, 1})
```

Output:
```text
True
True
```

Keduanya menghasilkan jawaban sama. Secara rata-rata, membership set berbasis hash biasanya mendekati O(1), sedangkan pencarian list O(n). Kinerja nyata dipengaruhi ukuran, pola data, dan operasi lain.

### 5. Rancang Solusi
Tugas memiliki prioritas dan nomor urut masuk. Gunakan tuple `(prioritas, nomor_urut, judul)` agar prioritas sama tetap stabil. Pilih prioritas 1 sebagai paling penting dan dokumentasikan aturan tersebut.

### 6. Praktik 1 — Perbandingan Membership
Uji membership pada list dan set. Jelaskan mengapa set cocok untuk pemeriksaan keanggotaan berulang, tetapi tidak menggantikan list ketika urutan dan duplikasi dibutuhkan.

### 7. Praktik 2 — Stack dan Queue
Gunakan list sebagai stack dengan append/pop di akhir. Untuk antrean FIFO, pelajari `collections.deque` dan operasi append/popleft.

### 8. Praktik 3 — Heap
Masukkan beberapa tugas ke heap dengan nomor urut unik. Ambil tugas satu per satu dan pastikan prioritas lebih kecil diproses lebih dahulu.

### 9. Rangkai Program Lengkap
```python
import heapq
from itertools import count

nomor = count()
antrean = []

def tambah_tugas(prioritas, judul):
    if not isinstance(prioritas, int) or prioritas < 1:
        raise ValueError("Prioritas harus integer positif")
    heapq.heappush(antrean, (prioritas, next(nomor), judul))

def ambil_tugas():
    if not antrean:
        return None
    return heapq.heappop(antrean)[2]

tambah_tugas(2, "Buat ilustrasi")
tambah_tugas(1, "Periksa tenggat")
tambah_tugas(1, "Kirim rancangan")

while (tugas := ambil_tugas()) is not None:
    print(tugas)
```

Output:
```text
Periksa tenggat
Kirim rancangan
Buat ilustrasi
```

Nomor urut unik menjaga urutan masuk ketika prioritas sama dan mencegah Python membandingkan judul sebagai penentu urutan.

### 10. Uji Program
Uji antrean kosong, satu tugas, prioritas sama, prioritas tidak valid, dan banyak tugas. Bandingkan urutan hasil dengan aturan prioritas. Ukur kinerja hanya dengan data dan metode yang dijelaskan.

### 11. Debugging
**Gejala:** tugas dengan prioritas sama menyebabkan perbandingan objek gagal.  
**Penyebab:** tuple heap mencoba membandingkan elemen berikutnya yang tidak dapat dibandingkan.  
**Perbaikan:** tambahkan nomor urut unik sebelum payload.

**Gejala:** tugas penting justru keluar belakangan.  
**Penyebab:** asumsi min-heap dan aturan prioritas tertukar.  
**Perbaikan:** dokumentasikan bahwa angka lebih kecil berarti lebih penting, atau balik nilai secara konsisten.

### 12. Rangkuman dan Siap Kirim
Sertakan perbandingan list/set, contoh stack/queue, heap prioritas, serta tabel kecil operasi dan kompleksitas perkiraan. Hindari klaim Big-O sebagai jaminan durasi.

## Bonus Mission
Buat pembanding sederhana yang memasukkan 1.000 tugas ke list lalu mengurutkannya, dan ke heap lalu mengambil semuanya. Gunakan `timeit` hanya sebagai eksperimen lokal; jangan simpulkan satu hasil berlaku untuk semua perangkat.

## Cek Pemahaman

**## Cek Pemahaman**

- **A:** Min-heap menggunakan `heapq`.
- **B:** String biasa.

**Kunci: A.** Min-heap menyediakan akses efisien ke elemen terkecil.

**Feedback benar:** Tepat! Min-heap menyediakan akses efisien ke elemen terkecil.

**Feedback salah:** Belum tepat. Min-heap menyediakan akses efisien ke elemen terkecil.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz
1. Apa gambaran umum kompleksitas pencarian linear pada n item?  
   A. O(n)  
   B. O(1) selalu  
   C. O(log n) selalu  
   D. O(n²) selalu  
   **Kunci: A.** Dalam kasus terburuk, setiap item dapat perlu diperiksa.

2. Struktur apa yang paling sesuai untuk pemeriksaan membership berulang tanpa kebutuhan urutan?  
   A. String panjang  
   B. Set  
   C. File teks  
   D. Stack saja  
   **Kunci: B.** Set berbasis hash umumnya menyediakan pemeriksaan membership rata-rata yang efisien.

3. Operasi `popleft()` tersedia pada struktur apa?  
   A. Dataclass  
   B. Heap  
   C. `collections.deque`  
   D. Dictionary view  
   **Kunci: C.** Deque mendukung penambahan dan pengambilan dari kedua ujung.

4. Bagaimana perilaku `heapq` standar Python?  
   A. Max-heap otomatis.  
   B. Mengurutkan semua item setiap kali ditambah.  
   C. Menghapus duplikasi.  
   D. Min-heap, elemen terkecil berada di posisi teratas.  
   **Kunci: D.** heapq menggunakan konvensi min-heap.

5. Mengapa nomor urut unik ditambahkan pada tuple heap?  
   A. Agar prioritas berubah otomatis.  
   B. Untuk menjaga kestabilan urutan prioritas sama dan menghindari perbandingan payload.  
   C. Agar heap menjadi dictionary.  
   D. Agar semua tugas berjalan bersamaan.  
   **Kunci: B.** Nomor urut memecahkan seri secara deterministik.

---

## Catatan QA Batch 04
- 2 topik; 24 learning nodes.
- 2 Project Brief, proyek utama, Bonus Mission, Cek A/B, refleksi.
- 10 Formal Quiz; kunci batch ini A/B/C/D = 3/3/2/2.
- Kunci kumulatif Batch 01–04 = A/B/C/D 9/12/11/8.
- Belum ada klaim runtime PASS.
