# Python Beginner — Materi Lengkap, Batch 02 (Topik 03–04)

**Status:** Authoring selesai; audit struktural lulus; seluruh listing Python telah dieksekusi pada Python 3.13.5.
**Sasaran:** Kelas 4–6 SD. **Baseline:** Python 3.12+, standard library saja.

---

# Topik 03 — Variabel: Menyimpan Informasi

## Hasil belajar
Siswa dapat membuat variabel, memberi nama yang mudah dipahami, mengisi dan memperbarui nilainya, serta menggunakan variabel dalam output.

## 12 learning nodes

### 1. Misi Proyek
Buat **Kartu Profil Petualang**. Program menyimpan nama panggilan rekaan, nama hewan favorit, dan jumlah bintang yang dikumpulkan. Saat nilai bintang diperbarui, kartu menampilkan jumlah terbaru.

### 2. Kenali Konsep
Variabel adalah nama untuk menyimpan sebuah nilai. Bayangkan kotak berlabel: label membantu kita menemukan isi kotak. Di Python, kita dapat memberi nilai pada variabel dan menggunakannya kembali. Nilai variabel juga dapat diperbarui.

### 3. Kenali Sintaks
Tanda sama dengan (`=`) digunakan untuk menyimpan nilai di sebelah kanan ke variabel di sebelah kiri. Dalam Python, proses menyimpan nilai ke variabel ini disebut assignment atau penugasan.

~~~python
nama = "Bintang"
bintang = 3

print(nama)
print(bintang)
~~~

Output:
~~~text
Bintang
3
~~~

Nama variabel tidak memakai tanda kutip. Teks yang menjadi nilainya memakai tanda kutip.

### 4. Baca dan Telusuri Kode
~~~python
poin = 2
print(poin)
poin = 5
print(poin)
~~~

Output:
~~~text
2
5
~~~

Baris pertama menyimpan 2. Baris kedua menampilkan nilai saat itu. Baris ketiga mengganti nilai menjadi 5. Baris terakhir menampilkan nilai terbaru.

### 5. Rancang Solusi
Tentukan data yang perlu disimpan untuk kartu:
- nama panggilan rekaan (teks),
- hewan favorit (teks),
- jumlah bintang (bilangan bulat).

Pilih nama variabel yang menjelaskan isinya, misalnya nama, hewan_favorit, dan jumlah_bintang. Gunakan huruf kecil dan garis bawah untuk memisahkan kata.

### 6. Praktik 1 — Buat variabel teks
~~~python
nama = "Bintang"
hewan_favorit = "Kucing"

print(nama)
print(hewan_favorit)
~~~

Hasil yang diharapkan adalah dua baris. Coba ganti isi teks, bukan nama variabelnya.

### 7. Praktik 2 — Simpan angka
~~~python
jumlah_bintang = 3
print("Bintang terkumpul:", jumlah_bintang)
~~~

Hasil: Bintang terkumpul: 3. Angka ditulis tanpa tanda kutip agar menjadi bilangan, bukan teks.

### 8. Praktik 3 — Perbarui nilai
~~~python
jumlah_bintang = 3
print("Awal:", jumlah_bintang)

jumlah_bintang = 6
print("Sekarang:", jumlah_bintang)
~~~

Hasil:
~~~text
Awal: 3
Sekarang: 6
~~~

Perintah penyimpanan kedua mengganti nilai yang tersimpan pada variabel yang sama.

### 9. Rangkai Program Lengkap
~~~python
nama = "Bintang"
hewan_favorit = "Kucing"
jumlah_bintang = 3

print("=== PROFIL PETUALANG ===")
print("Nama:", nama)
print("Hewan favorit:", hewan_favorit)
print("Bintang:", jumlah_bintang)

jumlah_bintang = 5
print("Setelah misi baru, bintang:", jumlah_bintang)
~~~

Output:
~~~text
=== PROFIL PETUALANG ===
Nama: Bintang
Hewan favorit: Kucing
Bintang: 3
Setelah misi baru, bintang: 5
~~~

### 10. Uji Program
| Uji | Tindakan | Hasil yang diharapkan |
|---|---|---|
| 1 | Ganti nama menjadi "Awan" | Baris nama menampilkan Awan |
| 2 | Ganti jumlah awal menjadi 4 | Nilai awal tampil 4 |
| 3 | Ganti nilai pembaruan menjadi 7 | Nilai akhir tampil 7 |
| 4 | Jalankan tanpa perubahan | Output sesuai contoh |

