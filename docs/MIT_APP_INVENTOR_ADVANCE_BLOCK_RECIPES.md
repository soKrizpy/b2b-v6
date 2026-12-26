# MIT App Inventor Advance — Block Recipes (Topik 1–16)

Dokumen ini melengkapi node **Lihat Contoh Blocks** dan **Rangkai Blocks Lengkap** pada empat batch. Susunan di bawah adalah urutan blok untuk dirakit di MIT App Inventor Designer/Blocks, bukan kode Java/Kotlin. Nama komponen mengikuti batch. Setiap recipe tetap **Belum diuji** sampai dirakit di editor dan dijalankan di perangkat.

## 1. Arsitektur aplikasi — Inventaris Laboratorium Mini
**Komponen:** Screen1, ScreenDetail, ListView_Alat, TinyDB1, Label_Nama, Label_Kategori, Label_Stok.

- Screen1.Initialize: `set global records to TinyDB1.GetValue("barang", create empty list)` → panggil `BangunDaftar`.
- `BangunDaftar`: set global labels dan global ids menjadi empty list → for each record in global records → add items `get value for key "nama" in record` ke labels dan `get value for key "id" in record` ke ids → set ListView_Alat.Elements ke labels.
- ListView_Alat.AfterPicking: set global selectedId ke `select list item(global ids, ListView_Alat.SelectionIndex)` → `open another screen with start value("ScreenDetail", global selectedId)`.
- ScreenDetail.Initialize: set global selectedId ke `get start value` → set global foundRecord kosong → for each record in TinyDB1.GetValue("barang", empty list), if `get value for key "id" in record = global selectedId`, set foundRecord → if record ditemukan, isi tiga Label; selain itu tampilkan “Data alat tidak ditemukan”.
- Button_Kembali.Click: `close screen`.
- Catatan: ScreenDetail tidak memanggil prosedur Screen1. Data dikirim lewat StartValue dan penyimpanan yang memang dibagi antar-Screen.

## 2. State machine — Alur Peminjaman Alat
**Komponen:** Label_Status, Button_Pinjam, Button_Kembalikan, Button_Selesaikan, Label_Pesan, TinyDB1, Notifier1.

- Screen1.Initialize: set global status ke TinyDB1.GetValue("statusAlat", "Tersedia"); panggil `PerbaruiTampilan`.
- Buat prosedur `ProsesAksi(aksi)`. Susun if/else:
  - jika status = “Tersedia” dan aksi = “Pinjam” → status baru “Dipinjam”;
  - jika status = “Dipinjam” dan aksi = “Kembalikan” → status baru “MenungguPemeriksaan”;
  - jika status = “MenungguPemeriksaan” dan aksi = “Selesaikan” → status baru “Tersedia”;
  - selain itu → panggil Notifier1.ShowAlert dengan alasan dan jangan ubah status.
- Jika transisi sah: TinyDB1.StoreValue("statusAlat", statusBaru) → panggil PerbaruiTampilan → tampilkan pesan berhasil.
- Setiap Button.Click hanya memanggil ProsesAksi dengan teks aksi yang sesuai. Tidak ada event tombol yang mengubah global status secara langsung.
- PerbaruiTampilan: set Label_Status → atur Button.Enabled sesuai status. Status “Tersedia” hanya mengaktifkan Pinjam; “Dipinjam” hanya Kembalikan; “MenungguPemeriksaan” hanya Selesaikan.

## 3. Model data — Pengelola Proyek Tim
**Komponen:** TextBox_Judul, TextBox_PIC, Spinner_Prioritas, DatePicker_Tenggat, ListView_Tugas, TinyDB1, Notifier1.

