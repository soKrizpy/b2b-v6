# Python Intermediate — Materi Lengkap, Batch 07 (Topik 13–14)

**Status:** Draft; review editorial dan semantik Topik 13–14 lulus. Pemeriksaan teknis/runtime menyeluruh masih terbuka.
**Sasaran:** SMP kelas 7–9. **Baseline:** Python 3.12+, standard library saja.

---

# Topik 13 — OOP Dasar: Class dan Object

## Hasil belajar
Siswa memahami class sebagai rancangan, object sebagai hasil pembuatannya, mengenal attribute dan `__init__()`, serta membuat beberapa object dengan data berbeda.

## 12 learning nodes

### 1. Misi Proyek
Buat Katalog Robot Penjelajah. Setiap robot memiliki nama, warna, dan energi. Program dapat membuat beberapa robot dan menampilkan informasi masing-masing.

### 2. Kenali Konsep
Saat membuat beberapa benda sejenis, kita sering membutuhkan data dengan bentuk yang sama. Misalnya setiap robot memiliki nama, warna, dan energi.

Dalam OOP:
- **Class** adalah rancangan untuk membuat object.
- **Object** adalah satu benda/data yang dibuat berdasarkan class.
- **Attribute** adalah data yang dimiliki object.

Bayangkan class sebagai rancangan robot, sedangkan object adalah robot tertentu yang dibuat dari rancangan itu.

### 3. Kenali Sintaks
Gunakan kata kunci `class` untuk membuat rancangan. Method khusus `__init__()` dijalankan saat object dibuat. Parameter `self` merujuk pada object yang sedang dibuat atau digunakan.

```python
class Robot:
    def __init__(self, nama, warna):
        self.nama = nama
        self.warna = warna


robot_1 = Robot("Ruru", "biru")
print(robot_1.nama)
print(robot_1.warna)
```
Output:
```text
Ruru
biru
```
Baris `Robot("Ruru", "biru")` membuat object. Nilai nama dan warna disimpan sebagai attribute object tersebut.

### 4. Baca dan Telusuri Kode
```python
class Robot:
    def __init__(self, nama, energi):
        self.nama = nama
        self.energi = energi


robot_a = Robot("Ruru", 80)
robot_b = Robot("Tata", 60)

print(robot_a.nama, robot_a.energi)
print(robot_b.nama, robot_b.energi)
```
Output:
```text
Ruru 80
Tata 60
```
Kedua object berasal dari class yang sama, tetapi memiliki nilai attribute masing-masing. Mengubah data satu object tidak otomatis mengubah object lainnya.

### 5. Rancang Solusi
Rancang katalog robot:
1. Tentukan attribute yang dimiliki setiap robot: nama, warna, dan energi.
2. Buat class `Robot` dengan `__init__()`.
3. Buat minimal tiga object dengan data berbeda.
4. Tampilkan data setiap object.
5. Periksa agar energi berada pada rentang 0–100.

Gunakan nama robot fiktif. Jangan menyimpan data pribadi.

### 6. Praktik 1 — Membuat Class
```python
class Tanaman:
    def __init__(self, nama, tinggi):
        self.nama = nama
        self.tinggi = tinggi


tanaman_a = Tanaman("Mawar", 12)
print(tanaman_a.nama)
print(tanaman_a.tinggi)
```
Output:
```text
Mawar
12
```
Coba buat object kedua dengan nama dan tinggi berbeda.

### 7. Praktik 2 — Membuat Banyak Object
```python
class KartuKarakter:
    def __init__(self, nama, kekuatan):
        self.nama = nama
        self.kekuatan = kekuatan


kartu_1 = KartuKarakter("Bara", 75)
kartu_2 = KartuKarakter("Embun", 68)

print(kartu_1.nama, kartu_1.kekuatan)
print(kartu_2.nama, kartu_2.kekuatan)
```
Output:
```text
Bara 75
Embun 68
```
Setiap object menyimpan data sendiri walaupun dibuat dari class yang sama.

### 8. Praktik 3 — Memeriksa Nilai Attribute
```python
class Robot:
    def __init__(self, nama, energi):
        self.nama = nama
        self.energi = energi


robot = Robot("Ruru", 85)

if 0 <= robot.energi <= 100:
    print("Energi valid:", robot.energi)
else:
    print("Energi harus 0 sampai 100.")
```
Output:
```text
Energi valid: 85
```
Pemeriksaan ini dilakukan setelah object dibuat. Pada proyek lengkap, validasi juga ditempatkan di dalam class agar aturan diterapkan saat pembuatan object.

