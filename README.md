# Abhaj Khan — Portfolio

Static portfolio built with Astro, using shared vanilla CSS and JavaScript. The existing HTML routes, assets, content, animation behavior and GitHub Pages custom domain are preserved.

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

- `src/pages/`: page-specific titles, themes and content.
- `src/layouts/BaseLayout.astro`: common document shell, metadata, navigation, content slot, footer and motion script.
- `src/components/`: shared header, footer, mascot, bee, opening and flower components. The flower pattern and delays are generated from one eight-flower configuration.
- `public/`: shared CSS, original motion script, images, screenshots, fonts, legacy redirect and CNAME.
- `dist/`: generated HTML and assets; ignored by Git. Do not edit it directly.
- `scripts/verify-build.mjs`: verifies output paths, static assets and original domain.

Deployment is performed by GitHub Actions only from `main`; the refactor branch has a build-only validation workflow.

## Migration notes

Phase 2 established static Astro output. Phase 3 extracted the shared document shell and decorative components without changing the original content, styling, navigation states or animation hooks. Phase 4 consolidates the shared styles and fixes the audited narrow-screen header and tablet featured-card layout. The baseline was captured from commit `a90befc36f70df94a9777404c07dc13efc5f35c0` with 96 screenshots, zero capture failures and a clean working tree.

The static build retains `/`, `/work.html`, `/about.html`, `/contact.html`, `/kanakk.html` and the `/projects.html` redirect. To compare visuals, use the existing external Playwright baseline toolkit against the generated `dist/` directory. Keep the original before-capture unchanged.


## Shared styling and responsive layout

`public/style.css` is the single shared stylesheet. Its sections contain design tokens and page themes, base layout, typography, navigation, buttons, page-specific styles, case studies, decorative elements, animation and responsive rules. Reuse the defined color, surface, typography and container tokens before introducing new values. Keep page themes on the body classes rather than duplicating page styles.

- Up to 900px: the featured Kanakk project card uses one column.
- Up to 760px: the existing compact gutters and single-column mobile layouts apply.
- Up to 370px: the shared header stacks the wordmark over centered navigation, retaining all three links and 44px minimum link height.
- Short-height and reduced-motion rules preserve the existing compact layout and motion preferences.

These are intentional responsive corrections; other visual changes should be treated as potential regressions. The original flower, bee, portrait and page-transition behavior is unchanged.

## Performance and image previews

The original portrait and Kanakk PNG screenshots stay in `public/`. Before
`npm run dev` and `npm run build`, `scripts/prepare-images.mjs` creates smaller
lossless WebP previews and a generated image manifest using Sharp. These outputs
are ignored by Git; the build verifies preview URLs and retains original
full-resolution downloads. The responsive image component selects the closest
available candidate using the layout's sizes and the device pixel density;
originals remain available at high resolutions. A preview is omitted if larger
than its original. To refresh previews after replacing an original, rerun the
dev/build command (or `node scripts/prepare-images.mjs`).

Navigation uses one short native opacity-only dissolve, retaining the outgoing
page beneath the new page until the fade finishes. No separate header snapshot
or moving page edges. Pointer/touch activation suppresses native tap highlight
and touch-emulated hover motion while preserving keyboard-visible focus. The initial home flower and tab
entrance, later project reveals, pointer interactions, and reduced-motion
preference remain supported. Marked internal links use Astro hover/focus
prefetch; the shared heading font is preloaded.
