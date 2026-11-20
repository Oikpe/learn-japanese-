import { resumeDialogs } from "./course-helpers";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => { await resumeDialogs(page); });

test("discovery filters, search, and bookmarks survive reload and navigation", async ({ page }) => {
  await page.goto("/#explore");
  await expect(page.getByRole("heading", { name: "Jelajah", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Manga", exact: true }).click();
  await expect(page.locator(".discovery-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Simpan Bahasa di balik manga", exact: true }).click();
  await expect(page.getByRole("button", { name: "Hapus simpanan Bahasa di balik manga", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await page.getByRole("button", { name: "Tersimpan 1", exact: true }).click();
  await expect(page.locator(".discovery-card")).toHaveCount(1);
  await page.getByLabel("Cari sumber media").fill("tidak-ada");
  await expect(page.locator(".discovery-card")).toHaveCount(0);
  await page.getByRole("button", { name: "Lihat semua pilihan" }).click();
  await page.getByLabel("Cari sumber media").fill("jpdb");
  await expect(page.locator(".discovery-card")).toHaveCount(3);
  await expect(page.getByRole("link", { name: /Lihat daftar anime/ })).toHaveAttribute("href", "https://jpdb.io/anime-difficulty-list");
  await page.getByRole("button", { name: "Buka video", exact: true }).click();
  await expect(page).toHaveURL(/#video$/);
});

test("compact navigation reaches every tool and keyboard search returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#today");
  const mobile = page.getByRole("navigation", { name: "Navigasi ponsel" });
  await expect(mobile.getByRole("link")).toHaveCount(4);
  await page.getByRole("button", { name: "Menu lainnya" }).click();
  const menu = page.getByRole("dialog", { name: "Semua halaman" });
  await expect(menu.locator(".navigation-results > button")).toHaveCount(9);
  await menu.getByLabel("Cari halaman", { exact: true }).fill("flashcard");
  await menu.getByRole("button", { name: /Review Ulangi kata/ }).click();
  await expect(page).toHaveURL(/#review$/);
  await expect(menu).toHaveCount(0);
  await page.setViewportSize({ width: 1440, height: 1000 });
  const trigger = page.getByRole("button", { name: "Cari halaman", exact: true });
  await trigger.focus();
  await page.keyboard.press("Control+k");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("home opens a real course chapter and subject shortcuts select their promised content", async ({ page }) => {
  await page.goto("/#today");
  await page.getByRole("button", { name: "Mulai bab", exact: true }).click();
  await expect(page).toHaveURL(/#roadmap$/);
  await expect(page.locator(".course-reader")).toBeVisible();
  await page.reload();
  await expect(page.locator(".course-reader")).toBeVisible();
  await page.goto("/#today");
  await expect(page.getByRole("button", { name: "Lanjutkan bab", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Kanji Bacaan & goresan", exact: true }).click();
  await expect(page.locator(".subject-tabs > button.active")).toContainText("Kanji");
  await expect(page.locator(".corpus-row")).toHaveCount(24);
});

test("the home reading sample follows the chapter and preserves the saved page", async ({ page }) => {
  await page.goto("/#today");
  const sample = page.getByRole("complementary", { name: "Contoh dari bab" });
  await expect(sample).toContainText("あか");
  await expect(sample).toContainText("a · ka");
  const meaning = sample.getByText("warna merah", { exact: true });
  await expect(meaning).toBeHidden();
  await sample.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(meaning).toBeVisible();
  await expect(page.locator(".routine-list")).not.toContainText("Membaca · N5");
  await page.getByRole("button", { name: "Mulai bab", exact: true }).click();

  const pages = page.getByRole("navigation", { name: "Bagian materi" }).getByRole("combobox");
  await page.getByRole("button", { name: "Bagian berikutnya", exact: true }).click();
  await expect(pages).toHaveValue("1");
  await page.goto("/#today");
  await page.getByRole("button", { name: "Lihat semua bab", exact: true }).click();
  await expect(page.getByRole("button", { name: /^Buka bab:/ }).first()).toBeVisible();
  await page.goto("/#today");
  await page.getByRole("button", { name: "Lanjutkan bab", exact: true }).click();
  await expect(pages).toHaveValue("1");
  await page.getByRole("button", { name: "← Daftar modul & bab", exact: true }).click();
  const stages = page.getByRole("navigation", { name: "Tahapan roadmap" });
  await stages.getByRole("button", { name: /^N2 / }).click();
  await expect(page.getByRole("button", { name: "Buka bab: Membaca hasil survei", exact: true })).toBeVisible();
  await page.goto("/#today");
  await expect(page.locator(".continue-context")).toContainText("N2");
  await expect(sample).toBeVisible();
  await expect(sample).not.toContainText("あか");
  await expect(page.locator(".routine-list")).toContainText("Membaca · N2");
});

function wav() {
  const samples = 12 * 16000, buffer = Buffer.alloc(44 + samples * 2);
  buffer.write("RIFF", 0); buffer.writeUInt32LE(buffer.length - 8, 4); buffer.write("WAVEfmt ", 8); buffer.writeUInt32LE(16, 16); buffer.writeUInt16LE(1, 20); buffer.writeUInt16LE(1, 22); buffer.writeUInt32LE(16000, 24); buffer.writeUInt32LE(32000, 28); buffer.writeUInt16LE(2, 32); buffer.writeUInt16LE(16, 34); buffer.write("data", 36); buffer.writeUInt32LE(samples * 2, 40);
  return buffer;
}

test("video translations persist and cue controls preserve unsaved work when navigation is cancelled", async ({ page }) => {
  await page.goto("/#video");
  await page.getByLabel("Unggah video atau audio").setInputFiles({ name: "conversation.wav", mimeType: "audio/wav", buffer: wav() });
  await page.getByLabel("Impor subtitle", { exact: true }).setInputFiles({ name: "conversation.srt", mimeType: "text/plain", buffer: Buffer.from("1\n00:00:00,000 --> 00:00:04,000\nこんにちは。\n\n2\n00:00:06,000 --> 00:00:11,000\n本を読みます。") });
  await expect(page.locator(".transcript-list > li")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  await page.locator(".transcript-list > li").first().getByRole("button", { name: "Koreksi", exact: true }).click();
  await page.getByLabel("Terjemahan subtitle").fill("Selamat siang.");
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByRole("link", { name: "Cari inspirasi tontonan" }).click();
  await expect(page).toHaveURL(/#video$/);
  await expect(page.getByLabel("Terjemahan subtitle")).toHaveValue("Selamat siang.");
  await page.getByRole("button", { name: "Simpan video & transkrip", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: /conversation.wav 2 bagian/ }).click();
  await expect(page.locator(".cue-translation")).toHaveText("Selamat siang.");
  await page.getByLabel("Tampilkan terjemahan pribadi").uncheck();
  await expect(page.locator(".cue-translation")).toHaveCount(0);
  await page.getByLabel("Tampilkan terjemahan pribadi").check();
  await page.getByRole("button", { name: "Putar bagian 1", exact: true }).click();
  await expect(page.locator(".transcript-list > li").first()).toHaveAttribute("aria-current", "true");
  await page.locator(".studio-shortcuts").getByRole("button", { name: "Berikutnya", exact: true }).click();
  await expect(page.locator(".transcript-list > li").nth(1)).toHaveAttribute("aria-current", "true");
  await page.locator(".studio-shortcuts").getByRole("button", { name: "Sebelumnya", exact: true }).click();
  await expect(page.locator(".transcript-list > li").first()).toHaveAttribute("aria-current", "true");
  await page.getByRole("button", { name: "Ulang kalimat", exact: true }).click();
  await expect(page.getByRole("button", { name: "Berhenti mengulang", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.locator("video").evaluate((element: HTMLVideoElement) => element.pause());
  await page.screenshot({ path: "artifacts/refresh-video-desktop.png", fullPage: true });

  const firstCue = page.locator(".transcript-list > li").first();
  await firstCue.getByRole("button", { name: "Koreksi", exact: true }).click();
  await page.getByLabel("Koreksi teks subtitle").fill("こんばんは。");
  await expect(firstCue.getByRole("status")).toContainText("Teks Jepang berubah");
  await firstCue.getByRole("button", { name: "Tutup editor", exact: true }).click();
  await expect(page.locator(".cue-translation")).toHaveCount(0);
  await expect(page.locator(".video-caption")).not.toContainText("Selamat siang.");
  await page.getByRole("button", { name: "Simpan video & transkrip", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: /conversation.wav 2 bagian/ }).click();
  await expect(page.locator(".cue-translation")).toHaveCount(0);
  await firstCue.getByRole("button", { name: "Koreksi", exact: true }).click();
  await expect(page.getByLabel("Terjemahan subtitle")).toHaveValue("Selamat siang.");
  await expect(firstCue.getByRole("status")).toContainText("Teks Jepang berubah");
  await page.getByLabel("Terjemahan subtitle").fill("Selamat malam.");
  await expect(firstCue.getByRole("status")).toHaveCount(0);
  await firstCue.getByRole("button", { name: "Tutup editor", exact: true }).click();
  await expect(page.locator(".cue-translation")).toHaveText("Selamat malam.");
  await page.getByRole("button", { name: "Simpan video & transkrip", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: /conversation.wav 2 bagian/ }).click();
  await expect(page.locator(".cue-translation")).toHaveText("Selamat malam.");
});

test("refreshed screens fit phone, tablet, and desktop and capture visual checks", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ["today", "explore", "roadmap", "learn"]) {
      await page.goto("/#" + route);
      await expect(page.locator(".loading-screen")).toHaveCount(0);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} at ${width}`).toBe(true);
      if (width === 390 || width === 1440) await page.screenshot({ path: `artifacts/refresh-${route}-${width}.png`, fullPage: true });
    }
  }
  expect(errors).toEqual([]);
});
