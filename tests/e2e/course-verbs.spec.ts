import { resumeDialogs, finishStudy, selectSection } from "./course-helpers";
import { expect, test, type Page } from "@playwright/test";
import { createInitialState } from "../../src/lib/learning";

test.beforeEach(async ({ page }) => { await resumeDialogs(page); });

const saved = (page: Page) => expect(page.locator(".course-save-status")).toHaveText("Progres tersimpan di perangkat ini.");
const heading = (page: Page, name: string) => page.getByRole("heading", { name, exact: true });

test("daily enrichment preserves a completed legacy chapter and its saved answers and notes", async ({ page }) => {
  const state = createInitialState();
  state.roadmap = { stage: "N5", checkpoints: ["N5-0"] };
  state.course = { active: { chapterId: "n5-daily-actions", stepId: "use" }, chapters: {
    "n5-daily-actions": { completedSteps: ["words", "pattern", "check", "listening", "use"], responses: { check: { choice: 2, checked: true } }, notes: { use: "朝、水を飲みます。Catatan sebelum pengayaan." } },
  } };
  await page.goto("/#roadmap");
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  await page.getByLabel("Pilih cadangan JSON").setInputFiles({ name: "daily-legacy.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ state })) });
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Pulihkan cadangan JSON", exact: true }).click();
  await expect(page.getByText("Cadangan berhasil dipulihkan.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await expect(page.locator(".course-chapter-heading")).toContainText("5 dari 6 langkah inti selesai");
  await expect(page.getByLabel("Jawaban atau catatanmu")).toHaveValue(state.course.chapters["n5-daily-actions"].notes.use);
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Cek pemahaman/ }).click();
  await expect(page.getByRole("radio", { name: "を", exact: true })).toBeChecked();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Bengkel rutinitas/ }).click();
  await heading(page, "Bengkel rutinitas: kegiatan, tempat, dan waktu").waitFor();
  await finishStudy(page);
  await expect(page.locator(".course-chapter-heading")).toContainText("6 dari 6 langkah inti selesai");
  await page.getByText("Latihan tambahan · 30 soal", { exact: true }).click();
  await page.getByRole("button", { name: "Soal 1: Objek dan tujuan", exact: true }).click();
  await page.getByRole("radio", { name: "を", exact: true }).click();
  await expect(page.getByRole("radio", { name: "を", exact: true })).toBeChecked();
  await saved(page);
  await page.reload();
  await expect(page.getByRole("radio", { name: "を", exact: true })).toBeChecked();
  await expect(page.locator(".course-chapter-heading")).toContainText("6 dari 6 langkah inti selesai");
});

test("negative chapter completes through saved practice and leads into past tense with audio remediation", async ({ page }) => {
  await page.goto("/#roadmap");
  await page.getByRole("navigation", { name: "Tahapan roadmap" }).getByRole("button", { name: /^N5 / }).click();
  await page.getByRole("button", { name: "Buka bab: Bentuk ない: menyangkal dan meminta jangan", exact: true }).click();
  for (const title of ["Bekal untuk memilih tindakan", "Peta bentuk ない dan pengecualian", "Dari tidak melakukan ke tolong jangan"]) {
    await expect(heading(page, title)).toBeVisible();
    await finishStudy(page);
  }
  await page.getByRole("radio", { name: "本を買ってください。", exact: true }).click();
  await expect(page.getByRole("radio", { name: "本を買ってください。", exact: true })).toBeChecked();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Belum tepat");
  await expect(page.getByRole("button", { name: "Langkah berikutnya →", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Coba lagi", exact: true }).click();
  await page.getByRole("radio", { name: "本を買わないでください。", exact: true }).click();
  await expect(page.getByRole("radio", { name: "本を買わないでください。", exact: true })).toBeChecked();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
  await page.getByRole("button", { name: "Langkah berikutnya →", exact: true }).click();
  await page.getByRole("radio", { name: "Alamat", exact: true }).click();
  await expect(page.getByRole("radio", { name: "Alamat", exact: true })).toBeChecked();
  await expect(page.getByRole("button", { name: "Periksa jawaban", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Gunakan bantuan teks", exact: true }).click();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
  await page.getByRole("button", { name: "Langkah berikutnya →", exact: true }).click();
  await page.getByLabel("Jawaban atau catatanmu").fill("今日は本を買わない。ここに住所を書かないでください。");
  await saved(page);
  await page.getByRole("button", { name: "Catat praktik selesai", exact: true }).click();
  await expect(page.locator(".course-chapter-heading")).toContainText("6 dari 6 langkah inti selesai");
  await saved(page);
  await page.reload();
  await expect(page.getByLabel("Jawaban atau catatanmu")).toHaveValue("今日は本を買わない。ここに住所を書かないでください。");
  await page.getByRole("button", { name: "Bab berikutnya: Bentuk た: bercerita tentang kemarin →", exact: true }).click();
  await expect(heading(page, "Dari bentuk て ke bentuk た")).toBeVisible();
  await page.getByText("Latihan tambahan · 30 soal", { exact: true }).click();
  await page.getByRole("button", { name: "Soal 26: Dengar kejadian lampau", exact: true }).click();
  await expect(page.locator(".course-quiz .japanese-block")).toHaveCount(0);
  await page.getByRole("button", { name: "Gunakan bantuan teks", exact: true }).click();
  await page.getByRole("radio", { name: "Minum kopi", exact: true }).click();
  await expect(page.getByRole("radio", { name: "Minum kopi", exact: true })).toBeChecked();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
  await saved(page);
  await page.reload();
  await expect(page.locator(".course-assisted")).toBeVisible();
  await expect(page.locator(".course-chapter-heading")).toContainText("0 dari 6 langkah inti selesai");
  await page.getByRole("button", { name: "Pelajari lagi: Baca dan susun cerita kemarin", exact: true }).click();
  await expect(heading(page, "Baca dan susun cerita kemarin")).toBeVisible();
});

test("daily, negative and past tables and references fit phone through desktop", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/#roadmap");
  await page.getByRole("navigation", { name: "Tahapan roadmap" }).getByRole("button", { name: /^N5 / }).click();
  for (const item of [
    { slug: "daily", title: "Menyampaikan kegiatan sehari-hari", step: /Bengkel rutinitas/, section: "3. Empat akhir sopan yang berbeda", source: /Yokubi · Basic politeness/ },
    { slug: "nai", title: "Bentuk ない: menyangkal dan meminta jangan", step: /Peta bentuk ない/, section: "Akhiran godan sebelum ない", source: /Yokubi · Negated verbs/ },
    { slug: "ta", title: "Bentuk た: bercerita tentang kemarin", step: /Dari bentuk て/, section: "Peta lampau positif", source: /Yokubi · Past verbs/ },
  ]) {
    await page.getByRole("button", { name: `Buka bab: ${item.title}`, exact: true }).click();
    await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: item.step }).click();
    await selectSection(page, item.section);
    await expect(heading(page, item.section)).toBeVisible();
    await saved(page);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await heading(page, item.section).scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${item.slug} at ${width}`).toBe(true);
      if ([390, 1440].includes(width)) await page.screenshot({ path: `artifacts/revision8-${item.slug}-${width}.png` });
    }
    await page.getByText("Asal materi & bacaan lanjutan", { exact: true }).click();
    await expect(page.getByRole("link", { name: item.source })).toBeVisible();
    await page.getByRole("button", { name: "← Daftar modul & bab", exact: true }).click();
  }
  expect(errors).toEqual([]);
});
