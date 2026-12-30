import { expect, test, type Page, type TestInfo } from "@playwright/test";

const STUDENT_PHONE = process.env.E2E_STUDENT_PHONE?.trim() ?? "";
const STUDENT_MPIN = process.env.E2E_STUDENT_MPIN?.trim() ?? "";
const TUTOR_EMAIL = process.env.E2E_TUTOR_EMAIL?.trim() ?? "";
const TUTOR_PASSWORD = process.env.E2E_TUTOR_PASSWORD?.trim() ?? "";
const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL?.trim() ?? "";
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD?.trim() ?? "";
const TARGET_TOPIC_ID = process.env.E2E_TOPIC_ID?.trim() ?? "";
const E2E_BASE_URL = process.env.E2E_BASE_URL?.trim() ?? "";

const hasFullE2ECredentials = Boolean(
  STUDENT_PHONE &&
    STUDENT_MPIN &&
    TUTOR_EMAIL &&
    TUTOR_PASSWORD &&
    ADMIN_EMAIL &&
    ADMIN_PASSWORD,
);


/**
 * Detects Auth rejection before waiting for a redirect and clears credentials
 * before Playwright captures failure context (which includes input values).
 */
async function loginAsStaff(
  page: Page,
  email: string,
  password: string,
  destination: "/tutor" | "/admin",
) {
  await page.goto("/?tab=staff");
  const emailInput = page.getByLabel("Email Tutor / Admin");
  const passwordInput = page.getByRole("textbox", { name: "Kata sandi" });
  await emailInput.fill(email);
  await passwordInput.fill(password);
  await page.getByRole("button", { name: "Masuk sebagai Tutor" }).click();

  let outcome: "success" | "rejected";
  try {
    const result = await page.waitForFunction(
      (expectedDestination) => {
        const pathname = window.location.pathname;
        if (pathname === expectedDestination || pathname.startsWith(`${expectedDestination}/`)) {
          return "success";
        }
        const alert = document.querySelector(".v6-form [role='alert']");
        return alert?.textContent?.trim() ? "rejected" : false;
      },
      destination,
      { timeout: 30_000 },
    );
    outcome = await result.jsonValue() as "success" | "rejected";
  } catch {
    await emailInput.fill("");
    await passwordInput.fill("");
    throw new Error(
      `Login staff tidak mencapai ${destination} dalam 30 detik. Kolom kredensial sudah dikosongkan sebelum artefak kegagalan dibuat.`,
    );
  }

  if (outcome === "rejected") {
    const message = await page.locator(".v6-form [role='alert']").innerText();
    await emailInput.fill("");
    await passwordInput.fill("");
    throw new Error(
      `Login staff ditolak sebelum sesi dibuat: ${message}. Kolom kredensial sudah dikosongkan sebelum artefak kegagalan dibuat.`,
    );
  }
}

async function signOutViaBrowser(page: Page) {
  const logoutButton = page.getByRole("button", { name: /keluar/i });
  await expect(logoutButton.first(), "Tombol Keluar harus tersedia pada workspace aktif").toBeVisible();
  await logoutButton.first().click();

  await page.waitForURL(
    (url) => !/^\/(admin|tutor|student)(\/|$)/.test(url.pathname),
    { timeout: 15_000 },
  );
  await expect
    .poll(async () => {
      const cookies = await page.context().cookies();
      return cookies.filter(
        ({ name }) =>
          name === "sb-enfqoofluceqrlcjemfu-auth-token" ||
          name.startsWith("sb-enfqoofluceqrlcjemfu-auth-token."),
      ).length;
    })
    .toBe(0);
}

async function assertIconOnlySolidBottomNavigation(page: Page, selector: string, expectedColumns: number) {
  // Student nav classes are also present on their links; constrain this to the nav element.
  const navigation = page.locator(`nav${selector}`);
  await expect(navigation).toHaveCSS("position", "fixed");
  await expect(navigation).toHaveCSS("bottom", "0px");
  await expect(navigation).toHaveCSS("display", "grid");
  const geometry = await navigation.evaluate((element) => ({
    width: Math.round(element.getBoundingClientRect().width),
    viewportWidth: window.innerWidth,
  }));
  expect(geometry.width, `${selector} harus memenuhi lebar viewport`).toBe(geometry.viewportWidth);

  const columns = await navigation.evaluate((element) =>
    getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  expect(columns, `${selector} harus memiliki ${expectedColumns} kolom seimbang`).toBe(expectedColumns);

  const surface = await navigation.evaluate((element) => {
    const style = getComputedStyle(element);
    const rgba = style.backgroundColor.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([^)]+)\)$/);
    return {
      backgroundColor: style.backgroundColor,
      backgroundAlpha: rgba ? Number(rgba[1]) : 1,
      backgroundImage: style.backgroundImage,
      opacity: style.opacity,
      backdropFilter: style.backdropFilter,
    };
  });
  expect(surface.backgroundAlpha, `${selector} harus memakai background solid/opaque`).toBe(1);
  expect(surface.backgroundImage, `${selector} tidak boleh memakai background transparan/gradient`).toBe("none");
  expect(surface.opacity).toBe("1");
  expect(surface.backdropFilter, `${selector} tidak boleh memakai glassmorphism/blur`).toBe("none");

  const labels = navigation.locator(".workspace-nav-copy");
  expect(await labels.count(), `${selector} harus memiliki item navigasi`).toBeGreaterThan(0);
  for (let index = 0; index < await labels.count(); index += 1) {
    await expect(labels.nth(index), "Label navigasi smartphone harus tersembunyi").toBeHidden();
  }
  const logoutLabels = navigation.locator(".workspace-nav-mobile-action :is(.workspace-logout-button,.student-logout-button) span");
  for (let index = 0; index < await logoutLabels.count(); index += 1) {
    await expect(logoutLabels.nth(index), "Label Keluar smartphone harus tersembunyi").toBeHidden();
  }
}

async function assertStudentHeroColors(page: Page, mode: "light" | "dark") {
  const styles = await page.evaluate(() => {
    const hero = document.querySelector<HTMLElement>(".student-dashboard-hero");
    const progress = hero?.querySelector<HTMLElement>(".student-dashboard-progress");
    const title = hero?.querySelector<HTMLElement>("#student-dashboard-title");
    const progressLabel = progress?.querySelector<HTMLElement>(".student-dashboard-progress-label");
    const progressDetail = progress?.querySelector<HTMLElement>("small");
    const track = progress?.querySelector<HTMLElement>(".v6-progress-track");
    const fill = track?.querySelector<HTMLElement>(".v6-progress-fill");
    if (!hero || !progress || !title || !progressLabel || !progressDetail || !track || !fill) {
      throw new Error("Student hero/progress DOM is incomplete.");
    }
    return {
      hero: getComputedStyle(hero).backgroundColor,
      heroImage: getComputedStyle(hero).backgroundImage,
      title: getComputedStyle(title).color,
      progress: getComputedStyle(progress).backgroundColor,
      progressLabel: getComputedStyle(progressLabel).color,
      progressDetail: getComputedStyle(progressDetail).color,
      track: getComputedStyle(track).backgroundColor,
      fill: getComputedStyle(fill).backgroundColor,
    };
  });

  if (mode === "light") {
    expect(styles.hero, "Light hero must be solid blue").toBe("rgb(59, 130, 246)");
    expect(styles.heroImage).toBe("none");
    expect(styles.title).toBe("rgb(255, 255, 255)");
    expect(styles.progress).toBe("rgba(15, 23, 42, 0.16)");
    expect(styles.progressLabel).toBe("rgb(255, 255, 255)");
    expect(styles.progressDetail).toBe("rgb(255, 255, 255)");
    expect(styles.track).toBe("rgba(255, 255, 255, 0.24)");
  } else {
    expect(styles.hero, "Dark hero base color must be violet").toBe("rgb(109, 40, 217)");
    expect(styles.heroImage, "Dark hero must use the approved violet gradient").toContain("linear-gradient");
    expect(styles.heroImage).toContain("rgb(124, 58, 237)");
    expect(styles.heroImage).toContain("rgb(91, 33, 182)");
    expect(styles.title).toBe("rgb(255, 255, 255)");
    expect(styles.progress).toBe("rgba(31, 16, 65, 0.3)");
    expect(styles.progressLabel).toBe("rgb(255, 255, 255)");
    expect(styles.progressDetail).toBe("rgb(255, 255, 255)");
    expect(styles.track).toBe("rgba(255, 255, 255, 0.22)");
  }
  expect(styles.fill, "Student hero progress fill must use the approved lime token in both modes").toBe("rgb(183, 228, 50)");
}


test("login mascot stays idle until the user types", async ({ page }) => {
  await page.goto("/");
  const mascot = page.locator(".v6-mascot-image.is-visible");
  const identity = page.getByLabel("Nomor WhatsApp");
  const password = page.getByLabel("MPIN (6 digit angka)");

  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
  await identity.focus();
  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
  await identity.fill("081234567890");
  await expect(mascot).toHaveAttribute("src", "/mascot/typing.webp");
  await identity.fill("");
  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
  await identity.focus();
  await identity.pressSequentially("081234");
  await expect(mascot).toHaveAttribute("src", "/mascot/typing.webp");

  await password.focus();
  // Fokus saja tidak dihitung sebagai aktivitas mengetik; maskot tetap idle
  // sampai input benar-benar menerima karakter.
  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
  await password.pressSequentially("123456");
  await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");
  await password.evaluate((element) => (element as HTMLInputElement).blur());
  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
});

