import { expect, test, type Page, type Locator } from "@playwright/test";

async function drawStroke(page: Page, canvas: Locator, points: { x: number; y: number }[]) {
  await canvas.scrollIntoViewIfNeeded();
  const bounds = (await canvas.boundingBox())!;
  await page.mouse.move(bounds.x + points[0].x * bounds.width, bounds.y + points[0].y * bounds.height);
  await page.mouse.down();
  for (const point of points.slice(1)) {
    await page.mouse.move(bounds.x + point.x * bounds.width, bounds.y + point.y * bounds.height);
  }
  await page.mouse.up();
}

test("picture hotspots, grammar breakdown, and vocabulary save work together", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/#today");
  await page.locator(".scene-disclosure > summary").click();
  await expect(page.getByRole("img", { name: /Ilustrasi kedai Jepang/ })).toBeVisible();
  for (const [name, translation] of [["kucing", "Ada seekor kucing."], ["buku", "Saya membaca buku."], ["nasi / makanan", "Saya makan nasi."], ["air", "Tolong beri saya air."]]) {
    await page.getByRole("button", { name: `Pelajari ${name}`, exact: true }).click();
    await expect(page.locator(".scene-translation")).toHaveText(translation);
  }
  await page.locator(".scene-sentence").getByRole("button", { name: "を", exact: true }).click();
  await expect(page.locator(".scene-explanation")).toContainText("menandai objek");
  await page.locator(".scene-actions").getByRole("button", { name: "Simpan kata", exact: true }).click();
  await expect(page.getByRole("button", { name: "Ada di koleksi", exact: true })).toBeVisible();
  await page.goto("/#review");
  await page.getByRole("button", { name: "Tampilkan jawaban" }).click();
  await expect(page.getByRole("heading", { name: "Air", exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test("a multi-character notebook preserves each cell and can be continued after reload", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/#practice");
  await page.getByRole("button", { name: "Kalimat", exact: true }).click();
  await page.getByRole("button", { name: /水をください mizu o kudasai/ }).click();
  await expect(page.locator(".notebook-grid canvas")).toHaveCount(6);
  await drawStroke(page, page.getByLabel("Area menulis kotak 1", { exact: true }), [{ x: .3, y: .2 }, { x: .3, y: .8 }]);
  await drawStroke(page, page.getByLabel("Area menulis kotak 2", { exact: true }), [{ x: .2, y: .4 }, { x: .8, y: .4 }]);
  await page.getByRole("button", { name: "Urungkan goresan" }).click();
  await expect(page.locator(".notebook-cell").nth(0).getByText("1 goresan", { exact: true })).toBeVisible();
  await expect(page.locator(".notebook-cell").nth(1).getByText("0 goresan", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Ulangi goresan" }).click();
  await page.getByRole("button", { name: "Simpan latihan", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Tutup panel" }).click();
  await page.reload();
  await page.getByRole("button").filter({ has: page.getByRole("img", { name: "Tulisan tersimpan 水をください", exact: true }) }).click();
  await expect(page.locator(".notebook-cell").nth(0).getByText("1 goresan", { exact: true })).toBeVisible();
  await expect(page.locator(".notebook-cell").nth(1).getByText("1 goresan", { exact: true })).toBeVisible();
  for (const viewport of [{ width: 1024, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    expect(await page.getByRole("dialog").evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    await page.getByRole("button", { name: "Pilih kotak 1", exact: true }).click();
    await expect(page.getByRole("img", { name: "Panduan 水, 4 goresan", exact: true }).first()).toBeVisible();
    await page.screenshot({ path: `artifacts/sentence-${viewport.width}.png` });
  }
});

test("geometric feedback accepts the reference but rejects a reversed stroke with the same count", async ({ page }) => {
  await page.goto("/#practice");
  await page.getByLabel("Tulis beberapa kalimatmu sendiri").fill("一");
  await page.getByRole("button", { name: "Buka buku tulis", exact: true }).click();
  await page.getByRole("button", { name: "Salin", exact: true }).click();
  await expect(page.getByRole("img", { name: "Panduan 一, 1 goresan" })).toBeVisible();
  const canvas = page.getByLabel("Area menulis 一", { exact: true });
  await drawStroke(page, canvas, [{ x: .15, y: .5 }, { x: .3, y: .5 }, { x: .5, y: .49 }, { x: .7, y: .48 }, { x: .86, y: .48 }]);
  await page.getByRole("button", { name: "Cek goresan", exact: true }).click();
  await expect(page.getByText("Bentuk, arah, dan urutan mendekati panduan.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Bersihkan", exact: true }).click();
  await drawStroke(page, canvas, [{ x: .86, y: .48 }, { x: .7, y: .48 }, { x: .5, y: .49 }, { x: .3, y: .5 }, { x: .15, y: .5 }]);
  await page.getByRole("button", { name: "Cek goresan", exact: true }).click();
  await expect(page.getByText("Arah tampaknya terbalik.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: /Goresan 1 Arah tampaknya terbalik/ }).click();
  await expect(page.getByRole("button", { name: /Goresan 1 Arah tampaknya terbalik/ })).toHaveAttribute("aria-pressed", "true");
});

test("custom writing validates input, retains unsupported kanji, and does not invent a grade", async ({ page }) => {
  await page.goto("/#practice");
  await page.getByRole("button", { name: "Buka buku tulis", exact: true }).click();
  await expect(page.locator(".custom-writing-form").getByRole("alert")).toContainText("Isi 1–80");
  await page.getByLabel("Tulis beberapa kalimatmu sendiri").fill("abc");
  await page.getByRole("button", { name: "Buka buku tulis", exact: true }).click();
  await expect(page.locator(".custom-writing-form").getByRole("alert")).toContainText("Gunakan kana");
  await page.getByLabel("Tulis beberapa kalimatmu sendiri").fill("龘");
  await page.getByRole("button", { name: "Buka buku tulis", exact: true }).click();
  await expect(page.getByText("Belum ada panduan untuk karakter ini.", { exact: false })).toBeVisible();
  const canvas = page.getByLabel("Area menulis 龘", { exact: true });
  await drawStroke(page, canvas, [{ x: .2, y: .3 }, { x: .7, y: .8 }]);
  await expect(page.getByRole("button", { name: "Cek goresan", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Simpan latihan", exact: true }).click();
  await expect(page.getByRole("button", { name: "Tersimpan", exact: true })).toBeVisible();
});

test("scene interaction remains usable by keyboard and under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#today");
  await page.locator(".scene-disclosure > summary").click();
  const hotspot = page.getByRole("button", { name: "Pelajari kucing", exact: true });
  await hotspot.focus();
  await page.keyboard.press("Enter");
  await expect(hotspot).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".scene-translation")).toHaveText("Ada seekor kucing.");
  await expect(hotspot).toBeFocused();
  const outline = await hotspot.evaluate(element => getComputedStyle(element).outlineStyle);
  expect(outline).not.toBe("none");
  const duration = await page.locator(".scene-word-detail").evaluate(element => getComputedStyle(element).animationDuration);
  expect(parseFloat(duration)).toBeLessThan(.01);
  for (const viewport of [{ width: 320, height: 700 }, { width: 640, height: 900 }, { width: 900, height: 900 }, { width: 1280, height: 800 }]) {
    await page.setViewportSize(viewport);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const target = await hotspot.boundingBox();
    expect(target!.width).toBeGreaterThanOrEqual(44);
    expect(target!.height).toBeGreaterThanOrEqual(44);
    const image = page.locator(".scene-picture > img");
    const ratio = await image.evaluate(element => element.getBoundingClientRect().width / element.getBoundingClientRect().height);
    expect(ratio).toBeCloseTo(1.5, 1);
  }
});

test("writing modes, tolerance, animation, and notebook word choices respond", async ({ page }) => {
  await page.goto("/#practice");
  await page.getByRole("button", { name: "Kata", exact: true }).click();
  await page.getByRole("button", { name: /ねこ neko Kucing/ }).click();
  await expect(page.locator(".notebook-grid canvas")).toHaveCount(2);
  await page.getByRole("button", { name: "Dari ingatan", exact: true }).click();
  await expect(page.locator(".trace-underlay")).toHaveCount(0);
  await expect(page.locator(".writing-reference .kana-guide")).toHaveCount(0);
  await page.getByRole("button", { name: "Salin", exact: true }).click();
  await expect(page.locator(".writing-reference .kana-guide")).toBeVisible();
  await page.getByRole("combobox", { name: "Toleransi goresan", exact: true }).selectOption("strict");
  await expect(page.getByRole("combobox", { name: "Toleransi goresan", exact: true })).toHaveValue("strict");
  await page.getByRole("button", { name: "Putar urutan", exact: true }).click();
  await expect(page.locator(".writing-reference .animated-stroke").first()).toBeVisible();
  await page.getByRole("button", { name: "Jiplak", exact: true }).click();
  await expect(page.locator(".trace-underlay")).toHaveCount(2);
  await page.getByRole("button", { name: "Tutup panel" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Kalimat", exact: true }).click();
  await expect(page.getByRole("button", { name: /毎日日本語を勉強します/ })).toBeVisible();
});
