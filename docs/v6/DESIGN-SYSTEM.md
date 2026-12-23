# Sistem Desain Bits2Bytes v6

Dokumen ini menjelaskan token tampilan, komponen dasar, dan aturan pemakaian antarmuka Bits2Bytes v6.

## 1. Prinsip Utama

- **Kontras teks minimal 4.5:1** pada mode terang (`light`) maupun mode gelap (`dark`).
- **Area sentuh minimal 48 x 48 px** untuk seluruh tombol dan kontrol interaktif.
- **Satu keluarga font Google Fonts**: `Nunito` (`font-display: swap`) dengan fallback sistem (`ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`).
- **Sudut membulat 16–24 px** dengan bayangan lembut agar terasa ramah untuk anak.
- **Umpan balik positif**: jawaban yang belum tepat **tidak** memakai merah menyala; gunakan warna semangat (`encourage`) dan pesan yang menyemangati.
- **Transisi singkat & aksesibel**: hanya memakai transisi CSS ringan dan menghormati `prefers-reduced-motion: reduce`.
- **Aset ringan**: ikon dan avatar memakai SVG inline (tanpa gambar besar dan tanpa karakter peliharaan).

## 2. Daftar Token (`src/styles/v6-tokens.css`)

Mode tema dikendalikan lewat atribut `data-theme` pada elemen `html` (`html[data-theme="light"]` dan `html[data-theme="dark"]`).

### Warna

| Kategori | Token | Kegunaan |
|---|---|---|
| Utama | `--v6-color-primary`, `--v6-color-primary-hover`, `--v6-color-primary-active`, `--v6-color-on-primary`, `--v6-color-primary-soft`, `--v6-color-primary-text` | Aksi utama, tautan fokus, sorotan aktif |
| Sekunder | `--v6-color-secondary`, `--v6-color-secondary-hover`, `--v6-color-secondary-active`, `--v6-color-on-secondary`, `--v6-color-secondary-soft`, `--v6-color-secondary-text` | Aksi pendamping dan variasi progres |
| Netral | `--v6-color-bg`, `--v6-color-surface`, `--v6-color-surface-muted`, `--v6-color-text`, `--v6-color-text-muted`, `--v6-color-border`, `--v6-color-border-strong`, `--v6-color-focus-ring` | Latar halaman, kartu, teks, garis batas, fokus keyboard |
| Sukses | `--v6-color-success`, `--v6-color-on-success`, `--v6-color-success-soft`, `--v6-color-success-border`, `--v6-color-success-text` | Pencapaian dan misi yang sudah tuntas; ungu lembut pada Dark Mode agar tidak bercampur dengan aksen lime brand |
| Semangat | `--v6-color-encourage`, `--v6-color-on-encourage`, `--v6-color-encourage-soft`, `--v6-color-encourage-border`, `--v6-color-encourage-text` | Pengingat lembut dan umpan balik jawaban yang belum tepat; bukan error akses/sistem |
| Peringatan | `--v6-color-warning`, `--v6-color-warning-soft`, `--v6-color-warning-border`, `--v6-color-warning-text` | Kondisi yang perlu perhatian, tetapi bukan kegagalan/penolakan |
| Bahaya/Error | `--v6-color-danger`, `--v6-color-danger-soft`, `--v6-color-danger-border`, `--v6-color-danger-text` | Error sistem, aksi berisiko, dan penolakan akses |
| Bintang | `--v6-color-star-filled`, `--v6-color-star-empty` | Warna ikon bintang penilaian |

### Tipografi, Jarak, Radius, dan Bayangan

- **Font & ukuran**: `--v6-font-sans`, `--v6-text-xs` (`0.75rem`) hingga `--v6-text-2xl` (`1.75rem`), `--v6-leading-tight`, `--v6-leading-normal`, `--v6-leading-relaxed`.
- **Jarak & sentuh**: `--v6-space-1` (`0.25rem`) hingga `--v6-space-10` (`2.5rem`), `--v6-touch-min` (`48px`).
- **Radius**: `--v6-radius-sm` / `--v6-radius-md` (`16px`), `--v6-radius-lg` (`20px`), `--v6-radius-xl` (`24px`), `--v6-radius-pill` (`9999px`).
- **Bayangan**: `--v6-shadow-sm`, `--v6-shadow-md`, `--v6-shadow-lg`.
- **Transisi**: `--v6-transition-fast` (`150ms`), `--v6-transition-base` (`220ms`), dinonaktifkan otomatis saat `prefers-reduced-motion: reduce`.

