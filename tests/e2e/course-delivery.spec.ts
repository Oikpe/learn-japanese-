import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { createInitialState } from "../../src/lib/learning";
import { chaptersForStage } from "../../src/lib/course";
import { openCourseStep } from "../../src/lib/course-progress";

test("resume keeps individual course positions, offers rereading, and restores the route", async ({ page }) => {
  let state = createInitialState();
  for (const stage of ["foundation", "N5", "N4", "N3", "N2", "N1"] as const) {
    const chapter = chaptersForStage(stage)[0];
    state = openCourseStep(state, chapter, chapter.steps[1].id);
  }
  await page.goto("/#roadmap");
  await page.getByRole("heading", { name: "Jalur belajar", exact: true }).waitFor();
  await page.evaluate(async state => {
    await new Promise<void>((resolve, reject) => {
      const request = indexedDB.open("learn-japanese", 1);
      request.onsuccess = () => { const db = request.result, tx = db.transaction("learning", "readwrite"); tx.objectStore("learning").put(state, "state"); tx.oncomplete = () => { db.close(); resolve(); }; tx.onerror = () => reject(tx.error); };
    });
  }, state);
  await page.reload();
  for (const stage of ["N1", "N2", "N3", "N4", "N5", "foundation"] as const) {
    const chapter = chaptersForStage(stage)[0];
    if (stage !== "N1") {
      await page.getByRole("button", { name: "← Daftar modul & bab", exact: true }).click();
      await page.getByRole("navigation", { name: "Tahapan roadmap" }).getByRole("button", { name: new RegExp(`^${stage === "foundation" ? "Fondasi" : stage} `) }).click();
      await page.getByRole("button", { name: `Buka bab: ${chapter.title}`, exact: true }).click();
    }
    await expect(page.getByRole("dialog", { name: "Ingin membaca materi dari awal?" })).toBeVisible();
    await page.getByRole("button", { name: "Lanjutkan posisi terakhir", exact: true }).click();
    await expect(page.locator(".course-step h3")).toHaveText(chapter.steps[1].title);
  }
  await page.goto("/");
  await expect(page).toHaveURL(/#roadmap$/);
  await page.getByRole("button", { name: "Baca dari awal bab", exact: true }).click();
  await expect(page.locator(".course-step h3")).toHaveText("Kenali bentuk dan bunyi");
});

test("material pages resume exactly and do not complete a study step early", async ({ page }) => {
  await page.goto("/#roadmap");
  await page.getByRole("button", { name: /^Buka bab:/ }).first().click();
  await expect(page.locator(".course-options")).toHaveCount(0);
  await page.getByRole("button", { name: "Bagian berikutnya", exact: true }).click();
  await expect(page.getByRole("navigation", { name: "Bagian materi" }).getByRole("combobox")).toHaveValue("1");
  await expect(page.locator(".course-chapter-heading")).toContainText("0 dari 4");
  await page.reload();
  await page.getByRole("button", { name: "Lanjutkan posisi terakhir", exact: true }).click();
  await expect(page.getByRole("navigation", { name: "Bagian materi" }).getByRole("combobox")).toHaveValue("1");
  await expect(page.locator(".course-character-list button")).toHaveCount(5);
});

test("course schedule saves separately and changes the actual session list", async ({ page }) => {
  await page.goto("/#roadmap");
  const panel = page.getByRole("region", { name: "Jadwal course" });
  await panel.getByText("Atur waktu belajar", { exact: true }).click();
  await panel.getByLabel("Menit per sesi").selectOption("10");
  await panel.getByLabel("Hari per minggu").selectOption("3");
  await panel.getByRole("button", { name: "Simpan jadwal" }).click();
  await expect(panel).toContainText("10 menit · 3 hari/minggu");
  const before = await panel.locator("p").innerText();
  await panel.getByLabel("Menit per sesi").selectOption("45");
  await panel.getByRole("button", { name: "Simpan jadwal" }).click();
  await expect(panel.locator("p")).not.toHaveText(before);
  await page.reload();
  await expect(panel).toContainText("45 menit · 3 hari/minggu");
  await page.getByRole("navigation", { name: "Tahapan roadmap" }).getByRole("button", { name: /^N5 / }).click();
  await expect(panel).not.toContainText("45 menit · 3 hari/minggu");
});

test("retrying a failed reread opens the first page and keeps existing progress", async ({ page }) => {
  await page.goto("/#roadmap");
  await page.getByRole("button", { name: /^Buka bab:/ }).first().click();
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Cek bacaan/ }).click();
  await page.getByRole("radio", { name: "kao", exact: true }).click();
  await page.getByRole("button", { name: "Periksa jawaban", exact: true }).click();
  await expect(page.locator(".course-chapter-heading")).toContainText("1 dari 4");
  await page.reload();
  const dialog = page.getByRole("dialog", { name: "Ingin membaca materi dari awal?" });
  await expect(dialog).toBeVisible();
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args: Parameters<IDBObjectStore["put"]>) {
      if (this.name === "learning") {
        IDBObjectStore.prototype.put = put;
        throw new DOMException("Storage full", "QuotaExceededError");
      }
      return put.apply(this, args);
    };
  });
  await dialog.getByRole("button", { name: "Baca dari awal bab", exact: true }).click();
  await expect(dialog.getByRole("alert")).toContainText("Posisi belum tersimpan");
  await expect(dialog.getByRole("button", { name: "Lanjutkan posisi terakhir", exact: true })).toBeDisabled();
  await dialog.getByRole("button", { name: "Coba simpan lagi", exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Bagian materi" }).getByRole("combobox")).toHaveValue("0");
  await expect(page.locator(".course-chapter-heading")).toContainText("1 dari 4");
  await page.getByRole("navigation", { name: "Langkah bab" }).getByRole("button", { name: /Cek bacaan/ }).click();
  await expect(page.getByRole("radio", { name: "kao", exact: true })).toBeChecked();
  await expect(page.locator(".course-feedback")).toContainText("Tepat.");
});