- Screen1.Initialize: baca list tugas dari TinyDB1.GetValue("tugas", create empty list); panggil RenderTugas.
- Button_Simpan.Click: bentuk Dictionary dengan key id, judul, penanggungJawab, prioritas, tenggat, status.
- Screen1.Initialize: set global idCounter ke TinyDB1.GetValue("idCounter", 0).
- Button_Simpan.Click: validasi field lebih dulu → jika valid, set global idCounter = idCounter + 1 → bentuk ID dengan menggabungkan "T-" dan idCounter → periksa ID belum ada → TinyDB1.StoreValue("idCounter", idCounter) → tambahkan record ke list → TinyDB1.StoreValue("tugas", list). Jika aplikasi berhenti setelah counter disimpan tetapi sebelum record ditulis, nomor yang terlewat tidak masalah; jangan pernah menurunkan counter.
- Prosedur `ValidasiTugas(record)`: periksa judul tidak kosong, PIC tidak kosong, prioritas termasuk pilihan Spinner, tenggat sudah dipilih, dan ID belum ada. Simpan hasil validasi pada global boolean serta alasan yang spesifik.
- Jika valid: add item record ke list → TinyDB1.StoreValue("tugas", list) → RenderTugas. Jika tidak: Notifier1.ShowAlert dengan alasan; jangan simpan.
- Perubahan status tugas juga harus lewat prosedur yang memeriksa invariant sebelum TinyDB1.StoreValue("tugas", list).

## 4. Migrasi lokal — Portofolio Offline
**Komponen:** TinyDB1, ListView_Karya, Label_Versi.

- Screen1.Initialize: set global versi ke TinyDB1.GetValue("schemaVersion", 1).
- Jika versi = 1: baca data dengan TinyDB1.GetValue("portofolioV1", create empty list); buat global hasilV2 sebagai empty list; for each record lama → buat Dictionary baru (judul, catatan, kategori default “Belum dikategorikan”, tanggal default empty text) → add ke hasilV2.
- Verifikasi: jumlah record lama = jumlah record baru dan semua record baru memiliki field wajib. Jika gagal, tampilkan pesan dan jangan mengubah tag sumber/versi.
- Jika lolos: TinyDB1.StoreValue("portofolioV2", hasilV2) → baca ulang tag baru → verifikasi jumlah dan field → baru TinyDB1.StoreValue("schemaVersion", 2).
- Jika versi = 2, muat data V2 dari TinyDB1.GetValue("portofolioV2", create empty list). Jika versi lebih tinggi/tidak dikenal, hentikan migrasi dan tampilkan pesan aman.
- Jangan memakai TinyDB1.ClearAll; tag V1 dipertahankan sampai pemulihan tidak lagi diperlukan.

## 5. Asinkron — Dashboard Multi-Sumber
**Komponen:** WebRingkas, WebDetail, Button_Muat, Label_StatusRingkas, Label_StatusDetail.

- Gunakan dua komponen Web berbeda agar event GotText dapat dipetakan ke panelnya.
- Button_Muat.Click: naikkan global requestSeq; buat token unik dari Clock1.SystemTime() + "-" + requestSeq. Bentuk URL masing-masing endpoint dengan query `_request=` token (gunakan `&` jika URL sudah memiliki query), simpan sebagai activeUrlRingkas/activeUrlDetail, set status kedua panel “Memuat”, lalu panggil WebRingkas.Get dan WebDetail.Get.
- WebRingkas.GotText(url,responseCode,responseType,responseContent): jika url tidak sama dengan activeUrlRingkas, abaikan respons usang. Jika cocok, periksa responseCode sukses → decode JSON → validasi tipe/field → update panel ringkas. Jika gagal, update status panel ringkas saja.
- WebDetail.GotText: pola sama, cocokkan url dengan activeUrlDetail sebelum memproses. Selesaikan status busy panel terkait hanya untuk respons aktif, baik sukses maupun gagal.
- Token pada URL dapat dikaitkan dengan parameter `url` yang diterima GotText. Jangan membandingkan penghitung lokal saja karena nomor tersebut tidak ikut dikirim balik oleh event.
- Jangan mengurai responseContent ketika responseCode bukan sukses.

## 6. Pagination API — Penjelajah Dataset Publik
**Komponen:** WebData, ListView_Hasil, Button_Sebelumnya, Button_Berikutnya, Label_Halaman, Label_Status.

