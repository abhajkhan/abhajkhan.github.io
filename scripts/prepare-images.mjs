import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { basename, extname, resolve } from 'node:path';
import sharp from 'sharp';

// Full-resolution originals in public/ are never changed. Generated preview
// files use content-based names so stale CDN/browser copies cannot replace them.
const assets = {
  '/abhaj-closeup.jpg': [240, 360, 480, 720],
  '/assets/kanakk/11-desktop-table.png': [360, 480, 720, 960, 1440, 2160, 2880],
  '/assets/kanakk/01-mobile-table.png': [240, 360, 480, 720, 960],
  '/assets/kanakk/02-mobile-add.png': [240, 360, 480, 720, 960],
  '/assets/kanakk/04-mobile-chart-detail.png': [360, 480, 720, 960],
  '/assets/kanakk/14-desktop-calendar-detail.png': [360, 480, 720, 960, 1440, 2160],
  '/assets/kanakk/07-mobile-sync.png': [240, 360, 480, 720, 960],
  '/assets/kanakk/16-export-dialog-detail.png': [240, 360, 480, 720, 960],
};
const output = resolve('public/assets/responsive');
const manifestPath = resolve('src/generated/responsive-images.json');
const options = { lossless: true, effort: 3 };
await mkdir(output, { recursive: true });
await mkdir(resolve('src/generated'), { recursive: true });
const previous = await readFile(manifestPath, 'utf8').then(JSON.parse).catch(() => ({}));
const manifest = {};
const used = new Set();
for (const [src, sizes] of Object.entries(assets)) {
  const original = await readFile(resolve('public', '.' + src));
  const metadata = await sharp(original).metadata();
  const { width, height } = metadata;
  if (!width || !height) throw new Error('Invalid image: ' + src);
  const revision = createHash('sha256').update(original).update(JSON.stringify({ sizes, options, sharp: sharp.versions.sharp })).digest('hex').slice(0, 12);
  const stem = basename(src, extname(src));
  const variants = [];
  const cached = previous[src]?.revision === revision ? previous[src] : undefined;
  let validCache = Boolean(cached);
  if (cached) {
    for (const v of cached.variants) {
      if (!(await stat(resolve('public', '.' + v.src)).catch(() => null))?.isFile()) validCache = false;
    }
  }
  if (validCache) variants.push(...cached.variants);
  else {
    for (const target of sizes.filter(w => w < width)) {
      const buffer = await sharp(original).resize({ width: target, withoutEnlargement: true }).webp(options).toBuffer();
      // An original that is more compact than a preview is already efficient.
      if (buffer.length >= original.length) continue;
      const filename = stem + '-' + revision + '-' + target + '.webp';
      await writeFile(resolve(output, filename), buffer);
      variants.push({ src: '/assets/responsive/' + filename, width: target, bytes: buffer.length });
    }
  }
  for (const v of variants) used.add(basename(v.src));
  manifest[src] = { width, height, bytes: original.length, revision, variants };
  console.log(src + ': ' + Math.round(original.length / 1024) + ' KiB original; ' + variants.map(v => v.width + 'w/' + Math.round(v.bytes / 1024) + ' KiB').join(', '));
}
// Clean only stale generated files within the dedicated output directory.
for (const filename of await readdir(output)) {
  if (filename.endsWith('.webp') && !used.has(filename)) await rm(resolve(output, filename));
}
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
