# Quality: findability and accessibility (Phase 11)

Checked on 29 December 2026 across the 8,570 static pages (home, hubs, board pages, GCSE/A-Level subjects, calculators, study-notes lists, 7,993 note pages, study tools, roadmap and account/tool pages).

## Metadata

`scripts/audit-metadata.mjs` now audits every built HTML page and exits non-zero if any page fails a title, description, duplicate, canonical, social-card or JSON-LD rule. Static HTML and hydrated client heads share the same metadata helpers (`scripts/lib/page-meta.mjs` and `src/lib/seo.ts`).

| Audit (8,570 pages)                                                           |                     Before | After |
| ----------------------------------------------------------------------------- | -------------------------: | ----: |
| Titles over 60 characters                                                     |                      8,348 |     0 |
| Descriptions over 155 characters                                              |                      3,216 |     0 |
| Pages sharing a duplicate title                                               |            204 (102 pairs) |     0 |
| Pages sharing a duplicate description                                         | 61 (22 groups, largest 19) |     0 |
| Missing canonical link                                                        |                          0 |     0 |
| Canonical not matching the page URL                                           |                not checked |     0 |
| Missing Open Graph/Twitter tags                                               |                          0 |     0 |
| Open Graph/Twitter title or description mismatch                              |                not checked |     0 |
| Missing or invalid JSON-LD                                                    |                          0 |     0 |
| Missing required BreadcrumbList / Article / Course / Collection / home schema |                          0 |     0 |

- Titles are complete student-facing phrases with no ellipsis; notes titles use the original topic title or slug keywords with original casing, acronyms and hyphens. Descriptions are clipped at sentence or clause boundaries with a full stop, and note boilerplate was replaced with a short "Key facts and exam tips." line.
- JSON-LD now covers: BreadcrumbList on all 8,570 pages; Article on all 7,993 note pages; Course on 262 pages (109 A-Level subject pages + 153 study-notes lists); CollectionPage on 153 study-notes lists; FAQPage on 141 GCSE subject pages; Organization and WebSite on the home page; WebPage on the roadmap.
- One lazy duplicate was found in the final sample: the static grade-calculator description was inserting a prediction year of "1" because its year scanner skipped a nesting level. It now computes 2027 from the newest published series, matching the client page.
- Static pages embed their metadata in the HTML and keep `data-static-head`; `__root.tsx` removes the static head tags after hydration so the hydrated head does not contain duplicates.

### Before and after: 10-page sample