- Global `page=1`, `requestedPage=1`, `limit=5`, `loading=false`, `hasNext=true`, `activeUrl=""`. Set WebData.Timeout ke batas yang wajar (misalnya 15.000 ms).
- Prosedur `MuatHalaman(targetPage)`: jika loading=true, abaikan ketukan; jika targetPage<1, abaikan. Set requestedPage=targetPage, susun URL JSONPlaceholder `https://jsonplaceholder.typicode.com/posts?_page=` + targetPage + `&_limit=5`, simpan ke activeUrl, set loading=true, perbarui status/tombol, lalu WebData.Get.
- WebData.GotText(url,responseCode,responseType,responseContent): jika url bukan activeUrl, abaikan sebagai respons lama. Jika responseCode bukan 200, set loading=false, tampilkan error, dan pertahankan page serta ListView lama. Jika sukses, decode dengan WebData.JsonTextDecodeWithDictionaries lalu periksa `is a list?`.
- Jika hasil bukan List, set loading=false, tampilkan “Format respons tidak sesuai”, dan pertahankan page/ListView. Jika List kosong pada requestedPage>1, set hasNext=false, loading=false, pertahankan page/ListView terakhir yang berisi data, lalu nonaktifkan Berikutnya. Jika List kosong pada halaman pertama, tampilkan status “Belum ada data” dan page tetap 1.
- Jika List valid dan berisi item, buat labels baru dari key `title`; hanya setelah seluruh item valid, commit `page=requestedPage`, set ListView.Elements=labels, set hasNext=(panjang List = limit), set loading=false, dan perbarui label/tombol. Bila panjang List kurang dari limit, Berikutnya nonaktif.
- Button_Berikutnya hanya memanggil `MuatHalaman(page+1)` saat `loading=false` dan `hasNext=true`. Button_Sebelumnya hanya memanggil `MuatHalaman(page-1)` saat `loading=false` dan `page>1`.
- WebData.TimedOut(url): jika url=activeUrl, set loading=false, tampilkan “Permintaan melewati batas waktu”, dan pertahankan page/ListView. Abaikan timeout request lama. Tombol/nomor halaman hanya berubah setelah respons valid.

## 7. Sinkronisasi — Catatan Tim Simulasi
**Komponen:** TinyDB1, CloudDB1, Button_SimpanLokal, Button_Sinkronkan, ListView_Konflik.

- Saat menyimpan lokal: bentuk Dictionary changeId, recordId, baseRevision, revision, deviceAlias, textValue, createdAtDemo → ambil baseRevision dari versi record yang sedang dilihat, set revision = baseRevision + 1 → tambahkan ke queue → TinyDB1.StoreValue("syncQueue", queue).
- Button_Sinkronkan.Click: baca queue dari TinyDB1.GetValue("syncQueue", create empty list) → periksa CloudDB1.CloudConnected(). Jika false, pertahankan antrean dan tampilkan status offline.
- Jika online: kirim satu entri antrean melalui `CloudDB1.AppendValueToList("advance_training_log", entry)`. Tangani CloudDB1.UpdateDone(tag, operation); jika tag/operasi cocok dan berhasil, hapus entri terkait dari queue lalu simpan sisa queue dengan TinyDB1.StoreValue("syncQueue", remainingQueue). Pada CloudDB1.CloudDBError(message), pertahankan antrean dan tampilkan opsi coba lagi.
- Minta log bersama menggunakan CloudDB1.GetValue("advance_training_log", create empty list); tangani GotValue(tag,value).
- Buat daftar changeId yang sudah diproses; saat membaca log, abaikan entri dengan changeId yang sudah pernah tampil. Deduplikasi ini penting karena aplikasi dapat mengirim ulang entri ketika hasil UpdateDone belum diterima sebelum aplikasi tertutup.
- Kelompokkan log unik berdasarkan recordId. Jika dua changeId berbeda memiliki baseRevision yang sama untuk recordId yang sama, tampilkan keduanya sebagai konflik (keduanya dibuat dari versi dasar yang sama); jangan memilih pemenang diam-diam. Pengguna memilih versi atau membuat revisi baru dari versi hasil pilihan.
- Setelah UpdateDone diterima, simpan antrean lokal yang tersisa. Jika aplikasi tertutup sebelum konfirmasi, entri boleh dikirim ulang; changeId membuat pembaca log dapat mengenali duplikat.
- CloudDB1.DataChanged(tag,value) memicu refresh log. Gunakan namespace latihan, alias perangkat fiktif, dan data tanpa informasi pribadi.

## 8. JSON berkas — Pengelola Portofolio
**Komponen:** File1, Web1, TinyDB1, ListView_Portofolio.

