import { chromium, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const base = process.env.AUDIT_BASE_URL ?? 'http://127.0.0.1:3000';
const browser = await chromium.launch();
const page = await browser.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
const results = [];
async function inspect(label, width, screenshot = true) {
  for (const line of await page.locator('.romaji-line').all()) {
    await line.scrollIntoViewIfNeeded();
    await expect(line.locator('.romaji-loading')).toHaveCount(0);
  }
  await page.evaluate(() => { window.scrollTo(0, 0); document.querySelector('dialog[open]')?.scrollTo(0, 0); });
  const result = await page.evaluate(({ label, width }) => {
    const rgb = value => (value.match(/[\d.]+/g) ?? []).map(Number);
    const blend = (a, b) => a.slice(0, 3).map((v, i) => v * (a[3] ?? 1) + b[i] * (1 - (a[3] ?? 1)));
    const luminance = color => color.slice(0, 3).map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
    const root = document.querySelector('dialog[open]') ?? document.body;
    const contrast = [], smallTargets = [], overflow = [], textPairs = new Map();
    for (const el of root.querySelectorAll('*')) {
      const rect = el.getBoundingClientRect(), style = getComputedStyle(el);
      if (!rect.width || !rect.height || !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
      if (rect.right > innerWidth + 1 || rect.left < -1) overflow.push({ tag: el.tagName, class: el.className, text: el.textContent.trim().slice(0, 60) });
      if (el.matches('button, select, summary, a[href]') && !el.closest(':disabled') && (rect.width < 43.5 || rect.height < 43.5)) smallTargets.push({ tag: el.tagName, class: el.className, text: el.textContent.trim().slice(0, 50), width: rect.width, height: rect.height });
      if (![...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()) || el.closest(':disabled, [aria-disabled="true"], svg')) continue;
      const parents = []; let parent = el;
      while (parent) { parents.unshift(parent); parent = parent.parentElement; }
      let background = [255, 255, 255], opacity = 1;
      for (const ancestor of parents) {
        const css = getComputedStyle(ancestor);
        background = blend(rgb(css.backgroundColor), background);
        opacity *= Number(css.opacity);
      }
      if (opacity < .99) continue;
      const foreground = blend(rgb(style.color), background);
      const a = luminance(foreground), b = luminance(background);
      const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      const large = parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && parseInt(style.fontWeight) >= 700);
      textPairs.set(`${foreground}/${background}/${large}`, { foreground, background, large, ratio });
      if (ratio < (large ? 3 : 4.5)) contrast.push({ text: el.textContent.trim().slice(0, 70), class: el.className, color: style.color, background, ratio: Number(ratio.toFixed(2)), size: style.fontSize });
    }
    return { label, width, title: document.title, pageOverflow: document.documentElement.scrollWidth > innerWidth, overflow: overflow.slice(0, 20), contrast, smallTargets, textPairs: [...textPairs.values()] };
  }, { label, width });
  results.push(result);
  if (screenshot) await page.screenshot({ path: `artifacts/revision10-${label}-${width}.png`, fullPage: await page.locator('dialog[open]').count() === 0 });
}
for (const width of [320, 390, 600, 768, 900, 1024, 1440]) {
  await page.setViewportSize({ width, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ['today', 'roadmap', 'learn', 'review', 'library', 'practice', 'tests', 'explore', 'video']) {
    await page.goto(`${base}/#${route}`);
    await page.getByRole('heading', { level: 1 }).waitFor();
    if (route === 'tests') await page.getByRole('button', { name: 'Mulai lembar jawaban', exact: true }).waitFor();
    await inspect(route, width);
  }
  await page.goto(`${base}/#roadmap`);
  await page.getByRole('navigation', { name: 'Tahapan roadmap' }).getByRole('button', { name: /^N5 / }).click();
  await page.getByRole('button', { name: 'Buka bab: Bentuk ない: menyangkal dan meminta jangan', exact: true }).click();
  await page.getByRole('navigation', { name: 'Langkah bab' }).getByRole('button').nth(1).click();
  await page.getByText('Progres tersimpan di perangkat ini.', { exact: true }).waitFor();
  await expect(page.getByRole('heading', { level: 3, name: 'Peta bentuk ない dan pengecualian' })).toBeVisible();
  await page.getByText('Asal materi & bacaan lanjutan', { exact: true }).click();
  await inspect('reader', width);
  await page.getByRole('heading', { level: 3, name: 'Peta bentuk ない dan pengecualian' }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: `artifacts/revision10-reader-detail-${width}.png` });
  await page.locator('.course-table-scroll').first().screenshot({ path: `artifacts/revision10-reader-table-${width}.png` });
  await page.goto(`${base}/#learn`);
  await page.getByRole('button', { name: 'Pelajari あ, a', exact: true }).click();
  await page.getByRole('img', { name: 'Panduan あ, 3 goresan' }).waitFor();
  await inspect('kana', width);
  await page.getByRole('button', { name: 'Tutup panel', exact: true }).click();
  await page.goto(`${base}/#library`);
  await page.getByRole('button', { name: 'Kamus N5–N1', exact: true }).click();
  await page.locator('.corpus-entry').first().click();
  await page.locator('.entry-heading').waitFor();
  await inspect('word', width);
  const token = page.locator('dialog[open] .word-token').first();
  await token.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('complementary', { name: 'Detail kata' })).toBeVisible();
  await inspect('word-inspector', width);
  await page.getByRole('button', { name: 'Tutup panel', exact: true }).click();
  await page.goto(`${base}/`);
  const settings = width > 900 ? page.getByRole('button', { name: 'Pengaturan', exact: true }) : page.getByRole('button', { name: 'Buka pengaturan', exact: true });
  await settings.click();
  await page.getByLabel('Nama panggilan').waitFor();
  await inspect('settings', width);
  await page.getByRole('button', { name: 'Tutup panel', exact: true }).click();
  // Each viewport starts the course from the index without changing learner data.
  await page.goto(`${base}/#roadmap`);
  await page.getByRole('button', { name: '← Daftar modul & bab', exact: true }).click();
  await page.getByRole('navigation', { name: 'Tahapan roadmap' }).getByRole('button', { name: /^Fondasi / }).click();
  await page.getByText('Progres tersimpan di perangkat ini.', { exact: true }).waitFor();
}
await writeFile('artifacts/revision10-ui.json', JSON.stringify({ base, results, errors }, null, 2));
const summary = { checked: results.length, overflow: results.filter(r => r.pageOverflow).map(r => [r.label, r.width]), contrast: results.flatMap(r => r.contrast.map(c => ({ label: r.label, viewport: r.width, ...c }))), smallTargets: results.flatMap(r => r.smallTargets.map(c => ({ label: r.label, viewport: r.width, ...c }))), errors };
console.log(JSON.stringify(summary));
await browser.close();
if (summary.overflow.length || summary.contrast.length || summary.smallTargets.length || errors.length) process.exitCode = 1;