| Page                                                                                                      | Title before → after                                                                                                                                                                                     | Description before → after                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home `/`                                                                                                  | Grade Explorer — GCSE and A-Level grade boundaries and a mark-to-grade calculator (81) → **Grade Explorer: GCSE & A-Level grade boundaries** (47)                                                        | Check AQA, Edexcel and OCR GCSE and A-Level grade boundaries for published series, compare boards side by side and turn a mock mark into a grade. (145) → **Check AQA, Edexcel and OCR GCSE and A-Level grade boundaries, official past papers and revision notes, and turn mock marks into grades.** (135)                       |
| GCSE hub `/gcse/`                                                                                         | GCSE grade boundaries by board and subject \| Grade Explorer (59) → **GCSE grade boundaries by board and subject** (42)                                                                                  | Browse GCSE grade boundaries for AQA, Edexcel and OCR subject entries in our dataset, taken from the boards’ official documents. (128) → **Browse AQA, Edexcel and OCR GCSE grade boundaries by board and subject, with every published series and a free mark-to-grade calculator.** (136)                                       |
| GCSE subject `/gcse/aqa/biology/`                                                                         | AQA GCSE Biology grade boundaries \| Grade Explorer (50) → **AQA GCSE Biology grade boundaries 2026** (38)                                                                                               | AQA GCSE Biology grade boundaries for published series, plus a free mark-to-grade calculator. Check what mark you need for each grade. (134) → **AQA GCSE Biology grade boundaries for 2026 and earlier series. Check the minimum mark for each grade and convert a mock mark.** (125)                                            |
| GCSE calculator `/gcse/aqa/biology/calculator/`                                                           | AQA GCSE Biology grade calculator \| Grade Explorer (50) → **AQA GCSE Biology grade calculator** (33)                                                                                                    | Turn a AQA GCSE Biology mock mark into a grade using real boundaries from published series. Free, no account needed. (116) → **AQA GCSE Biology: enter a mock mark to see the grade it would have earned and the marks needed for the next grade.** (114)                                                                         |
| Past papers board `/courses/gcse/aqa/`                                                                    | AQA GCSE past papers — boundaries, mark schemes and notes \| Grade Explorer (74) → **AQA GCSE past papers and revision notes** (39)                                                                      | 48 AQA GCSE subject entries with grade boundaries and a mark-to-grade converter, plus official past papers, mark schemes and examiner reports where published publicly. (167) → **Grade boundaries, a mark-to-grade converter and public past papers for 48 AQA GCSE subjects where published publicly.** (117)                   |
| A-Level subject `/courses/a-level/aqa/biology/`                                                           | AQA A-Level Biology past papers — QP, mark schemes and reports \| Grade Explorer (79) → **AQA A-Level Biology past papers & mark schemes** (46)                                                          | Official AQA A-Level Biology past papers: question papers, mark schemes and examiner reports for 9 series in our paper library, with direct PDF links. (150) → **Official AQA A-Level Biology past papers: question papers, mark schemes and examiner reports for 9 series, with direct PDF links.** (129)                        |
| Study notes list `/courses/aqa-maths-higher/study-notes/`                                                 | AQA GCSE Mathematics revision notes (8300 Higher) \| Grade Explorer (66) → **AQA GCSE Mathematics (Higher) revision notes** (44)                                                                         | Free AQA GCSE Mathematics revision notes (8300 Higher): 98 topics with clear explanations, tables and worked examples. No paywall and no ads. (141) → **Free AQA GCSE Mathematics (Higher) revision notes: 98 topics with clear explanations, tables and worked examples for students.** (126)                                    |
| Note page `/courses/aqa-maths-higher/study-notes/8300-h-n1-order-positive-and-negative-integers-decimal/` | N1 N1 Order positive and negative integers, decimals and fractions — AQA GCSE Mathematics revision notes \| Grade Explorer (121) → **N1 Order positive and negative integers decimals \| AQA GCSE** (59) | N1 Order positive and negative integers, decimals and fractions (N1): N1 Order positive and negative integers, decimals and fractions for AQA GCSE Mathematics… (159) → **Free AQA GCSE Mathematics (Higher) revision notes (N1): Order positive and negative integers, decimals and fractions — Key facts and exam tips.** (143) |
| Study tools hub `/study-tools/`                                                                           | Study tools — free GCSE and A-Level revision helpers \| Grade Explorer (69) → **Free GCSE & A-Level study tools** (31)                                                                                   | Free study tools: grade boundary lookup, what-mark-do-I-need reverse calculator, grade converters, Summer 2026 exam timetable, revision planner and private mock tracker. (169) → **Free study tools: grade boundary lookup, what-mark-do-I-need reverse calculator, grade converters, Summer 2026 exam timetable.** (126)        |
| Roadmap `/roadmap/`                                                                                       | Roadmap — every change to Grade Explorer \| Grade Explorer (57) → **Roadmap: every change to Grade Explorer** (39)                                                                                       | The public roadmap for Grade Explorer: milestones with grouped GCSE and A-level notes stops, and earlier releases from the first commit to now. (143) → **The public roadmap for Grade Explorer: milestones with grouped GCSE and A-level notes stops, and earlier releases from the first commit to now.** (143)                 |

JSON-LD sample: Home has Organization, WebSite and BreadcrumbList; GCSE subject has BreadcrumbList and FAQPage; A-Level subject has BreadcrumbList and Course; study-notes list has BreadcrumbList, CollectionPage and Course; note page has BreadcrumbList and Article; roadmap has WebPage and BreadcrumbList. Every sampled page has a self-referencing canonical URL and matching Open Graph/Twitter tags with the site image.

## Sitemap and robots

- `dist/sitemap.xml` has 8,570 URLs, all unique, all with trailing slashes and `lastmod` from the newest source file mtime for each URL (`scripts/sitemap-lastmod.mjs`). `scripts/check-build.mjs` compares every `lastmod` with the source mtime map and fails on missing, invalid, future or wrong dates. (Phase 12 removed the legacy `/mocks` and `/planner` duplicates from the build and sitemap, leaving 8,568 URLs; see `docs/phase-12.md`.)
- `public/robots.txt` allows the public site, disallows private surfaces (`/admin`, `/auth`, `/profile`, `/viewer`) and points to `https://gradeboundaryexplorer.pages.dev/sitemap.xml`.
- Live check on the final production deployment (`https://gradeboundaryexplorer.pages.dev`, `f6d3a117`): sitemap returned HTTP 200, `application/xml`, 1,612,001 bytes, fetched in 574 ms. 8,570 unique URLs, 0 duplicate URLs, 0 missing/invalid/future `lastmod` values (7,834 entries dated 2026-12-29 and 736 dated 2026-12-28, from real source mtimes), 0 off-site URLs. A sample of 100 URLs (home, 94 note pages, 3 GCSE pages, 2 course pages) returned 100/100 HTTP 200 responses (min 51 ms, median 201 ms, max 525 ms).

