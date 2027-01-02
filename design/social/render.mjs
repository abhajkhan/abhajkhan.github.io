// Renders the social cards and the raster icons. Playwright is not a project
// dependency, so pass a folder that has it installed:
//   node design/social/render.mjs /path/to/portfolio-visual-baseline
import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

if (!process.argv[2]) throw new Error('Pass the path of a folder with Playwright installed.');
const { chromium } = createRequire(resolve(process.argv[2], 'package.json'))('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const name of ['site', 'kanakk']) {
  await page.goto(pathToFileURL(resolve('design/social', name + '.html')).href);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  const png = await sharp(await page.screenshot()).png({ palette: true, quality: 95, effort: 10 }).toFile(resolve('public/assets/social', name + '.png'));
  console.log(name, png.width + 'x' + png.height, Math.round(png.size / 1024) + ' KiB');
}
await browser.close();

const svg = await readFile('public/favicon.svg');
const icon = size => sharp(svg, { density: 1200 }).resize(size, size);
// Touch icons are shown without transparency, so give the mascot a background.
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#fff8ed' } })
  .composite([{ input: await icon(140).png().toBuffer() }]).png().toFile('public/apple-touch-icon.png');
// A single 32px PNG inside an ICO container, for /favicon.ico requests.
const png = await icon(32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header[6] = 32; header[7] = 32;
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([header, png]));
