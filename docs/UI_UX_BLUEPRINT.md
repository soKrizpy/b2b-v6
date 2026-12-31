# UI/UX Blueprint — Bits2Bytes v6

> UX baseline inherited from the v5 predecessor. Use it as design guidance, not as proof that every listed UI behavior is present in v6.

**Status:** Design direction; not yet implemented.  
**Scope:** Shared design system and four role-specific experiences.

## 1. Product principles
- Human-centered, calm, clear, useful, and welcoming.
- Learning content and real operational tasks take priority over decoration.
- Avoid generic AI clichés: glowing gradients, ornamental AI orbs, robot mascots, default glassmorphism, gratuitous 3D, excessive pills, floating decorations, and unnecessary motion.
- Do not use emoji as a substitute for a coherent icon system.
- Use illustrations only when they explain a concept or improve learning.
- Support ages approximately 6–16 without making the entire product look like a preschool app.

## 2. Product identity and appearance modes
1. **Product identity:** Bits2Bytes brand, logo, voice, content tone, educational character.
2. **Experience/layout:** role-specific navigation, information architecture, typography, spacing, geometry, and interactions.
3. **Appearance:** exactly two user-selectable color modes: Light and Dark.

Appearance changes must never alter layout, navigation, typography, illustrations, component geometry, information hierarchy, or behavior.

## 3. Two-mode color system
The current owner-approved reference is the supplied PlayHub HTML design. Its visual direction is adapted to Bits2Bytes rather than copying its gaming-specific layout.

| Mode | Foundation | Primary accent | Secondary highlight |
|---|---|---|---|
| Light | Blue-ish page `#F4F7FC`, white surfaces, soft borders | Blue gradient `#4B91F7` → `#2563EB` | Warm yellow `#FACC15` |
| Dark | Deep purple page `#120E1D`, violet surfaces | Violet gradient `#8B70D8` → `#684AB8` | Warm yellow `#FACC15` |

Reference semantic colors:
- Light: surface `#FFFFFF`, alternate surface `#F1F5F9`, border `#E5EAF2`, heading `#0F172A`, body `#64748B`, muted `#8A98AB`, primary hover `#1D4ED8`, primary soft `#E7F0FF`, yellow soft `#FFF7CC`.
- Dark: surface `#1D1830`, alternate surface `#29233D`, border `#382E50`, heading `#F5F1FC`, body `#B2A9C7`, muted `#8D83A5`, primary hover `#785ACB`, primary soft `#332849`, yellow soft `#493C13`.

Implementation contract:
- Keep a single Light/Dark toggle; remove gemstone selection and all four gemstone identities from active UI.
- Persist only `light` or `dark` in `bits2bytes-mode`; clear retired `bits2bytes-theme` on load.
- Use semantic CSS tokens across Admin, Tutor, Student, and Parent Hub. Both modes cover page, sidebar, cards, inputs, text, borders, actions, focus, code, and status states.
- Primary actions use blue/violet gradient; secondary actions and small category highlights use yellow softly, not as large competing surfaces.
- Success, warning, and danger retain semantic meaning and sufficient contrast.
- Respect reduced motion. Keep implementation lightweight; avoid theme libraries and duplicate component trees.

## 4. Shared layout system
Desktop: consistent page frame, content widths, shared headers, section spacing, and predictable navigation. Admin uses sidebar + top bar; Tutor uses compact task navigation; Student uses minimal learning navigation; Parent uses simple report navigation.

Mobile: no horizontal page overflow; intentional collapsed navigation; reachable primary actions; comfortable touch targets; forms/tables adapt without unreadable shrinking.

Shared primitives: app shell/navigation, page and section headers, buttons/links, form fields and validation, tables/lists/timelines, restrained summary metrics, status labels, alerts/feedback, confirmation, loading/empty/error/success/disabled states, and dialogs/drawers when needed.