## 3. Komponen Dasar (`src/components/ui/`)

| Komponen | Kegunaan | Props Utama |
|---|---|---|
| `Button` | Tombol interaktif minimal 48x48 px | `variant` (`"primary" \| "secondary" \| "ghost"`), `size` (`"md" \| "lg"`), `fullWidth`, `loading`, `disabled` |
| `Card` | Kontainer konten membulat | `as` (`"section" \| "article" \| "div"`), `tone` (`"default" \| "muted" \| "highlight" \| "encourage"`), `padding` (`"sm" \| "md" \| "lg"`), `interactive` |
| `Badge` | Lencana pencapaian atau status | `tone` (`"primary" \| "secondary" \| "success" \| "encourage" \| "neutral"`), `icon` |
| `ProgressBar` | Indikator progres aksesibel (`role="progressbar"`) | `value`, `max` (default `100`), `label`, `showValueText`, `tone` |
| `StarRating` | Penilaian bintang dengan dukungan screen reader | `value` (`number \| null \| undefined`), `max` (default `5`), `label`, `emptyText` (default `"Belum dinilai"`) |
| `EmptyState` | Tampilan ramah saat data masih kosong | `title`, `description`, `icon`, `action`, `tone` (`"neutral" \| "encourage"`) |
| `AvatarSvg` | Avatar SVG inline dengan 6 karakter dasar & 6 warna | `character` (`"robot" \| "astronot" \| "penjelajah" \| "ilmuwan" \| "seniman" \| "pembangun"`), `color` (`"biru" \| "toska" \| "ungu" \| "kuning" \| "hijau" \| "karang"`), `size`, `label` |

## 4. Aturan Pemakaian

1. **Jangan tampilkan angka `0` untuk nilai bintang kosong**: komponen `StarRating` otomatis menampilkan `"Belum dinilai"` saat `value` bernilai `null`, `undefined`, atau `<= 0`.
2. **Gunakan `tone="encourage"` hanya untuk umpan balik belajar**: jawaban yang belum tepat tidak memakai warna error.
3. **Gunakan token `warning` dan `danger` sesuai semantik**: jangan memakai warna Encourage untuk error sistem atau penolakan akses.
4. **Pastikan fokus keyboard selalu terlihat**: jangan hapus `:focus-visible` pada elemen interaktif.
5. **Halaman pratinjau `/dev/v6-ui`**: hanya untuk lingkungan development dan otomatis memanggil `notFound()` (HTTP 404) saat `process.env.NODE_ENV === "production"`.
6. **Karakter avatar**: hanya gunakan 6 karakter dasar yang tersedia di `AvatarSvg` (tanpa karakter peliharaan).


## 5. Approved workspace appearance palette (updated 2026-12-17)

The production workspace supports exactly two modes via `html[data-theme]` and `html[data-mode]`. The mode selector persists `bits2bytes-mode=light|dark`; gemstone themes are retired. In Dark Mode, success, completed-state, and rating colors use violet semantic tokens; lime is reserved for small brand accents and must not be reused as a general success/progress color.

| Token | Light | Dark |
|---|---|---|
| Canvas | `#F6F8F5` | `#120E1F` |
| Sidebar | `#FFFFFF` | `#171128` |
| Surface | `#FFFFFF` | `#1B1530` |
| Input / muted surface | `#EEF3EC` | `#29213F` |
| Primary | `#1677E8` (Blue) | `#A78BFA` (Violet) |
| On Primary | `#FFFFFF` | `#171022` |
| Secondary | `#087F78` (Teal) | `#C4A5FD` (Lavender) |
| Tertiary | `#A77B13` (Gold) | `#DEBA4A` (Gold) |
| Text | `#18211D` | `#F7F3FF` |
| Secondary text | `#66736C` | `#D0C5E5` |
| Muted text | `#5E6B64` | `#B9ACD0` |
| Border | `#DCE4DE` | `rgba(196,165,253,.20)` |