### 11. Debugging
- **NameError:** nama variabel saat dipanggil berbeda dari saat dibuat. Periksa ejaan, termasuk huruf besar/kecil.
- **SyntaxError:** nama variabel diberi spasi, misalnya jumlah bintang. Gunakan jumlah_bintang.
- **Nilai tidak berubah:** assignment baru mungkin memakai nama variabel yang berbeda. Pastikan nama di kiri tanda sama dengan sama persis.
- **Angka tampil sebagai teks:** angka mungkin ditulis dengan tanda kutip. Hapus tanda kutip jika nilainya akan dihitung.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu variabel menyimpan nilai.
- [ ] Aku dapat memberi nama variabel yang jelas.
- [ ] Aku dapat memakai variabel di dalam print().
- [ ] Aku dapat memperbarui nilai variabel.
- [ ] Aku dapat menjelaskan nilai yang tampil sebelum dan sesudah diperbarui.

## Project Brief
- **title:** Kartu Profil Petualang
- **description:** Program yang menyimpan nama panggilan rekaan, hewan favorit, dan jumlah bintang dalam variabel, lalu menampilkan profil dan pembaruan bintang.
- **instructions:** Buat tiga variabel dengan nama yang mudah dipahami. Tampilkan seluruh nilai, perbarui jumlah bintang, lalu tampilkan nilai terbarunya.
- **referenceUrl:** ""

## Proyek utama — Kartu Profil Petualang
~~~python
nama = "Bintang"
hewan_favorit = "Kucing"
jumlah_bintang = 3

print("=== KARTU PETUALANG ===")
print("Nama:", nama)
print("Hewan favorit:", hewan_favorit)
print("Bintang awal:", jumlah_bintang)

jumlah_bintang = 5
print("Bintang terbaru:", jumlah_bintang)
~~~

Output:
~~~text
=== KARTU PETUALANG ===
Nama: Bintang
Hewan favorit: Kucing
Bintang awal: 3
Bintang terbaru: 5
~~~

**Skenario uji:** ganti nama dan hewan; ubah jumlah awal; ubah jumlah terbaru. Periksa bahwa hanya bagian yang sesuai yang berubah.
**Kriteria keberhasilan:** tiga variabel memiliki nama jelas, nilai digunakan dalam output, dan nilai bintang yang diperbarui tampil benar.
**Troubleshooting:** cocokkan ejaan nama variabel di semua baris. Python membedakan huruf besar dan kecil.

## Bonus Mission (opsional)
Tambahkan variabel level dengan nilai teks "Penjelajah Pemula". Tampilkan level tersebut. Setelah itu perbarui menjadi "Penjelajah Hebat" dan tampilkan lagi.

## Cek Pemahaman
**Pertanyaan:** Apa arti baris jumlah_poin = 4?
- **A:** Menampilkan angka 4 saja.
- **B:** Menyimpan nilai 4 ke variabel jumlah_poin.

**Kunci:** B. **Feedback benar:** Tepat! Assignment menyimpan nilai agar dapat digunakan lagi. **Feedback salah:** Baris itu bukan perintah print; tanda sama dengan menyimpan nilai ke variabel.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Apa kegunaan variabel?**
- A. Menyimpan nilai dengan sebuah nama
- B. Menampilkan nilai ke layar
- C. Menentukan tindakan berdasarkan kondisi
- D. Mengulang instruksi beberapa kali
**Kunci A.** Variabel memberi nama pada nilai agar program dapat menggunakannya kembali.

**2. Penulisan nama variabel yang paling sesuai adalah...**
- A. jumlah bintang
- B. jumlah-bintang
- C. jumlah_bintang
- D. 2jumlahbintang
**Kunci C.** Garis bawah dapat memisahkan kata. Spasi dan tanda hubung tidak digunakan dalam nama variabel Python, dan nama tidak boleh diawali angka.

**3. Apa nilai yang ditampilkan setelah variabel poin diperbarui?**
~~~python
poin = 1
poin = 4
print(poin)
~~~
- A. 1
- B. 4
- C. 1 lalu 4
- D. Tidak ada output
**Kunci B.** Nilai variabel diperbarui menjadi 4 sebelum print dijalankan.

**4. Mana assignment yang menyimpan teks?**
- A. kota = Bandung
- B. kota == "Bandung"
- C. print(kota)
- D. kota = "Bandung"
**Kunci D.** Teks perlu tanda kutip dan assignment menggunakan satu tanda sama dengan.

**5. Mengapa nama variabel sebaiknya mudah dipahami?**
- A. Agar nilai variabel otomatis bertambah
- B. Agar program berjalan lebih cepat
- C. Agar kita mudah mengetahui nilai yang disimpan
- D. Agar variabel tidak dapat diperbarui
**Kunci C.** Nama yang jelas membantu pembuat program membaca dan memperbaiki kode.

