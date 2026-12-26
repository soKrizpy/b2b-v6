# Python Advance — Static Audit dan Progress

**Tanggal mulai:** 2026-12-26  
**Sasaran:** SMA  
**Branch:** `preview`  
**Status:** DRAFT — blueprint tersedia, authoring Batch 01 Topik 01–02 dimulai.

## 1. Dokumen

- Blueprint: `docs/PYTHON_ADVANCE_16_TOPIC_BLUEPRINT.md`
- Batch 01: `docs/PYTHON_ADVANCE_BATCH_01_TOPICS_01-02.md`
- Batch 02–08: belum ditulis.
- Final Boss 20 soal: belum ditulis.

## 2. Target struktur

| Elemen | Target | Status |
|---|---:|---|
| Topik | 16 | Blueprint 16/16 |
| Learning nodes | 192 | Authoring 24/192 |
| Project Brief empat field | 16 | 2/16 |
| Proyek utama | 16 | 2/16 |
| Bonus Mission | 16 | 2/16 |
| Cek Pemahaman A/B | 16 | 2/16 |
| Refleksi | 16 | 2/16 |
| Formal Quiz | 80 | 10/80 |
| Final Boss | 20 | 0/20 |

## 3. Rencana asesmen

- Formal Quiz: lima soal per topik; empat opsi A/B/C/D; satu kunci dan penjelasan.
- Distribusi global Formal Quiz wajib A/B/C/D = 20/20/20/20.
- Final Boss 20 soal; distribusi global A/B/C/D = 5/5/5/5.
- Kunci benar tidak boleh konsisten menjadi opsi terpanjang.
- Penjelasan harus mengajarkan alasan, bukan hanya menyebut kunci.
- Distribusi kunci Batch 01 saat ini A/B/C/D = 2/3/3/2; distribusi global akan diseimbangkan saat seluruh 80 soal tersedia.

## 4. QA yang belum dilakukan

- Audit editorial mendalam kesesuaian SMA.
- Pemeriksaan struktur lintas batch dan jumlah payload.
- Verifikasi semantik seluruh 80 Formal Quiz dan 20 Final Boss.
- Static syntax/import check pada Python 3.12+.
- Runtime execution proyek dan skenario batas; belum ada klaim runtime PASS.
- Rekonsiliasi seluruh output contoh.

## 5. Batas dan status

Kegiatan ini hanya authoring kurikulum dan dokumentasi. Tidak membuat module/topic ID, runtime records, editor, IDE, terminal produk, interpreter/runtime aplikasi, sandbox, code-execution service, integrasi, database/Supabase, Auth/MPIN, aktivasi, publikasi, enrollment, assignment, student access, CI/CD, deployment, atau merge.

Python Advance tetap **DRAFT** sampai 16 topik, 192 nodes, seluruh asesmen, Final Boss, dan audit selesai. Pemeriksaan runtime dilaporkan terpisah dari status authoring.
