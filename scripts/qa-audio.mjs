import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
const errors = [];
page.on('pageerror', error => { errors.push(error.message); console.log(error.message); });
page.on('requestfailed', request => console.log('REQUEST FAILED: ' + request.url() + ' ' + request.failure()?.errorText));
await page.addInitScript(() => {
  const start = AudioBufferSourceNode.prototype.start;
  globalThis.audioEvidence = [];
  AudioBufferSourceNode.prototype.start = function (...args) {
    if (this.buffer) { const samples = this.buffer.getChannelData(0); let energy = 0; for (const sample of samples) energy += sample * sample; globalThis.audioEvidence.push({ duration: this.buffer.duration, sampleRate: this.buffer.sampleRate, rms: Math.sqrt(energy / samples.length) }); }
    return start.apply(this, args);
  };
});
await page.goto('http://127.0.0.1:3000/');
await page.getByRole('button', { name: 'Dengarkan kata teman', exact: true }).click();
await page.getByRole('button', { name: 'Unduh & siapkan suara Jepang', exact: true }).click();
const logger = setInterval(async () => { try { console.log('Preparing audio; ' + (await page.locator('[role="alert"]').allTextContents()).join(' ')); } catch {} }, 20000);
try {
  await page.getByRole('button', { name: 'Coba suara Jepang', exact: true }).waitFor({ state: 'visible' });
  await page.waitForFunction(() => { const button = [...document.querySelectorAll('button')].find(button => button.textContent === 'Coba suara Jepang'); return (button && !button.disabled) || [...document.querySelectorAll('[role="alert"]')].some(element => element.textContent?.trim()); }, null, { timeout: 600000 });
  await page.getByRole('button', { name: 'Coba suara Jepang', exact: true }).click({ timeout: 2000 });
  await page.waitForFunction(() => globalThis.audioEvidence.length > 0, null, { timeout: 120000 });
  const evidence = await page.evaluate(() => globalThis.audioEvidence);
  await page.screenshot({ path: 'artifacts/revision3-local-audio.png', fullPage: true });
  await writeFile('artifacts/audio-qa.json', JSON.stringify({ evidence, errors }, null, 2));
  console.log(JSON.stringify({ evidence, errors }));
  if (!evidence.some(item => item.rms > .001 && item.duration > 1) || errors.length) process.exitCode = 1;
} catch (error) { console.log(error.message); console.log(await page.locator('[role="alert"]').allTextContents()); await page.screenshot({ path: 'artifacts/audio-failure.png', fullPage: true }); process.exitCode = 1; }
finally { clearInterval(logger); await browser.close(); }
