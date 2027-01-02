# Abhaj Khan — Portfolio

Static portfolio built with Astro, using the original vanilla CSS and JavaScript. The existing HTML routes, assets, content, animation behavior and GitHub Pages custom domain are preserved.

## Local development

Use Node.js 24 (or a compatible version meeting the engine requirement in package.json).

```sh
npm ci
npm run dev
```

Production-equivalent output:

```sh
npm run build
npm run verify:build
npm run preview
```

- `src/pages/`: Astro source for the five content pages.
- `public/`: unprocessed original CSS, motion script, images, screenshots, fonts, legacy redirect and CNAME.
- `dist/`: generated HTML and assets; ignored by Git. Do not edit it directly.
- `scripts/verify-build.mjs`: verifies output paths, static assets and original domain.

Deployment is performed by GitHub Actions only from `main`; the refactor branch has a build-only validation workflow.

## Migration notes

Phase 2 preserves the existing markup and styles intentionally. Shared-component extraction and the audited narrow-screen layout corrections are subsequent phases, not part of this initial migration. The baseline was captured from commit `a90befc36f70df94a9777404c07dc13efc5f35c0` with 96 screenshots, zero capture failures and a clean working tree.

The static build retains `/`, `/work.html`, `/about.html`, `/contact.html`, `/kanakk.html` and the `/projects.html` redirect. To compare visuals, use the existing external Playwright baseline toolkit against the generated `dist/` directory. Keep the original before-capture unchanged.
