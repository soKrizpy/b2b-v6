# Scratch Advance — Batch 4 (Topik 13–16)

Status: draft kurikulum untuk audit; belum diaktifkan pada aplikasi.
Target: siswa SMP. Sistem pembelajaran dan asesmen mengikuti pola Modul 29 tanpa menambah tahap atau aturan baru.

## Topik 13 — Optimasi Performa dan Pengelolaan Sumber Daya

### Tujuan
Siswa mampu mengukur perilaku proyek, menemukan bagian yang boros, memilih optimasi yang tepat, lalu membandingkan hasil sebelum dan sesudah perubahan.

### 12 Learning Nodes
1. **Mengapa performa penting?** Kenali gejala proyek lambat: respons terlambat, animasi tersendat, atau terlalu banyak objek aktif.
2. **Uji sebelum mengubah.** Scratch tidak menyediakan profiler performa bawaan. Jalankan skenario yang sama beberapa kali dan catat ukuran yang dapat diamati, seperti waktu dengan timer proyek, jumlah clone, atau jumlah pemeriksaan.
3. **Temukan sumber beban.** Periksa loop terus-menerus, clone berlebihan, pemeriksaan berulang, dan pembaruan tampilan yang tidak diperlukan.
4. **Biaya pengulangan.** Bandingkan satu pemeriksaan dengan pemeriksaan yang dilakukan terus-menerus pada setiap frame.
5. **Pilih event yang tepat.** Gunakan event saat tindakan memang terjadi, bukan polling terus-menerus tanpa kebutuhan.
6. **Kurangi pekerjaan berulang.** Simpan hasil perhitungan yang masih berlaku dalam variabel, lalu hitung ulang hanya ketika input berubah.
7. **Kelola clone.** Buat clone hanya saat diperlukan dan hapus saat tugasnya selesai.
8. **Batasi frekuensi pembaruan.** Perbarui skor, teks, atau efek hanya ketika nilainya berubah.
9. **Sederhanakan algoritma.** Hindari pencarian atau pemeriksaan ganda untuk data yang sama.
10. **Optimasi tanpa merusak hasil.** Pastikan perubahan performa tidak mengubah aturan permainan atau hasil yang diharapkan.
11. **Bandingkan hasil.** Ulangi skenario uji awal dan catat perbedaan respons, jumlah clone, atau langkah yang dijalankan.
12. **Sampaikan bukti.** Jelaskan masalah, perubahan, hasil uji, dan kompromi dari optimasi yang dipilih.

### Project Brief
- **title:** Eco Runner — Optimasi Proyek
- **description:** Perbaiki proyek runner dengan banyak clone rintangan dan pemeriksaan yang berjalan terlalu sering.
- **instructions:** Buat versi awal, tentukan skenario uji yang dapat diulang, catat gejalanya dengan timer/variabel penghitung buatan sendiri, optimalkan loop dan clone, lalu jalankan skenario yang sama. Scratch tidak menyediakan profiler bawaan; tunjukkan bukti sebelum dan sesudah dari pengukuran proyek.
- **referenceUrl:** https://scratch.mit.edu/projects/editor/

### Proyek Utama
Buat runner dengan pemain, rintangan, skor, dan kondisi selesai. Rancang skenario uji tetap: durasi sama, pola rintangan sama, kondisi awal sama, dan jumlah percobaan sama untuk versi awal maupun versi optimasi. Gunakan timer Scratch untuk mencatat durasi, variabel penghitung untuk jumlah clone maksimum/total, dan penghitung pemeriksaan atau update. Catat metrik sebelum mengubah proyek. Optimalkan pembuatan/penghapusan clone, hindari pemeriksaan yang tidak perlu, dan simpan hasil perhitungan yang dapat digunakan kembali. Bandingkan kedua versi dengan kondisi uji yang setara; jangan menyebut satu versi lebih cepat hanya berdasarkan kesan.

