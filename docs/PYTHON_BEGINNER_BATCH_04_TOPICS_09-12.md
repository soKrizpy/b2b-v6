# Python Beginner — Materi Lengkap, Batch 04 (Topik 09–12)

**Status:** Authoring selesai; audit struktural lulus; seluruh listing Python telah dieksekusi pada Python 3.13.5.
**Sasaran:** Kelas 4–6 SD. **Baseline:** Python 3.12+, standard library saja.

---

# Topik 09 — Perulangan while

## Hasil belajar
Siswa menggunakan `while` untuk mengulang instruksi selama kondisi bernilai True, mengubah nilai pengendali loop, dan mencegah perulangan tanpa akhir.

## 12 learning nodes

### 1. Misi Proyek
Buat **Penghitung Langkah Petualangan**. Program menampilkan langkah dari 1 sampai 5, lalu memberi tanda bahwa petualangan selesai.

### 2. Kenali Konsep
Perulangan membuat Python menjalankan instruksi berulang kali. `while` berarti “selama”. Selama kondisinya True, blok di dalam `while` dijalankan lagi. Ketika kondisi menjadi False, Python keluar dari perulangan.

### 3. Kenali Sintaks
```python
langkah = 1

while langkah <= 3:
    print("Langkah", langkah)
    langkah = langkah + 1
```
Output:
```text
Langkah 1
Langkah 2
Langkah 3
```
Baris yang menambah `langkah` penting. Tanpanya, nilai tetap 1 dan kondisi terus True.

### 4. Baca dan Telusuri Kode
```python
hitung = 1

while hitung <= 3:
    print(hitung)
    hitung += 1

print("Selesai")
```
Telusuri perubahan nilainya:
- Putaran pertama: hitung 1, cetak 1, lalu menjadi 2.
- Putaran kedua: cetak 2, lalu menjadi 3.
- Putaran ketiga: cetak 3, lalu menjadi 4.
- Pemeriksaan berikutnya: 4 <= 3 bernilai False, jadi loop berhenti dan “Selesai” dicetak.

### 5. Rancang Solusi
Untuk menghitung lima langkah, siapkan:
1. variabel awal bernilai 1,
2. kondisi selama nilai masih maksimal 5,
3. instruksi untuk menampilkan langkah,
4. perubahan nilai agar mendekati batas berhenti.

Pastikan setiap putaran membuat kondisi bergerak menuju False.

### 6. Praktik 1 — Mengulang tiga kali
```python
putaran = 1

while putaran <= 3:
    print("Putaran", putaran)
    putaran = putaran + 1
```
Ubah batas 3 menjadi 5. Sebelum menjalankan, tebak berapa baris yang akan tampil.

### 7. Praktik 2 — Menghitung mundur
```python
sisa = 3

while sisa >= 1:
    print(sisa)
    sisa -= 1

print("Mulai!")
```
Output:
```text
3
2
1
Mulai!
```
Nilai berkurang satu setiap putaran. Ketika menjadi 0, kondisi `sisa >= 1` tidak lagi benar.

### 8. Praktik 3 — Mengumpulkan poin
```python
poin = 0

while poin < 6:
    poin += 2
    print("Poin sekarang:", poin)
```
Output:
```text
Poin sekarang: 2
Poin sekarang: 4
Poin sekarang: 6
```
Coba ubah penambahan menjadi 1. Bandingkan jumlah putarannya.

### 9. Rangkai Program Lengkap
```python
langkah = 1
jumlah_langkah = 5

print("=== PETUALANGAN DIMULAI ===")
while langkah <= jumlah_langkah:
    print("Langkah ke-", langkah)
    langkah += 1

print("Petualangan selesai!")
```
Output:
```text
=== PETUALANGAN DIMULAI ===
Langkah ke- 1
Langkah ke- 2
Langkah ke- 3
Langkah ke- 4
Langkah ke- 5
Petualangan selesai!
```

### 10. Uji Program
| Uji | Nilai awal/batas | Hasil yang diharapkan |
|---|---|---|
| 1 | awal 1, batas 3 | Tampil 1, 2, 3 |
| 2 | awal 1, batas 1 | Tampil 1 sekali |
| 3 | hitung mundur dari 3 | Tampil 3, 2, 1 |
| 4 | poin 0, tambah 2, batas 6 | Tampil 2, 4, 6 |
| 5 | batas 0 dengan kondisi langkah <= batas | Tidak ada langkah yang dicetak |

