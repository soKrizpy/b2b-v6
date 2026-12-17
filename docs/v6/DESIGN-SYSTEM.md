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
| Sukses | `--v6-color-success`, `--v6-color-on-success`, `--v6-color-success-soft`, `--v6-color-success-border`, `--v6-color-success-text` | Pencapaian dan misi yang sudah tuntas |
| Semangat | `--v6-color-encourage`, `--v6-color-on-encourage`, `--v6-color-encourage-soft`, `--v6-color-encourage-border`, `--v6-color-encourage-text` | Pengingat lembut dan umpan balik jawaban yang belum tepat |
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
2. **Gunakan `tone="encourage"` untuk kesalahan belajar**: hindari warna merah menyala dan kalimat menghakimi di ruang belajar siswa.
3. **Pastikan fokus keyboard selalu terlihat**: jangan hapus `:focus-visible` pada elemen interaktif.
4. **Halaman pratinjau `/dev/v6-ui`**: hanya untuk lingkungan development dan otomatis memanggil `notFound()` (HTTP 404) saat `process.env.NODE_ENV === "production"`.
5. **Karakter avatar**: hanya gunakan 6 karakter dasar yang tersedia di `AvatarSvg` (tanpa karakter peliharaan).


## 5. Approved workspace appearance palette (2026-12-14)

The production workspace supports exactly two modes via `html[data-theme]` and `html[data-mode]`. The mode selector persists `bits2bytes-mode=light|dark`; gemstone themes are not selectable.

| Token | Light | Dark |
|---|---|---|
| Canvas | `#F6F8F5` | `#070A09` |
| Sidebar | `#FFFFFF` | `#0C1211` |
| Surface | `#FFFFFF` | `#10161A` |
| Input / muted surface | `#EEF3EC` | `#161E1C` |
| Primary | `#1677E8` (Blue) | `#B7E432` (Lime) |
| On Primary | `#FFFFFF` | `#0A0F0C` |
| Secondary | `#087F78` (Teal) | `#31D3C4` (Teal) |
| Tertiary / achievement | `#A77B13` (Gold) | `#DEBA4A` (Gold) |
| Text | `#18211D` | `#F5F7F6` |
| Secondary text | `#66736C` | `#C3CFE9` |
| Muted text | `#929D96` | `#9AA7A2` |
| Border | `#DCE4DE` | `rgba(195,207,233,.16)` |

Rules:
- Light is Blue-primary, fresh, and playful. Dark is Lime-primary, graphite, and premium.
- Teal is reserved for secondary information/actions; Gold is reserved for achievement/tertiary semantics.
- All role workspaces consume semantic palette tokens; do not hardcode role-specific accent colors.
- Student hero, progress fill, and primary CTA follow the active mode's semantic Primary/On-Primary pair. Hero content remains readable on the neutral Surface.
- Keep geometry, navigation, role permissions, learning logic, and data unchanged when adjusting palette tokens.


## 6. Student hero-specific visual contract (approved 2026-12-17)

The Student dashboard hero has an explicit component-level palette. This is the current approved direction and overrides any older Student-hero palette descriptions in this document or other handoff notes.

| Element | Light Mode | Dark Mode |
|---|---|---|
| Hero fill | Blue (`#3B82F6`) | Violet gradient (`#7C3AED` → `#6D28D9` → `#5B21B6`) |
| Hero copy | White (`#FFFFFF`) | White (`#FFFFFF`) |
| Progress panel | Translucent light-blue/white treatment with readable copy | Translucent dark-violet treatment with readable white copy |
| Progress track | Subtle translucent track | Subtle translucent violet/white track |
| Progress fill | High-contrast light accent | Light lime accent (small progress-only accent; not a hero background) |
| Primary CTA | White surface with blue text | White surface with violet text |

Rules:
- **Never use Lime as the Dark Mode Student hero background.** The approved Dark Mode hero is violet/purple.
- The hero title, description, progress labels, and percentage must remain clearly readable in both modes, including at 0% progress.
- Keep the progress panel visually coordinated with the hero; preserve sufficient contrast and avoid opaque, unrelated card styling.
- The Student hero intentionally differs from the general semantic Primary token palette. The global Dark Mode Primary token may remain Lime for other components, but it must not override the Student hero's violet fill.
- Do not restore the removed fallback hero actions “Lanjutkan Petualangan” or “Mulai Petualangan” when there is no joinable class. “Masuk Kelas” and “Lihat Misi” remain conditional on a joinable class.
- Any future palette change requires explicit owner approval and must update this section and the README in the same change.
- The gemstone selector is retired; theme selection remains Light/Dark only.
