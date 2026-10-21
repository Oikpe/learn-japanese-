import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on('pageerror', error => { errors.push(error.message); console.log('PAGE ERROR: ' + error.message); });
page.on('requestfailed', request => console.log('REQUEST FAILED: ' + request.url() + ' ' + request.failure()?.errorText));
await page.goto('http://127.0.0.1:3000/#video');
await page.getByLabel('Unggah video atau audio').waitFor({ state: 'attached' });
const base64 = (await readFile('references/workbooks/N5-2012-Q4.mp3')).toString('base64');
const samples = await page.evaluate(async data => {
  const context = new AudioContext({ sampleRate: 16000 });
  const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0));
  const audio = await context.decodeAudioData(bytes.buffer);
  const values = Array.from(audio.getChannelData(0).slice(0, 15 * 16000));
  await context.close(); return values;
}, base64);
const pcm = Buffer.alloc(44 + samples.length * 2);
pcm.write('RIFF', 0); pcm.writeUInt32LE(pcm.length - 8, 4); pcm.write('WAVEfmt ', 8); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22); pcm.writeUInt32LE(16000, 24); pcm.writeUInt32LE(32000, 28); pcm.writeUInt16LE(2, 32); pcm.writeUInt16LE(16, 34); pcm.write('data', 36); pcm.writeUInt32LE(samples.length * 2, 40);
samples.forEach((sample, i) => pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, sample)) * 32767), 44 + i * 2));
const videoBytes = await page.evaluate(async data => {
  const context = new AudioContext(); await context.resume();
  const decoded = await context.decodeAudioData(Uint8Array.from(atob(data), c => c.charCodeAt(0)).buffer);
  const source = context.createBufferSource(); source.buffer = decoded;
  const destination = context.createMediaStreamDestination(); source.connect(destination);
  const canvas = document.createElement('canvas'); canvas.width = 640; canvas.height = 360;
  const drawing = canvas.getContext('2d'); drawing.fillStyle = '#263322'; drawing.fillRect(0, 0, 640, 360); drawing.fillStyle = '#ffffff'; drawing.font = '32px sans-serif'; drawing.fillText('日本語の練習 · video QA', 60, 180);
  const stream = new MediaStream([...canvas.captureStream(5).getVideoTracks(), ...destination.stream.getAudioTracks()]);
  const recorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp8,opus' }); const parts = [];
  const complete = new Promise(resolve => { recorder.ondataavailable = event => parts.push(event.data); recorder.onstop = async () => resolve(Array.from(new Uint8Array(await new Blob(parts).arrayBuffer()))); });
  recorder.start(); source.start(); source.onended = () => recorder.stop();
  const result = await complete; stream.getTracks().forEach(track => track.stop()); await context.close(); return result;
}, pcm.toString('base64'));
await page.getByLabel('Unggah video atau audio').setInputFiles({ name: 'jlpt-15-seconds-video.webm', mimeType: 'video/webm', buffer: Buffer.from(videoBytes) });
await page.getByRole('button', { name: 'Proses percakapan Jepang', exact: true }).click();
const logger = setInterval(async () => { try { console.log((await page.locator('.processing-status').textContent()) ?? 'Waiting'); } catch {} }, 15000);
try {
  await page.waitForFunction(() => document.querySelector('.processing-status')?.textContent?.includes('Transkrip selesai') || document.querySelector('[role="alert"]'), null, { timeout: 600000 });
  const status = await page.locator('.processing-status').textContent().catch(() => '');
  const alert = (await page.locator('[role="alert"]').allTextContents()).filter(text => text.trim());
  const transcript = await page.locator('.transcript-list').allTextContents();
  await page.screenshot({ path: 'artifacts/revision3-video-transcription.png', fullPage: true });
  await writeFile('artifacts/media-qa.json', JSON.stringify({ status, alert, transcript, errors }, null, 2));
  console.log(JSON.stringify({ status, alert, transcript, errors }));
  if (alert.length || !transcript.length) process.exitCode = 1;
} finally { clearInterval(logger); await browser.close(); }
