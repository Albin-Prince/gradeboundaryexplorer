# Phase 14 — cross-browser and real-device quality, offline note images and canonical fix

This phase checked the public site in Chromium, Firefox and WebKit, closed the timetable canonical gap, extended offline caching to revision note images, applied mobile Safari and Android Chrome fixes, and recorded the known limits. A concurrent chat also landed the missing-material coverage sweep and honest gaps doc in release `0.18.1`; this phase is `0.18.2`.

## 1. Cross-browser pass

Checked 11 key pages in Chromium, Firefox and WebKit at 360, 390, 768, 1280 and 1920 px: home, explorer, courses, predictor, note reader (AQA A-Level Mathematics B2), notes hub, timetable calendar, timetable list, revision planner, mock tracker and roadmap. Also checked the note-clip page (Physics 4.1.1.1) and note-image page (AQA GCSE Chinese Higher course overview) at 390 and 1280 px, plus the note Download PDF button at 390 px.

### What broke and what was fixed

- **360 px header overflow (all browsers).** The right-hand header actions cluster pushed the document scroll width past 360 px on every page. Register / account controls now hide below 400 px (`min-[400px]:block`), the remaining gaps and header padding tighten on phones, and the brand text is slightly smaller at the smallest width. Register and Sign in stay available in the mobile menu. The top-strip Browse GCSE link now has a 44 px minimum height. No horizontal overflow remains at 360 or 390 px.
- **Predictor duplicate hero and `h1` (all browsers, all widths).** `PredictorTool` rendered its own hero and `<h1>` inside the route's hero, so `/predictor/` had two visible `h1` elements. `PredictorTool` takes an `embedded` prop and skips its hero when embedded; `/predictor/` passes `embedded`. The page now has one visible `h1`.
- **Mega-menu hover then click race (Chromium and WebKit at 1280 px).** Hovering the Grade Boundaries trigger started a 110 ms open timer; if the panel opened before the click arrived, the click toggled it shut. `SiteHeader` now records `openedByHoverRef` when the hover timer opens or switches a panel: the first click after hover keeps the panel open, the next click closes it, and keyboard/click opening does not set the flag. Verified with hover → 180 ms wait → single click in all three browsers.
- **Print styles on note pages (all browsers).** The print visibility mask showed `.note-article` and its children, but the page `<h1>` lives in the hero outside the article, so printed notes started without a title. `NoteReader` now renders a print-only `<h1 class="note-print-heading">` inside the article (hidden on screen, visible in print with an 18 pt heading). Printed note pages now show the title and body without horizontal overflow; planner print output has its own print-only heading and also passes. Print PDF and browser PDF downloads are unchanged.
- **Note clips, note images and PDF button.** The clip note renders its two `.note-clip` cards; clicking loads the `youtube-nocookie` iframe. The image note renders two lazy images (1000×700) after scrolling them into view. Download PDF produces a valid `.pdf` download in all three browsers (23,310 bytes for the Chinese Higher course overview note in each engine). KaTeX display blocks and fonts render in all three.
- **Sticky headers and mobile menu.** The sticky header keeps `position: sticky` at every width and scroll position; the mobile dialog opens from the header, fits inside the viewport and closes on Escape; the desktop mega menu stays inside the viewport and closes on Escape.
- **Test harness false positives fixed (not site bugs).** Corrected the image-note slug to the real case `8673H-course-overview`, allow Firefox's smaller valid PDF over 1 KB, accept any visible `h1` in print, mark onboarding dismissed before menu checks, wait for React hydration before clicking header controls, and scroll lazy note images into view before checking them.

### Fixed-page screenshots

One screenshot per browser of the fixed Predictor page at 360×800 is saved (gitignored) at `.cache/phase14-notes/screens/{chromium,firefox,webkit}-predictor-360.png`. It shows the single hero/title and the 360 px header without overflow in each engine.

## 2. Timetable canonical gap

The parent route `/study-tools/exam-timetable` emits its own canonical link, and the calendar and list child routes emitted their own. TanStack Router concatenates parent and child head links without deduplicating `rel="canonical"`, so the calendar and list pages could carry the parent canonical (and the client route head reset the canonical to the parent URL).

Fixed **in the route head only** in both child route files:

- `src/routes/study-tools.exam-timetable.calendar.tsx`
- `src/routes/study-tools.exam-timetable.list.tsx`

Each child `head({ matches })` now filters any link with `rel === "canonical"` out of the parent match (`routeId === "/study-tools/exam-timetable"`) before returning `pageHead(...)` for the child page. Timetable data files, parent route markup and static HTML generation were not changed for this fix, and there was no mid-edit or conflict to skip. The same exact fix is recorded here in case the route files change later.

Verified after build: static HTML and hydrated DOM each have exactly one canonical link; calendar points to `https://gradeboundaryexplorer.pages.dev/study-tools/exam-timetable/calendar/`, list points to `.../list/`, and the parent still points to `.../exam-timetable/` (checked in Chromium, Firefox and WebKit via the cross-browser run and a direct hydration probe).

## 3. Offline note images

- **New cache:** `gbe-note-images-v1`, separate from the existing 20-note text cache `gbe-notes-v1`.
- **Scope:** only jsDelivr note images matching `https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@<ref>/images/...` with image extensions (png, jpg/jpeg, gif, webp, avif). Past-paper PDFs, viewer pages, auth and API responses stay uncached.
- **Caps:** at most 40 images, at most 1.5 MB per file, and at most 20 MB total. `public/sw.js` stores image sizes in serialized metadata (`/__gbe/note-image-meta`) newest-first and evicts the oldest entries (and any stray cache keys) when a cap is crossed; oversize images are not stored. A serialized promise chain keeps metadata and cache keys consistent.
- **How images are found:** `PwaCacheReporter` reports both loaded `/assets/` + `/fonts/` resources and visible note DOM images (`article img, main img`) to the service worker after each route load; the worker also fetches lazy images listed by the page. Note image requests are served cache-first with a network fallback.
- **Offline behaviour:** visited note text still reopens from cache, the cached images load offline, the offline banner still appears, styles and sticky header still apply, and an unseen route offline shows the `/offline/` page. No unexpected page errors.

