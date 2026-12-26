# MIT App Inventor Advance — Runtime Test Matrix

**Status seluruh kasus:** Belum diuji.  
**Tujuan:** Memisahkan gerbang kesiapan rilis kurikulum dari validasi runtime yang dilanjutkan bersama siswa. Jangan mengubah status menjadi PASS tanpa bukti aktual.

**Prinsip pelaksanaan:** Pengujian AI2 Companion dan perangkat Android dapat dilakukan bertahap selama pilot/pembelajaran siswa; seluruh 16 proyek tidak harus selesai diuji pada perangkat sebelum kurikulum boleh memulai pilot. Namun, audit editorial, audit struktur/payload, dan pemeriksaan teknis statis wajib selesai sebelum rilis. Fitur berisiko/perangkat-spesifik wajib diberi label kebutuhan perangkat dan diuji pada perangkat yang mendukungnya sebelum aktivitas terkait digunakan.

## Data lingkungan yang wajib dicatat

| Field | Nilai saat pengujian |
|---|---|
| Tanggal/waktu | Belum diisi |
| MIT App Inventor Editor version/build | Belum diisi |
| AI2 Companion version | Belum diisi |
| Device model | Belum diisi |
| Android version/API level | Belum diisi |
| Network (Wi-Fi/mobile/offline) | Belum diisi |
| Bluetooth device / SPP profile (jika ada) | Belum diisi |
| Permission state | Belum diisi |
| APK version code/name (jika diuji) | Belum diisi |
| Tester dan bukti (screenshot/video/log) | Belum diisi |

## A. Pengujian per topik

