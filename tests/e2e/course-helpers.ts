import { expect, type Page } from "@playwright/test";

export async function resumeDialogs(page: Page) {
  await page.addLocatorHandler(page.getByRole("dialog", { name: "Ingin membaca materi dari awal?" }), async () => {
    await page.getByRole("button", { name: "Lanjutkan posisi terakhir", exact: true }).click();
  });
}

export async function finishStudy(page: Page) {
  await expect(page.locator(".course-step")).toBeVisible();
  const selector = page.getByRole("navigation", { name: "Bagian materi" }).getByRole("combobox");
  if (await selector.count()) {
    const count = await selector.locator("option").count();
    while (Number(await selector.inputValue()) < count - 1) {
      const before = Number(await selector.inputValue());
      await page.getByRole("button", { name: "Bagian berikutnya", exact: true }).click();
      await expect(selector).toHaveValue(String(before + 1));
    }
  }
  await page.getByRole("button", { name: "Selesai & lanjut →", exact: true }).click();
}

export async function selectSection(page: Page, title: string) {
  const option = page.getByRole("navigation", { name: "Bagian materi" }).getByRole("option").filter({ hasText: title });
  const value = await option.getAttribute("value");
  await page.getByRole("navigation", { name: "Bagian materi" }).getByRole("combobox").selectOption(value!);
}
