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
npm run check
npm run preview
```

- `src/pages/`: page-specific titles, themes and content.
- `src/layouts/BaseLayout.astro`: common document shell, metadata, navigation, content slot, footer and motion script.
- `src/layouts/CaseStudyLayout.astro`: case-study hero, metadata, critical screenshots and article body on top of the base layout.
- `src/components/case-study/`: case-study building blocks (see below).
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

These are intentional responsive corrections; other visual changes should be treated as potential regressions. The flower, bee, portrait and original rounded page-transition effect remain part of the design.

## Adding a case study

`src/pages/kanakk.astro` is the reference implementation. Content stays in the
page; the layout and components own the markup, class hooks and image sizes.

1. Put the original screenshots in `public/assets/<project>/`.
2. Create `src/pages/<project>.astro` with `CaseStudyLayout`, which takes the
   project name, metadata, links and two hero screenshots as props, and the
   subtitle and lead as slots. It preloads the hero images automatically.
3. Compose the body from the components below. Ordinary prose goes in
   `<div class="case-prose">`; a split section supplies that wrapper itself.
4. Optionally pass a 1200x630 `socialImage`; the site's default is used otherwise.
5. Add the page to `caseStudies` in `scripts/verify-build.mjs`, and link to it
   from the Work page.

| Component | Purpose |
| --- | --- |
| `CaseSection` | Titled section; `split` adds a `media` slot beside the prose |
| `CaseFigure` | Lazy-loaded screenshot, full-size link and caption; `variant` is `phone`, `detail` or `narrow` |
| `CaseGallery` | A `lead` phone figure beside stacked `detail` figures |
| `CaseArchitecture` | Layered diagram with one or two nodes per row |
| `CaseDecisions` | Engineering decisions |
| `CaseTimeline` | Dated milestones |
| `CaseActions` | Primary button followed by text links |

## Metadata, icons and font

`BaseLayout` writes the canonical URL, sharing metadata and icons. Give each
page its own `description`, written in first person without repeating the
name; the build check rejects duplicates. The sitemap
lists every page in `src/pages/` except the 404.

`design/` holds sources that are not published: the social card templates and
the complete Fraunces font. After changing a card or `public/favicon.svg`, run
`node design/social/render.mjs <folder with Playwright installed>`.

The site serves `fraunces-latin.woff2`, which keeps all four variable axes but
only Latin-1 characters, common punctuation, arrows, and the rupee and euro
signs. Headings needing other characters require a new subset, made with fonttools:

```sh
pyftsubset design/fonts/fraunces.woff --flavor=woff2 --layout-features='*' \
  --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+20B9,U+2122,U+2190-2199" \
  --output-file=public/fonts/fraunces-latin.woff2
```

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

Navigation retains the original rounded 580 ms page-hop reveal. A stationary,
opaque outgoing snapshot avoids exposed page edges and duplicated header
snapshots. Pointer/touch activation suppresses native tap highlights and
touch-emulated hover motion while preserving keyboard-visible focus.

Critical portrait and project-preview images are preloaded with the same
responsive candidates and sizes used by their eager, high-priority image tags.
On a cold entry or refresh of an image-bearing page, the original sprouting
flower covers the page until the critical images decode, then fades out.
On supported internal navigation, the rounded reveal waits at its fully
clipped first frame until the images are ready instead of replaying the flower.
A two-second image wait and independent 3.2-second failsafe avoid trapping
visitors on a loading screen if a request fails or stalls. Below-the-fold
case-study images remain lazy-loaded, and reduced-motion preferences are
respected. The footer flowers, pointer interactions, and tab/project entrance
motion remain supported. Marked internal links use Astro hover/focus prefetch;
the shared heading font is preloaded.