| ID | Topik / fokus | Kasus utama | Kondisi tepi wajib | Hasil yang diharapkan | Status |
|---|---|---|---|---|---|
| ADV-RT-01 | Arsitektur dan navigasi | Pilih ID barang, buka detail, kembali | ID tidak dikenal; daftar diurutkan ulang | Detail tetap menunjuk record berdasarkan ID; data tidak tertukar | Belum diuji |
| ADV-RT-02 | State machine | Jalankan Pinjam→Kembalikan→Selesaikan | Aksi tidak sah dan klik berulang | Hanya transisi sah yang mengubah status; status tidak sah tetap | Belum diuji |
| ADV-RT-03 | Model data | Simpan record tugas valid | Judul/PIC kosong; ID ganda; prioritas tidak sah | Data invalid ditolak sebelum disimpan dengan pesan spesifik | Belum diuji |
| ADV-RT-04 | Migrasi TinyDB | Migrasikan 3 record V1 ke V2 | Record rusak; versi tak dikenal; aplikasi tertutup saat migrasi | Data sumber tetap aman; schemaVersion hanya naik setelah verifikasi | Belum diuji |
| ADV-RT-05 | Proses asinkron | Dua Web component memuat sumber berbeda | Salah satu endpoint gagal; request berulang; respons terlambat | Panel independen; respons lama tidak menimpa hasil terbaru | Belum diuji |
| ADV-RT-06 | Pagination dan JSON API | Muat halaman 1 dan 2 | HTTP gagal; timeout; JSON bukan List; halaman kosong; ketukan ganda; respons terlambat; offline | Page hanya berubah setelah respons valid; halaman kosong di akhir menonaktifkan Berikutnya tanpa menghapus data terakhir; respons lama/timeout tidak menimpa halaman aktif | Belum diuji |
| ADV-RT-07 | CloudDB dan konflik | Dua perangkat menambah log latihan | Offline; append gagal; dua perubahan berasal dari baseRevision yang sama; aplikasi ditutup sebelum UpdateDone lalu retry | Antrean lokal bertahan; log dideduplikasi dengan changeId; konflik berdasarkan baseRevision terlihat dan tidak ada perubahan yang ditimpa diam-diam | Belum diuji |
| ADV-RT-08 | JSON file | Baca JSON aset dan ekspor cadangan | File kosong; field hilang; tipe salah; penyimpanan gagal | Record valid masuk; record invalid dilaporkan; ekspor selesai terkonfirmasi | Belum diuji |
| ADV-RT-09 | Camera/ImagePicker/FilePicker | Ambil foto, pilih gambar, dan pilih PDF lampiran | Izin ditolak; batal; FilePicker mengembalikan content URI; aplikasi restart; ImagePicker melewati batas 10 gambar | Preview foto tampil; URI tidak diperlakukan sebagai path; akses lampiran yang hilang meminta pilih ulang; batas retensi ImagePicker dipahami | Belum diuji |
| ADV-RT-10 | Sensor gabungan | Baca accelerometer dan orientasi | Hanya satu sensor tersedia; noise; azimuth melintasi 0°/360°; tombol berhenti | Sensor yang tersedia tetap berfungsi; sensor yang tidak tersedia dijelaskan; kalibrasi sudut tidak meloncat; event berhenti saat diminta | Belum diuji |
| ADV-RT-11 | Bluetooth Classic SPP | Pair melalui Settings, connect, kirim ON/OFF, terima balasan | Daftar paired kosong; izin ditolak; koneksi gagal/putus; delimiter salah; BLE-only device | Daftar hanya berisi paired devices; status koneksi benar; pesan lengkap; Clock berhenti saat disconnect; BLE-only tidak diklaim kompatibel | Belum diuji |
| ADV-RT-12 | LocationSensor | Mulai sesi dan terima LocationChanged(latitude, longitude, altitude) | Izin ditolak; provider mati/lambat; HasAccuracy=false; akurasi di atas ambang; koordinat 0,0; stop | Event memakai tiga parameter; HasLongitudeLatitude menentukan ketersediaan koordinat; HasAccuracy menentukan ketersediaan nilai akurasi; lokasi hanya tampil saat sesi aktif dan tidak disimpan otomatis | Belum diuji |
| ADV-RT-13 | Performa dan Clock | Jalankan timer satu kali | TimerEnabled awal false; TimerAlwaysFires=false; pindah layar/masuk background; kembali; sesi berhenti; timer ganda | Hanya satu timer aktif; Timer tidak terus berjalan saat aplikasi tidak tampil; event berhenti saat tidak dibutuhkan | Belum diuji |
| ADV-RT-14 | Aksesibilitas dan lokalisasi | Ganti Bahasa Indonesia/Inggris | Teks panjang; layar kecil; ukuran font besar; navigasi TalkBack bila tersedia | Semua label berubah; informasi tidak bergantung pada warna; tidak ada teks terpotong; urutan fokus dan label kontrol diperiksa tanpa mengklaim dukungan screen reader universal | Belum diuji |
| ADV-RT-15 | Test strategy dan APK | Jalankan test matrix dan build APK | Companion berbeda dengan APK; izin; data lama | Defect direkam; APK diuji terpisah; metadata build benar | Belum diuji |
| ADV-RT-16 | Capstone | Uji alur utama aplikasi siswa | Input invalid; fitur lanjutan offline; restart; layout | Kriteria sukses tercapai; fallback berfungsi; bukti uji lengkap | Belum diuji |

## B. Pengujian Bits2Bytes setelah runtime data disetujui

| ID | Role | Kasus | Hasil yang diharapkan | Status |
|---|---|---|---|---|
| ADV-B2B-01 | Admin | Modul Advance dan 16 topik tampil di Materi & Proyek | Modul read-only; jumlah dan urutan benar | Belum diuji |
| ADV-B2B-02 | Admin | Preview seluruh 16 topik | Brief, 12 nodes, A/B check, Reflection, Bonus, Quiz, review tampil | Belum diuji |
| ADV-B2B-03 | Tutor | Buka topik terjadwal dan laporan | Judul modul berasal dari relasi topic→module terverifikasi | Belum diuji |
| ADV-B2B-04 | Student | Buka topik tanpa enrollment/release | Akses ditolak sesuai aturan yang ada | Belum diuji |
| ADV-B2B-05 | Student | Buka topik setelah enrollment/release yang sah | Workspace dan progress stages tampil | Belum diuji |
| ADV-B2B-06 | Student | Jawab Cek Pemahaman lalu Reflection | Feedback benar/salah; Reflection tepat setelah check; tidak memakai kesempatan Quiz | Belum diuji |
| ADV-B2B-07 | Student | Kerjakan Formal Quiz | Lima soal; feedback server; dua kesempatan sesuai runtime; kunci tidak bocor ke client | Belum diuji |
| ADV-B2B-08 | Student | Final Boss setelah syarat unlock | 20 soal; kunci server-side; attempt tercatat | Belum diuji |
| ADV-B2B-09 | Admin/Tutor/Student | Playwright role flows pada exact Preview SHA | Semua flow lulus tanpa test di-skip; bukti run tersimpan | Belum diuji |

