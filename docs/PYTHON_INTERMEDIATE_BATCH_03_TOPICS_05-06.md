# Python Intermediate — Materi Lengkap, Batch 03 (Topik 05–06)

**Status:** Draft materi; audit editorial, struktural, dan runtime batch masih perlu dituntaskan.
**Sasaran:** SMP kelas 7–9. **Baseline:** Python 3.12+, standard library saja.
**Prasyarat:** Python Beginner atau kompetensi setara, serta Topik 01–04 Intermediate.
**Batas:** Kurikulum dan materi; tidak membuat atau mengintegrasikan editor/runtime Bits2Bytes.

---

# Topik 05 — Dictionary: Data dengan Pasangan Kunci dan Nilai

## Hasil belajar
Siswa dapat membuat dictionary, membaca nilai melalui key, menambah dan memperbarui pasangan key-value, menghapus data dengan aman, menelusuri isinya, serta memilih dictionary untuk data yang memiliki label.

## 12 learning nodes

### 1. Misi Proyek
Buat **Katalog Peralatan** untuk klub fiktif. Setiap peralatan memiliki kode, nama, dan jumlah. Program menampilkan katalog, memperbarui stok, menambahkan item, dan menghapus item yang tidak lagi tersedia.

### 2. Kenali Konsep
Dictionary menyimpan data sebagai pasangan **key** dan **value**. Key berfungsi seperti label untuk menemukan value. Contohnya, key "nama" dapat menunjuk ke value "Mikrofon".

Berbeda dari list yang biasa diakses memakai indeks angka, dictionary diakses menggunakan key. Key harus unik. Value boleh berupa teks, angka, list, atau tipe data lain.

Gunakan dictionary ketika setiap nilai memiliki nama/label yang jelas.

### 3. Kenali Sintaks
Dictionary ditulis dengan kurung kurawal. Pisahkan key dan value dengan titik dua.

~~~python
peralatan = {
    "nama": "Mikrofon",
    "jumlah": 4
}

print(peralatan["nama"])
print(peralatan["jumlah"])
~~~

Output:
~~~text
Mikrofon
4
~~~

### 4. Baca dan Telusuri Kode
Gunakan key untuk memperbarui value. Jika key belum ada, assignment akan menambahkan pasangan baru.

~~~python
stok = {"pensil": 8, "penghapus": 5}
stok["pensil"] = 10
stok["penggaris"] = 3

print(stok)
~~~

Output:
~~~text
{'pensil': 10, 'penghapus': 5, 'penggaris': 3}
~~~

Mengakses key yang tidak tersedia dengan tanda kurung siku akan menimbulkan KeyError. Metode get() dapat memberi nilai cadangan agar program tetap berjalan.

~~~python
print(stok.get("spidol", 0))
~~~

Output:
~~~text
0
~~~

### 5. Rancang Solusi
Katalog klub menyimpan kode barang sebagai key dan dictionary kecil sebagai value.

~~~python
katalog = {
    "A01": {"nama": "Mikrofon", "jumlah": 4},
    "A02": {"nama": "Kabel", "jumlah": 7}
}

print(katalog["A01"]["nama"])
~~~

Output:
~~~text
Mikrofon
~~~

Rencanakan fitur:
- Tampilkan semua kode dan nama peralatan.
- Tambahkan jumlah stok pada kode yang sudah ada.
- Tambahkan peralatan baru dengan kode unik.
- Hapus item hanya jika kodenya tersedia.

### 6. Praktik 1 — Buat dan baca dictionary
~~~python
profil_klub = {
    "klub": "Klub Sains",
    "anggota": 12,
    "aktif": True
}

print(profil_klub["klub"])
print(profil_klub["anggota"])
~~~

Output:
~~~text
Klub Sains
12
~~~

Tambahkan satu key baru bernama "ruang" dan baca kembali nilainya.

### 7. Praktik 2 — Perbarui dan tambahkan data
~~~python
stok = {"buku": 6, "map": 9}

stok["buku"] = 8
stok["spidol"] = 5

print(stok)
~~~

Output:
~~~text
{'buku': 8, 'map': 9, 'spidol': 5}
~~~

Perhatikan: assignment pada key yang sudah ada memperbarui value; assignment pada key baru menambah pasangan.

### 8. Praktik 3 — Gunakan get() dan hapus data
~~~python
jadwal = {"Senin": "Sains", "Rabu": "Robotik"}

print(jadwal.get("Jumat", "Belum ada jadwal"))
jadwal.pop("Rabu", None)