### 9. Rangkai Program Lengkap
```python
class Robot:
    def __init__(self, nama, warna, energi):
        if not nama.strip():
            raise ValueError("Nama robot tidak boleh kosong.")
        if not 0 <= energi <= 100:
            raise ValueError("Energi harus 0 sampai 100.")

        self.nama = nama.strip()
        self.warna = warna
        self.energi = energi

    def tampilkan_info(self):
        print(f"Robot: {self.nama}")
        print(f"Warna: {self.warna}")
        print(f"Energi: {self.energi}")


def buat_robot(nama, warna, energi):
    try:
        return Robot(nama, warna, energi)
    except ValueError as error:
        print("Robot tidak dapat dibuat:", error)
        return None


print("=== Katalog Robot Penjelajah ===")
robot_1 = buat_robot("Ruru", "biru", 85)
robot_2 = buat_robot("Tata", "hijau", 70)
robot_3 = buat_robot("   ", "merah", 50)
robot_4 = buat_robot("Kiki", "kuning", 120)

for robot in [robot_1, robot_2]:
    if robot is not None:
        robot.tampilkan_info()
        print("---")
```
Contoh output:
```text
=== Katalog Robot Penjelajah ===
Robot tidak dapat dibuat: Nama robot tidak boleh kosong.
Robot tidak dapat dibuat: Energi harus 0 sampai 100.
Robot: Ruru
Warna: biru
Energi: 85
---
Robot: Tata
Warna: hijau
Energi: 70
---
```
Class memeriksa data saat object dibuat. `raise ValueError` menghentikan pembuatan object yang tidak memenuhi aturan; fungsi pembantu menangkap kesalahan itu agar program dapat melanjutkan.

### 10. Uji Program
- Buat robot dengan nama dan energi valid.
- Buat beberapa robot dengan attribute berbeda.
- Gunakan nama kosong atau hanya spasi: object ditolak.
- Gunakan energi -1 dan 101: object ditolak.
- Gunakan energi 0 dan 100: object diterima.
- Pastikan informasi object pertama tidak berubah ketika object kedua dibuat.

**Kriteria berhasil:** object valid memiliki attribute yang benar; data tidak valid ditolak dengan pesan yang dapat dipahami.

### 11. Debugging
- `NameError`: periksa nama class atau variabel.
- `AttributeError`: pastikan attribute dibuat di `__init__()` dan ejaannya konsisten.
- `TypeError`: periksa jumlah argumen ketika membuat object.
- `ValueError`: periksa aturan validasi nama dan energi.
- Jangan menulis `nama = nama` jika maksudnya menyimpan attribute. Gunakan `self.nama = nama`.

### 12. Rangkuman dan Siap Kirim
- Class adalah rancangan untuk membuat object.
- Object adalah hasil pembuatan dari class.
- Attribute menyimpan data milik object.
- `__init__()` menyiapkan data ketika object dibuat.
- `self` merujuk pada object yang sedang digunakan.
- Satu class dapat membuat banyak object dengan data berbeda.

Checklist:
- [ ] Aku dapat membuat class.
- [ ] Aku dapat membuat beberapa object.
- [ ] Aku dapat membaca attribute object.
- [ ] Aku dapat memeriksa data sebelum object digunakan.

## Project Brief
- **title:** Katalog Robot Penjelajah
- **description:** Buat beberapa object robot dengan nama, warna, dan energi yang berbeda, lalu tampilkan informasi setiap robot.
- **instructions:** Buat class Robot dengan __init__() dan tiga attribute. Tolak nama kosong dan energi di luar rentang 0–100 menggunakan ValueError. Buat minimal dua object valid dan tampilkan informasinya. Uji nama kosong, energi -1, 0, 100, dan 101.
- **referenceUrl:** ""

## Proyek utama — Katalog Robot Penjelajah
Gunakan program lengkap pada node 9. Tambahkan satu robot valid buatanmu sendiri. Pastikan object valid tampil dan object yang tidak memenuhi aturan ditolak.

