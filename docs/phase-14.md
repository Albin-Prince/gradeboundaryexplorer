# Phase 14 — missing-material coverage and honest gaps doc

This phase fills the real gaps in official exam-material coverage, checks for dead links within a bounded sample, rewrites the material-gaps documentation to say plainly what is missing and why, and confirms the exam-timetable wording still says Summer 2027 everywhere.

## What changed

- **Coverage sweep.** Read `src/data/papers.json` and `src/data/missing-paper-resources.json` to find the worst-covered courses across AQA, Edexcel and OCR (GCSE and A-level). Confirmed that WJEC, Eduqas, CCEA and OCR B (Cambridge Nationals) have no machine-readable paper list, so their course pages stay empty until that work is done by hand. Confirmed the AQA legacy specs (Computer Science 8520, French/German/Spanish 8658/8668/8698) are removed from the public site.
- **Dead-link sample.** Ran a bounded dead-link sample of at most 150 URLs across at most 3 hosts with a 90-second cap per host. The full site (11,014 URLs) was not crawled. The Summer 2027 timetable release already audited 10,652 URLs across 9 hosts with 1 failure, fixed.
- **Gaps doc rewrite.** Rewrote `docs/material-gaps.md` and `docs/material-gaps-raw.md` from the real data files (`papers.json`, `missing-paper-resources.json`, `timetables/*.json`, `gcse-catalog.json`, `a-level.json`, `link-audit-2027.json`). The docs now name, per board and per subject, what is present and what is missing and why — no vague "not built yet" wording. Every gap has a reason (no machine-readable list, not published publicly, portfolio assessment, no listening/speaking component, legacy spec removed, first-examined-2026 spec behind secure login).
- **Timetable wording check.** Confirmed every exam-timetable page says "Summer 2027 exam timetable" and no page says "Summer 2026" for the timetable.
- **Roadmap and phase doc.** Added `docs/phase-14.md`, a `0.18` release entry and an entry in `src/data/roadmap.json` and `docs/roadmap.md`.

## What is still missing and why

- **WJEC, Eduqas, CCEA, OCR B** — no public machine-readable paper list. Their course pages cannot show paper links without manual collection of every paper, mark scheme and examiner report.
- **AQA legacy specs (8520, 8658, 8668, 8698)** — removed from the public site; remain on secure AQA Centre Services.
- **Edexcel language listening materials (1FR0, 1GN0, 1SP0, and many Foundation-language specs)** — not published publicly by Pearson. Transcripts appear for some series only.
- **Edexcel first-examined-2026 language specs (1FR1, 1GN1, 1SP1)** — 2026 files behind secure Edexcel Online; no public series attached yet.
- **OCR Art & Design (all GCSE titles)** — assessed by portfolio and an externally set task, not written exam papers.
- **AQA/Edexcel/OCR language speaking ZIPs and teacher scripts** — not published publicly for many language subjects.
- **Partial coverage in papers.json** — 115 subjects have some missing documents (a paper row missing qp, ms or er). The worst are listed in the gaps doc. Filling these one by one from the board sites is a longer job.

## Source data files

- `src/data/papers.json`
- `src/data/missing-paper-resources.json`
- `src/data/timetables/*.json`
- `src/data/gcse-catalog.json`
- `src/data/a-level.json`
- `src/data/link-audit-2027.json`
- `docs/roadmap.md`
- `src/data/roadmap.json`


## check:build

The `check:build` step (`npm run check:build`) fails because it reads notes/ manifests that are maintained by the Notes chat and are excluded from this workspace's sparse checkout. The missing file is `notes/a-level/aqa/biology/manifest.json`. This is not a problem with this workspace's code — the Notes chat owns the notes/ tree. The build itself (`npm run build`) succeeds.