Do not turn every section into a card. Use tables, lists, timelines, and editorial layouts where they fit the information.

## 5. Role-specific information architecture

### Admin — operations workspace
Layout: desktop sidebar + top bar + workspace; responsive mobile navigation.
Primary areas: Overview, Students, Tutors, Curriculum/Lesson Engine, Meetings & Attendance, Tutor Assignment, Invoice & Payment, Monthly Progress Reports, Certificates, Audit & Security, Settings.
Overview prioritizes actionable exceptions (missing reports, unassigned sessions, overdue invoices, failed operations), then compact counts linked to filtered records. Use searchable/filterable tables, pagination, clear states, and auditable confirmation for sensitive actions. Keep MPIN actions separately protected.

### Tutor — teaching workspace
Layout: compact navigation + task workspace.
Home priority: today's/next sessions; assigned students and learning status; reports needing completion; topics to release; project submissions/reviews awaiting action.
Provide a fast session-to-report path, clear draft/submitted/waiting/reviewed states, and mobile-first reporting.

### Student — learning space
Layout: minimal navigation + clear learning canvas.
Home priority: continue/next action; current topic and stage; Learn → Practice → Create → Level Up progress; Tutor feedback and achievements as supporting information.
Lesson content receives the strongest visual hierarchy. Completed material remains easy to revisit. Quiz access is explained and gated by submitted Tutor report. Feedback is positive and specific; avoid punitive streaks or shame-based comparisons.

### Parent — progress and communication
Layout: simple navigation + report-focused content.
Priority: monthly progress summary; attendance and completed learning; Tutor feedback and next practice; quiz best score/attempt context; project submissions and review outcomes.
Use plain language, dates, and context. Read-only by default. This blueprint does not imply a new Parent authentication or parent-child data model; preserve the currently approved access model.

## 6. Typography and component rules
- Readable modern sans-serif with system fallbacks; no extra font families without measured need.
- Consistent type scale, spacing scale, and limited radii/elevation levels.
- Prefer clear borders and restrained surfaces over heavy shadows/glass effects.
- Button hierarchy: primary, secondary, tertiary/link, destructive.
- Status combines text and color; never rely on color alone.

## 7. Accessibility
Semantic landmarks and heading order; keyboard-operable navigation/dialogs/forms; visible focus in every theme; labels and associated errors; WCAG AA contrast target; reduced motion; comfortable touch targets; consistent loading, empty, error, success, disabled, and confirmation states.

## 8. Performance constraints
Use CSS variables, not duplicate page/component trees. Avoid unnecessary client providers, heavy theme libraries, font/icon packages, and oversized client bundles. Keep server components and server data fetching where possible. Measure LCP, INP, CLS, and server timings before/after on Admin, Tutor, Student, and Parent Hub at desktop and mobile sizes.

## 9. Implementation sequence and Definition of Done
1. Route/component inventory and baseline screenshots for all four roles.
2. Semantic tokens, typography, spacing, shared primitives.
3. Four gemstones × Light/Dark/System.
4. Shared role shells and navigation.
5. Redesign Admin first (including performance), then Tutor, Student, Parent.
6. Desktop/mobile visual regression and accessibility checks.
7. Before/after performance measurements and remediation.
8. Owner acceptance on Preview before Production release.

A role is complete only when primary tasks are clear, responsive layouts pass phone/tablet/desktop, all UI states are covered, keyboard/focus/labels/contrast pass, workflows and authorization remain intact, performance is measured, and the owner has inspected and accepted the rendered Preview.

**This is a design contract, not a claim that UI, themes, or dashboards have been implemented.**


### Student welcome hero gradient (2026-12-12)
- Light Mode: existing blue `#4B91F7` → navy `#172554`.
- Dark Mode: existing purple `#8B70D8` → deep purple `#241638`.
- Apply only to the Student dashboard welcome hero. Keep the kicker, greeting, and description white/high-contrast, with a white primary action button.