**Skenario uji:** dua object berbeda; nama kosong/spasi; energi -1, 0, 100, dan 101.
**Kriteria keberhasilan:** setiap object memiliki attribute sendiri; validasi menolak data yang salah tanpa menghentikan program.
**Troubleshooting:** periksa `self`, nama attribute, argumen constructor, dan rentang energi.

## Bonus Mission (opsional)
Tambahkan attribute `jenis_misi` pada setiap robot, misalnya "pemetaan" atau "penyelamatan". Tampilkan jenis misi dalam `tampilkan_info()`. Pastikan setiap object dapat memiliki misi berbeda.

## Cek Pemahaman
**Apa hubungan class dan object dalam Python?**
- **A:** Class adalah hasil cetak object.
- **B:** Class adalah rancangan untuk membuat object.

**Kunci: B.**  
**Feedback benar:** Tepat! Class menjadi rancangan, sedangkan object adalah satu hasil yang dibuat berdasarkan rancangan itu.  
**Feedback salah:** Ingat analogi rancangan robot dan robot yang dibuat dari rancangan tersebut.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

### Soal 1
Apa fungsi utama class?
- A. Menjadi rancangan untuk membuat object.
- B. Mengubah angka menjadi string.
- C. Menyimpan semua program ke file teks.
- D. Mengulang instruksi tanpa batas.

**Kunci: A.** Class mendefinisikan bentuk data dan perilaku yang dapat dimiliki object.

### Soal 2
Apa yang biasanya dilakukan method `__init__()`?
- A. Mengubah object menjadi list.
- B. Menyiapkan attribute ketika object dibuat.
- C. Menghapus class setelah digunakan.
- D. Menjalankan semua file Python di folder.

**Kunci: B.** `__init__()` dipanggil ketika object dibuat dan umum digunakan untuk menyiapkan attribute awal.

### Soal 3
Apa arti `self.nama = nama` di dalam `__init__()`?
- A. Membuat class baru bernama nama.
- B. Menampilkan nama ke layar.
- C. Menyimpan nilai parameter ke attribute object.
- D. Menghapus parameter nama.

**Kunci: C.** `self.nama` adalah attribute milik object, sedangkan `nama` di sisi kanan adalah nilai parameter.

### Soal 4
Jika dua object dibuat dari class yang sama, bagaimana nilai attribute-nya?
- A. Object kedua menghapus object pertama.
- B. Semua attribute berubah menjadi string.
- C. Selalu harus sama.
- D. Dapat berbeda sesuai nilai yang diberikan saat masing-masing dibuat.

**Kunci: D.** Setiap object menyimpan nilai attribute masing-masing.

### Soal 5
Apa yang perlu diperiksa ketika muncul `AttributeError` saat membaca `robot.warna`?
- A. Apakah attribute warna dibuat dan ejaannya benar.
- B. Apakah JSON memiliki tanda koma.
- C. Apakah file CSV memiliki header.
- D. Apakah perulangan menggunakan range.

**Kunci: A.** AttributeError dapat terjadi jika attribute belum dibuat atau nama yang digunakan tidak cocok.

---

# Topik 14 — Method dan Hubungan Antarobjek

## Hasil belajar
Siswa dapat menambahkan method untuk menggambarkan perilaku object, memanggil method, mengirim object sebagai argumen, dan membuat satu object menyimpan hubungan dengan object lain melalui komposisi sederhana.

## 12 learning nodes

### 1. Misi Proyek
Buat Simulasi Tim Penjelajah. Setiap anggota memiliki nama dan energi. Sebuah tim menyimpan beberapa anggota, menampilkan daftar anggota, dan menjalankan kegiatan bersama.

### 2. Kenali Konsep
Object bukan hanya menyimpan data. Object juga dapat melakukan tindakan melalui **method**, yaitu fungsi yang ditulis di dalam class.

Object juga dapat berhubungan dengan object lain. Contohnya, object Tim dapat menyimpan beberapa object Anggota. Hubungan ketika sebuah object memiliki atau menyimpan object lain disebut komposisi.

### 3. Kenali Sintaks
Method ditulis di dalam class dan biasanya menerima `self` sebagai parameter pertama.

```python
class Anggota:
    def __init__(self, nama):
        self.nama = nama

    def sapa(self):
        print("Halo, aku", self.nama)


anggota = Anggota("Nara")
anggota.sapa()
```
Output:
```text
Halo, aku Nara
```
Pemanggilan `anggota.sapa()` menjalankan method untuk object anggota tersebut.