### Lime accent — limited use

| Token | Light | Dark |
|---|---|---|
| Accent swatch | `#B7E432` | `#B7E432` |
| Progress / icon accent | `#6B8E0B` | `#C4B5FD` |
| Soft surface | `#F2F8D8` | `rgba(167,139,250,.16)` |
| Accent text | `#49610B` | `#D8C2FF` |

Rules:
- Light Mode is Blue-led; Dark Mode is Violet-led. Violet, not Lime, is the Dark Mode primary for buttons, active navigation, links, and focus accents.
- Lime remains the Bits2Bytes wordmark numeral and the mandatory fill for every progress bar in both modes. Use `#B7E432` for progress fill with a `#6B8E0B` outline; this rule applies to the Student hero and all shared/specialized progress indicators.
- Filled stars use yellow `#FACC15` with a gold outline (`#A16207` Light, `#D4A017` Dark); empty stars keep the gold outline.
- Logout/Exit/Keluar actions always use danger red, including icon and text, in both modes.
- Do not use Lime for page backgrounds, large cards, hero backgrounds, large primary buttons, long text, or the overall Dark Mode primary palette. Keep all progress labels at WCAG AA text contrast and progress boundaries visually distinguishable.
- Success keeps clear semantics: Light Mode may use its accessible lime-tinted surface; Dark Mode uses a violet-tinted surface with high-contrast text/icon. Do not recolor warnings or errors as success.
- Keep the two semantic CSS token layers synchronized: `src/app/globals.css` and `src/styles/v6-tokens.css`.
- Preserve geometry, navigation, role permissions, learning logic, and data when adjusting palette tokens.

## 6. Student hero-specific visual contract (approved 2026-12-17)

The Student dashboard hero has an explicit component-level palette. This overrides older Student-hero palette descriptions in historical docs.

| Element | Light Mode | Dark Mode |
|---|---|---|
| Hero fill | Blue (`#3B82F6`) | Violet gradient (`#7C3AED` → `#6D28D9` → `#5B21B6`) |
| Hero copy | White (`#FFFFFF`) | White (`#FFFFFF`) |
| Progress panel | Translucent blue/white treatment with readable copy | Translucent dark-violet treatment with readable white copy |
| Progress track | Subtle translucent track | Subtle translucent violet/white track |
| Progress fill | Lime (`#B7E432`) with darker lime outline (`#6B8E0B`) | Lime (`#B7E432`) with darker lime outline (`#6B8E0B`) |
| Primary CTA | White surface with blue text | White surface with violet text |

Rules:
- Never use Lime as the Student hero background. The approved Dark Mode hero is violet/purple.
- Hero title, description, progress labels, and percentage remain readable in both modes, including at 0% progress.
- Keep the progress panel coordinated with the hero and preserve sufficient contrast.
- Do not restore “Lanjutkan Petualangan” or “Mulai Petualangan” when there is no joinable class. “Masuk Kelas” and “Lihat Misi” remain conditional on a joinable class.
- Any future palette change requires explicit owner approval and must update this section and README in the same change.
- The gemstone selector is retired; theme selection remains Light/Dark only.


## 2026-12-17 — Brand variants, collapsible sidebar, and clean Student progress panel

- Wordmark numeral `2` stays lime in both appearance modes: use a darker accessible lime on Light surfaces and bright lime (`#B7E432`) on Dark surfaces.
- Use the supplied `/logo/b2b-green-128.webp` logo mark in Light Mode and `/logo/b2b-white-128.webp` in Dark Mode. Keep both variants paired with the lowercase `bits2bytes` wordmark.
- Admin, Tutor, and Student desktop sidebars can collapse to an icon-only rail and expand again. Persist each workspace preference independently in local storage under `bits2bytes-sidebar-admin`, `bits2bytes-sidebar-tutor`, or `bits2bytes-sidebar-student`; keep accessible labels/tooltips and keyboard focus. Compact mobile navigation remains unchanged and does not expose the desktop collapse control.
- Student dashboard `Progres petualangan` panel has no visible outline in either mode. Keep its translucent surface, readable text, and progress indicator; do not add a border back through mode-specific overrides.
- UI-only change: do not alter navigation destinations, role permissions, lesson progression, data, Auth/MPIN, or Supabase.