**Pengujian:** mulai ulang beberapa kali; pastikan pemain tetap bisa menghindar; skor tetap akurat; clone dibersihkan saat selesai; dan versi optimasi menghasilkan perilaku permainan yang sama.

**Kesalahan umum dan debugging:** clone menumpuk karena tidak dihapus; skor tertinggal karena pembaruan terlalu jarang; variabel cache tidak diperbarui setelah input berubah; optimasi menghapus pemeriksaan penting. Periksa satu perubahan pada satu waktu.

### Misi Bonus
Tambahkan pilihan kualitas efek (normal/ringan). Dalam mode ringan, kurangi efek dekoratif tanpa mengubah aturan, kontrol, atau informasi penting.

### Cek Pemahaman
1. Mengapa pengukuran sebelum optimasi diperlukan?
   - A. Agar perubahan dapat dibandingkan dengan kondisi awal yang sama.
   - B. Agar semua skrip harus diganti.
   **Kunci: A**

Umpan balik: kondisi awal menjadi pembanding. Tanpa pengukuran awal pada skenario yang sama, dampak optimasi sulit dinilai.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal
1. Langkah paling tepat sebelum mengoptimalkan proyek adalah...
   - A. Menghapus semua efek.
   - B. Mengukur dan mencatat perilaku pada skenario uji.
   - C. Mengganti seluruh sprite.
   - D. Menambah lebih banyak loop.
   **Kunci: B**

Pembahasan: Pengukuran awal menjadi baseline. Gunakan skenario yang sama agar perbandingan sebelum dan sesudah optimasi adil.
2. Clone yang sudah menyelesaikan tugas sebaiknya...
   - A. Dibiarkan selamanya.
   - B. Disembunyikan tetapi terus berjalan.
   - C. Dihapus agar tidak membebani proyek.
   - D. Dibuat menjadi clone baru.
   **Kunci: C**

Pembahasan: Clone yang sudah menyelesaikan tugas perlu dihapus agar tidak terus menjalankan skrip dan memakai sumber daya.
3. Cache hasil perhitungan paling berguna ketika...
   - A. Perhitungan mahal dan input jarang berubah.
   - B. Nilai harus selalu acak.
   - C. Hasil tidak pernah digunakan.
   - D. Setiap frame selalu membutuhkan input baru.
   **Kunci: A**

Pembahasan: Cache berguna ketika perhitungan cukup mahal dan input jarang berubah; perbarui hasil cache saat input terkait berubah.
4. Mengganti polling tanpa henti dengan event yang sesuai dapat...
   - A. Menghilangkan semua bug secara otomatis.
   - B. Membuat proyek tidak membutuhkan pengujian.
   - C. Mengurangi pemeriksaan yang tidak diperlukan.
   - D. Menjamin jumlah sprite selalu satu.
   **Kunci: C**

Pembahasan: Event yang tepat dapat menjalankan respons hanya saat kejadian berlangsung, sehingga pemeriksaan berulang yang tidak diperlukan berkurang.
5. Optimasi dinilai berhasil jika...
   - A. Kode menjadi lebih panjang.
   - B. Hasil penting tetap benar dan pengujian menunjukkan perbaikan.
   - C. Semua variabel dihapus.
   - D. Efek visual tidak dapat digunakan.
   **Kunci: B**

Pembahasan: Optimasi berhasil jika hasil dan aturan penting tetap benar serta pengujian pada kondisi setara menunjukkan perbaikan.

## Topik 14 — Pengalaman Pengguna dan Aksesibilitas

### Tujuan
Siswa mampu merancang antarmuka yang mudah dipahami, memberi umpan balik yang jelas, dan dapat digunakan oleh lebih banyak pemain.

