# MIT App Inventor Advance — Audit Blueprint

**Tanggal audit:** 2026-12-26  
**Branch sumber:** `preview`  
**Blueprint commit awal:** `304260c7ca9650973a7545ce2924c239e1f5c069`  
**Blueprint revisi:** `683a00296003fec4059ea2c26f7bf068fb12a88d`

## 1. Standar pembanding yang diperiksa

- `README.md`, `AGENTS.md`, `docs/CURRICULUM_MASTER_RULES.md`, `docs/CURRICULUM_AUTHORITY.md`.
- `docs/LESSON_ENGINE_CONTRACT.md` dan `docs/v6/TESTING_AND_E2E_POLICY.md`.
- Beginner: blueprint 16 topik, empat batch, Final Boss, dan technical audit.
- Intermediate: blueprint 16 topik, empat batch, Final Boss, static audit, dan activation readiness.

Standar yang dipertahankan: 16 topik, 12 learning nodes/topik, Project Brief empat field, satu proyek utama dan Bonus Mission opsional, satu formative check A/B dengan feedback, Reflection UI bersama setelah check, lima formal Quiz/topik dengan pembahasan, serta Final Boss 20 soal.

## 2. Temuan progresi dan keputusan desain

| Area | Materi Intermediate yang sudah dikuasai | Peningkatan Advance |
|---|---|---|
| Arsitektur | Multi-screen, prosedur reusable | Batas tanggung jawab Screen/event/prosedur dan konsistensi state/data |
| Data | Dictionary, TinyDB CRUD, pencarian/filter | Aturan integritas lintas-field, versi skema dan migrasi data |
| Jaringan | Web API GET, JSON, loading/error/retry | Koordinasi event asinkron, pagination, validasi respons dan sinkronisasi konflik |
| Offline | Cache lokal | Antrean perubahan, versi record, konflik dua perangkat |
| Berkas | CSV import/export | DataFile untuk JSON/CSV, validasi berkas dan pemulihan impor |
| Perangkat | Accelerometer | Sensor gabungan, Bluetooth Classic SPP, media/file URI, lokasi dengan privasi |
| Kualitas | Modularisasi, aksesibilitas, pengujian dasar | Performa/siklus hidup, lokalisasi, test strategy dan persiapan rilis |

Keputusan: topik 1 tidak mengklaim ada modul kode lintas-Screen yang tidak disediakan model App Inventor. Prosedur dan tanggung jawab diajarkan dalam konteks Screen, dengan kontrak data dan navigasi yang jelas.

## 3. Pemeriksaan kemampuan MIT App Inventor

Referensi resmi yang diperiksa:
- Procedure Blocks: https://appinventor.mit.edu/explore/ai2/support/blocks/procedures.html
- Dictionary Blocks: https://ai2a.appinventor.mit.edu/reference/blocks/dictionaries.html
- Web APIs with JSON: https://ai2a.appinventor.mit.edu/reference/other/json-web-apis.html
- Connectivity: https://ai2.appinventor.mit.edu/reference/components/connectivity.html
- Storage: https://ai2.appinventor.mit.edu/reference/components/storage.html
- Media: https://ai2.appinventor.mit.edu/reference/components/media.html
- Sensors: https://ai2.appinventor.mit.edu/reference/components/sensors.html

Temuan teknis yang memengaruhi authoring:
1. `BluetoothClient` memakai Bluetooth Classic Serial Port Profile (SPP). BLE bukan kemampuan komponen ini dan memerlukan extension terpisah; BLE tidak dijadikan persyaratan kurikulum.
2. Android 12+ memiliki izin Bluetooth connect/scan yang harus ditangani melalui alur permission dan event penolakan. Topik 11 menggunakan perangkat SPP sekolah/tutor yang disediakan.
3. `CloudDB` adalah layanan daring berbasis Redis yang memungkinkan berbagi data antarperangkat. Topik sinkronisasi hanya memakai data fiktif, namespace latihan, dan menjelaskan ketergantungan jaringan/layanan; tidak memakai data siswa atau backend Bits2Bytes.
4. `DataFile` mendukung pembacaan CSV dan JSON; parsing bersifat asinkron. Materi harus memeriksa hasil setelah proses selesai sesuai perilaku komponen yang terverifikasi, bukan mengarang event callback.
5. `FilePicker.Selection` dapat berupa content URI. Materi tidak boleh memperlakukannya selalu sebagai path filesystem.
6. `Camera.AfterPicture` memberikan path file gambar. Penyimpanan dan berbagi harus membedakan path hasil Camera dan URI dari FilePicker.
7. Sensor dan LocationSensor tidak tersedia atau tidak akurat pada semua perangkat. Lokasi harus menunggu data provider/event, memeriksa ketersediaan, dan diuji pada perangkat fisik.
8. Web API menghasilkan event `GotText` dengan responseCode dan responseContent; respons harus divalidasi sebelum diurai/dipakai.

