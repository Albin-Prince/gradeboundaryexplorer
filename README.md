# Grade Boundary Explorer

UK exam grade-boundary explorer, mock tracker, and next-series boundary predictor for GCSE and A-Level students. Live at [gradeboundaryexplorer.pages.dev](https://gradeboundaryexplorer.pages.dev).

Planning: [`plan.md`](plan.md) — free student hub strategy plus the phase-by-phase delivery plan (canonical copies in `docs/`).

## Stack

- [TanStack Start](https://tanstack.com/start) (React 19) + Vite 7
- Tailwind CSS v4 + shadcn/Radix UI primitives
- Supabase (Auth, Postgres with RLS, Storage)
- Nitro → Cloudflare Pages
- TanStack Router (file-based), TanStack Query, Zod, Recharts

### Rendering and deployment

`npm run build` emits a static, crawlable HTML document for every public route (415 at the time of writing) through `scripts/emit-static-html.mjs`, then hydrates it with the client bundle. The Cloudflare Pages worker answers `/_serverFn/*` and any unmatched route; data and privileged operations run as server functions on that worker.

Server functions live under `/_serverFn/*`. Because the app is client-rendered, Nitro would otherwise answer that namespace with the static `index.html` renderer; `src/lib/server-fn-handler.ts` routes it to the TanStack Start server entry instead (wired in `vite.config.ts`). If auth, courses, or admin calls return HTML instead of JSON, check that route first.

`npm run build` produces `dist/_worker.js`, hashed client chunks in `dist/assets`, per-route HTML, and the sitemap. `npm run check:build` verifies the worker, client bundle, robots file, and every sitemap URL.

### Cloudflare Pages project settings

| Setting                | Value                                     |
| ---------------------- | ----------------------------------------- |
| Build command          | `npm run build`                           |
| Build output directory | `dist`                                    |
| Node version           | 22 (`NODE_VERSION`)                       |
| Compatibility flag     | `nodejs_compat` (Settings → Runtime)      |
| Canonical domain       | `https://gradeboundaryexplorer.pages.dev` |

The canonical host is defined once in `site.config.js`; `vite.config.ts`, static metadata, the sitemap, robots file, and build assertions all import it.

The two `VITE_*` variables are public and are inlined into the browser bundle **at build time**, so they must be set for both Production and Preview. A build without them throws `Missing Supabase environment variable(s)` as soon as a page loads, which looks like a blank site.

The `SUPABASE_*` variables are read by the worker at runtime. `nodejs_compat` exposes them as `process.env` bindings; the repo has no root `wrangler.toml`, so that flag is set in the Pages project, not in this repository. The public pages (`/`, `/explorer`, `/predictor`) only need the build-time pair: the worker serves the shell and the browser renders them, so a runtime misconfiguration cannot blank them.

## Public roadmap

`/roadmap/` groups revision-notes work into five stops after the ten earlier non-notes stops (`0.1`–`0.10`): `0.11` GCSE Core notes, `0.12` GCSE Languages notes, `0.13` GCSE Humanities notes (History, Geography, Religious Studies, Sociology, Business and Media Studies), `0.14` GCSE Extras notes and `0.15` A-level notes (the current point: AQA A-Level Mathematics, Biology, Chemistry and Physics plus Edexcel A-Level Mathematics). Each notes stop opens to its subject sets, and each subject opens to its boards and notes. A-level notes use manifest v2 with chapters and expandable topics. `src/data/roadmap.json` is the source of truth; the data shape, group membership and numbering rules are in [`docs/roadmap.md`](docs/roadmap.md).

## Project structure

```
src/
  routes/          File-based TanStack Start routes (/, /explorer, /predictor, /courses, /p/$slug, /auth, /admin, ...)
  lib/*.functions.ts  Server functions (createServerFn) — courses, pages, mocks, admin, analytics
  lib/grade-utils.ts  Grade-boundary dataset access, gradeForMark and next-series projection
  data/            gcse.json, a-level.json, gcse-meta.json (generated — do not hand-edit)
  components/      UI + page components
  integrations/supabase/  Supabase clients (browser, server, service-role)
supabase/          schema.sql + migrations
data/              grade-boundaries-gcse.csv and grade-boundaries-alevel.csv (verified sources)
scripts/           import-boundaries.mjs, import-a-level.mjs, audit-grade-boundaries.mjs
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:5000
npm run build      # Cloudflare Pages (nitro) build + static pages
npm run preview
npm run typecheck  # tsc --noEmit
npm test           # Vitest unit tests
npm run lint
npm run format
npm run data:build     # regenerate src/data/*.json from the boundary CSVs
npm run papers:refresh # rebuild all GCSE and A-Level paper links, then check them
npm run data:verify    # validate every dataset (ordering, ranges, coverage)
npm run check:build    # verify the built worker, assets, robots and sitemap
```

### Environment variables (required)

Copy `.env.example` to `.env`:

```
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<public anon key>
SUPABASE_URL=https://<project>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<public anon key>
SUPABASE_SERVICE_ROLE_KEY=<service role key — server only>
```

Without these, the Supabase client throws on load. The app will not run without a Supabase project.

## Data provenance

**GCSE (AQA, Edexcel, OCR)** — `src/data/gcse.json` is generated by `scripts/import-boundaries.mjs` from `data/grade-boundaries-gcse.csv`, which is parsed from the official grade-boundary PDFs for the June series (2017–2019 and 2022–2026) plus 68 November resit rows. Coverage: 3,475 rows over 1,081 subject-series (140 subjects) for three boards. AQA June 2018–2026 are rebuilt from the PDF's own column layout (code, title, max mark, one column per grade) instead of glued text lines, which restored whole subjects and options the old line parser dropped (Food Preparation, Media Studies 2025, Urdu/Chinese/Italian Higher, 146 AQA History option rows, RS A/B and Short Course options). Edexcel June 2018 comes from the archived 9-1 archive file (170 rows over 19 subjects).

The CSV keeps an explicit `Option` column (AQA "OPTION BB", "HISTORY AA"; Edexcel History and RS paper routes such as "1A 2C 3A"; Edexcel Design & Technology routes such as "01 03"). Edexcel History 2022 `1HIA`/`1HIB` rows are folded into History (`1HI0`) as routes prefixed with the specification code, and duplicate OCR Latin/Greek `J282F`/`J282H`/`J292F`/`J292H` rows are removed. Options used to be re-parsed out of the row title, which made two published routes of one specification look like duplicate rows. `scripts/lib/option.mjs` is the single parser used by the importers, the builder and the audit.

Rules the importer enforces (each one fixed a shipped bug):

- boundaries are aligned to the tier — a Foundation row only carries grades 5–1, so it is never zipped blindly onto 9–1;
- rows are grouped per specification code, so specs that share a display name (Geography A/B, Art endorsements) cannot overwrite each other;
- one specification always gets one display name: rows that leaked a "(Continued)" page header or a stray route prefix are renamed to the name recorded for the same code, so a subject page cannot split in two;
- complementary OCR "option components" rows (one covering 9–3, another 5–1) are merged per grade;
- every labelled route stays under one subject: `options` stores each published route (History, RE, Edexcel MFL variants, option rows and paper combinations), the default table is a published route near the middle of the range, and the subject, explorer and calculator pages offer a route picker. The audit rejects two different boundary rows for the same specification, series, tier and option, checks that one subject/option key never mixes two specification codes, and checks every route ladder is descending and within its max mark (using `year_max` for reduced-total series);
- legacy series published on a different total (AQA Art 2018 uses a 480-mark total where later series use 96) are rescaled to the latest total;
- every row is validated as descending and within its max mark;
- thin-coverage warnings are suppressed only when a sibling specification with the same base name covers the surrounding series (rollovers such as AQA Computer Science 8520/8525 and French 8658/8652, Edexcel 1FR0/1FR1 and OCR J276/J277).

Combined Science (AQA 8464/8465, Edexcel 1SC0, OCR J250/J260) is a double award: every board publishes paired grades (9-9 … 1-1) that the nine-column, single-grade schema cannot hold. Instead of flattening them into a wrong ladder, the official paired-grade tables are stored separately in `src/data/double-award-grades.json` (5 subjects, Foundation and Higher, 2018–2026, 70 tier-series ladders, 740 thresholds) and shown on each paper-only subject page by `src/components/hub/DoubleAwardBoundaries.tsx`. A paired-grade mark-to-grade calculator is not offered: one raw mark maps to a two-grade outcome, so the single-grade calculator and trend schema do not apply. The official past papers, mark schemes and examiner reports stay in the paper library and catalogue (`scripts/build-catalog.mjs`); `npm run data:verify` validates every paired subject, tier, year, grade key, ladder order and max mark.

### Paper coverage and exceptions

Past papers, mark schemes and examiner reports are rebuilt from the boards' official public pages with `npm run papers:refresh`. `src/data/paper-exceptions.json` records every deliberate exception with a reason and note: boundary-only subjects with no public paper page (retired qualifications, replacement specifications, first examination in 2026, and non-exam assessment subjects), the five Combined Science paper-only subjects, narrow rules for board non-publication, out-of-scope legacy series, and non-paper rows (such as chief examiner reports or duplicate copies).

`npm run data:verify` joins the boundary and paper datasets. It fails when a subject or tier lacks grade boundaries (Foundation 5-1, Higher 9-4 plus any contiguous lower grades, Overall 9-1 or A-Level A*-E), when any paper row lacks a question paper, mark scheme or examiner report without a matching documented exception, when a core exam component from recent series is missing in an older boundary series, when a boundary series/tier has no matching June paper series or a June paper tier has no boundary, or when an exception does not match the datasets. June 2026 papers are not public yet; legacy and secure-only series are recorded as not published by the board. The latest per-subject table, component gaps and exception summary are in [`docs/coverage-report.md`](docs/coverage-report.md); every remaining gap is listed individually in [`docs/remaining-gaps.csv`](docs/remaining-gaps.csv).

**A-Level (AQA, Edexcel, OCR)** — `src/data/a-level.json` is generated by `scripts/import-a-level.mjs` from `data/grade-boundaries-alevel.csv`, parsed from the boards' official grade-boundary PDFs for June 2019 and 2022–2026 (see `scripts/lib/alevel-pdf.mjs`). Coverage: 117 subject entries (AQA 38, Edexcel 44, OCR 35), 396 published routes and 682 subject-series. Routes such as AQA History/RS/Art/MFL/C#–VB.NET options, Edexcel History/Further Maths/Politics/RS paper combinations and OCR History A/Classical Civilisation/D&T options are stored under `options` and are selectable in the explorer and calculator. A route's per-series total is kept in `option.year_max` when a board marks one series out of a different total (AQA Art & Design 2022 is out of 96), and the explorer and calculator convert reduced-total series to the common total before comparing years or projecting. Eight legacy Edexcel UMS-only subjects begin in 2022, five small-entry AQA languages begin in 2022, OCR Art and Design has no published 2022 overall boundary because that sheet lists only component rows, and OCR Law 2019 is the legacy H415 specification, kept separate from H418 (2022–2026). Each row in the CSV records the source PDF URL.

No WJEC, Eduqas, CCEA, IGCSE or AS-level data is bundled. The next-series figures are least-squares projections from three or more published series — they are estimates, not official boundaries. The projection year is derived from the newest series in the data rather than hard-coded.

## Testing and CI

`npm test` covers grade lookup, projection guards, boundary ordering across every published series, the canonical host, and auth return-path validation. `.github/workflows/ci.yml` runs typecheck, tests, data verification, build, and built-output checks on every push and pull request.

## Admin

Admin/owner roles are managed in Supabase (`user_roles`, `app_owners`). There is no self-serve admin sign-up — an account must be granted the role directly in the database.

## License

MIT — educational reference only, not affiliated with any exam board.