### 11. Debugging
- **Loop tidak berhenti:** periksa apakah variabel pengendali berubah di dalam loop.
- **Loop berjalan terlalu banyak:** periksa operator batas, nilai awal, dan besar perubahan.
- **IndentationError:** pastikan isi loop menjorok konsisten, misalnya empat spasi.
- **Angka terakhir terlewat:** untuk menghitung sampai 5, gunakan kondisi `<= 5`, bukan `< 5`.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu `while` mengulang selama kondisi True.
- [ ] Aku dapat menentukan nilai awal dan kondisi berhenti.
- [ ] Aku mengubah variabel pengendali di dalam loop.
- [ ] Aku dapat menjelaskan kapan loop berhenti.
- [ ] Aku memeriksa agar loop tidak berjalan tanpa akhir.

## Project Brief
- **title:** Penghitung Langkah Petualangan
- **description:** Program yang menampilkan lima langkah secara berurutan, kemudian mengumumkan bahwa petualangan selesai.
- **instructions:** Buat variabel langkah dan batas langkah. Gunakan while untuk menampilkan langkah selama nilainya belum melewati batas. Tambahkan nilai langkah setiap putaran dan tampilkan pesan selesai setelah loop.
- **referenceUrl:** ""

## Proyek utama — Penghitung Langkah Petualangan
```python
langkah = 1
batas_langkah = 5

print("=== PETA PETUALANGAN ===")
while langkah <= batas_langkah:
    print("Kamu menyelesaikan langkah", langkah)
    langkah += 1

print("Semua langkah selesai. Hebat!")
```

Output:
```text
=== PETA PETUALANGAN ===
Kamu menyelesaikan langkah 1
Kamu menyelesaikan langkah 2
Kamu menyelesaikan langkah 3
Kamu menyelesaikan langkah 4
Kamu menyelesaikan langkah 5
Semua langkah selesai. Hebat!
```
**Skenario uji:** ubah batas menjadi 3, 1, lalu 0. Periksa apakah jumlah pesan sesuai batas.
**Kriteria keberhasilan:** setiap langkah muncul satu kali, nilai bertambah, loop berhenti, dan pesan selesai hanya muncul setelah loop.
**Troubleshooting:** jika program tidak selesai, hentikan proses lalu periksa perubahan variabel dan kondisi while.

## Bonus Mission (opsional)
Tambahkan variabel energi mulai dari 3. Gunakan while untuk menampilkan “Energi tersisa” dari 3 sampai 1, lalu tampilkan “Istirahat dahulu!” setelah energi mencapai 0.

## Cek Pemahaman
**Pertanyaan:** Kapan blok while dijalankan lagi?
- **A:** Selama kondisinya bernilai True.
- **B:** Hanya ketika program baru dibuka.

**Kunci A.** **Feedback benar:** Tepat! while memeriksa kondisi dan mengulang selama hasilnya True. **Feedback salah:** while bukan hanya berjalan sekali saat program dibuka; kondisi diperiksa kembali setiap putaran.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa arti while dalam perulangan?**
- A. Pilih salah satu kondisi
- B. Tampilkan teks
- C. Selama kondisi benar
- D. Simpan nilai
**Kunci C.** while mengulang blok selama kondisi yang diperiksa bernilai True.

**2. Mengapa nilai variabel pengendali perlu diperbarui di dalam while?**
- A. Agar program selalu menghitung jumlah item dalam list
- B. Agar kondisi dapat berubah dan perulangan bisa berhenti
- C. Agar nilai pengendali otomatis menjadi teks
- D. Agar urutan instruksi di dalam loop berubah
**Kunci B.** Perubahan nilai dapat membuat kondisi while menjadi False sehingga perulangan berhenti.

**3. Sebuah perulangan menjalankan `print(angka)` satu kali pada setiap putaran. Jika `angka` dimulai dari 1, kondisi `while` adalah `angka <= 3`, dan `angka` ditambah 1 setiap putaran, berapa kali `print()` dijalankan?**
- A. 2 kali
- B. 4 kali
- C. 1 kali
- D. 3 kali
**Kunci D.** Nilai 1, 2, dan 3 memenuhi kondisi; setelah menjadi 4, loop berhenti.

