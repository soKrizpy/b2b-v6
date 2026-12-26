# Python Intermediate — Materi Lengkap, Batch 02 (Topik 03–04)

**Status:** Draft; review editorial dan semantik Topik 03–04 lulus. Pemeriksaan teknis/runtime menyeluruh masih terbuka.
**Sasaran:** SMP kelas 7–9. **Baseline:** Python 3.12+, standard library saja.
**Prasyarat:** Python Beginner atau kompetensi setara, serta Topik 01–02 Intermediate.
**Batas:** Kurikulum dan materi; tidak membuat atau mengintegrasikan editor/runtime Bits2Bytes.

---

# Topik 03 — Tuple: Data Berurutan yang Tetap

## Hasil belajar
Siswa dapat membuat tuple, membaca item berdasarkan indeks, melakukan unpacking, mengenali tuple satu item, dan memilih tuple ketika sekumpulan nilai sebaiknya dipertahankan tetap.

## 12 learning nodes

### 1. Misi Proyek
Buat **Peta Koordinat Jelajah**. Program menyimpan koordinat beberapa tempat rekaan sebagai pasangan nilai yang tidak perlu diubah, lalu menampilkan nama tempat dan posisinya.

### 2. Kenali Konsep
Tuple adalah struktur data untuk menyimpan beberapa nilai dalam satu urutan. Tuple mirip list, tetapi item di dalam tuple tidak dapat diganti, ditambah, atau dihapus setelah tuple dibuat.

Bayangkan satu titik peta yang memiliki koordinat X dan Y. Kedua angka itu sebaiknya dibaca sebagai satu pasangan.

Gunakan tuple ketika urutan nilai penting dan isi pasangan tersebut memang ingin dijaga tetap.

### 3. Kenali Sintaks
Tuple biasanya ditulis dengan tanda kurung. Item dipisahkan dengan koma.

~~~python
koordinat = (4, 7)

print(koordinat[0])
print(koordinat[1])
print(len(koordinat))
~~~

Output:
~~~text
4
7
2
~~~

Indeks dimulai dari 0. Jadi item pertama ada pada indeks 0.

### 4. Baca dan Telusuri Kode
Kita dapat memberi nama terpisah pada setiap item tuple dengan **unpacking**.

~~~python
titik = (6, 3)
posisi_x, posisi_y = titik

print("X:", posisi_x)
print("Y:", posisi_y)
~~~

Output:
~~~text
X: 6
Y: 3
~~~

Jumlah variabel di sebelah kiri harus sesuai dengan jumlah item yang dibongkar. Jika tidak cocok, Python akan memberi ValueError.

### 5. Rancang Solusi
Peta jelajah memiliki tiga titik rekaan:
1. Gerbang: (2, 5)
2. Taman: (6, 3)
3. Menara: (8, 9)

Rancang program:
- Simpan setiap pasangan koordinat dalam tuple.
- Ambil X dan Y dengan unpacking.
- Tampilkan nama tempat dan koordinatnya.
- Jangan mencoba mengganti item tuple.

Tuple satu item memiliki aturan khusus: koma tetap diperlukan.

~~~python
kode_pos = ("Z",)
print(type(kode_pos))
~~~

Output:
~~~text
<class 'tuple'>
~~~

Tanpa koma, tanda kurung hanya mengelompokkan nilai, bukan membuat tuple.

### 6. Praktik 1 — Buat dan baca tuple
~~~python
titik_awal = (3, 8)

print("X:", titik_awal[0])
print("Y:", titik_awal[1])
~~~

Output:
~~~text
X: 3
Y: 8
~~~

Ubah kedua angka dan pastikan indeks 0 tetap mengambil item pertama.

### 7. Praktik 2 — Lakukan unpacking
~~~python
ukuran_papan = (12, 9)
lebar, tinggi = ukuran_papan

print(f"Lebar: {lebar}")
print(f"Tinggi: {tinggi}")
~~~

Output:
~~~text
Lebar: 12
Tinggi: 9
~~~

Coba tukar urutan variabel di sebelah kiri. Amati bahwa nilai juga berpindah mengikuti urutannya.

### 8. Praktik 3 — Bandingkan tuple dan list
~~~python
daftar_tugas = ["gambar", "uji"]
koordinat = (4, 7)

daftar_tugas.append("selesai")
print(daftar_tugas)
print(koordinat)
~~~

Output:
~~~text
['gambar', 'uji', 'selesai']
(4, 7)
~~~

List cocok untuk kumpulan yang perlu diubah. Tuple cocok untuk kumpulan berurutan yang isinya dijaga tetap.

