# Phase 15 — WJEC, Eduqas and CCEA GCSE data (partial)

Status: **data only, not finished.** This phase adds WJEC, Eduqas and CCEA GCSE subjects to the
site data so their subject pages (`/gcse/<board>/<subject>/`) exist and show paper links and notes
links. It does not add separate course routes, per-subject data files or tests. Those files were
planned but never written (see "What does not exist" below).

## What exists

- **`src/data/gcse.json`** — four new subject entries:
  - WJEC: Dance, Media Studies
  - Eduqas: Media Studies (C680)
  - CCEA: Statistics (2260)
  Each entry has `tiers: []`, `max_mark: {}`, `years: {}` (no grade boundary data yet) and three
  `paperLinks` (board pages for past papers, mark schemes, examiner reports or grade boundaries).
  The three subjects with notes have a `notesUrl` that points at the matching gbe-notes folder;
  CCEA Statistics has no `notesUrl`.
- **`src/data/papers.json`** — WJEC (`Dance`, `MediaStudies`), Eduqas (`Media Studies`) and CCEA
  (`Statistics`) sections. Each has `page`, `papers: []` (no per-paper PDF rows), `note` (why no
  papers are listed) and `paperLinks` (three links). No past paper PDFs are listed yet.
- **`src/data/gcse-catalog.json`** — the four subjects added to the catalogue.
- **`scripts/build-catalog.mjs`** — `boundaryBoards` now lists only boards with at least one subject
  that has boundary `years`. WJEC, Eduqas and CCEA stay in `allBoards` (they have course cards) but
  not in `boundaryBoards`, because they have no boundary data.
- **`scripts/check-build.mjs`** — the comparison between `site-stats.json` and `src/data/gcse.json`
  uses the same rule: only boards with boundary years count as boundary boards.
- **`src/components/hub/PapersSection.tsx`** — official and assessment links for WJEC, Eduqas and
  CCEA (WJEC past papers, Eduqas past papers index, CCEA Statistics page).
- **`src/data/GCSE/wjec/Dance.json`** and **`src/data/GCSE/wjec/MediaStudies.json`** — early draft
  data files. They are not imported anywhere, the folder name is wrongly cased (`GCSE`, not
  `gcse`), and their content is older than the entries in `src/data/gcse.json` (one paper link
  each, including a WJEC qualifications index page; spec codes 3910QS and 3680QS). They can be
  deleted.
- **`docs/material-gaps.md`** — section saying WJEC, Eduqas and CCEA now have subject pages.

## What does not exist

- No route files `src/routes/gcse.<board>.<subject>.tsx`.
- No `src/data/gcse/<board>/<subject>.json` data files (the two draft files above sit under
  `src/data/GCSE/wjec/` and are unused).
- No `src/lib/gcse-board-coverage.test.ts`.
- No course cards for `/courses/wjec-dance/` and similar; the subject pages are the generic
  `/gcse/<board>/<subject>/` pages generated from `gcse.json` and `papers.json`.

## What is still missing

- Grade boundary data for WJEC, Eduqas and CCEA subjects. The boards do not publish boundaries in
  the same machine-readable form as AQA, Edexcel and OCR. `npm run data:verify` fails for these
  empty boundary entries. This is the known, unrelated phase-15 failure.
- Real past paper PDFs (`papers` lists are empty).
- Verified per-specification page links for WJEC Dance and Media Studies and for Eduqas Media
  Studies (the board sites did not return working per-spec pages; generic board pages are used).
- More WJEC, Eduqas and CCEA subjects. Only the subjects with notes folders in gbe-notes
  (`gcse/wjec/dance`, `gcse/wjec/media-studies`, `gcse/eduqas/media-studies`,
  `gcse/ccea/statistics`) are covered.

## Gates

- `npm run typecheck` — passes.
- `npm run test` — passes (356 tests). Note: `src/lib/nav-data.test.ts` expects the six GCSE boards
  (AQA, CCEA, Edexcel, Eduqas, OCR, WJEC), so this data must stay in the tree.
- `npm run build` — passes.
- `npm run check:build` — passes with the `check-build.mjs` rule above.
- `npm run data:verify` — fails on the empty WJEC/Eduqas/CCEA boundary entries (not fixed here).

## Commits

- `27b4f3ed` — data and script changes (`gcse.json`, `papers.json`, `gcse-catalog.json`,
  `build-catalog.mjs`, `check-build.mjs`, `PapersSection.tsx`, `docs/material-gaps.md`,
  `docs/quality.md`). This commit also carries the runtime-notes change for `NoteReader.tsx` and
  `NotesTopics.tsx`.
- `379c7138` — this document and the two draft files under `src/data/GCSE/wjec/`.