### 4. Baca dan Telusuri Kode
```python
class Anggota:
    def __init__(self, nama, energi):
        self.nama = nama
        self.energi = energi

    def bergerak(self, biaya):
        if biaya <= 0:
            print("Biaya energi harus positif.")
        elif biaya > self.energi:
            print("Energi tidak cukup.")
        else:
            self.energi -= biaya
            print(self.nama, "bergerak. Energi:", self.energi)


anggota = Anggota("Bima", 50)
anggota.bergerak(15)
```
Output:
```text
Bima bergerak. Energi: 35
```
Method dapat membaca dan mengubah attribute object melalui `self`.

### 5. Rancang Solusi
Rancang simulasi tim:
1. Class Anggota menyimpan nama dan energi.
2. Method `bergerak()` mengurangi energi jika cukup.
3. Class Tim menyimpan nama tim dan list anggota.
4. Method `tambah_anggota()` menambahkan object Anggota.
5. Method `tampilkan_anggota()` menampilkan semua anggota.
6. Uji tim kosong, penambahan anggota, dan energi tidak cukup.

### 6. Praktik 1 — Membuat Method
```python
class Lampu:
    def __init__(self, warna):
        self.warna = warna
        self.menyala = False

    def nyalakan(self):
        self.menyala = True
        print("Lampu", self.warna, "menyala.")


lampu = Lampu("kuning")
lampu.nyalakan()
```
Output:
```text
Lampu kuning menyala.
```
Method `nyalakan()` mengubah keadaan object dari mati menjadi menyala.

### 7. Praktik 2 — Object Menjadi Anggota Object Lain
```python
class Anggota:
    def __init__(self, nama):
        self.nama = nama


class Tim:
    def __init__(self, nama):
        self.nama = nama
        self.anggota = []

    def tambah_anggota(self, orang):
        self.anggota.append(orang)


nara = Anggota("Nara")
tim = Tim("Bintang")
tim.tambah_anggota(nara)

print(tim.nama)
print(tim.anggota[0].nama)
```
Output:
```text
Bintang
Nara
```
Tim menyimpan object Anggota di dalam list. Parameter `orang` menerima object, bukan hanya teks nama.

### 8. Praktik 3 — Memeriksa Hubungan Antarobjek
```python
class Anggota:
    def __init__(self, nama):
        self.nama = nama


class Tim:
    def __init__(self, nama):
        self.nama = nama
        self.anggota = []

    def tambah_anggota(self, orang):
        if isinstance(orang, Anggota):
            self.anggota.append(orang)
            print(orang.nama, "bergabung.")
        else:
            print("Data harus berupa object Anggota.")


tim = Tim("Bintang")
tim.tambah_anggota(Anggota("Nara"))
tim.tambah_anggota("Bima")
```
Output:
```text
Nara bergabung.
Data harus berupa object Anggota.
```
`isinstance()` memeriksa apakah nilai merupakan object dari class tertentu. Di sini metode itu menjaga agar tim hanya menerima object Anggota.

### 9. Rangkai Program Lengkap
```python
class Anggota:
    def __init__(self, nama, energi):
        if not nama.strip():
            raise ValueError("Nama anggota tidak boleh kosong.")
        if not 0 <= energi <= 100:
            raise ValueError("Energi harus 0 sampai 100.")

        self.nama = nama.strip()
        self.energi = energi

    def bergerak(self, biaya):
        if biaya <= 0:
            print("Biaya energi harus lebih dari 0.")
            return False
        if biaya > self.energi:
            print(self.nama, "tidak memiliki energi yang cukup.")
            return False

        self.energi -= biaya
        print(self.nama, "bergerak. Energi tersisa:", self.energi)
        return True


class Tim:
    def __init__(self, nama):
        if not nama.strip():
            raise ValueError("Nama tim tidak boleh kosong.")
        self.nama = nama.strip()
        self.anggota = []

    def tambah_anggota(self, orang):
        if not isinstance(orang, Anggota):
            print("Hanya object Anggota yang dapat bergabung.")
            return False

        self.anggota.append(orang)
        print(orang.nama, "bergabung dengan tim", self.nama)
        return True

    def tampilkan_anggota(self):
        print("=== Tim", self.nama, "===")
        if not self.anggota:
            print("Belum ada anggota.")
            return

        for nomor, orang in enumerate(self.anggota, start=1):
            print(f"{nomor}. {orang.nama} — energi {orang.energi}")


print("=== Simulasi Tim Penjelajah ===")
tim = Tim("Bintang")
tim.tampilkan_anggota()

nara = Anggota("Nara", 70)
bima = Anggota("Bima", 30)

tim.tambah_anggota(nara)
tim.tambah_anggota(bima)
tim.tambah_anggota("Sita")

nara.bergerak(20)
bima.bergerak(50)

tim.tampilkan_anggota()
```
Contoh output:
```text
=== Simulasi Tim Penjelajah ===
=== Tim Bintang ===
Belum ada anggota.
Nara bergabung dengan tim Bintang
Bima bergabung dengan tim Bintang
Hanya object Anggota yang dapat bergabung.
Nara bergerak. Energi tersisa: 50
Bima tidak memiliki energi yang cukup.
=== Tim Bintang ===
1. Nara — energi 50
2. Bima — energi 30
```
Object Tim memiliki list berisi object Anggota. Method tim dapat menerima object anggota, sedangkan method anggota mengubah energi milik object itu sendiri.