### 12 Learning Nodes
1. **Kenali pengguna.** Tentukan siapa yang akan mencoba proyek dan kebutuhan dasarnya.
2. **Susun hierarki visual.** Buat informasi terpenting paling mudah ditemukan.
3. **Buat instruksi ringkas.** Gunakan kalimat langsung dan contoh kontrol yang jelas.
4. **Berikan umpan balik.** Tampilkan respons ketika tombol ditekan, item diambil, atau aksi gagal.
5. **Jangan mengandalkan warna saja.** Bedakan status dengan ikon, teks, bentuk, atau pola selain warna.
6. **Jaga kontras.** Pastikan teks dan objek penting mudah terlihat terhadap latar.
7. **Pilih ukuran teks.** Gunakan teks yang terbaca dan hindari menumpuk terlalu banyak informasi.
8. **Sediakan kontrol yang konsisten.** Gunakan pemetaan tombol yang mudah diingat dan jelaskan sejak awal.
9. **Pertimbangkan alternatif interaksi.** Bila memungkinkan, sediakan pilihan tombol yang mudah dijangkau dan hindari ketergantungan pada gerakan presisi.
10. **Atur gerak dan suara.** Beri pilihan mengurangi efek bergerak atau mematikan suara bila efek bukan bagian wajib dari informasi.
11. **Uji dengan pengguna.** Amati orang lain mencoba proyek tanpa langsung memberi petunjuk.
12. **Perbaiki berdasarkan bukti.** Catat kebingungan pengguna dan revisi bagian yang menjadi hambatan.

### Project Brief
- **title:** Accessible Arcade — Game untuk Banyak Pemain
- **description:** Rancang game singkat dengan instruksi, indikator status, dan kontrol yang jelas serta pilihan mengurangi efek.
- **instructions:** Buat layar petunjuk, permainan, indikator berhasil/gagal, dan pengaturan suara/efek. Uji oleh teman dan catat bagian yang membingungkan.
- **referenceUrl:** https://scratch.mit.edu/projects/editor/

### Proyek Utama
Buat game arcade satu layar dengan kontrol sederhana. Informasi status harus dapat dikenali tanpa mengandalkan warna saja, misalnya ikon dan teks untuk nyawa atau energi. Pastikan kontras dan ukuran teks cukup. Tambahkan opsi suara mati dan mode efek sederhana. Tampilkan umpan balik saat aksi berhasil atau tidak berhasil.

**Pengujian:** minta minimal satu teman mencoba tanpa arahan lisan; cek apakah instruksi dipahami; cek status dapat dibaca; pastikan kontrol konsisten; bandingkan penggunaan dengan suara/efek aktif dan nonaktif.

**Kesalahan umum dan debugging:** teks terlalu kecil; warna status sulit dibedakan; tombol tidak memberi umpan balik; mode senyap justru menghilangkan informasi penting. Gunakan teks/ikon sebagai pengganti informasi yang sebelumnya hanya disampaikan lewat suara atau warna.

### Misi Bonus
Tambahkan pilihan ukuran teks atau tingkat kontras tambahan menggunakan kostum/latar alternatif yang tetap konsisten dengan tata letak. Fokus pada aksesibilitas yang dapat kamu bangun dan uji di dalam proyek; jangan mengklaim dukungan universal untuk screen reader atau seluruh platform hanya dari rancangan Scratch.

### Cek Pemahaman
1. Mengapa status permainan tidak boleh dibedakan hanya dengan warna?
   - A. Agar warna tidak boleh dipakai.
   - B. Karena bentuk, ikon, atau teks memberi petunjuk tambahan bagi lebih banyak pengguna.
   **Kunci: B**

Umpan balik: penanda tambahan seperti ikon dan teks membantu pengguna membedakan status meskipun mereka sulit membedakan warna tertentu.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal
1. Hierarki visual membantu pengguna untuk...
   - A. Menemukan informasi penting dengan lebih cepat.
   - B. Menghilangkan semua teks.
   - C. Mengacak letak tombol.
   - D. Menambah jumlah sprite.
   **Kunci: A**

Pembahasan: Hierarki visual menempatkan informasi penting agar pengguna lebih cepat menemukan hal yang perlu diperhatikan.
2. Indikator nyawa yang aksesibel sebaiknya...
   - A. Hanya berubah dari hijau ke merah.
   - B. Tidak pernah berubah.
   - C. Menggunakan warna disertai angka, ikon, atau teks.
   - D. Disembunyikan selama permainan.
   **Kunci: C**

