# Python Advance — Final Boss (20 Soal Integratif)

**Sasaran:** SMA · Python 3.12+ · standard library only  
**Status:** Draft asesmen; kunci A/B/C/D disusun 5 soal per opsi.  
**Petunjuk:** Pilih satu jawaban paling tepat. Baca penjelasan setelah menjawab untuk memahami alasan.

## Soal

1. Sebuah fungsi menerima daftar proyek dan hanya bertugas memvalidasi kode proyek. Prinsip desain apa yang paling tepat?
   A. Gabungkan validasi, input terminal, dan penyimpanan dalam satu fungsi.
   B. Pisahkan validasi sebagai fungsi dengan input dan hasil yang jelas.
   C. Simpan daftar proyek pada variabel global yang dapat diubah semua modul.
   D. Buat fungsi validasi mencetak hasil dan tidak mengembalikan nilai.
   **Kunci: B.** Satu tanggung jawab dan kontrak fungsi yang jelas memudahkan pengujian serta pemakaian ulang.

2. Mengapa dataclass tetap perlu validasi ketika data dibaca dari JSON?
   A. JSON selalu berisi objek Python.
   B. Dataclass otomatis memeriksa semua aturan bisnis.
   C. JSON tidak dapat menyimpan angka.
   D. Data eksternal dapat memiliki field atau nilai yang tidak sesuai aturan aplikasi.
   **Kunci: D.** Anotasi dan dataclass tidak otomatis menjamin data eksternal valid.

3. Diberikan `nilai = [4, 7, 10]`. Apa hasil `[x // 2 for x in nilai if x > 5]`?
   A. `[3, 5]`
   B. `[2, 3, 5]`
   C. `[7, 10]`
   D. `[3]`
   **Kunci: A.** Filter memilih 7 dan 10, lalu pembagian bulat menghasilkan 3 dan 5.

4. Apa yang terjadi ketika generator sudah mengeluarkan semua item dan dipanggil dengan `next()` tanpa nilai default?
   A. Generator kembali ke awal.
   B. Menghasilkan string kosong.
   C. Memunculkan StopIteration.
   D. Membuat generator baru.
   **Kunci: C.** StopIteration menandai iterator telah habis.

5. Decorator mencatat durasi fungsi. Mengapa wrapper perlu memakai `try/finally` jika waktu akhir harus dicatat juga saat fungsi gagal?
   A. Agar exception berubah menjadi None.
   B. Agar pencatatan akhir berjalan ketika alur keluar, termasuk karena exception.
   C. Agar fungsi selalu dipanggil dua kali.
   D. Agar metadata fungsi terhapus.
   **Kunci: B.** finally menjalankan pembersihan/pencatatan akhir tanpa harus menelan exception.

6. Saat menulis ke file latihan dan memastikan file ditutup meski terjadi exception, pendekatan apa yang paling tepat?
   A. Membuka file dan membiarkannya terbuka.
   B. Mengandalkan program ditutup oleh sistem operasi.
   C. Menggunakan print untuk menyimpan data.
   D. Menggunakan context manager `with`.
   **Kunci: D.** with mengelola siklus hidup file dan menutupnya ketika blok selesai.

7. Fungsi rekursif memanggil dirinya dengan argumen yang sama dan tidak memiliki kondisi berhenti. Apa risiko utamanya?
   A. Pemanggilan terus berlanjut hingga batas rekursi tercapai.
   B. Hasil otomatis menjadi set.
   C. Python mengubahnya menjadi loop.
   D. Fungsi hanya berjalan satu kali.
   **Kunci: A.** Base case yang dapat dicapai diperlukan untuk menghentikan rekursi.

8. Antrean prioritas menggunakan `heapq` dengan angka prioritas terkecil paling penting. Tuple apa yang membantu menjaga urutan masuk untuk prioritas sama?
   A. `(judul, prioritas)`
   B. `(prioritas, dictionary)` tanpa aturan
   C. `(prioritas, nomor_urut, judul)`
   D. `(nomor_urut, judul)`
   **Kunci: C.** Nomor urut unik memecahkan seri dan menghindari perbandingan payload.

9. Mengapa binary search tidak tepat digunakan langsung pada list yang belum terurut?
   A. Binary search hanya menerima string.
   B. Pembagian ruang pencarian bergantung pada urutan data.
   C. Binary search selalu menghapus item.
   D. List tidak dapat diindeks.
   **Kunci: B.** Tanpa urutan, keputusan membuang separuh rentang tidak dapat dipercaya.

10. Pola regex `^ID-\d{3}$` digunakan dengan fullmatch. Teks mana yang sesuai?
    A. `X-ID-123`
    B. `ID-12`
    C. `ID-1234`
    D. `ID-123`
    **Kunci: D.** Pola meminta seluruh string terdiri dari ID-, tepat tiga digit.

