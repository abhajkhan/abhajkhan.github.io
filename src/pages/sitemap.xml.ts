import type { APIRoute } from 'astro';

// Every page in this folder except the 404. The legacy projects.html redirect
// lives in public/, so it is never listed.
const pages = Object.keys(import.meta.glob('./*.astro'))
  .map(file => file.slice(2, -'.astro'.length))
  .filter(name => name !== '404')
  .map(name => (name === 'index' ? '/' : `/${name}.html`))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map(path => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