### 10. Uji Program
- Tampilkan tim sebelum memiliki anggota.
- Tambahkan dua object Anggota.
- Coba tambahkan teks biasa: harus ditolak.
- Jalankan gerakan dengan biaya positif yang lebih kecil dari energi.
- Jalankan gerakan dengan biaya lebih besar dari energi: energi tidak berubah.
- Jalankan gerakan dengan biaya nol atau negatif: ditolak.
- Tampilkan tim lagi dan pastikan energi yang ditampilkan sudah diperbarui.

**Kriteria berhasil:** Tim hanya menerima object Anggota; method anggota mengubah energi dengan aturan yang benar; daftar tim menampilkan keadaan terbaru.

### 11. Debugging
- `AttributeError`: periksa nama method atau attribute.
- `TypeError`: periksa argumen saat memanggil method.
- Object tidak masuk ke tim: pastikan yang dikirim adalah object Anggota, bukan teks nama.
- Energi tidak berubah: periksa cabang kondisi dan pastikan pengurangan dilakukan pada `self.energi`.
- Daftar tidak tampil: pastikan object ditambahkan ke list milik tim.

### 12. Rangkuman dan Siap Kirim
- Method adalah fungsi yang berada di dalam class.
- Method dapat membaca atau mengubah attribute melalui `self`.
- Sebuah object dapat menerima object lain sebagai argumen.
- Komposisi terjadi ketika object menyimpan atau menggunakan object lain.
- List dapat menyimpan beberapa object.
- Periksa tipe object sebelum menambahkannya ke koleksi.

Checklist:
- [ ] Aku dapat membuat dan memanggil method.
- [ ] Aku dapat mengubah attribute melalui method.
- [ ] Aku dapat mengirim object sebagai argumen.
- [ ] Aku dapat membuat satu object menyimpan object lain.

## Project Brief
- **title:** Simulasi Tim Penjelajah
- **description:** Buat aplikasi kecil yang mengelola tim berisi beberapa anggota sebagai object, menampilkan anggota, dan menjalankan kegiatan yang mengubah energi.
- **instructions:** Buat class Anggota dengan nama, energi, dan method bergerak(). Buat class Tim yang menyimpan list object Anggota serta method tambah_anggota() dan tampilkan_anggota(). Tolak tipe object yang salah, energi tidak cukup, biaya nol/negatif, dan data awal yang tidak valid.
- **referenceUrl:** ""

## Proyek utama — Simulasi Tim Penjelajah
Gunakan program lengkap pada node 9. Tambahkan satu anggota dengan energi berbeda dan jalankan dua kegiatan. Periksa bahwa energi hanya berkurang jika biaya valid dan mencukupi.

**Skenario uji:** tim kosong; dua anggota valid; input anggota berupa teks; energi cukup/tidak cukup; biaya 0 dan negatif; daftar akhir.
**Kriteria keberhasilan:** tim menyimpan object Anggota, method mengubah keadaan object, dan daftar akhir mencerminkan nilai terbaru.
**Troubleshooting:** periksa apakah argumen berupa object, bukan string; cek kondisi sebelum mengurangi energi.