11. Mengapa program inventaris file sebaiknya dibatasi pada folder latihan?
    A. Agar operasi file tidak tanpa sengaja memengaruhi lokasi lain.
    B. Agar semua file menjadi read-only.
    C. Agar glob selalu menemukan file.
    D. Agar Path berubah menjadi URL.
    **Kunci: A.** Pembatasan cakupan mengurangi risiko perubahan atau penghapusan yang tidak disengaja.

12. Pesan mana yang paling aman untuk log diagnostik?
    A. Seluruh password pengguna agar mudah dilacak.
    B. Token akses lengkap agar debug cepat.
    C. "Validasi gagal: format nilai tidak sesuai" tanpa menyalin data rahasia.
    D. Seluruh isi file pribadi pada setiap error.
    **Kunci: C.** Log harus memberi konteks operasional tanpa membocorkan rahasia atau data pribadi.

13. Sebuah unit test memakai Mock sebagai pengganti pembaca data. Apa yang sebenarnya diuji?
    A. Ketersediaan server produksi.
    B. Perilaku unit saat dependensi tiruan memberikan hasil yang ditentukan.
    C. Kecepatan jaringan internet.
    D. Keamanan database sungguhan.
    **Kunci: B.** Mock mengisolasi unit dan tidak membuktikan integrasi eksternal.

14. Setelah refactoring, hasil fungsi berubah pada satu input batas. Apa tindakan yang tepat?
    A. Abaikan karena kode lebih pendek.
    B. Hapus test yang gagal.
    C. Klaim optimasi berhasil.
    D. Periksa perubahan perilaku dan pulihkan kontrak yang diharapkan sebelum menerima refactor.
    **Kunci: D.** Refactoring harus mempertahankan perilaku yang disepakati.

15. Kapan ThreadPoolExecutor dapat berguna?
    A. Untuk mengatur beberapa operasi I/O blocking yang dapat berjalan bersamaan.
    B. Untuk menjamin semua perhitungan Python menjadi lebih cepat.
    C. Untuk mengganti semua fungsi menjadi async.
    D. Untuk menghindari validasi input.
    **Kunci: A.** Thread pool sering membantu tugas I/O-bound, tetapi manfaatnya bergantung karakter pekerjaan.

16. Apa risiko memanggil `time.sleep()` dalam coroutine pada event loop?
    A. Coroutine berubah menjadi dataclass.
    B. Semua task selesai lebih cepat.
    C. Event loop terblokir selama sleep.
    D. File JSON otomatis tersimpan.
    **Kunci: C.** Operasi blocking menghambat coroutine lain pada event loop yang sama.

17. Program membaca JSON rusak. Apa strategi paling aman untuk file data?
    A. Ganti file dengan list kosong tanpa konfirmasi.
    B. Pertahankan file lama, laporkan masalah, dan hentikan penyimpanan otomatis.
    C. Hapus folder proyek.
    D. Mengabaikan error lalu menulis data parsial.
    **Kunci: B.** File rusak mungkin masih diperlukan untuk pemulihan; jangan menimpanya diam-diam.

18. Mengapa fungsi storage dan service dipisahkan dalam aplikasi modular?
    A. Agar semua modul mengakses variabel global.
    B. Agar JSON tidak perlu divalidasi.
    C. Agar CLI berjalan tanpa input.
    D. Agar aturan bisnis tidak terikat langsung pada mekanisme baca/tulis file.
    **Kunci: D.** Pemisahan tanggung jawab memudahkan pengujian dan perubahan implementasi.

19. Saat membandingkan dua algoritma dengan timeit, kesimpulan apa yang paling bertanggung jawab?
    A. Satu hasil pada satu perangkat berlaku universal.
    B. Algoritma yang lebih singkat pasti tercepat.
    C. Ulangi pengukuran, periksa kesetaraan hasil, dan laporkan lingkungan serta variasinya.
    D. Abaikan ukuran input.
    **Kunci: C.** Pengukuran perlu konteks dan pengulangan; kebenaran hasil tetap prioritas.

20. Apa urutan yang paling tepat untuk mengembangkan capstone yang dapat dipelihara?
    A. Tentukan model dan kontrak, pisahkan service/storage/CLI, uji aturan, lalu integrasikan.
    B. Tulis semua fitur dalam satu fungsi panjang, kemudian hapus test.
    C. Mulai dengan optimasi tanpa baseline.
    D. Simpan data pengguna asli agar contoh terlihat nyata.
    **Kunci: A.** Desain tanggung jawab, validasi, dan pengujian sejak awal membangun fondasi yang mudah dirawat.

## Kunci dan distribusi

| Opsi | Nomor soal | Jumlah |
|---|---|---:|
| A | 3, 7, 11, 15, 19 | 5 |
| B | 1, 5, 9, 13, 17 | 5 |
| C | 4, 8, 12, 16, 20 | 5 |
| D | 2, 6, 10, 14, 18 | 5 |

Semua soal memiliki empat opsi dan penjelasan. Kunci disebar seimbang; panjang opsi benar tidak dirancang selalu lebih panjang.
