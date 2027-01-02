import { expect, test, type Page, type TestInfo } from "@playwright/test";

const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL?.trim() ?? "";
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD?.trim() ?? "";

async function loginAsAdmin(page: Page) {
  await page.goto("/?tab=staff");
  await page.getByLabel("Email Tutor / Admin").fill(ADMIN_EMAIL);
  await page.getByRole("textbox", { name: "Kata sandi" }).fill(ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Masuk sebagai Tutor" }).click();
  await expect(page).toHaveURL(/\/admin(?:\/|$)/, { timeout: 30_000 });
}

async function assertNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content, `Konten melebar melewati viewport ${dimensions.viewport}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
}

test.describe("Admin Kelola Siswa visual and responsive", () => {
  test.skip(!ADMIN_EMAIL || !ADMIN_PASSWORD, "E2E admin credentials are not configured.");

  test("student list layout, actions, theme colors, and responsive widths", async ({ page }, testInfo: TestInfo) => {
    await loginAsAdmin(page);
    await page.goto("/admin/students");

    await expect(page.getByRole("heading", { name: "Kelola Siswa" })).toBeVisible();
    await expect(page.getByRole("searchbox", { name: "Cari nama siswa" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Tambah Siswa/ })).toBeVisible();

    const rows = page.locator(".admin-student-row");
    await expect(rows.first()).toBeVisible();
    expect(await rows.count(), "Daftar siswa harus memuat minimal satu baris").toBeGreaterThan(0);

    const firstRow = rows.first();
    await expect(firstRow.getByRole("link", { name: "Detail Siswa" })).toBeVisible();
    await expect(firstRow.getByRole("link", { name: "Buka Topik" })).toBeVisible();
    await expect(firstRow.getByRole("button", { name: "Tampilkan MPIN" })).toBeVisible();
    await expect(firstRow.getByRole("link", { name: "Kelola MPIN" })).toHaveCount(0);

    const appearance = await page.evaluate(() => {
      const row = document.querySelector<HTMLElement>(".admin-student-row");
      const primary = document.querySelector<HTMLElement>(".admin-students-add");
      if (!row || !primary) throw new Error("Elemen utama daftar siswa tidak ditemukan.");
      return {
        rowRadius: getComputedStyle(row).borderRadius,
        rowBackground: getComputedStyle(row).backgroundColor,
        primaryBackground: getComputedStyle(primary).backgroundColor,
      };
    });
    expect(appearance.rowRadius).not.toBe("0px");
    expect(appearance.primaryBackground).not.toBe("rgba(0, 0, 0, 0)");
    expect(appearance.rowBackground).not.toBe("rgba(0, 0, 0, 0)");

    for (const viewport of [
      { width: 1280, height: 900, name: "desktop-1280" },
      { width: 1024, height: 768, name: "tablet-landscape-1024" },
      { width: 768, height: 1024, name: "tablet-portrait-768" },
      { width: 430, height: 932, name: "mobile-430" },
      { width: 414, height: 896, name: "mobile-414" },
      { width: 390, height: 844, name: "mobile-390" },
      { width: 360, height: 800, name: "mobile-360" },
      { width: 340, height: 740, name: "mobile-340" },
      { width: 320, height: 720, name: "mobile-320" },
    ]) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await assertNoHorizontalOverflow(page);
      await expect(rows.first()).toBeVisible();
      const targets = await firstRow.locator("a, button").evaluateAll((elements) =>
        elements.map((element) => {
          const rect = element.getBoundingClientRect();
          return { width: rect.width, height: rect.height, left: rect.left, right: rect.right };
        }),
      );
      for (const target of targets) {
        expect(target.width, "Target aksi terlalu sempit").toBeGreaterThanOrEqual(40);
        expect(target.height, "Target aksi terlalu pendek").toBeGreaterThanOrEqual(40);
        expect(target.left).toBeGreaterThanOrEqual(-1);
        expect(target.right).toBeLessThanOrEqual(viewport.width + 1);
      }
      await page.screenshot({
        path: testInfo.outputPath(`admin-students-${viewport.name}.png`),
        fullPage: true,
      });
    }

    // Simulasikan data ekstrem hanya di DOM browser; tidak menyimpan atau mengubah data.
    await firstRow.locator(".admin-student-info strong").evaluate((element) => {
      element.textContent = "Nama Siswa Dengan Nama Sangat Panjang Untuk Uji Tampilan Responsif";
    });
    await firstRow.locator(".admin-student-contact span").evaluate((element) => {
      element.textContent = "628123456789012345678901234567890";
    });
    await firstRow.locator(".admin-student-contact small").first().evaluate((element) => {
      element.textContent = "Kelas dengan keterangan yang sangat panjang untuk menguji pembungkusan teks";
    });
    await page.setViewportSize({ width: 320, height: 720 });
    await assertNoHorizontalOverflow(page);
    const longContent = await firstRow.evaluate((element) => ({
      rowRight: element.getBoundingClientRect().right,
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }));
    expect(longContent.scrollWidth).toBeLessThanOrEqual(longContent.clientWidth + 1);
    expect(longContent.rowRight).toBeLessThanOrEqual(321);

    // Uji kedua tema tanpa menyentuh aksi MPIN.
    const themeToggle = page.getByRole("button", { name: /Ganti ke dark mode/i });
    await expect(themeToggle).toBeVisible();
    await themeToggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await assertNoHorizontalOverflow(page);
    const darkColors = await page.evaluate(() => {
      const row = document.querySelector<HTMLElement>(".admin-student-row");
      const add = document.querySelector<HTMLElement>(".admin-students-add");
      if (!row || !add) throw new Error("Elemen tema tidak ditemukan.");
      return {
        rowBackground: getComputedStyle(row).backgroundColor,
        rowText: getComputedStyle(row.querySelector("strong")!).color,
        addBackground: getComputedStyle(add).backgroundColor,
        addText: getComputedStyle(add).color,
      };
    });
    for (const color of Object.values(darkColors)) {
      expect(color).not.toBe("rgba(0, 0, 0, 0)");
      expect(color).not.toBe("transparent");
    }
    await page.screenshot({ path: testInfo.outputPath("admin-students-dark-mobile.png"), fullPage: true });

    // Kembalikan tema agar preferensi sesi tidak tertinggal.
    await page.getByRole("button", { name: /Ganti ke light mode/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    // Uji pencarian dan reset; query dummy tidak mengubah data.
    const search = page.getByRole("searchbox", { name: "Cari nama siswa" });
    await search.fill("uji-tidak-ada-" + Date.now());
    await search.press("Enter");
    await expect(page.getByText("Tidak ada siswa yang cocok dengan pencarian tersebut.")).toBeVisible();
    await page.getByRole("link", { name: "Atur Ulang" }).click();
    await expect(page.locator(".admin-student-row").first()).toBeVisible();

    await page.locator(".admin-student-row").first().getByRole("link", { name: "Detail Siswa" }).click();
    await expect(page).toHaveURL(/\/admin\/students\/[^/]+\/edit$/);
    await expect(page.getByRole("heading", { name: "Detail Siswa" })).toBeVisible();
    await expect(page.getByLabel("WhatsApp")).toBeVisible();
    await expect(page.getByRole("heading", { name: "MPIN Siswa" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Tampilkan MPIN" })).toBeVisible();
    await expect(page.getByLabel("MPIN baru")).toBeVisible();

    // Mock only the reveal response: verify the detail UI without exposing
    // or changing a real student's credential or creating an audit event.
    await page.route("**/api/admin/students/*/mpin/reveal", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, mpin: "042781" }),
      });
    });
    const currentMpin = page.getByLabel("MPIN saat ini");
    await page.getByRole("button", { name: "Tampilkan MPIN" }).click();
    await expect(currentMpin).toHaveValue("042781");
    await page.getByRole("button", { name: "Sembunyikan MPIN" }).click();
    await expect(currentMpin).toHaveValue("");

    const newMpin = page.getByLabel("MPIN baru");
    await newMpin.fill("042781");
    await expect(newMpin).toHaveValue("042781");
    await expect(page.getByRole("button", { name: "Simpan MPIN" })).toBeEnabled();
    await newMpin.fill("12345");
    await expect(page.getByRole("button", { name: "Simpan MPIN" })).toBeDisabled();
  });
});
