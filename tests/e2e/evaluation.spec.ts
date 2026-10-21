import { expect, test } from "@playwright/test";

function wav(seconds = 8) {
  const samples = seconds * 16000;
  const buffer = Buffer.alloc(44 + samples * 2);
  buffer.write("RIFF", 0); buffer.writeUInt32LE(buffer.length - 8, 4); buffer.write("WAVEfmt ", 8); buffer.writeUInt32LE(16, 16); buffer.writeUInt16LE(1, 20); buffer.writeUInt16LE(1, 22); buffer.writeUInt32LE(16000, 24); buffer.writeUInt32LE(32000, 28); buffer.writeUInt16LE(2, 32); buffer.writeUInt16LE(16, 34); buffer.write("data", 36); buffer.writeUInt32LE(samples * 2, 40);
  return buffer;
}

test("all N5–N1 corpora load, a word is saved with context, and its mnemonic survives review and reload", async ({ page }) => {
  await page.goto("/#library");
  await page.getByRole("button", { name: "Kamus N5–N1", exact: true }).click();
  for (const level of ["N5", "N4", "N3", "N2", "N1"]) {
    await page.locator(".level-selector").getByRole("button", { name: level, exact: true }).click();
    await expect(page.locator(".corpus-row")).toHaveCount(24);
    await expect(page.locator(".curriculum-browser > .section-heading")).toContainText(level);
  }
  await page.getByLabel("Cari materi").fill("用事");
  // 用事 belongs to the source's N4 list, so switch to the matching level.
  await page.locator(".level-selector").getByRole("button", { name: "N4", exact: true }).click();
  await expect(page.locator(".corpus-row")).toHaveCount(1);
  await page.locator(".corpus-entry").click();
  const dialog = page.getByRole("dialog", { name: "用事", exact: true });
  await expect(dialog.getByRole("region", { name: "Pohon mnemonik" })).toBeVisible();
  await expect(dialog.locator(".tree-node")).toHaveCount(2);
  await dialog.getByRole("button", { name: "Simpan ke review", exact: true }).click();
  await dialog.getByLabel("Pengingat pribadi").fill("Gunakan waktu untuk hal yang perlu diurus.");
  await dialog.getByRole("button", { name: "Simpan pengingat", exact: true }).click();
  await dialog.getByRole("button", { name: "Tutup panel" }).click();
  await page.goto("/#review");
  await page.getByRole("button", { name: "Tampilkan jawaban" }).click();
  await expect(page.getByLabel("Pengingat pribadi")).toHaveValue("Gunakan waktu untuk hal yang perlu diurus.");
  await page.getByRole("button", { name: "Mudah 4 hari", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Sesi kecilmu selesai.", exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Belum ada kata yang jatuh tempo.", { exact: false })).toBeVisible();
});

