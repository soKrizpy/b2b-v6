# Bits2Bytes v6 — Performa, Aksesibilitas, dan Pengujian E2E

Dokumen ini mencatat pengukuran performa, audit aksesibilitas, pengurangan log produksi, serta konfigurasi Playwright E2E untuk rilis v6.

## 1. Ringkasan Optimasi Utama

5. **Student home menghindari pembacaan progres ganda**:
   - `/student` hanya mengambil identitas modul aktif melalui `getActiveStudentModule` (enrollment + status modul).
   - Rincian progres topik tetap dimuat satu kali oleh `getBeginToScratchTopicList`; halaman beranda tidak lagi memuat seluruh graf progres lewat `getStudentEnrolledModules` sebelum memuat rincian yang sama lagi.
   - Jalur `getStudentEnrolledModules` tetap tersedia untuk halaman yang memang membutuhkan daftar semua modul beserta status tiap topik.
   - Tidak mengubah aturan akses, status topik, perhitungan progres, atau data Supabase.

1. **Self-host font melalui `next/font/local`**:
   - Memuat font `Nunito` secara lokal dari `src/app/fonts/nunito-latin.woff2` (`500 800`, `display: "swap"`, variabel `--v6-font-nunito`) di `src/app/layout.tsx`, sehingga proses build tidak bergantung pada koneksi eksternal ke Google Fonts.
   - Menghapus `@import url("https://fonts.googleapis.com/...")` yang bersifat render-blocking dari `src/styles/v6-tokens.css`.
2. **Menghapus impor CSS duplikat**:
   - Menghapus impor ulang `src/styles/v6-tokens.css` di `src/app/login-tabs.tsx`, `src/app/akses-ditolak/page.tsx`, dan `src/app/dev/v6-ui/page.tsx` karena `src/app/globals.css` sudah mengimpornya secara global melalui `RootLayout`.
3. **Aksesibilitas keyboard & kontras**:
   - Menambahkan skip link `"Lewati ke konten utama"` (`.v6-skip-link`) yang terhubung ke `#main-content` pada `LoginTabs`, `/akses-ditolak`, `StudentShell`, `TutorShell`, dan `AdminShell`.
   - Menambahkan navigasi tombol panah kiri/kanan (`ArrowLeft` / `ArrowRight`) pada tab masuk (`Siswa` / `Tutor`) sesuai pola ARIA `tablist`.
   - Memastikan outline `:focus-visible` yang jelas di seluruh elemen interaktif dan memperkeras fallback warna teks sekunder (`--text-subtle: #526075`) agar kontras tetap aman sebelum hidrasi tema.
4. **Menonaktifkan log performa di produksi**:
   - Menambahkan helper `src/lib/perf-log.ts` (`isPerfLoggingEnabled` / `logPerf`) yang mematikan `console.info` (`b2b_perf` / `[b2b-perf]`) saat `NODE_ENV === "production"` sementara `console.error` tetap aktif.

---

### Konfigurasi Kunci Server Supabase\n- `SUPABASE_SECRET_KEY` adalah kunci server yang diprioritaskan oleh `createSupabaseAdminClient`; `SUPABASE_SERVICE_ROLE_KEY` tetap didukung sebagai fallback untuk environment lama.\n- Jika kedua variabel tersedia selama transisi, kunci modern dipilih secara deterministik. Jangan menyalin nilai secret ke log, dokumentasi, atau source control.\n\n## 2. Pengukuran Lighthouse (Mobile Throttling) — Sebelum vs Sesudah

Pengukuran dijalankan terhadap build produksi lokal (`next build` + `next start`, viewport mobile Lighthouse default):

| Rute | Metrik | Sebelum | Sesudah | Target |
| --- | --- | --- | --- | --- |
| `/` | Performance Score | 88 | 86 | — |
| `/` | Accessibility Score | 100 | 100 | 100 |
| `/` | LCP | 1.541 ms (1,54 s) | 1.082 ms (1,08 s) | < 2,5 s |
| `/` | FCP | 1.541 ms | 1.082 ms | — |
| `/` | TBT | 479 ms | 571 ms | — |
| `/` | CLS | 0,012 | 0,000 | < 0,1 |
| `/` | Render-blocking requests | 3 request (termasuk Google Fonts 765 ms + CSS duplikat 163 ms) | 2 chunk CSS lokal Next.js | 0 CSS eksternal |
| `/akses-ditolak` | Performance Score | 93 | 87 | — |
| `/akses-ditolak` | Accessibility Score | 100 | 100 | 100 |
| `/akses-ditolak` | LCP | 1.524 ms (1,52 s) | 1.070 ms (1,07 s) | < 2,5 s |
| `/akses-ditolak` | FCP | 1.524 ms | 1.070 ms | — |
| `/akses-ditolak` | TBT | 311 ms | 510 ms | — |
| `/akses-ditolak` | CLS | 0,007 | 0,000 | < 0,1 |

