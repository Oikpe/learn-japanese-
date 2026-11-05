import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("dictionary quizzes withhold reading and word meanings until feedback, with explicit listening assistance", async ({ page }) => {
  await page.goto("/#library");
  await page.getByRole("button", { name: "Kamus N5–N1", exact: true }).click();
  await page.getByRole("button", { name: "Latihan dari daftar ini", exact: true }).click();
  const quiz = page.getByRole("dialog");
  await quiz.getByLabel("Jenis latihan", { exact: true }).selectOption("reading");
  await expect(quiz.locator(".corpus-quiz-prompt")).toBeVisible();
  await expect(quiz.locator(".romaji-line, .word-token")).toHaveCount(0);
  await quiz.getByLabel("Jenis latihan", { exact: true }).selectOption("listening");
  await expect(quiz.locator(".corpus-quiz-prompt")).toHaveCount(0);
  await expect(quiz.locator(".quiz-option").first()).toBeDisabled();
  await quiz.getByRole("button", { name: "Gunakan bantuan teks", exact: true }).click();
  await expect(quiz.locator(".quiz-option").first()).toBeEnabled();
  await quiz.locator(".quiz-option").first().click();
  await quiz.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(quiz.locator(".answer-feedback")).toBeVisible();
  await quiz.getByRole("button", { name: "Tutup panel" }).click();
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  const downloaded = page.waitForEvent("download");
  await page.getByRole("button", { name: "Unduh cadangan JSON" }).click();
  const backup = JSON.parse(await readFile((await (await downloaded).path())!, "utf8"));
  expect(backup.state.activities.at(-1).assisted).toBe(true);
});

test("legacy listening lessons can continue with text assistance without an installed voice", async ({ page }) => {
  await page.addInitScript(() => { window.speechSynthesis.getVoices = () => []; });
  await page.goto("/#learn");
  await page.locator(".subject-tabs").getByRole("button", { name: /Menyimak/ }).click();
  await page.locator(".lesson-list-item").first().click();
  const lesson = page.getByRole("dialog");
  await expect(lesson.locator(".quiz-option").first()).toBeDisabled();
  await lesson.getByRole("button", { name: "Buka bantuan teks" }).click();
  await lesson.getByRole("button", { name: "Sembunyikan teks" }).click();
  await expect(lesson.locator(".course-assisted")).toBeVisible();
  await expect(lesson.locator(".quiz-option").first()).toBeEnabled();
  await lesson.locator(".quiz-option").first().click();
  await lesson.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(lesson.locator(".answer-feedback")).toContainText("bantuan teks");
});

test("failed catalog requests offer retry and recover without a reload", async ({ page }) => {
  let fail = true;
  await page.route("**/data/curriculum/vocab/n5.json", route => fail ? route.fulfill({ status: 503, body: "Unavailable" }) : route.continue());
  await page.goto("/#library");
  await page.getByRole("button", { name: "Kamus N5–N1", exact: true }).click();
  await expect(page.locator("main").getByRole("alert")).toContainText("Materi belum berhasil dimuat");
  fail = false;
  await page.getByRole("button", { name: "Muat ulang materi" }).click();
  await expect(page.locator(".corpus-row")).toHaveCount(24);
  await page.getByLabel("Cari materi", { exact: true }).fill("zzzz-no-result");
  await expect(page.getByText("Tidak ada hasil. Coba ejaan atau arti lain.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Latihan dari daftar ini" })).toBeDisabled();
});

test("video storage read failures show recovery separately from the empty workspace", async ({ page }) => {
  await page.addInitScript(() => {
    const readAll = IDBObjectStore.prototype.getAll;
    const controls = window as typeof window & { failVideoRead: boolean };
    controls.failVideoRead = true;
    IDBObjectStore.prototype.getAll = function (...args) {
      if (this.name === "sessions" && controls.failVideoRead) throw new DOMException("Daftar video gagal dibaca.", "UnknownError");
      return readAll.apply(this, args);
    };
  });
  await page.goto("/#video");
  await expect(page.locator("main").getByRole("alert")).toContainText("Daftar video gagal dibaca");
  await page.evaluate(() => { (window as typeof window & { failVideoRead: boolean }).failVideoRead = false; });
  await page.getByRole("button", { name: "Muat ulang video tersimpan" }).click();
  await expect(page.locator(".saved-media")).toContainText("Belum ada video tersimpan.");
  await expect(page.locator("main").getByRole("alert")).toHaveCount(0);
});
