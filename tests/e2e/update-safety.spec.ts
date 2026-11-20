import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { createInitialState } from "../../src/lib/learning";
import type { Workbook } from "../../src/lib/workbooks";

const books = JSON.parse(readFileSync(new URL("../../public/data/curriculum/workbooks.json", import.meta.url), "utf8")) as Workbook[];
const original = books.find(book => book.level === "N5" && book.year === 2018)!;

async function seedProgress(page: Page, state: unknown) {
  await page.goto("/#today");
  await expect(page.locator(".loading-screen")).toHaveCount(0);
  await page.evaluate(async state => {
    await new Promise<void>((resolve, reject) => {
      const request = indexedDB.open("learn-japanese", 1);
      request.onsuccess = () => {
        const database = request.result;
        const transaction = database.transaction("learning", "readwrite");
        transaction.objectStore("learning").put(state, "state");
        transaction.oncomplete = () => { database.close(); resolve(); };
        transaction.onabort = () => reject(transaction.error);
      };
      request.onerror = () => reject(request.error);
    });
  }, state);
}

async function storedProgress(page: Page) {
  return page.evaluate(async () => new Promise<unknown>((resolve, reject) => {
    const request = indexedDB.open("learn-japanese", 1);
    request.onsuccess = () => {
      const database = request.result;
      const read = database.transaction("learning").objectStore("learning").get("state");
      read.onsuccess = () => { database.close(); resolve(read.result); };
      read.onerror = () => reject(read.error);
    };
    request.onerror = () => reject(request.error);
  }));
}

test("a content update cannot change a saved workbook's answer key or last section", async ({ page }) => {
  let served = structuredClone(books);
  await page.route("**/data/curriculum/workbooks.json", route => route.fulfill({ json: served }));
  await page.goto("/#tests");
  await page.getByRole("button", { name: "Mulai lembar jawaban", exact: true }).click();
  const correct = original.groups[0].answers[0].answer;
  await page.getByLabel(`Soal 1 pilihan ${correct}`, { exact: true }).check();
  await expect(page.getByText(`1 / ${original.count} terisi`, { exact: true })).toBeVisible();
  await page.getByLabel("Bagian workbook").selectOption("1");
  await expect(page.getByLabel("Bagian workbook")).toHaveValue("1");
  await expect(page.getByLabel("Bagian workbook")).toBeEnabled();
  const revised = served.find(book => book.id === original.id)!;
  revised.groups[0].answers[0].answer = correct % 4 + 1;
  revised.groups.reverse();
  revised.sha256 = "b".repeat(64);
  await page.reload();
  await expect(page.getByText("Materi workbook telah diperbarui.", { exact: false })).toBeVisible();
  await expect(page.getByLabel("Bagian workbook")).toHaveValue("1");
  await expect(page.getByLabel("Bagian workbook").locator("option:checked")).toContainText(original.groups[1].title);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `artifacts/revision5-workbook-${width}.png`, fullPage: true });
  }
  await page.getByRole("button", { name: "Bagian sebelumnya", exact: true }).click();
  await expect(page.getByLabel(`Soal 1 pilihan ${correct}`, { exact: true })).toBeChecked();
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Selesaikan & periksa jawaban", exact: true }).click();
  await expect(page.getByText(`1 / ${original.count} benar`, { exact: true })).toBeVisible();
  await page.reload();
  await page.getByText("Riwayat 1 percobaan", { exact: true }).click();
  await expect(page.locator(".workbook-history")).toContainText(`1 / ${original.count} benar`);
});

test("legacy progress stays intact while an unversioned workbook draft is explicitly continued", async ({ page }) => {
  const state = createInitialState();
  state.roadmap = { stage: "N3", checkpoints: ["foundation-1", "N3-0"] };
  state.completedLessons = ["N3-read-trip"];
  state.personalWords = [{ id: "corpus-phrase-repair-0", japanese: "もう一度", reading: "もういちど", meaning: "sekali lagi" }];
  state.savedWordIds = [state.personalWords[0].id];
  state.reviews = { [state.savedWordIds[0]]: { wordId: state.savedWordIds[0], interval: 4, repetitions: 3, dueAt: "2026-10-25T00:00:00Z" } };
  state.examAttempts = [{ id: "legacy-draft", workbookId: original.id, total: original.count, startedAt: "2026-10-21T00:00:00Z", answers: { "s1-g1-1": 2 } }];
  await seedProgress(page, state);
  await page.goto("/#roadmap");
  await page.reload();
  await page.getByText("Refleksi kemampuan · N3", { exact: true }).click();
  await expect(page.getByLabel("Saya merangkum isi bacaan dengan kata sendiri.")).toBeChecked();
  await page.getByRole("button", { name: "Ungkapan & tips", exact: true }).click();
  await expect(page.locator(".phrase-entry").first().getByRole("button", { name: "Tersimpan untuk review", exact: true })).toBeDisabled();
  await page.goto("/#tests");
  await expect(page.getByText("Draf lama belum menyimpan versi kunci.", { exact: false })).toBeVisible();
  await expect(page.getByLabel("Soal 1 pilihan 2", { exact: true })).toBeChecked();
  await expect(page.getByRole("button", { name: "Selesaikan & periksa jawaban", exact: true })).toBeDisabled();
  expect(await storedProgress(page)).toEqual(state);
  await page.getByRole("button", { name: "Lanjutkan dengan edisi tersedia", exact: true }).click();
  await expect(page.getByLabel("Soal 1 pilihan 2", { exact: true })).toBeEnabled();
  const saved = await storedProgress(page) as typeof state;
  expect(saved.roadmap).toEqual(state.roadmap);
  expect(saved.reviews).toEqual(state.reviews);
  expect(saved.personalWords).toEqual(state.personalWords);
  expect(saved.completedLessons).toEqual(state.completedLessons);
  expect(saved.examAttempts![0].answers).toEqual(state.examAttempts[0].answers);
  expect(saved.examAttempts![0].startedAt).toBe(state.examAttempts[0].startedAt);
  expect(saved.examAttempts![0].workbook?.sha256).toBe(original.sha256);
});

test("new catalog editions are selectable and missing levels show an empty state", async ({ page }) => {
  const fixture = { ...original, id: "fixture-new-edition", year: 2030 };
  await page.route("**/data/curriculum/workbooks.json", route => route.fulfill({ json: [fixture, ...books.filter(book => book.level === "N5")] }));
  await page.goto("/#tests");
  await expect(page.getByRole("button", { name: "2030", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Koleksi aplikasi untuk N5: 3 edisi workbook.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "2012", exact: true }).click();
  await expect(page.getByRole("button", { name: "2012", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.locator(".level-selector").getByRole("button", { name: "N1", exact: true }).click();
  await expect(page.getByText("Belum ada workbook untuk tingkat ini dalam koleksi aplikasi.", { exact: true })).toBeVisible();
});

test("invalid nested IndexedDB data is preserved and cannot be overwritten by a new empty state", async ({ page }) => {
  const invalid = { ...createInitialState(), writing: [null] };
  await seedProgress(page, invalid);
  await page.reload();
  await expect(page.getByText("Data tersimpan belum dapat dibaca. Data asli tetap dipertahankan.", { exact: true })).toBeVisible();
  await page.goto("/#roadmap");
  await page.getByText("Refleksi kemampuan · Fondasi", { exact: true }).click();
  await page.getByLabel("Saya membaca kana dasar tanpa romaji.").click();
  await expect(page.getByText("Penyimpanan belum tersedia. Data belum disimpan.", { exact: true })).toBeVisible();
  expect(await storedProgress(page)).toEqual(invalid);
});