- Button_Impor.Click → File1.ReadFrom("//portofolio.json").
- File1.GotText(text) → Web1.JsonTextDecodeWithDictionaries(text) → periksa hasil berupa List.
- For each Dictionary: ambil id, judul, kategori, tahun; periksa field wajib, tipe nilai, dan ID unik. Record tidak valid dihitung dan dilewati dengan alasan; record valid ditambahkan ke list baru.
- Setelah loop selesai, simpan list valid dengan TinyDB1.StoreValue("portofolio", validList) dan panggil RenderPortofolio.
- Button_Ekspor.Click: baca list dari TinyDB1.GetValue("portofolio", create empty list) → Web1.JsonObjectEncode(list) → File1.SaveFile(text,"portofolio-backup.json"). File1.AfterFileSaved(fileName) menampilkan status selesai.
- Screen1.ErrorOccurred(component,functionName,errorNumber,message): tampilkan status gagal yang ringkas untuk error decode/encode/penyimpanan yang diteruskan; jangan menampilkan pesan sukses pada jalur error.
- Untuk ekspor CSV bonus: susun header dan rows sebagai list-of-lists → gunakan `list to csv table` → File1.SaveFile(csvText, "portofolio-export.csv").
- Jangan menganggap FilePicker.Selection sebagai path biasa; content URI memiliki aturan akses tersendiri.

## 9. Media — Jurnal Dokumentasi Kegiatan
**Komponen:** Camera1, ImagePicker1, FilePicker1, Image_Foto, Label_Lampiran, TinyDB1.

- Atur FilePicker1.Action = Pick Existing File dan FilePicker1.MimeType = application/pdf.
- Button_Ambil.Click → Camera1.TakePicture.
- Camera1.AfterPicture(image) → set Image_Foto.Picture ke image; set global imageReference ke image.
- ImagePicker1.AfterPicking → jika Selection tidak kosong, set Image_Foto.Picture dan global imageReference ke ImagePicker1.Selection.
- FilePicker1.AfterPicking → simpan FilePicker1.Selection sebagai referensi lampiran untuk sesi berjalan dan tampilkan Label_Lampiran.Text = “Lampiran dipilih”. Selection dapat berupa content URI; jangan mengirimkannya ke File1.ReadFrom atau Image_Foto.Picture seolah-olah path.
- Button_Simpan.Click: validasi judul/catatan → tambahkan record ke global journalRecords → TinyDB1.StoreValue("jurnal", journalRecords), termasuk metadata dan referensi foto. Jangan menganggap akses lampiran FilePicker tetap tersedia setelah aplikasi dimulai ulang.
- Saat membuka jurnal lama, baca metadata dari TinyDB1.GetValue lalu coba tampilkan foto; jika tidak tersedia, tampilkan status “Pilih ulang foto”. Untuk lampiran, minta pengguna memilih ulang jika akses content URI tidak tersedia. Metadata teks tetap bisa dibaca.
- ImagePicker menyimpan maksimum 10 gambar pilihan; gambar terlama dapat dihapus saat pilihan baru melebihi batas. Jangan menjadikannya arsip permanen tanpa strategi penyimpanan lain.
- Jangan simpan lokasi foto atau metadata sensitif.

## 10. Sensor — Kompas Gerak Eksperimen
**Komponen:** AccelerometerSensor1, OrientationSensor1, Label_X/Y/Arah, Button_Kalibrasi, Button_Mulai/Berhenti.

- Screen1.Initialize: periksa `Available` masing-masing sensor secara terpisah; tampilkan statusnya. Jangan menganggap ketersediaan satu sensor menjamin sensor lain tersedia.
- Button_Mulai.Click: set sesiAktif=true; aktifkan Enabled hanya pada sensor yang Available=true. Fitur yang didukung tetap berjalan walau sensor lain tidak tersedia.
- OrientationSensor1.OrientationChanged(azimuth,pitch,roll): jika sesi aktif, simpan nilai dan update indikator arah/kemiringan.
- AccelerometerSensor1.AccelerationChanged(xAccel,yAccel,zAccel): jika sesi aktif, simpan nilai dalam m/s²; perangkat diam dengan layar menghadap atas dapat menunjukkan pengaruh gravitasi sekitar 9,8 m/s² pada sumbu Z. Bandingkan perubahan terhadap ambang dan jangan memperbarui UI untuk noise kecil.
- Button_Kalibrasi.Click: simpan pitch/roll/azimuth saat ini sebagai nilai acuan. Untuk azimuth, hitung selisih sudut melingkar `min(abs(delta), 360-abs(delta))` agar transisi 359° ke 1° tidak dianggap perubahan 358°.
- Button_Berhenti.Click: set sesiAktif=false dan Enabled=false pada kedua sensor.
- Tampilkan bahwa hasil relatif dan bukan alat ukur presisi.

