# Rekonsiliasi Modul Aktif Siswa — Read-only
Tanggal pemeriksaan: 2026-12-07
Branch dokumentasi: `preview`
Supabase project: `enfqoofluceqrlcjemfu`

## Tujuan dan batasan
Memeriksa siswa yang memiliki lebih dari satu baris `student_modules.status = 'active'` sebelum aturan produk satu modul aktif per siswa ditegakkan.

Pemeriksaan hanya menggunakan SELECT terhadap `student_modules`, `modules`, `profiles`, dan `students`. Tidak ada UPDATE/INSERT/DELETE, perubahan Auth, MPIN, migrasi, atau perubahan konfigurasi. Tidak ada build, test, CI, atau deployment.

## Hasil pemeriksaan
Ditemukan **5 siswa**, masing-masing memiliki **2 modul berstatus Active**. Seluruh modul di bawah juga memiliki `modules.is_active = true` (status publikasi global). Tidak ditemukan baris modul Paused untuk kelima siswa ini pada hasil pemeriksaan.

| Siswa | Modul A | Modul B |
|---|---|---|
| Farras Fauzan | BASIC VISUAL WEB — HTML & Struktur Halaman | BASIC VISUAL WEB — CSS & JavaScript |
| Hami | 3D Design Beginner | Tinkercad 3D Beginner — 16 Topik |
| Nazmi | 3D Design Beginner | Tinkercad 3D Beginner — 16 Topik |
| Sarah Maisha | BASIC VISUAL WEB — HTML & Struktur Halaman | BASIC VISUAL WEB — CSS & JavaScript |
| Zaky | 3D Design Beginner | Tinkercad 3D Beginner — 16 Topik |

### Waktu penugasan (UTC)
| Siswa | Modul | Dibuat pada |
|---|---|---|
| Farras Fauzan | BASIC VISUAL WEB — HTML & Struktur Halaman | 2026-08-02 |
| Farras Fauzan | BASIC VISUAL WEB — CSS & JavaScript | 2026-11-23 |
| Hami | 3D Design Beginner | 2026-10-18 |
| Hami | Tinkercad 3D Beginner — 16 Topik | 2026-11-08 |
| Nazmi | 3D Design Beginner | 2026-10-18 |
| Nazmi | Tinkercad 3D Beginner — 16 Topik | 2026-11-08 |
| Sarah Maisha | BASIC VISUAL WEB — HTML & Struktur Halaman | 2026-09-04 |
| Sarah Maisha | BASIC VISUAL WEB — CSS & JavaScript | 2026-11-23 |
| Zaky | 3D Design Beginner | 2026-10-18 |
| Zaky | Tinkercad 3D Beginner — 16 Topik | 2026-11-08 |

## Catatan penting
- `student_modules.status` adalah status penugasan modul per siswa.
- `modules.is_active` adalah status publikasi modul secara global. Keduanya tidak boleh disamakan.
- Tanggal dibuat yang lebih baru **tidak otomatis** berarti modul itu harus menjadi Active. Urutan tanggal hanya bukti audit, bukan aturan pemilihan.
- Pemeriksaan ini tidak menilai progres, node yang sudah dibuka/dituntaskan, laporan Tutor, atau riwayat pembelajaran. Data tersebut perlu dipertimbangkan sebelum keputusan final.
- Jangan mengubah status siswa, modul, progres, atau MPIN berdasarkan laporan ini saja.

## Keputusan yang diperlukan dari pemilik
Tentukan modul mana yang harus tetap **Active** untuk masing-masing siswa. Modul lainnya akan menjadi **Paused** setelah ada persetujuan eksplisit dan setelah mekanisme perubahan atomik siap.

| Siswa | Pilihan modul Active | Modul lainnya |
|---|---|---|
| Farras Fauzan | Menunggu keputusan | Menjadi Paused setelah disetujui |
| Hami | Menunggu keputusan | Menjadi Paused setelah disetujui |
| Nazmi | Menunggu keputusan | Menjadi Paused setelah disetujui |
| Sarah Maisha | Menunggu keputusan | Menjadi Paused setelah disetujui |
| Zaky | Menunggu keputusan | Menjadi Paused setelah disetujui |

## Langkah berikutnya setelah keputusan
1. Periksa progres/topik, laporan Tutor, dan konteks kelas untuk kedua modul setiap siswa.
2. Minta konfirmasi final pemilik sebelum perubahan data.
3. Siapkan transaksi/RPC atomik: aktifkan modul pilihan dan jeda modul lainnya dalam satu transaksi.
4. Terapkan invariant database satu modul Active per siswa setelah seluruh data lama direkonsiliasi.
5. Verifikasi hasil dengan SELECT read-only.

**Status: audit selesai; menunggu keputusan pemilik. Tidak ada data yang diubah.**
