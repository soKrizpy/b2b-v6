# Audit Kurikulum Begin to Scratch — 2026-12-13

Status: audit read-only selesai; perbaikan kode diterapkan di branch `preview`; perbaikan data kuis baru berupa SQL usulan (belum dijalankan).

## Cara audit dan batasannya
- Sumber: README, `AGENTS.md`, `docs/LESSON_ENGINE_CONTRACT.md`, `docs/BEGIN_TO_SCRATCH_CONTENT_REVIEW_DRAFT.md`, paket materi `src/lib/lesson-engine/begin-to-scratch-steps.ts`, dan query SELECT-only ke tabel `topics`, `module_assessment_questions`, `modules` (proyek Supabase legacy).
- Terverifikasi: 70 dari 80 soal kuis dibaca penuh. Soal 1 dan 4 topik 6–10 tidak dibaca teksnya (hanya polanya).
- Tidak dijalankan: build, deploy, Playwright E2E, pengecekan manual di browser.

## Temuan utama (ringkas)
1. Kunci jawaban kuis terpola: topik 1–10 soal 1 selalu D, soal 2 selalu A, soal 4 selalu C; topik 11–16 pola A,B,C,D,A di 5 dari 6 topik. Final Boss: 20 dari 20 jawaban benar adalah opsi terpanjang atau sama panjang.
2. Soal 1, 2, 4 topik 1–10 memakai templat generik dengan pengecoh identik antar-topik.
3. Beberapa kuis tidak sinkron dengan materi (topik 3, 5, 8, 9, 10, 11, 12, 13, 14).
4. Student Workspace memakai paket materi Begin to Scratch berdasarkan `order_index` saja, tanpa cek modul.
5. Kode Lengkap tidak selalu cocok dengan langkah praktik (topik 3, 5, 6, 8, 10, 13, 14, 15).
6. Topik 9 tidak menampilkan gambar; topik 11 hampir duplikat topik 3; topik 16 hanya kerangka. Ketiganya butuh keputusan konten.
7. README entri 13 Desember menyebut Final Boss belum lengkap; database menunjukkan 20 soal.

## Perbaikan
| # | Perbaikan | Status |
|---|---|---|
| 1 | Guard `module_id` di `workspace.tsx`; `module_id` dikirim dari `getReleasedTopicWorkspace`; Check untuk modul non-Scratch memakai 3 pertanyaan refleksi non-skor (server mewajibkan tepat 3 jawaban) | Diterapkan di branch `preview`; unit test dan typecheck lulus; E2E belum dijalankan |
| 2 | Selaraskan Kode Lengkap dan langkah praktik topik 3, 5, 6, 7, 8, 10, 13, 14, 15 | Diterapkan di branch `preview`; unit test lulus |
| 3 | Revisi 39 soal kuis + acak kunci topik 11–16 | SQL usulan, BELUM dijalankan; wajib persetujuan pemilik |
| 4 | Koreksi catatan Final Boss di README | Diterapkan |

## Belum diputuskan
- Topik 9: tambahkan tampilan gambar (costume) agar sesuai judul.
- Topik 11 vs 3: bedakan fokus atau gabungkan.
- Topik 16: kerangka vs contoh lengkap.
- Final Boss: tambah soal clone, glide, ask/answer; kurangi bias opsi terpanjang; modul 10 baru 15 soal (penerbitan sertifikat butuh 20).
- `quizVersion` tidak diubah oleh SQL usulan; pemilik perlu memutuskan apakah dinaikkan.
- Judul di paket materi (mis. "Butterfly in the Garden") berbeda dari judul di database.
- Soal 3 dan 5 topik 1–10 yang dipertahankan belum dicek bias panjang opsinya.
