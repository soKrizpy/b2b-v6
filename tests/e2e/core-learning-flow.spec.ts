import { expect, test, type Page } from "@playwright/test";

const STUDENT_PHONE = process.env.E2E_STUDENT_PHONE?.trim() ?? "";
const STUDENT_MPIN = process.env.E2E_STUDENT_MPIN?.trim() ?? "";
const TUTOR_EMAIL = process.env.E2E_TUTOR_EMAIL?.trim() ?? "";
const TUTOR_PASSWORD = process.env.E2E_TUTOR_PASSWORD?.trim() ?? "";
const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL?.trim() ?? "";
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD?.trim() ?? "";
const TARGET_TOPIC_ID = process.env.E2E_TOPIC_ID?.trim() ?? "";

const hasFullE2ECredentials = Boolean(
  STUDENT_PHONE &&
    STUDENT_MPIN &&
    TUTOR_EMAIL &&
    TUTOR_PASSWORD &&
    ADMIN_EMAIL &&
    ADMIN_PASSWORD,
);

async function signOutViaBrowser(page: Page) {
  const logoutButton = page.getByRole("button", { name: /keluar/i });
  if (await logoutButton.count()) {
    await logoutButton.first().click();
    await page.waitForLoadState("networkidle");
  }
  await page.context().clearCookies();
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

    await page.goto("/akses-ditolak");
    await expect(page.getByRole("heading", { name: "Akses Ditolak" })).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Lewati ke konten utama" })).toBeFocused();
  });
});

