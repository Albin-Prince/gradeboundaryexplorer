# Delivery log

Short record of what actually shipped, what is deliberately deferred and why. Strategy lives in
`docs/product-plan.md`; tasks and gates live in `docs/implementation-plan.md`.

## 2026-11-26 — Tools are named for the job, not the interface

**Shipped**

  - The header now reads `Grade boundaries`, `Grade calculator`, `Past papers`, `My mocks`.
    `Grade boundaries` is the main destination and is finally in the nav; the old `Explorer` label
    described a screen rather than a task and read like the site name.
  - `Predictor` is now `Grade calculator`: the tool converts a real mark using published boundaries,
    with the 2027 trend kept as a clearly labelled projection inside the page.
  - `Courses` is now `Past papers`. The library is overwhelmingly official papers and mark schemes,
    not taught courses; revision notes are still called notes.
  - The comparison tool is now `Compare boundaries`. It moved out of the four-item nav (the longer
    labels need the room) and is surfaced in the home action cards, the GCSE hub, the subject pages
    and the footer instead.
  - Page headings, breadcrumbs and metadata follow the same names: `Compare grade boundaries`,
    `Grade calculator`, `Past papers and notes`, `GCSE past papers`, `AQA GCSE past papers`.
  - Board pages no longer put a second `A` tile beside `AQA GCSE grade boundaries`, and the
    revision-library/course-note wording no longer promises courses.

**Note**

  - URLs are unchanged (`/explorer`, `/predictor`, `/courses`), so every existing link and search
    result still lands on the same page. Only labels and headings moved.
  - The Edexcel board has no indexed paper sets yet; its past-paper card now says `boundaries and
    mark converter` instead of showing a blank paper count.

## 2026-11-26 — One light theme, modelled on the study sites students already use

**Shipped**

- The site no longer has a dark mode. A stored dark preference, an old tab or the operating
  system can no longer flip a page to navy: the boot script clears the class and every palette
  token is light. The theme switch is gone from public pages (admin keeps its analytics link).
- Rebuilt the shared look around white paper, near-black text and the existing `#265bf6` blue:
  16px white cards with hairline borders, soft shadows, pill buttons, pale-blue icon tiles and one
  shared 48px page-title size inside tinted page headers.
- The header now has a slim navy announcement strip with a lime accent, a white sticky bar, a
  graduation-cap wordmark, quiet pill navigation and a real subject search that jumps straight to
  a subject page. Signed-out actions read `Log in` and `Sign up free`; on phones the sign-up pill
  stays visible and the mobile menu keeps every destination.
- The home page is rebuilt around the same furniture: pale-blue hero with the headline, three
  stacked action cards (check a boundary, predict a grade, track mocks), the latest published
  series, board cards, popular subjects and a flat navy predictor panel with a lime button.
  Inner pages inherit the new hero, cards, chips and footer.
- The footer is white with smaller column headings, drops empty CMS columns instead of showing a
  dash, and uses the same cap mark as the header.

**Note**

- Visual language only: no board, paper, grade or URL changed. The saved marks, page memory,
  admin access and static pages are untouched.
- `/admin` and `/auth` are also light now, including the Google sign-in card.

## 2026-11-26 — Owner access repairs itself

**Fixed**

- Admin access is decided by `user_roles`, but the owner row in `app_owners` was not guaranteed
  to have a matching admin role. After a database restore — or on any account that had not been
  granted since owner access moved into the database — the owner could sign in and still be told
  "Access Denied" on `/admin`.
- `isAdmin` and every admin server function now fall back to `app_owners`. When the owner is
  recognised, the missing admin role is re-inserted with the service key on the way through, so
  the repair sticks instead of needing a manual SQL fix.
- The Access Denied screen now shows which email is signed in, and the account menu asks whether
  the account is an admin when it opens, showing "Admin dashboard" when it is.

## 2026-11-28 — One top bar, rebuilt as a study tool

**Shipped**

- About Us, The Team, Report a Bug and the Terms gate used to draw their own second nav under the
  site header: a small "Grade Explorer", a row of policy links and a second theme switch. That bar
  is gone; those pages now use the real header, and the browser tab takes the page's own name.
- The top bar is rebuilt around one wordmark, quiet text links and a single blue underline under
  the current section instead of floating pills. The right side is calmer: theme, `Sign in` and
  one blue `Sign up`.
- `Sign up` opens the auth page already in create-account mode (`/auth?mode=signup`), so the
  button lands on the right form. The account menu now shows the student's display name rather
  than their email, with profile, mocks and sign out in one panel.
- On phones the menu lists every destination, marks the current one and adds a sign-in link when
  signed out; it closes on navigation and on Escape. My Mocks loses its duplicate header for a
  normal page heading.

**Note**

- No URL or destination changed. The header renders before Supabase answers (signed-out actions
  first, then the account chip), and the mobile menu follows the session once it loads.

## 2026-11-28 — The reader remembers the exact page you stopped on

**Shipped**

- Papers, mark schemes and examiner reports now open in our own reader. Each PDF is streamed
  through `/api/paper`, which only accepts the official board hosts, follows at most three
  redirects (re-checking every hop) and passes byte ranges straight through, so the browser
  caches the file and can jump into the middle of it.
- Every document remembers its own page and how far down that page you were, keyed by the PDF's
  own URL. A question paper and its mark scheme sit side by side and each returns to its own
  place when you switch tabs, reopen the link or come back days later. The memory is local
  (capped at 400 documents), so clearing site data simply forgets it.
- The reader opens on a whole page and has page back/next, a page box, zoom, and click the
  percentage to fit the page to the window width. `Original` on each pane and `Open in new tab`
  in the header still open the board's own PDF for searching, printing and copying text.

**Note**

- The proxy streams from the board on demand and rehosts nothing; if a document cannot be read
  in-page the pane says so and offers the original file instead.
- The router's own scroll restoration is switched off inside `/viewer`: it was moving the pane to
  the previous document's page because the tab switches reuse one location key.

## 2026-11-27 — Papers remember where you were, reports get their own button

**Shipped**

- The viewer remembers each paper. Which tab and whether split view was on are stored per paper
  in `localStorage`, and the split reopens by itself when you come back to that paper's link;
  nothing is sent anywhere and a blocked storage just means no memory.
- The subject page reopens the series you last read and marks that paper row `Last opened`, so
  returning to a subject lands where you stopped instead of on the newest series.
- The examiner report is now its own button on each series, not a third pill on every paper row:
  AQA and OCR publish one report per series, so it sits beside the series title and opens with the
  paper's question paper and mark scheme still available as tabs.
- Letter-coded AQA components are spelled out: `Paper CE` is `NEA (coursework)`, `Paper W` is
  `Written paper`, plus `Coursework`, `Externally set assignment`, `Performance` and `Practical
endorsement`. Rows with no documents are dropped instead of listing `QP n/a / MS n/a`.

**Note**

- A PDF rendered in another origin's viewer cannot report its scroll position, so the remembered
  position is the document and split choice, not the page inside the PDF.

## 2026-11-27 — Paper, mark scheme and examiner report in one viewer

**Shipped**

- The viewer is now paper-aware. Opening a question paper carries the mark scheme and examiner
  report for the same paper, so the top bar shows them as tabs (Question paper / Mark scheme /
  Examiner report) and a Split view toggle. Split opens the paper beside its companion with a
  "Alongside" picker; on phones the panes stack.
- The split choice is in the URL (`split=`), so a side-by-side paper and mark scheme can be
  linked, bookmarked and reopened. Switching tab keeps the split open and never shows the same
  document in both panes.
- `PapersSection` passes `base`, `qp`, `ms` and `er` to the viewer; every URL is still checked
  against the board allowlist before it is embedded, and PDFs stay on the boards' own servers.

## 2026-11-27 — Board-first GCSE, slimmer nav, honest series totals

**Shipped**

- `/courses/gcse` now leads with the three exam boards (AQA 59 subjects / 2,524 papers,
  Edexcel 52, OCR 48 / 2,353) and each board opens its own subject list at
  `/courses/gcse/{board}`. The route file was split into a layout plus `index` and `$board`
  leaves; before the split the layout swallowed the child and every board URL rendered the
  board picker again.
- The header nav drops the GCSE pill (Explorer, Predictor, Courses, My mocks); `/gcse` stays
  reachable from the homepage, the footer and the Courses hub.
- Predictor bug: `year_max` is keyed by tier, so 2022 series were measured against the latest
  total. AQA Art & Design (Fine Art) showed "81 / 480" and a stub bar; it now reads "81 / 96"
  and the bar matches the other series.

