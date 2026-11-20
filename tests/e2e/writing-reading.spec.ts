import { expect, test } from "@playwright/test";

test("a learner can read partial line ink, retry a failed reader, and continue the saved notebook", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#practice");
  await page.getByLabel("Tulis beberapa kalimatmu sendiri").fill("い人。");
  await page.getByRole("button", { name: "Buka buku tulis" }).click();
  await page.getByRole("button", { name: "Tulis di kertas bergaris" }).click();
  const canvas = page.getByLabel("Area menulis baris 1", { exact: true });
  await canvas.scrollIntoViewIfNeeded();
  const box = (await canvas.boundingBox())!;
  for (const stroke of [
    [[.22,.2],[.21,.39],[.23,.52],[.30,.70],[.35,.72],[.43,.57]],
    [[.64,.2],[.73,.26],[.79,.37],[.82,.51]],
    [[1.12,.49],[1.90,.49]],
  ]) {
    for (const [index, [x,y]] of stroke.entries()) {
      await page.mouse.move(box.x + x*box.width/3, box.y + y*box.height, { steps: index ? 4 : 1 });
      if (!index) await page.mouse.down();
    }
    await page.mouse.up();
  }
  await page.route("**/workers/read-writing.js", route => route.abort(), { times: 1 });
  const read = page.getByRole("button", { name: "Baca tulisan saya" });
  await read.click();
  await expect(page.getByText(/Pengenal tulisan gagal dimuat/)).toBeVisible();
  await read.click();
  await expect(page.locator(".ink-transcript")).toHaveText("い一□");
  await expect(page.locator(".ink-reading")).toContainText("1 dari 2 karakter");
  await page.getByText(/Lihat per posisi/).click();
  await expect(page.locator(".ink-reading")).toContainText("Posisi 2 terbaca 一");
  await page.getByRole("button", { name: "Urungkan goresan" }).click();
  await expect(page.locator(".ink-transcript")).toHaveCount(0);
  await page.getByRole("button", { name: "Simpan latihan", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  await page.reload();
  await page.locator(".writing-history-card").first().click();
  await expect(canvas).toBeVisible();
  await read.click();
  await expect(page.locator(".ink-transcript")).toHaveText("い□□");
});