## 10. PlayHub-inspired visual direction (2026-12-12)
The supplied PlayHub screenshot is the shared visual-language reference, adapted to Bits2Bytes' learning and operations context.

### Layout and composition
- Keep the existing role-specific navigation and page information architecture. Use a persistent left workspace sidebar, a compact top header, and a spacious responsive content canvas.
- Use a clear primary content column and group related secondary information into compact cards/sections. Add a right rail only when the role has real, useful data to show; never invent widgets or metrics to fill space.
- Maintain comfortable content width, generous gutters, and clear hierarchy between page title, section title, and supporting content.

### Surfaces, transparency, and depth
- Light: pale blue canvas (#F4F7FC), white cards/sidebar, soft blue-tinted shadows and subtle blue borders.
- Dark: deep violet canvas (#120E1D), layered violet surfaces (#1D1830 / #29233D), muted violet borders, restrained depth.
- Use rounded card surfaces (roughly 18–24px), soft shadows, and a restrained translucent/blurred topbar. Transparency is decorative only; text and controls remain fully legible.
- Avoid heavy glassmorphism, excessive gradients, dense card walls, and ornamental panels without functional content.

### Color, controls, and iconography
- Light primary actions use the existing blue gradient family; Dark primary actions use the existing violet gradient family. Yellow is a secondary highlight for important actions, badges, or small status emphasis—not a replacement for semantic success/error colors.
- Navigation uses consistent compact line icons inside softly tinted icon containers. Active navigation has a clear single-item highlight; inactive links remain quiet.
- Buttons and interactive cards use consistent rounded corners, visible hover/focus states, and accessible contrast. Do not rely on color alone for status.

### Role adaptation
- Admin: operational overview, today's schedule, calendar, users, curriculum, and audit tasks remain primary.
- Tutor: today's/upcoming classes, student context, report submission, and review actions remain primary.
- Student: welcome/progress hero, next action, upcoming schedules, and Quest Map remain primary.
- Parent Hub: monthly progress, attendance, learning outcomes, and tutor feedback remain primary inside the current Student workspace route. Do not create a separate Parent shell without an approved product/auth model.
- Reuse real existing content and media. Do not copy gaming-only widgets, fictional player profiles, tournament counters, or promotional banners from the reference.

### Responsive behavior and performance
- Preserve mobile bottom navigation and adapt card grids to one column where needed.
- Keep decorative blur/shadows lightweight, avoid large image dependencies, and do not add a theme/UI library solely for this treatment.
- Verify Admin, Tutor, Student, and Parent Hub in both appearance modes at desktop and mobile before claiming visual acceptance.


### Student hero gradient — cascade guard (2026-12-12)
- The Student welcome hero must not consume the yellow Secondary token as a gradient endpoint.
- Final Light gradient is fixed to #4B91F7 → #172554. Final Dark gradient is fixed to #8B70D8 → #241638.
- Keep these mode-specific declarations after legacy theme rules; maintain white hero copy and a white CTA for contrast.


## 11. Student dashboard hero and progress surface — 2026-12-12

- The Student welcome hero uses a fixed two-mode gradient: Light \`#4B91F7\` → \`#172554\`; Dark \`#8B70D8\` → \`#241638\`. The hero must not inherit the yellow Secondary token.
- Hero heading, kicker, supporting copy, and progress labels remain white/high-contrast in both modes.
- The **Progres Utama** panel is a translucent glass surface in both modes: translucent white fill, subtle white border, blur, and restrained shadow. It must visibly reveal the hero gradient behind it; it must not fall back to an opaque theme surface.
- The progress track is translucent white and the fill is white. The panel remains readable at 0% and at full progress.
- These styles are scoped to \`.student-content .student-dashboard-hero\` and the active \`html[data-mode]\` attribute; no dashboard data, enrollment, navigation, or Supabase behavior changes.
- Acceptance: inspect Light and Dark modes on \`/student\`; confirm the hero gradient endpoints, visible translucency of Progres Utama, readable labels, and white progress track/fill.

## 11. Glosarium label UI v6 (diperbarui 2026-12-13)

Gunakan label berikut untuk teks yang tampil ke pengguna. Label lama di bagian lain dokumen ini (misalnya "Overview", "Dashboard", "Quiz", "Progress Report", "Parent Hub") adalah istilah internal atau sejarah, bukan teks layar.

| Area | Label yang dipakai |
|---|---|
| Login publik | Tab **Siswa** dan **Tutor**; "Nomor WhatsApp", "MPIN (6 digit angka)", "Email Tutor / Admin", "Kata sandi"; tombol "Masuk ke Ruang Belajar" dan "Masuk sebagai Tutor" |
| Navigasi admin | **Beranda**, **Pengguna**, **Materi & Proyek**, **Operasional**; kicker "RUANG ADMIN" |
| Navigasi tutor | **Beranda**, **Jadwal**, **Evaluasi & Penilaian**; kicker "RUANG TUTOR" |
| Siswa | **Beranda**, **Peta Petualangan**, **Laporan Belajar**, **Kuis** (bukan "Quiz"), **Final Boss** (nama fitur, tetap) |
| Operasional admin | **Kelas & Presensi**, **Penugasan Tutor**, **Invoice & Pembayaran**, **Laporan Progres Bulanan**, **Sertifikat**, **Pratinjau Topik**, **Atur Ulang** |
| Laporan tutor | **Buat Laporan**, **Draf** (bukan "Draft"), **Penilaian**, **Pemecahan Masalah**, **Catatan Tutor**, **Kompetensi yang Terlihat** |
| Modul siswa | **Terdaftar**, **Daftarkan & Aktifkan**, **Jeda Semua**, **dijeda** |
| Tautan jadwal | **Link kelas** |
| Tanggal | Format Indonesia dengan zona Asia/Jakarta, misalnya "13 Desember 2026" |

Istilah yang sengaja dipertahankan: **Invoice** (umum di dunia bisnis), **Final Boss** (nama fitur), dan tingkat sertifikat **Excellent**, **Achievement**, **Completion**, **Participation** (sesuai desain sertifikat).

Nilai data yang disimpan (misalnya status "Quiz tersedia" atau kunci kriteria `problem_solving`) tidak diubah; hanya teks yang tampil di layar yang mengikuti glosarium ini.


## 12. Standar identitas brand Bits2Bytes — 2026-12-14

- Wordmark resmi untuk seluruh website adalah lowercase `bits2bytes`; hanya karakter angka `2` memakai lime `#84CC16`. Terapkan konsisten pada login publik, Admin, Tutor, Student, Parent Hub, dan halaman lain yang menampilkan identitas website.
- Pertahankan logo gambar resmi di samping wordmark; jangan tampilkan tile/kotak teks duplikat `B2`.
- Pada viewport mobile (≤760px), logo dan wordmark berada di pojok kiri atas. Di pojok kanan atas, tampilkan teks `Belajar · Praktik · Berkarya` diikuti tombol Light/Dark Mode. Kedua kelompok berada pada satu baris topbar, tetapi tidak digabung menjadi satu kelompok kiri.
- Pada desktop, pertahankan pola brand dan navigasi workspace yang sudah berlaku; Student wordmark tetap berada di sidebar.
- Halaman login publik juga menyediakan kontrol Light/Dark Mode dan menggunakan wordmark yang sama.
- Perubahan ini hanya menyentuh presentasi UI; autentikasi, role, data, dan Supabase tidak berubah.


## 13. Kontrak posisi topbar Student dan regresi E2E — 2026-12-14

### Desktop/laptop (>760px)
- Wordmark Student (logo resmi + `bits2bytes`) tetap berada di sidebar.
- Topbar menempatkan kelompok tools di pojok kanan: teks **Belajar · Praktik · Berkarya**, kemudian tombol Light/Dark Mode.
- Urutan visual dan DOM tools: tagline lebih dahulu, tombol mode sesudahnya.

### Mobile (≤760px)
- Logo resmi dan wordmark lowercase `bits2bytes` tetap terlihat di pojok kiri atas.
- Di pojok kanan atas, teks **Belajar · Praktik · Berkarya** tetap terlihat tepat sebelum tombol Light/Dark Mode.
- Tagline tidak boleh disembunyikan oleh media query mobile. Kelompok brand kiri dan kelompok tools kanan terpisah, satu baris, dengan ruang yang cukup dan tanpa horizontal overflow.
- ThemeSwitcher harus menjadi bagian dari `.workspace-topbar-tools`, bukan anak dari `.student-topbar-identity`.

### Kontrak pengujian regresi E2E
- Jalankan pemeriksaan visual/DOM pada `/student` di viewport desktop (1280×800) dan mobile (390×844).
- Desktop: pastikan `.student-sidebar-brand` terlihat; `.student-topbar .workspace-topbar-tools > span` terlihat; `.student-topbar .workspace-theme-control` terlihat; urutan tagline mendahului kontrol mode.
- Mobile: pastikan `.student-mobile-brand` terlihat di kiri; tagline dan kontrol mode di dalam `.student-topbar .workspace-topbar-tools` sama-sama terlihat; tagline mendahului kontrol mode.
- Gunakan selector struktur stabil di atas dan assertion visibility/order. Jangan menulis assertion bahwa tagline tersembunyi pada mobile atau bahwa ThemeSwitcher harus berada di dalam `.student-topbar-identity`.
- Perubahan ini adalah kontrak layout/presentasi. Jangan mengubah perilaku mode, navigasi, autentikasi, role, atau data saat memperbaiki test.



## 14. Student hero fill dan progress card — 2026-12-14

- **Light Mode:** hero solid blue `#3B82F6`; kicker, greeting, description, dan semua teks progress card putih. Progress card memakai fill gelap transparan dengan border putih transparan. Track putih transparan dan progress fill putih. CTA putih dengan teks biru tua `#1E40AF`.
- **Dark Mode:** hero solid lime `#84CC16`; kicker, greeting, description, dan semua teks progress card gelap `#172033`. Progress card memakai fill gelap transparan dengan border hijau gelap transparan. Track hijau gelap transparan dan progress fill `#365314`. CTA `#172033` dengan teks putih.
- Prioritas aksesibilitas: label "Progres kamu", angka persentase, label "Progres topik selesai", serta nilai selesai/total harus terbaca jelas pada kedua mode, termasuk progres 0%.
- Cakupan hanya permukaan dan warna Student welcome hero/progress card. Jangan mengubah struktur, ukuran, data progres, navigasi, atau implementasi Light/Dark switch.
- E2E/visual regression: buka `/student` pada Light dan Dark; verifikasi hero fill, seluruh copy, progress card labels/value, progress track/fill, dan CTA. Uji nilai progres 0% serta nilai non-zero bila fixture tersedia. Jangan menyatakan lolos hanya dari keberadaan elemen; pastikan warna/kontras per mode sesuai kontrak.



### Implementasi dan regresi CSS — 2026-12-14
- Hapus aturan legacy hero/progress yang memaksa palette surface dengan `!important`; jangan menambahkan override tandingan baru di lokasi acak.
- Satu blok final menjadi sumber kebenaran warna per mode dan menggunakan scope `html[data-theme][data-mode] body .student-content .student-dashboard-hero` agar cascade tidak dikalahkan aturan lama.
- E2E wajib memeriksa nilai `getComputedStyle()` pada Light dan Dark untuk hero, judul, progress card, label, detail, track, dan fill; keberadaan elemen saja tidak cukup.
- Setelah memeriksa kedua mode, kembalikan tampilan ke Light sebelum screenshot responsif.

## 2026-12-17 — Student Quest Map topic card layout

- Use individual topic cards inspired by the supplied standalone Lesson Engine reference, not a plain row list or illustrated island map.
- Each card presents module + topic number, semantic state, topic title, concise learning summary, and a state-aware action label.
- Responsive layout: 3 columns on desktop, 2 on tablet, 1 on mobile. Preserve existing Light/Dark tokens, contrast, keyboard focus, and reduced-motion behavior.
- This is presentation only. Preserve topic IDs/order, server-derived status, explicit Tutor/Admin release, revisitable completed topics, student progress, and Final Boss gate. Do not add fake topic content or new backend/database fields to enrich the cards.


## 2026-12-17 — Student child-first adventure experience

- Student Home and Quest Map should feel like a welcoming coding adventure for early-primary learners, not an administrative course dashboard.
- Use short, encouraging Indonesian copy, one clear next action, large touch-friendly controls, distinct decorative SVG artwork for each of the 16 topic cards, and clear server-derived states.
- Quest Map removes duplicated module overview content. The module selector remains available only when more than one enrollment exists; paused-module behavior and server-owned access rules remain intact.
- The current mission is visually emphasized. Completed topics remain revisitable; locked topics remain non-interactive; Final Boss remains server-gated.
- Do not invent topic descriptions or change curriculum content. Topic artwork is decorative and mapped by the existing 1–16 display order.
- Preserve Light/Dark mode, brand, semantic color tokens, focus visibility, 48px touch targets, and reduced-motion support.
- This is a presentation-only change: no API, server data contract, database, Auth, role, permission, progress, or deployment configuration changes.


## 2026-12-17 — Quest Map visual refinement

- Remove repeated module names from every topic card; the active module is already identified in the progress panel.
- Use the section heading "Jelajahi Semua Misi" and a short instruction instead of repeating the module title and mission count.
- Keep the card hierarchy focused on mission number, server-derived state, topic title, and one clear action.
- Preserve all existing navigation, status, progress, module-selection, and Final Boss rules.


## 2026-12-18 — Owner-approved shared progress, star, and logout rules

- All progress bars use lime green `#B7E432` in both Light and Dark Mode. Use a darker lime outline `#6B8E0B` to distinguish the fill from the track.
- Stars use yellow fill `#FACC15` and a gold outline (`#A16207` Light / `#D4A017` Dark); empty stars retain the outline.
- Exit/Logout/Keluar controls use danger red in both modes, including their icons and labels.
- Collapsed desktop sidebars show icons only; keep accessible names and tooltips. This includes the logout control. Expanding restores labels. Tablet/mobile compact navigation remains unchanged.
- This rule supersedes earlier conflicting progress/star accent notes while leaving the Light Blue / Dark Violet primary colors intact.


## 15. Certificate tier presentation — 2026-12-31

- Certificate titles and visible tier labels are English: **Certificate of Excellence / Excellent**, **Certificate of Achievement / Achievement**, **Certificate of Completion / Completion**, and **Certificate of Participation / Participation**.
- The internal tier key remains unchanged: `excellent`, `achievement`, `completion`, and `participant`. In particular, the database/query value `participant` must never be renamed to `participation`.
- Certificate-only print accents harmonize with Bits2Bytes navy `#102B55`: Excellent uses warm gold/amber with a restrained double-corner seal; Achievement uses Bits2Bytes lime/emerald with a geometric ribbon treatment; Completion uses teal with a milestone-style double frame; Participation uses soft steel/slate with minimal dashed geometry.
- Use `print-color-adjust: exact`; preserve high contrast and restrained A4 landscape print density. Completion certificates do not display a numeric score.
- Signature artwork is optional. When present, contain it proportionally above the signature line. The printed signer fallback is **Dwi Santoso S.T.**, sublabel **Tim Akademik Bits2Bytes**; a stored issuer name remains authoritative when present.