## 5. Brand and responsive workspace navigation
- Light mode: use the green logo asset; the `bits` and `bytes` wordmark letters are navy (`#142B4F`) and numeral `2` is lime (`#84CC16`).
- Dark mode: use the green logo asset variant as requested for the current Preview brand treatment; keep the wordmark light and numeral `2` lime.
- Placeholders use a softer muted tone (`#667085` Light / `#9B8FB3` Dark) while entered values retain normal text contrast.
- The inactive logo asset must always be hidden; never render both logo variants visibly.
- Manual sidebar collapse is laptop/desktop-only (viewport width >= 1024px).
- Tablet widths (761–1023px) automatically use a compact icon-only sidebar. Mobile widths use the existing compact mobile navigation.
- Do not apply or restore a persisted collapsed state below 1024px.


## 2026-12-18 — Owner-approved shared accent override

- All progress fills are lime `#B7E432` in Light and Dark Mode, with a `#6B8E0B` outline. This includes hero, shared ProgressBar, Quest Map, Lesson Workspace, Tutor preview, module enrollment, and Parent Hub bars.
- Rating stars are yellow `#FACC15` with a gold outline (`#A16207` Light / `#D4A017` Dark). Empty stars retain the gold outline.
- Exit/Logout/Keluar controls are red in all workspaces and modes.
- A manually collapsed desktop sidebar is icon-only, including its logout control; accessible names and hover tooltips remain intact. Expanded sidebar labels remain visible. Existing tablet/mobile compact navigation is unchanged.
- This is the current owner-approved rule and supersedes the previous Dark Mode violet progress/star notes.


## Dark Mode login action — 2026-12-18
- Primary login buttons for Student and Tutor/Admin use the same Dark Mode Student hero gradient: `#7C3AED → #6D28D9 → #5B21B6`.
- Keep the label white; hover/active states remain within the same violet family. Light Mode and secondary actions are unchanged.


## 2026-12-18 — Centered login brand header
- Student and Tutor/Admin login share one centered identity block above the login card: theme-aware logo mark, lowercase `bits2bytes` wordmark with lime numeral `2`, and the tagline “Belajar · Praktik · Berkarya”.
- Keep the appearance switcher at the upper-right. Desktop retains the existing decorative learning illustration beside the centered login column; mobile presents the brand and card in one readable vertical flow.
- Light Mode and Dark Mode both use the green logo asset variant; Dark Mode wordmark text remains light. The Light Mode wordmark letters `bits` and `bytes` are navy (`#142B4F`) and the numeral `2` is lime (`#84CC16`). The login card remains the primary focus with a 24–28px brand-to-card gap.
- Presentation and regression tests only. Student and Tutor/Admin login forms, role tabs, validation, MPIN/password handling, and authentication behavior are unchanged.


## 2026-12-19 — Admin responsive navigation contract
- Desktop (>1023px): retain the full Admin sidebar with five labeled destinations and a desktop logout control. The manual collapse toggle remains desktop-only.
- Tablet (761–1023px): retain the compact icon-only sidebar rail.
- Mobile (<=760px): render a fixed bottom bar with six equal touch targets: five existing Admin destinations plus icon-only Keluar. Each target must be at least 48x48px; labels remain readable, and icons sit above labels.
- The bottom bar must account for env(safe-area-inset-bottom), and Admin page content must reserve enough bottom padding to remain unobscured.
- Render exactly one logout control in the DOM across all breakpoints. Keep Tutor and Student responsive navigation unchanged.
- Admin brand asset: green logo in Light Mode and white logo in Dark Mode.


## Admin Schedule calendar accents — 2026-12-20

