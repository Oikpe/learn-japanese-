import { resumeDialogs, finishStudy } from "./course-helpers";
import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { createInitialState } from "../../src/lib/learning";

async function saved(page: Page) {
  await expect(page.locator(".course-save-status")).toHaveText("Progres tersimpan di perangkat ini.");
}

test.beforeEach(async ({ page }) => { await resumeDialogs(page); });

test("all six course stages open study, reading, listening, and practice inside roadmap", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/#roadmap");
  for (const stage of ["Fondasi", "N5", "N4", "N3", "N2", "N1"]) {
    await page.getByRole("navigation", { name: "Tahapan roadmap" }).getByRole("button", { name: new RegExp(`^${stage} `) }).click();
    await page.getByRole("button", { name: /^Buka bab:/ }).first().click();
    await expect(page.getByRole("region", { name: "Ruang pelajaran" })).toBeVisible();
    if (stage === "Fondasi") await page.getByRole("button", { name: "Bagian berikutnya", exact: true }).click();
    await expect(page.locator(".course-words")).toBeVisible();
    const steps = page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button");
    const count = await steps.count();
    await steps.nth(count - 3).click();
    await expect(page.locator(".course-options")).toBeVisible();
    await steps.nth(count - 2).click();
    await expect(page.getByRole("button", { name: "Putar audio soal", exact: true })).toBeVisible();
    await expect(page.locator(".course-quiz .japanese-block")).toHaveCount(0);
    await steps.nth(count - 1).click();
    await expect(page.getByLabel("Jawaban atau catatanmu")).toBeVisible();
    await expect(page).toHaveURL(/#roadmap$/);
    await page.getByRole("button", { name: "← Daftar modul & bab", exact: true }).click();
  }
  expect(errors).toEqual([]);
});

