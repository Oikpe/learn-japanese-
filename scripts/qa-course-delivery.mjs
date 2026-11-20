import { chromium, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const base = process.env.AUDIT_BASE_URL ?? 'http://127.0.0.1:3000';
const browser = await chromium.launch();
let page = await browser.newPage();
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
  if (label === 'reading') await page.locator('.ink-reading').scrollIntoViewIfNeeded();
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
  if (screenshot) await page.screenshot({ path: `artifacts/revision12-${label}-${width}.png`, fullPage: await page.locator('dialog[open]').count() === 0 });
}

for (const width of [320,390,600,768,1024,1440]) {
  await page.close(); page = await browser.newPage({viewport:{width,height:1000}});
  page.on('pageerror', error=>errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(base+'/#roadmap');
  await page.getByRole('region',{name:'Jadwal course'}).waitFor();
  await page.getByText('Atur waktu belajar',{exact:true}).click();
  await inspect('index',width);
  await page.getByRole('button',{name:/^Buka bab:/}).first().click();
  await page.getByRole('button',{name:'Bagian berikutnya',exact:true}).click();
  await page.locator('.course-words').waitFor();
  await inspect('kana-page',width);
  await page.reload(); await page.getByRole('dialog').waitFor();
  await inspect('resume',width);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button',{name:'← Daftar modul & bab',exact:true}).click();
  await page.getByRole('navigation',{name:'Tahapan roadmap'}).getByRole('button',{name:/^N5 /}).click();
  await page.getByRole('button',{name:'Buka bab: Memilih payung',exact:true}).click();
  await page.getByRole('navigation',{name:'Langkah bab'}).getByRole('button',{name:/Pahami pola/}).click();
  await page.getByRole('navigation',{name:'Bagian materi'}).getByRole('combobox').selectOption('2');
  await page.getByRole('table').waitFor();
  await inspect('n5-table',width);
  await page.getByRole('button',{name:'← Daftar modul & bab',exact:true}).click();
  await page.getByRole('navigation',{name:'Tahapan roadmap'}).getByRole('button',{name:/^N2 /}).click();
  await inspect('n2-index',width);
  await page.getByRole('button',{name:'Buka bab: Membaca hasil survei',exact:true}).click();
  const steps = page.getByRole('navigation',{name:'Langkah bab'});
  await steps.getByRole('button',{name:/Pahami pola/}).click();
  await page.getByRole('navigation',{name:'Bagian materi'}).getByRole('combobox').selectOption('1');
  await inspect('n2-worked-example',width);
  await steps.getByRole('button',{name:/Coba pada teks baru/}).click();
  await page.getByRole('radio',{name:'Lima puluh toko'}).click();
  await expect(page.getByRole('radio',{name:'Lima puluh toko'})).toBeChecked();
  await page.getByRole('button',{name:'Periksa jawaban'}).click();
  await expect(page.locator('.course-feedback')).toContainText('Sepuluh toko');
  await inspect('n2-transfer',width);
  await page.goto(base+'/#practice'); await page.locator('.writing-prompt').first().waitFor();
  await inspect('writing-index',width);
  await page.locator('.writing-prompt').first().click(); await page.getByRole('dialog').waitFor(); await page.getByLabel('Area menulis baris 1',{exact:true}).waitFor();
  await inspect('paragraph',width);
  await page.getByRole('button', {name:'Gunakan kotak huruf'}).click(); await page.getByLabel('Area menulis kotak 33', {exact:true}).waitFor();
  await inspect('notebook',width);
  const canvas = page.getByLabel('Area menulis kotak 1',{exact:true});
  await canvas.scrollIntoViewIfNeeded();
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + box.width*.15, box.y+box.height*.5);
  await page.mouse.down(); await page.mouse.move(box.x+box.width*.8, box.y+box.height*.5,{steps:10}); await page.mouse.up();
  await page.getByRole('button',{name:'Baca tulisan saya'}).click();
  await page.locator('.ink-transcript').waitFor();
  await page.getByText(/Lihat per posisi/).click();
  await page.getByText(/Lihat per posisi/).focus();
  await page.keyboard.press('Enter'); await page.keyboard.press('Enter');
  await page.locator('.ink-reading').scrollIntoViewIfNeeded();
  await inspect('reading',width);
}
await writeFile('artifacts/revision12-ui.json', JSON.stringify({results,errors},null,2));
console.log(JSON.stringify({states:results.length,pageOverflow:results.filter(x=>x.pageOverflow),contrast:results.filter(x=>x.contrast.length).map(x=>({label:x.label,width:x.width,issues:x.contrast})),smallTargets:results.filter(x=>x.smallTargets.length).map(x=>({label:x.label,width:x.width,issues:x.smallTargets})),errors}));
await browser.close();
if (errors.length || results.some(result => result.pageOverflow || result.contrast.length || result.smallTargets.length)) process.exitCode = 1;