**4. Apa risiko jika nilai pengendali tidak pernah berubah dan kondisi selalu True?**
- A. Perulangan dapat berjalan tanpa akhir
- B. Program memperbaiki kondisi dengan sendirinya
- C. Loop kembali ke nilai awal secara otomatis
- D. Program menghapus variabel pengendali
**Kunci A.** Kondisi tetap True sehingga Python terus mengulang blok.

**5. Apa hasil urutan dari hitung mundur 3, 2, 1 lalu berhenti?**
- A. 1, 2, 3
- B. 3, 2, 1
- C. 3, 3, 3
- D. 0, 1, 2
**Kunci B.** Nilai dimulai dari 3 dan dikurangi satu sampai kondisi berhenti.

---

# Topik 10 — Perulangan for dan range

## Hasil belajar
Siswa menggunakan `for` untuk mengunjungi item dalam urutan dan `range()` untuk menghasilkan urutan bilangan; memahami batas akhir range yang tidak ikut dicetak.

## 12 learning nodes

### 1. Misi Proyek
Buat **Papan Nomor Peserta**. Program menampilkan nomor peserta dari 1 sampai 5 tanpa harus menulis lima perintah print.

### 2. Kenali Konsep
`for` cocok ketika kita ingin mengulang untuk setiap item dalam sebuah urutan. `range()` dapat menyediakan urutan angka. Python mengambil satu nilai setiap putaran, menjalankan isi loop, lalu mengambil nilai berikutnya.

### 3. Kenali Sintaks
```python
for nomor in range(1, 4):
    print("Peserta", nomor)
```
Output:
```text
Peserta 1
Peserta 2
Peserta 3
```
Pada `range(1, 4)`, angka awal 1 ikut digunakan, sedangkan batas akhir 4 tidak ikut.

### 4. Baca dan Telusuri Kode
```python
for angka in range(3):
    print(angka)
```
Output:
```text
0
1
2
```
Jika hanya diberi satu angka, `range(3)` dimulai dari 0 dan berhenti sebelum 3. Jadi ada tiga nilai: 0, 1, dan 2.

### 5. Rancang Solusi
Untuk membuat nomor peserta 1 sampai 5:
1. tentukan angka awal 1,
2. tentukan batas akhir 6 karena angka akhir tidak ikut,
3. gunakan variabel sementara untuk setiap nomor,
4. tampilkan nomor di dalam blok for.

### 6. Praktik 1 — Mengulang sejumlah angka
```python
for nomor in range(5):
    print("Nomor urut:", nomor)
```
Hasilnya dimulai dari 0 sampai 4. Ubah menjadi `range(1, 6)` agar dimulai dari 1 sampai 5.

### 7. Praktik 2 — Menentukan awal dan akhir
```python
for halaman in range(2, 5):
    print("Halaman", halaman)
```
Output:
```text
Halaman 2
Halaman 3
Halaman 4
```
Coba `range(1, 4)` dan bandingkan nilai awal serta batas akhirnya.

### 8. Praktik 3 — Melangkah dengan jarak
```python
for angka in range(2, 11, 2):
    print(angka)
```
Output:
```text
2
4
6
8
10
```
Angka ketiga pada range adalah langkah (step), yaitu penambahan 2 setiap putaran.

### 9. Rangkai Program Lengkap
```python
jumlah_peserta = 5

print("=== DAFTAR PESERTA ===")
for nomor in range(1, jumlah_peserta + 1):
    print("Peserta nomor", nomor)

print("Daftar selesai.")
```
Output:
```text
=== DAFTAR PESERTA ===
Peserta nomor 1
Peserta nomor 2
Peserta nomor 3
Peserta nomor 4
Peserta nomor 5
Daftar selesai.
```
Penambahan 1 pada batas membuat angka terakhir, yaitu 5, ikut dihasilkan.

### 10. Uji Program
| Kode range | Nilai yang dihasilkan |
|---|---|
| `range(3)` | 0, 1, 2 |
| `range(1, 4)` | 1, 2, 3 |
| `range(2, 6)` | 2, 3, 4, 5 |
| `range(2, 9, 3)` | 2, 5, 8 |
| `range(5, 2, -1)` | 5, 4, 3 |

