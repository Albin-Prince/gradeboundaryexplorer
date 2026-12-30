# Phase 13: speed, mobile reliability and PWA

## Outcome

Phase 13 makes the public site faster on throttled phones, adds an offline revision-notes flow, and replaces blank failure screens with clear 404, error and offline screens. All work is static-first and uses no new services.

Final mobile Lighthouse budget (Lighthouse 12.8.2, simulated throttling, 390×844, 3× DPR, production build):

| Page                         | Performance | LCP (ms) | FCP (ms) | CLS | TBT (ms) | Accessibility | Transfer |
| ---------------------------- | ----------: | -------: | -------: | --: | -------: | ------------: | -------: |
| Home `/`                     |          97 |     2363 |     1685 |   0 |       57 |           100 |   214 kB |
| Explorer `/explorer/`        |          99 |     2239 |      930 |   0 |       12 |           100 |   283 kB |
| Courses `/courses/`          |          97 |     2591 |      982 |   0 |       29 |           100 |   219 kB |
| Predictor `/predictor/`      |          98 |     2408 |      803 |   0 |       50 |           100 |   279 kB |
| Note page (AQA Maths Higher) |          97 |     2542 |      798 |   0 |       22 |           100 |   360 kB |
| Notes hub `/study-notes/`    |          98 |     2369 |      808 |   0 |       88 |           100 |   220 kB |

Budget held: all five budget pages have LCP under 2.8 s, CLS 0, performance 96+ and accessibility 100. Best-practices and SEO are 100 on every page.

The boot splash still covers the real hero during startup. This is an accepted limit; the budget above is measured with it in place and was not tuned further.

## Speed and loading

- **Route and tool splits.** The exam timetable calendar and list child routes are also listed in the sitemap and lastmod map. Home, explorer, GCSE hub, GCSE subject, predictor, courses index, mock tracker, revision planner and note reader are split into lazy chunks. The heavy PDF viewer (`pdf-*`), Recharts (`LineChart`), planner, mock tracker and notes client are no longer in the initial home or explorer payload.
- **Hero first, tools after paint.** Home deferred highlight and below-fold content use skeletons and load on interaction or after the 3.5 s timer, as before. Explorer mounts `ExplorerTool` after the first effect. Note topics render a static hero and mount `NoteReader` after first paint; GCSE subject charts load only when the trend section is reached.
- **CSS and fonts.** App CSS is inlined on non-note static pages. Revision note topic pages keep the external app CSS so the 8,146 generated pages stay small; `emit-static-html.mjs` emits a preload, a `<noscript>` stylesheet fallback and `/css-async.js`, which activates the stylesheet without blocking first paint. Web fonts were removed in favour of the system font stack, and manifest modulepreload hints were trimmed.
- **No duplicate CSS on lazy chunks.** `scripts/fix-css-preload.mjs` rewrites only the inlined app stylesheet entries in Vite's `__vite__mapDeps` so lazy chunks do not re-inject already loaded styles. Lazy-only CSS stays in the list, so the KaTeX stylesheet imported by `NoteReader` still loads with the note reader and maths notes render with the correct KaTeX fonts and display layout.
- **Desktop mega menu.** The header panels use plain anchors with custom ArrowUp/ArrowDown/Home/End focus movement and Escape close, linked to their trigger buttons. This fixed the Radix `FocusGroupItem must be used within NavigationMenu` crash that sent the header to the error boundary. Mobile navigation, menu panels, subject search and the toaster are lazy.

## PWA and offline

- `public/manifest.webmanifest` plus PNG/maskable/apple icons make the site installable.
- `public/sw.js` precaches the app shell (`/`, `/offline/`, `/css-async.js`, manifest, favicon and icons) and caches hashed JS/CSS/icon assets as the visitor browses.
- The last 20 visited revision note pages (`/courses/<course>/study-notes/<topic>/`) are kept in `gbe-notes-v1`, newest first, in a serialized write/index step so concurrent visits cannot evict a just-indexed note. `CACHE_PAGE` messages are also serialized in arrival order.
- The service worker never caches past-paper PDFs (`/api/paper`, `*.pdf`), viewer pages, auth/profile/admin responses or server functions. Unseen pages opened offline get the static `/offline/` page with Home, Courses and Study tools links.
- A dismissible offline banner appears on cached note pages when the connection drops. Asset requests fall back to all caches, so the async stylesheet and precached icons still resolve offline.
- `public/_headers` keeps `/sw.js` uncached by the browser so updates arrive. A small cache reporter posts cached-note page messages to the service worker after note visits.

## Reliability and accessibility

- Added a router error boundary (`src/lib/error-page.ts`) with a focused Reload button, plus a real 404 screen (`src/lib/not-found-page.ts`) with Courses and Study tools links.
- Added the static `/offline/` page, offline banner (`src/components/OfflineBanner.tsx`), lazy toaster and boot splash in `src/lib/boot.ts`.
- Site-wide numbers, board lists and series labels now come from generated `src/data/site-stats.json` instead of typed copy, and stale Summer 2026 timetable copy was replaced with the generated timetable series across pages and metadata.
- Focus states, headings and landmark labels on the new screens were checked with axe at 390 px and 1280 px.

## Verification

Run in the Phase 13 worktree on the final build:

- `npx tsc --noEmit`: passed.
- Prettier check on all changed/added code files: passed. ESLint on those files: 0 errors (3 warnings only for non-JS files ignored by config).
- `npm test`: 30 files, 356 tests passed.
- `npm run data:verify`: all boundary datasets valid.
- `npm run build`: 8,572 static pages written (8,572 with per-page content and metadata); `npm run check:build`: passed (worker, client bundle, 404 page, robots, 9,101 files against the 20,000 limit, 8,570 sitemap URLs, 21 `_routes.json` rules).
- Browser harnesses against `wrangler pages dev dist`:
  - `qa-interactions.cjs`: 18/18 passed — mega menu hover/keyboard/Escape, home deferred chunks before interaction/timer, heavy chunk isolation on home/explorer/planner/mock tracker/GCSE subject.
  - `qa-pwa.cjs`: 13/13 passed — note cached and indexed, offline reload keeps content and styling, banner, offline page for unseen route, no API/PDF/viewer/auth cached, 21 visits keep the latest 20 and evict the oldest.
  - `qa-screens.cjs`: 22/22 passed — offline page, 404 and error boundary at 390 px and 1280 px; axe 0 serious/critical; Reload button focused; offline banner note screenshots retaken with the async CSS fix so the offline page is styled.

Known gaps / limits:

- `npx eslint .` still reports errors only in untouched exam-timetable files (`src/lib/exam-timetable*.ts`, `src/lib/ics-timetable*.ts`, `src/routes/study-tools.exam-timetable*.tsx`) that belong to another change; running `npm run lint` across the whole repo fails until those are formatted and committed. All other files have warnings only.
- The owner must apply `supabase/migrations/20261127000000_harden_accounts.sql` (`profiles.terms_accepted_at`, `terms_version`) to the linked Supabase project and set `SUPABASE_SERVICE_ROLE_KEY` in the deploy environment; the terms gate remains fail-open until then.
- Notes content did not change in this phase, so no notes-repo CDN content was modified. Note images served from jsDelivr are not cached for offline use; cached note text, app styles and local assets survive offline, while external diagrams need a connection. The service worker is versioned `v1`; bump `VERSION` in `public/sw.js` when its caching rules change again.