async function captureResponsiveScreenshots(page: Page, testInfo: TestInfo, pageName: string) {
  const originalViewport = page.viewportSize();
  const viewports = [
    { width: 1280, height: 900, label: "desktop-1280" },
    { width: 1024, height: 900, label: "desktop-1024" },
    { width: 768, height: 900, label: "tablet-768" },
    { width: 390, height: 844, label: "mobile-390" },
    { width: 360, height: 800, label: "mobile-360" },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    if (viewport.width >= 761 && viewport.width < 1024) {
      await expect.poll(
        () => page.evaluate(() => {
          const shell = document.querySelector<HTMLElement>("[data-workspace-shell]");
          const sidebar = shell?.querySelector<HTMLElement>(":scope > aside");
          const navCopy = shell?.querySelector<HTMLElement>(".workspace-nav-copy");
          return {
            // The approved sidebar/grid transition lasts 200ms. Poll until
            // the responsive layout settles instead of sampling its start frame.
            sidebarWidth: Math.round(sidebar?.getBoundingClientRect().width ?? 0),
            navCopyDisplay: navCopy ? getComputedStyle(navCopy).display : "missing",
          };
        }),
        {
          timeout: 1500,
          message: `Sidebar harus selesai menjadi rail 76px pada viewport ${viewport.width}px`,
        },
      ).toEqual({ sidebarWidth: 76, navCopyDisplay: "none" });
    }

    if (viewport.width <= 760) {
      const mobileNavigation = await page.evaluate(() => {
        const nav = document.querySelector<HTMLElement>(
          ".admin-sidebar-nav, .tutor-sidebar-nav, .student-sidebar-nav",
        );
        const copy = nav?.querySelector<HTMLElement>(".workspace-nav-copy");
        if (!nav) throw new Error("Bottom navigation is missing.");
        const style = getComputedStyle(nav);
        const rect = nav.getBoundingClientRect();
        return {
          labelDisplay: copy ? getComputedStyle(copy).display : "missing",
          background: style.backgroundColor,
          backdropFilter: style.backdropFilter,
          left: rect.left,
          right: rect.right,
          bottom: rect.bottom,
        };
      });
      expect(mobileNavigation.labelDisplay, "Bottom bar smartphone hanya boleh menampilkan ikon").toBe("none");
      expect(mobileNavigation.background, "Bottom bar harus memakai warna solid/opaque").toMatch(/^rgb\(/);
      expect(mobileNavigation.backdropFilter, "Bottom bar tidak boleh memakai blur/glassmorphism").toBe("none");
      expect(mobileNavigation.left).toBe(0);
      expect(mobileNavigation.right).toBe(viewport.width);
      expect(mobileNavigation.bottom).toBe(viewport.height);
    }

    await expect(page.locator("main").first()).toBeVisible();
    // Capture from a deterministic top-of-page state. Sticky headers, fixed
    // mobile navigation, and keyboard skip links otherwise appear mid-page
    // in full-page screenshots and can falsely look like content overlap.
    await page.evaluate(() => {
      window.scrollTo(0, 0);
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });
    await page.waitForTimeout(150);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(
      hasHorizontalOverflow,
      `${pageName} mengalami horizontal overflow pada viewport ${viewport.width}px`,
    ).toBe(false);

    const screenshot = await page.screenshot({ fullPage: true, animations: "disabled" });
    await testInfo.attach(`${pageName}-${viewport.label}`, {
      body: screenshot,
      contentType: "image/png",
    });
  }

  if (originalViewport) await page.setViewportSize(originalViewport);
}

test.describe("Aksesibilitas keyboard & halaman publik", () => {
  test("skip link, navigasi keyboard tab masuk, dan halaman akses ditolak berfungsi", async ({ page }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Lewati ke konten utama" });
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");

    const studentTab = page.getByRole("tab", { name: "Siswa" });
    const staffTab = page.getByRole("tab", { name: "Tutor" });
    await expect(studentTab).toHaveAttribute("aria-selected", "true");

    await studentTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(staffTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByLabel("Email Tutor / Admin")).toBeVisible();

    await page.keyboard.press("ArrowLeft");
    await expect(studentTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByLabel("Nomor WhatsApp")).toBeVisible();
    await expect(page.getByLabel("MPIN (6 digit angka)")).toBeVisible();

    const mascot = page.locator(".v6-mascot-image.is-visible");
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    const phone = page.getByLabel("Nomor WhatsApp");
    const mpin = page.getByLabel("MPIN (6 digit angka)");
    await phone.focus();
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await phone.pressSequentially("081234");
    await expect(mascot).toHaveAttribute("src", "/mascot/typing.webp");
    await phone.evaluate((element) => (element as HTMLInputElement).blur());
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await mpin.focus();
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await mpin.pressSequentially("123456");
    await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");
    const studentEye = page.getByRole("button", { name: "Tahan untuk melihat MPIN" });
    await studentEye.hover();
    await page.mouse.down();
    await expect(mascot).toHaveAttribute("src", "/mascot/peek.webp");
    await page.mouse.up();
    await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");

    await staffTab.click();
    const staffEmail = page.getByLabel("Email Tutor / Admin");
    const staffPassword = page.locator("#staff-password");
    await staffEmail.focus();
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await staffEmail.pressSequentially("tutor@example.com");
    await expect(mascot).toHaveAttribute("src", "/mascot/typing.webp");
    await staffEmail.evaluate((element) => (element as HTMLInputElement).blur());
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await staffPassword.focus();
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await staffPassword.pressSequentially("sample-password");
    await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");
    const staffEye = page.getByRole("button", { name: "Tahan untuk melihat kata sandi" });
    await staffEye.hover();
    await page.mouse.down();
    await expect(mascot).toHaveAttribute("src", "/mascot/peek.webp");
    await page.mouse.up();
    await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");

    await page.goto("/akses-ditolak");
    await expect(page.getByRole("heading", { name: "Akses Ditolak" })).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Lewati ke konten utama" })).toBeFocused();
  });
});

test.describe("Alur inti pembelajaran (khusus akun dummy Joni)", () => {
  test.skip(
    !hasFullE2ECredentials,
    "Membutuhkan secret akun uji E2E_STUDENT_PHONE, E2E_STUDENT_MPIN, E2E_TUTOR_EMAIL, E2E_TUTOR_PASSWORD, E2E_ADMIN_EMAIL, dan E2E_ADMIN_PASSWORD.",
  );

  test("alur belajar Joni, Tutor, dan Admin berjalan end-to-end serta menyimpan screenshot responsif", async ({ page }, testInfo) => {
    // This authenticated cross-role scenario includes many page transitions and responsive captures.
    // Give this scenario headroom without increasing the timeout for unrelated tests.
    test.setTimeout(120_000);

    // Lindungi akun/data Production: E2E_BASE_URL tidak boleh menunjuk domain Production.
    if (E2E_BASE_URL) {
      expect(new URL(E2E_BASE_URL).hostname.toLowerCase()).not.toBe("bits2bytes.vercel.app");
    }

    // 1. Ambil meeting dan peserta Joni dari jadwal Tutor. Release dilakukan setelah Admin.
    // Ambil meeting dari kartu laporan Joni agar meeting/topic/enrollment sudah memenuhi
    // syarat laporan; jangan memakai tombol batch "Buka topik" yang merilis ke seluruh kelas.
    await loginAsStaff(page, TUTOR_EMAIL, TUTOR_PASSWORD, "/tutor");
    await expect(page.locator(".tutor-sidebar-nav").getByRole("link", { name: "Laporan Sesi", exact: true })).toBeVisible();
    await page.goto("/tutor/reports");
    await expect(page.getByRole("button", { name: /Belum Dilaporkan/ })).toBeVisible();
    const preflightJoniCard = page
      .locator(".tutor-report-target")
      .filter({ has: page.locator("h2").filter({ hasText: /\bJoni\b/i }) })
      .filter({ has: page.locator('a[href^="/tutor/reports/"]') })
      .first();
    await expect(preflightJoniCard, "Tutor harus menemukan jadwal/topik aktif milik Joni sebelum E2E belajar").toBeVisible();
    const preflightReportLink = preflightJoniCard.getByRole("link", { name: /Buka Laporan|Lihat \/ Edit Laporan/ });
    const preflightHref = await preflightReportLink.getAttribute("href");
    const preflightMatch = preflightHref?.match(/^\/tutor\/reports\/(\d+)\/([0-9a-f-]{36})$/i);
    expect(preflightMatch, "Kartu Joni harus menunjuk ke meeting dan student ID yang valid").not.toBeNull();
    const releaseMeetingId = preflightMatch![1];
    const joniStudentId = preflightMatch![2];
    // Akhiri sesi Tutor sebelum login Admin. Tanpa ini, server akan mengenali
    // sesi Tutor saat /?tab=staff dibuka dan langsung redirect ke /tutor.
    await signOutViaBrowser(page);

    // 2. Admin membuka satu topik untuk Joni SEBELUM Tutor release. Urutan ini
    // memastikan UI Admin menguji akses admin_release secara eksplisit, bukan
    // menganggap topik yang sudah dibuka Tutor sebagai hasil Admin.
    await loginAsStaff(page, ADMIN_EMAIL, ADMIN_PASSWORD, "/admin");

    // The Pengguna menu redirects to the canonical student list route. Its
    // active state must remain Pengguna rather than falling back to Beranda.
    await page.getByRole("link", { name: "Pengguna", exact: true }).click();
    await expect(page).toHaveURL(/\/admin\/students(?:$|[?#])/);
    const adminNavigation = page.locator(".admin-sidebar-nav");
    await expect(adminNavigation.getByRole("link", { name: "Pengguna" })).toHaveAttribute("aria-current", "page");
    await expect(adminNavigation.getByRole("link", { name: "Beranda" })).not.toHaveAttribute("aria-current", "page");

    await page.goto(`/admin/students/${joniStudentId}/topics`);
    const topicRows = page.locator(".admin-student-module-row");
    const configuredTopicRow = TARGET_TOPIC_ID ? page.locator(`[data-topic-id="${TARGET_TOPIC_ID}"]`) : null;
    const configuredTopicExists = configuredTopicRow ? await configuredTopicRow.count() > 0 : false;
    const adminTopicCandidate = configuredTopicExists ? configuredTopicRow! : topicRows.first();
    await expect(adminTopicCandidate, "Admin harus memiliki minimal satu topik terbit pada modul aktif Joni").toBeVisible();
    const adminReleasedTopicId = await adminTopicCandidate.getAttribute("data-topic-id");
    expect(adminReleasedTopicId, "Baris topik Admin harus memiliki ID stabil").toMatch(/^[0-9]+$/);

    const adminTopicRow = page.locator(`[data-topic-id="${adminReleasedTopicId}"]`);
    const adminUnlockButton = adminTopicRow.getByRole("button", { name: "Buka Topik", exact: true });
    if (await adminUnlockButton.count()) {
      // Jalur UI normal: topik masih terkunci, Admin membuka dari dashboard.
      await expect(adminUnlockButton).toBeEnabled();
      await adminUnlockButton.click();
      await expect(adminTopicRow.getByText("Sudah dibuka")).toBeVisible();
      await expect(adminTopicRow.getByRole("button", { name: "Terbuka" })).toBeDisabled();
    } else {
      // Data Joni dapat sudah terbuka oleh run E2E sebelumnya/Tutor. Jangan
      // mereset progres atau mengunci ulang; uji Admin release API secara idempotent.
      await expect(adminTopicRow.getByText("Sudah dibuka")).toBeVisible();
      const adminReleaseResult = await page.evaluate(async ({ studentId, topicId }) => {
        const response = await fetch(`/api/admin/students/${studentId}/release-topic`, {
          method: "POST",
          credentials: "same-origin",
          cache: "no-store",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topicId: Number(topicId) }),
        });
        return { ok: response.ok, status: response.status, body: await response.json() as { success?: boolean; error?: string; message?: string } };
      }, { studentId: joniStudentId, topicId: adminReleasedTopicId });
      expect(
        adminReleaseResult.ok && adminReleaseResult.body.success,
        `Admin release idempotent untuk Joni gagal. HTTP ${adminReleaseResult.status}: ${adminReleaseResult.body.error ?? adminReleaseResult.body.message ?? "tanpa detail"}`,
      ).toBe(true);
      await page.reload();
      await expect(adminTopicRow.getByText("Sudah dibuka")).toBeVisible();
    }
    await signOutViaBrowser(page);


    // 3. Tutor hanya merilis topik yang melekat pada meeting dan peserta Joni.
    // Ini dilakukan setelah Admin agar kedua sumber release diuji terpisah.
    await loginAsStaff(page, TUTOR_EMAIL, TUTOR_PASSWORD, "/tutor");
    const releaseResult = await page.evaluate(async ({ meetingId, studentId }) => {
      const response = await fetch(`/api/tutor/classes/${meetingId}/release-topic`, {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId }),
      });
      return { ok: response.ok, status: response.status, body: await response.json() as { success?: boolean; error?: string; message?: string } };
    }, { meetingId: releaseMeetingId, studentId: joniStudentId });
    expect(
      releaseResult.ok && releaseResult.body.success,
      `Tutor harus merilis topik hanya untuk Joni. HTTP ${releaseResult.status}: ${releaseResult.body.error ?? releaseResult.body.message ?? "tanpa detail"}`,
    ).toBe(true);
    await signOutViaBrowser(page);

    // 3. Login siswa dummy Joni dan pastikan kredensial memang mengarah ke Joni.
    await page.goto("/");
    await page.getByLabel("Nomor WhatsApp").fill(STUDENT_PHONE);
    await page.getByLabel("MPIN (6 digit angka)").fill(STUDENT_MPIN);
    await page.getByRole("button", { name: "Masuk ke Ruang Belajar" }).click();
    await page.waitForURL(/\/student/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Halo,\s*Joni\b/i);
    await page.setViewportSize({ width: 390, height: 844 });
    await assertIconOnlySolidBottomNavigation(page, ".student-sidebar-nav", 4);
    await page.setViewportSize({ width: 1280, height: 900 });
    // Assert actual browser-computed colors in both modes; element visibility alone
    // cannot catch CSS specificity regressions. Restore Light before screenshots.
    const modeButton = page.locator(".student-topbar .workspace-theme-mode-button");
    await expect(modeButton).toBeVisible();
    const currentMode = await page.evaluate(() => document.documentElement.dataset.mode);
    if (currentMode === "dark") {
      await modeButton.click();
      await page.waitForFunction(() => document.documentElement.dataset.mode === "light");
    }
    await assertStudentHeroColors(page, "light");
    await modeButton.click();
    await page.waitForFunction(() => document.documentElement.dataset.mode === "dark");
    await assertStudentHeroColors(page, "dark");
    await modeButton.click();
    await page.waitForFunction(() => document.documentElement.dataset.mode === "light");
    await assertStudentHeroColors(page, "light");

    await captureResponsiveScreenshots(page, testInfo, "student-dashboard");

    // 2. Dokumentasikan Quest Map Joni, lalu pilih topik aktif untuk alur belajar.
    await page.goto("/student/lessons");
    await expect(page.getByRole("heading", { level: 1, name: "Petualangan Coding" })).toBeVisible();
    const questProgressFill = page.locator(".quest-adventure-progress-track > span").first();
    await expect(questProgressFill, "Quest Map progress fill must be lime").toBeVisible();
    await expect(questProgressFill).toHaveCSS("background-color", "rgb(183, 228, 50)");
    await captureResponsiveScreenshots(page, testInfo, "student-quest-map");

    // Quest Map must expose the exact topic just released by Admin.
    const topicPath = `/student/lessons/${adminReleasedTopicId}`;
    const releasedTopicLink = page.locator(`a.quest-topic-card[href="${topicPath}"]`);
    await expect(releasedTopicLink, `Quest Map Joni harus menampilkan topik Admin release (${adminReleasedTopicId})`).toBeVisible();
    const topicId = adminReleasedTopicId!;

    await page.goto(topicPath);
    await expect(
      page.locator("main.lesson-workspace h1"),
      `Workspace untuk topik Admin release ${topicId} harus terbuka; URL aktual: ${page.url()}`,
    ).toBeVisible();
    await expect(page.locator("main.lesson-workspace .lesson-stage-card")).toBeVisible();
    const lessonWorkflowFill = page.locator('main.lesson-workspace [role="progressbar"] > div').first();
    await expect(lessonWorkflowFill, "Lesson workflow progress fill must be lime").toBeVisible();
    await expect(lessonWorkflowFill).toHaveCSS("background-color", "rgb(183, 228, 50)");
    await captureResponsiveScreenshots(page, testInfo, "student-lesson-brief");

    // 3. Selesaikan Brief -> Materi + Praktik -> Cek -> Refleksi opsional -> Tantangan -> Kirim Tugas.
    const reflectionE2EAnswer = "Aku belajar membuat sprite bergerak. (Uji refleksi E2E)";
    let lessonNodeResponsiveCaptured = false;
    let reflectionWasSaved = false;
    let reflectionResponsiveCaptured = false;
    for (let step = 0; step < 30; step += 1) {
      const submissionFormHeading = page.getByRole("heading", { name: "Kirim Tugas Utama" });
      if (await submissionFormHeading.isVisible()) break;

      const activeLessonNodes = page.locator("main.lesson-workspace .lesson-node");
      if (!lessonNodeResponsiveCaptured && await activeLessonNodes.count()) {
        await expect(activeLessonNodes).toHaveCount(1);
        await captureResponsiveScreenshots(page, testInfo, "student-lesson-material");
        lessonNodeResponsiveCaptured = true;
      }

      const checkOptions = page.getByRole("radio");
      if (await checkOptions.count()) {
        const selectedOption = page.getByRole("radio", { checked: true });
        if (!(await selectedOption.count())) await checkOptions.first().check();
        await expect(page.getByRole("status").filter({ hasText: /jawabanmu tepat|belum tepat/i })).toBeVisible();
      }

      const reflectionQuestion = page.getByText(/Apa hal baru yang kamu pelajari hari ini/);
      if (await reflectionQuestion.isVisible()) {
        await expect(page.getByText(/Bagian mana yang paling kamu sukai/)).toBeVisible();
        await expect(page.getByText(/Bagian mana yang masih terasa sulit/)).toBeVisible();
        const reflectionFields = page.locator('textarea[maxlength="2000"]');
        await expect(reflectionFields).toHaveCount(3);
        if (await reflectionFields.first().isEnabled()) {
          await reflectionFields.first().fill(reflectionE2EAnswer);
          await expect(page.getByRole("status").filter({ hasText: "Jawaban tersimpan otomatis" })).toBeVisible({ timeout: 10_000 });
          await page.reload();
          await expect(page.getByText(/Apa hal baru yang kamu pelajari hari ini/)).toBeVisible();
          await expect(page.locator('textarea[maxlength="2000"]').first()).toHaveValue(reflectionE2EAnswer);
          reflectionWasSaved = true;
        } else {
          await expect(page.getByText(/Penyimpanan refleksi belum tersedia/i)).toBeVisible();
        }
        if (!reflectionResponsiveCaptured) {
          await captureResponsiveScreenshots(page, testInfo, "student-topic-reflection");
          reflectionResponsiveCaptured = true;
        }
      }

      const skipChallengeButton = page.getByRole("button", { name: "Lewati tantangan" });
      if (await skipChallengeButton.isVisible()) {
        // Tombol bisa sementara disabled saat penyimpanan progres berlangsung.
        await expect(skipChallengeButton).toBeEnabled({ timeout: 10_000 });
        await skipChallengeButton.click();
        await expect(page.getByRole("heading", { name: "Kirim Tugas Utama" })).toBeVisible();
        continue;
      }

      const nextButton = page.getByRole("button", { name: /Selanjutnya →|Lanjut ke Tantangan →|Lanjut ke Kirim tugas →/ });
      if (await nextButton.isVisible()) {
        await nextButton.click();
        await page.waitForTimeout(300);
      } else {
        break;
      }
    }

    // 4. Kirim tugas utama jika form pengumpulan terbuka.
    const submitProjectButton = page.getByRole("button", {
      name: /Kirim tugas utama|Kirim revisi tugas/,
    });
    if (await submitProjectButton.isVisible()) {
      await page.getByLabel(/Tautan proyek/i).fill("https://scratch.mit.edu/projects/100000001");
      await page.getByLabel(/Catatan proyek/i).fill("Pengumpulan tugas E2E alur inti Bits2Bytes untuk akun dummy Joni.");
      await submitProjectButton.click();
      await expect(page.getByText(/berhasil dikirim|Menunggu peninjauan Tutor|disetujui Tutor/i)).toBeVisible();
    }

    await signOutViaBrowser(page);

    // 5. Tutor login dan screenshot dashboard. Semua tindakan laporan wajib memilih kartu Joni.
    await loginAsStaff(page, TUTOR_EMAIL, TUTOR_PASSWORD, "/tutor");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".tutor-topbar .tutor-brand")).toBeVisible();
    await expect(page.locator(".tutor-topbar .workspace-topbar-tools > span")).toHaveText("Belajar · Praktik · Berkarya");
    await expect(page.locator(".tutor-topbar .workspace-topbar-tools .workspace-theme-control")).toBeVisible();
    await assertIconOnlySolidBottomNavigation(page, ".tutor-sidebar-nav", 4);
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(page.locator(".tutor-topbar .tutor-brand")).toBeVisible();
    await expect(page.locator(".tutor-topbar .workspace-topbar-tools > span")).toHaveText("Belajar · Praktik · Berkarya");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Halo,/);
    await expect(page.getByRole("heading", { level: 2, name: "Jadwal kelas hari ini" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Siswa yang perlu dinilai" })).toBeVisible();
    await expect(page.locator(".tutor-dashboard-metrics.bento-grid-3 > .tutor-dashboard-metric")).toHaveCount(3);
    await expect(page.locator(".tutor-dashboard-flow.bento-grid-3 > .tutor-dashboard-agenda.bento-span-2")).toBeVisible();
    await captureResponsiveScreenshots(page, testInfo, "tutor-dashboard");

    await page.goto("/tutor/reports");
    const joniCard = page
      .locator(".tutor-report-target")
      .filter({ has: page.locator("h2").filter({ hasText: /\bJoni\b/i }) })
      .filter({ has: page.locator('a[href^="/tutor/reports/"]') })
      .first();
    await expect(joniCard, "Tutor harus menemukan kartu laporan milik Joni").toBeVisible();
    await expect(joniCard.locator("h2")).toContainText(/\bJoni\b/i);
    const joniReportLink = joniCard.getByRole("link", { name: /Buka Laporan|Lihat \/ Edit Laporan/ });
    await expect(joniReportLink).toHaveAttribute("href", /^\/tutor\/reports\/\d+\/[^/]+$/);
    await joniReportLink.click();
    await page.waitForURL(/\/tutor\/reports\/\d+\/[^/]+/);
    const tutorReflection = page.getByRole("region", { name: "Refleksi Siswa" });
    await expect(tutorReflection).toBeVisible();
    if (reflectionWasSaved) {
      await expect(tutorReflection).toContainText(reflectionE2EAnswer);
    } else {
      await expect(tutorReflection).toContainText(/Penyimpanan refleksi belum tersedia/i);
    }

    const radiogroups = page.locator('[role="radiogroup"]');
    const groupCount = await radiogroups.count();
    for (let idx = 0; idx < groupCount; idx += 1) {
      await radiogroups.nth(idx).getByRole("radio", { name: "5 dari 5 bintang" }).click();
    }
    const firstRatingStar = radiogroups.first().getByRole("radio", { name: "5 dari 5 bintang" });
    const starStyle = await firstRatingStar.evaluate((element) => ({
      fill: getComputedStyle(element).color,
      outline: getComputedStyle(element).getPropertyValue("-webkit-text-stroke-color"),
      outlineWidth: getComputedStyle(element).getPropertyValue("-webkit-text-stroke-width"),
    }));
    expect(starStyle.fill).toBe("rgb(250, 204, 21)");
    expect(starStyle.outline).toBe("rgb(161, 98, 7)");
    expect(starStyle.outlineWidth).toBe("1px");

    const tutorNoteField = page.getByLabel(/Catatan Tutor/i);
    // Selalu tulis marker unik/deterministik agar draft lama dari run sebelumnya
    // tidak membuat assertion Parent Hub membandingkan catatan yang salah.
    const e2eTutorNote = `Perkembangan belajar sangat baik dan aktif mencoba solusi selama sesi. (Uji E2E Joni ${Date.now()})`;
    await tutorNoteField.fill(e2eTutorNote);

    await page.getByRole("button", { name: "Simpan Draf" }).click();
    await expect(page.getByText(/Draf laporan tersimpan/i)).toBeVisible();

    const submitReportButton = page.getByRole("button", { name: "Kirim Laporan" });
    await expect(submitReportButton).toBeEnabled();
    await submitReportButton.click();
    await expect(page.getByText(/Laporan berhasil dikirim/i)).toBeVisible();

    const approveButton = page.getByRole("button", { name: "Setujui Proyek" });
    if (await approveButton.isVisible()) {
      await page.getByLabel("Catatan untuk siswa").fill("Karya sudah rapi dan berjalan sesuai tujuan belajar. (Uji E2E Joni)");
      await approveButton.click();
      await expect(page.getByText(/Proyek berhasil disetujui/i)).toBeVisible();
    }

    await signOutViaBrowser(page);

    // 6. Joni mengerjakan Quiz topik setelah laporan Tutor dikirim.
    await page.goto("/");
    await page.getByLabel("Nomor WhatsApp").fill(STUDENT_PHONE);
    await page.getByLabel("MPIN (6 digit angka)").fill(STUDENT_MPIN);
    await page.getByRole("button", { name: "Masuk ke Ruang Belajar" }).click();
    await page.waitForURL(/\/student/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Halo,\s*Joni\b/i);

    if (topicId) {
      await page.goto(`/student/lessons/${topicId}/quiz`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      for (let q = 0; q < 10; q += 1) {
        const doneHeading = page.getByRole("heading", { name: /Kesempatan Kuis sudah selesai/i });
        if (await doneHeading.isVisible()) break;

        const finishButton = page.getByRole("button", { name: "Selesaikan Kuis" });
        if (await finishButton.isVisible()) {
          await finishButton.click();
          await expect(page.getByText(/HASIL PERCOBAAN/i)).toBeVisible();
          break;
        }

        const firstOption = page.locator(".student-quiz-option input[type='radio']").first();
        if (await firstOption.isVisible()) {
          await firstOption.check();
          await page.getByRole("button", { name: "Kirim Jawaban" }).click();
          const continueButton = page.getByRole("button", {
            name: /Lanjut ke pertanyaan berikutnya →|Lihat penyelesaian Kuis →/,
          });
          await expect(continueButton).toBeVisible({ timeout: 15_000 });
          await continueButton.click();
          continue;
        }
        break;
      }
    }

    // 7. Parent Hub harus menampilkan laporan dan Catatan Tutor yang baru dikirim untuk Joni.
    await page.goto("/student/parent-hub");
    await expect(page.getByRole("heading", { name: "Catatan Tutor Terbaru" })).toBeVisible();
    const tutorReportRegion = page.getByRole("region", { name: "Catatan Tutor terbaru" });
    const latestTutorReport = tutorReportRegion.locator(".parent-hub-report").first();
    await expect(latestTutorReport.getByText(e2eTutorNote, { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Perkembangan Belajar" })).toBeVisible();
    const parentProgressFill = page.locator(".parent-hub-progress-track > span").first();
    await expect(parentProgressFill, "Parent Hub progress fill must be lime").toBeVisible();
    await expect(parentProgressFill).toHaveCSS("background-color", "rgb(183, 228, 50)");
    await expect(page.locator(".parent-hub-topic")).toHaveCount(16);
    await captureResponsiveScreenshots(page, testInfo, "student-parent-hub");

    await page.setViewportSize({ width: 390, height: 844 });
    const quickSummary = page.locator(".parent-hub-topic-quick").first();
    const quickColumns = await quickSummary.evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.split(" ").length,
    );
    expect(quickColumns, "Ringkasan topik mobile harus memakai dua kolom yang mudah dibaca").toBe(2);
    await expect(quickSummary.locator("> div").nth(2)).toHaveCSS("grid-column-start", "1");
    await expect(quickSummary.locator("> div").nth(2)).toHaveCSS("grid-column-end", "-1");

    await signOutViaBrowser(page);

    // 8. Admin login dan screenshot dashboard; halaman operasional diverifikasi setelahnya.
    await page.goto("/?tab=staff");
    await page.getByLabel("Email Tutor / Admin").fill(ADMIN_EMAIL);
    await page.getByRole("textbox", { name: "Kata sandi" }).fill(ADMIN_PASSWORD);
    await page.getByRole("button", { name: "Masuk sebagai Tutor" }).click();
    await page.waitForURL(/\/admin(?:\/|$)/, { waitUntil: "commit", timeout: 30000 });

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".admin-topbar .admin-brand")).toBeVisible();
    await expect(page.locator(".admin-topbar .workspace-topbar-tools > span")).toHaveText("Belajar · Praktik · Berkarya");
    await expect(page.locator(".admin-topbar .workspace-topbar-tools .workspace-theme-control")).toBeVisible();
    // The <aside> remains the sidebar shell; the navigation grid itself is the fixed bottom bar.
    await assertIconOnlySolidBottomNavigation(page, ".admin-sidebar-nav", 6);
    const adminMobileColumns = await page.locator(".admin-sidebar-nav").evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.split(" ").length,
    );
    expect(adminMobileColumns, "Navigasi Admin mobile harus memiliki enam kolom seimbang").toBe(6);
    await expect(page.locator(".admin-sidebar-nav .workspace-nav-link")).toHaveCount(5);
    await expect(page.locator(".admin-sidebar-footer .workspace-logout-button")).toHaveCount(1);
    const adminMobileTargets = await page
      .locator(".admin-sidebar-nav .workspace-nav-link, .admin-sidebar-footer .workspace-logout-button")
      .evaluateAll((elements) =>
        elements.map((element) => {
          const rect = element.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        }),
      );
    expect(adminMobileTargets).toHaveLength(6);
    expect(adminMobileTargets.every((target) => target.width >= 48 && target.height >= 48)).toBe(true);
    await expect(page.locator('.admin-sidebar-nav a[href="/admin"]')).toHaveAttribute("aria-current", "page");
    const mobileInactiveNavBorder = await page.locator('.admin-sidebar-nav .workspace-nav-link:not(.is-active)').first().evaluate((element) => getComputedStyle(element).borderTopColor);
    expect(mobileInactiveNavBorder, "Link Admin nonaktif di Light Mode tidak memiliki outline").toBe("rgba(0, 0, 0, 0)");

    await page.getByRole("button", { name: /Light mode aktif/ }).click();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
    await expect(page.locator(".admin-brand .workspace-brand-logo--dark")).toBeVisible();
    await expect(page.locator(".admin-brand .workspace-brand-logo--dark")).toHaveAttribute("src", "/logo/b2b-white-128.webp");
    await page.getByRole("button", { name: /Dark mode aktif/ }).click();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
    await expect(page.locator(".admin-brand .workspace-brand-logo--light")).toBeVisible();

    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(page.locator(".admin-topbar .admin-brand")).toBeVisible();
    await expect(page.locator(".admin-topbar .admin-brand small")).toHaveCount(0);
    await expect(page.locator(".admin-topbar .admin-topbar-title")).toHaveText("Ruang Admin");
    const desktopInactiveNavBorder = await page.locator('.admin-sidebar-nav .workspace-nav-link:not(.is-active)').first().evaluate((element) => getComputedStyle(element).borderTopColor);
    expect(desktopInactiveNavBorder, "Link Admin nonaktif desktop di Light Mode tidak memiliki outline").toBe("rgba(0, 0, 0, 0)");
    await expect(page.locator(".admin-topbar .workspace-topbar-tools > span")).toHaveText("Belajar · Praktik · Berkarya");

    await expect(page.getByRole("heading", { name: "Beranda" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ringkasan hari ini" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Kelas hari ini" })).toBeVisible();

    // Filter KPI "Sesi belum dilaporkan" harus mengubah query, status aktif,
    // dan label rentang tanpa melakukan mutasi data operasional.
    const reportRanges = [
      { value: "7d", label: "7 hari terakhir", href: "/admin?reportRange=7d" },
      { value: "30d", label: "30 hari terakhir", href: "/admin?reportRange=30d" },
      { value: "month", label: "Bulan ini", href: "/admin?reportRange=month" },
      { value: "all", label: "Semua riwayat", href: "/admin?reportRange=all" },
    ];
    for (const range of reportRanges) {
      await page.goto(range.href);
      await expect(page).toHaveURL(new RegExp(`\\\\?reportRange=${range.value}import { expect, test, type Page, type TestInfo } from "@playwright/test";

const STUDENT_PHONE = process.env.E2E_STUDENT_PHONE?.trim() ?? "";
const STUDENT_MPIN = process.env.E2E_STUDENT_MPIN?.trim() ?? "";
const TUTOR_EMAIL = process.env.E2E_TUTOR_EMAIL?.trim() ?? "";
const TUTOR_PASSWORD = process.env.E2E_TUTOR_PASSWORD?.trim() ?? "";
const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL?.trim() ?? "";
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD?.trim() ?? "";
const TARGET_TOPIC_ID = process.env.E2E_TOPIC_ID?.trim() ?? "";
const E2E_BASE_URL = process.env.E2E_BASE_URL?.trim() ?? "";

const hasFullE2ECredentials = Boolean(
  STUDENT_PHONE &&
    STUDENT_MPIN &&
    TUTOR_EMAIL &&
    TUTOR_PASSWORD &&
    ADMIN_EMAIL &&
    ADMIN_PASSWORD,
);


/**
 * Detects Auth rejection before waiting for a redirect and clears credentials
 * before Playwright captures failure context (which includes input values).
 */
async function loginAsStaff(
  page: Page,
  email: string,
  password: string,
  destination: "/tutor" | "/admin",
) {
  await page.goto("/?tab=staff");
  const emailInput = page.getByLabel("Email Tutor / Admin");
  const passwordInput = page.getByRole("textbox", { name: "Kata sandi" });
  await emailInput.fill(email);
  await passwordInput.fill(password);
  await page.getByRole("button", { name: "Masuk sebagai Tutor" }).click();

  let outcome: "success" | "rejected";
  try {
    const result = await page.waitForFunction(
      (expectedDestination) => {
        const pathname = window.location.pathname;
        if (pathname === expectedDestination || pathname.startsWith(`${expectedDestination}/`)) {
          return "success";
        }
        const alert = document.querySelector(".v6-form [role='alert']");
        return alert?.textContent?.trim() ? "rejected" : false;
      },
      destination,
      { timeout: 30_000 },
    );
    outcome = await result.jsonValue() as "success" | "rejected";
  } catch {
    await emailInput.fill("");
    await passwordInput.fill("");
    throw new Error(
      `Login staff tidak mencapai ${destination} dalam 30 detik. Kolom kredensial sudah dikosongkan sebelum artefak kegagalan dibuat.`,
    );
  }

  if (outcome === "rejected") {
    const message = await page.locator(".v6-form [role='alert']").innerText();
    await emailInput.fill("");
    await passwordInput.fill("");
    throw new Error(
      `Login staff ditolak sebelum sesi dibuat: ${message}. Kolom kredensial sudah dikosongkan sebelum artefak kegagalan dibuat.`,
    );
  }
}

async function signOutViaBrowser(page: Page) {
  const logoutButton = page.getByRole("button", { name: /keluar/i });
  await expect(logoutButton.first(), "Tombol Keluar harus tersedia pada workspace aktif").toBeVisible();
  await logoutButton.first().click();

  await page.waitForURL(
    (url) => !/^\/(admin|tutor|student)(\/|$)/.test(url.pathname),
    { timeout: 15_000 },
  );
  await expect
    .poll(async () => {
      const cookies = await page.context().cookies();
      return cookies.filter(
        ({ name }) =>
          name === "sb-enfqoofluceqrlcjemfu-auth-token" ||
          name.startsWith("sb-enfqoofluceqrlcjemfu-auth-token."),
      ).length;
    })
    .toBe(0);
}

async function assertIconOnlySolidBottomNavigation(page: Page, selector: string, expectedColumns: number) {
  // Student nav classes are also present on their links; constrain this to the nav element.
  const navigation = page.locator(`nav${selector}`);
  await expect(navigation).toHaveCSS("position", "fixed");
  await expect(navigation).toHaveCSS("bottom", "0px");
  await expect(navigation).toHaveCSS("display", "grid");
  const geometry = await navigation.evaluate((element) => ({
    width: Math.round(element.getBoundingClientRect().width),
    viewportWidth: window.innerWidth,
  }));
  expect(geometry.width, `${selector} harus memenuhi lebar viewport`).toBe(geometry.viewportWidth);

  const columns = await navigation.evaluate((element) =>
    getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  expect(columns, `${selector} harus memiliki ${expectedColumns} kolom seimbang`).toBe(expectedColumns);

  const surface = await navigation.evaluate((element) => {
    const style = getComputedStyle(element);
    const rgba = style.backgroundColor.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([^)]+)\)$/);
    return {
      backgroundColor: style.backgroundColor,
      backgroundAlpha: rgba ? Number(rgba[1]) : 1,
      backgroundImage: style.backgroundImage,
      opacity: style.opacity,
      backdropFilter: style.backdropFilter,
    };
  });
  expect(surface.backgroundAlpha, `${selector} harus memakai background solid/opaque`).toBe(1);
  expect(surface.backgroundImage, `${selector} tidak boleh memakai background transparan/gradient`).toBe("none");
  expect(surface.opacity).toBe("1");
  expect(surface.backdropFilter, `${selector} tidak boleh memakai glassmorphism/blur`).toBe("none");

  const labels = navigation.locator(".workspace-nav-copy");
  expect(await labels.count(), `${selector} harus memiliki item navigasi`).toBeGreaterThan(0);
  for (let index = 0; index < await labels.count(); index += 1) {
    await expect(labels.nth(index), "Label navigasi smartphone harus tersembunyi").toBeHidden();
  }
  const logoutLabels = navigation.locator(".workspace-nav-mobile-action :is(.workspace-logout-button,.student-logout-button) span");
  for (let index = 0; index < await logoutLabels.count(); index += 1) {
    await expect(logoutLabels.nth(index), "Label Keluar smartphone harus tersembunyi").toBeHidden();
  }
}

async function assertStudentHeroColors(page: Page, mode: "light" | "dark") {
  const styles = await page.evaluate(() => {
    const hero = document.querySelector<HTMLElement>(".student-dashboard-hero");
    const progress = hero?.querySelector<HTMLElement>(".student-dashboard-progress");
    const title = hero?.querySelector<HTMLElement>("#student-dashboard-title");
    const progressLabel = progress?.querySelector<HTMLElement>(".student-dashboard-progress-label");
    const progressDetail = progress?.querySelector<HTMLElement>("small");
    const track = progress?.querySelector<HTMLElement>(".v6-progress-track");
    const fill = track?.querySelector<HTMLElement>(".v6-progress-fill");
    if (!hero || !progress || !title || !progressLabel || !progressDetail || !track || !fill) {
      throw new Error("Student hero/progress DOM is incomplete.");
    }
    return {
      hero: getComputedStyle(hero).backgroundColor,
      heroImage: getComputedStyle(hero).backgroundImage,
      title: getComputedStyle(title).color,
      progress: getComputedStyle(progress).backgroundColor,
      progressLabel: getComputedStyle(progressLabel).color,
      progressDetail: getComputedStyle(progressDetail).color,
      track: getComputedStyle(track).backgroundColor,
      fill: getComputedStyle(fill).backgroundColor,
    };
  });

  if (mode === "light") {
    expect(styles.hero, "Light hero must be solid blue").toBe("rgb(59, 130, 246)");
    expect(styles.heroImage).toBe("none");
    expect(styles.title).toBe("rgb(255, 255, 255)");
    expect(styles.progress).toBe("rgba(15, 23, 42, 0.16)");
    expect(styles.progressLabel).toBe("rgb(255, 255, 255)");
    expect(styles.progressDetail).toBe("rgb(255, 255, 255)");
    expect(styles.track).toBe("rgba(255, 255, 255, 0.24)");
  } else {
    expect(styles.hero, "Dark hero base color must be violet").toBe("rgb(109, 40, 217)");
    expect(styles.heroImage, "Dark hero must use the approved violet gradient").toContain("linear-gradient");
    expect(styles.heroImage).toContain("rgb(124, 58, 237)");
    expect(styles.heroImage).toContain("rgb(91, 33, 182)");
    expect(styles.title).toBe("rgb(255, 255, 255)");
    expect(styles.progress).toBe("rgba(31, 16, 65, 0.3)");
    expect(styles.progressLabel).toBe("rgb(255, 255, 255)");
    expect(styles.progressDetail).toBe("rgb(255, 255, 255)");
    expect(styles.track).toBe("rgba(255, 255, 255, 0.22)");
  }
  expect(styles.fill, "Student hero progress fill must use the approved lime token in both modes").toBe("rgb(183, 228, 50)");
}


test("login mascot stays idle until the user types", async ({ page }) => {
  await page.goto("/");
  const mascot = page.locator(".v6-mascot-image.is-visible");
  const identity = page.getByLabel("Nomor WhatsApp");
  const password = page.getByLabel("MPIN (6 digit angka)");

  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
  await identity.focus();
  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
  await identity.fill("081234567890");
  await expect(mascot).toHaveAttribute("src", "/mascot/typing.webp");
  await identity.fill("");
  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
  await identity.focus();
  await identity.pressSequentially("081234");
  await expect(mascot).toHaveAttribute("src", "/mascot/typing.webp");

  await password.focus();
  // Fokus saja tidak dihitung sebagai aktivitas mengetik; maskot tetap idle
  // sampai input benar-benar menerima karakter.
  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
  await password.pressSequentially("123456");
  await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");
  await password.evaluate((element) => (element as HTMLInputElement).blur());
  await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
});

async function captureResponsiveScreenshots(page: Page, testInfo: TestInfo, pageName: string) {
  const originalViewport = page.viewportSize();
  const viewports = [
    { width: 1280, height: 900, label: "desktop-1280" },
    { width: 1024, height: 900, label: "desktop-1024" },
    { width: 768, height: 900, label: "tablet-768" },
    { width: 390, height: 844, label: "mobile-390" },
    { width: 360, height: 800, label: "mobile-360" },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    if (viewport.width >= 761 && viewport.width < 1024) {
      await expect.poll(
        () => page.evaluate(() => {
          const shell = document.querySelector<HTMLElement>("[data-workspace-shell]");
          const sidebar = shell?.querySelector<HTMLElement>(":scope > aside");
          const navCopy = shell?.querySelector<HTMLElement>(".workspace-nav-copy");
          return {
            // The approved sidebar/grid transition lasts 200ms. Poll until
            // the responsive layout settles instead of sampling its start frame.
            sidebarWidth: Math.round(sidebar?.getBoundingClientRect().width ?? 0),
            navCopyDisplay: navCopy ? getComputedStyle(navCopy).display : "missing",
          };
        }),
        {
          timeout: 1500,
          message: `Sidebar harus selesai menjadi rail 76px pada viewport ${viewport.width}px`,
        },
      ).toEqual({ sidebarWidth: 76, navCopyDisplay: "none" });
    }

    if (viewport.width <= 760) {
      const mobileNavigation = await page.evaluate(() => {
        const nav = document.querySelector<HTMLElement>(
          ".admin-sidebar-nav, .tutor-sidebar-nav, .student-sidebar-nav",
        );
        const copy = nav?.querySelector<HTMLElement>(".workspace-nav-copy");
        if (!nav) throw new Error("Bottom navigation is missing.");
        const style = getComputedStyle(nav);
        const rect = nav.getBoundingClientRect();
        return {
          labelDisplay: copy ? getComputedStyle(copy).display : "missing",
          background: style.backgroundColor,
          backdropFilter: style.backdropFilter,
          left: rect.left,
          right: rect.right,
          bottom: rect.bottom,
        };
      });
      expect(mobileNavigation.labelDisplay, "Bottom bar smartphone hanya boleh menampilkan ikon").toBe("none");
      expect(mobileNavigation.background, "Bottom bar harus memakai warna solid/opaque").toMatch(/^rgb\(/);
      expect(mobileNavigation.backdropFilter, "Bottom bar tidak boleh memakai blur/glassmorphism").toBe("none");
      expect(mobileNavigation.left).toBe(0);
      expect(mobileNavigation.right).toBe(viewport.width);
      expect(mobileNavigation.bottom).toBe(viewport.height);
    }

    await expect(page.locator("main").first()).toBeVisible();
    // Capture from a deterministic top-of-page state. Sticky headers, fixed
    // mobile navigation, and keyboard skip links otherwise appear mid-page
    // in full-page screenshots and can falsely look like content overlap.
    await page.evaluate(() => {
      window.scrollTo(0, 0);
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });
    await page.waitForTimeout(150);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(
      hasHorizontalOverflow,
      `${pageName} mengalami horizontal overflow pada viewport ${viewport.width}px`,
    ).toBe(false);

    const screenshot = await page.screenshot({ fullPage: true, animations: "disabled" });
    await testInfo.attach(`${pageName}-${viewport.label}`, {
      body: screenshot,
      contentType: "image/png",
    });
  }

  if (originalViewport) await page.setViewportSize(originalViewport);
}

test.describe("Aksesibilitas keyboard & halaman publik", () => {
  test("skip link, navigasi keyboard tab masuk, dan halaman akses ditolak berfungsi", async ({ page }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Lewati ke konten utama" });
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");

    const studentTab = page.getByRole("tab", { name: "Siswa" });
    const staffTab = page.getByRole("tab", { name: "Tutor" });
    await expect(studentTab).toHaveAttribute("aria-selected", "true");

    await studentTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(staffTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByLabel("Email Tutor / Admin")).toBeVisible();

    await page.keyboard.press("ArrowLeft");
    await expect(studentTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByLabel("Nomor WhatsApp")).toBeVisible();
    await expect(page.getByLabel("MPIN (6 digit angka)")).toBeVisible();

    const mascot = page.locator(".v6-mascot-image.is-visible");
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    const phone = page.getByLabel("Nomor WhatsApp");
    const mpin = page.getByLabel("MPIN (6 digit angka)");
    await phone.focus();
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await phone.pressSequentially("081234");
    await expect(mascot).toHaveAttribute("src", "/mascot/typing.webp");
    await phone.evaluate((element) => (element as HTMLInputElement).blur());
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await mpin.focus();
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await mpin.pressSequentially("123456");
    await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");
    const studentEye = page.getByRole("button", { name: "Tahan untuk melihat MPIN" });
    await studentEye.hover();
    await page.mouse.down();
    await expect(mascot).toHaveAttribute("src", "/mascot/peek.webp");
    await page.mouse.up();
    await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");

    await staffTab.click();
    const staffEmail = page.getByLabel("Email Tutor / Admin");
    const staffPassword = page.locator("#staff-password");
    await staffEmail.focus();
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await staffEmail.pressSequentially("tutor@example.com");
    await expect(mascot).toHaveAttribute("src", "/mascot/typing.webp");
    await staffEmail.evaluate((element) => (element as HTMLInputElement).blur());
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await staffPassword.focus();
    await expect(mascot).toHaveAttribute("src", "/mascot/idle.webp");
    await staffPassword.pressSequentially("sample-password");
    await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");
    const staffEye = page.getByRole("button", { name: "Tahan untuk melihat kata sandi" });
    await staffEye.hover();
    await page.mouse.down();
    await expect(mascot).toHaveAttribute("src", "/mascot/peek.webp");
    await page.mouse.up();
    await expect(mascot).toHaveAttribute("src", "/mascot/cover-eyes.webp");

    await page.goto("/akses-ditolak");
    await expect(page.getByRole("heading", { name: "Akses Ditolak" })).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Lewati ke konten utama" })).toBeFocused();
  });
});

test.describe("Alur inti pembelajaran (khusus akun dummy Joni)", () => {
  test.skip(
    !hasFullE2ECredentials,
    "Membutuhkan secret akun uji E2E_STUDENT_PHONE, E2E_STUDENT_MPIN, E2E_TUTOR_EMAIL, E2E_TUTOR_PASSWORD, E2E_ADMIN_EMAIL, dan E2E_ADMIN_PASSWORD.",
  );

  test("alur belajar Joni, Tutor, dan Admin berjalan end-to-end serta menyimpan screenshot responsif", async ({ page }, testInfo) => {
    // This authenticated cross-role scenario includes many page transitions and responsive captures.
    // Give this scenario headroom without increasing the timeout for unrelated tests.
    test.setTimeout(120_000);

    // Lindungi akun/data Production: E2E_BASE_URL tidak boleh menunjuk domain Production.
    if (E2E_BASE_URL) {
      expect(new URL(E2E_BASE_URL).hostname.toLowerCase()).not.toBe("bits2bytes.vercel.app");
    }

    // 1. Ambil meeting dan peserta Joni dari jadwal Tutor. Release dilakukan setelah Admin.
    // Ambil meeting dari kartu laporan Joni agar meeting/topic/enrollment sudah memenuhi
    // syarat laporan; jangan memakai tombol batch "Buka topik" yang merilis ke seluruh kelas.
    await loginAsStaff(page, TUTOR_EMAIL, TUTOR_PASSWORD, "/tutor");
    await expect(page.locator(".tutor-sidebar-nav").getByRole("link", { name: "Laporan Sesi", exact: true })).toBeVisible();
    await page.goto("/tutor/reports");
    await expect(page.getByRole("button", { name: /Belum Dilaporkan/ })).toBeVisible();
    const preflightJoniCard = page
      .locator(".tutor-report-target")
      .filter({ has: page.locator("h2").filter({ hasText: /\bJoni\b/i }) })
      .filter({ has: page.locator('a[href^="/tutor/reports/"]') })
      .first();
    await expect(preflightJoniCard, "Tutor harus menemukan jadwal/topik aktif milik Joni sebelum E2E belajar").toBeVisible();
    const preflightReportLink = preflightJoniCard.getByRole("link", { name: /Buka Laporan|Lihat \/ Edit Laporan/ });
    const preflightHref = await preflightReportLink.getAttribute("href");
    const preflightMatch = preflightHref?.match(/^\/tutor\/reports\/(\d+)\/([0-9a-f-]{36})$/i);
    expect(preflightMatch, "Kartu Joni harus menunjuk ke meeting dan student ID yang valid").not.toBeNull();
    const releaseMeetingId = preflightMatch![1];
    const joniStudentId = preflightMatch![2];
    // Akhiri sesi Tutor sebelum login Admin. Tanpa ini, server akan mengenali
    // sesi Tutor saat /?tab=staff dibuka dan langsung redirect ke /tutor.
    await signOutViaBrowser(page);

    // 2. Admin membuka satu topik untuk Joni SEBELUM Tutor release. Urutan ini
    // memastikan UI Admin menguji akses admin_release secara eksplisit, bukan
    // menganggap topik yang sudah dibuka Tutor sebagai hasil Admin.
    await loginAsStaff(page, ADMIN_EMAIL, ADMIN_PASSWORD, "/admin");

    // The Pengguna menu redirects to the canonical student list route. Its
    // active state must remain Pengguna rather than falling back to Beranda.
    await page.getByRole("link", { name: "Pengguna", exact: true }).click();
    await expect(page).toHaveURL(/\/admin\/students(?:$|[?#])/);
    const adminNavigation = page.locator(".admin-sidebar-nav");
    await expect(adminNavigation.getByRole("link", { name: "Pengguna" })).toHaveAttribute("aria-current", "page");
    await expect(adminNavigation.getByRole("link", { name: "Beranda" })).not.toHaveAttribute("aria-current", "page");

    await page.goto(`/admin/students/${joniStudentId}/topics`);
    const topicRows = page.locator(".admin-student-module-row");
    const configuredTopicRow = TARGET_TOPIC_ID ? page.locator(`[data-topic-id="${TARGET_TOPIC_ID}"]`) : null;
    const configuredTopicExists = configuredTopicRow ? await configuredTopicRow.count() > 0 : false;
    const adminTopicCandidate = configuredTopicExists ? configuredTopicRow! : topicRows.first();
    await expect(adminTopicCandidate, "Admin harus memiliki minimal satu topik terbit pada modul aktif Joni").toBeVisible();
    const adminReleasedTopicId = await adminTopicCandidate.getAttribute("data-topic-id");
    expect(adminReleasedTopicId, "Baris topik Admin harus memiliki ID stabil").toMatch(/^[0-9]+$/);

    const adminTopicRow = page.locator(`[data-topic-id="${adminReleasedTopicId}"]`);
    const adminUnlockButton = adminTopicRow.getByRole("button", { name: "Buka Topik", exact: true });
    if (await adminUnlockButton.count()) {
      // Jalur UI normal: topik masih terkunci, Admin membuka dari dashboard.
      await expect(adminUnlockButton).toBeEnabled();
      await adminUnlockButton.click();
      await expect(adminTopicRow.getByText("Sudah dibuka")).toBeVisible();
      await expect(adminTopicRow.getByRole("button", { name: "Terbuka" })).toBeDisabled();
    } else {
      // Data Joni dapat sudah terbuka oleh run E2E sebelumnya/Tutor. Jangan
      // mereset progres atau mengunci ulang; uji Admin release API secara idempotent.
      await expect(adminTopicRow.getByText("Sudah dibuka")).toBeVisible();
      const adminReleaseResult = await page.evaluate(async ({ studentId, topicId }) => {
        const response = await fetch(`/api/admin/students/${studentId}/release-topic`, {
          method: "POST",
          credentials: "same-origin",
          cache: "no-store",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topicId: Number(topicId) }),
        });
        return { ok: response.ok, status: response.status, body: await response.json() as { success?: boolean; error?: string; message?: string } };
      }, { studentId: joniStudentId, topicId: adminReleasedTopicId });
      expect(
        adminReleaseResult.ok && adminReleaseResult.body.success,
        `Admin release idempotent untuk Joni gagal. HTTP ${adminReleaseResult.status}: ${adminReleaseResult.body.error ?? adminReleaseResult.body.message ?? "tanpa detail"}`,
      ).toBe(true);
      await page.reload();
      await expect(adminTopicRow.getByText("Sudah dibuka")).toBeVisible();
    }
    await signOutViaBrowser(page);


    // 3. Tutor hanya merilis topik yang melekat pada meeting dan peserta Joni.
    // Ini dilakukan setelah Admin agar kedua sumber release diuji terpisah.
    await loginAsStaff(page, TUTOR_EMAIL, TUTOR_PASSWORD, "/tutor");
    const releaseResult = await page.evaluate(async ({ meetingId, studentId }) => {
      const response = await fetch(`/api/tutor/classes/${meetingId}/release-topic`, {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId }),
      });
      return { ok: response.ok, status: response.status, body: await response.json() as { success?: boolean; error?: string; message?: string } };
    }, { meetingId: releaseMeetingId, studentId: joniStudentId });
    expect(
      releaseResult.ok && releaseResult.body.success,
      `Tutor harus merilis topik hanya untuk Joni. HTTP ${releaseResult.status}: ${releaseResult.body.error ?? releaseResult.body.message ?? "tanpa detail"}`,
    ).toBe(true);
    await signOutViaBrowser(page);

    // 3. Login siswa dummy Joni dan pastikan kredensial memang mengarah ke Joni.
    await page.goto("/");
    await page.getByLabel("Nomor WhatsApp").fill(STUDENT_PHONE);
    await page.getByLabel("MPIN (6 digit angka)").fill(STUDENT_MPIN);
    await page.getByRole("button", { name: "Masuk ke Ruang Belajar" }).click();
    await page.waitForURL(/\/student/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Halo,\s*Joni\b/i);
    await page.setViewportSize({ width: 390, height: 844 });
    await assertIconOnlySolidBottomNavigation(page, ".student-sidebar-nav", 4);
    await page.setViewportSize({ width: 1280, height: 900 });
    // Assert actual browser-computed colors in both modes; element visibility alone
    // cannot catch CSS specificity regressions. Restore Light before screenshots.
    const modeButton = page.locator(".student-topbar .workspace-theme-mode-button");
    await expect(modeButton).toBeVisible();
    const currentMode = await page.evaluate(() => document.documentElement.dataset.mode);
    if (currentMode === "dark") {
      await modeButton.click();
      await page.waitForFunction(() => document.documentElement.dataset.mode === "light");
    }
    await assertStudentHeroColors(page, "light");
    await modeButton.click();
    await page.waitForFunction(() => document.documentElement.dataset.mode === "dark");
    await assertStudentHeroColors(page, "dark");
    await modeButton.click();
    await page.waitForFunction(() => document.documentElement.dataset.mode === "light");
    await assertStudentHeroColors(page, "light");

    await captureResponsiveScreenshots(page, testInfo, "student-dashboard");

    // 2. Dokumentasikan Quest Map Joni, lalu pilih topik aktif untuk alur belajar.
    await page.goto("/student/lessons");
    await expect(page.getByRole("heading", { level: 1, name: "Petualangan Coding" })).toBeVisible();
    const questProgressFill = page.locator(".quest-adventure-progress-track > span").first();
    await expect(questProgressFill, "Quest Map progress fill must be lime").toBeVisible();
    await expect(questProgressFill).toHaveCSS("background-color", "rgb(183, 228, 50)");
    await captureResponsiveScreenshots(page, testInfo, "student-quest-map");

    // Quest Map must expose the exact topic just released by Admin.
    const topicPath = `/student/lessons/${adminReleasedTopicId}`;
    const releasedTopicLink = page.locator(`a.quest-topic-card[href="${topicPath}"]`);
    await expect(releasedTopicLink, `Quest Map Joni harus menampilkan topik Admin release (${adminReleasedTopicId})`).toBeVisible();
    const topicId = adminReleasedTopicId!;

    await page.goto(topicPath);
    await expect(
      page.locator("main.lesson-workspace h1"),
      `Workspace untuk topik Admin release ${topicId} harus terbuka; URL aktual: ${page.url()}`,
    ).toBeVisible();
    await expect(page.locator("main.lesson-workspace .lesson-stage-card")).toBeVisible();
    const lessonWorkflowFill = page.locator('main.lesson-workspace [role="progressbar"] > div').first();
    await expect(lessonWorkflowFill, "Lesson workflow progress fill must be lime").toBeVisible();
    await expect(lessonWorkflowFill).toHaveCSS("background-color", "rgb(183, 228, 50)");
    await captureResponsiveScreenshots(page, testInfo, "student-lesson-brief");

    // 3. Selesaikan Brief -> Materi + Praktik -> Cek -> Refleksi opsional -> Tantangan -> Kirim Tugas.
    const reflectionE2EAnswer = "Aku belajar membuat sprite bergerak. (Uji refleksi E2E)";
    let lessonNodeResponsiveCaptured = false;
    let reflectionWasSaved = false;
    let reflectionResponsiveCaptured = false;
    for (let step = 0; step < 30; step += 1) {
      const submissionFormHeading = page.getByRole("heading", { name: "Kirim Tugas Utama" });
      if (await submissionFormHeading.isVisible()) break;

      const activeLessonNodes = page.locator("main.lesson-workspace .lesson-node");
      if (!lessonNodeResponsiveCaptured && await activeLessonNodes.count()) {
        await expect(activeLessonNodes).toHaveCount(1);
        await captureResponsiveScreenshots(page, testInfo, "student-lesson-material");
        lessonNodeResponsiveCaptured = true;
      }

      const checkOptions = page.getByRole("radio");
      if (await checkOptions.count()) {
        const selectedOption = page.getByRole("radio", { checked: true });
        if (!(await selectedOption.count())) await checkOptions.first().check();
        await expect(page.getByRole("status").filter({ hasText: /jawabanmu tepat|belum tepat/i })).toBeVisible();
      }

      const reflectionQuestion = page.getByText(/Apa hal baru yang kamu pelajari hari ini/);
      if (await reflectionQuestion.isVisible()) {
        await expect(page.getByText(/Bagian mana yang paling kamu sukai/)).toBeVisible();
        await expect(page.getByText(/Bagian mana yang masih terasa sulit/)).toBeVisible();
        const reflectionFields = page.locator('textarea[maxlength="2000"]');
        await expect(reflectionFields).toHaveCount(3);
        if (await reflectionFields.first().isEnabled()) {
          await reflectionFields.first().fill(reflectionE2EAnswer);
          await expect(page.getByRole("status").filter({ hasText: "Jawaban tersimpan otomatis" })).toBeVisible({ timeout: 10_000 });
          await page.reload();
          await expect(page.getByText(/Apa hal baru yang kamu pelajari hari ini/)).toBeVisible();
          await expect(page.locator('textarea[maxlength="2000"]').first()).toHaveValue(reflectionE2EAnswer);
          reflectionWasSaved = true;
        } else {
          await expect(page.getByText(/Penyimpanan refleksi belum tersedia/i)).toBeVisible();
        }
        if (!reflectionResponsiveCaptured) {
          await captureResponsiveScreenshots(page, testInfo, "student-topic-reflection");
          reflectionResponsiveCaptured = true;
        }
      }

      const skipChallengeButton = page.getByRole("button", { name: "Lewati tantangan" });
      if (await skipChallengeButton.isVisible()) {
        // Tombol bisa sementara disabled saat penyimpanan progres berlangsung.
        await expect(skipChallengeButton).toBeEnabled({ timeout: 10_000 });
        await skipChallengeButton.click();
        await expect(page.getByRole("heading", { name: "Kirim Tugas Utama" })).toBeVisible();
        continue;
      }

      const nextButton = page.getByRole("button", { name: /Selanjutnya →|Lanjut ke Tantangan →|Lanjut ke Kirim tugas →/ });
      if (await nextButton.isVisible()) {
        await nextButton.click();
        await page.waitForTimeout(300);
      } else {
        break;
      }
    }

    // 4. Kirim tugas utama jika form pengumpulan terbuka.
    const submitProjectButton = page.getByRole("button", {
      name: /Kirim tugas utama|Kirim revisi tugas/,
    });
    if (await submitProjectButton.isVisible()) {
      await page.getByLabel(/Tautan proyek/i).fill("https://scratch.mit.edu/projects/100000001");
      await page.getByLabel(/Catatan proyek/i).fill("Pengumpulan tugas E2E alur inti Bits2Bytes untuk akun dummy Joni.");
      await submitProjectButton.click();
      await expect(page.getByText(/berhasil dikirim|Menunggu peninjauan Tutor|disetujui Tutor/i)).toBeVisible();
    }

    await signOutViaBrowser(page);

    // 5. Tutor login dan screenshot dashboard. Semua tindakan laporan wajib memilih kartu Joni.
    await loginAsStaff(page, TUTOR_EMAIL, TUTOR_PASSWORD, "/tutor");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".tutor-topbar .tutor-brand")).toBeVisible();
    await expect(page.locator(".tutor-topbar .workspace-topbar-tools > span")).toHaveText("Belajar · Praktik · Berkarya");
    await expect(page.locator(".tutor-topbar .workspace-topbar-tools .workspace-theme-control")).toBeVisible();
    await assertIconOnlySolidBottomNavigation(page, ".tutor-sidebar-nav", 4);
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(page.locator(".tutor-topbar .tutor-brand")).toBeVisible();
    await expect(page.locator(".tutor-topbar .workspace-topbar-tools > span")).toHaveText("Belajar · Praktik · Berkarya");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Halo,/);
    await expect(page.getByRole("heading", { level: 2, name: "Jadwal kelas hari ini" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Siswa yang perlu dinilai" })).toBeVisible();
    await expect(page.locator(".tutor-dashboard-metrics.bento-grid-3 > .tutor-dashboard-metric")).toHaveCount(3);
    await expect(page.locator(".tutor-dashboard-flow.bento-grid-3 > .tutor-dashboard-agenda.bento-span-2")).toBeVisible();
    await captureResponsiveScreenshots(page, testInfo, "tutor-dashboard");

    await page.goto("/tutor/reports");
    const joniCard = page
      .locator(".tutor-report-target")
      .filter({ has: page.locator("h2").filter({ hasText: /\bJoni\b/i }) })
      .filter({ has: page.locator('a[href^="/tutor/reports/"]') })
      .first();
    await expect(joniCard, "Tutor harus menemukan kartu laporan milik Joni").toBeVisible();
    await expect(joniCard.locator("h2")).toContainText(/\bJoni\b/i);
    const joniReportLink = joniCard.getByRole("link", { name: /Buka Laporan|Lihat \/ Edit Laporan/ });
    await expect(joniReportLink).toHaveAttribute("href", /^\/tutor\/reports\/\d+\/[^/]+$/);
    await joniReportLink.click();
    await page.waitForURL(/\/tutor\/reports\/\d+\/[^/]+/);
    const tutorReflection = page.getByRole("region", { name: "Refleksi Siswa" });
    await expect(tutorReflection).toBeVisible();
    if (reflectionWasSaved) {
      await expect(tutorReflection).toContainText(reflectionE2EAnswer);
    } else {
      await expect(tutorReflection).toContainText(/Penyimpanan refleksi belum tersedia/i);
    }

    const radiogroups = page.locator('[role="radiogroup"]');
    const groupCount = await radiogroups.count();
    for (let idx = 0; idx < groupCount; idx += 1) {
      await radiogroups.nth(idx).getByRole("radio", { name: "5 dari 5 bintang" }).click();
    }
    const firstRatingStar = radiogroups.first().getByRole("radio", { name: "5 dari 5 bintang" });
    const starStyle = await firstRatingStar.evaluate((element) => ({
      fill: getComputedStyle(element).color,
      outline: getComputedStyle(element).getPropertyValue("-webkit-text-stroke-color"),
      outlineWidth: getComputedStyle(element).getPropertyValue("-webkit-text-stroke-width"),
    }));
    expect(starStyle.fill).toBe("rgb(250, 204, 21)");
    expect(starStyle.outline).toBe("rgb(161, 98, 7)");
    expect(starStyle.outlineWidth).toBe("1px");

    const tutorNoteField = page.getByLabel(/Catatan Tutor/i);
    // Selalu tulis marker unik/deterministik agar draft lama dari run sebelumnya
    // tidak membuat assertion Parent Hub membandingkan catatan yang salah.
    const e2eTutorNote = `Perkembangan belajar sangat baik dan aktif mencoba solusi selama sesi. (Uji E2E Joni ${Date.now()})`;
    await tutorNoteField.fill(e2eTutorNote);

    await page.getByRole("button", { name: "Simpan Draf" }).click();
    await expect(page.getByText(/Draf laporan tersimpan/i)).toBeVisible();

    const submitReportButton = page.getByRole("button", { name: "Kirim Laporan" });
    await expect(submitReportButton).toBeEnabled();
    await submitReportButton.click();
    await expect(page.getByText(/Laporan berhasil dikirim/i)).toBeVisible();

    const approveButton = page.getByRole("button", { name: "Setujui Proyek" });
    if (await approveButton.isVisible()) {
      await page.getByLabel("Catatan untuk siswa").fill("Karya sudah rapi dan berjalan sesuai tujuan belajar. (Uji E2E Joni)");
      await approveButton.click();
      await expect(page.getByText(/Proyek berhasil disetujui/i)).toBeVisible();
    }

    await signOutViaBrowser(page);

    // 6. Joni mengerjakan Quiz topik setelah laporan Tutor dikirim.
    await page.goto("/");
    await page.getByLabel("Nomor WhatsApp").fill(STUDENT_PHONE);
    await page.getByLabel("MPIN (6 digit angka)").fill(STUDENT_MPIN);
    await page.getByRole("button", { name: "Masuk ke Ruang Belajar" }).click();
    await page.waitForURL(/\/student/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Halo,\s*Joni\b/i);

    if (topicId) {
      await page.goto(`/student/lessons/${topicId}/quiz`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      for (let q = 0; q < 10; q += 1) {
        const doneHeading = page.getByRole("heading", { name: /Kesempatan Kuis sudah selesai/i });
        if (await doneHeading.isVisible()) break;

        const finishButton = page.getByRole("button", { name: "Selesaikan Kuis" });
        if (await finishButton.isVisible()) {
          await finishButton.click();
          await expect(page.getByText(/HASIL PERCOBAAN/i)).toBeVisible();
          break;
        }

        const firstOption = page.locator(".student-quiz-option input[type='radio']").first();
        if (await firstOption.isVisible()) {
          await firstOption.check();
          await page.getByRole("button", { name: "Kirim Jawaban" }).click();
          const continueButton = page.getByRole("button", {
            name: /Lanjut ke pertanyaan berikutnya →|Lihat penyelesaian Kuis →/,
          });
          await expect(continueButton).toBeVisible({ timeout: 15_000 });
          await continueButton.click();
          continue;
        }
        break;
      }
    }

    // 7. Parent Hub harus menampilkan laporan dan Catatan Tutor yang baru dikirim untuk Joni.
    await page.goto("/student/parent-hub");
    await expect(page.getByRole("heading", { name: "Catatan Tutor Terbaru" })).toBeVisible();
    const tutorReportRegion = page.getByRole("region", { name: "Catatan Tutor terbaru" });
    const latestTutorReport = tutorReportRegion.locator(".parent-hub-report").first();
    await expect(latestTutorReport.getByText(e2eTutorNote, { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Perkembangan Belajar" })).toBeVisible();
    const parentProgressFill = page.locator(".parent-hub-progress-track > span").first();
    await expect(parentProgressFill, "Parent Hub progress fill must be lime").toBeVisible();
    await expect(parentProgressFill).toHaveCSS("background-color", "rgb(183, 228, 50)");
    await expect(page.locator(".parent-hub-topic")).toHaveCount(16);
    await captureResponsiveScreenshots(page, testInfo, "student-parent-hub");

    await page.setViewportSize({ width: 390, height: 844 });
    const quickSummary = page.locator(".parent-hub-topic-quick").first();
    const quickColumns = await quickSummary.evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.split(" ").length,
    );
    expect(quickColumns, "Ringkasan topik mobile harus memakai dua kolom yang mudah dibaca").toBe(2);
    await expect(quickSummary.locator("> div").nth(2)).toHaveCSS("grid-column-start", "1");
    await expect(quickSummary.locator("> div").nth(2)).toHaveCSS("grid-column-end", "-1");

    await signOutViaBrowser(page);

    // 8. Admin login dan screenshot dashboard; halaman operasional diverifikasi setelahnya.
    await page.goto("/?tab=staff");
    await page.getByLabel("Email Tutor / Admin").fill(ADMIN_EMAIL);
    await page.getByRole("textbox", { name: "Kata sandi" }).fill(ADMIN_PASSWORD);
    await page.getByRole("button", { name: "Masuk sebagai Tutor" }).click();
    await page.waitForURL(/\/admin(?:\/|$)/, { waitUntil: "commit", timeout: 30000 });

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".admin-topbar .admin-brand")).toBeVisible();
    await expect(page.locator(".admin-topbar .workspace-topbar-tools > span")).toHaveText("Belajar · Praktik · Berkarya");
    await expect(page.locator(".admin-topbar .workspace-topbar-tools .workspace-theme-control")).toBeVisible();
    // The <aside> remains the sidebar shell; the navigation grid itself is the fixed bottom bar.
    await assertIconOnlySolidBottomNavigation(page, ".admin-sidebar-nav", 6);
    const adminMobileColumns = await page.locator(".admin-sidebar-nav").evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.split(" ").length,
    );
    expect(adminMobileColumns, "Navigasi Admin mobile harus memiliki enam kolom seimbang").toBe(6);
    await expect(page.locator(".admin-sidebar-nav .workspace-nav-link")).toHaveCount(5);
    await expect(page.locator(".admin-sidebar-footer .workspace-logout-button")).toHaveCount(1);
    const adminMobileTargets = await page
      .locator(".admin-sidebar-nav .workspace-nav-link, .admin-sidebar-footer .workspace-logout-button")
      .evaluateAll((elements) =>
        elements.map((element) => {
          const rect = element.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        }),
      );
    expect(adminMobileTargets).toHaveLength(6);
    expect(adminMobileTargets.every((target) => target.width >= 48 && target.height >= 48)).toBe(true);
    await expect(page.locator('.admin-sidebar-nav a[href="/admin"]')).toHaveAttribute("aria-current", "page");
    const mobileInactiveNavBorder = await page.locator('.admin-sidebar-nav .workspace-nav-link:not(.is-active)').first().evaluate((element) => getComputedStyle(element).borderTopColor);
    expect(mobileInactiveNavBorder, "Link Admin nonaktif di Light Mode tidak memiliki outline").toBe("rgba(0, 0, 0, 0)");

    await page.getByRole("button", { name: /Light mode aktif/ }).click();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
    await expect(page.locator(".admin-brand .workspace-brand-logo--dark")).toBeVisible();
    await expect(page.locator(".admin-brand .workspace-brand-logo--dark")).toHaveAttribute("src", "/logo/b2b-white-128.webp");
    await page.getByRole("button", { name: /Dark mode aktif/ }).click();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
    await expect(page.locator(".admin-brand .workspace-brand-logo--light")).toBeVisible();

    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(page.locator(".admin-topbar .admin-brand")).toBeVisible();
    await expect(page.locator(".admin-topbar .admin-brand small")).toHaveCount(0);
    await expect(page.locator(".admin-topbar .admin-topbar-title")).toHaveText("Ruang Admin");
    const desktopInactiveNavBorder = await page.locator('.admin-sidebar-nav .workspace-nav-link:not(.is-active)').first().evaluate((element) => getComputedStyle(element).borderTopColor);
    expect(desktopInactiveNavBorder, "Link Admin nonaktif desktop di Light Mode tidak memiliki outline").toBe("rgba(0, 0, 0, 0)");
    await expect(page.locator(".admin-topbar .workspace-topbar-tools > span")).toHaveText("Belajar · Praktik · Berkarya");

    await expect(page.getByRole("heading", { name: "Beranda" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ringkasan hari ini" })).toBeVisible();
));
      const rangeNav = page.getByRole("navigation", { name: "Rentang sesi belum dilaporkan" });
      await expect(rangeNav.getByRole("link", { name: range.label, exact: true })).toHaveAttribute("aria-current", "page");
      const incompleteReportMetric = page.locator(".admin-operations-metric").filter({
        has: page.locator("span", { hasText: "Sesi belum dilaporkan" }),
      });
      await expect(incompleteReportMetric).toHaveCount(1);
      await expect(incompleteReportMetric.locator("span").first()).toHaveText(
        range.value === "all"
          ? "Sesi belum dilaporkan · total historis"
          : `Sesi belum dilaporkan · ${range.label}`,
      );
      await expect(incompleteReportMetric.locator("strong")).toHaveText(/^\\d+$/);
    }
    await page.goto("/admin?reportRange=unknown");
    const fallbackRangeNav = page.getByRole("navigation", { name: "Rentang sesi belum dilaporkan" });
    await expect(fallbackRangeNav.getByRole("link", { name: "7 hari terakhir", exact: true })).toHaveAttribute("aria-current", "page");
    await expect(page.locator(".admin-operations-metric").filter({
      has: page.locator("span", { hasText: "Sesi belum dilaporkan" }),
    }).locator("span").first()).toHaveText("Sesi belum dilaporkan · 7 hari terakhir");
    await page.goto("/admin");
    const collapseSidebar = page.getByRole("button", { name: "Ciutkan navigasi" });
    await collapseSidebar.click();
    const adminSidebar = page.locator(".admin-sidebar");
    await expect(adminSidebar.locator(".workspace-nav-copy").first()).toBeHidden();
    await expect(adminSidebar.locator(".workspace-nav-icon svg").first()).toBeVisible();
    const compactLogout = adminSidebar.locator(".admin-sidebar-footer .workspace-logout-button");
    await expect(compactLogout.locator("span")).toBeHidden();
    await expect(compactLogout.locator("svg")).toBeVisible();
    const logoutColor = await compactLogout.evaluate((element) => getComputedStyle(element).color);
    expect(logoutColor).toMatch(/^rgb\((185, 28, 28|254, 202, 202)\)$/);
    await page.getByRole("button", { name: "Perluas navigasi" }).click();
    await expect(adminSidebar.locator(".workspace-nav-copy").first()).toBeVisible();
    await expect(compactLogout.locator("span")).toBeVisible();
    await expect(page.getByText("NAVIGASI CEPAT")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Perlu Perhatian" })).toBeVisible();
    await expect(page.locator(".admin-overview-shortcuts a", { hasText: "Buat jadwal kelas" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Buat jadwal kelas/ })).toHaveAttribute("href", "/admin/schedule");
    await captureResponsiveScreenshots(page, testInfo, "admin-dashboard");

    await page.goto("/admin/students");
    await expect(page.getByRole("heading", { name: "Kelola Siswa" })).toBeVisible();

    await page.goto("/admin/operations/reports", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "Laporan Progres Bulanan" })).toBeVisible();
  });
});