print(jadwal)
~~~

Output:
~~~text
Belum ada jadwal
{'Senin': 'Sains'}
~~~

Argumen kedua pada pop() menjadi nilai cadangan jika key tidak ditemukan. Dengan begitu, penghapusan key yang tidak ada tidak menghentikan program.

### 9. Rangkai Program Lengkap
~~~python
print("=== KATALOG PERALATAN KLUB ===")

katalog = {
    "A01": {"nama": "Mikrofon", "jumlah": 4},
    "A02": {"nama": "Kabel", "jumlah": 7},
    "A03": {"nama": "Tripod", "jumlah": 2}
}

print("Daftar awal:")
for kode, data in katalog.items():
    print(f"{kode} - {data['nama']}: {data['jumlah']}")

kode_update = "A01"
tambahan = 2

if kode_update in katalog:
    katalog[kode_update]["jumlah"] += tambahan

kode_baru = "A04"
if kode_baru not in katalog:
    katalog[kode_baru] = {"nama": "Lampu", "jumlah": 3}

print("\nKatalog setelah diperbarui:")
for kode, data in katalog.items():
    print(f"{kode} - {data['nama']}: {data['jumlah']}")

kode_hapus = "A02"
if kode_hapus in katalog:
    del katalog[kode_hapus]

print("\nJumlah item tersisa:", len(katalog))
~~~

Output:
~~~text
=== KATALOG PERALATAN KLUB ===
Daftar awal:
A01 - Mikrofon: 4
A02 - Kabel: 7
A03 - Tripod: 2

Katalog setelah diperbarui:
A01 - Mikrofon: 6
A02 - Kabel: 7
A03 - Tripod: 2
A04 - Lampu: 3

Jumlah item tersisa: 3
~~~

Metode items() menghasilkan pasangan key dan value agar keduanya dapat dipakai saat perulangan. Urutan tampilan mengikuti urutan penambahan key pada Python modern, tetapi jangan memakai posisi sebagai pengganti key.

### 10. Uji Program
| Uji | Tindakan | Hasil yang diharapkan |
|---|---|---|
| 1 | Baca A01 | Nama Mikrofon |
| 2 | Tambah stok A01 sebanyak 2 | Jumlah menjadi 6 |
| 3 | Tambah kode A04 | Item Lampu tersimpan |
| 4 | Hapus A02 | A02 tidak lagi ada |
| 5 | Baca key yang tidak tersedia dengan get() | Nilai cadangan ditampilkan |

### 11. Debugging
- **KeyError:** key yang diminta tidak tersedia. Periksa ejaan atau gunakan get() bila key memang boleh tidak ada.
- **Key tertimpa:** key dictionary harus unik. Key yang sama akan menunjuk pada satu value terakhir.
- **TypeError:** pastikan key berupa tipe yang dapat digunakan sebagai key, misalnya teks atau angka.
- **Data bersarang:** periksa setiap tingkat kurung siku, misalnya katalog["A01"]["nama"].

### 12. Rangkuman dan Siap Kirim
- [ ] Aku memahami pasangan key dan value.
- [ ] Aku dapat membaca dan memperbarui value melalui key.
- [ ] Aku dapat menambahkan pasangan baru.
- [ ] Aku dapat memeriksa key dan menggunakan get().
- [ ] Aku dapat menelusuri dictionary dengan items().
- [ ] Aku dapat menghapus data dengan aman.

Sebutkan satu contoh data di sekolah atau klub yang lebih mudah dicari menggunakan key daripada indeks angka.

## Project Brief
- **title:** Katalog Peralatan
- **description:** Program katalog peralatan klub fiktif yang menyimpan kode barang sebagai key serta nama dan jumlah sebagai value.
- **instructions:** Buat sedikitnya tiga barang. Tampilkan katalog, perbarui jumlah salah satu barang, tambahkan satu kode baru, dan hapus satu kode yang tersedia. Uji pembacaan kode yang tidak ada dengan get() atau pemeriksaan keanggotaan.
- **referenceUrl:** ""

## Proyek utama — Katalog Peralatan
Kode lengkap:
~~~python
print("=== KATALOG PERALATAN KLUB ===")

katalog = {
    "A01": {"nama": "Mikrofon", "jumlah": 4},
    "A02": {"nama": "Kabel", "jumlah": 7},
    "A03": {"nama": "Tripod", "jumlah": 2}
}

for kode, data in katalog.items():
    print(f"{kode} - {data['nama']}: {data['jumlah']}")