### 11. Debugging
- **Angka terakhir tidak muncul:** batas akhir range tidak ikut; tambahkan 1 jika ingin menyertakan batas tersebut.
- **Mulai dari 0 padahal ingin 1:** gunakan dua argumen, misalnya `range(1, 6)`.
- **Tidak ada putaran:** periksa apakah arah langkah cocok dengan batas akhir.
- **IndentationError:** pastikan instruksi yang diulang berada di dalam blok for.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu for mengambil item satu per satu.
- [ ] Aku dapat menggunakan range dengan satu, dua, dan tiga argumen.
- [ ] Aku tahu batas akhir range tidak ikut.
- [ ] Aku dapat membuat urutan naik dan turun.
- [ ] Aku dapat menentukan jumlah pengulangan.

## Project Brief
- **title:** Papan Nomor Peserta
- **description:** Program yang membuat daftar nomor peserta secara otomatis dari 1 sampai jumlah peserta yang ditentukan.
- **instructions:** Tentukan jumlah peserta. Gunakan for dan range agar setiap nomor dicetak satu kali, dimulai dari 1. Tambahkan pesan setelah seluruh nomor tampil.
- **referenceUrl:** ""

## Proyek utama — Papan Nomor Peserta
```python
jumlah_peserta = 5

print("=== PAPAN NOMOR PESERTA ===")
for nomor in range(1, jumlah_peserta + 1):
    print("Nomor peserta:", nomor)

print("Silakan bersiap!")
```

Output:
```text
=== PAPAN NOMOR PESERTA ===
Nomor peserta: 1
Nomor peserta: 2
Nomor peserta: 3
Nomor peserta: 4
Nomor peserta: 5
Silakan bersiap!
```
**Skenario uji:** ubah jumlah peserta menjadi 1, 3, dan 8. Pastikan nomor pertama tetap 1 dan nomor terakhir sesuai jumlah peserta.
**Kriteria keberhasilan:** setiap nomor dicetak sekali, tidak ada nomor yang terlewat, dan jumlah baris sesuai jumlah peserta.
**Troubleshooting:** ingat bahwa batas akhir range tidak ikut. Untuk menyertakan jumlah peserta, gunakan `jumlah_peserta + 1`.

## Bonus Mission (opsional)
Buat daftar nomor genap dari 2 sampai 20 menggunakan `range()` dengan tiga argumen. Pastikan angka 20 ikut tercetak.

## Cek Pemahaman
**Pertanyaan:** Apa nilai yang dihasilkan oleh `range(1, 4)`?
- **A:** 1, 2, 3, 4
- **B:** 1, 2, 3

**Kunci B.** **Feedback benar:** Betul! Batas akhir 4 tidak ikut dihasilkan. **Feedback salah:** range berhenti sebelum angka batas akhir, jadi hasilnya 1, 2, dan 3.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Kapan for sering digunakan?**
- A. Saat mengambil item satu per satu dari sebuah urutan
- B. Saat mengulang selama kondisi bernilai True
- C. Saat memilih satu tindakan berdasarkan kondisi
- D. Saat membandingkan dua nilai
**Kunci A.** for mengambil item satu per satu dan menjalankan blok untuk setiap item.

**2. Apa hasil dari `range(4)`?**
- A. 1, 2, 3, 4
- B. 4 saja
- C. 0, 1, 2, 3, 4
- D. 0, 1, 2, 3
**Kunci D.** Satu argumen range menentukan batas akhir; urutan dimulai dari 0 dan berhenti sebelum 4.

**3. Apa hasil dari `range(2, 5)`?**
- A. 2, 3, 4, 5
- B. 1, 2, 3, 4
- C. 2, 3, 4
- D. 5 saja
**Kunci C.** Nilai awal 2 disertakan, sedangkan batas akhir 5 tidak.

**4. Apa arti argumen ketiga pada `range(1, 10, 2)`?**
- A. Batas akhir
- B. Nilai awal
- C. Jumlah baris print
- D. Jarak langkah
**Kunci D.** Argumen ketiga menentukan perubahan nilai pada setiap putaran.

**5. Bagaimana cara membuat angka 5 ikut muncul dalam `range()` yang dimulai dari 1?**
- A. Gunakan `range(1, 6)`
- B. Gunakan `range(1, 5)`
- C. Gunakan `range(5)`
- D. Gunakan `range(6, 1)`
**Kunci A.** Batas akhir tidak ikut, sehingga gunakan 6 agar 5 menjadi nilai terakhir.

---

# Topik 11 — Mengendalikan Perulangan

## Hasil belajar
Siswa menggunakan `break` untuk menghentikan loop dan `continue` untuk melewati sisa instruksi pada satu putaran; memilih pola yang mudah dibaca dan aman.

## 12 learning nodes

