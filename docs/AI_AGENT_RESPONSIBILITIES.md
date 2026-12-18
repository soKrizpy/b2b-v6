# Pembagian Tanggung Jawab AI Agent — Bits2Bytes v6

Aturan wajib lintas-agent untuk GAS (Google AI Studio), agent pengembang utama, ChatGPT, Kiro, dan agent AI lain.

## GAS — UI/UX ONLY

GAS hanya boleh mengerjakan:
- Audit visual dan usability.
- Layout, spacing, typography, warna, ikon, styling, dan responsive behavior.
- Komponen presentasional serta interaksi UI yang tidak mengubah business logic.
- Konsistensi Light Mode/Dark Mode sesuai `docs/v6/DESIGN-SYSTEM.md`.
- Aksesibilitas antarmuka: contrast, focus, keyboard navigation, semantic markup, labels, dan touch targets.
- UI-focused visual regression / component tests.

### Larangan GAS
GAS tidak boleh mengubah, membuat, menghapus, menghubungkan, atau mengonfigurasi:
- Supabase/database: schema, table, column, row, SQL, migration, RPC, trigger, RLS/policy, Storage, atau data siswa.
- Backend: API routes, server actions, middleware, server-side business logic, data-access/query layer, authorization.
- Authentication/security: Auth, session, credentials, MPIN, password, role/permission, token, signing.
- Environment/secrets: .env*, environment variables, API keys, Supabase keys, CI secrets.
- Infrastructure: Vercel project/linkage, domain, deployment settings, hosting, CI/CD, GitHub Actions.
- Dependencies/package/build configuration, unless the owner explicitly revises this boundary.

GAS tidak boleh menjalankan database commands, migrations, seed scripts, data mutations, secret checks/updates, deployment, merge, atau GitHub sync. Dilarang membuat mock/localStorage fallback untuk menggantikan backend nyata.

Jika UI membutuhkan perubahan backend/API/data contract, GAS harus berhenti pada batas UI, melaporkan blocker dan kebutuhan integrasi kepada agent pengembang utama, serta tidak membuat workaround backend.

## Agent pengembang utama — SYSTEM / INTEGRATION

Agent pengembang utama bertanggung jawab atas arsitektur aplikasi, frontend behavior yang terkait business logic, backend/API/server actions/middleware, data access, integrasi Supabase, Auth/authorization/session/MPIN/security, environment/secrets, Vercel/CI/CD/infrastruktur, serta pengujian lintas-layer.

Akses teknis bukan izin. Perubahan database, credentials/secrets, Auth/MPIN, infrastructure, production, merge, atau deploy tetap memerlukan persetujuan eksplisit pemilik sesuai AGENTS.md dan instruksi terbaru.

## Handoff

- GAS melaporkan temuan UI/UX, file UI terdampak, bukti visual, acceptance criteria, dan blocker integrasi.
- Agent pengembang utama menilai dan mengerjakan kebutuhan backend/data contract secara terpisah setelah otorisasi yang sesuai.
- Agent pengembang utama meninjau diff UI GAS sebelum integrasi; jangan menimpa perubahan UI tanpa memeriksa diff.
- Semua agent wajib membaca README.md, AGENTS.md, dokumen ini, dan dokumen domain terkait.
- Jika batas tanggung jawab tidak jelas, berhenti dan minta keputusan pemilik.

## Batas desain dan repo

- Produksi hanya memiliki Light Mode dan Dark Mode; tema gemstone empat warna sudah pensiun.
- Ikuti docs/v6/DESIGN-SYSTEM.md dan pertahankan kontrak visual yang telah disetujui.
- Saat tugas hanya UI/UX, jangan mengubah navigasi, role permissions, data, atau business logic.
- Semua perubahan kode/dokumen dilakukan di branch preview. Jangan membuat branch lain.
- Tidak ada sync/push/merge/deploy/production promotion tanpa otorisasi pemilik yang berlaku.
- Laporkan file yang diubah, alasan, test yang benar-benar dijalankan, PASS/FAIL/BLOCKED, dan sisa temuan.
- Jangan memasukkan secret atau data pribadi siswa ke prompt, laporan, screenshot, atau log.

Hanya pemilik proyek yang dapat mengubah pembagian tanggung jawab ini secara tertulis.