Pembahasan: Angka, ikon, atau teks memberi petunjuk tambahan sehingga status tetap dapat dibedakan tanpa mengandalkan warna saja.
3. Umpan balik yang baik setelah tombol ditekan adalah...
   - A. Tidak ada perubahan apa pun.
   - B. Respons yang jelas bahwa aksi diterima.
   - C. Mengulang instruksi dari awal setiap saat.
   - D. Menutup permainan.
   **Kunci: B**

Pembahasan: Umpan balik memberi tahu pengguna bahwa tindakan mereka diterima atau menghasilkan respons.
4. Mode mengurangi efek seharusnya...
   - A. Menghapus informasi skor.
   - B. Mengubah aturan permainan diam-diam.
   - C. Menonaktifkan semua kontrol.
   - D. Mengurangi gerak dekoratif tanpa menghilangkan informasi penting.
   **Kunci: D**

Pembahasan: Mode efek sederhana sebaiknya mengurangi gerak dekoratif, tetapi tetap mempertahankan informasi dan kontrol penting.
5. Pengujian kegunaan paling kuat dilakukan dengan...
   - A. Meminta orang lain mencoba dan mengamati kesulitannya.
   - B. Menebak kebutuhan semua pengguna.
   - C. Hanya memeriksa warna favorit pembuat.
   - D. Menambah instruksi sebanyak mungkin.
   **Kunci: A**

Pembahasan: Mengamati orang lain mencoba tanpa arahan membantu menemukan instruksi atau kontrol yang membingungkan.

## Topik 15 — Integrasi Sistem dan Quality Engineering

### Tujuan
Siswa mampu menggabungkan beberapa bagian proyek melalui aturan komunikasi yang jelas, menguji interaksi antarsistem, dan menjaga agar perubahan tidak merusak fitur lain.

### 12 Learning Nodes
1. **Pahami sistem sebagai bagian.** Pisahkan proyek menjadi subsistem seperti kontrol, skor, musuh, antarmuka, dan audio.
2. **Tentukan tanggung jawab.** Setiap sprite atau subsistem memiliki tugas yang jelas.
3. **Rancang kontrak antarbagiannya.** Sepakati nama pesan, variabel, daftar, serta kapan data dibaca atau diperbarui.
4. **Pahami batas broadcast.** Pesan broadcast Scratch tidak membawa parameter; gunakan variabel atau list yang disepakati untuk data terkait.
5. **Atur urutan proses.** Gunakan broadcast and wait hanya ketika proses berikutnya memang harus menunggu.
6. **Hindari konflik data.** Tetapkan bagian yang bertanggung jawab mengubah setiap variabel bersama.
7. **Integrasikan bertahap.** Hubungkan dua bagian, uji, lalu lanjutkan ke bagian berikutnya.
8. **Tulis acceptance criteria.** Nyatakan kondisi yang harus terpenuhi agar fitur dianggap selesai.
9. **Buat test case.** Siapkan input, tindakan, dan hasil yang diharapkan; pengujian dilakukan dengan skenario manual yang dapat diulang, bukan framework unit test bawaan Scratch.
10. **Lakukan regression test.** Uji kembali fitur lama setelah ada perubahan.
11. **Catat versi dan perubahan.** Simpan ringkasan perubahan agar tim memahami apa yang berubah.
12. **Telusuri kegagalan lintas bagian.** Periksa pesan, nilai variabel, urutan event, dan kondisi awal saat bagian tidak bekerja bersama.

### Project Brief
- **title:** Mission Control — Sistem Terintegrasi
- **description:** Bangun game misi yang terdiri dari kontrol pemain, sistem objektif, skor, musuh, dan antarmuka.
- **instructions:** Rancang kontrak pesan dan data, integrasikan subsistem satu per satu, buat acceptance criteria serta test case manual, lalu lakukan regression test manual. Scratch tidak menyediakan framework unit test bawaan.
- **referenceUrl:** https://scratch.mit.edu/projects/editor/

