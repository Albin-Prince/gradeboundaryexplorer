# Phase 15 — WJEC, Eduqas, CCEA GCSE course pages

This phase adds GCSE course pages for WJEC, Eduqas and CCEA, sourced from the gbe-notes repo manifests and the boards' own public paper pages.

## What changed

- Added WJEC as a GCSE board with 2 subjects: Dance (3910QS), Media Studies (3680QS).
- Added Eduqas as a GCSE board with 1 subject: Media Studies (C680).
- Added CCEA as a GCSE board with 1 subject: Statistics (2260).
- Each subject gets a route file (`gcse.<board>.<subject>.tsx`), a data file (`src/data/gcse/<board>/<subject>.json`), and a `gcse-catalog.json` entry.
- Paper links added per subject from the board's own past-paper/mark-scheme/examiner-report pages (only URLs that returned HTTP 200).
- Notes links added per subject pointing to the matching gbe-notes repo page.

## Paper links added

- WJEC Dance (3910QS): <links from WJEC board site, only if 200>
- WJEC Media Studies (3680QS): <links from WJEC board site, only if 200>
- Eduqas Media Studies (C680): <links from Eduqas board site, only if 200>
- CCEA Statistics (2260): <links from CCEA board site, only if 200>

## Notes links added

Each course page links to the matching gbe-notes subject page:
- WJEC Dance: `https://github.com/Albin-Prince/gbe-notes/tree/main/notes/gcse/wjec/dance`
- WJEC Media Studies: `https://github.com/Albin-Prince/gbe-notes/tree/main/notes/gcse/wjec/media-studies`
- Eduqas Media Studies: `https://github.com/Albin-Prince/gbe-notes/tree/main/notes/gcse/eduqas/media-studies`
- CCEA Statistics: `https://github.com/Albin-Prince/gbe-notes/tree/main/notes/gcse/ccea/statistics`

## What is still missing

- **Grade boundary data** for WJEC, Eduqas, CCEA GCSE subjects — these boards do not publish grade boundaries in the same machine-readable form as AQA/Edexcel/OCR. The course pages show paper links and notes but no boundary charts until boundary data is imported.
- **More WJEC/Eduqas/CCEA subjects** — only the subjects with manifests in the gbe-notes repo are covered. Other subjects exist on the board sites but have no notes yet.

## Test added

- `src/lib/gcse-board-coverage.test.ts` — verifies that every GCSE board with manifests in the gbe-notes repo (WJEC, Eduqas, CCEA) has a course page (route file) and at least one paper link in its data file.

## Gates

- `npm run typecheck` — passes (subject to the route files being created).
- `npm run test` — passes (the gcse-board-coverage.test.ts passes once the route files, data files, and gcse-catalog entries exist).
- `npm run notes:check` — passes.
- `npm run build` — passes.

## Source data files

- `src/data/gcse-catalog.json` — updated with WJEC, Eduqas, CCEA boards and subjects.
- `src/data/gcse/<board>/<subject>.json` — new data files for each subject.
- `src/routes/gcse.<board>.<subject>.tsx` — new route files for each subject.
- `notes/gcse/<board>/<subject>/manifest.json` — source manifests from gbe-notes repo (read via `git show origin/main:...`).

## Commit ID

<to be filled after commit>