### 9. Rangkai Program Lengkap
~~~python
print("=== PETA KOORDINAT JELAJAH ===")

gerbang = (2, 5)
taman = (6, 3)
menara = (8, 9)

nama_tempat = ["Gerbang", "Taman", "Menara"]
daftar_koordinat = [gerbang, taman, menara]

for nama, titik in zip(nama_tempat, daftar_koordinat):
    posisi_x, posisi_y = titik
    print(f"{nama}: X={posisi_x}, Y={posisi_y}")
~~~

Output:
~~~text
=== PETA KOORDINAT JELAJAH ===
Gerbang: X=2, Y=5
Taman: X=6, Y=3
Menara: X=8, Y=9
~~~

Pratinjau konsep: zip() memasangkan item dari beberapa urutan berdasarkan posisinya. Untuk contoh ini, nama tempat pertama dipasangkan dengan koordinat pertama, dan seterusnya.

### 10. Uji Program
| Uji | Koordinat | Hasil yang diharapkan |
|---|---|---|
| 1 | (2, 5) | X=2, Y=5 |
| 2 | (0, 0) | X=0, Y=0 |
| 3 | (10, 4) | X=10, Y=4 |

Pastikan setiap pasangan tetap berurutan dan hasil unpacking tidak tertukar.

### 11. Debugging
- **IndexError:** indeks yang diminta tidak tersedia. Periksa jumlah item dan indeks yang digunakan.
- **ValueError saat unpacking:** jumlah variabel tidak sama dengan jumlah item tuple.
- **TypeError saat mencoba mengubah item:** tuple tidak mendukung perubahan item berdasarkan indeks. Buat tuple baru jika memang membutuhkan pasangan baru.
- **Tuple satu item terbaca sebagai tipe lain:** pastikan ada koma setelah item, misalnya ("A",).

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat membuat tuple.
- [ ] Aku dapat membaca item menggunakan indeks.
- [ ] Aku dapat melakukan unpacking dengan jumlah variabel yang sesuai.
- [ ] Aku memahami tuple satu item membutuhkan koma.
- [ ] Aku dapat memilih tuple untuk data berurutan yang perlu dijaga tetap.

Jelaskan satu contoh data yang lebih cocok disimpan sebagai tuple daripada list.

## Project Brief
- **title:** Peta Koordinat Jelajah
- **description:** Program yang menyimpan pasangan koordinat tempat rekaan menggunakan tuple dan menampilkannya melalui unpacking.
- **instructions:** Buat sedikitnya tiga tuple koordinat. Pasangkan dengan nama tempat rekaan, lakukan unpacking untuk memperoleh X dan Y, lalu tampilkan hasilnya. Uji koordinat nol dan koordinat dengan angka berbeda.
- **referenceUrl:** ""

## Proyek utama — Peta Koordinat Jelajah
Kode lengkap:
~~~python
print("=== PETA KOORDINAT JELAJAH ===")

gerbang = (2, 5)
taman = (6, 3)
menara = (8, 9)

nama_tempat = ["Gerbang", "Taman", "Menara"]
daftar_koordinat = [gerbang, taman, menara]

for nama, titik in zip(nama_tempat, daftar_koordinat):
    posisi_x, posisi_y = titik
    print(f"{nama}: X={posisi_x}, Y={posisi_y}")
~~~

Contoh output:
~~~text
=== PETA KOORDINAT JELAJAH ===
Gerbang: X=2, Y=5
Taman: X=6, Y=3
Menara: X=8, Y=9
~~~

**Skenario uji:** gunakan koordinat contoh; ganti satu koordinat dengan (0, 0); tambahkan satu tempat dan satu tuple koordinat baru.
**Kriteria keberhasilan:** pasangan koordinat disimpan sebagai tuple, unpacking menghasilkan nilai X/Y yang benar, dan setiap nama tampil bersama koordinat pasangannya.
**Troubleshooting:** periksa urutan item tuple, jumlah variabel unpacking, dan jumlah nama/koordinat yang dipasangkan.

## Bonus Mission (opsional)
Tambahkan titik tujuan baru. Hitung dan tampilkan jarak langkah sederhana dari titik awal dengan rumus |X tujuan − X awal| + |Y tujuan − Y awal|. Gunakan nilai koordinat rekaan dan jelaskan bahwa ini adalah jarak pada jalur kotak-kotak, bukan jarak garis lurus.

## Cek Pemahaman
**Pertanyaan:** Apa yang paling tepat menggambarkan tuple?
- **A:** Kumpulan nilai berurutan yang itemnya tidak dapat diubah setelah dibuat
- **B:** Kumpulan nilai yang selalu diurutkan otomatis