### 1. Misi Proyek
Buat **Pencari Kunci Petualangan**. Program memeriksa beberapa kotak. Saat menemukan kotak berisi kunci, pencarian langsung dihentikan.

### 2. Kenali Konsep
Kadang-kadang perulangan perlu dihentikan lebih cepat atau melewati satu putaran. `break` keluar dari loop saat itu juga. `continue` melewati sisa instruksi pada putaran sekarang lalu melanjutkan ke putaran berikutnya.

### 3. Kenali Sintaks
```python
for kotak in range(1, 6):
    if kotak == 3:
        print("Kunci ditemukan!")
        break
    print("Memeriksa kotak", kotak)
```
Output:
```text
Memeriksa kotak 1
Memeriksa kotak 2
Kunci ditemukan!
```
Ketika kotak bernilai 3, break menghentikan seluruh loop. Baris “Memeriksa kotak 3” tidak dijalankan.

### 4. Baca dan Telusuri Kode
```python
for angka in range(1, 6):
    if angka == 3:
        continue
    print(angka)
```
Output:
```text
1
2
4
5
```
Saat angka 3, continue melewati print pada putaran itu. Loop tidak berhenti; angka berikutnya tetap diperiksa.

### 5. Rancang Solusi
Untuk memeriksa lima kotak:
1. gunakan for untuk mengunjungi kotak 1 sampai 5,
2. tentukan nomor kotak yang berisi kunci,
3. tampilkan pesan jika belum ditemukan,
4. saat nomor cocok, tampilkan pesan penemuan lalu gunakan break.

Untuk melewati nomor yang tidak ingin ditampilkan, gunakan continue, bukan break.

### 6. Praktik 1 — Menghentikan dengan break
```python
for nomor in range(1, 6):
    if nomor == 4:
        print("Berhenti di nomor 4")
        break
    print("Nomor", nomor)
```
Ubah angka 4 menjadi 2. Perhatikan bahwa nomor setelah titik berhenti tidak diperiksa.

### 7. Praktik 2 — Melewati dengan continue
```python
for nomor in range(1, 6):
    if nomor == 3:
        continue
    print("Nomor", nomor)
```
Nomor 3 dilewati, tetapi 4 dan 5 tetap ditampilkan. Coba lewati nomor genap dengan kondisi `nomor % 2 == 0`.

### 8. Praktik 3 — Menggabungkan kondisi
```python
for poin in range(1, 8):
    if poin == 2:
        continue
    if poin == 6:
        print("Batas pencarian tercapai")
        break
    print("Memeriksa poin", poin)
```
Program melewati poin 2 dan berhenti saat mencapai poin 6. Telusuri urutan kondisi sebelum memprediksi output.

### 9. Rangkai Program Lengkap
```python
kotak_kunci = 4

print("=== PENCARIAN KUNCI ===")
for kotak in range(1, 7):
    if kotak == kotak_kunci:
        print("Kunci ditemukan di kotak", kotak)
        break
    print("Kotak", kotak, "belum berisi kunci")

print("Pencarian selesai.")
```
Output:
```text
=== PENCARIAN KUNCI ===
Kotak 1 belum berisi kunci
Kotak 2 belum berisi kunci
Kotak 3 belum berisi kunci
Kunci ditemukan di kotak 4
Pencarian selesai.
```

### 10. Uji Program
| Uji | Kondisi | Hasil yang diharapkan |
|---|---|---|
| 1 | break saat angka 3 | Loop berhenti di 3 |
| 2 | continue saat angka 3 | 3 dilewati; angka setelahnya tetap tampil |
| 3 | kunci di kotak 1 | Langsung ditemukan pada putaran pertama |
| 4 | kunci di kotak 6 | Ditemukan pada putaran terakhir |
| 5 | kunci di luar rentang 1–6 | Tidak ada pesan kunci ditemukan; loop selesai normal |

### 11. Debugging
- **Loop berhenti terlalu cepat:** periksa apakah break berada di dalam kondisi yang benar.
- **Loop berhenti padahal hanya ingin melewati satu item:** gunakan continue.
- **Instruksi setelah continue tidak berjalan:** itu memang perilakunya untuk putaran tersebut; instruksi berikutnya dilewati.
- **Kunci tidak pernah ditemukan:** pastikan nilai target termasuk dalam rentang yang diperiksa.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu break menghentikan seluruh loop.
- [ ] Aku tahu continue melewati sisa putaran saat ini.
- [ ] Aku dapat memilih break atau continue sesuai kebutuhan.
- [ ] Aku dapat menelusuri kondisi di dalam loop.
- [ ] Aku menguji kondisi target di awal, tengah, dan akhir urutan.