### Proyek Utama
Buat game misi dengan lima bagian: kontrol pemain, objektif, musuh, skor, dan antarmuka. Tentukan pesan seperti MULAI, OBJEKTIF_SELESAI, dan GAME_SELESAI. Tetapkan satu pengendali sebagai pemilik skor dan status misi; komponen lain mengirim permintaan/event, bukan menulis nilai tersebut langsung. Jika pesan membutuhkan payload, tulis data lalu kirim broadcast hanya jika penerima dapat membaca payload sebelum ditimpa event lain; untuk beberapa event berurutan atau payload berbeda, gunakan antrean pesan dari Topik 10. Gunakan broadcast and wait hanya jika pengirim memang harus menunggu seluruh penerima selesai. Integrasikan bagian satu per satu.

**Pengujian:** uji mulai ulang; objektif selesai satu kali; skor tidak bertambah ganda; layar selesai muncul pada kondisi tepat; fitur lama tetap berjalan setelah subsistem baru ditambahkan.

**Kesalahan umum dan debugging:** pesan dikirim sebelum data siap; beberapa sprite menulis variabel yang sama tanpa aturan; broadcast and wait dipakai tanpa kebutuhan; fitur lama rusak setelah integrasi. Periksa kontrak dan jalankan test case terkecil untuk menemukan sumber masalah.

### Misi Bonus
Tambahkan satu subsistem inventaris sederhana menggunakan list. Dokumentasikan format data dan uji bahwa penambahan/penghapusan item tidak merusak skor atau objektif.

### Cek Pemahaman
1. Bagaimana cara mengirim data bersama broadcast di Scratch?
   - A. Menambahkan parameter langsung ke broadcast.
   - B. Menyimpan data pada variabel/list yang disepakati sebelum mengirim pesan.
   **Kunci: B**

Umpan balik: broadcast hanya mengirim nama pesan. Data terkait harus disiapkan lebih dahulu pada variabel atau List yang disepakati penerima.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal
1. Kontrak antarsubsistem berguna untuk...
   - A. Menghapus kebutuhan pengujian.
   - B. Membuat semua sprite memiliki tugas sama.
   - C. Mengacak nama variabel.
   - D. Menyamakan aturan pesan dan data yang digunakan bersama.
   **Kunci: D**

Pembahasan: Kontrak antarsubsistem menyamakan nama pesan, format data, dan tanggung jawab agar komponen dapat bekerja bersama.
2. Broadcast Scratch...
   - A. Selalu membawa banyak parameter.
   - B. Tidak membawa parameter secara langsung.
   - C. Hanya dapat dipakai oleh satu sprite.
   - D. Otomatis menyimpan seluruh data proyek.
   **Kunci: B**

Pembahasan: Broadcast Scratch mengirim nama pesan, bukan parameter. Data terkait perlu disiapkan pada variabel atau List yang disepakati.
3. Acceptance criteria menjelaskan...
   - A. Warna kostum yang disukai pembuat.
   - B. Jumlah komentar dalam skrip.
   - C. Nama semua anggota tim.
   - D. Kondisi yang harus terpenuhi agar fitur diterima.
   **Kunci: D**

Pembahasan: Acceptance criteria menyebut kondisi teramati yang harus dipenuhi agar fitur dinyatakan diterima.
4. Mengapa integrasi dilakukan bertahap?
   - A. Agar sumber masalah lebih mudah dilokalisasi.
   - B. Agar tidak perlu membuat test case.
   - C. Agar proyek tidak pernah berubah.
   - D. Agar semua subsistem berjalan tanpa komunikasi.
   **Kunci: A**

