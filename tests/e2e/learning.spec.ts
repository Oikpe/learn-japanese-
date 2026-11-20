import { expect, test } from "@playwright/test";

test("writing is saved, survives a reload, and can be reopened", async ({ page }) => {
  await page.goto("/#today");
  await page.getByRole("button", { name: /Latihan menulis あ/ }).click();
  await expect(page.getByRole("dialog", { name: "Kenali huruf" }).getByRole("img", { name: "Panduan あ, 3 goresan" })).toBeVisible();
  await page.getByRole("button", { name: "Coba tulis sendiri" }).click();
  const canvas = page.getByLabel("Area menulis a", { exact: true });
  const bounds = await canvas.boundingBox();
  expect(bounds).not.toBeNull();
  await page.mouse.move(bounds!.x + bounds!.width * .2, bounds!.y + bounds!.height * .35);
  await page.mouse.down();
  await page.mouse.move(bounds!.x + bounds!.width * .8, bounds!.y + bounds!.height * .35, { steps: 12 });
  await page.mouse.up();
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByRole("button", { name: "Tutup panel" }).click();
  await expect(canvas).toBeVisible();
  await page.setViewportSize({ width: 768, height: 1024 });
  await expect(page.getByText("1 goresan", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Cek goresan", exact: true }).click();
  await expect(page.getByText("Kamu membuat 1 goresan; panduan memiliki 3.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Simpan latihan", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Tutup panel" }).click();
  await page.goto("/#practice");
  await expect(page.getByText("1 percobaan tersimpan", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("1 percobaan tersimpan", { exact: true })).toBeVisible();
  await page.getByRole("button").filter({ has: page.getByRole("img", { name: "Tulisan tersimpan あ" }) }).click();
  await expect(page.getByText("1 goresan", { exact: true })).toBeVisible();
});

test("a saved vocabulary word is reviewed and scheduled out of the current queue", async ({ page }) => {
  await page.goto("/#today");
  await page.locator(".home-word > summary").click();
  await page.getByRole("button", { name: "Simpan kata ini" }).click();
  await expect(page.getByRole("button", { name: "Sudah di koleksi" })).toBeVisible();
  await page.goto("/#review");
  await page.getByRole("button", { name: "Tampilkan jawaban" }).click();
  await expect(page.getByRole("heading", { name: "Teman", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Baik 1 hari", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Sesi kecilmu selesai." })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Belum ada kata yang jatuh tempo.", { exact: false })).toBeVisible();
});

test("a lesson handles a wrong answer and stores successful completion", async ({ page }) => {
  await page.goto("/#learn");
  await page.getByRole("button", { name: "文 Tata bahasa", exact: true }).click();
  await page.getByRole("button", { name: "Memperkenalkan diri dengan は", exact: false }).click();
  await page.getByRole("button", { name: "A を", exact: true }).click();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.getByText("Mari coba sekali lagi.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Coba lagi", exact: true }).click();
  await page.getByRole("button", { name: "B は", exact: true }).click();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await page.getByRole("button", { name: "Selesaikan materi", exact: false }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.reload();
  await page.getByRole("button", { name: "文 Tata bahasa", exact: true }).click();
  await page.getByRole("button", { name: "Memperkenalkan diri dengan は", exact: false }).click();
  await expect(page.getByText("Pernah diselesaikan", { exact: true })).toBeVisible();
});

test("personal vocabulary, preferences, and a JSON backup work", async ({ page }) => {
  await page.goto("/#library");
  await page.getByRole("button", { name: "Tambah kata", exact: true }).click();
  await page.getByLabel("Kata Jepang", { exact: true }).fill("学校");
  await page.getByLabel("Bacaan", { exact: true }).fill("がっこう");
  await page.getByLabel("Arti Indonesia", { exact: true }).fill("Sekolah");
  await page.getByRole("button", { name: "Simpan ke koleksi" }).click();
  await expect(page.getByRole("heading", { name: "Sekolah" })).toBeVisible();
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  await page.getByLabel("Nama panggilan").fill("Raka");
  await page.getByRole("button", { name: "Simpan preferensi" }).click();
  await expect(page.getByRole("button", { name: "Preferensi tersimpan" })).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Unduh cadangan JSON" }).click();
  expect((await download).suggestedFilename()).toMatch(/^learn-japanese-.*\.json$/);
  await page.getByRole("button", { name: "Tutup panel" }).click();
  await page.goto("/#today");
  await expect(page.getByRole("heading", { name: "Hari ini, Raka" })).toBeVisible();
});

test("phone and tablet layouts fit the viewport", async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1024, height: 768 }]) {
    await page.setViewportSize(viewport);
    for (const route of ["today", "learn", "practice", "library", "review"]) {
      await page.goto(`/#${route}`);
      await expect(page.locator(".loading-screen")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  }
});

test("touch input can be saved on a phone-sized screen", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto("/#today");
  await page.getByRole("button", { name: /Latihan menulis あ/ }).tap();
  await page.getByRole("button", { name: "Coba tulis sendiri" }).tap();
  const canvas = page.getByLabel("Area menulis a", { exact: true });
  await expect(canvas).toBeVisible();
  const bounds = await canvas.boundingBox();
  await page.touchscreen.tap(bounds!.x + bounds!.width * .5, bounds!.y + bounds!.height * .5);
  await expect(page.getByText("1 goresan", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Simpan latihan", exact: true }).tap();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await context.close();
});

test("unavailable storage is reported and cannot produce fake saved progress", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, "indexedDB", { get() { throw new Error("Penyimpanan dinonaktifkan untuk pengujian."); } }));
  await page.goto("/#today");
  await expect(page.getByRole("alert").filter({ hasText: "Data belum dapat disimpan." })).toBeVisible();
  await page.locator(".home-word > summary").click();
  await page.getByRole("button", { name: "Simpan kata ini", exact: true }).click();
  await expect(page.getByRole("button", { name: "Simpan kata ini", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sudah di koleksi", exact: true })).toHaveCount(0);
});

test("desktop and phone screenshots", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto("/#today");
  await expect(page.getByRole("button", { name: "Mulai bab", exact: true })).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.screenshot({ path: "artifacts/today-desktop.png", fullPage: true });
  await page.goto("/#learn");
  await page.getByRole("button", { name: "Pelajari あ, a", exact: true }).click();
  await expect(page.getByRole("img", { name: "Panduan あ, 3 goresan" })).toBeVisible();
  await page.screenshot({ path: "artifacts/kana-guide-desktop.png" });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Pelajari あ, a", exact: true })).toBeFocused();
  await page.getByRole("button", { name: "Pelajari あ, a", exact: true }).click();
  await page.getByRole("button", { name: "Coba tulis sendiri" }).click();
  await expect(page.getByLabel("Area menulis a", { exact: true })).toBeVisible();
  await page.screenshot({ path: "artifacts/writing-desktop.png" });
  await page.getByRole("button", { name: "Tutup panel" }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#today");
  await expect(page.getByRole("button", { name: "Mulai bab", exact: true })).toBeVisible();
  await page.screenshot({ path: "artifacts/today-phone.png", fullPage: true });
});