## Project Brief
- **title:** Pencari Kunci Petualangan
- **description:** Program yang memeriksa kotak secara berurutan dan menghentikan pencarian segera setelah kunci ditemukan.
- **instructions:** Tentukan nomor kotak yang berisi kunci. Gunakan for untuk memeriksa kotak. Jika nomor cocok, tampilkan pesan kunci ditemukan dan gunakan break. Jika belum cocok, tampilkan pesan bahwa kotak sedang diperiksa.
- **referenceUrl:** ""

## Proyek utama — Pencari Kunci Petualangan
```python
kotak_kunci = 4
jumlah_kotak = 6
ditemukan = False

print("=== MISI MENCARI KUNCI ===")
for kotak in range(1, jumlah_kotak + 1):
    if kotak == kotak_kunci:
        print("Kunci ditemukan pada kotak", kotak)
        ditemukan = True
        break
    print("Memeriksa kotak", kotak)

if ditemukan:
    print("Gerbang dapat dibuka!")
else:
    print("Kunci belum ditemukan.")
```

Output:
```text
=== MISI MENCARI KUNCI ===
Memeriksa kotak 1
Memeriksa kotak 2
Memeriksa kotak 3
Kunci ditemukan pada kotak 4
Gerbang dapat dibuka!
```
**Skenario uji:** ubah posisi kunci menjadi 1, 6, dan 8. Untuk 8, pastikan program menyatakan kunci belum ditemukan.
**Kriteria keberhasilan:** pencarian berhenti saat target ditemukan; status ditemukan diperbarui; hasil akhir sesuai status.
**Troubleshooting:** jika pencarian tetap berjalan setelah kunci ditemukan, periksa posisi break. Jika hasil akhir salah, periksa perubahan variabel ditemukan.

## Bonus Mission (opsional)
Gunakan continue untuk menampilkan hanya nomor kotak ganjil dari 1 sampai 8. Lewati nomor genap, tetapi jangan menghentikan loop.

## Cek Pemahaman
**Pertanyaan:** Perintah mana yang melewati sisa instruksi pada putaran sekarang, lalu lanjut ke putaran berikutnya?
- **A:** break
- **B:** continue

**Kunci B.** **Feedback benar:** Tepat! continue melewati putaran saat ini, tetapi loop tetap berlanjut. **Feedback salah:** break menghentikan loop seluruhnya; continue hanya melewati sisa instruksi pada putaran tersebut.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa fungsi break?**
- A. Menghentikan loop saat itu juga
- B. Menambah nilai variabel
- C. Mengulang putaran dari awal
- D. Menampilkan semua item
**Kunci A.** break keluar dari perulangan yang sedang berjalan.

**2. Apa fungsi continue?**
- A. Menghentikan seluruh program
- B. Menghentikan loop saat itu juga
- C. Melewati sisa instruksi pada putaran sekarang
- D. Mengulang instruksi pada putaran yang sama
**Kunci C.** Setelah continue, Python melanjutkan ke putaran loop berikutnya.

**3. Jika break dijalankan ketika angka bernilai 2, apa yang terjadi?**
- A. Loop mengulang angka 2 selamanya
- B. Loop berhenti pada putaran itu
- C. Hanya angka 2 yang dilewati
- D. Semua angka dicetak dua kali
**Kunci B.** break menghentikan loop, bukan sekadar melewati satu nilai.

**4. Perintah yang tepat untuk melewati angka genap tetapi tetap memeriksa angka selanjutnya adalah...**
- A. break
- B. print
- C. input
- D. continue
**Kunci D.** continue dapat digunakan setelah kondisi angka genap terpenuhi.

**5. Apa yang terjadi jika target tidak ditemukan dalam seluruh urutan?**
- A. Loop selesai tanpa menjalankan cabang saat target cocok
- B. Python otomatis menemukan target
- C. break selalu dijalankan
- D. Program pasti mengalami SyntaxError
**Kunci A.** Jika kondisi target tidak pernah True, loop selesai secara normal tanpa memasuki cabang penemuan.

---

# Topik 12 — Mengolah Teks dengan String