Checked with `.cache/phase14-notes/qa-pwa-phase14.cjs` (headless Chromium, service worker active, offline mode) and the existing Phase 13 PWA checks.

## 4. Real-device checks

No physical iPhone or Android phone was attached to this workspace, so these are WebKit and Chromium mobile-emulation checks plus code/runtime inspection, not hands-on hardware sign-off.

- **Mobile Safari safe areas.** Added `viewport-fit=cover` and `env(safe-area-inset-*)` padding to the top strip, sticky header offset, footer, mobile navigation drawer, onboarding sheet, search panel, tracker editor/delete sheets and bottom padding of mobile overlays. On a notch-less emulated viewport the safe-area values resolve to 0 and layout is unchanged; a notch device should be spot-checked before claiming full safe-area sign-off.
- **iOS `100vh` behaviour.** `/offline/` and the error page now use `min-height: 100vh` with a `100dvh` override; tracker sheets use `max-h-[92dvh]`/`90dvh`, the search panel is capped with `calc(100dvh - …)`, onboarding uses `94dvh`, and the mobile nav already used `h-[100dvh]`. Body scroll is locked while mobile sheets are open.
- **Android back button on the note reader.** Browser Back from a note returns to the notes hub; pager Next → Back returns to the same note; clicking a note clip to load the video iframe does not add a history entry, so Back from a playing clip stays on the note. Checked in Chromium mobile emulation (Pixel 7 user agent, touch, 360×800) and WebKit mobile emulation; a real Android hardware Back check is still worthwhile.
- **Android Chrome keyboard and focus.** Inputs, selects and textareas are forced to 16 px below 640 px so iOS Safari does not zoom on focus (covers the subject search, planner, timetable selects and tracker forms). The mock tracker editor/delete dialogs now trap Tab inside the dialog, close on Escape and restore focus to the trigger on close; tracker trigger buttons focus themselves on click because WebKit does not focus buttons on tap, so the restore target is captured before the dialog's autoFocus runs. The row edit/delete buttons and close buttons are 44 px targets. The note-clip play/fallback focus ring uses `outline-offset: -3px` so it is not clipped by `.note-clip-card { overflow: hidden }`. Checked in the device probe at 360×800 mobile viewport.

## 5. Documentation and release entries

- This file (`docs/phase-14.md`).
- Roadmap release `0.18` has two parts: `0.18.1` for the concurrent missing-material coverage work and honest gaps doc, and `0.18.2` for this cross-browser, real-device, offline image and canonical work (`src/data/roadmap.json`, `docs/roadmap.md`, `src/lib/roadmap.test.ts` updated from 17/`v0.17` to 18/`v0.18`).
- Added a short **Known limits (Phase 14)** list to `docs/quality.md`: jsDelivr note images offline (cache caps and uncached fallback), the terms/sign-in gate requiring network, and the server-side Supabase admin key. `docs/material-gaps*.md` and `notes/` were not touched.

## Checks run

- `npm run typecheck` (`tsc --noEmit`) — pass.
- `npm run test` — pass: 30 test files, 356 tests (roadmap tests updated for release 0.18 and the new 0.18.2 entry).
- `npm run notes:check` — pass: 153 manifests, 7,993 topics, 8,642 files. No `notes/` content changed, so no jsDelivr note-file purge was needed.
- `npm run build` — pass, 8,572 static pages.
- `npm run check:build` — pass: worker, client bundle, 404 page, robots, 9,101 files, 8,570 sitemap URLs, 21 `_routes.json` rules.
- Cross-browser harness `.cache/phase14-notes/qa-crossbrowser.cjs` (11 key pages × 5 widths + 2 extra note pages × 2 widths = 59 runs, plus PDF download): Chromium 59/59, Firefox 59/59, WebKit 59/59, PDF ok in all three. Reports are in `.cache/phase14-notes/reports/crossbrowser-*.json`.
- Canonical direct-load + hydrated-DOM check on calendar, list and parent timetable URLs: 3/3 in Chromium, 3/3 in Firefox, 3/3 in WebKit; one canonical link each pointing at its own URL.
- Offline note-image harness `.cache/phase14-notes/qa-pwa-phase14.cjs` — 16/16: 2 cached images on the visited note (0.10 MB), offline text/images/banner/styles, unseen route offline page, and a 45-image batch trimmed to 40 images / 40 metadata entries (0.70 MB, max 52 KB per file).
- Device/mobile harness `.cache/phase14-notes/qa-device-phase14.cjs` — 16/16 across Chromium (360×800 Android UA) and WebKit (390×844): note reader Back, pager Next → Back, clip play adds no history entry, all 27 visible form controls ≥16 px, tracker dialog traps Tab / closes on Escape / restores focus to the edit button, note-clip focus ring inset, `viewport-fit=cover` and `100dvh` offline page.
- Phase 13 checks re-run against the final build on the temporary static server: interactions 18/18; PWA 13/13; screens+axe 20/22. The only two failures were the 404 page returning HTTP 200 from the temporary static file server (it serves `dist/404.html` directly; Cloudflare Pages returns 404). Axe reported 0 serious/critical violations on every screen.

## Deploy and live checks

See the final task report for the commit id, Cloudflare Pages deployment URL and live two-browser check results.
