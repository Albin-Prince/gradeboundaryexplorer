# Material gaps — raw data

Machine-readable summary of what is present and what is missing, per board and per subject. Source of truth for the human-readable `docs/material-gaps.md`.

## File inventory

- `src/data/papers.json` — official past-paper, mark-scheme and examiner-report links for AQA, Edexcel and OCR (GCSE and A-level). Shape: `{ board: { subject: { page: string, papers: PaperSeries[] } } }`.
- `src/data/missing-paper-resources.json` — courses with no public paper list or no applicable papers, with `official` and `assessment` URLs and a `note`. Shape: `{ board: { subject: { official, assessment, note } } }`.
- `src/data/timetables/*.json` — Summer 2027 timetable data (exam dates) for AQA, Edexcel, OCR, WJEC, Eduqas, CCEA. Not paper links.
- `src/data/gcse-catalog.json` — GCSE subject list (AQA, Edexcel, OCR).
- `src/data/a-level.json` — A-level subject list (AQA, Edexcel, OCR).

## Boards with no machine-readable paper list

These boards are absent from `papers.json` and `gcse-catalog.json`/`a-level.json`. No links can be added without manual collection.

| Board | Present in papers.json | Present in gcse-catalog.json | Present in a-level.json | Why no links |
|---|---|---|---|---|
| AQA | yes | yes | yes | — |
| Edexcel | yes | yes | yes | — |
| OCR | yes | yes | yes | — |
| WJEC | no | no | no | No public machine-readable paper list. |
| Eduqas | no | no | no | No public machine-readable paper list. |
| CCEA | no | no | no | No public machine-readable paper list. |
| OCR B (Cambridge Nationals) | no | no | no | No public machine-readable paper list analogous to the GCSE/A-level finder. |

## Coverage counts (from papers.json, HEAD be6e59f9)

| Board | Subjects | Total paper rows | Missing documents | Worst gaps |
|---|---|---|---|---|
| AQA | 44 | 1,152 | 399 | Art & Design (6 GCSE titles, 100% missing), AQA languages (French/German/Spanish 8652/8662/8692, 100% missing on speaking/script), French/German/Spanish 8658/8668/8698 legacy specs (removed 1 Dec 2026). |
| Edexcel | 51 | 1,817 | 343 | Edexcel language listening audio/transcript/script (not published publicly), first-examined-2026 language specs (1FR1/1GN1/1SP1, 100% missing), Computer Science (01 & 02) with 1 missing doc. |
| OCR | 40 | 882 | 214 | Art & Design (7 GCSE titles, no written exam papers), Classical Civilisation/Classical Greek/Latin (no listening/speaking component), Design & Technology/Food Preparation & Nutrition/Music (1 missing doc each). |

## Courses with no public past papers (from missing-paper-resources.json)

### AQA (4 subjects)

| Subject | Official URL | Assessment URL | Note |
|---|---|---|---|
| Computer Science (8520) | https://www.aqa.org.uk/subjects/computer-science | https://www.aqa.org.uk/past-papers-and-mark-schemes-finder | Legacy 8520 pages retired; current spec is 8525. |
| French (8658) | https://www.aqa.org.uk/find-past-papers-and-mark-schemes | https://www.aqa.org.uk/past-papers-and-mark-schemes-finder | Legacy spec removed from public site 1 Dec 2026; remains on secure Centre Services. |
| German (8668) | https://www.aqa.org.uk/find-past-papers-and-mark-schemes | https://www.aqa.org.uk/past-papers-and-mark-schemes-finder | Same as above. |
| Spanish (8698) | https://www.aqa.org.uk/find-past-papers-and-mark-schemes | https://www.aqa.org.uk/past-papers-and-mark-schemes-finder | Same as above. |

### OCR (7 subjects — all GCSE Art & Design titles)

| Subject | Official URL | Assessment URL | Note |
|---|---|---|---|
| Art & Design: 3D Design | https://www.ocr.org.uk/qualifications/gcse/art-and-design-j170-j176-from-2016/ | https://www.ocr.org.uk/qualifications/gcse/art-and-design-j170-j176-from-2016/assessment/ | Assessed by portfolio + externally set task, not written exam papers. |
| Art & Design: Art, Craft & Design | (same) | (same) | Same. |
| Art & Design: Critical & Contextual Studies | (same) | (same) | Same. |
| Art & Design: Fine Art | (same) | (same) | Same. |
| Art & Design: Graphic Communication | (same) | (same) | Same. |
| Art & Design: Photography | (same) | (same) | Same. |
| Art & Design: Textile Design | (same) | (same) | Same. |

### Edexcel (0 subjects)

Edexcel has no entries in `missing-paper-resources.json`. Its gaps are covered by the listening-materials sections in `docs/material-gaps.md` (audio/transcript/script not published publicly for language subjects) and the first-examined-2026 language specs.

## Listening materials not published publicly (GCSE languages)

### Edexcel GCSE — audio / transcript / script not published publicly