## 11. Bluetooth — Panel Kendali Perangkat
**Komponen:** BluetoothClient1, ListPicker_Perangkat, Button_Hubungkan, Button_Putus, Button_ON/OFF, Clock1.

- Screen1.Initialize: tampilkan BluetoothClient1.Available dan BluetoothClient1.Enabled; set Clock1.TimerEnabled=false.
- ListPicker_Perangkat.BeforePicking: set Elements ke BluetoothClient1.AddressesAndNames. Properti ini hanya menampilkan perangkat yang sudah dipasangkan; pairing perangkat baru dilakukan melalui pengaturan Android, bukan discovery dari ListPicker.
- ListPicker_Perangkat.AfterPicking: gunakan `split at first " "` pada Selection; ambil bagian alamat sebelum spasi; panggil Connect(address). Periksa nilai balik Connect dan IsConnected. Jika gagal, tampilkan status gagal.
- Pada Android 12+, akses AddressesAndNames memerlukan BLUETOOTH_CONNECT dan BLUETOOTH_SCAN. BluetoothClient dapat meminta izin saat blok dipanggil; tangani Screen1.PermissionDenied(component,functionName,permissionName) bila ditolak, tampilkan alasan, dan tunggu tindakan pengguna sebelum mencoba lagi.
- Button_ON/OFF.Click: jika IsConnected, panggil SendText("ON\n") atau SendText("OFF\n"); jika tidak, tampilkan “Hubungkan perangkat dulu”.
- Atur DelimiterByte=10 jika protokol perangkat memakai newline. Saat koneksi berhasil, aktifkan Clock1.Timer; Clock1.Timer: jika IsConnected dan BytesAvailableToReceive()>0, panggil ReceiveText(-1), lalu tampilkan pesan setelah menghapus delimiter akhir bila diperlukan.
- Button_Putus.Click: panggil Disconnect, set Clock1.TimerEnabled=false, dan nonaktifkan tombol kirim.
- Hanya gunakan perangkat Bluetooth Classic SPP yang disediakan; BLE tidak didukung oleh BluetoothClient bawaan.

## 12. Lokasi — Pencatat Titik Kegiatan
**Komponen:** LocationSensor1, Button_Mulai/Berhenti, Label_Status/Akurasi/Koordinat.

- Status sesi awal false. Button_Mulai.Click: jelaskan tujuan, minta persetujuan, lalu set Enabled true dan sesi aktif.
- LocationSensor1.LocationChanged(latitude,longitude,altitude): event resmi hanya memiliki tiga parameter; tidak ada parameter speed pada event ini. Hanya jika sesi aktif dan HasLongitudeLatitude=true, tampilkan koordinat sementara. Jangan memakai pasangan koordinat 0,0 sebagai penanda data tidak valid; gunakan HasLongitudeLatitude.
- Periksa HasAccuracy sebelum membaca/menampilkan Accuracy. Jika false, tampilkan “Akurasi tidak tersedia”; jika true, tampilkan nilai meter sebagai perkiraan. Terapkan ambang latihan secara eksplisit, bukan sebagai jaminan presisi.
- Tangani Screen1.PermissionDenied(component,functionName,permissionName) dan LocationSensor1.StatusChanged(provider,status). Jika izin ditolak atau provider belum tersedia, tampilkan status dan jangan menyimpan lokasi.
- Button_Berhenti.Click: sesi false, Enabled false, dan hapus tampilan koordinat sementara.
- Jangan menyimpan lokasi otomatis; mode demo memakai koordinat fiktif yang diberi label simulasi.

## 13. Performa — Dashboard Efisien
**Komponen:** Clock1, ListView_Tugas, Label_Ringkasan, Button_Mulai/Berhenti.

