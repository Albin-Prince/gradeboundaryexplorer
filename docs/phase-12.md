# Phase 12: code health and verification tooling

## Formatting baseline

The repository-wide Prettier pass is isolated in its own commit ("Format code, scripts and docs with Prettier"). It formats source code, scripts and docs only and changes no behaviour, so later behaviour commits stay readable. `.prettierignore` excludes `notes`, `public/data`, `src/data`, `data/legacy` and the archive JSON files in `scripts/` so notes, boundary data, timetable data and other chats' datasets keep clean diffs. Exam timetable source files are left out of the pass.

## Legacy pages and redirects

The duplicate `/mocks` and `/planner` pages are removed from the static build, sitemap and duplicate page components:

- `/mocks` and `/planner` are no longer emitted by `vite.config.ts` or `scripts/static-content.mjs`.
- The worker returns a `308` redirect for `GET`/`HEAD` requests to `/mocks`, `/mocks/`, `/planner` and `/planner/`:
  - `/mocks` → `/study-tools/mock-tracker/`
  - `/planner` → `/study-tools/revision-planner/`
  - Query strings are preserved (for example `/mocks?year=2026`).
- `scripts/route-rules.mjs` routes those legacy paths to the worker (`/mocks`, `/mocks/*`, `/planner`, `/planner/*`); `_routes.json` now has 21 flat rules (limit 25).
- Internal links in the shared header/footer, account sidebar, user menu, terms continuation, study-tools hub, static fallback pages and home page point at the study-tools URLs.
- The sitemap now has 8,568 URLs (8,570 minus the two removed legacy pages). `scripts/check-build.mjs` verifies that the old static files are absent, the legacy paths route to the worker, and the sitemap matches the emitted static pages.

## Committed check scripts

The Phase 11 closing scripts moved from gitignored `.cache/` into `scripts/`:

| Script                            | Purpose                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/a11y-audit.mjs`          | axe-core audit of 11 page types at 390 and 1280 px in light and dark colour schemes, plus onboarding dialog and keyboard-focus checks |
| `scripts/check-live.mjs`          | 20 live page loads and four Tab passes on home and a note page                                                                        |
| `scripts/check-lighthouse.mjs`    | Lighthouse 12.8.2 accessibility runs on 11 page types                                                                                 |
| `scripts/check-sitemap-live.mjs`  | Live sitemap, robots and 100-URL sample check                                                                                         |
| `scripts/capture-screenshots.mjs` | 390×844 and 1280×900 live screenshots                                                                                                 |
| `scripts/audit-metadata.mjs`      | Built-HTML metadata, canonical, social-card and JSON-LD audit                                                                         |

Usage from the repository root:

```bash
node scripts/check-live.mjs https://gradeboundaryexplorer.pages.dev
node scripts/check-lighthouse.mjs https://gradeboundaryexplorer.pages.dev
node scripts/check-sitemap-live.mjs https://gradeboundaryexplorer.pages.dev
node scripts/capture-screenshots.mjs https://gradeboundaryexplorer.pages.dev
node scripts/a11y-audit.mjs --base https://gradeboundaryexplorer.pages.dev
```

Reports and screenshots still write to gitignored `.cache/` folders (`live/`, `lighthouse/`, `final-shots/`). No note files or notes CDN state are involved in these checks.

## Student tools

- **Explorer, grade calculator and "What mark do I need?"** share one answer card (`src/components/study-tools/GradeTargetAnswer.tsx` and `src/lib/grade-answer.ts`). It states the target mark, the percentage of the whole qualification, the paper/series line, and the distance from an entered mock mark in marks and percentage points (in a polite live region). Explorer and the calculator start with a guided "Start here" blank state and quick-start buttons. Explorer's historical boundaries table is a labelled, keyboard-scrollable region, and selects are at least 44 px tall on phones.
- **Mock tracker** shows a trend line (with legend and an accessible data table), an "Estimated real grade" card with marks and percentage gaps and a next-grade step, weak topics from your own mock results (with an academic-year filter), and an "Export all mocks (CSV)" button. The academic-year filter falls back to All years when the selected year no longer has any results (for example after deleting its last mock), and the empty state names the year. Chart dates show day and month, adding a short year when a chart spans years. Guest mode keeps results in this browser; signed-in mode saves them to Supabase.
- **Revision planner** opens on a focused week view with Previous/Next, a week picker and "Show all weeks". "Print plan" uses scoped print rules (body class `planner-print-page`) and "Download plan" saves a CSV. When mock results exist (guest device or signed-in account), the weakest topics appear first and are labelled "Weak topic" with a Practise link.
- **Home** shows a compact "Start here · 6 weeks to go?" box under the main heading: 1 Pick board & subject (Explorer, which covers GCSE and A-Level), 2 Check boundaries (Grade boundary lookup), 3 Open past papers (Courses), 4 Revise with notes (Study notes). All four links fit above the fold on a 390×844 phone.

## Verification notes

- Local browser checks cover 11 qualification/board/tier combinations at 390×844 and 1280×900 in Explorer and the grade calculator: no sideways scroll, target answer and paper line present, target-grade change and mock-mark gap working, keyboard focus rings, and no serious or critical axe violations on the changed pages.
- Guest mock tracker and planner checks cover the UI add flow, trend, estimate, weak topics, academic-year filter, CSV downloads, week navigation, Show all weeks, print media layout and the print call. A browser check also deletes the only mock in the selected academic year and confirms the tracker falls back to All years with the remaining mock still shown; `resolveYearFilter` has a unit test.
- Print media was checked on the revision planner and on a note page: the planner prints only the plan (site header, controls and footer hidden), while note pages keep their note-only mask. The note print mask is scoped with `:where(body:has(.note-article)) *` so it hides content only on pages that contain a note article and no longer blanks other pages such as the planner.
- The Phase 12 files pass Prettier and ESLint (warnings only). The formatting commit excludes notes, boundary and timetable data, legacy data archives and archive JSON via `.prettierignore`; the timetable page source stays untouched by the formatting commit.
- Signed-in checks ran with a temporary Supabase user created for the test and deleted afterwards, including cleanup of its profile, pinned subject and mock rows. The account saved three mocks, reloaded them from the server, exported CSV, and the planner used those weak topics and synced its subject.
- The linked Supabase project's `public.profiles` table does not yet include `terms_accepted_at` or `terms_version`, so the terms gate stays in its documented fail-open mode until `supabase/migrations/20261127000000_harden_accounts.sql` is applied there.