test("official workbook answers, elapsed time, and raw grading survive a reload", async ({ page }) => {
  await page.goto("/#tests");
  await page.getByRole("button", { name: "2012", exact: true }).click();
  await expect(page.getByRole("link", { name: "Soal kosakata PDF ↗", exact: true })).toHaveAttribute("href", /sample2012\/pdf\/N5V.pdf/);
  await page.getByRole("button", { name: "Mulai lembar jawaban", exact: true }).click();
  await page.getByLabel("Soal 1 pilihan 2", { exact: true }).check();
  await expect(page.getByText("1 / 89 terisi", { exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "2012", exact: true }).click();
  await expect(page.getByLabel("Soal 1 pilihan 2", { exact: true })).toBeChecked();
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Selesaikan & periksa jawaban", exact: true }).click();
  await expect(page.getByText("1 / 89 benar", { exact: true })).toBeVisible();
  await expect(page.getByText("Kunci: 2", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Skor ini tidak memakai penskalaan JLPT", { exact: false })).toBeVisible();
});

test("a real media file with SRT supports synchronized cues, offset, corrections, persistence, and VTT export", async ({ page }) => {
  await page.goto("/#video");
  await page.getByLabel("Unggah video atau audio").setInputFiles({ name: "latihan.wav", mimeType: "audio/wav", buffer: wav() });
  await page.getByLabel("Impor subtitle", { exact: true }).setInputFiles({ name: "latihan.srt", mimeType: "text/plain", buffer: Buffer.from("1\n00:00:00,000 --> 00:00:01,500\n水をください。\n\n2\n00:00:02,000 --> 00:00:04,000\n本を読みます。\n") });
  await expect(page.locator(".transcript-list > li")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Putar bagian 2", exact: true }).click();
  await expect(page.locator(".transcript-list > li").nth(1)).toHaveAttribute("aria-current", "true");
  await page.locator("video").evaluate((element: HTMLVideoElement) => element.pause());
  await page.getByLabel("Offset subtitle").fill("1");
  await page.getByRole("button", { name: "Putar bagian 2", exact: true }).click();
  expect(await page.locator("video").evaluate((element: HTMLVideoElement) => element.currentTime)).toBeGreaterThanOrEqual(3);
  await page.locator("video").evaluate((element: HTMLVideoElement) => element.pause());
  await page.locator(".transcript-list > li").nth(1).getByRole("button", { name: "Koreksi", exact: true }).click();
  await page.getByLabel("Koreksi teks subtitle").fill("本を読みました。");
  await page.getByRole("button", { name: "Simpan video & transkrip", exact: true }).click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Unduh VTT", exact: false }).click();
  expect((await download).suggestedFilename()).toBe("latihan.vtt");
  await page.reload();
  await page.locator(".saved-media-row > button").first().click();
  await expect(page.getByLabel("Offset subtitle")).toHaveValue("1");
  await expect(page.locator(".transcript-list")).toContainText("本を読みました。");
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: "artifacts/revision3-video-phone.png", fullPage: true });
});

test("malformed subtitles cannot replace the current transcript", async ({ page }) => {
  await page.goto("/#video");
  await page.getByLabel("Unggah video atau audio").setInputFiles({ name: "latihan.wav", mimeType: "audio/wav", buffer: wav() });
  await page.getByLabel("Impor subtitle", { exact: true }).setInputFiles({ name: "bad.srt", mimeType: "text/plain", buffer: Buffer.from("00:00:04,000 --> 00:00:01,000\n間違い") });
  await expect(page.locator(".storage-warning[role=alert]")).toContainText("Waktu subtitle tidak valid");
  await expect(page.locator(".transcript-list > li")).toHaveCount(0);
});

test("every subject and source category has reachable material without narrow-screen overflow", async ({ page }) => {
  await page.goto("/#learn");
  await page.getByRole("button", { name: "文 Tata bahasa", exact: true }).click();
  await page.locator(".level-selector").getByRole("button", { name: "N1", exact: true }).click();
  await expect(page.locator(".lesson-list-item")).toHaveCount(5);
  await expect(page.locator(".corpus-row")).toHaveCount(24);
  await page.locator(".lesson-list-item").first().click();
  await expect(page.getByRole("dialog").locator(".word-token").first()).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("button", { name: "Dengarkan contoh", exact: true })).toBeVisible();
  await page.screenshot({ path: "artifacts/revision3-lesson-desktop.png", fullPage: true });
  await page.getByRole("button", { name: "Tutup panel", exact: true }).click();
  await page.goto("/#tests");
  await page.getByRole("button", { name: "J.TEST, JFT & Irodori", exact: true }).click();
  for (const source of ["jtest-reading", "jtest-monthly", "jtest-sample", "jft-basic", "irodori-starter", "irodori-elementary1", "irodori-elementary2"]) {
    await page.getByLabel("Sumber materi").selectOption(source);
    await expect(page.locator(".source-document-list > a").first()).toBeVisible();
  }
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["today", "learn", "library", "review", "practice", "video", "tests"]) {
      await page.goto("/#" + route);
      await expect(page.locator(".loading-screen")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + ":" + width).toBe(true);
    }
  }
});
