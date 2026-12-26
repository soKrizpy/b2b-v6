# Python Advance — Static Audit dan Progress

**Tanggal authoring:** 2026-12-26  
**Sasaran:** SMA · **Branch:** `preview`  
**Status:** AUTHORING COMPLETE / QA IN PROGRESS — belum dinyatakan FINAL.

## 1. Dokumen kurikulum

- Blueprint: `docs/PYTHON_ADVANCE_16_TOPIC_BLUEPRINT.md`
- Batch 01 Topik 01–02: `docs/PYTHON_ADVANCE_BATCH_01_TOPICS_01-02.md`
- Batch 02 Topik 03–04: `docs/PYTHON_ADVANCE_BATCH_02_TOPICS_03-04.md`
- Batch 03 Topik 05–06: `docs/PYTHON_ADVANCE_BATCH_03_TOPICS_05-06.md`
- Batch 04 Topik 07–08: `docs/PYTHON_ADVANCE_BATCH_04_TOPICS_07-08.md`
- Batch 05 Topik 09–10: `docs/PYTHON_ADVANCE_BATCH_05_TOPICS_09-10.md`
- Batch 06 Topik 11–12: `docs/PYTHON_ADVANCE_BATCH_06_TOPICS_11-12.md`
- Batch 07 Topik 13–14: `docs/PYTHON_ADVANCE_BATCH_07_TOPICS_13-14.md`
- Batch 08 Topik 15–16: `docs/PYTHON_ADVANCE_BATCH_08_TOPICS_15-16.md`
- Final Boss: `docs/PYTHON_ADVANCE_FINAL_BOSS_20_QUESTIONS.md`

## 2. Cakupan authoring

| Elemen | Target | Authoring |
|---|---:|---:|
| Topik | 16 | 16/16 |
| Learning nodes | 192 | 192/192 |
| Project Brief empat field | 16 | 16/16 |
| Proyek utama | 16 | 16/16 |
| Bonus Mission | 16 | 16/16 |
| Cek Pemahaman A/B | 16 | 16/16 |
| Refleksi | 16 | 16/16 |
| Formal Quiz | 80 | 80/80 |
| Final Boss | 20 | 20/20 |

Setiap topik memiliki 12 node sesuai pola Python: misi, konsep, sintaks, telusur kode, rancangan, tiga praktik, program lengkap, pengujian, debugging, dan rangkuman.

## 3. Distribusi kunci dan audit asesmen

- Final Boss: distribusi kunci A/B/C/D = 5/5/5/5.
- Formal Quiz: hitungan sementara dari kunci per batch = A/B/C/D 21/24/19/16. **Belum memenuhi target 20/20/20/20.**
- Tahap QA wajib: seimbangkan posisi kunci dengan mengubah urutan opsi (bukan mengganti kebenaran konsep), lalu hitung ulang seluruh 80 soal.
- Verifikasi semantik setiap kunci dan penjelasan harus dilakukan setelah reposisi opsi.
- Periksa panjang opsi agar kunci benar tidak sistematis menjadi opsi terpanjang.

## 4. QA yang masih harus diselesaikan

1. Pemeriksaan struktural lintas 8 batch: jumlah node, brief empat field, proyek, bonus, cek A/B, refleksi, dan lima quiz/topik.
2. Rekonsiliasi distribusi kunci Formal Quiz menjadi 20/20/20/20.
3. Verifikasi semantik semua 80 Formal Quiz dan 20 Final Boss setelah posisi kunci ditetapkan.
4. Pemeriksaan editorial SMA: progresi konsep, konsistensi istilah, instruksi, dan keterbacaan.
5. Static syntax/import check untuk semua blok Python pada Python 3.12+.
6. Runtime execution proyek dan skenario batas. Belum ada klaim runtime PASS.
7. Rekonsiliasi contoh output; angka berbasis waktu atau metadata sistem harus diberi label ilustratif.

## 5. Catatan teknis/editorial yang perlu diperhatikan

- Baseline Python 3.12+, standard library only; tidak ada dependency eksternal.
- Python adalah kode teks biasa, bukan balok visual. Output terpisah dari kode.
- Topik 11 contoh ukuran file bergantung encoding dan isi aktual; output sudah ditandai ilustratif dan perlu dicocokkan saat runtime.
- Capstone terdiri dari empat modul; uji import dari folder proyek dan skenario JSON rusak. Validasi tipe/field JSON perlu diperketat sebelum runtime acceptance.
- Topik concurrency menjelaskan batas GIL pada build standar dan tidak menjanjikan percepatan.
- Semua contoh data fiktif; operasi file dibatasi folder latihan.
- Tidak mengklaim seluruh snippet atau proyek sudah dieksekusi.

## 6. Batas proyek

Pekerjaan hanya kurikulum dan dokumentasi. Tidak membuat module/topic ID, runtime records, editor, IDE, terminal produk, interpreter/runtime aplikasi, sandbox, code-execution service, integrasi, database/Supabase, Auth/MPIN, aktivasi, publikasi, enrollment, assignment, student access, CI/CD, deployment, atau merge.

**Kesimpulan:** authoring Python Advance 16/16 topik dan Final Boss 20/20 selesai. Status QA masih terbuka, terutama distribusi kunci Formal Quiz, review semantik, dan verifikasi kode. Jangan menyatakan kurikulum FINAL sebelum seluruh QA selesai.