test("a foundation chapter preserves unchecked answers, feedback, audio assistance, notes, and next chapter", async ({ page }) => {
  await page.addInitScript(() => { window.speechSynthesis.getVoices = () => []; });
  await page.goto("/#roadmap");
  await page.getByRole("button", { name: "Buka bab: Hiragana: vokal dan baris K", exact: true }).click();
  await finishStudy(page);
  await page.getByRole("radio", { name: "ika", exact: true }).click();
  await expect(page.getByRole("radio", { name: "ika", exact: true })).toBeChecked();
  await saved(page);
  await page.reload();
  await expect(page.getByRole("radio", { name: "ika", exact: true })).toBeChecked();
  await expect(page.locator(".course-feedback")).toHaveCount(0);
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Belum tepat");
  await expect(page.getByRole("button", { name: "Langkah berikutnya →", exact: true })).toBeDisabled();
  await expect(page.locator(".course-chapter-heading")).toContainText("1 dari 4 langkah inti selesai");
  await page.reload();
  await expect(page.locator(".course-feedback")).toContainText("Belum tepat");
  await page.getByRole("button", { name: "Coba lagi", exact: true }).click();
  await page.getByRole("radio", { name: "kao", exact: true }).click();
  await expect(page.getByRole("radio", { name: "kao", exact: true })).toBeChecked();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
  await page.getByRole("button", { name: "Langkah berikutnya →", exact: true }).click();
  await page.getByRole("radio", { name: "いけ", exact: true }).click();
  await expect(page.getByRole("radio", { name: "いけ", exact: true })).toBeChecked();
  await expect(page.getByRole("button", { name: "Periksa jawaban", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Putar audio soal", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "Audio Jepang" })).toBeVisible();
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await expect(page.getByRole("button", { name: "Periksa jawaban", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Gunakan bantuan teks", exact: true }).click();
  await expect(page.locator(".course-assisted")).toBeVisible();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await page.getByRole("button", { name: "Langkah berikutnya →", exact: true }).click();
  await expect(page.getByRole("button", { name: "Catat praktik selesai", exact: true })).toBeDisabled();
  await page.getByLabel("Jawaban atau catatanmu").fill("Saya sudah membaca かお. Masih perlu mengulang き.");
  await saved(page);
  await page.reload();
  await expect(page.getByLabel("Jawaban atau catatanmu")).toHaveValue("Saya sudah membaca かお. Masih perlu mengulang き.");
  await page.getByRole("button", { name: "Catat praktik selesai", exact: true }).click();
  await expect(page.locator(".course-complete")).toContainText("Bab selesai dikerjakan.");
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: /Unduh cadangan/ }).click();
  const backup = JSON.parse(await readFile((await (await downloadPromise).path())!, "utf8"));
  const progress = (backup.state ?? backup).course.chapters["foundation-hira-vowels-k"];
  expect(progress.completedSteps).toHaveLength(4);
  expect(progress.responses.listening.assisted).toBe(true);
  expect(progress.responses.listening.listened).not.toBe(true);
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await page.getByRole("button", { name: "Bab berikutnya: Hiragana: baris S, T, dan N →", exact: true }).click();
  await expect(page.locator(".course-chapter-heading h2")).toHaveText("Hiragana: baris S, T, dan N");
  await expect(page).toHaveURL(/#roadmap$/);
});

test("notes remain editable after a storage failure and retry saves the latest draft", async ({ page }) => {
  await page.goto("/#roadmap");
  await page.getByRole("button", { name: /^Buka bab:/ }).first().click();
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Gunakan tanpa contoh/ }).click();
  await saved(page);
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    (window as typeof window & { failCourseWrites: boolean }).failCourseWrites = true;
    IDBObjectStore.prototype.put = function (...args: Parameters<IDBObjectStore["put"]>) {
      if (this.name === "learning" && (window as typeof window & { failCourseWrites: boolean }).failCourseWrites) throw new DOMException("Storage full", "QuotaExceededError");
      return put.apply(this, args);
    };
  });
  await page.getByLabel("Jawaban atau catatanmu").fill("Draf pertama");
  await expect(page.locator(".course-save-status")).toContainText("belum tersimpan");
  await page.getByLabel("Jawaban atau catatanmu").fill("Draf terbaru yang harus dipertahankan");
  await expect(page.locator(".course-save-status")).toContainText("belum tersimpan");
  await expect(page.getByRole("button", { name: "Catat praktik selesai", exact: true })).toBeDisabled();
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByRole("navigation", { name: "Navigasi utama", exact: true }).getByRole("link", { name: "Hari ini", exact: true }).click();
  await expect(page).toHaveURL(/#roadmap$/);
  await expect(page.getByLabel("Jawaban atau catatanmu")).toHaveValue("Draf terbaru yang harus dipertahankan");
  await page.evaluate(() => { (window as typeof window & { failCourseWrites: boolean }).failCourseWrites = false; });
  await page.getByRole("button", { name: "Coba simpan lagi", exact: true }).click();
  await saved(page);
  await page.reload();
  await expect(page.getByLabel("Jawaban atau catatanmu")).toHaveValue("Draf terbaru yang harus dipertahankan");
});

test("failed quiz completion does not appear as saved success until retry commits", async ({ page }) => {
  await page.goto("/#roadmap");
  await page.getByRole("button", { name: /^Buka bab:/ }).first().click();
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Cek bacaan/ }).click();
  await page.getByRole("radio", { name: "kao", exact: true }).click();
  await expect(page.getByRole("radio", { name: "kao", exact: true })).toBeChecked();
  await saved(page);
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args: Parameters<IDBObjectStore["put"]>) {
      IDBObjectStore.prototype.put = put;
      if (this.name === "learning") throw new DOMException("Storage full", "QuotaExceededError");
      return put.apply(this, args);
    };
  });
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-save-status")).toContainText("belum tersimpan");
  await expect(page.locator(".course-feedback")).toHaveCount(0);
  await expect(page.locator(".course-chapter-heading")).toContainText("0 dari 4 langkah inti selesai");
  await page.getByRole("button", { name: "Coba simpan lagi", exact: true }).click();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
  await expect(page.locator(".course-chapter-heading")).toContainText("1 dari 4 langkah inti selesai");
});