### Catatan Rute Terproteksi (`/student`, `/student/lessons`, `/tutor`, `/admin`)
- Di sandbox tanpa environment Supabase (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`), SSR pada rute terproteksi tidak dapat terhubung ke database sehingga pengukuran LCP halaman terproteksi penuh perlu dijalankan terhadap deployment Preview atau runner CI yang memiliki environment Supabase.
- Halaman `/`, `/student/lessons`, `/student`, `/tutor`, dan `/admin` memakai arsitektur CSS/font yang sama (`RootLayout` dengan `next/font/local` + satu bundle `globals.css`), sehingga penghapusan render-blocking Google Fonts CSS (765 ms) dan CSS duplikat berlaku langsung di seluruh rute tersebut.

---

## 3. Audit Aksesibilitas (`axe-core`)

`axe-core` v4.10.2 dijalankan dengan viewport mobile (`390x844`) setelah optimasi pada rute yang dapat diakses tanpa sesi login:

| Rute | Pelanggaran `critical` / `serious` | Total Pelanggaran |
| --- | --- | --- |
| `/` | 0 | 0 |
| `/?tab=staff` | 0 | 0 |
| `/akses-ditolak` | 0 | 0 |
| `/share/monthly/invalid-token` | 0 | 0 |
| `/verify/certificate/invalid-token` | 0 | 0 |

---

## 4. Playwright E2E & CI Pull Request

- Konfigurasi: `playwright.config.ts`
- Spesifikasi uji: `tests/e2e/core-learning-flow.spec.ts`
- Script npm: `npm run test:e2e`
- Cakupan uji:
  1. **Aksesibilitas keyboard & halaman publik**: skip link (`Lewati ke konten utama`), perpindahan tab ARIA (`ArrowRight` / `ArrowLeft`), dan `/akses-ditolak`.
  2. **Alur inti pembelajaran**: login siswa → buka `/student/lessons` → selesaikan tahap topik (`Brief` sampai `Kirim tugas`) → kirim tugas utama → login tutor & kirim laporan evaluasi/review → login siswa & kerjakan kuis → login admin untuk memeriksa ringkasan progres (`/admin`, `/admin/students`, `/admin/operations/reports`).
- Workflow CI: Job `e2e` pada `.github/workflows/ci.yml` berjalan pada pull request dan push ke branch `preview`.
- Pemeriksaan aksesibilitas halaman publik tidak memerlukan akun uji maupun konfigurasi Supabase aktif; form login tetap dirender. Selector harus mengikuti accessible label aktual pada komponen (`MPIN (6 digit angka)`).
- Alur inti terautentikasi penuh memerlukan variabel environment / GitHub Secrets berikut (tanpa menyimpan nilai apa pun di repositori):
  - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_SECRET_KEY`
  - `MPIN_KEK_ACTIVE_KEY_ID`, `MPIN_KEK_KEYRING`, `MPIN_V5_LOGIN_ENABLED`, `MPIN_V5_ADMIN_ENABLED`
  - `INVOICE_SHARE_SECRET`, `LESSON_ENGINE_OPERATIONAL_TABLES_ENABLED`
  - `E2E_BASE_URL` (opsional, jika menguji URL Preview)
  - `E2E_STUDENT_PHONE`, `E2E_STUDENT_MPIN`, `E2E_TUTOR_EMAIL`, `E2E_TUTOR_PASSWORD`, `E2E_ADMIN_EMAIL`, `E2E_ADMIN_PASSWORD`


## 5. Parent Hub authenticated E2E coverage

- The authenticated core-learning Playwright flow must verify that a successfully submitted Tutor session report appears at `/student/parent-hub`, including the Tutor's Note.
- The test must submit the report (not silently skip submission when the button is disabled) before asserting Parent Hub visibility.
- Stage 3 isolated reports store `topic_id`; do not query denormalized `topic` or `session_date` columns from `stage3_test_session_reports`. Resolve the title with the `topics(title)` foreign-key relation and display the submitted timestamp from `submitted_at`.
- Keep the operational `session_reports` select contract separate. Do not change schema or migrate production data to fix a read-query mismatch.


## 6. Student home active-module query optimization — 2026-12-14

- The Student home route now resolves only the active enrollment/module first, rather than loading every assigned module and all progress groups before loading active-module details again.
- Detailed progress for the active module is loaded once through the existing topic-list path.
- Keep the all-enrolled-modules helper for views that explicitly need every assigned module and each module's progress.
- This is a query-work reduction, not a claim of a specific millisecond improvement. Record new timing numbers only from a measured trace with the route, commit, and deployment identified.
- No authentication, authorization, progress calculation, schedule, or Supabase data contract was changed by this optimization.


## Parent Hub responsive rendering — 2026-12-18

- Mobile topic summaries use a two-column metadata grid with the project status on its own full-width row. This improves scanability without adding client-side state, dependencies, images, or network requests.
- Desktop topic-card composition remains unchanged. Existing authenticated E2E screenshot capture and horizontal-overflow checks cover 1280px and 390px viewports; a focused assertion protects the mobile grid structure.
- No measured performance gain is claimed; this is a CSS-only layout refinement.


## 2026-12-18 — Tutor/Admin responsive topbar consistency
- Tutor and Admin move the existing ThemeSwitcher into the existing topbar tools slot and reuse the same short learning tagline as Student.
- This is a small DOM/CSS presentation change: no new client provider, state, dependency, image, request, or data query. No measured performance gain is claimed.
- Authenticated E2E checks brand, tagline, and appearance-control visibility at 390px and 1280px, alongside the existing responsive screenshots and overflow assertions.


## 2026-12-18 — Global reduced-motion coverage
- A final global `prefers-reduced-motion: reduce` rule now applies to elements and pseudo-elements regardless of Light/Dark appearance mode.
- The rule reduces animation and transition duration, clears their delays, and disables smooth scrolling when the operating system requests reduced motion.
- CSS-only: no JavaScript, dependency, image, network request, or database change. No performance gain is claimed.
- A unit regression test protects the global rule and its coverage.


## 2026-12-18 — Login mascot idle behavior

- Mascot remains in `idle.webp` on initial page load, field focus, and browser autofill.
- `typing.webp` and `cover-eyes.webp` are triggered by deliberate keyboard input in the identity and password/MPIN fields, respectively; eye hold continues to use `peek.webp`.
- This is presentation-only. Login values, form submission, password visibility, authentication, and session behavior are unchanged.
- No new dependencies, images, network requests, timers, or background work are introduced.


## 2026-12-19 — Login mascot image decode and transition

- The decorative login mascot pre-decodes its four existing WebP poses only when the desktop artwork breakpoint (900px and wider) is active; the idle image remains the initial high-priority asset.
- Pose changes wait for the target image to load/decode before revealing a second image layer. A fixed 837:566 frame prevents image intrinsic dimensions from shifting layout; a short 180ms opacity crossfade replaces the abrupt source swap.
- `prefers-reduced-motion: reduce` bypasses the crossfade. Mobile behavior remains unchanged; the desktop-only artwork is not newly exposed on small screens.
- This is a decode/visual-continuity optimization, not a measured performance claim. No Lighthouse, FPS, or CLS result is asserted without a fresh trace.
- No new dependency, image asset, endpoint, timer, backend request, Auth/MPIN behavior, or data contract is introduced.


### 2026-12-19 — Authenticated cross-role E2E timeout and trace privacy

- The Joni → Admin → Tutor → Joni → Admin scenario reached its final Admin report page but was marked flaky because the suite-wide 60-second timeout was too close to the scenario's observed 51.5-second retry duration.
- Set a 120-second timeout only on this authenticated scenario. Other tests retain the 60-second suite default; assertions and workflow coverage are unchanged.
- Isolate this scenario in the `chromium-authenticated` Playwright project with tracing disabled because trace action parameters can retain values passed to `locator.fill()`. Credential-free tests remain in `chromium` with retry tracing. Continue attaching desktop/mobile screenshots and normal failure context for diagnosis.
- This is test configuration only; no application runtime, business logic, credentials, secrets, database, Supabase, or user data were changed.


### 2026-12-19 — Admin fixed mobile navigation
- Admin mobile navigation uses a CSS-only fixed six-column bottom bar at <=760px; the nav's links participate directly in the sidebar grid, with one shared logout control as item six.
- The content bottom inset includes the device safe area. No JavaScript, dependency, image request, additional network request, or measured performance claim was added.
- Unit/source assertions and authenticated E2E cover the six-column geometry, six touch targets, one logout control, active route, and Light/Dark toggle at 390px. The existing responsive screenshot/overflow checks remain in place.
