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
    await expect(firstRow.getByRole("link", { name: "Edit Data" })).toBeVisible();
    await expect(firstRow.getByRole("link", { name: "Buka Topik" })).toBeVisible();
    await expect(firstRow.getByRole("button", { name: "Tampilkan MPIN" })).toBeVisible();
    await expect(firstRow.getByRole("link", { name: "Kelola MPIN" })).toBeVisible();

    const appearance = await page.evaluate(() => {
      const root = document.documentElement;
      const row = document.querySelector<HTMLElement>(".admin-student-row");
      const primary = document.querySelector<HTMLElement>(".admin-students-add");
      if (!row || !primary) throw new Error("Elemen utama daftar siswa tidak ditemukan.");
      return {
        theme: root.getAttribute("data-theme"),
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
      { width: 1024, height: 900, name: "desktop-1024" },
      { width: 768, height: 900, name: "tablet-768" },
      { width: 390, height: 844, name: "mobile-390" },
      { width: 360, height: 800, name: "mobile-360" },
    ]) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await assertNoHorizontalOverflow(page);
      await expect(rows.first()).toBeVisible();
      await page.screenshot({
        path: testInfo.outputPath(`admin-students-${viewport.name}.png`),
        fullPage: true,
      });
    }
  });
});