---

# Topik 04 — Input dan Output: Program Bisa Bertanya

## Hasil belajar
Siswa dapat menerima teks dari pengguna dengan input(), menyimpan jawaban, menampilkan respons, dan mengubah input menjadi bilangan bulat dengan int() ketika perlu.

## 12 learning nodes

### 1. Misi Proyek
Buat **Formulir Klub Mini**. Program menanyakan nama panggilan rekaan dan jumlah bintang favorit, lalu menampilkan ringkasan jawaban. Kita belajar membuat program yang tidak hanya menampilkan pesan, tetapi juga menerima jawaban.

### 2. Kenali Konsep
Input adalah data yang diberikan kepada program. Output adalah hasil yang ditampilkan program. Fungsi input() menampilkan pertanyaan dan menunggu jawaban. Jawaban dari input() selalu diterima sebagai teks (string), meskipun pengguna mengetik angka.

### 3. Kenali Sintaks
~~~python
nama = input("Nama panggilan rekaan: ")
print("Halo,", nama)
~~~

Jika jawaban rekaan yang diketik adalah Awan, output:
~~~text
Nama panggilan rekaan: Awan
Halo, Awan
~~~

Jawaban disimpan di variabel nama. Teks pertanyaan di dalam input() adalah prompt, yaitu petunjuk untuk pengguna.

### 4. Baca dan Telusuri Kode
~~~python
hewan = input("Hewan favorit: ")
print("Kamu memilih", hewan)
~~~

Urutannya:
1. Program menampilkan pertanyaan.
2. Program menunggu jawaban.
3. Jawaban disimpan sebagai teks di variabel hewan.
4. print() menampilkan kembali jawaban itu.

### 5. Rancang Solusi
Formulir memiliki tiga bagian:
- pertanyaan nama panggilan rekaan,
- pertanyaan jumlah bintang,
- ringkasan jawaban.

Karena jumlah bintang akan diperlakukan sebagai angka, hasil input perlu diubah menggunakan int(). Jangan meminta nama lengkap, alamat, nomor telepon, kata sandi, atau data pribadi.

### 6. Praktik 1 — Menerima jawaban teks
~~~python
nama = input("Nama panggilan rekaanmu: ")
print("Halo,", nama)
~~~

Ketik contoh jawaban Awan. Hasil yang diharapkan: program menyapa Awan. Coba jawaban lain.

### 7. Praktik 2 — Menyimpan jawaban angka
Input() menghasilkan teks. Untuk mengubah teks angka menjadi bilangan bulat, gunakan int().

~~~python
jumlah = int(input("Berapa bintang yang kamu pilih? "))
print("Pilihan bintang:", jumlah)
~~~

Jika jawaban 4, output menampilkan Pilihan bintang: 4. Masukkan bilangan bulat, misalnya 0, 4, atau 10. Jangan masukkan kata pada latihan ini karena int() membutuhkan teks yang berisi bilangan bulat.

### 8. Praktik 3 — Tampilkan ringkasan
~~~python
nama = input("Nama panggilan rekaan: ")
jumlah = int(input("Jumlah bintang: "))

print("=== RINGKASAN ===")
print("Nama:", nama)
print("Bintang:", jumlah)
~~~

Program menerima dua jawaban, lalu menampilkan ringkasannya. Gunakan contoh rekaan.

### 9. Rangkai Program Lengkap
~~~python
print("FORMULIR KLUB MINI")
nama = input("Nama panggilan rekaan: ")
hewan = input("Hewan favorit: ")
jumlah_bintang = int(input("Jumlah bintang (angka bulat): "))

print()
print("=== HASIL FORMULIR ===")
print("Nama:", nama)
print("Hewan favorit:", hewan)
print("Bintang pilihan:", jumlah_bintang)
print("Terima kasih sudah mengisi!")
~~~

Contoh sesi:
~~~text
FORMULIR KLUB MINI
Nama panggilan rekaan: Awan
Hewan favorit: Kelinci
Jumlah bintang (angka bulat): 4

=== HASIL FORMULIR ===
Nama: Awan
Hewan favorit: Kelinci
Bintang pilihan: 4
Terima kasih sudah mengisi!
~~~

### 10. Uji Program
| Uji | Input contoh | Hasil yang diharapkan |
|---|---|---|
| 1 | Awan, Kelinci, 4 | Ketiga jawaban tampil pada ringkasan |
| 2 | Bintang, Kucing, 0 | Nilai bintang tampil 0 |
| 3 | Pelangi, Panda, 10 | Nilai bintang tampil 10 |
| 4 | Kata "empat" untuk jumlah | int() menampilkan ValueError; ini bukan input angka yang valid |

