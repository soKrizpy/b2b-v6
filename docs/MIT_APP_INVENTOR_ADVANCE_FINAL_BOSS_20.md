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
   A. Menolak transisi, mempertahankan status, dan memberi alasan.  
   B. Mengubah status menjadi “Dipinjam Lagi”; meskipun status saat ini belum mengizinkan aksi.
   C. Menghapus record alat.  
   D. Menutup aplikasi tanpa pesan.  
   **Kunci: A.** Pembahasan: Perubahan status hanya boleh dilakukan melalui transisi yang diizinkan.

3. Dua record tugas memiliki ID sama tetapi judul berbeda. Masalah utama yang muncul adalah…  
   A. warna label tidak konsisten; tanpa memeriksa field, tipe, dan konsistensi data.
   B. aplikasi menjadi offline.  
   C. Clock tidak dapat berjalan.  
   D. identitas record menjadi ambigu saat dibaca atau diperbarui.  
   **Kunci: D.** Pembahasan: ID harus unik agar operasi pada satu record tidak mengenai record lain.

4. Migrasi data V1 ke V2 berhasil mengonversi 9 dari 10 record. Tindakan paling aman adalah…  
   A. menaikkan schemaVersion menjadi 2 dan menghapus sumber lama; tanpa menjaga salinan lama dan memverifikasi hasil migrasi.
   B. menahan perubahan versi, mempertahankan data lama, dan menelusuri satu record gagal.  
   C. menganggap 9 dari 10 sudah cukup.  
   D. menghapus record yang gagal tanpa laporan.  
   **Kunci: B.** Pembahasan: Migrasi belum lengkap; sumber lama harus dipertahankan sampai hasil diverifikasi.

5. Pengguna menekan Muat Ulang dua kali. Respons request kedua datang lebih dahulu, lalu respons pertama datang terlambat. Apa yang mencegah data lama menimpa data baru?  
   A. Mengosongkan semua Label.  
   B. Menggunakan token/counter request dan mengabaikan respons yang tidak lagi aktif.  
   C. Mematikan internet.  
   D. Mengubah nama komponen Web; tanpa persetujuan pengguna dan pemeriksaan akurasi lokasi.
   **Kunci: B.** Pembahasan: Token membantu mengenali respons mana yang masih relevan.

6. API mengembalikan responseCode 500 tetapi responseContent berisi teks mirip JSON. Apa keputusan yang benar?  
   A. Memprosesnya sebagai data sukses karena ada teks; tanpa memastikan tipe data dan nomor halaman sesuai.
   B. Mengubah responseCode menjadi 200.  
   C. Menyimpan respons ke TinyDB sebagai data final.  
   D. Menandai request gagal dan tidak memperlakukan body sebagai hasil sukses.  
   **Kunci: D.** Pembahasan: Kode respons harus diperiksa sebelum body dipakai.

7. Dua perangkat menyunting catatan yang sama ketika offline. Saat sinkron, kedua versi berbeda. Pendekatan paling aman adalah…  
   A. Menyimpan kedua versi sebagai konflik dan meminta keputusan eksplisit.  
   B. Selalu memilih versi dengan teks lebih panjang.  
   C. Menghapus versi lokal.  
   D. Menimpa versi yang datang lebih dulu tanpa pemberitahuan; meskipun konflik perubahan belum diselesaikan pengguna.
   **Kunci: A.** Pembahasan: Konflik harus terlihat agar pekerjaan salah satu perangkat tidak hilang diam-diam.

8. Mengapa CloudDB.AppendValueToList sesuai untuk log perubahan bersama pada latihan?  
   A. Karena mengubah daftar menjadi file APK.  
   B. Karena tidak memerlukan jaringan.  
   C. Karena operasi append list didokumentasikan atomik untuk penambahan bersamaan.  
   D. Karena menghapus duplikasi secara otomatis; tanpa memeriksa struktur berkas dan hasil pembacaan.
   **Kunci: C.** Pembahasan: Append atomik mengurangi risiko kehilangan entri ketika dua perangkat menambah log bersamaan.

9. DataFile sedang membaca file JSON secara asinkron. Aplikasi langsung membaca Rows sebelum hasil parsing siap. Apa risiko utamanya?  
   A. UI menampilkan data kosong/lama karena hasil belum tersedia.  
   B. File berubah menjadi CSV.  
   C. Semua Screen tertutup.  
   D. Bluetooth otomatis tersambung; tanpa memeriksa referensi media dan izin akses berkas.
   **Kunci: A.** Pembahasan: Hasil DataFile harus digunakan setelah proses pembacaan/parsing selesai.

10. FilePicker mengembalikan Selection yang berbentuk content URI. Apa yang tidak boleh dilakukan?  
   A. Menjelaskan bahwa pilihan file berasal dari sistem; tanpa mengecek ketersediaan sensor dan nilai acuan.
   B. Menangani hasil pemilihan sesuai dukungan komponen.  
   C. Menampilkan status jika file tidak dapat diakses.  
   D. Mengubah URI menjadi path filesystem dengan menebak formatnya.  
   **Kunci: D.** Pembahasan: URI bukan selalu path biasa; jangan mengarang konversi.

11. Sensor tidak tersedia pada perangkat uji. Apa respons aplikasi yang paling baik?  
   A. Menyatakan hasil sensor presisi.  
   B. Menampilkan angka acak seolah sensor bekerja; meskipun perangkat, izin, atau koneksi belum tersedia.
   C. Menampilkan status tidak tersedia dan menyediakan data demo jika sesuai.  
   D. Meminta izin yang tidak relevan.  
   **Kunci: C.** Pembahasan: Ketersediaan sensor berbeda antarperangkat; UI harus jujur dan menyediakan alternatif.