**Kunci: A.** **Feedback benar:** Tepat! Tuple menjaga urutan item dan tidak mendukung perubahan item setelah dibuat. **Feedback salah:** Tuple tidak mengurutkan nilai otomatis; ciri pentingnya adalah urutan tetap dan item tidak dapat diubah.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

**1. Apa hasil dari kode berikut?**
~~~python
titik = (5, 8)
print(titik[1])
~~~
- A. 5
- B. (5, 8)
- C. 8
- D. 1
**Kunci C.** Indeks dimulai dari 0, sehingga titik[1] mengambil item kedua, yaitu 8.

**2. Perhatikan kode berikut.**
~~~python
ukuran = (10, 6)
lebar, tinggi = ukuran
~~~
Apa nilai variabel tinggi?
- A. 10
- B. 2
- C. (10, 6)
- D. 6
**Kunci D.** Unpacking memasangkan item pertama ke lebar dan item kedua ke tinggi.

**3. Mengapa tuple cocok untuk pasangan koordinat yang ingin dijaga tetap?**
- A. Item tuple tidak dapat diganti setelah tuple dibuat
- B. Tuple mengurutkan angka secara otomatis
- C. Tuple selalu berisi tepat dua angka
- D. Tuple dapat menyimpan data tanpa batas
**Kunci A.** Tuple mempertahankan urutan dan tidak mendukung perubahan item berdasarkan indeks.

**4. Bentuk tuple yang benar untuk menyimpan satu item teks adalah...**
- A. ("Bintang")
- B. ("Bintang",)
- C. ["Bintang"]
- D. {"Bintang"}
**Kunci B.** Koma setelah item menandai bahwa nilai tersebut adalah tuple satu item.

**5. Apa yang terjadi jika tiga item tuple dibongkar ke dalam dua variabel?**
- A. Python menghapus item ketiga
- B. Python menggabungkan dua item pertama
- C. Python memberi ValueError karena jumlah variabel tidak cocok
- D. Python otomatis membuat variabel ketiga
**Kunci C.** Unpacking membutuhkan jumlah target yang cocok dengan jumlah item, kecuali memakai pola khusus yang belum menjadi fokus materi ini.

---

# Topik 04 — Set: Mengelola Data Unik

## Hasil belajar
Siswa dapat membuat set, menghilangkan duplikasi, menambahkan dan menghapus anggota, memeriksa keanggotaan, serta menggunakan union, intersection, dan difference untuk membandingkan kumpulan data.

## 12 learning nodes

### 1. Misi Proyek
Buat **Pencocok Minat Klub**. Dua kelompok siswa fiktif memiliki daftar kegiatan yang disukai. Program mencari minat yang sama, minat gabungan, dan minat yang hanya muncul pada kelompok pertama.

### 2. Kenali Konsep
Set adalah kumpulan item unik. Jika data yang sama dimasukkan lebih dari sekali, set hanya menyimpan satu kemunculan.

Set tidak menjamin urutan tampilan seperti list. Karena itu, jangan mengandalkan posisi indeks untuk mengambil item dari set.

Set cocok untuk mencari anggota yang sama, menggabungkan kumpulan tanpa duplikasi, dan memeriksa apakah suatu nilai termasuk dalam kumpulan.

### 3. Kenali Sintaks
Set dapat dibuat menggunakan kurung kurawal dengan item dipisahkan koma, atau fungsi set().

~~~python
minat = {"robotik", "musik", "robotik", "menggambar"}

print(minat)
print(len(minat))
~~~

Output:
~~~text
{'robotik', 'musik', 'menggambar'}
3
~~~

Urutan item yang ditampilkan dapat berbeda. Hal pentingnya: "robotik" hanya dihitung satu kali.

Set kosong harus dibuat dengan set(), bukan {}. Bentuk {} membuat dictionary kosong.

### 4. Baca dan Telusuri Kode
Operator in memeriksa apakah sebuah item ada di dalam set. Metode add() menambahkan item, sedangkan discard() menghapus item jika tersedia.

~~~python
minat = {"robotik", "musik"}

minat.add("sains")
minat.discard("musik")

print("sains" in minat)
print("musik" in minat)
print(len(minat))
~~~

Output:
~~~text
True
False
2
~~~

discard() tidak menimbulkan KeyError jika item yang ingin dihapus tidak ada.

### 5. Rancang Solusi
Dua kelompok memiliki minat berikut:
- Kelompok A: robotik, musik, sains.
- Kelompok B: musik, menggambar, sains.