Pembahasan: Integrasi bertahap memudahkan pengembang menemukan subsistem yang menimbulkan masalah.
5. Setelah mengubah sistem skor, regression test sebaiknya memeriksa...
   - A. Hanya tampilan kostum.
   - B. Hanya musik latar.
   - C. Perhitungan skor dan fitur lama yang bergantung padanya.
   - D. Kecepatan internet pengguna.
   **Kunci: C**

Pembahasan: Regression test memeriksa fitur lama yang mungkin terdampak perubahan, termasuk fitur yang bergantung pada sistem skor.

## Topik 16 — Proyek Akhir: Interactive Systems Capstone

### Tujuan
Siswa menggabungkan kemampuan analisis, algoritma, data, event, interaksi, optimasi, aksesibilitas, dan pengujian dalam satu proyek Scratch yang utuh.

### 12 Learning Nodes
1. **Pilih masalah dan pengguna.** Rumuskan pengalaman interaktif yang ingin dibuat dan siapa penggunanya.
2. **Tentukan ruang lingkup.** Pilih fitur inti yang realistis diselesaikan dan tetapkan batas proyek.
3. **Uraikan masalah.** Pecah fitur besar menjadi tugas kecil dan urutkan ketergantungannya.
4. **Rancang arsitektur.** Tentukan sprite, subsistem, pesan, variabel, dan list yang diperlukan.
5. **Rancang algoritma.** Pilih struktur kontrol, pencarian/pengurutan, state, atau navigasi sesuai kebutuhan proyek.
6. **Bangun prototipe inti.** Buat satu alur utama yang dapat dimainkan sebelum menambah fitur pendukung.
7. **Integrasikan data dan event.** Pastikan komunikasi antarsprite memakai kontrak yang konsisten.
8. **Bangun interaksi pengguna.** Sediakan instruksi, kontrol, status, dan umpan balik yang mudah dipahami.
9. **Uji fungsi.** Buat test case untuk kondisi normal, batas, dan kegagalan.
10. **Optimalkan dan aksesibilitaskan.** Ukur bagian yang lambat, perbaiki sumber beban, serta pastikan informasi tidak bergantung pada satu indra atau warna.
11. **Iterasi berdasarkan temuan.** Perbaiki bug dan kebingungan pengguna, lalu jalankan regression test.
12. **Presentasikan hasil.** Jelaskan masalah, rancangan, keputusan teknis, bukti pengujian, dan hal yang akan dikembangkan berikutnya.

### Project Brief
- **title:** Interactive Systems Capstone
- **description:** Rancang dan bangun satu pengalaman interaktif Scratch yang memiliki tujuan jelas, beberapa subsistem yang terintegrasi, serta pengujian dan dokumentasi.
- **instructions:** Pilih ide yang sesuai ruang lingkup. Susun rencana, arsitektur, dan kriteria penerimaan. Bangun prototipe, integrasikan fitur, uji, optimalkan, perbaiki aksesibilitas, lalu presentasikan bukti hasil.
- **referenceUrl:** https://scratch.mit.edu/projects/editor/

### Proyek Utama
Buat proyek akhir berbentuk game, simulasi, atau cerita interaktif dengan tujuan yang jelas. Proyek minimal memiliki beberapa sprite yang bekerja sama, variabel atau list untuk data, event/broadcast untuk komunikasi, kondisi menang/selesai, antarmuka instruksi dan status, serta test case yang terdokumentasi. Terapkan konsep dari topik sebelumnya hanya ketika sesuai kebutuhan; tidak semua teknik harus dipaksakan ke setiap ide.

**Pengujian:** siapkan acceptance criteria; uji alur utama, input tidak valid, kondisi batas, mulai ulang, dan fitur lama setelah perubahan. Minta pengguna lain mencoba. Catat hasil aktual dibanding hasil yang diharapkan. Perbaiki masalah prioritas dan ulangi regression test.

**Kesalahan umum dan debugging:** ruang lingkup terlalu besar; subsistem dibuat tanpa kontrak; variabel bersama berubah dari banyak tempat; fitur ditambahkan sebelum prototipe stabil; pengujian hanya dilakukan pada jalur sukses. Kembali ke kriteria penerimaan, kecilkan kasus gagal, dan telusuri pesan/data dari sumber ke penerima.

