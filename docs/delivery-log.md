# Delivery log

Short record of what actually shipped, what is deliberately deferred and why. Strategy lives in
`docs/product-plan.md`; tasks and gates live in `docs/implementation-plan.md`.

## 2026-11-24 — Phase 1A/1B first slice

**Shipped**

  - `/gcse/{board}/{subject}` hub for every GCSE board/subject pair (158 URLs, generated from the
    dataset): boundaries by year, tier switcher in the URL, inline mark-to-grade calculator, FAQ-style
    explanatory copy, canonical + OG tags, breadcrumb and not-found handling.
  - `/gcse/{board}/{subject}/calculator?mark=57&tier=Higher`: standalone calculator page, shareable URL
    that keeps the mark as you move the slider.
  - `src/lib/subjects.ts`: slug/resolve helpers so routes, links and the sitemap all agree on one URL
    scheme (`Combined Science: Trilogy` -> `combined-science-trilogy`).
  - `sitemap.xml` (158 URLs) + `robots.txt` generated at build; `pages.json` written for later use.
  - `npm run check:build`: fails the deploy when the worker, client bundle, robots file or sitemap is
    missing or truncated.

**Verified**

  - AQA Maths Higher: 2026 boundaries render 219/192/166/131/97/63/46; mark 180 -> grade 7 with
    '12 more marks for grade 8 (192 marks)'. Foundation tab switches to the Foundation ladder.
  - No console errors on hub or calculator; build passes `check:build`.

**Deferred, with the reason**

  - Server rendering / prerendering: the app still builds as a client-rendered SPA (the root
    `index.html` makes Nitro serve a shell for every route, and TanStack's prerender path spawns
    `npx wrangler pages dev`, which fails on Windows). Hubs are fully functional but only become
    HTML for crawlers after JS. Next step: either migrate the entries to Start's SSR defaults
    (`src/server.ts` + `shellComponent`, delete `index.html`/`src/client.tsx`) or add a headless
    prerender step. Until then, do not claim server-rendered HTML in the plan.
  - Papers layer (Phase 1C): no `papers` data or harvester yet, so no paper links are rendered.
  - ~~Grades 1 and 2 show `—`~~ — corrected: not an import bug. AQA Higher genuinely awards only
    9-3 and Foundation only 5-1, and the CSV matches the board documents. The UI now hides grades the
    tier does not award and says so ('AQA does not award grades 9, 8, 7 and 6 on the Foundation tier').

## Quota notes (Cloudflare Pages free tier)

  - Static assets (JS, CSS, fonts, robots.txt) are unlimited and free, and `_routes.json` already
    excludes `/assets/*` and `/favicon.svg` from the worker.
  - Every HTML page view still reaches the worker, because the worker serves the SPA document: one
    Worker request per page view. Free tier is 100,000 requests/day, so the practical ceiling today is
    ~100k page views/day; a page render costs well under the 10 ms CPU allowance.
  - The quota-free upgrade is to emit one static `index.html` per public route at build time and exclude
    those paths from `_routes.json`. Cloudflare then serves pages from the CDN and the worker only runs
    for server functions (auth, courses), which is both cheaper and faster than runtime SSR.
  - Do not switch to runtime SSR: it adds CPU per request for no quota benefit.

**Next five**

  1. Emit static HTML for the 158 public routes and exclude them from `_routes.json` (zero Worker
     invocations for page views).
  2. Move to server rendering (the blocked item above) so hubs ship real HTML.
  3. Papers schema + AQA harvester for Maths and Combined Science.
  4. Internal linking: board/subject index pages that list every hub.
  5. Analytics events for calculator use and outbound board clicks.