Kita ingin memperoleh:
1. Minat gabungan kedua kelompok dengan union().
2. Minat yang sama dengan intersection().
3. Minat khusus kelompok A dengan difference().

Rencanakan hasilnya sebelum menulis kode. Ingat bahwa set menyimpan item unik dan tidak menjanjikan urutan tertentu.

### 6. Praktik 1 — Hapus duplikasi
~~~python
warna = {"biru", "hijau", "biru", "kuning"}
print(len(warna))
~~~

Output:
~~~text
3
~~~

Ada empat nilai yang ditulis, tetapi hanya tiga nilai unik.

### 7. Praktik 2 — Cari anggota yang sama
~~~python
kelompok_a = {"robotik", "musik", "sains"}
kelompok_b = {"musik", "menggambar", "sains"}

minat_bersama = kelompok_a.intersection(kelompok_b)
print(minat_bersama)
~~~

Output berisi "musik" dan "sains". Urutan tampilnya dapat berbeda.

### 8. Praktik 3 — Bandingkan kumpulan
~~~python
kelompok_a = {"robotik", "musik", "sains"}
kelompok_b = {"musik", "menggambar", "sains"}

gabungan = kelompok_a.union(kelompok_b)
khusus_a = kelompok_a.difference(kelompok_b)

print(len(gabungan))
print(khusus_a)
~~~

Output:
~~~text
4
{'robotik'}
~~~

union() menggabungkan semua item unik. difference() menghasilkan item yang ada di set sebelah kiri tetapi tidak ada di set sebelah kanan.

### 9. Rangkai Program Lengkap
~~~python
print("=== PENCOCOK MINAT KLUB ===")

kelompok_a = {"robotik", "musik", "sains"}
kelompok_b = {"musik", "menggambar", "sains"}

gabungan = kelompok_a.union(kelompok_b)
bersama = kelompok_a.intersection(kelompok_b)
khusus_a = kelompok_a.difference(kelompok_b)
khusus_b = kelompok_b.difference(kelompok_a)

print("Jumlah semua minat unik:", len(gabungan))
print("Minat yang sama:", sorted(bersama))
print("Minat khusus kelompok A:", sorted(khusus_a))
print("Minat khusus kelompok B:", sorted(khusus_b))

if "robotik" in bersama:
    print("Kedua kelompok sama-sama menyukai robotik.")
else:
    print("Belum ada minat robotik yang sama.")
~~~

Output:
~~~text
=== PENCOCOK MINAT KLUB ===
Jumlah semua minat unik: 4
Minat yang sama: ['musik', 'sains']
Minat khusus kelompok A: ['robotik']
Minat khusus kelompok B: ['menggambar']
Belum ada minat robotik yang sama.
~~~

sorted() menghasilkan list baru dengan item terurut agar output mudah dibaca dan konsisten. Set aslinya tetap tidak memiliki urutan yang dijanjikan.

### 10. Uji Program
| Uji | Kelompok A | Kelompok B | Minat sama |
|---|---|---|---|
| 1 | robotik, musik | musik, sains | musik |
| 2 | membaca, sains | menggambar, musik | Tidak ada |
| 3 | robotik, robotik, musik | musik, robotik | robotik dan musik |

Pastikan duplikasi tidak menambah jumlah anggota set dan hasil intersection sesuai.

### 11. Debugging
- **Jumlah anggota lebih kecil dari jumlah data awal:** set menghapus duplikasi secara otomatis; ini perilaku yang diharapkan.
- **Urutan output berubah:** set tidak menjamin urutan. Gunakan sorted() jika membutuhkan tampilan terurut.
- **TypeError saat membuat set:** item set harus berupa nilai yang dapat di-hash; list tidak dapat langsung menjadi item set.
- **KeyError saat menghapus item:** gunakan discard() jika item mungkin tidak ada. remove() memberi KeyError jika item tidak ditemukan.
- **Set kosong salah dibuat:** gunakan set(), bukan {}.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku dapat membuat set dan memahami bahwa itemnya unik.
- [ ] Aku dapat memeriksa anggota dengan in.
- [ ] Aku dapat menambah dan menghapus anggota dengan add() dan discard().
- [ ] Aku dapat menggabungkan set dengan union().
- [ ] Aku dapat mencari irisan dengan intersection() dan selisih dengan difference().
- [ ] Aku memahami bahwa set tidak menjanjikan urutan item.

Jelaskan perbedaan hasil union() dan intersection() dengan contoh sederhana.