kode_update = "A01"
tambahan = 2
if kode_update in katalog:
    katalog[kode_update]["jumlah"] += tambahan

kode_baru = "A04"
if kode_baru not in katalog:
    katalog[kode_baru] = {"nama": "Lampu", "jumlah": 3}

kode_hapus = "A02"
if kode_hapus in katalog:
    del katalog[kode_hapus]

print("\nKatalog akhir:")
for kode, data in katalog.items():
    print(f"{kode} - {data['nama']}: {data['jumlah']}")
~~~

Contoh output:
~~~text
=== KATALOG PERALATAN KLUB ===
A01 - Mikrofon: 4
A02 - Kabel: 7
A03 - Tripod: 2

Katalog akhir:
A01 - Mikrofon: 6
A03 - Tripod: 2
A04 - Lampu: 3
~~~

**Skenario uji:** baca kode yang tersedia; baca kode tidak dikenal; perbarui jumlah; tambahkan kode baru; coba menambahkan kode yang sudah ada; hapus kode yang ada dan kode yang tidak ada.
**Kriteria keberhasilan:** key unik, nama/jumlah tersimpan pada value, pembaruan tidak membuat duplikasi kode, dan penghapusan hanya dilakukan pada kode yang tersedia.
**Troubleshooting:** periksa ejaan key, struktur dictionary bersarang, tipe jumlah, dan pemeriksaan keanggotaan sebelum operasi.

## Bonus Mission (opsional)
Tambahkan fitur pencarian berdasarkan nama barang. Telusuri pasangan dengan items(), bandingkan nama tanpa membedakan huruf besar/kecil menggunakan lower(), lalu tampilkan kode yang cocok. Pratinjau: lower() mengubah teks menjadi huruf kecil agar perbandingan seperti "KABEL" dan "Kabel" lebih mudah.

## Cek Pemahaman
**Pertanyaan:** Apa fungsi key pada dictionary?
- **A:** Menentukan urutan otomatis semua value
- **B:** Menjadi label untuk menemukan value yang terkait

**Kunci: B.** **Feedback benar:** Tepat! Key adalah label yang digunakan untuk mengakses value. **Feedback salah:** Dictionary tidak dicari dengan urutan posisi; gunakan key untuk menemukan value yang sesuai.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

**1. Apa hasil dari kode berikut?**
~~~python
barang = {"nama": "Buku", "jumlah": 5}
print(barang["jumlah"])
~~~
- A. 5
- B. "jumlah"
- C. "Buku"
- D. 2
**Kunci A.** Key "jumlah" menunjuk pada value 5.

**2. Apa yang terjadi setelah kode berikut dijalankan?**
~~~python
stok = {"pensil": 4}
stok["pensil"] = 7
~~~
- A. Dictionary memiliki dua key "pensil"
- B. Value pensil tetap 4
- C. Value pensil diperbarui menjadi 7
- D. Key pensil dihapus
**Kunci C.** Assignment ke key yang sudah ada mengganti value sebelumnya.

**3. Apa hasil dari kode berikut?**
~~~python
jadwal = {"Selasa": "Robotik"}
print(jadwal.get("Kamis", "Kosong"))
~~~
- A. KeyError
- B. Kosong
- C. Kamis
- D. Robotik
**Kunci B.** get() mengembalikan nilai cadangan ketika key tidak ditemukan.

**4. Metode apa yang tepat untuk menelusuri key dan value sekaligus?**
- A. values()
- B. keys()
- C. append()
- D. items()
**Kunci D.** items() memberikan pasangan key dan value untuk setiap entri.

**5. Mengapa kode sebaiknya memeriksa keberadaan key sebelum menghapusnya dengan del?**
- A. Agar value otomatis diurutkan
- B. Agar dictionary berubah menjadi list
- C. Agar penghapusan key yang tidak ada tidak menimbulkan KeyError
- D. Agar semua key menjadi angka
**Kunci C.** del pada key yang tidak tersedia menimbulkan KeyError; pemeriksaan keanggotaan mencegahnya.

---

# Topik 06 — Struktur Data Bersarang

## Hasil belajar
Siswa dapat membaca dan mengelola list of dictionaries, mengambil nilai dari beberapa tingkat struktur, menelusuri record, mencari data, memperbarui data yang cocok, dan menghitung ringkasan sederhana.

## 12 learning nodes

### 1. Misi Proyek
Buat **Papan Skor Liga Mini** untuk tim fiktif. Setiap tim memiliki nama, jumlah menang, dan jumlah poin. Program menampilkan semua tim, mencari tim tertentu, memperbarui skor, dan menentukan poin tertinggi.

