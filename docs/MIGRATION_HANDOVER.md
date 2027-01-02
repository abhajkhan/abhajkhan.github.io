# Portfolio refactor — continuation handover

**Status:** Phases 1–4 complete and the performance/click/animation follow-up is accepted by the owner (2 January 2027). Phase 5 is implemented (`42ca593`) and accepted by the owner (2 January 2027). Phase 5b is accepted. Phase 6 is complete and accepted, including the owner's phone check. Phase 7 is prepared: the pull request must not be merged without the owner's explicit approval, because merging deploys.

## Protected baseline

- Repository: https://github.com/abhajkhan/abhajkhan.github.io
- Continue work on `refactor/astro-migration`.
- Stable checkpoint branch: `checkpoint/astro-phase4-stable` (leave it unchanged).
- Exact user-verified code commit: `3a4076564c02ea8c4a5ee49655b42a99c9f1eb91`. GitHub Actions **Validate Astro Portfolio** completed successfully for that commit.
- `main`: `b3a6e934dd6d59bef51200dd32306db18e845b1c`, not changed or deployed by this migration.
- Pending Kanakk branch: `portfolio/kanakk-case-study` at `a90befc36f70df94a9777404c07dc13efc5f35c0` (original PR #1; preserved). The Astro migration started from this commit, so its case-study work is already included in the migration. Do not overwrite, delete or prematurely merge this branch.
- Archive branch: `archive/react-portfolio` at `c384288bdeb44a58e0d132a5a35000ba6b758f75`, untouched.

This document is a docs-only addition after the checkpoint. The checkpoint branch is a conventionally frozen reference, not a repository-enforced branch-protection rule; the full commit SHA identifies the exact stable version even if someone later moves a branch.

## Agreed architecture

Astro static multi-page site (Astro 7.5.8, Node.js 24, npm, vanilla CSS/JS, Sharp at build time). No client-side SPA routing, React runtime or new UI framework is needed. Keep GitHub Pages and the existing custom domain `abhajkhan.me`.

- `src/pages/`: index, work, about, contact, kanakk; Astro file-format static output preserves `/`, `/work.html`, `/about.html`, `/contact.html`, `/kanakk.html`. `public/projects.html` remains a legacy redirect.
- `src/layouts/BaseLayout.astro`: common metadata, header, footer, main slot, flower entrance, image preloads and transition lifecycle.
- `src/components/`: Header, Footer, Mascot, Bee, Opening, Bloom, Flower, ResponsiveImage.
- `src/lib/responsive-images.ts`: shared responsive image metadata so preloads and actual image tags match.
- `public/style.css`: organized shared design tokens, typography, layout, case studies, responsive styles and motion. Preserve Fraunces, palette, illustration style, and existing visual design.
- `public/motion.js`: vanilla interactions, flower watering, mascot/portrait pointer tracking, bee, project arrival animations, image readiness and navigation lifecycle.
- `scripts/prepare-images.mjs`: generates responsive lossless WebP previews and manifest in `public/assets/responsive/` and `src/generated/` (both ignored); runs automatically before dev and build. Original JPG/PNG images are preserved, including full-resolution screenshot links.
- `scripts/verify-build.mjs`: verifies every route, metadata, sitemap, assets, original links/fragments, shared hooks, navigation state, responsive images and exact critical-image preloads.
- `dist/` is generated and ignored. Do not edit it directly.

### Stable behavior that must not regress

- Original rounded 580 ms page-hop reveal (not a fade-only transition); stationary opaque outgoing snapshot avoids duplicate-header/repaint artifacts. Browser-native cross-document view transitions, progressively enhanced.
- Initial sprouting flower entrance on direct visits/reloads of image-bearing pages. Internal navigation uses the rounded reveal, not a redundant opening overlay. Respect reduced motion.
- Critical Home/About portrait, Work featured Kanakk preview and both Kanakk hero screenshots use matching responsive preloads, eager/high-priority/sync decoding. The flower or rounded reveal holds until critical images decode, up to a two-second timeout (with an independent 3.2-second failsafe). Below-the-fold case-study screenshots remain lazy-loaded.
- No default touch tap highlight, click-selection artifacts, touch-emulated hover jumps or unwanted pointer focus outline; keyboard-visible focus retained. Desktop hover, bee, mascot, portrait, flower, watering and project interactions remain.
- <=370px: centered two-row header with three accessible links. <=760px: compact mobile layout. <=900px: featured Kanakk card stacks. Other layout and content retained.
- Do not replace original animation/visuals with a simpler effect merely to improve a benchmark. Optimize without changing the approved appearance or behavior.

## Completed phases and evidence

1. **Visual baseline:** owner ran Chromium Playwright capture locally: 96 screenshots, zero failures, original branch at `a90befc`. Baseline is outside repo in `/home/abhajkhan/Code/personal-workspace/portfolio-qa/portfolio-visual-baseline/captures/before`. Do not overwrite it. Baseline reports included 320px shared header overflow and cramped featured Kanakk tablet layout.
2. **Astro migration:** `85dd597`, static historical routes and assets preserved.
3. **Shared components:** `c16e399`, layout and decorative components extracted.
4. **CSS/responsiveness:** `484a9c1`, shared stylesheet reorganized and narrow/header/tablet corrections. 5 pages checked across 11 viewport sizes.
   - `63fa779`: responsive image previews and navigation optimization; 41 lossless resized previews verified.
   - `8350351`: click-highlight and snapshot glitch fix.
   - `3a40765`: original rounded reveal restored, flower entrance restored, image preloads and readiness gates. Tested on desktop/mobile with deliberately delayed images, reload, touch, reduced motion and stalled-image fallback. Production build and route verification passed. Owner confirmed the resulting site feels stable.

5. **Reusable case studies (accepted):** `CaseStudyLayout.astro` and seven components in `src/components/case-study/`; Kanakk is the first implementation and the README explains how to add another.
   - Generated output versus the checkpoint: the other pages are byte-identical; `kanakk.html` has the same elements, attributes and text and differs only in whitespace between block elements. No CSS or `motion.js` changes.
   - Kanakk matched the checkpoint in geometry, selected image sources and pixels at 15 widths from 320 to 1920px. Flower entrance, 580 ms reveal, critical-image requests, stalled-image fallback, reduced motion, watering and full-size links behaved the same.
   - External toolkit: it reports 5 failures on both the checkpoint and Phase 5 ("Expected first-visit opening animation was not available" on Home), so it yields 91 rather than 96 images. It also has small run-to-run pixel noise; capture the checkpoint twice to identify it. The failures were fixed in Phase 5b.

## Remaining phases (continue in order, stop for owner review at each phase)

**Phase 5 — Reusable case-study architecture (implemented; original brief):**
- First inspect the current `src/pages/kanakk.astro`, stylesheet and shared image components. Use the actual Kanakk case study as the first implementation; keep all existing content and links, screenshot captions, architecture diagram, metadata, decisions, timeline and accessibility.
- Extract reusable case-study layout and smaller components where repetition/structure warrants it (e.g. hero/metadata, section wrapper, responsive figure/gallery, decisions/timeline, CTA). Prefer typed props and slots over a large config-driven abstraction or duplicating DOM. Preserve existing HTML/CSS class hooks, image priority and responsive sizing, URLs, layout and page motion; do not invent or rewrite project facts.
- Make future Elxie/Karakkambi case studies easier to add; do not build or redesign them as part of Phase 5 unless specifically requested.
- Commit only to `refactor/astro-migration`, build, verify, compare generated output and run browser regression checks. Ask the owner to review before Phase 6.

**Phase 5b — Pre-launch improvements (implemented and accepted):**

No visible redesign. Done before Phase 6 so the full regression pass runs once. Items marked *owner* need a decision or asset first.

Sharing and search:
- [x] Add canonical URLs, Open Graph and Twitter card metadata in `BaseLayout`. No page has them, except the canonical on the `projects.html` redirect.
- [x] Social preview image, 1200x630, for the site and for Kanakk. *Owner: approve the artwork.*
- [x] Favicon and touch icon; none exists and `/favicon.ico` returns 404. *Owner: mascot or initials.*
- [x] Unique descriptions for Work, About and Contact, which currently share the Home description. *Owner: approve wording.*
- [x] `sitemap.xml` and `robots.txt`, excluding the legacy redirect.
- [x] Person structured data on Home, using only facts already on the site.
- [x] A 404 page in the site's style with links home and to Work.

Accessibility (automated axe audit: one confirmed violation, on Work):
- [x] Fix the Work heading order: project cards go from `h1` to `h3`. Change the level, keep the appearance.
- [x] Give the case-study architecture diagram a role that permits its `aria-label`.
- [x] Enlarge small tap areas without moving the layout: project links inside Work details (19px high), the footer GitHub link (22px), the mobile wordmark (23px) and the Kanakk source link (16px).
- [x] Manually check the contrast axe could not determine on Work and Kanakk.

Performance:
- [x] Serve Fraunces as WOFF2, retaining all four axes. It is the largest asset every page loads: 246 KB now, 195 KB as lossless WOFF2, or about 125 KB limited to Latin characters and the symbols in use. Update the preload and compare headings pixel by pixel.

Tooling:
- [x] Add `astro check` to the validation workflow; `astro build` does not check component props. Phase 5 passed it with zero errors in a scratch copy.
- [x] Update the external QA toolkit's Home opening check, which fails on the checkpoint too, and let it tolerate known animation noise. Keep `captures/before` unchanged.
- [ ] Track the 5 `npm audit` findings (2 high, 3 moderate), all through Astro's `svgo` dependency. They affect the build tool, not the published static files. 7.5.8 is the latest Astro release, so wait for an upstream fix; do not run `npm audit fix --force`, which downgrades Astro to 5.15.9.

Results, compared with the accepted Phase 5 build:
- Font: 246 KB to 125 KB, using the Latin subset. The complete original is in `design/fonts/`.
- The axe audit reports no violations on any page, including the new 404, at 390 and 1280px. The remaining contrast items were decorative symbols or dark text on a light background.
- Copy is in first person and does not repeat the owner's name, at the owner's request.
- QA toolkit: 96 captures with no failures on both builds. It now waits for the flower entrance to finish and accepts `--viewport <id>` so viewports can run in parallel. The previous script is kept beside it as `capture.original.mjs`.

**Phase 6 — Regression and final QA:**
- Also test Firefox, Safari/WebKit and a physical phone; checks so far used Chromium only. Cross-document transitions are progressive, so confirm the fallback navigation is clean.
- Compare all five pages across original desktop/tablet/mobile/small-mobile viewports using the same external Playwright toolkit and unchanged before baseline. For architecture-only changes, also compare against the phase-4 stable checkpoint to isolate differences.
- Review header and 320px layout, featured card at tablet sizes, interactions (hover/tap/focus, work details, links, watering, bee/mascot/portrait), original page reveal, direct/reload flower entrance, image readiness (including throttled network and failure fallback), reduced motion, scrolling, navigation and redirect. Check console errors, missing assets, horizontal overflow, accessibility, and all original case-study full-size links.
- Expected baseline differences are the intended narrow-header and tablet layout corrections plus responsive image raster differences and readiness/transition improvements. Treat unrelated visual changes as regressions. Document findings and user approval.

**Phase 6 results (2 January 2027, commit `1e8717c`):**
- Visual: 96 captures, no failures. Against the untouched original baseline, the large differences are the intended 320px header and tablet card layouts; the rest are resampled images and small edge differences. Against Phase 5 the only differences were pointer position, a 2px scroll offset and edge noise.
- Browsers: Chromium, Firefox 153 and WebKit 26.5 passed page loads, overflow, fonts, navigation, back, details, watering, bee/portrait, redirect and reduced motion at 1280, 390 and 320px (Chromium through the toolkit and Phase 5b checks). Firefox lacks cross-document transitions and navigates plainly. WebKit ran on Linux, which is not identical to Safari on a device.
- Failure modes: pages stay usable with slow 3G (about 4 seconds to uncover), failed images, a failed font, a failed `motion.js` (3.5 seconds, by the failsafe) and JavaScript disabled.
- Keyboard: every control on Home, Work and Kanakk is reachable with a visible outline; the skip link works. Layout shift on Kanakk is 0.
- External links: all respond, after the Fera correction below.
- [x] Broken Fera link: `feragoldanddiamonds.com` was not a registered domain. Replaced with `https://feragoldanddiamonds.vercel.app`, supplied by the owner and responding.
- [x] Physical phone check: confirmed good by the owner.

**Phase 7 — Review and deployment (only after explicit approval):**
- Review complete diff, confirm all pending Kanakk content remains included and previous branches are preserved. Confirm how to handle original Kanakk PR #1 before merging (migration already contains its source commit).
- Prepare a PR and deployment plan for user approval. Never merge into `main` or initiate deployment without explicit authorization. `validate.yml` builds `refactor/**`; `deploy-static.yml` deploys only `main`.

**Deployment plan (prepared 2 January 2027; needs the owner's approval to merge):**
1. Open a PR from `refactor/astro-migration` to `main` and wait for **Validate Astro Portfolio** to pass.
2. Merge with **Create a merge commit**, not squash or rebase. The branch contains PR #1's commit `a90befc`, so GitHub then marks PR #1 as merged by itself. With a squash it would stay open and need closing by hand.
3. The merge triggers **Deploy Static Portfolio to Pages**, which builds, verifies and publishes. `main` currently publishes a committed `dist/`; afterwards it is built by the workflow.
4. Check the live site: all pages, an unknown address for the 404, `/sitemap.xml`, and a shared link preview. Files may be cached for about 10 minutes, so hard refresh.
5. To roll back, revert the merge commit on `main` (`git revert -m 1 <merge commit>`) and push. That restores the previous `dist/` and workflow, then redeploys them.
6. Keep the checkpoint, archive and Kanakk branches until the owner decides otherwise.

**Phase 8 — After launch (content and growth; each item separately approved):**
- [ ] Elxie case study, then Karakkambi, using the Phase 5 components. *Owner: screenshots, role, dates and decisions.*
- [ ] Haajar: add a link or screenshots; it currently has neither.
- [ ] Hestia: expand the single-sentence entry or remove it. *Owner: decide.*
- [ ] Refresh "What's next" as Academic Companion and Alpha Company progress.
- [ ] Consider testimonials or measured outcomes, only if real and permitted.
- [ ] Consider privacy-friendly analytics. *Owner: decide whether to have any.*
- [ ] Submit the sitemap to Google Search Console. *Owner: account access.*

## Local commands

From the existing local repository, ensure a clean worktree before starting. Fetch, inspect branch and commit, then fast-forward only:

```bash
git status --short --branch
git switch refactor/astro-migration
git pull --ff-only
npm ci
npm run build
npm run verify:build
npm run preview
```

For day-to-day editing use `npm run dev`. Test production transitions and image loading with `npm run preview`; hard refresh when switching versions. Keep the existing QA toolkit outside the website repository. Example from the user's local QA directory (adjust site-dir if the repository path differs):

```bash
npm run capture -- --site-dir "/home/abhajkhan/Code/personal-workspace/abhajkhan.github.io/dist" --phase after --output captures/phase5
```

Do not overwrite `captures/before`. To inspect the stable code separately, use a separate Git worktree from the immutable commit or the checkpoint branch; never reset the active migration or user work.

## Next-chat instruction

Read this handover and current branch HEAD, verify the checkpoint and clean worktree, check whether the Phase 7 pull request has been approved and merged, and follow the deployment plan. Start Phase 8 only after launch. Keep the approved design and performance behavior. Do not merge or deploy. Report changes, tests, remaining limitations, and local review steps before continuing.
