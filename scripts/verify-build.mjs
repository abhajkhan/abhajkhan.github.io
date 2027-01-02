import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, relative, sep } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve('dist');
const pages = ['index.html', 'work.html', 'about.html', 'contact.html', 'kanakk.html', 'projects.html'];
const publicRoot = resolve('public');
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
    assert.match(html, /href="\/style\.css"/, name + ': stylesheet link');
    assert.match(html, /<script\b(?=[^>]*src="\/motion\.js")(?=[^>]*\bdefer\b)[^>]*>/, name + ': deferred animation script');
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
assert.equal((await readFile(resolve(root, 'CNAME'), 'utf8')).trim(), 'abhajkhan.me');
console.log('Verified six HTML routes, root-relative links and fragments, original assets, animation script, and custom domain.');