### Misi Bonus
Buat dokumentasi teknis satu halaman yang berisi diagram subsistem, daftar pesan dan variabel, acceptance criteria, ringkasan test case, serta catatan versi. Bonus ini memperkaya proyek utama dan bukan tahap pembelajaran baru.

### Cek Pemahaman
1. Apa bukti paling kuat bahwa proyek akhir siap dipresentasikan?
   - A. Semua fitur terlihat rumit.
   - B. Kriteria penerimaan terpenuhi dan hasil pengujian dapat ditunjukkan.
   **Kunci: B**

Umpan balik: kriteria penerimaan dan hasil uji menunjukkan bahwa fitur inti bekerja. Tampilan rumit saja bukan bukti kualitas.

### Refleksi
- Apa hal baru yang kamu pelajari?
- Bagian mana yang paling kamu suka?
- Bagian mana yang paling sulit?

### Quiz Formal
1. Langkah awal capstone yang baik adalah...
   - A. Menambah semua efek visual.
   - B. Menulis skrip secara acak.
   - C. Menentukan masalah, pengguna, dan ruang lingkup.
   - D. Membuat dokumentasi setelah proyek selesai tanpa rencana.
   **Kunci: C**

Pembahasan: Masalah, pengguna, dan ruang lingkup memberi arah sebelum fitur dan skrip mulai dibuat.
2. Mengapa prototipe inti dibuat lebih dahulu?
   - A. Agar fitur tambahan tidak perlu diuji.
   - B. Agar alur utama dapat divalidasi sebelum kompleksitas bertambah.
   - C. Agar tidak perlu membagi masalah.
   - D. Agar semua sprite dibuat sekaligus.
   **Kunci: B**

Pembahasan: Prototipe inti menguji alur utama lebih awal sebelum fitur tambahan menambah kompleksitas.
3. Test case yang baik mencakup...
   - A. Hanya kondisi paling mudah.
   - B. Hanya tampilan awal.
   - C. Hanya komentar pada kode.
   - D. Kondisi normal, batas, dan kemungkinan kegagalan.
   **Kunci: D**

Pembahasan: Test case yang baik mencakup kondisi normal, batas, dan kemungkinan kegagalan.
4. Teknik dari topik sebelumnya sebaiknya...
   - A. Dipilih sesuai kebutuhan masalah dan rancangan.
   - B. Dipaksakan semuanya ke setiap proyek.
   - C. Digunakan tanpa pengujian.
   - D. Dihindari dalam proyek akhir.
   **Kunci: A**

Pembahasan: Teknik dipilih berdasarkan kebutuhan masalah; memakai semua teknik tanpa alasan justru menambah kerumitan.
5. Presentasi proyek yang kuat menjelaskan...
   - A. Hanya nama sprite.
   - B. Hanya jumlah blok.
   - C. Hanya durasi pengerjaan.
   - D. Masalah, rancangan, keputusan teknis, dan bukti pengujian.
   **Kunci: D**

Pembahasan: Presentasi yang kuat menjelaskan masalah, rancangan, keputusan teknis, serta bukti pengujian yang dapat diperiksa.

---

## Rekap Batch 4
- Topik: 4 (13–16)
- Learning Nodes: 48 (12 per topik)
- Project Brief: 4
- Proyek Utama: 4
- Misi Bonus: 4
- Cek Pemahaman: 4 (masing-masing 2 pilihan)
- Refleksi: 4 (masing-masing 3 pertanyaan baku)
- Quiz Formal: 20 (5 per topik; 4 pilihan per soal)
- Target distribusi kunci Quiz batch ini: A=5, B=5, C=5, D=5.
- Final Boss disusun terpisah setelah seluruh topik selesai.
- Catatan: contoh dan rancangan blok perlu diverifikasi langsung di Scratch Editor sebelum dinyatakan teruji.