## Hasil belajar
Siswa menyimpan dan menggabungkan teks, mengubah angka menjadi teks dengan `str()` bila diperlukan, menggunakan `len()`, mengakses karakter dengan indeks, mengambil bagian teks sederhana, serta memakai metode dasar seperti `lower()`, `upper()`, dan `strip()`.

## 12 learning nodes

### 1. Misi Proyek
Buat **Pembuat Kartu Nama Karakter**. Program menyimpan nama dan julukan karakter, merapikan teks, lalu menampilkan kartu sederhana.

### 2. Kenali Konsep
String adalah tipe data untuk teks. Teks ditulis di antara tanda kutip. String dapat digabungkan, dihitung panjangnya, dan diolah dengan metode. Spasi juga termasuk karakter dalam string.

### 3. Kenali Sintaks
```python
nama = "Luna"
pesan = "Halo, " + nama
print(pesan)
print(len(nama))
```
Output:
```text
Halo, Luna
4
```
Operator `+` menggabungkan teks. `len()` menghitung jumlah karakter. Jika ingin menggabungkan angka dengan teks memakai `+`, ubah angkanya menjadi teks dengan `str()`. Contoh: `"Poin: " + str(5)` menghasilkan `"Poin: 5"`.

### 4. Baca dan Telusuri Kode
```python
judul = "  PETUALANG  "
rapi = judul.strip()
print(rapi)
print(rapi.lower())
print(rapi.upper())
```
Output:
```text
PETUALANG
petualang
PETUALANG
```
`strip()` menghapus spasi di awal dan akhir. `lower()` membuat huruf kecil dan `upper()` membuat huruf besar. Metode ini menghasilkan string baru; variabel awal tidak otomatis berubah.

### 5. Rancang Solusi
Kartu karakter membutuhkan:
1. nama karakter,
2. julukan,
3. penggabungan nama dan julukan,
4. panjang nama,
5. teks yang ditampilkan dengan huruf rapi.

Pilih metode yang sesuai. Gunakan indeks hanya jika string memiliki karakter pada posisi tersebut.

### 6. Praktik 1 — Menggabungkan teks
```python
nama = "Raka"
julukan = "Penjelajah"
kartu = nama + " si " + julukan

print(kartu)
```
Output: `Raka si Penjelajah`. Ubah nama dan julukannya. Pastikan setiap bagian dipisahkan spasi yang diperlukan.

### 7. Praktik 2 — Menghitung dan mengambil karakter
```python
hewan = "Kucing"
print(len(hewan))
print(hewan[0])
print(hewan[1:4])
```
Output:
```text
6
K
uci
```
Indeks dimulai dari 0. Pada potongan `[1:4]`, indeks 1, 2, dan 3 diambil; batas akhir 4 tidak ikut.

### 8. Praktik 3 — Merapikan teks
```python
nama = "  bIMO  "
nama_rapi = nama.strip()

print(nama_rapi)
print(nama_rapi.capitalize())
print(nama_rapi.lower())
```
Output:
```text
bIMO
Bimo
bimo
```
`capitalize()` membuat huruf pertama kapital dan huruf berikutnya kecil. Coba gunakan `upper()` untuk membuat semua huruf besar.

### 9. Rangkai Program Lengkap
```python
nama = "  luna  "
julukan = "Penjaga Bintang"

nama_rapi = nama.strip().capitalize()
kartu = nama_rapi + " - " + julukan

print("=== KARTU KARAKTER ===")
print(kartu)
print("Panjang nama:", len(nama_rapi))
print("Huruf besar:", nama_rapi.upper())
print("Huruf pertama:", nama_rapi[0])
```
Output:
```text
=== KARTU KARAKTER ===
Luna - Penjaga Bintang
Panjang nama: 4
Huruf besar: LUNA
Huruf pertama: L
```

### 10. Uji Program
| Uji | Input | Hasil yang diharapkan |
|---|---|---|
| 1 | nama `"Raka"` | Panjang 4 |
| 2 | nama `"  Bima  "` lalu strip | `Bima` |
| 3 | `"Python".lower()` | `python` |
| 4 | `"Python".upper()` | `PYTHON` |
| 5 | `"Kucing"[0]` | `K` |
| 6 | `"Kucing"[1:4]` | `uci` |