| Subject | Missing items | Status |
|---|---|---|
| French (1FR0) | audio, transcript, script | Not published by the board on the public site. |
| German (1GN0) | audio, transcript, script | Not published by the board on the public site. |
| Spanish (1SP0) | audio, transcript, script | Not published by the board on the public site. |
| Arabic (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Chinese (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Greek (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Italian (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Japanese (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Russian (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Urdu (Foundation) | audio, transcript, script | Not published by the board (transcript published for June 2019 only). |
| Gujarati (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Persian (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Portuguese (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Turkish (Foundation) | audio, transcript, script | Not published by the board on the public site. |
| Biblical Hebrew (01 02) | speaking, audio, transcript, script | Not applicable — no listening/speaking assessment. |

### Edexcel GCSE — first examined June 2026

| Subject | Missing items | Status |
|---|---|---|
| French (1FR1) | speaking, audio, transcript, script | First examined June 2026; 2026 files behind secure Edexcel Online; no public series attached yet. |
| German (1GN1) | speaking, audio, transcript, script | Same. |
| Spanish (1SP1) | speaking, audio, transcript, script | Same. |

### AQA GCSE — speaking / script not published publicly

| Subject | Missing items | Status |
|---|---|---|
| French (8652) | speaking, script | Listening sample audio MP3 + transcripts linked; speaking sample materials as PDFs; no public speaking ZIP or teacher script. |
| German (8662) | speaking, script | Same. |
| Spanish (8692) | speaking, script | Same. |
| Italian | transcript (some series), speaking, script | Transcripts for most listening rows; speaking and script not published publicly. |
| Bengali | transcript (some series), speaking, script | Same. |
| Urdu | transcript (some series), speaking, script | Same. |
| Chinese (Spoken Mandarin) | speaking, script | Transcripts published; speaking and script not published publicly. |
| Modern Hebrew | transcript (some series), speaking, script | Same. |
| Panjabi | transcript (some series), speaking, script | Same. |
| Polish | transcript (some series), speaking, script | Same. |


## Examiner report and mark scheme gaps (from papers.json)

### Examiner report gaps

Papers with a question paper and mark scheme but no examiner report. The board did not publish an examiner report for that series/paper, or the report was not captured by the project's scrape. They are not dead links — the document type simply has no public URL.

**Total: 530 papers across 94 subjects** (from papers.json).

Top subjects by count:
- AQA History: 28
- AQA Modern Hebrew: 28
- OCR History B: 28
- OCR History A: 21
- OCR Combined Science A (Gateway Science) (J250): 19
- AQA Combined Science: Synergy: 16
- OCR Combined Science B (Twenty First Century Science) (J260): 16
- AQA Combined Science: Trilogy: 14
- AQA Bengali: 12
- AQA Chinese (Spoken Mandarin): 12
- AQA Panjabi: 12
- AQA Religious Studies A: 11
- OCR Religious Studies: 11
- Edexcel Design & Technology: 10
- AQA Statistics: 9
- AQA Italian: 9
- AQA Urdu: 9
- Edexcel Religious Studies B: 9
- AQA Religious Studies B: 8
- Edexcel French (1FR1): 8
- Edexcel German (1GN1): 8
- Edexcel Spanish (1SP1): 8
- Edexcel Music (01 02 03): 7
- AQA Music: 6
- AQA Art & Design (all 6 GCSE titles): 6 each
- Edexcel Art & Design (all 7 GCSE titles): 6-7 each
- Remaining 37 subjects: 1-2 each

See  for the full per-subject table.

### Mark scheme gaps

Papers with a question paper but no mark scheme. In most cases the board does not publish a separate mark scheme for that paper (for example Art & Design where the assessment is portfolio-based, or older series where the scheme was not released publicly).

**Total: 89 papers across 23 subjects** (from papers.json).

Top subjects by count:
- Edexcel French (1FR1): 8 — first-examined-2026 spec; 2026 files behind secure Edexcel Online.
- Edexcel German (1GN1): 8 — same.
- Edexcel Spanish (1SP1): 8 — same.
- Edexcel Art & Design: 3D Design (01 02): 7 — portfolio assessment, no written exam mark scheme.
- Edexcel Art & Design: Fine Art (01 02): 7 — same.
- Edexcel Art & Design: Graphic Communication (01 02): 7 — same.
- Edexcel Art & Design: Photography (01 02): 7 — same.
- Edexcel Art & Design: Textile Design (01 02): 7 — same.
- Edexcel Art, Craft & Design (01 02): 7 — same.
- AQA Art & Design (all 6 GCSE titles): 2 each — missing mark schemes for the non-exam assessment component.
- AQA Statistics: 2
- AQA Combined Science: Trilogy: 2
- Edexcel Spanish (1SP0): 2
- Remaining 11 subjects: 1 each

See  for the full per-subject table.

## Bounded dead-link sample (this release)

A bounded sample of **150 URLs across 5 hosts** was checked for this release. The sample covers the three hosts with the most URLs in the project's data files, plus AQA's own site.

| Host | URLs checked | OK | Fail |
|---|---|---|---|
| cdn.sanity.io | 150 | 150 | 0 |
| qualifications.pearson.com | 50 | 50 | 0 |
| www.ocr.org.uk | 50 | 50 | 0 |
| www.aqa.org.uk | 43 | 43 | 0 |
| filestore.aqa.org.uk | 7 | 7 | 0 |
| **Total** | **150** | **150** | **0** |

The full site (11,014 URLs) has not been crawled for this release. Doing so would require a much longer run and is out of scope for a point release.

## Coverage

- **This release (bounded sample):** 150 URLs across 5 hosts — 0 failures.
- **Full audit (Summer 2027 timetable release):** 10,652 URLs across 9 hosts, 1 failure found and fixed (OCR timetable .xlsx 404 → PDF at 758618).


## A-Level listening materials not published publicly

### AQA A-Level

| Subject | Missing items | Status |
|---|---|---|
| French | script | Script rows not published publicly. |
| German | script, speaking (some series) | Same. |
| Spanish | script, speaking (some series) | Same. |
| Bengali | audio (some series), script, speaking | Audio for some series; script and speaking not published publicly. |
| Biblical Hebrew | script | Script rows not published publicly; no listening/speaking component. |
| Modern Hebrew | script, spe