test("restoring a course plan updates the open form before it can be saved", async ({ page }) => {
  await page.goto("/#roadmap");
  const panel = page.getByRole("region", { name: "Jadwal course" });
  await panel.getByText("Atur waktu belajar", { exact: true }).click();
  await panel.getByLabel("Menit per sesi").selectOption("10");
  await panel.getByLabel("Hari per minggu").selectOption("2");
  const restored = createInitialState();
  restored.course = { chapters: {}, plans: { foundation: { minutes: 45, daysPerWeek: 3 } } };
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  await page.getByLabel("Pilih cadangan JSON").setInputFiles({ name: "plan.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(restored)) });
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Pulihkan cadangan JSON", exact: true }).click();
  await expect(page.getByText("Cadangan berhasil dipulihkan.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Tutup panel" }).click();
  await expect(panel.getByLabel("Menit per sesi")).toHaveValue("45");
  await expect(panel.getByLabel("Hari per minggu")).toHaveValue("3");
  await panel.getByRole("button", { name: "Simpan jadwal" }).click();
  await expect(page.locator(".course-save-status")).toContainText("Progres tersimpan");
  await page.reload();
  await expect(panel).toContainText("45 menit · 3 hari/minggu");
});

test("multi-sentence notebook exports original ink as PNG", async ({ page }) => {
  await page.goto("/#practice");
  await page.locator(".writing-prompt").first().click();
  await page.getByRole("button", { name: "Gunakan kotak huruf" }).click();
  await expect(page.locator(".notebook-cell")).toHaveCount(33);
  await page.getByRole("button", { name: "Salin", exact: true }).click();
  const box = await page.getByLabel("Area menulis kotak 1", { exact: true }).boundingBox();
  await page.mouse.move(box!.x + 10, box!.y + 10);
  await page.mouse.down();
  await page.mouse.move(box!.x + 50, box!.y + 50, { steps: 10 });
  await page.mouse.up();
  const downloaded = page.waitForEvent("download");
  await page.getByRole("button", { name: "Unduh tulisan PNG" }).click();
  const download = await downloaded;
  expect(download.suggestedFilename()).toBe("tulisan-jepang.png");
  const png = await readFile((await download.path())!);
  const exported = await page.evaluate(async data => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width; canvas.height = image.height;
    const context = canvas.getContext("2d")!;
    context.drawImage(image, 0, 0);
    const { data: pixels } = context.getImageData(0, 0, canvas.width, canvas.height);
    let ink = 0, outsideFirstCell = 0;
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (pixels[offset] > 250 && pixels[offset + 1] > 250 && pixels[offset + 2] > 250) continue;
      ink++;
      const x = offset / 4 % canvas.width, y = Math.floor(offset / 4 / canvas.width);
      if (x >= canvas.width / 8 || y >= canvas.width / 8) outsideFirstCell++;
    }
    return { ink, outsideFirstCell };
  }, png.toString("base64"));
  expect(exported.ink).toBeGreaterThan(100);
  expect(exported.outsideFirstCell).toBe(0);
  await page.getByRole("button", { name: "Simpan latihan", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
});
