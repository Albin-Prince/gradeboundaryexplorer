# Material coverage gaps

Audited on 29 December 2026 for all **153 courses** in the notes course map.

**Raw audit tables:** [material-gaps-raw.md](material-gaps-raw.md) holds the full 1.0 MB per-gap report (every series, paper, missing item, official URL, status and evidence). This file is the short per-course summary.

## What was checked

- Every course in the notes map: 11 AQA A-level, 5 Edexcel/OCR A-level, 47 AQA GCSE, 54 Edexcel GCSE, 29 OCR GCSE (including OCR B Geography/History) and 7 small-board GCSE courses.
- Every QP/MS/ER field and language material field in local data, checked against official board pages where fetchable. No URL was invented; anything not fetched is marked **unconfirmed** in the raw tables.

## Status meanings

- **Indexed**: local paper rows exist for the course; the paper-data column shows the raw audit row count.
- **No paper dataset**: the course has no local paper rows. WJEC, Eduqas and CCEA have no paper dataset and no rows were forced for them; official pages and SAMs are recorded in the raw tables only.
- **Recorded exception / not published**: the board does not publish that item (for example NEA, speaking QP/MS, or resit examiner reports).
- **Unconfirmed**: the link could not be verified; see the raw tables.
- Gap counts below are the counts recorded at audit time. Imports completed in the Phase 9 follow-up and Phase 10 are tracked in the source data; the raw tables remain the per-row audit record.

## Confirmed fills and imports

- **AQA GCSE:** 65 confirmed documents filled (35 on existing rows and 30 on 15 new sample-set rows for French 8652, German 8662 and Spanish 8692); 3 other confirmed entries were already present or duplicated. The raw audit lists 68 fillable items (58 unique URLs).
- **Edexcel GCSE primary audio:** 67 listening audio URLs filled for 2018-2021 Paper 1 rows. All 44 confirmed extra-time recordings are now stored: 41 `audioExtra` rows plus 3 `audioExtraAlt` rows for the Chinese pairs that publish both Cantonese and Mandarin. The Russian June 2019 Paper 1H `.wav` recording is imported and the validator accepts official board `.wav` links.
- **Edexcel sample specifications:** French 1FR1, German 1GN1 and Spanish 1SP1 now have sample-set paper rows in `papers.json`. All 39 confirmed sample files are stored: 24 QP PDFs, 12 listening ZIPs (including 6 extra-time files) and 3 full SAM PDFs attached to the series.
- **Edexcel series bundles:** 14 whole-series ZIPs (12 June 2018 Science tier bundles and 2 Mathematics bundles) are stored as `seriesMaterials` on the matching June 2018 series; 17 series documents are stored in total including the 3 new MFL SAM PDFs.
- **OCR reports:** 4 OCR A-level Computer Science NEA moderator reports (2022-2025) and 2 OCR GCSE English Language spoken-language reports (June 2024/2025) are imported as report rows with exception rules.
- **AQA A-level English Literature A:** specification mapping was corrected to 7712 (6 series, 22 papers, 52 documents); 7702 is English Language and 7707 is English Language and Literature.

## Still not imported

- **13 WJEC/Eduqas/CCEA official pages, specifications and SAMs.** These boards have no local paper dataset, so no paper rows were forced. The confirmed URLs remain in the raw tables; use the links there until a WJEC/Eduqas/CCEA paper dataset exists.
- No other confirmed items from the Phase 9 audit remain unimported.

## Per-course summary (153 courses)