### 2. Kenali Konsep
Struktur data bersarang berarti satu struktur data disimpan di dalam struktur data lain. Contohnya, list dapat berisi beberapa dictionary. Pola ini disebut **list of dictionaries**.

Bayangkan daftar tim. Setiap tim adalah satu record yang memiliki beberapa informasi:
- nama tim,
- jumlah menang,
- poin.

List menampung banyak record. Dictionary memberi label pada informasi dalam setiap record.

### 3. Kenali Sintaks
~~~python
tim = [
    {"nama": "Elang", "menang": 2, "poin": 6},
    {"nama": "Penyu", "menang": 1, "poin": 3}
]

print(tim[0]["nama"])
print(tim[1]["poin"])
~~~

Output:
~~~text
Elang
3
~~~

Baca dari luar ke dalam: tim[0] mengambil dictionary pertama, lalu ["nama"] mengambil value dengan key nama.

### 4. Baca dan Telusuri Kode
Gunakan perulangan untuk membaca setiap record.

~~~python
for data_tim in tim:
    print(data_tim["nama"], data_tim["poin"])
~~~

Output:
~~~text
Elang 6
Penyu 3
~~~

Variabel data_tim berisi satu dictionary pada setiap putaran. Key yang sama dapat digunakan untuk mengambil informasi dari record yang sedang diproses.

### 5. Rancang Solusi
Papan skor menyimpan tiga tim fiktif. Rancang fitur:
1. Tampilkan nama dan poin setiap tim.
2. Cari tim berdasarkan nama.
3. Tambahkan poin pada tim yang ditemukan.
4. Tentukan poin tertinggi.

Saat mencari, gunakan perulangan dan kondisi. Jangan menganggap semua nama pasti ditemukan.

~~~python
nama_dicari = "Penyu"
ditemukan = False

for data_tim in tim:
    if data_tim["nama"] == nama_dicari:
        ditemukan = True
        print("Poin:", data_tim["poin"])

if not ditemukan:
    print("Tim tidak ditemukan.")
~~~

Output:
~~~text
Poin: 3
~~~

### 6. Praktik 1 — Ambil data dari beberapa tingkat
~~~python
peserta = [
    {"nama": "Nara", "nilai": {"kuis": 85, "proyek": 90}},
    {"nama": "Bima", "nilai": {"kuis": 78, "proyek": 88}}
]

print(peserta[0]["nama"])
print(peserta[1]["nilai"]["proyek"])
~~~

Output:
~~~text
Nara
88
~~~

Coba ambil nilai kuis Nara dengan mengikuti struktur dari list ke dictionary, lalu ke dictionary nilai.

### 7. Praktik 2 — Telusuri semua record
~~~python
tim = [
    {"nama": "Elang", "menang": 2, "poin": 6},
    {"nama": "Penyu", "menang": 1, "poin": 3},
    {"nama": "Rusa", "menang": 2, "poin": 6}
]

for data_tim in tim:
    print(f"{data_tim['nama']}: {data_tim['poin']} poin")
~~~

Output:
~~~text
Elang: 6 poin
Penyu: 3 poin
Rusa: 6 poin
~~~

Tambahkan record keempat dan amati bahwa perulangan tetap menampilkan semua record tanpa menambah perintah print baru.

### 8. Praktik 3 — Cari dan perbarui record
~~~python
tim = [
    {"nama": "Elang", "menang": 2, "poin": 6},
    {"nama": "Penyu", "menang": 1, "poin": 3}
]

nama_dicari = "Penyu"

for data_tim in tim:
    if data_tim["nama"] == nama_dicari:
        data_tim["poin"] += 3

print(tim)
~~~

Output:
~~~text
[{'nama': 'Elang', 'menang': 2, 'poin': 6}, {'nama': 'Penyu', 'menang': 1, 'poin': 6}]
~~~

Dictionary yang ditemukan diperbarui langsung di dalam list. Jika tidak ada record yang cocok, tidak ada poin yang berubah.

### 9. Rangkai Program Lengkap
~~~python
print("=== PAPAN SKOR LIGA MINI ===")

tim = [
    {"nama": "Elang", "menang": 2, "poin": 6},
    {"nama": "Penyu", "menang": 1, "poin": 3},
    {"nama": "Rusa", "menang": 2, "poin": 6}
]

print("Skor awal:")
for data_tim in tim:
    print(f"{data_tim['nama']}: {data_tim['poin']} poin")