## C. Kriteria kelulusan

1. Sebelum pilot, seluruh ADV-RT-01–ADV-RT-16 harus memiliki langkah, expected result, kondisi tepi, kebutuhan perangkat/izin, dan fallback yang ditinjau secara statis. Eksekusi runtime dilakukan bertahap selama pilot; kasus perangkat-spesifik harus diuji pada perangkat yang mendukung sebelum aktivitas terkait dinyatakan tervalidasi.
2. Semua ADV-B2B-01–ADV-B2B-09 lulus setelah runtime records dan test access disiapkan dengan otorisasi terpisah.
3. Tidak ada blocker kritis/high yang belum ditangani.
4. Hasil Companion dan APK dicatat terpisah.
5. Seluruh data uji adalah data fiktif; tidak menggunakan data pribadi, lokasi rumah, password, token, atau kredensial.
6. Hasil runtime yang belum dijalankan tetap Belum diuji; jangan mengklaim PASS. APK diuji terpisah pada milestone yang ditetapkan. Aktivasi/publication tetap mengikuti otorisasi pemilik dan gerbang integrasi Bits2Bytes yang terpisah.


## D. Gerbang rilis vs validasi runtime selama pilot

### D1. Wajib sebelum rilis kurikulum/pilot
1. 16 topik, 192 learning nodes, seluruh Project Brief, Bonus Mission, Cek Pemahaman, Reflection, Formal Quiz, dan Final Boss lulus audit struktur serta konsistensi payload.
2. Seluruh Block Recipes dan asumsi komponen telah melewati audit teknis statis; tidak ada kesalahan teknis yang diketahui dan belum dikoreksi.
3. Instruksi praktik menyebutkan kebutuhan komponen, izin, koneksi, perangkat, fallback, dan batasan fitur secara jujur.
4. Tidak ada blocker editorial atau teknis kritis/high yang belum ditangani.
5. Gerbang integrasi Bits2Bytes, akses siswa, CI, dan Playwright tetap mengikuti otorisasi serta kebijakan pengujian proyek yang terpisah.

### D2. Berjalan bersama siswa setelah pilot dimulai
- Siswa membuka proyek melalui MIT App Inventor Editor dan menguji perubahan melalui AI2 Companion pada perangkat Android yang tersedia.
- Tutor mencatat hasil aktual per kasus: PASS, FAIL, BLOCKED, atau NOT APPLICABLE; sertakan versi editor/Companion, model perangkat, Android/API, langkah, hasil, dan bukti.
- Kasus sensor, lokasi, kamera/media/file, Bluetooth, izin Android, dan CloudDB diuji pada perangkat/kondisi yang benar-benar mendukungnya. Jangan menyatakan kompatibilitas universal.
- Temuan yang menghalangi tujuan belajar atau berisiko merusak data/privasi harus menghentikan aktivitas terkait sampai ada perbaikan atau fallback yang aman.
- Hasil uji siswa menjadi masukan revisi materi dan Block Recipes; jangan menandai kasus yang belum dijalankan sebagai PASS.

### D3. APK sebagai tahap terpisah
- Build, instalasi, dan eksekusi APK dilakukan saat proyek/topik memang mencapai tahap distribusi APK, bukan sebagai prasyarat untuk setiap topik.
- Catat hasil APK terpisah dari AI2 Companion karena perilaku izin, penyimpanan, lifecycle, dan versi aplikasi dapat berbeda.
- Companion PASS tidak otomatis berarti APK PASS, begitu pula sebaliknya.

### D4. Interpretasi status
- **Release-ready (kurikulum):** audit editorial/struktur/teknis statis dan kesiapan instruksi telah lulus; runtime siswa tetap berstatus belum diuji sampai ada bukti.
- **Runtime-validated:** hanya kasus yang benar-benar dijalankan pada lingkungan yang tercatat boleh diberi PASS.
- **Pilot-ready bukan berarti production/activation-ready:** integrasi Bits2Bytes, data runtime, publikasi, enrollment, assignment, student release, CI, dan Playwright tetap mengikuti gerbang dan otorisasi masing-masing.