## Project Brief
- **title:** Pencocok Minat Klub
- **description:** Program yang membandingkan minat dua kelompok fiktif untuk menemukan minat gabungan, minat bersama, dan minat khusus setiap kelompok.
- **instructions:** Buat dua set minat. Gunakan union(), intersection(), dan difference() untuk membandingkan isinya. Tampilkan jumlah minat unik dan hasil perbandingan dengan urutan yang mudah dibaca. Uji data duplikat dan kondisi tanpa minat yang sama.
- **referenceUrl:** ""

## Proyek utama — Pencocok Minat Klub
Kode lengkap:
~~~python
print("=== PENCOCOK MINAT KLUB ===")

kelompok_a = {"robotik", "musik", "sains"}
kelompok_b = {"musik", "menggambar", "sains"}

gabungan = kelompok_a.union(kelompok_b)
bersama = kelompok_a.intersection(kelompok_b)
khusus_a = kelompok_a.difference(kelompok_b)
khusus_b = kelompok_b.difference(kelompok_a)

print("Jumlah semua minat unik:", len(gabungan))
print("Minat yang sama:", sorted(bersama))
print("Minat khusus kelompok A:", sorted(khusus_a))
print("Minat khusus kelompok B:", sorted(khusus_b))

if "robotik" in bersama:
    print("Kedua kelompok sama-sama menyukai robotik.")
else:
    print("Belum ada minat robotik yang sama.")
~~~

Contoh output:
~~~text
=== PENCOCOK MINAT KLUB ===
Jumlah semua minat unik: 4
Minat yang sama: ['musik', 'sains']
Minat khusus kelompok A: ['robotik']
Minat khusus kelompok B: ['menggambar']
Belum ada minat robotik yang sama.
~~~

**Skenario uji:** kedua kelompok memiliki minat sama; tidak ada minat yang sama; ada item duplikat pada data awal; ubah minat sehingga robotik menjadi minat bersama.
**Kriteria keberhasilan:** duplikasi dihitung satu kali, union/intersection/difference menghasilkan anggota yang tepat, dan pemeriksaan keanggotaan memberi pesan yang sesuai.
**Troubleshooting:** ingat bahwa set tidak berurutan; gunakan sorted() hanya untuk tampilan. Periksa urutan operand pada difference() karena hasil A − B berbeda dari B − A.

## Bonus Mission (opsional)
Tambahkan kelompok C. Tampilkan minat yang disukai ketiga kelompok sekaligus dengan intersection() bertingkat. Pastikan hasil tetap benar ketika satu kelompok tidak memiliki minat yang sama dengan kelompok lain.

## Cek Pemahaman
**Pertanyaan:** Operasi set yang menghasilkan item yang muncul pada kedua set adalah...
- **A:** union()
- **B:** intersection()

**Kunci: B.** **Feedback benar:** Benar! intersection() mencari item yang sama-sama terdapat pada set yang dibandingkan. **Feedback salah:** union() menggabungkan item unik, sedangkan difference() mencari item yang hanya ada di sisi kiri.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

**1. Apa yang terjadi ketika nilai yang sama dimasukkan dua kali ke dalam set?**
- A. Set menyimpannya dua kali
- B. Set mengubahnya menjadi tuple
- C. Python selalu menghasilkan error
- D. Set hanya menyimpan satu item unik
**Kunci D.** Set menyimpan item unik, sehingga nilai duplikat tidak menambah jumlah anggota.

**2. Metode apa yang menambahkan satu item ke dalam set?**
- A. add()
- B. append()
- C. insert()
- D. extend()
**Kunci A.** add() adalah metode set untuk menambahkan satu item. append() merupakan metode list.

**3. Apa hasil dari A.intersection(B)?**
- A. Semua item dari A dan B tanpa duplikasi
- B. Item yang ada di A dan juga di B
- C. Item yang hanya ada di A
- D. Item yang tidak ada pada keduanya
**Kunci B.** intersection() menghasilkan irisan, yaitu item yang menjadi anggota kedua set.

**4. Mengapa sorted(minat) dapat membantu saat menampilkan isi set?**
- A. Mengubah set asli menjadi tuple
- B. Menghapus semua item yang sama
- C. Menghasilkan list dengan urutan terurut untuk tampilan
- D. Menambahkan item baru ke set
**Kunci C.** sorted() menghasilkan list baru yang terurut, sehingga tampilan lebih konsisten.

**5. Bentuk yang benar untuk membuat set kosong adalah...**
- A. {}
- B. []
- C. ()
- D. set()
**Kunci D.** {} membuat dictionary kosong. set() membuat set kosong.