**Deferred**

- Edexcel past papers: the Algolia source is captured in `scripts/scrape-pearson-papers.mjs`,
  but specification codes still need to be mapped onto our unit-code subject names before any
  link is shown.

## 2026-11-27 — Courses: a GCSE section that holds every subject

**Shipped**

- `/courses/gcse` and `/courses/a-level` are real pages. The qualification cards pointed at
  `/courses/gcse`, which fell through to "Course not found"; those dead ends are gone.
- The GCSE page lists all 159 subjects across AQA, Edexcel and OCR, grouped by board with a subject
  filter. Each card opens that subject's boundaries, mark converter and — where the board publishes
  them — official papers. Paper availability comes from `src/data/paper-counts.json`, generated by
  `scripts/merge-papers.mjs`, so a subject never advertises papers it does not have.
- `/courses` is now a qualification picker plus the course notes already stored in the library;
  `QualificationHub` backs both qualification pages. A-Level lists its courses when they exist and
  otherwise says plainly that it is still being built.
- `vite.config.ts` emits `/courses/gcse` and `/courses/a-level` as static pages (328 total) and adds
  them to the sitemap.

## 2026-11-26 — Official past papers, mark schemes and examiner reports in one viewer

**Shipped**

- Official paper links for two boards, taken from the boards' own pages and never re-hosted:
  2,524 documents across 42 AQA GCSE subjects and 2,353 documents across 40 OCR GCSE subjects
  (question papers, mark schemes and examiners' reports).
- `scripts/scrape-aqa-papers.mjs` walks AQA's sitemap for every GCSE assessment page and parses the
  embedded resource payload (examiner reports are named `WRE` in AQA file names);
  `scripts/scrape-ocr-papers.mjs` reads OCR's assessment pages and groups resources by series and
  tier. `import-aqa-papers.mjs`, `import-ocr-papers.mjs` and `merge-papers.mjs` map specification
  codes onto our subject names and merge them into `src/data/papers.json`.
- The merged `src/data/papers.json` (4,877 documents) is imported only by a server function
  (`getSubjectPapers`), so the links stay in the worker and a subject page downloads just its own
  papers instead of bundling every board's.
- New `/viewer` route embeds the board's PDF in a reader with title, back link, open-in-new-tab and
  download. It only accepts PDFs from official board hosts (AQA, OCR, Pearson, Sanity CDN, Supabase
  storage) so the viewer cannot be pointed at arbitrary sites.
- Subject pages gained a "Past papers & mark schemes" section: series accordions (latest first) with
  question paper / mark scheme / examiner report buttons per paper. Paper labels name the tier
  (Higher/Foundation) and, for languages, the skill.
- Course paper buttons now open board PDFs through the viewer instead of a raw tab.

**Deferred**

- Pearson Edexcel: their exam-materials pages are JavaScript-driven and currently answer automated
  requests with 502/404, so there is no reliable list to harvest yet. Edexcel subjects show no papers
  section rather than a guessed link; retry the Pearson scrape before claiming coverage.

## 2026-11-26 — Visual redesign and a predictor chart that means something

**Shipped**

- New design language across the public site: Save My Exams-style blue (`#265bf6`) plus lime
  (`#c5ed43`) accent, Plus Jakarta Sans, pill buttons, soft cards, tinted hero bands and breadcrumbs.
  Tokens live in `src/styles.css` (`:root` and `.dark`), with legacy `var(--bg)`-style aliases kept so
  the admin dashboard and account pages still inherit a coherent palette. No Save My Exams copy,
  imagery or layout was copied — only the general visual language.
- Top navigation replaces the old sidebar shell: `SiteHeader` (sticky, blur, mobile menu),
  restyled `ThemeToggle`, inline `UserMenu`, light `SiteFooter`.
- Rebuilt pages: home, `/gcse`, `/gcse/{board}` (with a subject filter), `/gcse/{board}/{subject}`
  (table left, sticky calculator rail on desktop), `/predictor`, `/explorer`, `/courses` and `/auth`.
- Predictor chart rewritten as CSS bars measured as a share of each series total, with a 0–100%
  axis, dashed gridlines and a "you" line. Bars are now comparable instead of all having the same
  height, and series marked out of a different total are still converted proportionally and labelled.
- Mobile pass: two-digit year ticks on narrow screens, compact mark labels, stacked controls.

**Notes**

- Boundaries are untouched: the tables still show published raw marks, per-series totals are labelled,
  and nothing is rescaled in the tables themselves.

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
- Implemented: `scripts/emit-static-html.mjs` writes one static `index.html` per public route (158)
  by capturing the document from the built worker, then excludes `/`, `/explorer`, `/predictor`,
  `/courses` and `/gcse/*` from `_routes.json`. Pages are now served from the CDN; the worker only
  handles server functions.
- Residual cost: each visit still makes ~2 `_serverFn` calls (session lookup, visit tracking), so a
  page view costs about 2 Worker requests rather than 1. That is ~50k page views/day on the free
  tier, and the visit tracker is the first thing to drop if that ever matters.
- Do not switch to runtime SSR: it adds CPU per request for no quota benefit.

**Next five**

1. Papers schema and the AQA harvester, starting with Maths and Combined Science.
2. Internal linking: board/subject index pages that list every hub.
3. Reduce per-visit server functions (make visit tracking fire-and-forget or client-side only).
4. Run the harvested paper URLs through the link checker before they go live.
5. Analytics events for calculator use and outbound board clicks.

## Boundary verification status

- `npm run data:crosscheck -- <board> "<series>" <pdf>` re-derives every row from a board PDF and exits non-zero on mismatch.
- AQA June 2026: 216/218 rows match exactly; the 2 exceptions are Combined Science, whose 17-column paired-grade table is mapped to top-of-pair by `fix-combined-science.mjs`.
- Board pages for AQA and OCR only link the current series; historical PDFs are not discoverable from them.
- Pearson GCSE PDFs follow `.../GCSE/grade-boundaries-june-<year>-gcse.pdf` and download for 2019-2026, but their rows are per option (differentiated by paper combination, not title), so `verify-edexcel.mjs` under-reports until option pairing is added.

### AQA archive sweep

AQA's raw-mark archive page lists every past series, so all five available June series were re-derived:

| Series    | Rows | Exact | Mismatched |
| --------- | ---- | ----- | ---------- |
| June 2025 | 218  | 213   | 0          |
| June 2024 | 221  | 219   | 0          |
| June 2023 | 215  | 204   | 0          |
| June 2022 | 63   | 42    | 0          |
| June 2019 | 219  | 217   | 0          |

No row contradicts its official PDF. June 2020/2021 were cancelled series and have no tables.
Run with `npm run data:crosscheck:aqa`.

### AQA coverage expansion

`scripts/import-aqa-missing.mjs --write` added 237 rows for subjects that were absent (English Language, English Literature, Drama, Dance, Citizenship, Food Prep, community languages, and others), taking AQA from 19 to 79 subject labels. Every added row is extracted from the board's own PDFs.

### Edexcel rebuild (June 2024-2026)

`scripts/import-edexcel.mjs --write` regenerates Edexcel rows for the three series Pearson still publishes, straight from `grade-boundaries-june-<year>-gcse.pdf`:

- 36 subject labels, up from 17 (English Language, English Literature, Drama, Statistics, Psychology, Astronomy, and the community languages were missing).
- Option rows now carry their paper combination, e.g. `History (10 2A 30)`, instead of 106 identical `History` rows.
- Combined Science is skipped: Pearson prints ten paired-grade columns that the nine-column schema cannot hold.
- June 2019-2023 Pearson URLs return a non-PDF, so those series keep their existing rows.

### OCR archive (in progress)

The OCR archive page (`/administration/grade-boundaries/grade-boundaries-archive/`) lists 22 GCSE PDFs from 2017 to 2025; the harvested URLs are in `scripts/ocr-archive.json`.

OCR renders its tables two ways - some subjects print a qualification row inline (`J198Overall210171...`), others print a grid whose grade rows carry one value per component column with `Overall` last. A parser handling both is drafted but only reaches 12 of 33 subjects, so it is deliberately **not** committed or wired into the build; existing OCR rows are untouched.

### OCR rebuild (June 2018, June 2019, June 2025)

`scripts/import-ocr.mjs` reads the archive PDFs by text coordinates instead of line order, so the column-aligned tables come out correctly. It replaces OCR rows for the three series whose text layer is intact: **125 rows, 41 OCR subjects** (was 14).

- Tiered rows keep their tier (`J247F` Foundation, `J247H` Higher) and blanks where OCR prints `n/a`.
- Every row is checked for a non-increasing 9-to-1 sequence before it is written.
- June 2022-2024 and the November files extract as clipped fragments (`SE Biology`, x=11), so they are skipped by a 10-row minimum rather than half-imported.

### OCR June 2026 re-import

June 2026 is now read the same way as the archive years, using the live page's PDF (`760866-gcse-grade-boundaries-june-2026.pdf`): **39 rows, 28 subjects**, up from 17 rows.

This also corrects a real error in the previous June 2026 rows: the tiered subjects (Biology, Chemistry, Physics) had Higher-tier rows carrying Foundation values. For example Biology A Higher now reads `141,131,121,103,86,69,60` at grades 9-3, matching the PDF.

OCR totals: **285 rows, 41 subjects**; all four boards together are 2,870 rows.

### OCR: glyph-run rebuild, 2022-2024 recovered

The 2022-2024 PDFs were never clipped - OCR draws each page as per-glyph runs, so concatenating items in x order (space only at real gaps) restores the full text: `G` + `CSE (9-1) qualif` + `icat` + `ion an` -> `GCSE (9-1) qualification and...`.

`scripts/import-ocr.mjs` now rebuilds every line that way before parsing, which unlocked the series the earlier note called unreadable:

- June 2022 (36), June 2023 (42), June 2024 (42) added; June 2017 and the November summaries also imported.
- **331 OCR rows, 41 subjects, 17 series** (was 285).
- Validation: 23 of the June 2024 rows reproduced the previously stored values exactly, with **0 disagreements**.
- A series is only replaced when the parse reaches ten rows or keeps within three of the existing coverage, so a half-read layout cannot overwrite good rows.

### Edexcel archive series (June 2019, June 2022, June 2023, Nov 2019, Nov 2023)

Pearson keeps the older files under `YYMM-gcse-9-1-subject-grade-boundaries.pdf`; 2019/2022/2023 and two November series download as real PDFs, 2020/2021 were cancelled years.

`scripts/import-edexcel-archive.mjs` handles these layouts, which differ from 2024+ in three ways:

- records are spread over lines (`1AA0` / `Arabic (Foundation)` / `Subject2801521309662280`) or flattened onto one;
- 2022 splits words mid-run (`Sub` + `ject200...`, `Biolo` + `gy`), so fragments shorter than five characters are re-joined;
- 2022 art subjects use a 72-mark scale (2022 adaptations) instead of 180, so the max mark is detected rather than assumed.

Values are split from digit runs by a descending DP that prefers two-digit boundaries, which is what stopped `31,10` being read as `3,1,0`.

Cross-check: the 2019 and 2023 parses agree with the independently imported 2024 boundaries for every shared qualification (0 rows drifting more than 35 marks); the only 2022 outliers are the art subjects, whose 72-mark maximum is genuinely different that year.

**Edexcel now 1,427 rows** (was 1,175), dataset **3,168 rows**, 428 static pages.

### AQA June 2022 rebuilt from coordinates, dataset tidied

The June 2022 filestore PDF prints one column per grade and glues text runs together, so the line parser could only recover 74 rows (several of them wrong: Physics H read as `775,645,98,...`, Sociology as `533,313,...`). `scripts/import-aqa-2022.mjs` now rebuilds each row from text-item coordinates, using the page's own 9..1 header to place every boundary in its grade column.

- **89 AQA June 2022 rows, 35 subjects**; the 24 rows that already existed reproduce exactly, and the three corrupt rows are corrected.
- `scripts/normalise-subjects.mjs` removes 100 notional component rows (codes containing `/`) and 8 paired-grade Combined Science rows that the nine-column schema cannot hold, and renames three rows whose subject had been swallowed by a past parse.
- Dataset **3,075 rows**: AQA 1,325 · Edexcel 1,419 · OCR 331, 82 subjects.

### AQA June 2018 and the Edexcel archive gaps

`scripts/import-aqa-2018.mjs` reads AQA's `AQA-GCSE-RF-GDE-BDY-JUN-2018.PDF` (the first full 9-1 series) and adds **39 rows across 21 subjects**. Every code it shares with June 2019 carries the same maximum mark (36/36), which is the check that the rows are aligned.

`scripts/import-edexcel-archive.mjs` lost rows wherever Pearson split a title mid-word. Rejoining a fragment after a short word tail, joining one- or two-letter heading fragments, and pairing `1MA1Mathematics` with a following `(Foundation)Subject…` line lifts June 2022 from **142 to 231 rows (44 subjects)**. The 142 rows that already existed reproduce exactly.

`scripts/import-edexcel.mjs` now repairs the same breaks in the 2026 PDF (`Chemistr`/`y`, `1DT0Design and Technolog`/`ySubject…`), taking June 2026 from **198 rows / 28 subjects to 204 rows / 35 subjects**, level with 2024 and 2025.

- Dataset **3,209 rows**: AQA 1,370 · Edexcel 1,508 · OCR 331.
- Edexcel archive write covers only the five archive series; 2024–2026 keep the current-series parser, and both refuse Combined Science (`1SC0` prints paired grades the nine-column schema cannot hold).

### AQA June 2017

`scripts/import-aqa-2017.mjs` reads the first 9-1 series (`AQA-GCSE-RF-GDE-BDY-JUN-2017.PDF`). That PDF prints one boundary per line, so rows are rebuilt by collecting value tokens until the next code and splitting the run with the shared helper. It adds the only four qualifications examined that year: English Language, English Literature and Mathematics Foundation/Higher.

- Dataset **3,213 rows**: AQA 1,374 · Edexcel 1,508 · OCR 331, 158 subject pages.

### Explicit option column

Option rows (AQA "OPTION BB" / "HISTORY AA", Edexcel History paper routes such as "1A 2C 3A") used to be re-parsed out of the row title by the builder. That made two published routes of one specification look like duplicate rows and could not be audited.

- `scripts/lib/option.mjs` is now the only option parser. It scopes the AQA-only "HISTORY 1A" form and the Edexcel History route form so OCR's "History B" specification name is not mistaken for an option.
- `data/grade-boundaries-gcse.csv` gains an `Option` column (appended, so every positional importer keeps working). 1,407 rows carry a label; `scripts/add-option-column.mjs` fills it and `scripts/add-option-column.mjs --write` dedupes exact repeats.
- Every importer writes the column, `scripts/import-boundaries.mjs` prefers it over the title, and `scripts/audit-grade-boundaries.mjs` fails when two different boundary rows share a specification, series, tier and option.
- AQA June 2019 published RS Short Course twice (once as "SHORT COURSE OPTION A", once as "SC OPT A") with a one-mark difference. `scripts/normalise-subjects.mjs` now keeps the fuller title, which corrects two rows by one mark, and records the drop.
- Dataset settles at **3,205 rows**, 160 subject entries, 1,105 subject-series; build still emits 324 static pages.

Option column follow-up: the first write appended a second trailing field once the column already existed, so rows were 18 fields wide against a 17-field header and Edexcel History routes still looked unlabelled. `scripts/add-option-column.mjs` now splices at the option index instead of appending, which keeps the CSV rectangular and lifts labelled rows to 1,645 (617 distinct routes), including Pearson's "History (10, 2A & 30)" form.

### Route picker for History and RE

Large option sets were still collapsed to a single "middle" route on the page even though the CSV now carried every route. The builder now stores each published route in `src/data/gcse.json` as `options[label] = { tier, max_mark, years }` (319 routes across AQA History, AQA Religious Studies A, Edexcel History A and B) and the subject + calculator pages expose a Route selector. Choosing a route re-renders the same table, calculator and share link against that route's exact boundaries; the default table remains the published middle route.

- `src/lib/subjects.ts` gains `optionLabels` and `boundarySource` so the table, calculator and pages resolve "which boundaries" in one place.
- `defaultTier` now picks the tier with the most published series (ties towards Higher). AQA History used to default to a lone 2018 Higher row and label the page "Higher" while showing nothing useful; it now opens on Overall 2019-2026.
- A selected route wins over `?tier=`, because a route belongs to exactly one tier; tier chips are hidden while a route is selected.
- Verified in the browser: AQA History route AA shows 2025 grade 9 = 114 (default 119), route BB marked 100/168 reports grade 7 and 8 marks to grade 8, and AQA Mathematics still has no route selector.
- `gcse.json` grows 105 KB -> 182 KB; build still emits 324 static pages.

### Edexcel June 2018 from the Pearson archive

June 2018 was the last Edexcel series still missing. The archive file only resolves with its exact mixed-case name (`1806-GCSE-9-1-Subject-Grade-Boundaries.pdf`); the lower-case path returns the 152 KB HTML error page every earlier attempt had been hitting. Importing it added 170 rows over 19 subjects, including 81 History routes, which replaces the 53 unlabelled rows that series used to hold.

Parser fixes the 2018 layout forced:

- the subject heading is glued to the column header ("BiologyMax Marka*abcdefgu") and is now stripped;
- "History Continued" page headers reuse the previous subject instead of inventing a subject;
- routes there are all-numeric ("10, 22 & 30"), so a route is now any two-or-more paper tokens, with only F/H tier combinations skipped;
- `cleanTitle` only collapses "HISTORY AA" to History for AQA, so Edexcel's real "History A"/"History B" specifications keep their letters.

Dataset: 3,261 rows, 1,118 subject-series. Edexcel History offers 320 routes across 2018-2026, History A 72 and History B 37. Build still writes 324 static pages.

### AQA 2022-2026 rebuilt from the PDF columns, one name per specification

AQA's 2023-2026 files print the same table as 2022 but with the code column moved inside the title band, so the 2022 parser is now `scripts/import-aqa-columns.mjs`: it reads the page's own 9..1 header, takes the code from the left of it (x < 180), drops component-coded rows and stops at the notional-component worksheet. That recovered rows the old line parser had mangled or skipped:

- Food Preparation and Nutrition 2023-2026 (the line parser lost the F in `8585F OOD PREPARATION`), Media Studies 2025 (line split mid-run), Urdu/Chinese/Italian Higher, Sociology 2023, and the remaining 2022 History routes (A06, A20, A23-A25, A27, A28, A35).
- 2022: 112 -> 121 rows; 2023: 237 -> 239; 2025: 240 -> 242; 2024 and 2026 unchanged at 245/242. Every existing row the parse reproduces matches exactly (2022: 112/112, 2024: 242/245, 2026: 239/242); the mismatches are the corrupt titles the old parser wrote (`8688F POLISH TIER F240----...`, `8192 SOCIOLOGY200...`), which are dropped.
- `scripts/normalise-subjects.mjs` now gives each specification code one display name: it strips "(Continued)" page headers, folds `Ahistory FA/HA` into History (option FA/HA), and renames every other row of a code to the longest name recorded for it. That merges Geography/Geography A/B, Citizenship/Citizenship Studies, OCR Gateway/Gateway Science and the Edexcel History A/B continuation pages, so those subjects no longer split across two URLs with half the years each.
- Combined Science `8464F/H` rows that older parsers had leaked in are dropped alongside `8464`/`8465`/`1SC0`; the specification is double-award and the nine-column schema cannot hold 9-9..1-1.

Dataset: **3,285 rows, 1,121 subject-series, 159 subjects** (Combined Science leaves the GCSE set), 322 static pages. `npm run data:verify` passes.

Known gaps left honest rather than guessed: OCR's 2022 PDF lists only Art component rows (no overalls), Edexcel's 2206 archive file has History A/B but no 1HI0 routes, and the withdrawn specs (AQA 8520/8652/8662/8692/RS Short Course, Edexcel 1FR1/1GN1/1SP1/1HIA/B, OCR J276/J282/J292) have no later series because none were published.

## 2026-11-25 — Supabase connectivity restored (server functions were serving HTML)

**Shipped**

- Every `/_serverFn/*` request returned the SPA `index.html` (200, `text/html`) in dev, in the built
  worker and on the live site. `listCoursesPublic()` therefore resolved to `{}`, `/courses` crashed on
  `courses.filter`, and every Supabase-backed screen (courses, admin, login) was dead.
  Cause: the app is a client-rendered SPA, so Nitro falls back to the root `index.html` as the
  renderer template for all paths and never invokes the compiled Start entry.
- `vite.config.ts` now registers a Nitro handler for `/_serverFn/**`, implemented in
  `src/lib/server-fn-handler.ts` as `fetchViteEnv("ssr", req)`. The handler forwards to the Start
  entry, which is what calls the server function.
- `src/start.ts` adds `createCsrfMiddleware({ filter: serverFn, allowRequestsWithoutOriginCheck: true })`
  so cross-site POSTs to server functions are rejected while headerless clients still work.
- Supabase clients read `SUPABASE_URL`/`SUPABASE_PUBLISHABLE_KEY` (runtime) as well as the
  `VITE_*` names, so the Cloudflare Pages environment variables are honoured; the browser client
  initialises lazily behind a proxy and clears stale sessions.
- `src/routes/courses.index.tsx` tolerates a non-array result and shows a retry banner instead of
  crashing the route.
- `scripts/emit-static-html.mjs` also excludes `/sitemap.xml` and `/pages.json` from the worker
  catch-all, so crawlers receive XML/JSON rather than the app shell.
- `.env.example` documents the five variables; `.dev.vars` stays gitignored.

**Verified**

- `npm run check` and `npm run check:build` pass (322 static pages, sitemap 322 URLs).
- Local production worker: `/_serverFn/<listCoursesPublic>` returns `application/json` with real
  courses, `/sitemap.xml` is `application/xml` (45 KB), `/pages.json` is JSON, cross-site POSTs get 403.
- Supabase project reachable with the publishable key: REST `courses` returns rows and the password
  grant returns `invalid_credentials` for a bogus account (expected), so the app's client config is
  correct. Preview-automation typing hangs on any input (even a plain detached element), so form
  submission was validated through the client module instead.

**Deferred**

- Production deployment still needs a rebuild on Cloudflare; the live site was serving a stale worker.
- Unknown paths still return the SPA shell with 200 rather than a 404.

## 2026-11-25 — OCR History A routes, AQA Food 2019, per-series totals

**Shipped**

- OCR History A (J410) June 2023-2026: 47 new rows, one per published route
  (`Option AA: 01+08+11 Overall 210 ...`). OCR prints those routes under the component rows with no
  specification code on the line, so the generic importer never saw them and the page stopped at 2022. `scripts/import-ocr-history-options.mjs` reads the cached archive PDFs and writes the rows
  with the route in the Option column: 12 routes in 2023, 11 in 2024, 12 in 2025, 12 in 2026
  (AA, AB, BA, BB, BC, EA, FA, FB, FC, GA, GB, GC).
- AQA Food Preparation & Nutrition June 2019 (`8585`, 200 marks, 9-1 = 173/160/147/131/115/100/75/50/26).
  The 2019 PDF prints `8585FOOD PREPARATION AND NUTRITION200...`, so the old line parser read the code
  as `8585F` and the title as `OOD PREPARATION ...`; the June 2018 row carried that damage in the CSV.
  `scripts/lib/aqa-pdf.mjs` now puts a glued tier letter back into the title, and
  `scripts/fix-aqa-food.mjs` repairs the damaged row and inserts the missing series.
- Per-series totals: the builder records each series' own total (`year_max`) when a specification was
  re-totalled, and OCR History A is excluded from the rescale that assumes one total per spec. Its
  2018/2019 rows keep the published 210-mark numbers, 2022 keeps 160, and 2023-2026 keep 210; the
  table labels the years that differ and the header names the series the total belongs to.
- Route picker: routes are ordered by how many series they were published in, the ten most common
  are listed directly and the rest sit in an "All N published routes" group (AQA History has 231,
  Edexcel History 394), so the picker opens on the combinations students actually sit.
- The builder no longer merges routes that share a boundary ladder. It deduped on the numbers alone,
  so BA and AA (identical in 2023 and 2025) collapsed into one route and three OCR routes lost two
  series each. Route-heavy subjects now dedupe on route plus numbers; small option sets that repeat
  one ladder (AQA Computer Science 8525 A/B/C) still collapse to a single subject.
- Specification hand-overs are linked: a spec whose last series is followed by a re-coded version of
  the same subject now says so ("From 2026 this subject is examined as French (1FR1)", "From 2022
  this subject is examined as Computer Science (8525)"), so a missing 2026 row reads as a new spec
  rather than missing data.
- Edexcel French/German/Spanish display names no longer inherit the first row's tier and paper
  combination: "French (Foundation) (1F 2F 3F 4F)" is now "French (1FR0)" and the new 2026
  specification reads "French (1FR1)". The 2026 series was already in the data under 1FR1/1GN1/1SP1
  (200 marks), which is a different specification from 1FR0 (280 marks), so it stays a separate page.

**Verified**

- Every added row was re-read from the cached board PDFs and checked for a non-increasing ladder
  within its own max mark; no rescaling is applied to OCR History A.
- `npm run data:build`: 159 subjects, 1,126 subject-series, no warnings; `npm run check` passes
  (322 static pages, sitemap 322 URLs).
- OCR History A now has 2018, 2019, 2022, 2023, 2024, 2025, 2026 with a 12-route picker.

**Deferred, with the reason**

- OCR Art 2022 and Edexcel History 1HI0 2022 were still open at this point; both are closed or
  explained in the next section.

## 2026-11-25 — Last remaining series gaps

**Shipped**

- OCR Art & Design June 2022 (J170-J176) is now in the data. OCR removed Component 02 (the externally
  set task) for summer 2022 — "We have removed Component (02): Externally set task for summer 2022" —
  so the qualification was assessed on the 120-mark Portfolio alone. The June 2022 boundaries document
  therefore prints one row per title (`J170 01 Art, Craft and Design: Portfolio Raw 120 ...`) and no
  `Overall` row: with a single component the portfolio boundary is the qualification boundary.
  `scripts/import-ocr-art-2022.mjs` imports those seven rows at 120 marks.
- Art is excluded from the builder's rescale (like OCR History A), so 2022 keeps its published
  120-mark numbers instead of being multiplied up to 200. The table labels the year `2022 out of 120`
  and the header lists the different total, so all four totals (2018, 2019, 2022, 2023-2026) read
  correctly side by side.
- Pages now name a series they cannot show. `seriesGaps()` finds years missing between the first and
  last published series (2020 and 2021 are skipped: those exams were cancelled) and renders them in a
  "Series with no overall boundary" box under the table. Notes live in `src/data/series-notes.json`;
  the Edexcel History page now says why 2022 is absent instead of silently jumping from 2023 to 2019.

**Verified**

- A spec-level sweep of the CSV (every spec code, every June series) now finds no interior hole in the
  GCSE dataset at all: the only two left were OCR Art 2022 and Edexcel History 1HI0 2022.
- `npm run data:build`: 159 subjects, 1,133 subject-series, no warnings; `npm run check` passes
  (322 static pages, sitemap 322 URLs).
- OCR Art & Design: Fine Art now lists 2018-2026 with `2022 out of 120` and a grade 9 boundary of 112
  (published), and Edexcel History shows the 2022 note under its 2026-2018 table.

**Deferred, with the reason**

- Edexcel History 1HI0 June 2022: Pearson's "Grade Boundaries Edexcel GCSE (9-1) June 2022" document
  lists `1HIA` (History A, 132 marks) and `1HIB` (History B, 116 marks) routes and no `1HI0` row at
  all. The addendum/v2 file names Pearson would use for a corrected edition return 404, so no official
  `1HI0` boundary for that series exists to import; the page explains this rather than guessing.

## 2026-11-26 — Full grade-table refresh

**Checked, not assumed**

- Every source document behind the tables was re-downloaded and compared byte for byte with the
  cached copy used to build the data. AQA June 2017-2024 and 2026, OCR June 2018-2026 and Edexcel
  June 2018-2026 are identical to the files the boards serve today (SHA-256 match), so no table is
  built from a superseded edition. AQA's `AQA-GCSE-GDE-BDY-JUN-2025.PDF` URL now returns an HTML
  error page; the 450 KB June 2025 document already in `.cache` is the real one and stays in use.
- The completeness sweep was rerun: 159 subjects, 1,133 subject-series, no interior hole beyond the
  documented Edexcel History 1HI0 June 2022.

**Two real problems found and fixed**

- **Rescaled numbers are gone.** The builder used to multiply a series onto the latest total whenever
  a specification changed total, so AQA History's June 2022 rows (published out of 124) were printed
  as if out of 168 — grade 9 showed 117, a number AQA never published. The multiplication has been
  removed: every series now keeps the total its own document printed and the table labels the year
  (`2022 out of 124`). 32 series are affected, all of them genuine re-totallings: the reduced summer
  2022 papers (AQA History 124, AQA English Literature 130, AQA Art 96, OCR Geography A 167,
  OCR PE 120, OCR English Literature 120, OCR Ancient History 165, Edexcel Geography B 206,
  Edexcel PE 300), OCR History A's move from 160 to 210 marks in 2023, and the 120-mark OCR Art
  portfolio in 2022. `src/data/gcse-meta.json` now records the list under `retotalled`.
- **Edexcel November 2021 removed (25 rows).** Those rows are not qualification boundaries: Edexcel
  Art & Design is 180 marks (108 + 72) yet the November 2021 row was 72 marks with grade 9 at 57
  (79%), i.e. the Component 2 table; Music 80, DT 100 and PE 210 are component totals too, against
  200/200/350 elsewhere. No cached document or importer in the repo produces these rows, so they
  could not be verified and are gone rather than rescaled into numbers nobody published. Edexcel now
  starts in June 2018 with no November 2021 column.

**Verified**

- `npm run data:build`: 159 subjects, 1,133 subject-series, 32 re-totalled series, no warnings.
- `npm run check` passes (valid datasets, 322 pages and sitemap URLs).
- AQA History 2022 now reads 86 for grade 9 with `out of 124`; AQA Art 2022 reads 81 with
  `out of 96`; OCR Geography A 2022 reads 124 with `out of 167`.

## 2026-11-26 — Board index pages, CSV shape guard

**Shipped**

- `/gcse` and `/gcse/<board>` now exist. They were missing: the only way into a subject
  table was the explorer's selects or a search result, and both URLs rendered the client 404.
  `/gcse` lists the three boards with their subject counts and series range; `/gcse/aqa`
  (and Edexcel, OCR) lists every subject with its series count and latest series. Both are
  emitted as static HTML (326 pages, 326 sitemap URLs) and linked from the subject-page
  breadcrumb.
- The four AQA Art 8201 rows whose `Series` cell read `none` are gone. They were duplicates of
  correct rows whose title (`ART & DESIGN (ART,CRAFT & DES)`) contained an unquoted comma: the
  comma shifted every later column, so the tier became `CRAFT & DES)` and the series became
  `none`. The builder skipped them, which is why the data was already right, but the CSV was not.
- `data:verify` now rejects that shape: every row must have the header's field count, a
  `Series` of `June YYYY` or `November YYYY`, and a tier of `none`, `F` or `H`. Verified by
  injecting the bad row again — the audit fails with `bad series "none"` and `bad tier
"CRAFT & DES)"`.

**Verified**

- `npm run data:build`: 159 subjects, 1,133 subject-series, unchanged (the duplicate rows never
  reached the dataset).
- `npm run check` passes: 326 static pages, 326 sitemap URLs, board index and subject tables
  emitted.

## 2026-11-26 — Fixed the freeze when typing into any input

**Symptom.** Typing a mark into the predictor locked the page: the field showed the
first digit and then nothing responded, including clicks. The same happened in the
sign-in form and even on a throwaway page with one controlled <input>.

**Cause.** The app is client-rendered into <div id="root"> (index.html plus
src/client.tsx), but the root route's shellComponent returned a full
<html><head><body> document. React therefore built a second document inside the
body, and the first controlled input update killed the renderer process. Verified by
watching the tab's heartbeat title stop and the renderer processes drop; removing
the shell made the same input update work immediately.

**Fix.** The shell no longer renders a document. The existing document from
index.html is left alone and the route-managed head tags (title, description,
canonical, OG/Twitter) are portalled into the real <head> once mounted, so per-page
metadata still works - checked on the AQA Art subject page: title, description and
canonical all correct and no nested <html>.

Also in this change:

- The predictor's chart no longer uses recharts (a ~500 kB dependency) for what
  is nine bars. Bars are plain divs; the grades are still listed underneath.
- vite dev now ignores editor temp directories (`.xxx.tmpdir/**`), which used
  to crash it with EBUSY on Windows whenever a route file was saved.

**Verified.** On the fixed build, entering 150/240 for AQA GCSE Maths Higher renders
150 / 240 -> grade by series with nine bars and the page stays responsive.

## 2026-11-26 - A-Level past papers for every subject

**What changed.** The A-Level library is live at /courses/a-level, one page per board
and per subject, with direct links to the official question paper, mark scheme and
examiner report for each series. It covers AQA, Edexcel and OCR: 118 subject pages and
7,675 publicly accessible PDFs. Links open the board's own document; we do not copy or
rehost the files.

- AQA: 37 subjects, 1,953 documents, 224 series.
- Edexcel: 47 subjects, 2,559 documents, 303 series. Pearson documents behind a
  teacher sign-in (/secure/) are deliberately excluded so every link is public.
- OCR: 34 subjects, 3,163 documents, 220 series.

Every subject has a build-time static page with its H1, breadcrumb, series tables and
schema.org breadcrumbs, so the content and metadata are present before the client app
mounts. Series are newest first and each row links QP, MS and ER separately; a missing
document shows a dash instead of a substitute link.

Adding the pages exposed a deploy problem: Nitro emitted one `_routes.json` rule per
asset, and the list crossed Cloudflare Pages' 100-rule limit, so `wrangler pages dev`
rejected the build. The emitter now collapses the list to 17 patterns (`/assets/*`,
`/data/*`, the static course trees and the existing singles).

**Verified.** All 118 data routes return JSON; a random sample of 120 official PDFs
returned 200/206. `npm run build` emitted 453 static pages; `node scripts/check-build.mjs`
passed with 453 sitemap URLs. The AQA board page, Edexcel Mathematics page and A-Level
hub were checked at desktop and 390px width.

## 2026-12-22 - Past-paper links and labels refreshed for GCSE and A-Level

**What changed.** Every GCSE and A-Level past-paper page was rebuilt from the
boards' live public pages (AQA, Pearson Edexcel, OCR), so each series lists the
current question papers, mark schemes and examiner reports with one correct
label per paper.

GCSE (`src/data/papers.json`: 122 subjects, 8,800 documents, 3,500 paper
rows in 812 series; latest series November 2025 for AQA and Edexcel,
2025-november for OCR):

- AQA: whole-qualification rows use the code `overall` and the label "Overall".
- OCR: papers group by unit; question-paper rows for extra documents are kept;
  the History B slug is fixed; whole-qualification reports (`J560`, `J560F`,
  `J560H`) show as "Overall" and private AS-only rows stay out. All OCR links
  use lower-case `/images/` because the CDN returns 406 for some upper-case
  paths.
- Edexcel: 47 subjects. Paper codes and labels come from the file code and
  title (short-course rows, 3RB0 2BX/2CX), with the title as fallback. Only
  modern (2017+) catalogue specs are mapped; legacy pre-2017 specs and Edexcel
  Combined Science 1SC0 stay out of the site scope.
- `src/data/missing-paper-resources.json` covers the subjects with no public
  papers (AQA 8520, 8658, 8668, 8698; OCR J276) and stale Edexcel entries are
  removed.
- `PapersSection.tsx`: a series examiner report links to the ER on a row that
  also has a question paper and mark scheme before it falls back to another ER
  row.

A-Level (`scripts/build-alevel-papers.mjs`; 109 subject pages, 8,412
documents):

- AQA: 37 subjects, 1,953 documents (unchanged).
- Edexcel: 38 subjects, 3,314 documents (the last log had 47 subjects, 2,559).
  Letter-suffix papers are included when the title, unit or full code names
  them: History Options 1A-2H, Further Mathematics 3A-4D (labelled "Paper 3A —
  Further Pure Mathematics 1" and so on), Politics 3A/3B, Religious Studies
  4A-4F and Drama 2A/2B. In MFL, files 3A/3B are the teacher-examined and
  visiting-examiner copies of Paper 3, so they merge into Paper 3; this adds
  the 2018 mark schemes and examiner reports and removes the fake "Paper
  3A/3B" rows. Pearson document-type categories match without case. Music
  Technology code 41 maps to 04. 9DT0 shows as Product Design and 9EB0 as
  Economics B. A spec-code parse bug that gave Art & Design and Music extra
  "9996", "9279" and "9276" specifications is fixed. Five junk legacy subjects
  (Applied Business, Applied ICT, Health and Social Care, Law, Travel and
  Tourism) are removed and "Design and Technology: Product Design" merges into
  Product Design. Legacy specifications with numeric codes (the 2006
  Mathematics archive report and the 2010 Applied Art & Design, Media and
  Performing Arts reports) are left out too, so every Edexcel row uses a
  current specification code such as 9MA0. Dead mappings and the Edexcel Law
  banner for removed subjects are deleted. Business 2023 and 2024 question
  papers titled "Question paper and source booklet" are included; only
  standalone source booklets are left out.
- OCR: 34 subjects, 3,145 documents. Legacy MEI units use specification
  `y421` and take the paper code from the `-NN` suffix. Generic "Paper" rows
  reuse the unit name from the same page. All links use lower-case `/images/`.
  The subject archive link uses the page that lists the series; Business,
  Psychology and Sociology pointed at the newer 2026/2027 specification pages,
  which have no series yet, and now point at the current specification pages.

**Note.** No board has published June 2026 papers on its public site (Pearson
keeps them under `/content/dam/secure/`, teacher sign-in only), so the latest
series is June 2025 for A-Level and November 2025 for GCSE. AQA removed the
legacy GCSE French, German and Spanish 8658/8668/8698 pages on 1 December
2026; those subjects show the missing-resource note. 269 Edexcel GCSE links
contain a space in the file name exactly as published; browsers encode them
and they return 200.

**Verified.** A link check of all 17,077 unique URLs (GCSE, A-Level and
missing-resource links) returned 0 failures. Every eligible public Edexcel
QP/MS/ER record in the Pearson cache maps to a row (3,314 of 3,314; 0 missing,
0 extra). `npx tsc --noEmit`, `npx eslint .` and `npx vitest run` (34 tests)
passed. `npm run build` wrote 406 static pages and `npm run check:build`
passed with 406 sitemap URLs. In the browser preview at 127.0.0.1:5000, the
Edexcel Further Mathematics page shows 7 series, 70 papers and 209 PDFs, with
June 2025 at 10 papers including "Paper 3A — Further Pure Mathematics 1", and
the OCR GCSE Mathematics (J560H) page shows 141 OCR documents across 15
series. Signed-in Supabase pages and the PDFs behind the links were not opened
in the browser.

## 2026-12-22 - One-command refresh script for GCSE and A-Level past papers

**What changed.** `scripts/refresh-papers.mjs` (also `npm run papers:refresh`)
repeats the whole past-paper refresh in one command:

1. Fetches the six raw board sources (AQA, OCR and Pearson for GCSE and
   A-Level) in parallel. A scraper failure, a scraper that returns no pages or
   a missing raw output stops the run before any paper data is replaced, and
   removes that scraper's raw file so `--skip-fetch` cannot reuse a partial
   cache.
2. Imports the GCSE datasets and merges them into `src/data/papers.json` and
   `src/data/paper-counts.json`.
3. Rebuilds the A-Level subject files in `public/data/a-level/` and
   `src/data/a-level-papers-index.json`. If a build step fails, or if any
   board loses subjects or documents, the previous data is restored from a
   temporary copy. If the rebuilt GCSE content matches the current files, the
   existing `papers.json` and `paper-counts.json` are kept as they are (the
   OCR scraper writes pages in completion order, so a repeat run can order OCR
   subjects differently).
4. Checks every unique URL in the rebuilt library: question papers, mark
   schemes, examiner reports, subject pages and missing-resource links. PDF
   links must return a PDF (Pearson serves dead PDFs as its 404 page with
   status 200); page links must return HTML and must not land on a 404 page.
   Failures are listed and cause exit code 1.

Options: `--skip-fetch` rebuilds from the raw files in `scripts/.cache`,
`--skip-links` skips the check, `--links-only` checks the current data without
rebuilding, `--allow-loss` accepts a drop in subjects or documents that the
boards intended, and `--help` prints usage.
`src/data/missing-paper-resources.json` is still maintained by hand; the link
check covers its links.

**Verified.** A full `node scripts/refresh-papers.mjs` run fetched all six
sources with 0 failures, kept the GCSE files (122 subjects, 8,800 documents),
rebuilt 109 A-Level subject pages (8,412 documents), and checked 17,221 unique
links (17,062 PDF, 159 page) with 0 failures in 80s. The data files kept their
original SHA-256 hashes, so the paper data is unchanged. `--links-only`
checked the same links without a rebuild, and `--skip-fetch --skip-links`
exited 0. Removing five rows from the cached AQA GCSE raw data made the drop
guard restore the previous data and exit 1; `--allow-loss` accepted the same
drop (8,798 documents) and exited 0. A deliberately missing scraper exited 1
without touching the data or leaving its old raw file behind.

## 2026-12-23 - Paper link completeness fixes and a simpler refresh script

**What changed.** `scripts/refresh-papers.mjs` was reviewed and cut down:
`--links-only` is removed (use `--skip-fetch` to skip fetching, or run the full
command), the option list lives only in `--help`, `readLibrary(true)` takes a
plain flag, and `tidy` uses `replaceAll`. `scripts/import-ocr-papers.mjs` now
sorts its subjects, so the GCSE output no longer depends on the order the OCR
scraper's parallel workers finished; the `sameData`/`keepIfUnchanged`
workaround and its "Kept existing…" message are gone with it. Fetch, build,
snapshot/restore, the drop guard and the link check behave as before.

The link audits found public documents that the importers dropped:

- Edexcel GCSE (`scripts/import-edexcel-papers.mjs`): the 2016 Computer
  Science specification (`gcse16-computerscience`) joins the same catalogue
  subject as 1CP0, which adds the November 2021 1CP1 question papers, mark
  schemes and Paper 2 examiner report. The series filter that required a
  question paper or mark scheme is removed, which brings back the Art & Design
  June 2022 examiner report (`1ad0-01-pef-20220825.pdf`, shown under all six
  art subjects) and the Chief Examiner reports for Mathematics June 2017 and
  June 2018. `PapersSection` already shows report-only series.
- Edexcel A-Level (`scripts/build-alevel-papers.mjs`): Pearson files for
  current specifications do not all follow the `9MA0_01` name. They can join
  code and paper (`9MU01-02`), omit the separator (`9FR003`), use a space
  (`9AD0 02`), use one digit (`9ad0-2`), use the endorsement letter
  (`9bi0-e`), or leave the code to the Unit category (`Paper-2`, `Paper-1`)
  or the title ("Paper 1"). The builder now reads these, and takes the
  document kind from the title when the Document-Type category is missing.
  AS-level files share the `al15-..al18-` tags, so this path accepts a file
  only when it names a 9XXX specification or its title says A Level; AS files
  are still left out. The letter-code check now only applies to option codes
  such as `1A` and `3A`, and code `E` is labelled "Practical endorsement".
  This adds 15 documents: Art & Design Paper 2 question papers for June 2017,
  2018, 2019, November 2021 and June 2023; practical endorsement examiner
  reports for June 2023 and June 2025 (Biology A `9bn0`, Biology B `9bi0`,
  Chemistry `9ch0`, Physics `9ph0`); the French June 2018 Paper 3 question
  paper; and the Music June 2020 Paper 2 composition briefs (a new series).

GCSE grew from 8,800 to 8,813 documents; A-Level grew from 8,412 to 8,427.
The rebuilt A-Level tree differs only in the six Edexcel subject files that
hold the new documents (`art-and-design`, `biology`, `chemistry`, `french`,
`music`, `physics`); the other 103 files are byte-identical.

**Verified.** A full `node scripts/refresh-papers.mjs` run on the final code
fetched all six sources (7s), rebuilt the data and checked 17,244 unique links
(17,085 PDF, 159 page) with 0 failures in 61s, exit 0. Two
`--skip-fetch --skip-links` runs produced byte-identical `papers.json`,
`paper-counts.json` and `a-level-papers-index.json` (OCR subjects are now in
sorted order), and the full run's hashes matched them. A structural diff
against the previous data showed only the 28 added document links (13 GCSE,
15 A-Level), with no removals or changed links elsewhere. `--links-only` now
exits 1 as an unknown option; `--help` lists the remaining options.
`npx tsc --noEmit`, `npx eslint .`, `npx vitest run` (34 tests), `npm run build`
(406 static pages) and `npm run check:build` (406 sitemap URLs) passed. In the
preview, Edexcel GCSE Computer Science (01 & 02) expands November 2021 with
all five 1CP1 links, Edexcel GCSE Fine Art shows the June 2022 report-only
series, and Edexcel A-Level Biology shows the four practical endorsement links.

**Not covered.** Pearson keeps every June 2026 paper behind its secure sign-in
(`/content/dam/secure/...`), so those links are not public. The AQA GCSE
French, German and Spanish (8652/8662/8692) assessment pages still list sample
materials only, and the OCR J276 page lists no rows; Combined Science (AQA
8464/8465, Edexcel 1SC0) is not in the GCSE catalogue and stays outside the
library. `src/data/missing-paper-resources.json` is unchanged. The GCSE paper
table still shows one examiner report in each series header and question
paper/mark scheme rows in the list, so extra report-only rows (for example the
other AQA History option reports or Edexcel whole-course reports) stay in the
data and pass the link check but have no button on the page; that UI behaviour
was not changed.

## 2026-12-23 - Every GCSE examiner report is clickable

**What changed.** On the GCSE paper pages (`src/components/hub/PapersSection.tsx`),
every row in an expanded series now shows an Examiner report button when that
row has a report, and report-only rows are listed too. The series header keeps
its one Examiner report shortcut. Before, only the header report and question
paper/mark scheme rows had buttons, so 305 report links in the data had no
button on the page, including the Edexcel GCSE Mathematics June 2019 Chief
examiner report, the extra AQA History option reports and the per-paper reports
for AQA Geography and Religious Studies. No paper data changed.

**Verified.** `npx tsc --noEmit`, `npx eslint .`, `npx vitest run` (34 tests),
`npm run build` (406 static pages) and `npm run check:build` (406 sitemap URLs)
passed. A model check of the list logic found all 2,937 report links in
`src/data/papers.json` rendered (0 hidden) across 3,510 rows, with no row left
without a link. In the preview at 127.0.0.1:5000, the Edexcel GCSE Mathematics
page lists the June 2019 Chief examiner report and a Question paper, Mark
scheme and Examiner report button on each of Papers 1F-3H; its June 2017 and
June 2018 report-only series list their report row below the "No question paper
or mark scheme" note; and the AQA GCSE History page lists the June 2023 Paper
1A, 1B, 2A and 2B reports as clickable rows and shows report buttons on the
June 2025 paper rows that have them. The rendered layout was not reviewed at
desktop width; console logs showed no errors or warnings.
## 2026-12-23 - Series-header reports open with their own paper; Combined Science papers

**What changed.** On the GCSE paper pages (`src/components/hub/PapersSection.tsx`),
the series-header Examiner report button now opens with the question paper and
mark scheme links from the same paper row as the report. Before, the header
took the question paper and mark scheme from the first paper in the series, so
the AQA History June 2023 header report for Paper 1A opened beside Paper 1AA's
question paper and mark scheme. When the report's own row has no question
paper or mark scheme (56 of the 764 header reports in the GCSE library), those
links are simply absent. The now-unused `docs` override on `DocLink` is
removed. The header row is chosen by `seriesHeaderReport` and the link's
viewer fields (`src`, `doc`, `qp`, `ms`, `er`) are built from that one row by
`docViewerLinks`, both in `src/lib/papers.ts`. A focused test in
`src/lib/papers.test.ts` pins the viewer fields for the AQA History June 2023
Paper 1A report (the report only, never Paper 1AA's question paper or mark
scheme), the June 2025 Paper 1B report (its own question paper, no mark
scheme) and the row-selection fallbacks. No paper data changed for existing
subjects.

Combined Science is now in the GCSE paper library on every board that
publishes it: AQA Combined Science: Trilogy (8464, 8 series, 216 documents)
and Synergy (8465, 8 series, 126), Edexcel Combined Science (1SC0, 6 series,
216) and OCR Combined Science A (Gateway Science) (J250, 8 series, 273) and
Combined Science B (Twenty First Century Science) (J260, 8 series, 177). The
importers add the missing specifications (`scripts/import-aqa-papers.mjs`,
`scripts/import-edexcel-papers.mjs` where 1SC0 shares `gcse16-science` with the
separate sciences, `scripts/import-ocr-papers.mjs`, and the two OCR pages in
`scripts/scrape-ocr-papers.mjs`). OCR writes J250 question-paper units with a
dash (`J250-01`) and mark schemes with a slash (`J250/01`), so the importer
normalises the dash; J260 question-paper labels are title-cased from OCR's
"Combined science" to "Combined Science" so they match the report rows. The
J260 page's legacy A171/A172/A173/A181 rows and blank units are skipped
instead of being retagged to J260.

Combined Science grade boundaries are paired grades (9-9 ... 1-1) and are still
outside the boundary tables, so these subjects have no boundary table,
calculator or explorer entry. `scripts/build-catalog.mjs` adds subjects that
have papers in `src/data/papers.json` but no boundary data to the catalogue,
`scripts/refresh-papers.mjs` runs it after `merge-papers.mjs`, and the Vite
page list adds a hub page but no calculator page for them. `resolveHub` returns
`data: null` for these subjects; the hub route renders a new `PaperOnlyHub`
page with the papers and a note about paired grades, and the calculator route
returns 404. Each board's `papersOnly` list in `gcse-catalog.json` drives the
"Past papers only" / "Past papers · N official docs" labels on the board and
course cards, without pulling the boundary dataset into those list routes; the
static HTML layer has a paper-only subject page, and the "Combined Science is
not included yet" copy in the courses pages and static content now says the
papers are included while paired-grade boundaries are not.

**Verified.** `npx tsc --noEmit`, `npx eslint .`, `npx vitest run` (34 tests),
`npm run build` (411 static pages, 411 sitemap URLs) and `npm run check:build`
passed. In the preview at 127.0.0.1:5000: the AQA History page's June 2023
header report link carries only the examiner report (no qp/ms parameters) and
the viewer shows only the Examiner report; the AQA History June 2025 header
report links its own Paper 1B question paper (that row has QP + ER); the OCR
Combined Science A June 2025 header report opens with its own Paper 1 question
paper, mark scheme and examiner report; the AQA Trilogy, Edexcel 1SC0 and OCR
J250/J260 pages load their paper lists (216, 216, 273, 177 documents); and the
AQA board and courses pages list Combined Science as past papers only. A data
check found 127 GCSE paper subjects, 859 series and 9,821 documents, with no
duplicate row keys and no row without a document. The commit was also checked
on its own in a clean worktree: `npx tsc --noEmit`, `npx vitest run` (20
tests), `npm run build` (449 static pages) and `npm run check:build` (449
sitemap URLs) passed.

Follow-up: `npx vitest run src/lib/papers.test.ts` (5 tests), the full
`npx vitest run` (39 tests in the working tree), `npx tsc --noEmit` and
`npx eslint` on the changed files passed. A link check of all 1,008 unique
Combined Science document URLs (372 question papers, 330 mark schemes, 306
examiner reports: 342 on cdn.sanity.io, 216 on qualifications.pearson.com, 450
on www.ocr.org.uk) returned HTTP 206 with `application/pdf` for every URL, with
no redirects and no broken links.

**Not covered.** Paired-grade Combined Science boundaries, calculator and
explorer comparison are still not implemented. OCR J250 2018, 2020 and 2021
publish question papers only; the legacy 2016-2017 J260 rows are left out; OCR
erratum rows stay as separate question-paper rows as on the other OCR pages.

## 2026-12-24 - Science revision tiers: Foundation, Double Higher and Triple

**What changed.** Science courses in the revision library now use three tiers:
Foundation, Double Higher and Triple. `src/lib/science-tiers.ts` holds the tier
list, detects science courses (not Computer Science), maps old labels
(`Double Foundation` to Foundation, `Higher` to Double Higher, `Triple Higher`
to Triple) and orders paper subgroups. On the public course page, every science
course shows the three tier headings in that order, even before a tier has a
section (the empty tier says "No sections published for this tier yet."). On the
public past-papers page for a science course, each series shows Foundation,
Double Higher and Triple in that order: old subgroup names are renamed, two old
labels for the same tier keep all their rows together, a missing tier gets an
empty subgroup, and other subgroup titles stay after the tiers. A series with no
tier subgroup is left unchanged. In the admin course editor the classification
presets are the three tiers and each existing section has a tier selector that
saves through `upsertSection`. `upsertSection` now only writes the fields an
update supplies, so reordering sections keeps every tier and changing a tier
keeps the section's slug. No database rows were changed.

**Verified.** `npx vitest run src/lib/science-tiers.test.ts`, `npx tsc --noEmit`
and `npx eslint` on the changed files passed. In the preview at 127.0.0.1:5000,
`/courses/physics/` shows the Foundation, Double Higher and Triple headings (the
two existing sections stay under Triple) and `/courses/physics/past-papers/`
shows the three tier headings for June 2024, 2023, 2022 and 2019.

**Not covered.** The admin tier selector was not viewed signed in. The GCSE
science subject pages are covered in the next entry.

## 2026-12-24 - GCSE science subject pages: Foundation, Double Higher and Triple

**What changed.** Every GCSE science subject page now uses the three science
tiers for its grade boundaries and its paper list. `src/lib/science-tiers.ts`
gained the GCSE helpers: separate sciences (Biology, Chemistry, Physics) map
the old `Higher` rows to `Triple`, Combined Science (the double award) maps
`Higher` rows to `Double Higher`, and `Foundation` stays `Foundation`. Old
`?tier=Higher` links still work and open the matching new tier. On a science
hub the tier buttons are Foundation, Double Higher and Triple. A tier with no
  rows shows "No {tier} grade boundaries yet", one line that says why (for
  example, Double Higher is the Combined Science higher tier, or a Higher-only
  OCR page that holds the Triple entry only), and which tiers do have data; the
  mark-to-grade calculator and calculator links are replaced by an empty
  calculator note. Paper series on science pages are grouped
under Foundation, Double Higher and Triple, and a tier with no papers says "No
{tier} papers for this series yet." The Combined Science pages show three tier
cards (Foundation and Double Higher: paired grades are not in the dataset yet;
Triple: Combined Science has no Triple tier) and their papers are grouped the
same way. The science calculator page has the three tier buttons and the same
empty state. Non-science subjects are unchanged. The build-time static HTML
fallback in `scripts/static-content.mjs` uses the same tiers, tier notes and
paper grouping. No boundary data was added or changed.

**Verified.** `npx vitest run src/lib/science-tiers.test.ts` (16 tests),
`npx tsc --noEmit` and `npx eslint` on the new and ported tier files passed;
five files carried over from before this change still carry their existing
lint errors, with no new errors added. A static-page smoke test confirmed the
tier summary and grouped paper lists. In the preview
at 127.0.0.1:5000: `/gcse/aqa/biology/` opens on Triple with Foundation, Double
Higher and Triple buttons; Double Higher shows the empty state and the note
that Foundation and Triple have data; June 2025 papers are grouped Foundation
(2 papers), Double Higher (no papers yet) and Triple (2 papers).
`/gcse/aqa/combined-science-trilogy/` and
`/gcse/edexcel/combined-science-1sc0/` show the three tier boundary cards and
papers grouped Foundation, Double Higher and Triple (Triple says no papers yet).
`/gcse/ocr/biology-a-gateway-science-j247f/` opens on Foundation,
`/gcse/ocr/biology-a-gateway-science-j247h/` opens on Triple,
`/gcse/edexcel/biology-foundation-1f-2f/` splits 1F under Foundation and 1H
under Triple, and the AQA Biology calculator shows the empty state for Double
Higher and the calculator for Triple. `/gcse/aqa/biology/?tier=Higher` opens on
Triple, and `/gcse/aqa/mathematics/` still shows Foundation and Higher. No
console errors.

**Not covered.** The admin course tier selector was not viewed signed in.
Paired-grade Combined Science boundaries (9-9 to 1-1) are still not in the
dataset. Board, explorer, predictor and mock-tracker pickers still read the raw
Foundation/Higher tier names, and index pages still count subjects without
tiers.

## 2026-12-26 - Remove Double Higher from separate GCSE science pages

**What changed.** Separate GCSE science subject pages (Biology, Chemistry and
Physics across AQA, Edexcel and OCR) now show only Foundation and Higher.
`src/lib/science-tiers.ts` gained `SEPARATE_SCIENCE_TIERS`,
`COMBINED_SCIENCE_TIERS` and `scienceTiersFor(subject)`. Separate science
boundaries are re-keyed under Foundation and Higher only, and an OCR
Foundation or Higher entry keeps its single real tier. Old `?tier=Triple` and
`?tier=Double Higher` links for a separate science open Higher. The subject
page, calculator page, tier selector, grade boundary tables and paper list use
the subject's real tiers; the revision library course pages and the build-time
static HTML fallback follow the same rule. Combined Science keeps its double
award tiers (Foundation, Double Higher and Triple) and its paired-grade tables.
No boundary data was changed: the separate science subjects in
`src/data/gcse.json` already carried only Foundation and Higher, and
`src/data/double-award-grades.json` is untouched.

**Verified.** `npm run typecheck`, `npm run lint`, `npm test` (79 tests,
including 23 in `src/lib/science-tiers.test.ts`), `npm run data:verify`,
`npm run build` and `npm run check:build` passed. The built static pages for all
18 separate science subject entries contain no Double Higher or Triple text;
the AQA and Edexcel Combined Science pages keep their paired-grade tables and
tier labels.