## Bonus Mission (opsional)
Tambahkan method `total_energi()` pada Tim untuk menghitung jumlah energi seluruh anggota. Tampilkan total sebelum dan sesudah Nara bergerak. Pratinjau: gunakan `sum()` dengan generator expression sederhana untuk menjumlahkan attribute energi dari setiap object.

## Cek Pemahaman
**Jika object Tim menyimpan beberapa object Anggota di dalam list, hubungan ini merupakan contoh apa?**
- **A:** Pewarisan
- **B:** Komposisi

**Kunci: B.**  
**Feedback benar:** Tepat! Object Tim menyimpan dan mengelola object Anggota. Hubungan ini disebut komposisi.  
**Feedback salah:** Perhatikan bahwa satu object menyimpan object lain sebagai bagian dari datanya. Hubungan ini disebut komposisi.

## Refleksi
1. Apa hal baru yang kamu pelajari hari ini?
2. Bagian mana yang paling kamu suka?
3. Bagian mana yang masih terasa sulit?

## Formal Quiz — 5 soal

### Soal 1
Apa yang dimaksud method?
- A. Nama folder tempat program berjalan.
- B. Fungsi yang didefinisikan di dalam class.
- C. File yang menyimpan seluruh object.
- D. Nilai yang selalu berupa angka.

**Kunci: B.** Method adalah fungsi milik class yang dapat dipanggil melalui object.

### Soal 2
Mengapa method instance biasanya memiliki parameter `self`?
- A. Agar semua object memakai attribute yang sama.
- B. Agar program otomatis membuat file.
- C. Agar method dapat mengakses object yang sedang memanggilnya.
- D. Agar method selalu mengembalikan angka.

**Kunci: C.** `self` merujuk pada object saat ini sehingga method dapat membaca atau mengubah attribute object tersebut.

### Soal 3
Apa yang terjadi jika method mengurangi `self.energi` sebesar biaya yang valid?
- A. Class terhapus dari memori.
- B. File Python berubah menjadi JSON.
- C. Semua object dari class itu pasti berubah.
- D. Attribute energi object tersebut berubah.

**Kunci: D.** Perubahan pada `self.energi` mengubah attribute milik object yang sedang menjalankan method.

### Soal 4
Apa contoh komposisi sederhana?
- A. Object Tim menyimpan beberapa object Anggota.
- B. Program mencetak satu baris teks.
- C. Sebuah angka dikalikan dua.
- D. Sebuah string diubah menjadi huruf besar.

**Kunci: A.** Komposisi menggambarkan object yang memiliki atau menyimpan object lain sebagai bagian dari strukturnya.

### Soal 5
Mengapa method `tambah_anggota()` memeriksa `isinstance(orang, Anggota)`?
- A. Agar list anggota otomatis terurut.
- B. Agar hanya object dengan tipe yang sesuai yang diterima.
- C. Agar nama tim selalu menjadi angka.
- D. Agar energi semua anggota menjadi nol.

**Kunci: B.** Pemeriksaan tipe memastikan data yang ditambahkan benar-benar object Anggota.

---

## Catatan QA Batch 07

- Jumlah topik: 2 (Topik 13–14).
- Learning nodes: 24 (12 per topik).
- Project Brief: 2, masing-masing tepat empat field.
- Proyek utama: 2.
- Bonus Mission: 2.
- Cek Pemahaman: 2, masing-masing dua opsi A/B.
- Refleksi: 2, masing-masing tiga prompt standar.
- Formal Quiz: 10 soal.
- Kunci Topik 13: A-B-C-D-A.
- Kunci Topik 14: B-C-D-A-B.
- Posisi kunci diselaraskan dengan rotasi global blueprint; jawaban benar tetap pada opsi yang sama setelah label diperbarui.
- Runtime Python 3.13.5: kedua proyek utama dijalankan dari script lengkap. Topik 13 output valid dan penolakan nama kosong/energi di luar rentang diverifikasi; Topik 14 kondisi tim kosong, penambahan dua object, penolakan input bertipe salah, energi cukup/tidak cukup, dan daftar akhir diverifikasi. Pengujian terbatas pada proyek utama dan skenario tersebut; snippet praktik/bonus belum seluruhnya diuji.
- Review editorial dan semantik 10 soal Formal Quiz lulus. Belum semua snippet/jalur input diuji dan kompatibilitas lintas versi Python belum diverifikasi.
