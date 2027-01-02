import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, relative, sep } from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';

const root = resolve('dist');
// Pages built with CaseStudyLayout. Add new case studies here.
const caseStudies = ['kanakk.html'];
const pages = ['index.html', 'work.html', 'about.html', 'contact.html', '404.html', 'projects.html', ...caseStudies];
const publicRoot = resolve('public');
const criticalCounts = { 'index.html': 1, 'work.html': 1, 'about.html': 1, 'contact.html': 0, '404.html': 0, 'projects.html': 0, ...Object.fromEntries(caseStudies.map(name => [name, 2])) };
const site = 'https://abhajkhan.me';
const descriptions = new Set();
const attribute = (html, pattern) => html.match(pattern)?.[1];
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(e => {
    const path = resolve(dir, e.name);
    return e.isDirectory() ? walk(path) : path;
  }))).flat();
}
for (const name of pages) {
  const html = await readFile(resolve(root, name), 'utf8');
  assert.match(html, /<!doctype html>/i, name + ': valid HTML document');
  if (name === 'projects.html') {
    assert.match(html, /http-equiv="refresh"[^>]*url=\/work\.html/i, 'Legacy Work redirect');
  } else {
    assert.match(html, /<meta[^>]*name="viewport"/, name + ': viewport metadata');
    assert.match(html, /<header\b[^>]*class="site-head wrap"/, name + ': shared header');
    assert.match(html, /<footer\b[^>]*class="footer"/, name + ': footer');
    // Search and sharing metadata. The 404 page is deliberately not indexed.
    const canonical = attribute(html, /<link rel="canonical" href="([^"]+)"/);
    if (name === '404.html') {
      assert.equal(canonical, undefined, name + ': no canonical URL');
      assert.match(html, /<meta name="robots" content="noindex"/, name + ': not indexed');
    } else {
      assert.equal(canonical, site + (name === 'index.html' ? '/' : '/' + name), name + ': canonical URL');
      assert.equal(attribute(html, /property="og:url" content="([^"]+)"/), canonical, name + ': shared URL');
      assert.doesNotMatch(html, /content="noindex"/, name + ': indexable');
    }
    const description = attribute(html, /<meta name="description" content="([^"]+)"/);
    assert.ok(description && !descriptions.has(description), name + ': unique description');
    descriptions.add(description);
    const preview = attribute(html, /property="og:image" content="([^"]+)"/);
    assert.ok(preview?.startsWith(site + '/'), name + ': absolute share image URL');
    const { width, height } = await sharp(resolve(root, '.' + new URL(preview).pathname)).metadata();
    assert.deepEqual([width, height], [1200, 630], name + ': share image size');
    // Headings must not skip a level.
    const levels = [...html.matchAll(/<h([1-6])\b/g)].map(m => Number(m[1]));
    levels.forEach((level, i) => assert.ok(level <= (levels[i - 1] ?? 0) + 1, name + ': heading level skipped before h' + level));
    // These are the shared layout hooks used by CSS and motion.js.
    const sharedHooks = [
      [/<header\b[^>]*class="site-head wrap"/g, 'header'],
      [/<main\b[^>]*id="main"/g, 'main'],
      [/<footer\b[^>]*class="footer"/g, 'footer'],
      [/class="mascot"/g, 'mascot'],
      [/class="bee"/g, 'bee'],
      [/class="water"/g, 'watering control'],
      [/class="bed"/g, 'flower bed'],
      [/class="skip"/g, 'skip link'],
    ];
    for (const [pattern, label] of sharedHooks) {
      assert.equal([...html.matchAll(pattern)].length, 1, name + ': exactly one ' + label);
    }
    assert.equal([...html.matchAll(/class="sprig"/g)].length, 16, name + ': original flower pattern');
    assert.equal([...html.matchAll(/class="opening"/g)].length, criticalCounts[name] ? 1 : 0, name + ': cold-entry flower overlay');
    const nav = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0];
    assert.ok(nav, name + ': navigation');
    const active = ['work.html', 'about.html', 'contact.html'].includes(name);
    assert.equal([...nav.matchAll(/aria-current="page"/g)].length, active ? 1 : 0, name + ': active navigation count');
    if (active) assert.ok(nav.includes('href="/' + name + '" aria-current="page"'), name + ': correct active link');
    assert.match(html, /href="\/style\.css"/, name + ': stylesheet link');
    assert.match(html, /<script\b(?=[^>]*src="\/motion\.js")(?=[^>]*\bdefer\b)[^>]*>/, name + ': deferred animation script');
  }
  if (caseStudies.includes(name)) {
    for (const [pattern, label] of [
      [/<body\b[^>]*class="page-work page-case"/g, 'case-study theme'],
      [/<h1\b[^>]*id="case-title"/g, 'case-study heading'],
      [/<dl\b[^>]*class="case-meta"/g, 'case-study metadata'],
      [/<article\b[^>]*class="case-body wrap"/g, 'case-study body'],
    ]) {
      assert.equal([...html.matchAll(pattern)].length, 1, name + ': exactly one ' + label);
    }
    // Every screenshot links to its own original, and only the hero is eager.
    const shots = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*aria-label="[^"]+"[^>]*>\s*(<img\b[^>]*>)/g)];
    const images = [...html.matchAll(/<img\b[^>]*>/g)];
    assert.equal(shots.length, images.length, name + ': every screenshot has a labelled full-size link');
    for (const [, href, tag] of shots) {
      assert.ok(tag.includes('src="' + href + '"'), name + ': full-size link matches ' + href);
      assert.match(tag, /\balt="[^"]+"/, name + ': alternative text for ' + href);
      if (!tag.includes('data-critical-image')) assert.match(tag, /\bloading="lazy"/, name + ': lazy loading for ' + href);
    }
  }
  // Critical images must be preloaded with exactly the same responsive
  // candidates and sizes so the browser can reuse one request.
  const critical = [...html.matchAll(/<img\b[^>]*\bdata-critical-image\b[^>]*>/g)].map(m => m[0]);
  const preloads = [...html.matchAll(/<link\b[^>]*\bas="image"[^>]*>/g)].map(m => m[0]);
  assert.equal(critical.length, criticalCounts[name], name + ': critical image count');
  assert.equal(preloads.length, critical.length, name + ': responsive image preload count');
  for (const tag of critical) {
    const srcset = tag.match(/\bsrcset="([^"]+)"/)?.[1];
    const sizes = tag.match(/\bsizes="([^"]+)"/)?.[1];
    assert.match(tag, /\bloading="eager"/, name + ': critical image eager loading');
    assert.match(tag, /\bdecoding="sync"/, name + ': critical image sync decoding');
    assert.match(tag, /\bfetchpriority="high"/, name + ': critical image priority');
    assert.ok(preloads.some(p => p.includes('imagesrcset="' + srcset + '"') && p.includes('imagesizes="' + sizes + '"') && p.includes('fetchpriority="high"')), name + ': matching high-priority preload');
  }
  // Confirm responsive candidates are present in the static output. Original
  // src and full-resolution links are checked below just like other assets.
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = image[0];
    assert.match(tag, /\bwidth="\d+"/, name + ': image width');
    assert.match(tag, /\bheight="\d+"/, name + ': image height');
    const srcset = tag.match(/\bsrcset="([^"]+)"/)?.[1];
    assert.ok(srcset, name + ': responsive image candidates');
    assert.match(tag, /\bsizes="[^"]+"/, name + ': responsive image sizes');
    for (const candidate of srcset.split(',')) {
      const [url, descriptor] = candidate.trim().split(/\s+/);
      assert.match(descriptor, /^\d+w$/, name + ': responsive width descriptor');
      assert.ok(url.startsWith('/'), name + ': local image candidate');
      const path = resolve(root, '.' + url);
      assert.ok(path.startsWith(root + sep), 'Expected an internal image path');
      assert.ok((await stat(path)).isFile(), name + ': missing image candidate ' + url);
    }
  }
  // Inspect same-site links and assets. External destinations are not contacted.
  for (const match of html.matchAll(/\b(?:src|href)="(\/[^"]*)"/g)) {
    const url = new URL(match[1], 'https://abhajkhan.me');
    if (url.origin !== 'https://abhajkhan.me') continue;
    const pathname = decodeURIComponent(url.pathname);
    const path = resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    assert.ok(path.startsWith(root + sep), 'Expected an internal output path');
    assert.ok((await stat(path)).isFile(), name + ': missing ' + pathname);
    if (url.hash && path.endsWith('.html')) {
      const target = await readFile(path, 'utf8');
      const id = decodeURIComponent(url.hash.slice(1));
      assert.ok(target.includes('id="' + id + '"') || target.includes("id='" + id + "'"), name + ': missing fragment ' + match[1]);
    }
  }
}
for (const file of await walk(publicRoot)) {
  const name = relative(publicRoot, file);
  assert.deepEqual(await readFile(resolve(root, name)), await readFile(file), name + ': asset changed during build');
}
const sitemap = [...(await readFile(resolve(root, 'sitemap.xml'), 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).sort();
const indexed = pages.filter(name => !['404.html', 'projects.html'].includes(name)).map(name => site + (name === 'index.html' ? '/' : '/' + name)).sort();
assert.deepEqual(sitemap, indexed, 'Sitemap lists every indexable page');
assert.equal((await readFile(resolve(root, 'CNAME'), 'utf8')).trim(), 'abhajkhan.me');
console.log('Verified ' + pages.length + ' HTML routes, search and sharing metadata, sitemap, case-study structure, root-relative links and fragments, original assets, responsive image candidates, shared layout hooks, navigation, animation script, and custom domain.');
