# MIT App Inventor Advance — Final Boss (20 Soal)

**Cakupan:** Topik 1–16.  
**Format:** 20 soal pilihan ganda A/B/C/D, satu jawaban benar per soal.  
**Distribusi kunci:** A=5, B=5, C=5, D=5.  
**Catatan runtime:** Pembahasan Final Boss disimpan di dokumen editorial ini. Kontrak runtime sebelumnya tidak mensyaratkan kolom pembahasan Final Boss; jangan membuat schema atau mekanisme baru hanya untuk memindahkannya.

## Soal

1. Aplikasi inventaris memiliki dua Screen. Daftar di Screen1 dapat diurutkan ulang. Cara paling kuat agar ScreenDetail tetap membuka barang yang benar adalah…  
   A. Mengirim teks judul yang terlihat lalu menganggapnya selalu unik.  
   B. Mengirim indeks daftar dan menganggap urutan tidak pernah berubah.  
   C. Mengirim ID record terpilih lalu mencari record berdasarkan ID.  
   D. Membuka ScreenDetail tanpa nilai awal.  
   **Kunci: C.** Pembahasan: ID record adalah identitas stabil; indeks dan label tampilan dapat berubah.

2. Status alat saat ini “Dipinjam”. Pengguna menekan tombol Pinjam sekali lagi. Apa yang harus dilakukan aplikasi?  
   A. Tolak transisi; jaga status.  
   B. Mengubah status menjadi “Dipinjam Lagi”.
   C. Menghapus record alat.  
   D. Menutup aplikasi tanpa pesan.  
   **Kunci: A.** Pembahasan: Perubahan status hanya boleh dilakukan melalui transisi yang diizinkan.

3. Dua record tugas memiliki ID sama tetapi judul berbeda. Masalah utama yang muncul adalah…  
   A. warna label tidak konsisten.
   B. aplikasi menjadi offline.  
   C. Clock tidak dapat berjalan.  
   D. ID record jadi ambigu.  
   **Kunci: D.** Pembahasan: ID harus unik agar operasi pada satu record tidak mengenai record lain.

4. Migrasi data V1 ke V2 berhasil mengonversi 9 dari 10 record. Tindakan paling aman adalah…  
   A. menaikkan schemaVersion menjadi 2 dan menghapus sumber lama.
   B. Tahan versi; telusuri record gagal.  
   C. menganggap 9 dari 10 sudah cukup.  
   D. menghapus record yang gagal tanpa laporan.  
   **Kunci: B.** Pembahasan: Migrasi belum lengkap; sumber lama harus dipertahankan sampai hasil diverifikasi.

5. Pengguna menekan Muat Ulang dua kali. Respons request kedua datang lebih dahulu, lalu respons pertama datang terlambat. Apa yang mencegah data lama menimpa data baru?  
   A. Mengosongkan semua Label.  
   B. Cek token request.  
   C. Mematikan internet.  
   D. Mengubah nama komponen Web.
   **Kunci: B.** Pembahasan: Token membantu mengenali respons mana yang masih relevan.

6. API mengembalikan responseCode 500 tetapi responseContent berisi teks mirip JSON. Apa keputusan yang benar?  
   A. Memprosesnya sebagai data sukses karena ada teks.
   B. Mengubah responseCode menjadi 200.  
   C. Menyimpan respons ke TinyDB sebagai data final.  
   D. Tandai gagal; abaikan body.  
   **Kunci: D.** Pembahasan: Kode respons harus diperiksa sebelum body dipakai.

7. Dua perangkat menyunting catatan yang sama ketika offline. Saat sinkron, kedua versi berbeda. Pendekatan paling aman adalah…  
   A. Simpan dua versi; minta pilihan.  
   B. Selalu memilih versi dengan teks lebih panjang.  
   C. Menghapus versi lokal.  
   D. Menimpa versi yang datang lebih dulu tanpa pemberitahuan.
   **Kunci: A.** Pembahasan: Konflik harus terlihat agar pekerjaan salah satu perangkat tidak hilang diam-diam.

8. Mengapa CloudDB.AppendValueToList sesuai untuk log perubahan bersama pada latihan?  
   A. Karena mengubah daftar menjadi file APK.  
   B. Karena tidak memerlukan jaringan.  
   C. Append list bersifat atomik.  
   D. Karena menghapus duplikasi secara otomatis.
   **Kunci: C.** Pembahasan: Append atomik mengurangi risiko kehilangan entri ketika dua perangkat menambah log bersamaan.

9. DataFile sedang membaca file JSON secara asinkron. Aplikasi langsung membaca Rows sebelum hasil parsing siap. Apa risiko utamanya?  
   A. Data UI bisa usang.  
   B. File berubah menjadi CSV.  
   C. Semua Screen tertutup.  
   D. Bluetooth otomatis tersambung.
   **Kunci: A.** Pembahasan: Hasil DataFile harus digunakan setelah proses pembacaan/parsing selesai.

10. FilePicker mengembalikan Selection yang berbentuk content URI. Apa yang tidak boleh dilakukan?  
   A. Menjelaskan bahwa pilihan file berasal dari sistem.
   B. Menangani hasil pemilihan sesuai dukungan komponen.  
   C. Menampilkan status jika file tidak dapat diakses.  
   D. Mengubah URI menjadi path filesystem dengan menebak formatnya.  
   **Kunci: D.** Pembahasan: URI bukan selalu path biasa; jangan mengarang konversi.