nama_dicari = "Penyu"
tambahan_poin = 3
ditemukan = False

for data_tim in tim:
    if data_tim["nama"] == nama_dicari:
        data_tim["poin"] += tambahan_poin
        data_tim["menang"] += 1
        ditemukan = True

if ditemukan:
    print(f"\nSkor {nama_dicari} berhasil diperbarui.")
else:
    print(f"\nTim {nama_dicari} tidak ditemukan.")

poin_tertinggi = 0
for data_tim in tim:
    if data_tim["poin"] > poin_tertinggi:
        poin_tertinggi = data_tim["poin"]

print("\nSkor akhir:")
for data_tim in tim:
    print(f"{data_tim['nama']}: {data_tim['poin']} poin")

print("Poin tertinggi:", poin_tertinggi)
~~~

Output:
~~~text
=== PAPAN SKOR LIGA MINI ===
Skor awal:
Elang: 6 poin
Penyu: 3 poin
Rusa: 6 poin

Skor Penyu berhasil diperbarui.

Skor akhir:
Elang: 6 poin
Penyu: 6 poin
Rusa: 6 poin
Poin tertinggi: 6
~~~

Program menggunakan dua perulangan: satu untuk memperbarui data dan satu untuk mencari nilai tertinggi. Nilai awal poin_tertinggi adalah 0 karena semua poin pada contoh tidak negatif.

### 10. Uji Program
| Uji | Kondisi | Hasil yang diharapkan |
|---|---|---|
| 1 | Tampilkan tiga tim | Semua nama dan poin tampil |
| 2 | Cari Penyu | Record ditemukan |
| 3 | Tambah 3 poin untuk Penyu | Poin Penyu menjadi 6 |
| 4 | Cari tim fiktif yang tidak ada | Pesan tidak ditemukan |
| 5 | Dua tim memiliki poin tertinggi sama | Nilai tertinggi tetap benar |

### 11. Debugging
- **IndexError:** indeks list di luar jumlah record. Periksa panjang list dan indeks.
- **KeyError:** key tidak tersedia pada dictionary. Periksa nama key di setiap record.
- **TypeError:** pastikan poin dan jumlah menang berupa angka sebelum dihitung.
- **Tidak ada perubahan:** pastikan assignment dilakukan pada dictionary yang sedang ditelusuri, bukan pada variabel yang tidak terkait.
- **Data kosong:** jangan langsung mengambil tim[0] jika list mungkin kosong; periksa apakah list berisi data terlebih dahulu.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku memahami list yang berisi beberapa dictionary.
- [ ] Aku dapat membaca data dari dua tingkat atau lebih.
- [ ] Aku dapat menelusuri setiap record dengan perulangan.
- [ ] Aku dapat mencari record berdasarkan salah satu key.
- [ ] Aku dapat memperbarui record yang cocok.
- [ ] Aku dapat menangani data yang tidak ditemukan dan list kosong.

Jelaskan mengapa list of dictionaries cocok untuk menyimpan banyak tim dengan informasi yang sama.

## Project Brief
- **title:** Papan Skor Liga Mini
- **description:** Program papan skor untuk beberapa tim fiktif menggunakan list of dictionaries.
- **instructions:** Buat minimal tiga record tim yang masing-masing memiliki nama, menang, dan poin. Tampilkan seluruh data, cari satu tim, perbarui poinnya, dan hitung poin tertinggi. Uji nama yang tidak ditemukan serta dua tim dengan poin tertinggi sama.
- **referenceUrl:** ""

## Proyek utama — Papan Skor Liga Mini
Kode lengkap:
~~~python
print("=== PAPAN SKOR LIGA MINI ===")

tim = [
    {"nama": "Elang", "menang": 2, "poin": 6},
    {"nama": "Penyu", "menang": 1, "poin": 3},
    {"nama": "Rusa", "menang": 2, "poin": 6}
]

for data_tim in tim:
    print(f"{data_tim['nama']}: {data_tim['poin']} poin")

nama_dicari = "Penyu"
ditemukan = False

for data_tim in tim:
    if data_tim["nama"] == nama_dicari:
        data_tim["poin"] += 3
        data_tim["menang"] += 1
        ditemukan = True

if not ditemukan:
    print("Tim tidak ditemukan.")

poin_tertinggi = 0
for data_tim in tim:
    if data_tim["poin"] > poin_tertinggi:
        poin_tertinggi = data_tim["poin"]