| Group | Board | Course (slug) | Spec | Paper-data status | Remaining gaps / status (audit) | Notes | Raw |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AQA A-level | AQA | AQA A-Level Biology (`aqa-a-level-biology`) | 7402 | 9 series, 23 papers | 0 (QP/MS/ER) | No missing QP/MS/ER. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level Chemistry (`aqa-a-level-chemistry`) | 7405 | 9 series, 27 papers | 0 (QP/MS/ER) | No missing QP/MS/ER. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level Computer Science (`aqa-a-level-computer-science`) | 7517 | 6 series, 16 papers | 11 (QP/MS/ER) | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level Economics (`aqa-a-level-economics`) | 7136 | 6 series, 18 papers | 4 (QP/MS/ER) | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level English Literature (`aqa-a-level-english-literature`) | 7712 | 6 series, 22 papers | 14 (QP/MS/ER) | Resolved spec mismatch; re-imported 7712 (6 series, 22 papers, 52 docs). | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level Further Mathematics (`aqa-a-level-further-mathematics`) | 7367 | 7 series, 35 papers | 11 (QP/MS/ER) | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level Geography (`aqa-a-level-geography`) | 7037 | 6 series, 16 papers | 10 (QP/MS/ER) | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level History (`aqa-a-level-history`) | 7042 | 6 series, 175 papers | 81 (QP/MS/ER) | Many option/ER gaps; all recorded exceptions. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level Mathematics (`aqa-a-level-mathematics`) | 7357 | 8 series, 24 papers | 0 (QP/MS/ER) | No missing QP/MS/ER. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level Physics (`aqa-a-level-physics`) | 7408 | 9 series, 72 papers | 10 (QP/MS/ER) | 3BE examiner report not published; some rows live-confirmed. | [raw](material-gaps-raw.md) |
| AQA A-level | AQA | AQA A-Level Psychology (`aqa-a-level-psychology`) | 7182 | 6 series, 19 papers | 3 (QP/MS/ER) | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| Edexcel & OCR A-level | Edexcel | Edexcel A-Level Economics (`edexcel-a-level-economics`) | 9EC0 | 9 series, 27 papers | 3 missing items (1 gap rows) | June 2026 QP/MS/ER are secure-only under Pearson 12-month policy. | [raw](material-gaps-raw.md) |
| Edexcel & OCR A-level | Edexcel | Edexcel A-Level Geography (`edexcel-a-level-geography`) | 9GE0 | 8 series, 30 papers | 15 missing items (7 gap rows) | Paper 4 is NEA (no QP/MS; ER present); June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel & OCR A-level | Edexcel | Edexcel A-Level Mathematics (`edexcel-a-level-mathematics`) | 9MA0 | 8 series, 31 papers | 3 missing items (1 gap rows) | June 2026 QP/MS/ER are secure-only under Pearson 12-month policy. | [raw](material-gaps-raw.md) |
| Edexcel & OCR A-level | OCR | OCR A-Level Computer Science (`ocr-a-level-computer-science`) | H446 | 5 series, 10 papers | 10 missing items (6 gap rows) | 4 NEA reports (2022-2025) confirmed; import tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel & OCR A-level | OCR | OCR A-Level Mathematics (`ocr-a-level-mathematics`) | H240 | 8 series, 24 papers | 4 missing items (2 gap rows) | June 2018 H240/01 mark scheme confirmed absent; otherwise complete. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Art and Design (`aqa-art-and-design`) | 8201–8206 | 30 paper rows | 60 at audit; 6 fillable | 6 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Bengali (Foundation) (`aqa-bengali-foundation`) | 8638F | 22 paper rows | 15 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Bengali (Higher) (`aqa-bengali-higher`) | 8638H | 22 paper rows | 14 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Business (`aqa-business`) | 8132 | 12 paper rows | 4 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Chinese (Mandarin) (Foundation) (`aqa-chinese-foundation`) | 8673F | 22 paper rows | 13 at audit; 4 fillable | 4 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Chinese (Mandarin) (Higher) (`aqa-chinese-higher`) | 8673H | 22 paper rows | 14 at audit; 4 fillable | 4 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Citizenship Studies (`aqa-citizenship`) | 8100 | 12 paper rows | 4 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Computer Science (`aqa-computer-science`) | 8525 | 20 paper rows | 6 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Dance (`aqa-dance`) | 8236 | 10 paper rows | 10 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Design and Technology (`aqa-design-and-technology`) | 8552 | 10 paper rows | 9 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Drama (`aqa-drama`) | 8261 | 14 paper rows | 18 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Economics (`aqa-economics`) | 8136 | 12 paper rows | 5 at audit; 1 fillable | 1 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Engineering (`aqa-engineering`) | 8852 | 10 paper rows | 11 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE English Language (`aqa-english-language`) | 8700 | 27 paper rows | 15 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE English Literature (`aqa-english-literature`) | 8702 | 16 paper rows | 0 at audit; 0 fillable | No gaps. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Food Preparation and Nutrition (`aqa-food-preparation-and-nutrition`) | 8585 | 11 paper rows | 12 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE French (Foundation) (`aqa-french-foundation`) | 8652F | 1 paper rows | 6 at audit; 5 fillable | MFL sample set: 5 items filled; 15 new rows overall. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE French (Higher) (`aqa-french-higher`) | 8652H | 1 paper rows | 6 at audit; 5 fillable | MFL sample set: 5 items filled; 15 new rows overall. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Geography (`aqa-geography`) | 8035 | 18 paper rows | 0 at audit; 0 fillable | No gaps. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE German (Foundation) (`aqa-german-foundation`) | 8662F | 1 paper rows | 6 at audit; 5 fillable | MFL sample set: 5 items filled; 15 new rows overall. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE German (Higher) (`aqa-german-higher`) | 8662H | 1 paper rows | 6 at audit; 5 fillable | MFL sample set: 5 items filled; 15 new rows overall. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE History (`aqa-history`) | 8145 | 95 paper rows | 28 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Italian (Foundation) (`aqa-italian-foundation`) | 8633F | 22 paper rows | 17 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Italian (Higher) (`aqa-italian-higher`) | 8633H | 23 paper rows | 14 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Mathematics (Foundation) (`aqa-maths-foundation`) | 8300 Foundation | 47 paper rows | 0 at audit; 0 fillable | No gaps. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Mathematics (Higher) (`aqa-maths-higher`) | 8300 Higher | 48 paper rows | 0 at audit; 0 fillable | No gaps. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Media Studies (`aqa-media-studies`) | 8572 | 16 paper rows | 13 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Modern Hebrew (Foundation) (`aqa-modern-hebrew-foundation`) | 8678F | 22 paper rows | 32 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Modern Hebrew (Higher) (`aqa-modern-hebrew-higher`) | 8678H | 22 paper rows | 14 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Music (`aqa-music`) | 8271 | 15 paper rows | 20 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Panjabi (Foundation) (`aqa-panjabi-foundation`) | 8683F | 22 paper rows | 16 at audit; 1 fillable | 1 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Panjabi (Higher) (`aqa-panjabi-higher`) | 8683H | 22 paper rows | 16 at audit; 1 fillable | 1 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Physical Education (`aqa-physical-education`) | 8582 | 16 paper rows | 12 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Polish (Foundation) (`aqa-polish-foundation`) | 8688F | 22 paper rows | 15 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Polish (Higher) (`aqa-polish-higher`) | 8688H | 22 paper rows | 9 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Psychology (`aqa-psychology`) | 8182 | 12 paper rows | 4 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Religious Studies A (`aqa-religious-studies-a`) | 8062 | 53 paper rows | 11 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Religious Studies B (`aqa-religious-studies-b`) | 8063 | 28 paper rows | 8 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Sociology (`aqa-sociology`) | 8192 | 12 paper rows | 5 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Spanish (Foundation) (`aqa-spanish-foundation`) | 8692F | 1 paper rows | 6 at audit; 5 fillable | MFL sample set: 5 items filled; 15 new rows overall. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Spanish (Higher) (`aqa-spanish-higher`) | 8692H | 1 paper rows | 6 at audit; 5 fillable | MFL sample set: 5 items filled; 15 new rows overall. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Statistics (`aqa-statistics`) | 8382 | 28 paper rows | 13 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Urdu (Foundation) (`aqa-urdu-foundation`) | 8648F | 19 paper rows | 12 at audit; 1 fillable | 1 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Urdu (Higher) (`aqa-urdu-higher`) | 8648H | 22 paper rows | 14 at audit; 1 fillable | 1 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Biology (`biology`) | 8461 / 8464 | 25 paper rows | 4 at audit; 2 fillable | 2 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Chemistry (`chemistry`) | 8462 / 8464 | 31 paper rows | 7 at audit; 1 fillable | 1 fillable item(s) recorded; rest are board exceptions. | [raw](material-gaps-raw.md) |
| AQA GCSE | AQA | AQA GCSE Physics (`physics`) | 8463 | 29 paper rows | 4 at audit; 0 fillable | Recorded exceptions; see raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Arabic (Foundation) (`edexcel-arabic-foundation`) | 1AA0F | 7 series, 52 paper rows | 28 rows at audit; 4 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Arabic (Higher) (`edexcel-arabic-higher`) | 1AA0H | 7 series, 52 paper rows | 28 rows at audit; 4 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Art and Design (`edexcel-art-and-design`) | 1AD0 / 1FA0 / 1GC0 / 1TE0 / 1TD0 / 1PY0 | 8 series, 78 paper rows | 132 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Astronomy (`edexcel-astronomy`) | 1AS0 | 7 series, 14 paper rows | 1 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Biblical Hebrew (`edexcel-biblical-hebrew`) | 1BH0 | 5 series, 10 paper rows | 1 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Biology (`edexcel-biology`) | 1BI0 / 1SC0 | 6 series, 24 paper rows | 3 rows at audit; 1 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Business (`edexcel-business`) | 1BS0 | 7 series, 14 paper rows | 1 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Chemistry (`edexcel-chemistry`) | 1CH0 / 1SC0 | 6 series, 24 paper rows | 3 rows at audit; 1 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Chinese (Foundation) (`edexcel-chinese-foundation`) | 1CN0F | 7 series, 49 paper rows | 26 rows at audit; 3 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Chinese (Higher) (`edexcel-chinese-higher`) | 1CN0H | 7 series, 49 paper rows | 26 rows at audit; 3 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Citizenship Studies (`edexcel-citizenship`) | 1CS0 | 8 series, 16 paper rows | 1 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Computer Science (`edexcel-computer-science`) | 1CP2 | 6 series, 11 paper rows | 5 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. 3 unconfirmed row(s). | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Design and Technology (`edexcel-design-and-technology`) | 1DT0 | 7 series, 48 paper rows | 23 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. 2 unconfirmed row(s). | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Drama (`edexcel-drama`) | 1DR0 | 8 series, 24 paper rows | 26 rows at audit; 0 fillable | Drama Nov 2020 Paper 3 QP is unconfirmed (indexed URL returns HTML, not PDF). | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE English Language (`edexcel-english-language`) | 1EN0 | 16 series, 43 paper rows | 24 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. 1 unconfirmed row(s). | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE English Language 2.0 (`edexcel-english-language-2`) | 1EN2 | 8 series, 22 paper rows | 13 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE English Literature (`edexcel-english-literature`) | 1ET0 | 9 series, 20 paper rows | 2 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. 1 unconfirmed row(s). | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE French (Foundation) (`edexcel-french-foundation`) | 1FR1F | 8 series, 60 paper rows | 35 rows at audit; 8 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE French (Higher) (`edexcel-french-higher`) | 1FR1H | 8 series, 60 paper rows | 35 rows at audit; 8 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Geography A (`edexcel-geography-a`) | 1GA0 | 8 series, 24 paper rows | 1 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Geography B (`edexcel-geography-b`) | 1GB0 | 8 series, 24 paper rows | 1 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE German (Foundation) (`edexcel-german-foundation`) | 1GN1F | 8 series, 60 paper rows | 35 rows at audit; 8 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE German (Higher) (`edexcel-german-higher`) | 1GN1H | 8 series, 60 paper rows | 35 rows at audit; 8 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Greek (Foundation) (`edexcel-greek-foundation`) | 1GK0F | 7 series, 46 paper rows | 27 rows at audit; 4 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Greek (Higher) (`edexcel-greek-higher`) | 1GK0H | 7 series, 46 paper rows | 27 rows at audit; 4 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Gujarati (Foundation) (`edexcel-gujarati-foundation`) | 1GU0F | 6 series, 38 paper rows | 21 rows at audit; 2 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Gujarati (Higher) (`edexcel-gujarati-higher`) | 1GU0H | 6 series, 38 paper rows | 21 rows at audit; 2 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE History (`edexcel-history`) | 1HI0 | 9 series, 146 paper rows | 4 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. 1 unconfirmed row(s). | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Italian (Foundation) (`edexcel-italian-foundation`) | 1IN0F | 7 series, 49 paper rows | 28 rows at audit; 5 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Italian (Higher) (`edexcel-italian-higher`) | 1IN0H | 7 series, 49 paper rows | 28 rows at audit; 5 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Japanese (Foundation) (`edexcel-japanese-foundation`) | 1JA0F | 7 series, 46 paper rows | 27 rows at audit; 4 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Japanese (Higher) (`edexcel-japanese-higher`) | 1JA0H | 7 series, 46 paper rows | 27 rows at audit; 4 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Mathematics (Foundation) (`edexcel-maths-foundation`) | 1MA1 Foundation | 14 series, 75 paper rows | 9 rows at audit; 2 fillable | Board exceptions/policy gaps; fills tracked in data/raw. 6 unconfirmed row(s). | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Mathematics (Higher) (`edexcel-maths-higher`) | 1MA1 Higher | 14 series, 75 paper rows | 9 rows at audit; 2 fillable | Board exceptions/policy gaps; fills tracked in data/raw. 6 unconfirmed row(s). | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Music (`edexcel-music`) | 1MU0 | 8 series, 20 paper rows | 24 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Persian (Foundation) (`edexcel-persian-foundation`) | 1PN0F | 6 series, 38 paper rows | 22 rows at audit; 2 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Persian (Higher) (`edexcel-persian-higher`) | 1PN0H | 6 series, 38 paper rows | 22 rows at audit; 2 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Physical Education (`edexcel-physical-education`) | 1PE0 | 8 series, 28 paper rows | 25 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Physical Education (Short Course) (`edexcel-physical-education-short-course`) | 3PE0 | 4 series, 5 paper rows | 2 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Physics (`edexcel-physics`) | 1PH0 / 1SC0 | 6 series, 24 paper rows | 3 rows at audit; 1 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Portuguese (Foundation) (`edexcel-portuguese-foundation`) | 1PG0F | 6 series, 41 paper rows | 26 rows at audit; 3 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Portuguese (Higher) (`edexcel-portuguese-higher`) | 1PG0H | 6 series, 41 paper rows | 26 rows at audit; 3 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Psychology (`edexcel-psychology`) | 1PS0 | 7 series, 14 paper rows | 1 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Religious Studies A (`edexcel-religious-studies-a`) | 1RA0 | 8 series, 99 paper rows | 4 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Religious Studies B (`edexcel-religious-studies-b`) | 1RB0 | 8 series, 131 paper rows | 14 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Russian (Foundation) (`edexcel-russian-foundation`) | 1RU0F | 7 series, 52 paper rows | 29 rows at audit; 6 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Russian (Higher) (`edexcel-russian-higher`) | 1RU0H | 7 series, 52 paper rows | 29 rows at audit; 6 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Spanish (Foundation) (`edexcel-spanish-foundation`) | 1SP1F | 8 series, 60 paper rows | 37 rows at audit; 8 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Spanish (Higher) (`edexcel-spanish-higher`) | 1SP1H | 8 series, 60 paper rows | 37 rows at audit; 8 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Statistics (`edexcel-statistics`) | 1ST0 | 7 series, 28 paper rows | 1 rows at audit; 0 fillable | Board exceptions/policy gaps; fills tracked in data/raw. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Turkish (Foundation) (`edexcel-turkish-foundation`) | 1TU0F | 6 series, 44 paper rows | 23 rows at audit; 4 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Turkish (Higher) (`edexcel-turkish-higher`) | 1TU0H | 6 series, 44 paper rows | 23 rows at audit; 4 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Urdu (Foundation) (`edexcel-urdu-foundation`) | 1UR0F | 7 series, 52 paper rows | 32 rows at audit; 6 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| Edexcel GCSE | Edexcel | Edexcel GCSE Urdu (Higher) (`edexcel-urdu-higher`) | 1UR0H | 7 series, 52 paper rows | 32 rows at audit; 6 fillable | Language: speaking has no QP/MS or transcripts; audio fills tracked; June 2026 secure-only. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Ancient History (`ocr-ancient-history`) | J198 | 5 series, 14 paper rows | 4 missing/coverage items; 4 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Art and Design (`ocr-art-and-design`) | J170–J176 | No paper dataset (NEA only) | 1 coverage gap | NEA-only course; no local paper rows; recorded as a coverage gap. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Biology A (Gateway) (`ocr-biology`) | J247 / J250 | 16 series, 32 paper rows | 6 missing/coverage items; 6 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Business (`ocr-business`) | J204 | 5 series, 10 paper rows | 2 missing/coverage items; 2 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Chemistry A (Gateway) (`ocr-chemistry`) | J248 / J250 | 16 series, 32 paper rows | 6 missing/coverage items; 6 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Citizenship Studies (`ocr-citizenship`) | J270 | 5 series, 15 paper rows | 3 missing/coverage items; 3 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Classical Civilisation (`ocr-classical-civilisation`) | J199 | 5 series, 25 paper rows | 5 missing/coverage items; 5 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Classical Greek (`ocr-classical-greek`) | J292 | 5 series, 30 paper rows | 8 missing/coverage items; 8 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Computer Science (`ocr-computer-science`) | J277 | 8 series, 16 paper rows | 6 missing/coverage items; 6 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Design and Technology (`ocr-design-and-technology`) | J310 | 5 series, 5 paper rows | 1 missing/coverage items; 1 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Drama (`ocr-drama`) | J316 | 5 series, 9 paper rows | 9 missing/coverage items; 9 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Economics (`ocr-economics`) | J205 | 5 series, 10 paper rows | 2 missing/coverage items; 2 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE English Language (`ocr-english-language`) | J351 | 8 series, 17 paper rows | 5 missing/coverage items; 5 gap row(s) | 2 spoken-language reports (June 2024/25) confirmed; import tracked in data/raw. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE English Literature (`ocr-english-literature`) | J352 | 5 series, 14 paper rows | 4 missing/coverage items; 4 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Food Preparation and Nutrition (`ocr-food-preparation-and-nutrition`) | J309 | 5 series, 5 paper rows | 1 missing/coverage items; 1 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Geography A (Geographical Themes) (`ocr-geography-a`) | J383 | 5 series, 15 paper rows | 3 missing/coverage items; 3 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR B | OCR GCSE Geography B (Geography for Enquiring Minds) (`ocr-geography-b`) | J384 | 5 series, 15 paper rows | 3 missing/coverage items; 3 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE History A (Explaining the Modern World) (`ocr-history-a`) | J410 | 5 series, 57 paper rows | 21 missing/coverage items; 21 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR B | OCR GCSE History B (Schools History Project) (`ocr-history-b`) | J411 | 5 series, 71 paper rows | 28 missing/coverage items; 28 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Latin (`ocr-latin`) | J282 | 5 series, 30 paper rows | 7 missing/coverage items; 7 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Mathematics (Foundation) (`ocr-maths-foundation`) | J560 Foundation | 15 series, 47 paper rows | 10 missing/coverage items; 10 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Mathematics (Higher) (`ocr-maths-higher`) | J560 Higher | 15 series, 47 paper rows | 10 missing/coverage items; 10 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Media Studies (`ocr-media-studies`) | J200 | 3 series, 6 paper rows | 0 missing/coverage items; complete for local rows | Complete for local rows (no missing documents). | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Music (`ocr-music`) | J536 | 5 series, 5 paper rows | 1 missing/coverage items; 1 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Physical Education (`ocr-physical-education`) | J587 | 5 series, 10 paper rows | 2 missing/coverage items; 2 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Physics (`ocr-physics`) | J249 / J250 | 16 series, 32 paper rows | 6 missing/coverage items; 6 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Psychology (`ocr-psychology`) | J203 | 5 series, 10 paper rows | 2 missing/coverage items; 2 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Religious Studies (`ocr-religious-studies`) | J625 | 5 series, 39 paper rows | 11 missing/coverage items; 11 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| OCR GCSE | OCR | OCR GCSE Religious Studies (Short Course) (`ocr-religious-studies-short-course`) | J125 | 6 series, 6 paper rows | 4 missing/coverage items; 4 gap row(s) | Confirmed absent on official pages; 0 unconfirmed. | [raw](material-gaps-raw.md) |
| Small-board GCSE | CCEA | CCEA GCSE Statistics (`ccea-statistics`) | 2260 | No paper dataset | 1 coverage row(s); official links in raw | No local paper data; official page/past-papers index/spec/SAMs recorded in raw. | [raw](material-gaps-raw.md) |
| Small-board GCSE | Eduqas | Eduqas GCSE Media Studies (`eduqas-media-studies`) | C680 | No paper dataset | 1 coverage row(s); official links in raw | No local paper data; official page/SAMs recorded in raw. | [raw](material-gaps-raw.md) |
| Small-board GCSE | OCR B | OCR GCSE Biology B (Twenty First Century) (`ocr-b-biology`) | J257 / J260 | Indexed under OCR data: 96 paper rows | 24 ER gaps (Nov 2020/21) | Confirmed absent on OCR pages; resit ER rule applies. | [raw](material-gaps-raw.md) |
| Small-board GCSE | OCR B | OCR GCSE Chemistry B (Twenty First Century) (`ocr-b-chemistry`) | J258 / J260 | Indexed under OCR data: 96 paper rows | 24 ER gaps (Nov 2020/21) | Confirmed absent on OCR pages; resit ER rule applies. | [raw](material-gaps-raw.md) |
| Small-board GCSE | OCR B | OCR GCSE Physics B (Twenty First Century) (`ocr-b-physics`) | J259 / J260 | Indexed under OCR data: 96 paper rows | 24 ER gaps (Nov 2020/21) | Confirmed absent on OCR pages; resit ER rule applies. | [raw](material-gaps-raw.md) |
| Small-board GCSE | WJEC | WJEC GCSE Dance (`wjec-dance`) | 3910QS | No paper dataset | 1 coverage row(s); official links in raw | No local paper data; first assessment Summer 2028; SAMs recorded in raw. | [raw](material-gaps-raw.md) |
| Small-board GCSE | WJEC | WJEC GCSE Media Studies (`wjec-media-studies`) | 3680QS | No paper dataset | 2 coverage row(s); official links in raw | No local paper data; official page/report recorded in raw. | [raw](material-gaps-raw.md) |

## Notes

- **AQA A-level:** 11 courses, 441 paper rows and 144 missing-document gaps; all 144 match recorded exceptions. English Literature A is resolved; see raw tables.
- **Edexcel and OCR A-level:** 5 courses, 122 paper rows and 12 gap rows; OCR Computer Science NEA reports are the main confirmed unfilled links.
- **AQA GCSE:** 47 courses, 969 paper rows and 534 missing items at audit; 65 documents filled. All missing items are documented exceptions or sample rules.
- **Edexcel GCSE:** 54 courses, 48 paper subjects plus 3 new MFL specifications; 1,125 rows at audit; 67 primary audio fills and 41 extra-time fills. June 2026 is secure-only under Pearson policy; Drama Nov 2020 Paper 3 QP is unconfirmed.
- **OCR GCSE:** 29 courses (28 with paper data; Art and Design is NEA-only). 224 missing documents, all confirmed absent; 0 unconfirmed; 2 spoken-language reports confirmed.
- **Small-board GCSE:** 7 courses. OCR-B Biology/Chemistry/Physics have OCR data and 24 ER gaps each (72 total, resit rule). WJEC, Eduqas and CCEA have no paper dataset; their 13 confirmed official links/SAMs stay in the raw tables.