The Admin monthly calendar uses a restrained semantic accent layer on top of the approved workspace palette. It does not change global Light/Dark tokens or other workspaces.

| Calendar element | Light Mode | Dark Mode |
|---|---|---|
| Today / selected date / focus | Blue #1677E8 with soft blue surface | Violet #A78BFA with translucent violet surface |
| Scheduled date | Neutral surface with a small Teal dot + count | Neutral surface with a small Teal dot + count |
| Selected / today | Blue border and soft Blue selected surface | Violet border and soft Violet selected surface |
| Overdue attention | Amber #92400E on soft amber | Amber #FBBF24 on translucent amber |
| Completed / neutral | Slate #64748B on soft slate | Muted lavender-slate #C2B8D6 on translucent neutral |
| Cancelled / attention | Coral-red #B91C1C on soft coral | Coral #FB7185 on translucent coral |

Use a small Teal dot beside the class count. Differentiate scheduled dates by density: 1 class = Blue tint, 2 classes = Teal tint, 3+ classes = Violet tint, each with a subtle gradient and inset accent edge. Ordinary dates stay neutral; selected/today states retain priority over density colors. Dark Mode uses deeper luminous variants. Use a slim event-card edge and a labeled status chip together; do not communicate status through color alone. Keep calendar geometry, schedule behavior, global theme tokens, and non-calendar pages unchanged.


## Sidebar Workspace — standar desktop/tablet (2026-12-21)

Berlaku sama untuk Admin, Tutor, dan Student pada lebar layar mulai 761px:
- Sidebar memakai permukaan solid sesuai token `--palette-sidebar`; tanpa blur/glassmorphism.
- Item navigasi setinggi 58px, ikon 22px di kiri, label 13px bold di kanan, jarak 12px, radius 12px. Deskripsi tidak ditampilkan.
- Ikon default transparan tanpa tile terpisah. Item aktif memakai `--palette-primary-soft`; teks dan ikon aktif memakai `--palette-primary-text` agar kontras tetap terjaga.
- Hover memakai campuran primary 7% pada warna sidebar dan border primary 24%; fokus keyboard memakai outline primary 2px.
- Logout selalu memakai token danger. Sidebar collapse desktop tetap icon-only; ikon dan tooltip/accessible label tetap tersedia.
- Light tetap biru-led dan Dark tetap violet-led. Lime bukan warna navigasi.
- Navbar bawah mobile (<=760px) merupakan komponen terpisah dan tidak mengikuti susunan horizontal desktop.



## 2026-12-22 — Student Lesson semantic color map

Student Lesson Workspace cards use **clearly visible semantic color surfaces**, not barely tinted gradients. The top edge, icon, kicker, border, and card surface share the activity's color family. The editor itself stays neutral for code readability.

| Activity | Light accent | Dark accent |
|---|---|---|
| Brief / Materi | Blue #2563EB | Blue #60A5FA |
| Code example | Indigo #4F46E5 | Periwinkle #A5B4FC |
| Praktik | Green #16A34A | Green #4ADE80 |
| Coba Dulu! | Orange #F97316 | Orange #FB923C |
| Cek Pemahaman | Purple #9333EA | Lavender #C084FC |
| Refleksi | Teal #0D9488 | Teal #2DD4BF |
| Challenge | Rose #E11D48 | Rose #FB7185 |
| Kirim tugas | Blue #2563EB | Blue #60A5FA |

Implementation rules:
- Stage cards use a 9px semantic top edge and a visibly tinted surface (26% Light / 24% Dark color mix).
- Learning nodes use a 7px semantic top edge and a visibly tinted surface (22% Light / 22% Dark color mix).
- Coba Dulu! uses vivid orange, never mustard/brown. Its learning stage and progress behavior remain unchanged.
- Color is supplementary: preserve readable text contrast, labels/icons, focus states, and status semantics.
- Keep the Scratch/code editor neutral/dark; do not tint source-code panels.
- This is presentation-only. Do not change authored lesson content, progression, permissions, Auth/MPIN, database, or Supabase.
- Global Light remains blue-led and Dark remains purple-led; this local palette does not change the global theme.
