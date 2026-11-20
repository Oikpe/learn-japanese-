import { expect, test } from "@playwright/test";
import { createInitialState } from "../../src/lib/learning";

test("a backup restores progress after confirmation and survives reload", async ({ page }) => {
  const restored = createInitialState();
  restored.preferences.name = "Dari cadangan";
  await page.goto("/#today");
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  await page.getByLabel("Pilih cadangan JSON").setInputFiles({ name: "backup.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ state: restored })) });
  await expect(page.getByText("0 aktivitas · 0 latihan tulisan · 0 kata", { exact: true })).toBeVisible();
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByRole("button", { name: "Pulihkan cadangan JSON", exact: true }).click();
  await expect(page.getByLabel("Nama panggilan")).toHaveValue("");
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Pulihkan cadangan JSON", exact: true }).click();
  await expect(page.getByText("Cadangan berhasil dipulihkan.", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Nama panggilan")).toHaveValue("Dari cadangan");
  await page.getByRole("button", { name: "Tutup panel" }).click();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Hari ini, Dari cadangan" })).toBeVisible();
});

test("invalid backup data does not replace local progress and cloud is honestly optional", async ({ page }) => {
  await page.goto("/#today");
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  await page.getByLabel("Pilih cadangan JSON").setInputFiles({ name: "broken.json", mimeType: "application/json", buffer: Buffer.from('{"version":1,"writing":[null]}') });
  await expect(page.getByText("Struktur cadangan tidak cocok", { exact: false })).toBeVisible();
  await expect(page.getByRole("button", { name: "Pulihkan cadangan JSON", exact: true })).toHaveCount(0);
  await expect(page.getByText("Cadangan akun belum tersedia.", { exact: false })).toBeVisible();
  await expect(page.getByLabel("Nama panggilan")).toHaveValue("");
});