test("writing opens inside roadmap and protects unsaved strokes", async ({ page }) => {
  await page.goto("/#roadmap");
  await page.getByRole("button", { name: /^Buka bab:/ }).first().click();
  await page.getByRole("button", { name: "Bagian berikutnya", exact: true }).click();
  await page.getByRole("button", { name: "Latih tulisan あ", exact: true }).click();
  const canvas = page.getByLabel("Area menulis a", { exact: true });
  const bounds = await canvas.boundingBox();
  await page.mouse.move(bounds!.x + bounds!.width * .2, bounds!.y + bounds!.height * .35);
  await page.mouse.down();
  await page.mouse.move(bounds!.x + bounds!.width * .8, bounds!.y + bounds!.height * .35, { steps: 12 });
  await page.mouse.up();
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await expect(canvas).toBeVisible();
  page.once("dialog", dialog => dialog.dismiss());
  await page.evaluate(() => { window.location.hash = "today"; });
  await expect(page).toHaveURL(/#roadmap$/);
  await expect(canvas).toBeVisible();
  await page.getByRole("button", { name: "Simpan latihan", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await expect(page).toHaveURL(/#roadmap$/);
  await page.reload();
  await expect(page.locator(".course-chapter-heading")).toContainText("0 dari 4 langkah inti selesai");
});

test("course backup restores drafts and acknowledges only matching old lessons while review stays intact", async ({ page }) => {
  const state = createInitialState();
  state.roadmap = { stage: "N3", checkpoints: ["N3-0"] };
  state.completedLessons = ["N3-read-remote", "N3-listen-remote"];
  state.personalWords = [{ id: "saved-word", japanese: "水", reading: "みず", meaning: "air" }];
  state.savedWordIds = ["saved-word"];
  state.reviews = { "saved-word": { wordId: "saved-word", dueAt: "2026-01-01", repetitions: 0, interval: 0 } };
  state.course = { active: { chapterId: "n3-remote", stepId: "use" }, chapters: { "n3-remote": { completedSteps: [], responses: { listening: { choice: 3, checked: false } }, notes: { use: "Catatan dari cadangan" } }, "retired-chapter": { completedSteps: ["old-step"], responses: {}, notes: {} } } };
  await page.goto("/#today");
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  await page.getByLabel("Pilih cadangan JSON").setInputFiles({ name: "course.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ state })) });
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Pulihkan cadangan JSON", exact: true }).click();
  await expect(page.getByText("Cadangan berhasil dipulihkan.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await page.goto("/#roadmap");
  await expect(page.getByLabel("Jawaban atau catatanmu")).toHaveValue("Catatan dari cadangan");
  await expect(page.locator(".course-chapter-heading")).toContainText("1 dari 7 langkah inti selesai");
  await page.getByLabel("Jawaban atau catatanmu").fill("Catatan lokal setelah pemulihan");
  await saved(page);
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  await page.getByLabel("Pilih cadangan JSON").setInputFiles({ name: "course.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ state })) });
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Pulihkan cadangan JSON", exact: true }).click();
  await expect(page.getByText("Cadangan berhasil dipulihkan.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await expect(page.getByLabel("Jawaban atau catatanmu")).toHaveValue("Catatan dari cadangan");
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Dengarkan detail/ }).click();
  await expect(page.getByRole("radio", { name: "Dua hari", exact: true })).toBeChecked();
  await expect(page.getByRole("button", { name: "Langkah berikutnya →", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "← Daftar modul & bab", exact: true }).click();
  await page.getByText("Refleksi kemampuan · N3", { exact: true }).click();
  await expect(page.getByLabel("Saya merangkum isi bacaan dengan kata sendiri.")).toBeChecked();
  await page.goto("/#review");
  await page.getByRole("button", { name: "Tampilkan jawaban", exact: true }).click();
  await expect(page.locator(".review-answer")).toContainText("air");
});

test("course index and reader fit desktop and phone with screenshots", async ({ page }) => {
  await page.goto("/#roadmap");
  await expect(page.getByRole("region", { name: "Kurikulum tahap terpilih" })).toBeVisible();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if ([390, 1440].includes(width)) await page.screenshot({ path: `artifacts/roadmap-index-${width}.png`, fullPage: true });
  }
  await page.getByRole("button", { name: /^Buka bab:/ }).first().click();
  await page.getByRole("button", { name: "Bagian berikutnya", exact: true }).click();
  await expect(page.getByRole("img", { name: "Panduan あ, 3 goresan", exact: true })).toBeVisible();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if ([390, 1440].includes(width)) await page.screenshot({ path: `artifacts/roadmap-reader-${width}.png`, fullPage: true });
  }
});