11. Sensor tidak tersedia pada perangkat uji. Apa respons aplikasi yang paling baik?  
   A. Menyatakan hasil sensor presisi.  
   B. Menampilkan angka acak seolah sensor bekerja.
   C. Tandai sensor tak tersedia; sediakan demo.  
   D. Meminta izin yang tidak relevan.  
   **Kunci: C.** Pembahasan: Ketersediaan sensor berbeda antarperangkat; UI harus jujur dan menyediakan alternatif.

12. Mengapa ambang sensor dan kalibrasi digunakan bersama?  
   A. Agar sensor tidak perlu diuji.  
   B. Kalibrasi jadi acuan; ambang meredam noise.  
   C. Agar semua perangkat menghasilkan nilai identik.
   D. Agar data sensor tersimpan di CloudDB.  
   **Kunci: B.** Pembahasan: Kedua teknik membantu pembacaan relatif lebih stabil, bukan menjamin presisi.

13. Perangkat yang tersedia hanya mendukung Bluetooth Low Energy. Materi memakai BluetoothClient bawaan. Apa kesimpulan yang benar?  
   A. BluetoothClient otomatis mengubah BLE menjadi SPP.
   B. Semua Bluetooth pasti kompatibel.  
   C. Menghapus izin Android akan memperbaiki koneksi.  
   D. Pakai SPP atau extension BLE teruji.  
   **Kunci: D.** Pembahasan: BluetoothClient bawaan menggunakan Bluetooth Classic SPP; BLE berada di luar cakupan komponen ini.

14. LocationSensor baru saja diaktifkan tetapi koordinat belum tersedia. Apa yang harus dilakukan?  
   A. Tunggu event lokasi; tampilkan status.  
   B. Menampilkan alamat rumah dari data lama.  
   C. Menyimpan nilai nol sebagai lokasi valid.
   D. Mengisi koordinat dengan angka perkiraan.  
   **Kunci: A.** Pembahasan: Data lokasi mungkin memerlukan waktu; jangan mengganti data yang belum tersedia dengan tebakan.

15. Clock tetap aktif setelah pengguna menekan Berhenti. Dampak yang paling mungkin adalah…  
   A. aplikasi otomatis menjadi lebih hemat.
   B. Timer tetap berjalan tanpa perlu.  
   C. semua data berubah menjadi Dictionary.  
   D. APK terhapus.  
   **Kunci: B.** Pembahasan: Timer perlu dihentikan ketika fitur berkala tidak lagi dibutuhkan.

16. Aplikasi tersedia dalam Bahasa Indonesia dan Inggris. Setelah bahasa diubah, beberapa pesan masih menggunakan bahasa lama. Akar masalah paling mungkin adalah…  
   A. sensor tidak tersedia.  
   B. TinyDB tidak bisa menyimpan angka.
   C. Perbarui semua teks.  
   D. Bluetooth tidak terhubung.  
   **Kunci: C.** Pembahasan: Lokalisasi harus mengubah semua teks yang terkait, bukan hanya judul.

17. Mengapa aplikasi tidak boleh membedakan status hanya dengan warna?  
   A. Karena warna tidak pernah terlihat di layar.  
   B. Karena semua pengguna harus memakai tema yang sama.
   C. Karena warna membuat APK gagal dibangun.  
   D. Sampaikan status lewat label/teks.  
   **Kunci: D.** Pembahasan: Informasi penting perlu disampaikan dengan label atau bentuk lain selain warna.

18. Pengujian AI2 Companion lulus, tetapi APK hasil build belum pernah dipasang. Apa status yang tepat?  
   A. APK pasti lulus.  
   B. Companion lulus; APK belum diuji.  
   C. Pengujian perangkat tidak diperlukan.
   D. Rilis sudah selesai.  
   **Kunci: B.** Pembahasan: Lingkungan Companion dan APK terpasang dapat berbeda.

19. Setelah defect diperbaiki, langkah berikutnya adalah…  
   A. Uji ulang dan cek regresi.  
   B. menghapus test case yang gagal.
   C. langsung membagikan APK publik.  
   D. mengabaikan hasil aktual.  
   **Kunci: A.** Pembahasan: Perbaikan perlu diverifikasi dan tidak boleh merusak fitur yang sebelumnya lulus.

20. Capstone memiliki banyak fitur, tetapi tidak ada test matrix atau hasil aktual. Apakah proyek siap diserahkan?  
   A. Ya, karena fitur banyak.  
   B. Ya, jika ikon menarik.  
   C. Belum; wajib ada bukti uji.  
   D. Ya, jika semua fitur memakai internet.
   **Kunci: C.** Pembahasan: Capstone yang baik dibuktikan oleh kesesuaian solusi, konsistensi, dan bukti uji.

## Audit kunci
- A: soal 2, 7, 11, 15, 19 = **5**
- B: soal 4, 8, 12, 16, 20 = **5**
- C: soal 1, 5, 9, 13, 17 = **5**
- D: soal 3, 6, 10, 14, 18 = **5**

Semua soal menguji keputusan penerapan, diagnosis, atau keselamatan penggunaan; bukan hanya definisi istilah.