- Designer: set Clock1.TimerEnabled=false, Clock1.TimerAlwaysFires=false, dan Clock1.TimerInterval sesuai kebutuhan.
- Button_Mulai.Click: jika tidak aktif, set sesiAktif true dan Clock1.TimerEnabled true.
- Clock1.Timer: jika sesi aktif, lakukan satu pekerjaan terjadwal yang diperlukan; hindari memuat seluruh list jika hanya satu ringkasan berubah.
- Event perubahan data memanggil prosedur PerbaruiRingkasan terarah.
- Button_Berhenti.Click: set sesiAktif false dan Clock1.TimerEnabled false.
- Dengan TimerAlwaysFires=false, Timer tidak terus berjalan ketika aplikasi tidak tampil. Screen standar tidak menyediakan blok OnPause/OnResume; jangan mengandalkan event tersebut tanpa extension.
- Tambahkan penghitung diagnostik event untuk membandingkan frekuensi sebelum/sesudah optimasi.

## 14. Aksesibilitas — Aplikasi Informasi Inklusif
**Komponen:** Label_Judul, Button_Bahasa, Button_Simpan, Label_Status, TinyDB1.

- Buat Dictionary kamusID dan kamusEN dengan key yang sama untuk semua teks UI.
- Prosedur AturBahasa(kode): untuk setiap key yang dipakai, ambil teks dari Dictionary bahasa terpilih lalu set Text komponen terkait.
- Screen1.Initialize: baca bahasa pilihan dari TinyDB1.GetValue("bahasa", "id") → AturBahasa.
- Button_Bahasa.Click: ubah kode bahasa → TinyDB1.StoreValue("bahasa", kode bahasa) → AturBahasa.
- Set status dengan teks/label, bukan warna saja. Uji teks panjang, ukuran font, dan layar kecil.

## 15. Pengujian dan rilis — Paket Uji
**Komponen:** halaman diagnostik, TinyDB1 dengan tag khusus data uji, Notifier1, dokumen test matrix.

- Buat prosedur ResetDataUji yang memanggil TinyDB1.ClearTag hanya untuk tag latihan yang sudah ditentukan; minta konfirmasi melalui Notifier1 sebelum reset.
- Halaman diagnostik menampilkan versi aplikasi/identitas build yang ditetapkan pada Project Properties, status komponen, dan hasil test terakhir.
- Setiap test case memiliki ID, prasyarat, langkah, hasil harapan, hasil aktual, status, perangkat, dan versi Android.
- Uji Companion dan APK secara terpisah; catat defect dengan langkah reproduksi dan hasil harapan/aktual.
- Periksa App Name, Package Name, Version Name, Version Code, ikon, dan permission pada Project Properties sebelum build. Jangan mengunggah APK ke publik.

## 16. Capstone — Aplikasi Solusi Pilihan Siswa
**Komponen:** dipilih berdasarkan kebutuhan produk, bukan daftar wajib.

- Sebelum Blocks: tulis problem statement, pengguna sasaran fiktif, kriteria sukses, diagram Screen, skema data, dan state machine.
- Buat kerangka Screen dan alur navigasi; setiap Screen memiliki tanggung jawab yang jelas.
- Implementasikan validasi model data dan penyimpanan lokal; uji data setelah restart.
- Pilih tepat satu fitur lanjutan utama yang relevan (Web API publik, CloudDB latihan, Bluetooth SPP, sensor, media, atau lokasi simulasi). Sertakan fallback.
- Lengkapi test matrix: jalur utama, input tidak valid, kegagalan fitur lanjutan, restart, dan ukuran layar.
- Presentasikan alasan pemilihan fitur, keterbatasan, hasil uji aktual, dan tiga prioritas perbaikan.

## Catatan validasi

- Recipe ini menyebut komponen dan pola event berdasarkan dokumentasi resmi MIT yang dirujuk dalam Blueprint Audit.
- Recipe belum dirakit atau dieksekusi di App Inventor Editor. Nama event/property yang dapat berbeda pada versi editor harus diperiksa saat praktik.
- Khusus CloudDB, Bluetooth, LocationSensor, Camera/File, dan sensor fisik: pengujian wajib pada perangkat/akun latihan yang disediakan dan menggunakan data fiktif.