test.describe("Alur inti pembelajaran (siswa -> topik -> kuis -> tugas -> feedback tutor -> progres admin)", () => {
  test.skip(
    !hasFullE2ECredentials,
    "Membutuhkan secret akun uji E2E_STUDENT_PHONE, E2E_STUDENT_MPIN, E2E_TUTOR_EMAIL, E2E_TUTOR_PASSWORD, E2E_ADMIN_EMAIL, dan E2E_ADMIN_PASSWORD.",
  );

  test("alur belajar lengkap siswa, tutor, dan admin berjalan end-to-end", async ({ page }) => {
    // 1. Login siswa
    await page.goto("/");
    await page.getByLabel("Nomor WhatsApp").fill(STUDENT_PHONE);
    await page.getByLabel("MPIN (6 digit angka)").fill(STUDENT_MPIN);
    await page.getByRole("button", { name: "Masuk ke Ruang Belajar" }).click();
    await page.waitForURL(/\/student/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Halo,/);

    // 2. Buka Quest Map & pilih topik aktif
    await page.goto("/student/lessons");
    await expect(page.getByRole("heading", { name: "Quest Map" })).toBeVisible();

    let topicPath = TARGET_TOPIC_ID ? `/student/lessons/${TARGET_TOPIC_ID}` : "";
    if (!topicPath) {
      const unlockedTopicLink = page.locator('a[href^="/student/lessons/"]').first();
      await expect(unlockedTopicLink).toBeVisible();
      topicPath = (await unlockedTopicLink.getAttribute("href")) || "";
    }
    expect(topicPath).toMatch(/^\/student\/lessons\/\d+/);
    const topicIdMatch = topicPath.match(/\/student\/lessons\/(\d+)/);
    const topicId = topicIdMatch ? topicIdMatch[1] : "";

    await page.goto(topicPath);
    await expect(page.locator("main.lesson-workspace h1")).toBeVisible();

    // 3. Selesaikan tahap Brief -> Materi -> Latihan -> Cek -> Tantangan -> Kirim Tugas
    for (let step = 0; step < 30; step += 1) {
      const submissionFormHeading = page.getByRole("heading", { name: "Kirim Tugas Utama" });
      if (await submissionFormHeading.isVisible()) {
        break;
      }

      const checkInputs = page.getByPlaceholder("Ketik jawabanmu dengan bahasamu sendiri di sini...");
      const checkCount = await checkInputs.count();
      if (checkCount > 0) {
        for (let idx = 0; idx < checkCount; idx += 1) {
          const input = checkInputs.nth(idx);
          const current = (await input.inputValue()).trim();
          if (!current) {
            await input.fill(`Jawaban pemahaman uji E2E nomor ${idx + 1}.`);
          }
        }
        const revealButtons = page.getByRole("button", { name: "Lihat panduan jawaban" });
        const revealCount = await revealButtons.count();
        for (let idx = 0; idx < revealCount; idx += 1) {
          const btn = revealButtons.nth(idx);
          if (await btn.isEnabled()) {
            await btn.click();
          }
        }
      }

      const skipChallengeButton = page.getByRole("button", { name: "Lewati tantangan" });
      if (await skipChallengeButton.isVisible()) {
        await skipChallengeButton.click();
        await page.waitForTimeout(300);
        continue;
      }

      const nextButton = page.getByRole("button", { name: /Selanjutnya →|Lanjut ke Kirim tugas →/ });
      if (await nextButton.isVisible()) {
        await nextButton.click();
        await page.waitForTimeout(300);
      } else {
        break;
      }
    }

    // 4. Kirim tugas utama jika form pengumpulan terbuka
    const submitProjectButton = page.getByRole("button", {
      name: /Kirim tugas utama|Kirim revisi tugas/,
    });
    if (await submitProjectButton.isVisible()) {
      await page.getByLabel(/Tautan proyek/i).fill("https://scratch.mit.edu/projects/100000001");
      await page.getByLabel(/Catatan proyek/i).fill("Pengumpulan tugas E2E alur inti Bits2Bytes.");
      await submitProjectButton.click();
      await expect(page.getByText(/berhasil dikirim|Menunggu peninjauan Tutor|disetujui Tutor/i)).toBeVisible();
    }

    await signOutViaBrowser(page);

    // 5. Tutor memberi feedback & mengirim laporan sesi
    await page.goto("/?tab=staff");
    await page.getByLabel("Email Tutor / Admin").fill(TUTOR_EMAIL);
    await page.getByLabel("Kata sandi").fill(TUTOR_PASSWORD);
    await page.getByRole("button", { name: "Masuk sebagai Tutor" }).click();
    await page.waitForURL(/\/tutor/);

    await page.goto("/tutor/reports");
    const reportLink = page.locator('a[href^="/tutor/reports/"]').first();
    await expect(reportLink).toBeVisible();
    await reportLink.click();
    await page.waitForURL(/\/tutor\/reports\/\d+\/.+/);

    const radiogroups = page.locator('[role="radiogroup"]');
    const groupCount = await radiogroups.count();
    for (let idx = 0; idx < groupCount; idx += 1) {
      await radiogroups.nth(idx).getByRole("radio", { name: "5 dari 5 bintang" }).click();
    }

    const tutorNoteField = page.getByLabel(/Tutor's Note/i);
    if (!(await tutorNoteField.inputValue()).trim()) {
      await tutorNoteField.fill("Perkembangan belajar sangat baik dan aktif mencoba solusi selama sesi.");
    }

    await page.getByRole("button", { name: "Simpan Draft" }).click();
    await expect(page.getByText(/Draft laporan tersimpan/i)).toBeVisible();

    const submitReportButton = page.getByRole("button", { name: "Kirim Laporan" });
    await expect(submitReportButton).toBeEnabled();
    await submitReportButton.click();
    await expect(page.getByText(/Laporan berhasil dikirim/i)).toBeVisible();

    const approveButton = page.getByRole("button", { name: "Setujui Proyek" });
    if (await approveButton.isVisible()) {
      await page.getByLabel("Catatan untuk siswa").fill("Karya sudah rapi dan berjalan sesuai tujuan belajar.");
      await approveButton.click();
      await expect(page.getByText(/Proyek berhasil disetujui/i)).toBeVisible();
    }

    await signOutViaBrowser(page);

    // 6. Siswa mengerjakan Quiz topik setelah laporan tutor dikirim
    await page.goto("/");
    await page.getByLabel("Nomor WhatsApp").fill(STUDENT_PHONE);
    await page.getByLabel("MPIN (6 digit angka)").fill(STUDENT_MPIN);
    await page.getByRole("button", { name: "Masuk ke Ruang Belajar" }).click();
    await page.waitForURL(/\/student/);

    if (topicId) {
      await page.goto(`/student/lessons/${topicId}/quiz`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      for (let q = 0; q < 10; q += 1) {
        const doneHeading = page.getByRole("heading", { name: /Kesempatan Quiz sudah selesai/i });
        if (await doneHeading.isVisible()) break;

        const finishButton = page.getByRole("button", { name: "Selesaikan Quiz" });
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
            name: /Lanjut ke pertanyaan berikutnya →|Lihat penyelesaian Quiz →/,
          });
          await continueButton.click();
          continue;
        }
        break;
      }
    }

    // 7. Student Parent Hub must render the submitted report and Tutor note.
    await page.goto("/student/parent-hub");
    await expect(page.getByRole("heading", { name: "Laporan Sesi Tutor" })).toBeVisible();
    await expect(page.getByText("Perkembangan belajar sangat baik dan aktif mencoba solusi selama sesi.")).toBeVisible();

    await signOutViaBrowser(page);

    // 8. Admin memeriksa progres pada dashboard & laporan bulanan
    await page.goto("/?tab=staff");
    await page.getByLabel("Email Tutor / Admin").fill(ADMIN_EMAIL);
    await page.getByLabel("Kata sandi").fill(ADMIN_PASSWORD);
    await page.getByRole("button", { name: "Masuk sebagai Tutor" }).click();
    await page.waitForURL(/\/admin/);

    await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
    await expect(page.getByText("Siswa aktif")).toBeVisible();

    await page.goto("/admin/students");
    await expect(page.getByRole("heading", { name: "Kelola Siswa" })).toBeVisible();

    await page.goto("/admin/operations/reports");
    await expect(page.getByRole("heading", { name: "Monthly Progress Report" })).toBeVisible();
  });
});