## Accessibility

### Automated checks

- **axe-core** in real Chrome (`scripts/a11y-audit.mjs`): 11 page types × 2 viewports (390×844, 1280×900) × 2 colour schemes (light, dark) = 44 page runs, plus 4 runs of the home page with the first-visit onboarding dialog open (48 runs total). Final live run on deployment `f6d3a117`: **48 runs, 0 serious/critical violations; 6 keyboard-focus checks, 0 failures**.
- **Lighthouse 12.8.2** (accessibility category only), live site on deployment `f6d3a117`, 11 page types: **all 11 scored 1.00 with 0 failed accessibility audits** (home, GCSE hub, GCSE subject, GCSE calculator, courses hub, A-Level subject, study-notes hub, note page, study tools hub, exam timetable, roadmap).
- **Browser regression script** live on deployment `f6d3a117`: 20 page loads (10 page types at 390 and 1280 px) all returned HTTP 200 with one visible `h1`, one `<main>`, titles ≤60 characters, descriptions ≤155 characters, the production canonical URL, Open Graph and Twitter tags, valid JSON-LD containing BreadcrumbList, image alt text, no horizontal overflow and no console or page errors. The note page at 390 px had `innerWidth` 390, document `scrollWidth` 390 and body `scrollWidth` 390, with 0 px horizontal scroll movement (no sideways scroll).
- **Keyboard traversal** live, 160 Tab presses per pass on home and the sample note page at both widths:
  - home 1280: 65 focused stops, 60 unique, no body focus, no trap, 0 failures;
  - note page 1280: 44 stops, 40 unique, 0 failures;
  - home 390: 52 stops, 47 unique, 0 failures;
  - note page 390: 29 stops, 26 unique, 0 failures.

  All four passes had 0 failures and no focus traps; every focused control had a visible outline or ring.

- **Regression test**: `src/a11y.test.ts` runs axe-core in jsdom against 15 static page types, including a note page, and is part of `npm test`. Colour contrast and region coverage are left to the real-browser audit because jsdom has no layout.

### Failures found and fixed

Real axe violations found during the pass (18 run-level serious violations across preview and live runs, now 0):

1. **`definition-list` (8 runs, calculator pages)** — the grade threshold summary used `<dl>` with invalid child ordering. Replaced with a semantic `<ul aria-label="Grade thresholds">`; grade and minimum-mark pairs are in each item.
2. **`color-contrast` (4 runs, roadmap stop labels, 3.19:1)** — darkened the muted stop-label colour so it passes 4.5:1 on its background in every state.
3. **`label-content-name-mismatch` (2 runs, GCSE subject paper links at 390 px)** — mobile links showed "QP"/"MS"/"ER" but their `aria-label` did not contain those visible words. Accessible names now build from the visible label plus screen-reader-only context; the same pattern was fixed on A-Level paper links.
4. **`label-content-name-mismatch` (4 runs, note-page pager links, 4 links per page)** — caught after adding a note page to the live axe set: the Previous/Next links repeated the topic title in an `aria-label` that did not match the visible text. Removed the redundant `aria-label`; the visible "Previous/Next" label plus topic title already gives each link its accessible name.
5. **Mobile overflow on A-Level subject pages** — a 620 px minimum-width papers table made the document scroll width 554 px at a 390 px viewport. The table now uses the compact labelled layout below the `sm` breakpoint, its wrapper is a focusable labelled region, and the page scroll width is 390 px.

Code-level audit fixes across the site:

- **Keyboard and focus**: skip link, a single visible `:focus-visible` ring, logical tab order, footer/nav links kept reachable, mobile navigation with `aria-expanded`/`aria-controls` and Escape handling, onboarding dialog with focus trap, initial focus, Escape close and focus restore, labelled search combobox, and no clickable `div`s without a role and key handling.
- **Landmarks and headings**: one `<main>` and one visible `h1` per page, ordered section headings, labelled navigation landmarks, footer navigation, and the static fallback shell updated to match the app.
- **Images and icons**: content images have descriptive alt text; decorative icons are `aria-hidden`; icon-only buttons have accessible names.
- **Forms**: calculator, predictor, mock tracker, planner, auth and search inputs have labels; grouped controls use fieldsets or labelled lists.
- **Text equivalents**: boundary charts and progress charts expose data tables, the roadmap road has a linear text list, and the tables have captions in paper tables and header cells with `scope`. Note-page Markdown tables and paper tables get header scopes; scroll wrappers are labelled focusable regions. The study-notes table of contents is a labelled `<nav>`.
- **Motion**: `prefers-reduced-motion: reduce` disables animations, smooth scrolling and transitions.
- **Static metadata/hydration**: canonical, social tags and JSON-LD are present before JavaScript runs; duplicate static head tags are removed after hydration.

### Visual check

I inspected the final live screenshots (captured on the final deployment `f6d3a117` after skipping onboarding by `scripts/capture-screenshots.mjs`, saved under gitignored `.cache/final-shots/` as `home-1280.png` at 1280×900 and `home-390.png` at 390×844). At 1280 px, the top bar, header navigation, hero copy, search field, calls to action, stats, reference snapshot with six grade tiles, four shortcut cards and the start of the Examination Boards section render without unintended overlap or clipping. At 390 px, the header, hero, search field, calls to action, stats and the top of the reference snapshot card fit cleanly: the hero stacks, the search placeholder truncates inside the field as normal, the reference card continues below the fold, and there is no horizontal scroll. The onboarding dialog no longer masks the page.

## Still open / limits

- **Light theme only by design**: the public site sets `color-scheme: light` and hides the theme toggle, so a dark colour-scheme preference renders the same light theme. Axe and contrast checks pass under dark emulation; a separate dark palette would need design work and another contrast pass.
- **No manual screen-reader or physical-device pass**: coverage is automated axe/Lighthouse checks in Chrome, keyboard traversal and 390/1280 px viewport checks. A short NVDA/VoiceOver check is still worthwhile before claiming screen-reader sign-off.
- Note-page Markdown tables have header scopes and a labelled scroll region but no per-table captions; the note title and surrounding heading provide context.
- Lighthouse was run for the accessibility category only, not SEO or performance. No performance score was collected in this pass, and performance was not chased.
- The check scripts are committed in `scripts/`: `a11y-audit.mjs`, `check-live.mjs` (browser and Tab checks), `check-lighthouse.mjs`, `check-sitemap-live.mjs`, `capture-screenshots.mjs` and `audit-metadata.mjs`. Their reports and screenshots still go to gitignored `.cache/` output folders.

## Known limits (Phase 14)

- **jsDelivr note images offline**: offline note images only work for up to 40 images that were already viewed and fitted the cache caps (1.5 MB per file, 20 MB total). Unvisited or over-cap images do not load offline; the `/api/note-image` fallback also needs a connection. Past-paper PDFs, viewer pages, auth and API responses are never cached by the service worker.
- **Terms gate**: accepting the terms and signing in go through Supabase over the network, so those steps do not work offline. Offline visitors can still reopen cached notes and the offline page.
- **Supabase admin key**: admin endpoints need `SUPABASE_SERVICE_ROLE_KEY` set as a server-side secret in Cloudflare Pages. Without it, admin API routes are disabled; the key must never be exposed in client code or commits.

## Checks run

- `npm run notes:sync` and `npm run notes:check` were run earlier; no notes changed in the Phase 11 commits, so no notes CDN purge was needed.
- `npm run typecheck`; `npm test` (23 files, 282 tests); `npm run data:verify`; `npm run build`; `npm run check:build` (9,013 files, 8,570 sitemap URLs, 17 `_routes.json` rules); `node scripts/audit-metadata.mjs` (exit 0).
- Live closing checks on final deployment `f6d3a117` (`https://gradeboundaryexplorer.pages.dev`): 48-run axe audit, 11-page Lighthouse accessibility run, 20-load browser and keyboard Tab checks, screenshots at 390 and 1280 px, and the 100-URL sitemap sample, all as described above.

Site commits: `d3fe5ddb` (Phase 11 site changes) and `887ad3b7` (note pager accessible-name fix and note-page audit coverage), both pushed to `main`. Final Cloudflare Pages deployment: `f6d3a117-151c-4b13-838e-ba46ed238312` — `https://f6d3a117.gradeboundaryexplorer.pages.dev` (source commit `887ad3b`, production alias `https://gradeboundaryexplorer.pages.dev`).
