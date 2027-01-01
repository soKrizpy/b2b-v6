import { expect, test } from "@playwright/test";

const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL?.trim() ?? "";
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD?.trim() ?? "";

test("Admin can download certificate preview as PNG without invoking browser print", async ({ page }) => {
  test.skip(!ADMIN_EMAIL || !ADMIN_PASSWORD, "E2E_ADMIN_EMAIL/E2E_ADMIN_PASSWORD are required for the authenticated certificate flow.");

  await page.addInitScript(() => {
    Object.defineProperty(window, "print", {
      configurable: true,
      value: () => {
        throw new Error("window.print() must not be called by certificate PNG export");
      },
    });
  });

  await page.goto("/?tab=staff");
  await page.getByLabel("Email Tutor / Admin").fill(ADMIN_EMAIL);
  await page.getByRole("textbox", { name: "Kata sandi" }).fill(ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Masuk sebagai Tutor" }).click();
  await page.waitForURL((url) => url.pathname === "/admin" || url.pathname.startsWith("/admin/"), { timeout: 30_000 });

  await page.goto("/admin/operations/certificates/preview?tier=excellent");
  const downloadButton = page.getByRole("button", { name: "Unduh PNG" });
  await expect(downloadButton).toBeVisible();

  const downloadPromise = page.waitForEvent("download");
  await downloadButton.click();
  await expect(page.getByRole("button", { name: "Menyiapkan PNG..." })).toBeVisible();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe("B2B-20261231-PREVIEW01-excellent.png");
  expect(await download.failure()).toBeNull();
  await expect(page.getByRole("button", { name: "Unduh PNG" })).toBeVisible();
});