### 11. Debugging
- **IndexError:** indeks berada di luar panjang string. Ingat indeks dimulai dari 0; karakter terakhir berada pada indeks `len(teks) - 1`.
- **Spasi berlebih:** gunakan `strip()` untuk menghapus spasi di awal dan akhir.
- **Teks tidak berubah:** metode string menghasilkan string baru. Simpan hasilnya, misalnya `nama_rapi = nama.strip()`.
- **Potongan kurang satu karakter:** batas akhir slicing tidak ikut diambil.
- **TypeError saat menggabungkan angka dan teks:** ubah angka menjadi teks dengan `str(angka)` sebelum digabungkan.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu string digunakan untuk menyimpan teks.
- [ ] Aku dapat menggabungkan string dengan +.
- [ ] Aku dapat menghitung panjang teks dengan len().
- [ ] Aku tahu indeks dimulai dari 0 dan batas akhir slicing tidak ikut.
- [ ] Aku dapat memakai strip(), lower(), upper(), dan capitalize().

## Project Brief
- **title:** Pembuat Kartu Nama Karakter
- **description:** Program yang merapikan nama karakter, menggabungkannya dengan julukan, dan menampilkan beberapa informasi teks.
- **instructions:** Simpan nama dan julukan sebagai string. Rapikan nama dengan strip() dan capitalize(). Gabungkan kedua teks, lalu tampilkan panjang nama, versi huruf besar, dan karakter pertama.
- **referenceUrl:** ""

## Proyek utama — Pembuat Kartu Nama Karakter
```python
nama = "  nARA  "
julukan = "Penjelajah Hutan"

nama_rapi = nama.strip().capitalize()
kartu = nama_rapi + " | " + julukan

print("=== KARTU PETUALANG ===")
print("Nama:", nama_rapi)
print("Julukan:", julukan)
print("Kartu:", kartu)
print("Jumlah huruf nama:", len(nama_rapi))
print("Nama huruf besar:", nama_rapi.upper())
print("Huruf pertama:", nama_rapi[0])
```

Output:
```text
=== KARTU PETUALANG ===
Nama: Nara
Julukan: Penjelajah Hutan
Kartu: Nara | Penjelajah Hutan
Jumlah huruf nama: 4
Nama huruf besar: NARA
Huruf pertama: N
```
**Skenario uji:** ganti nama menjadi `"  bIMO "`, `"Sari"`, dan `"A"`. Pastikan nama dirapikan dan indeks pertama tetap valid untuk nama yang tidak kosong.
**Kriteria keberhasilan:** nama dan julukan ditampilkan benar; spasi tepi dibersihkan; panjang dan karakter pertama sesuai; teks digabung dengan pemisah yang jelas.
**Troubleshooting:** jika nama kosong setelah strip, jangan akses indeks 0 sebelum memastikan string memiliki karakter. Untuk proyek ini, gunakan nama contoh yang tidak kosong.

## Bonus Mission (opsional)
Tambahkan kalimat motto karakter. Tampilkan jumlah seluruh karakter motto dan tampilkan 5 karakter pertamanya menggunakan slicing. Pastikan teks motto memiliki setidaknya 5 karakter.

## Cek Pemahaman
**Pertanyaan:** Apa hasil dari `"Python"[1:4]`?
- **A:** Pyt
- **B:** yth

**Kunci B.** **Feedback benar:** Tepat! Indeks 1 sampai sebelum 4 menghasilkan huruf y, t, dan h. **Feedback salah:** Indeks dimulai dari 0, dan batas akhir slicing tidak ikut diambil.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Tipe data yang digunakan untuk menyimpan teks adalah...**
- A. bool
- B. float
- C. str
- D. int
**Kunci C.** String (str) menyimpan rangkaian karakter atau teks.

**2. Apa hasil dari `len("Bola")`?**
- A. 4
- B. 3
- C. 5
- D. 0
**Kunci A.** Kata Bola memiliki empat karakter.

**3. Apa karakter pada indeks 0 dari `"Kucing"`?**
- A. u
- B. K
- C. g
- D. n
**Kunci B.** Indeks string dimulai dari 0, yaitu karakter pertama.

**4. Metode yang menghapus spasi di awal dan akhir teks adalah...**
- A. upper()
- B. lower()
- C. capitalize()
- D. strip()
**Kunci D.** strip() menghasilkan string baru tanpa spasi tepi.

**5. Apa hasil dari `"Halo".upper()`?**
- A. halo
- B. Halo
- C. HALO
- D. hALO
**Kunci C.** upper() mengubah seluruh huruf dalam string menjadi huruf besar.