print("\nSkor akhir:")
for data_tim in tim:
    print(f"{data_tim['nama']}: {data_tim['poin']} poin")
print("Poin tertinggi:", poin_tertinggi)
~~~

Contoh output:
~~~text
=== PAPAN SKOR LIGA MINI ===
Elang: 6 poin
Penyu: 3 poin
Rusa: 6 poin

Skor akhir:
Elang: 6 poin
Penyu: 6 poin
Rusa: 6 poin
Poin tertinggi: 6
~~~

**Skenario uji:** cari tim yang tersedia; cari nama yang tidak tersedia; perbarui poin; tambahkan tim baru; gunakan list kosong; uji dua tim dengan nilai tertinggi sama.
**Kriteria keberhasilan:** setiap record memiliki key yang konsisten, pencarian memeriksa semua record, pembaruan hanya memengaruhi tim yang cocok, dan nilai tertinggi dihitung dengan benar.
**Troubleshooting:** periksa struktur kurung siku/kurawal, konsistensi key, tipe angka, serta kondisi list kosong.

## Bonus Mission (opsional)
Tambahkan ringkasan jumlah seluruh poin liga. Gunakan variabel total_poin yang dimulai dari 0, lalu tambahkan poin setiap record di dalam perulangan. Pratinjau: pola akumulasi berarti memperbarui satu variabel sedikit demi sedikit untuk mendapatkan total.

## Cek Pemahaman
**Pertanyaan:** Jika data berisi banyak tim dan setiap tim memiliki nama serta poin, struktur mana yang paling sesuai?
- **A:** Satu tuple berisi semua nama tanpa label
- **B:** Satu string panjang yang digabung dengan tanda koma

**Kunci yang benar:** Tidak ada dari opsi di atas. **Catatan editorial:** soal A/B harus memiliki tepat satu jawaban benar; gunakan versi final berikut.
- **A:** List yang berisi dictionary untuk setiap tim
- **B:** Satu dictionary yang menyimpan semua nama sebagai satu teks

**Kunci: A.** **Feedback benar:** Tepat! List menampung banyak record, sedangkan dictionary memberi label pada informasi setiap tim. **Feedback salah:** Satu teks panjang membuat data sulit dicari dan diperbarui per tim.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

**1. Perhatikan struktur berikut.**
~~~python
peserta = [{"nama": "Nara", "nilai": 90}]
print(peserta[0]["nilai"])
~~~
Apa hasilnya?
- A. Nara
- B. 90
- C. nama
- D. 0
**Kunci B.** peserta[0] mengambil dictionary pertama, lalu key nilai mengambil value 90.

**2. Apa fungsi perulangan berikut?**
~~~python
for data in daftar:
    print(data["nama"])
~~~
- A. Menghapus seluruh dictionary
- B. Mengurutkan daftar berdasarkan nama
- C. Menampilkan value dari key nama pada setiap record
- D. Mengubah list menjadi tuple
**Kunci C.** Setiap putaran mengambil satu record, lalu membaca value dengan key nama.

**3. Bagaimana cara memperbarui poin pada record yang sedang ditelusuri?**
- A. data_tim["poin"] += 2
- B. data_tim.append("poin", 2)
- C. data_tim[2] = "poin"
- D. data_tim("poin") = 2
**Kunci A.** Key poin menunjuk pada angka yang dapat ditambah dua.

**4. Mengapa program perlu memeriksa apakah list berisi data sebelum mengambil item pertama?**
- A. Agar list otomatis terurut
- B. Agar semua dictionary memiliki key baru
- C. Agar item pertama berubah menjadi dictionary
- D. Agar tidak terjadi IndexError pada list kosong
**Kunci D.** List kosong tidak memiliki item pada indeks 0.

**5. Apa hasil yang tepat jika dua tim memiliki poin tertinggi yang sama?**
- A. Program harus menghapus salah satu tim
- B. Nilai poin tertinggi tetap sama dengan nilai kedua tim tersebut
- C. Semua poin diubah menjadi nol
- D. Dictionary tidak dapat menyimpan dua tim
**Kunci B.** Menghitung nilai maksimum tidak mengharuskan nilai tertinggi hanya dimiliki satu record.

---

**Catatan audit awal Batch 03:** Struktur materi telah ditulis untuk dua topik. Pemeriksaan menyeluruh terhadap jumlah node, field brief, asesmen, distraktor, seluruh snippet, dan runtime belum ditutup. Jangan menandai batch ini FINAL atau menyatakan semua kode telah diuji sebelum audit dilakukan.
