/* Memotret DompetKeluarga dari render nyata di Chromium headless.
   Jalankan dulu `node serve.ts` di terminal lain, lalu `node take-shots.mjs`.
   Tangkapan 3 menambahkan satu pengeluaran contoh lewat formulir, supaya tabel
   dan diagram menunjukkan baris baru yang benar-benar masuk. */

import { chromium } from '/home/hatch/workspace/makefun/shots/node_modules/playwright-core/index.mjs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const shotsDir = join(here, 'screenshots');

const browser = await chromium.launch({
  executablePath: '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1200/chrome-headless-shell-linux64/chrome-headless-shell',
});

async function ambil(nama, hash, lebar, tinggi, aksi) {
  const page = await browser.newPage({ viewport: { width: lebar, height: tinggi } });
  await page.goto('http://localhost:8080/' + hash, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  if (aksi) await aksi(page);
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(shotsDir, nama), type: 'jpeg', quality: 80 });
  console.log('shot', nama, lebar + 'x' + tinggi);
  await page.close();
}

await ambil('1-dashboard.jpg', '#/', 1280, 800);
await ambil('2-perencana.jpg', '#/perencana', 1280, 800);
await ambil('3-pengeluaran.jpg', '#/pengeluaran', 1280, 800, async (page) => {
  await page.fill('#ket', 'Beli buah di pasar pagi');
  await page.fill('#jml', '65000');
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 5000 });
});
await ambil('4-phone.jpg', '#/', 390, 844);

await browser.close();
console.log('selesai');
