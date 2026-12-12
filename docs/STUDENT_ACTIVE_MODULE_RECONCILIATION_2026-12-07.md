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
| Farras Fauzan | Semua di-pause (`10`, `31` → `paused`) | — |
| Hami | Semua di-pause (`27`, `30` → `paused`) | — |
| Nazmi | Semua di-pause (`27`, `30` → `paused`) | — |
| Sarah Maisha | `10` — BASIC VISUAL WEB — HTML & Struktur Halaman | `31` — CSS & JavaScript → `paused` |
| Zaky | `30` — Tinkercad 3D Beginner — 16 Topik | `27` — 3D Design Beginner → `paused` |

## Langkah berikutnya setelah keputusan
1. ~~Periksa progres/topik, laporan Tutor, dan konteks kelas untuk kedua modul setiap siswa.~~ *(Diperiksa read-only bersama pemilik pada 2026-12-12.)*
2. ~~Minta konfirmasi final pemilik sebelum perubahan data.~~ *(Disetujui eksplisit oleh pemilik pada 2026-12-12.)*
3. ~~Terapkan pembaruan status `student_modules` di Supabase SQL Editor.~~ *(Dijalankan oleh pemilik dan dikonfirmasi `0` baris untuk `active_count > 1`.)*
4. Opsional/terpisah: pertimbangkan transaksi/RPC atomik + unique partial index satu modul Active per siswa jika aturan tunggal hendak dikunci di level database.

**Status: rekonsiliasi selesai & diverifikasi pemilik (2026-12-12); tidak ada lagi siswa dengan >1 modul Active.**
