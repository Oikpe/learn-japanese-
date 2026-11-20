import { resumeDialogs, selectSection } from "./course-helpers";
import { expect, test, type Page } from "@playwright/test";
import { createInitialState } from "../../src/lib/learning";

test.beforeEach(async ({ page }) => { await resumeDialogs(page); });

const saved = (page: Page) => expect(page.locator(".course-save-status")).toHaveText("Progres tersimpan di perangkat ini.");

test("optional practice preserves drafts, isolates core progress, filters mistakes, and opens remediation", async ({ page }) => {
  await page.goto("/#roadmap");
  await page.getByRole("button", { name: "Buka bab: Kana kecil, jeda, dan bunyi panjang", exact: true }).click();
  await page.getByText("Latihan tambahan · 30 soal", { exact: true }).click();
  await page.getByRole("button", { name: "Soal 1: Gabungan kecil", exact: true }).click();
  await page.getByRole("radio", { name: "2", exact: true }).click();
  await expect(page.getByRole("radio", { name: "2", exact: true })).toBeChecked();
  await saved(page);
  await page.reload();
  await expect(page.getByRole("radio", { name: "2", exact: true })).toBeChecked();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Belum tepat");
  await page.getByLabel("Tampilkan soal", { exact: true }).selectOption("wrong");
  await expect(page.getByRole("navigation", { name: "Pilih soal tambahan" }).getByRole("button")).toHaveCount(1);
  await page.getByRole("button", { name: /^Pelajari lagi:/ }).click();
  await expect(page.getByRole("heading", { name: "Bengkel bunyi: hitung dan bedakan", exact: true })).toBeVisible();
  await page.getByText("Asal materi & bacaan lanjutan", { exact: true }).click();
  await expect(page.getByRole("link", { name: /IMABI · Kana III/ })).toBeVisible();
  await page.getByText("Latihan tambahan · 30 soal", { exact: true }).click();
  await page.getByRole("button", { name: "Soal 1: Gabungan kecil", exact: true }).click();
  await page.getByRole("button", { name: "Coba lagi", exact: true }).click();
  await page.getByRole("radio", { name: "1", exact: true }).click();
  await expect(page.getByRole("radio", { name: "1", exact: true })).toBeChecked();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Tepat. Jawaban latihan tercatat.");
  await expect(page.locator(".course-chapter-heading")).toContainText("0 dari 5 langkah inti selesai");
  await expect(page.getByRole("navigation", { name: "Pilih soal tambahan" }).getByRole("button")).toHaveCount(0);
  await saved(page);
  await page.reload();
  await expect(page.locator(".course-feedback")).toContainText("Tepat. Jawaban latihan tercatat.");
  await expect(page.locator(".course-bank-nav")).toContainText("1 diperiksa · 1 benar");
  await page.getByRole("button", { name: "Soal berikutnya →", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Gabungan kecil · 02", exact: true })).toBeVisible();
});

test("te-form listening requires audio or assistance and optional response restores from JSON", async ({ page }) => {
  await page.goto("/#roadmap");
  await page.getByRole("navigation", { name: "Tahapan roadmap" }).getByRole("button", { name: /^N5 / }).click();
  await page.getByRole("button", { name: "Buka bab: Bentuk て: menyambung kegiatan dan meminta", exact: true }).click();
  await page.getByText("Latihan tambahan · 30 soal", { exact: true }).click();
  await page.getByLabel("Topik latihan", { exact: true }).selectOption("Dengar instruksi");
  await expect(page.getByRole("navigation", { name: "Pilih soal tambahan" }).getByRole("button")).toHaveCount(6);
  await page.getByRole("button", { name: "Soal 25: Dengar instruksi", exact: true }).click();
  await expect(page.locator(".course-quiz .japanese-block")).toHaveCount(0);
  await page.getByRole("radio", { name: "Menulis nama di sini", exact: true }).click();
  await expect(page.getByRole("radio", { name: "Menulis nama di sini", exact: true })).toBeChecked();
  await expect(page.getByRole("button", { name: "Periksa jawaban", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Gunakan bantuan teks", exact: true }).click();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
  await saved(page);
  await page.reload();
  await expect(page.locator(".course-assisted")).toBeVisible();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
  await expect(page.locator(".course-chapter-heading")).toContainText("0 dari 6 langkah inti selesai");
  const state = createInitialState();
  state.roadmap = { stage: "N5", checkpoints: ["N5-0"] };
  state.course = { active: { chapterId: "n5-te-form", stepId: "extra-v1-te-25" }, chapters: { "n5-te-form": { completedSteps: [], responses: { "extra-v1-te-25": { choice: 0, checked: false } }, notes: {} }, "n5-introductions": { completedSteps: ["words", "pattern", "check", "listening", "use"], responses: { check: { choice: 1, checked: true } }, notes: { use: "Catatan lama" } } } };
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  await page.getByLabel("Pilih cadangan JSON").setInputFiles({ name: "course-bank.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ state })) });
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Pulihkan cadangan JSON", exact: true }).click();
  await expect(page.getByText("Cadangan berhasil dipulihkan.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await expect(page.getByRole("radio", { name: "Membaca buku", exact: true })).toBeChecked();
  await expect(page.locator(".course-feedback")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Periksa jawaban", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "← Daftar modul & bab", exact: true }).click();
  await page.getByRole("button", { name: "Buka bab: Memperkenalkan diri dan bertanya", exact: true }).click();
  await expect(page.locator(".course-chapter-heading")).toContainText("5 dari 6 langkah inti selesai");
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Pakai untuk dirimu/ }).click();
  await expect(page.getByLabel("Jawaban atau catatanmu")).toHaveValue("Catatan lama");
});

test("enriched tables, examples, sources and practice fit phone and desktop", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/#roadmap");
  await page.getByRole("navigation", { name: "Tahapan roadmap" }).getByRole("button", { name: /^N5 / }).click();
  await page.getByRole("button", { name: "Buka bab: Bentuk て: menyambung kegiatan dan meminta", exact: true }).click();
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Rumus bentuk/ }).click();
  await selectSection(page, "Peta godan: baca dari akhir bentuk kamus");
  await expect(page.getByRole("table")).toContainText("泳ぐ → 泳いで");
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.getByRole("heading", { name: "Peta godan: baca dari akhir bentuk kamus" }).scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if ([390, 1440].includes(width)) await page.screenshot({ path: `artifacts/enrichment-table-${width}.png` });
  }
  await page.getByText("Latihan tambahan · 30 soal", { exact: true }).click();
  await page.getByRole("button", { name: "Soal 19: Makna dalam konteks", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Makna dalam konteks · 19", exact: true })).toBeVisible();
  await saved(page);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator(".course-step h3").scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if ([390, 1440].includes(width)) await page.screenshot({ path: `artifacts/enrichment-quiz-${width}.png` });
  }
  expect(errors).toEqual([]);
});