### 11. Debugging
- **ValueError:** jawaban jumlah bukan bilangan bulat, misalnya empat. Masukkan angka seperti 4.
- **NameError:** nama variabel pada print() berbeda dari nama saat menerima input. Samakan ejaannya.
- **Jawaban angka terasa seperti teks:** input() memang menghasilkan string. Gunakan int(input(...)) jika perlu bilangan bulat.
- **Program menunggu:** input() sedang menunggu jawaban. Ketik jawaban lalu tekan Enter.

### 12. Rangkuman dan Siap Kirim
- [ ] Aku tahu input() menerima jawaban.
- [ ] Aku tahu jawaban input() berupa teks.
- [ ] Aku dapat menyimpan jawaban ke variabel.
- [ ] Aku dapat memakai int() untuk mengubah teks angka menjadi bilangan bulat.
- [ ] Aku dapat menampilkan ringkasan dengan print().

Jelaskan mengapa jumlah bintang menggunakan int(input(...)), sedangkan nama menggunakan input() saja.

## Project Brief
- **title:** Formulir Klub Mini
- **description:** Program tanya-jawab yang menerima nama panggilan rekaan, hewan favorit, dan jumlah bintang lalu menampilkan ringkasan.
- **instructions:** Gunakan input() untuk dua jawaban teks. Gunakan int(input(...)) untuk jumlah bintang berbentuk bilangan bulat. Simpan jawaban dalam variabel dan tampilkan hasilnya.
- **referenceUrl:** ""

## Proyek utama — Formulir Klub Mini
~~~python
print("FORMULIR KLUB MINI")
nama = input("Nama panggilan rekaan: ")
hewan = input("Hewan favorit: ")
jumlah_bintang = int(input("Jumlah bintang (angka bulat): "))

print()
print("=== HASIL FORMULIR ===")
print("Nama:", nama)
print("Hewan favorit:", hewan)
print("Bintang pilihan:", jumlah_bintang)
print("Terima kasih sudah mengisi!")
~~~

**Skenario uji:** isi dengan Awan/Kelinci/4; isi Bintang/Kucing/0; isi Pelangi/Panda/10. Pastikan semua jawaban muncul dengan tepat. Masukkan kata pada pertanyaan angka untuk melihat dan mengenali ValueError.
**Kriteria keberhasilan:** dua jawaban teks tersimpan, jumlah diubah menjadi integer, ringkasan tampil, dan tidak ada data pribadi yang diminta.
**Troubleshooting:** jika ValueError muncul, ulangi dengan angka bulat. Jika NameError muncul, cocokkan nama variabel.

## Bonus Mission (opsional)
Tambahkan satu pertanyaan tentang warna favorit. Simpan jawabannya dalam variabel warna dan tampilkan pada ringkasan. Jawaban warna tetap berupa teks; tidak perlu int().

## Cek Pemahaman
**Pertanyaan:** Apa tipe data hasil langsung dari input("Nama: ")?
- **A:** int
- **B:** str

**Kunci:** B. **Feedback benar:** Tepat! input() mengembalikan teks. **Feedback salah:** Walaupun pengguna mengetik angka, input() tetap menghasilkan string. Gunakan int() untuk mengubah teks angka menjadi bilangan bulat.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal
**1. Fungsi input() digunakan untuk...**
- A. Menampilkan nilai yang sudah disimpan
- B. Menerima jawaban dari pengguna
- C. Mengubah teks angka menjadi bilangan bulat
- D. Memeriksa tipe data sebuah nilai
**Kunci B.** input() menampilkan prompt dan menunggu pengguna memberikan jawaban.

**2. Apa tipe data yang dikembalikan input() secara langsung?**
- A. int
- B. bool
- C. str
- D. float
**Kunci C.** Jawaban input() berupa string, termasuk ketika pengguna mengetik angka.

**3. Fungsi apa yang mengubah teks angka menjadi bilangan bulat?**
- A. int()
- B. print()
- C. type()
- D. input()
**Kunci A.** int() mengonversi teks yang mewakili bilangan bulat menjadi integer.

**4. Apa yang terjadi jika int() menerima teks "empat"?**
- A. Hasilnya otomatis 4
- B. Hasilnya False
- C. Program selalu mengabaikannya
- D. Terjadi ValueError
**Kunci D.** "empat" bukan representasi angka bulat yang dapat dikonversi oleh int().

**5. Bagaimana cara menampilkan jawaban yang disimpan dalam variabel nama?**
- A. input(nama)
- B. print(nama)
- C. print("nama")
- D. type = nama
**Kunci B.** print(nama) menampilkan nilai yang tersimpan dalam variabel nama.