## 4. Keputusan keselamatan

- Semua dataset, profil, catatan, lokasi, dan data sinkronisasi adalah data fiktif.
- Tidak ada API key, password, token, secret, kredensial produksi, atau koneksi ke backend Bits2Bytes.
- CloudDB hanya digunakan untuk demonstrasi teknis dengan data latihan; ketersediaan layanan dan jaringan bukan jaminan.
- Bluetooth menggunakan perangkat latihan yang disediakan dan diawasi; tidak memaksa siswa memasangkan perangkat pribadi.
- LocationSensor hanya untuk demonstrasi yang disetujui atau data simulasi; tidak menyimpan alamat rumah/rute siswa.
- Tidak ada klaim bahwa AI2 Companion membuktikan perilaku APK akhir atau semua perangkat Android kompatibel.

## 5. Hasil audit blueprint

**Lulus sebagai dasar authoring dengan batas teknis di atas.** Empat batch boleh ditulis menggunakan topik yang telah direvisi. Blueprint bukan bukti runtime. Seluruh fitur perangkat, CloudDB, DataFile, FilePicker, izin Android, dan APK tetap berstatus belum diuji sampai pengujian aktual dilakukan.

## 6. Ketidakkonsistenan dokumentasi yang ditemukan

Dokumentasi Beginner/Intermediate memiliki bagian yang tidak seragam mengenai status runtime Intermediate (ada yang menyebut dokumentasi saja, ada yang menyebut record runtime sudah diimpor/diaktifkan). Hal ini tidak memengaruhi isi kurikulum, tetapi harus direkonsiliasi melalui verifikasi read-only terhadap sumber runtime sebelum integrasi atau aktivasi Advance. Pekerjaan ini tidak mengubah database dan tidak mengasumsikan status modul.

## 7. Batas pekerjaan

Audit ini hanya mengizinkan keputusan editorial untuk blueprint Advance. Tidak ada perubahan database/Supabase, module/topic/assessment IDs, enrollment, assignment, publication, student access, Auth/MPIN, secrets, infrastruktur, merge ke main, atau Production deployment.

## 8. Catatan teknis lanjutan

- DataFile didukung untuk CSV/JSON tetapi parsing bersifat asinkron dan dokumentasi komponen tidak mencantumkan completion event. Karena itu, Topik 8 memakai jalur File.ReadFrom → File.GotText → Web.JsonTextDecodeWithDictionaries yang memiliki event selesai eksplisit.
- BluetoothClient.AddressesAndNames menggabungkan alamat dan nama perangkat; recipe Topik 11 memisahkan alamat sebelum Connect.
- Semua nama event/property dalam [Block Recipes](MIT_APP_INVENTOR_ADVANCE_BLOCK_RECIPES.md) tetap harus dirakit dan diverifikasi di editor; audit referensi tidak membuktikan runtime perangkat.


## 9. Status setelah authoring empat batch (2026-12-26)

Audit pada bagian 1–8 adalah audit blueprint awal. Setelah audit tersebut, seluruh empat batch telah ditulis dan diperiksa sebagai satu modul lengkap:
- 16/16 topik dan 192/192 learning nodes.
- 16 Project Brief empat field, 16 proyek utama, 16 Bonus Missions.
- 16 Cek Pemahaman A/B dengan kunci dan dua feedback; 16 Refleksi setelah Cek.
- 80 Formal Quiz dengan lima soal/topik, empat opsi, pembahasan, dan kunci seimbang A/B/C/D = 20/20/20/20.
- Final Boss 20 soal, kunci seimbang A/B/C/D = 5/5/5/5.
- Audit panjang opsi: jawaban benar bukan opsi terpanjang pada 0/80 Formal Quiz dan 0/20 Final Boss. Pengecoh yang sebelumnya memiliki frasa tambahan tidak alami telah dibersihkan; redaksi jawaban benar dipadatkan tanpa mengubah kunci atau pembahasan.
- Rincian lengkap ada di [Static Editorial and Technical Audit](MIT_APP_INVENTOR_ADVANCE_STATIC_AUDIT.md). Seluruh recipe dan fitur perangkat tetap **Belum diuji** di MIT App Inventor Editor/AI2 Companion/Android/APK.

Status ini tetap dokumentasi/editorial di branch `preview`; tidak ada runtime integration, database, activation, publication, enrollment, atau student release.