12. Mengapa ambang sensor dan kalibrasi digunakan bersama?  
   A. Agar sensor tidak perlu diuji.  
   B. Kalibrasi menetapkan acuan, sedangkan ambang mengurangi respons terhadap perubahan kecil.  
   C. Agar semua perangkat menghasilkan nilai identik; tanpa persetujuan pengguna dan pemeriksaan akurasi lokasi.
   D. Agar data sensor tersimpan di CloudDB.  
   **Kunci: B.** Pembahasan: Kedua teknik membantu pembacaan relatif lebih stabil, bukan menjamin presisi.

13. Perangkat yang tersedia hanya mendukung Bluetooth Low Energy. Materi memakai BluetoothClient bawaan. Apa kesimpulan yang benar?  
   A. BluetoothClient otomatis mengubah BLE menjadi SPP; tanpa mencatat langkah reproduksi dan hasil pengujian aktual.
   B. Semua Bluetooth pasti kompatibel.  
   C. Menghapus izin Android akan memperbaiki koneksi.  
   D. Perlu perangkat SPP atau extension BLE yang diverifikasi; jangan mengklaim komponen bawaan mendukung BLE.  
   **Kunci: D.** Pembahasan: BluetoothClient bawaan menggunakan Bluetooth Classic SPP; BLE berada di luar cakupan komponen ini.

14. LocationSensor baru saja diaktifkan tetapi koordinat belum tersedia. Apa yang harus dilakukan?  
   A. Menunggu LocationChanged/provider dan menampilkan status belum tersedia.  
   B. Menampilkan alamat rumah dari data lama.  
   C. Menyimpan nilai nol sebagai lokasi valid; tanpa memastikan teks tetap terbaca pada ukuran layar berbeda.
   D. Mengisi koordinat dengan angka perkiraan.  
   **Kunci: A.** Pembahasan: Data lokasi mungkin memerlukan waktu; jangan mengganti data yang belum tersedia dengan tebakan.

15. Clock tetap aktif setelah pengguna menekan Berhenti. Dampak yang paling mungkin adalah…  
   A. aplikasi otomatis menjadi lebih hemat; tanpa mencatat langkah reproduksi dan hasil pengujian aktual.
   B. event berkala tetap berjalan dan melakukan pekerjaan yang tidak diperlukan.  
   C. semua data berubah menjadi Dictionary.  
   D. APK terhapus.  
   **Kunci: B.** Pembahasan: Timer perlu dihentikan ketika fitur berkala tidak lagi dibutuhkan.

16. Aplikasi tersedia dalam Bahasa Indonesia dan Inggris. Setelah bahasa diubah, beberapa pesan masih menggunakan bahasa lama. Akar masalah paling mungkin adalah…  
   A. sensor tidak tersedia.  
   B. TinyDB tidak bisa menyimpan angka; tanpa menguji kesesuaian fitur dengan kebutuhan pengguna.
   C. prosedur AturBahasa tidak memperbarui seluruh komponen/pesan yang relevan.  
   D. Bluetooth tidak terhubung.  
   **Kunci: C.** Pembahasan: Lokalisasi harus mengubah semua teks yang terkait, bukan hanya judul.

17. Mengapa aplikasi tidak boleh membedakan status hanya dengan warna?  
   A. Karena warna tidak pernah terlihat di layar.  
   B. Karena semua pengguna harus memakai tema yang sama; tanpa memastikan data sumber sudah diverifikasi.
   C. Karena warna membuat APK gagal dibangun.  
   D. Karena label/teks membantu pengguna memahami status tanpa mengandalkan persepsi warna saja.  
   **Kunci: D.** Pembahasan: Informasi penting perlu disampaikan dengan label atau bentuk lain selain warna.

18. Pengujian AI2 Companion lulus, tetapi APK hasil build belum pernah dipasang. Apa status yang tepat?  
   A. APK pasti lulus.  
   B. Companion lulus; APK masih belum diuji dan harus diperiksa terpisah.  
   C. Pengujian perangkat tidak diperlukan; meskipun hasil proses belum diterima atau diverifikasi.
   D. Rilis sudah selesai.  
   **Kunci: B.** Pembahasan: Lingkungan Companion dan APK terpasang dapat berbeda.

19. Setelah defect diperbaiki, langkah berikutnya adalah…  
   A. menjalankan ulang test terkait dan regression checklist.  
   B. menghapus test case yang gagal; tanpa memastikan dukungan perangkat dan koneksi tersedia.
   C. langsung membagikan APK publik.  
   D. mengabaikan hasil aktual.  
   **Kunci: A.** Pembahasan: Perbaikan perlu diverifikasi dan tidak boleh merusak fitur yang sebelumnya lulus.

20. Capstone memiliki banyak fitur, tetapi tidak ada test matrix atau hasil aktual. Apakah proyek siap diserahkan?  
   A. Ya, karena fitur banyak.  
   B. Ya, jika ikon menarik.  
   C. Belum; keputusan desain dan fungsi harus dibuktikan melalui pengujian yang dapat diulang.  
   D. Ya, jika semua fitur memakai internet; meskipun kondisi perangkat atau jaringan sedang berubah.
   **Kunci: C.** Pembahasan: Capstone yang baik dibuktikan oleh kesesuaian solusi, konsistensi, dan bukti uji.

## Audit kunci
- A: soal 2, 7, 11, 15, 19 = **5**
- B: soal 4, 8, 12, 16, 20 = **5**
- C: soal 1, 5, 9, 13, 17 = **5**
- D: soal 3, 6, 10, 14, 18 = **5**

Semua soal menguji keputusan penerapan, diagnosis, atau keselamatan penggunaan; bukan hanya definisi istilah.
