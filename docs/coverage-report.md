# Grade boundary and paper coverage report

Generated on 26 December 2026 from `src/data/gcse.json`, `src/data/a-level.json`, `src/data/papers.json`, the A-Level paper pages, `src/data/paper-exceptions.json` and `src/data/missing-paper-resources.json`. Boundary validation, paper-gap matching, coverage matching, component matching and exception totals are checked by `npm run data:verify`; per-subject tables are counted from the same data files. The exact list of every remaining gap is in [`remaining-gaps.csv`](remaining-gaps.csv).

## Definitions

- **Boundary sheets**: one published boundary ladder for a subject, tier/option route and series in the generated JSON. **Boundary grades** counts every non-empty threshold in those ladders.
- **Papers**: paper/component rows on the public paper page, excluding rows recorded as non-paper rows (for example chief examiner reports). **QP**, **MS** and **ER** count rows with a question paper, mark scheme and examiner report link.
- **Boundary series** is the years present in the boundary dataset. **Paper series** counts series rows on the paper page (June, November or January).
- **Core components**: for each subject tier, the exam components present in the three most recent June series with boundaries must also appear in older June series. Non-paper rows and non-exam components (NEA, speaking, endorsement, practical) are excluded. A missing component fails `data:verify` unless a narrow component rule explains it.
- Remaining gaps are recorded as exceptions: board non-publication (`not published by the board`), outside the bundled boundary scope, a non-paper row, a component code change, or an option not offered in that series. None are failed downloads.

## Board summary

| Level | Board | Boundary subjects | Paper pages | No-paper boundary subjects | Paper-only subjects | Boundary sheets | Boundary grades | Paper rows | QP | MS | ER | Document gaps covered | Coverage exceptions |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GCSE | AQA | 46 | 41 | 7 | 2 | 1,571 | 13,551 | 1,130 | 999 | 1,043 | 876 | 474 | 101 |
| GCSE | Edexcel | 50 | 48 | 3 | 1 | 1,525 | 13,023 | 1,786 | 1,552 | 1,509 | 1,741 | 564 | 54 |
| GCSE | OCR | 44 | 38 | 8 | 2 | 345 | 2,805 | 868 | 862 | 862 | 670 | 218 | 74 |
| AL | AQA | 38 | 37 | 0 | 0 | 979 | 5,874 | 902 | 811 | 819 | 628 | 448 | 74 |
| AL | Edexcel | 44 | 38 | 0 | 0 | 824 | 4,944 | 1,191 | 1,069 | 1,078 | 1,182 | 244 | 90 |
| AL | OCR | 35 | 34 | 0 | 0 | 611 | 3,666 | 1,017 | 1,005 | 1,002 | 727 | 317 | 80 |
| **GCSE total** | **All** | **140** | **127** | **18** | **5** | **3,441** | **29,379** | **3,784** | **3,413** | **3,414** | **3,287** | **1,256** | **229** |
| **AL total** | **All** | **117** | **109** | **0** | **0** | **2,414** | **14,484** | **3,110** | **2,885** | **2,899** | **2,537** | **1,009** | **244** |

Across both levels: 2,265 missing document links (QP/MS/ER) are covered by documented exceptions (18 on non-paper rows); 473 boundary/paper series-tier alignment exceptions are covered; 43 component exceptions are covered by 14 narrow component rules; 18 boundary subjects have no public paper page; 5 Double Science subjects have papers but no single-grade boundary table.

## GCSE — AQA

| Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes |
| --- | --- | --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Art & Design (3D Design) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 |  |
| Art & Design (Art Craft & Design) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 |  |
| Art & Design (Fine Art) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 |  |
| Art & Design (Graphic Comm) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 |  |
| Art & Design (Photography) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 |  |
| Art & Design (Textiles Design) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 |  |
| Bengali | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 36 | 44 | 32 | 20 |  |
| Biology | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 7 (2018, 2020–2025) | 25 | 25 | 25 | 21 | 4 |  |
| Business | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 |  |
| Chemistry | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 9 (2018–2025) | 31 | 30 | 30 | 26 | 7 |  |
| Chinese (Spoken Mandarin) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 37 | 44 | 32 | 19 |  |
| Citizenship Studies | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 |  |
| Computer Science (8520) | Overall | 2018–2019 (2) | 2 | 18 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Computer Science (8525) | Overall + 3 option routes | 2022–2026 (5) | 20 | 180 | 6 (2020–2025) | 20 | 18 | 18 | 18 | 6 |  |
| Dance | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 10 | 6 | 6 | 8 | 10 |  |
| Design & Technology | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 10 | 6 | 6 | 9 | 9 |  |
| Drama | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 14 | 6 | 6 | 12 | 18 |  |
| Economics | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 12 | 12 | 12 | 7 | 5 |  |
| Engineering | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 10 | 6 | 6 | 7 | 11 |  |
| English Language | Overall | 2017–2019, 2022–2026 (8) | 8 | 72 | 10 (2020–2025) | 27 | 19 | 20 | 27 | 15 |  |
| English Literature | Overall + 3 option routes | 2017–2019, 2022–2026 (8) | 11 | 99 | 6 (2020–2025) | 16 | 16 | 16 | 16 | 0 |  |
| Food Preparation & Nutrition | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 7 (2019–2025) | 11 | 6 | 7 | 8 | 12 |  |
| French (8652) | Foundation, Higher | 2026 (1) | 2 | 12 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| French (8658) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Geography | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 |  |
| German (8662) | Foundation, Higher | 2026 (1) | 2 | 12 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| German (8668) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| History | Overall + 234 option routes | 2018–2019, 2022–2026 (7) | 954 | 8586 | 6 (2020–2025) | 95 | 95 | 95 | 67 | 28 |  |
| Italian | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 36 | 44 | 33 | 19 |  |
| Mathematics | Foundation, Higher | 2017–2019, 2022–2026 (8) | 16 | 96 | 16 (2017–2025) | 95 | 95 | 95 | 95 | 0 |  |
| Media Studies | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 16 | 11 | 12 | 12 | 13 |  |
| Modern Hebrew | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 35 | 44 | 16 | 37 |  |
| Music | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 15 | 7 | 6 | 12 | 20 |  |
| Panjabi | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 36 | 43 | 32 | 21 |  |
| Physical Education | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 16 | 12 | 12 | 12 | 12 |  |
| Physics | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 8 (2018–2025) | 29 | 29 | 29 | 25 | 4 |  |
| Polish | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 36 | 44 | 38 | 14 |  |
| Psychology | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 |  |
| Religious Studies (Short Course) | Overall + 6 option routes | 2018–2019, 2022–2026 (7) | 46 | 414 | 6 (2020–2025) | 29 | 29 | 29 | 22 | 7 |  |
| Religious Studies A | Overall + 29 option routes | 2018–2019, 2022–2026 (7) | 169 | 1521 | 6 (2020–2025) | 53 | 53 | 53 | 42 | 11 |  |
| Religious Studies B | Overall + 4 option routes | 2018–2019, 2022–2026 (7) | 32 | 288 | 6 (2020–2025) | 28 | 28 | 28 | 20 | 8 |  |
| Sociology | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 12 | 12 | 12 | 7 | 5 |  |
| Spanish (8692) | Foundation, Higher | 2026 (1) | 2 | 12 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Spanish (8698) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Statistics | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 28 | 27 | 25 | 19 | 13 |  |
| Urdu | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 41 | 33 | 41 | 32 | 17 |  |

## GCSE — Edexcel

| Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes |
| --- | --- | --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Arabic (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 52 | 42 | 42 | 51 | 21 |  |
| Art & Design: 3D Design (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 |  |
| Art & Design: Fine Art (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 |  |
| Art & Design: Graphic Communication (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 |  |
| Art & Design: Photography (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 |  |
| Art & Design: Textile Design (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 |  |
| Art, Craft & Design (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 |  |
| Astronomy (01 02) | Overall | 2019, 2022–2026 (6) | 6 | 54 | 7 (2019–2025) | 14 | 14 | 14 | 14 | 0 |  |
| Biblical Hebrew (01 02) | Overall | 2022–2026 (5) | 5 | 45 | 5 (2020, 2022–2025) | 10 | 10 | 10 | 10 | 0 |  |
| Biology (Foundation) (1F 2F) | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 6 (2020–2025) | 24 | 24 | 24 | 24 | 0 |  |
| Business (01 02) | Overall | 2019, 2022–2026 (6) | 6 | 54 | 7 (2019–2025) | 14 | 14 | 14 | 14 | 0 |  |
| Chemistry (Foundation) (1F 2F) | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 6 (2020–2025) | 24 | 24 | 24 | 24 | 0 |  |
| Chinese (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 49 | 39 | 39 | 49 | 20 |  |
| Citizenship Studies (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 16 | 16 | 16 | 16 | 0 |  |
| Computer Science (01 & 02) | Overall | 2018–2019 (2) | 2 | 18 | 2 (2017, 2021) | 3 | 3 | 3 | 2 | 1 |  |
| Computer Science (01 02) | Overall | 2022–2026 (5) | 5 | 45 | 4 (2022–2025) | 8 | 8 | 8 | 8 | 0 |  |
| Design & Technology | Overall + 7 option routes | 2019, 2022–2026 (6) | 41 | 369 | 7 (2019–2025) | 47 | 42 | 42 | 37 | 20 |  |
| Drama (01 02 03) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 24 | 11 | 12 | 24 | 25 |  |
| English Language (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 16 (2017–2025) | 43 | 32 | 32 | 43 | 22 |  |
| English Language 2.0 (01 02) | Overall | 2022–2026 (5) | 5 | 45 | 8 (2022–2025) | 22 | 16 | 16 | 22 | 12 |  |
| English Literature (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 9 (2017–2025) | 20 | 20 | 20 | 20 | 0 |  |
| French (1FR0) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | 8 (2018–2025) | 60 | 48 | 48 | 60 | 24 |  |
| French (1FR1) | Foundation, Higher | 2026 (1) | 2 | 12 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Geography A (01 02 03) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 24 | 24 | 24 | 24 | 0 |  |
| Geography B (01 02 03) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 24 | 24 | 24 | 24 | 0 |  |
| German (1GN0) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | 8 (2018–2025) | 60 | 48 | 48 | 60 | 24 |  |
| German (1GN1) | Foundation, Higher | 2026 (1) | 2 | 12 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Greek (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 46 | 36 | 36 | 46 | 20 |  |
| Gujarati (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2022–2026 (5) | 10 | 60 | 6 (2020–2025) | 38 | 30 | 30 | 38 | 16 |  |
| History | Overall + 507 option routes | 2018–2019, 2022–2026 (7) | 772 | 6948 | 9 (2017–2025) | 146 | 145 | 145 | 146 | 2 |  |
| Italian (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 49 | 39 | 39 | 49 | 20 |  |
| Japanese (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 46 | 36 | 36 | 46 | 20 |  |
| Mathematics (Foundation) (1F 2F 3F) | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 12 (2019–2025) | 72 | 72 | 72 | 72 | 0 |  |
| Music (01 02 03) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 20 | 9 | 8 | 20 | 23 |  |
| Persian (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2022–2026 (5) | 10 | 60 | 6 (2020–2025) | 38 | 30 | 29 | 38 | 17 |  |
| Physical Education (01 02 03 04) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 28 | 16 | 16 | 28 | 24 |  |
| Physical Education (Short Course) (01 & 02) | Overall | 2018–2019, 2022 (3) | 3 | 27 | 4 (2018–2020, 2022) | 5 | 4 | 4 | 5 | 2 |  |
| Physics (Foundation) (1F 2F) | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 6 (2020–2025) | 24 | 24 | 24 | 24 | 0 |  |
| Portuguese (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2022–2026 (5) | 10 | 60 | 6 (2020–2025) | 39 | 33 | 33 | 37 | 14 |  |
| Psychology (01 02) | Overall | 2019, 2022–2026 (6) | 6 | 54 | 7 (2019–2025) | 14 | 14 | 14 | 14 | 0 |  |
| Religious Studies A | Overall + 19 option routes | 2018–2019, 2022–2026 (7) | 100 | 900 | 8 (2018–2025) | 99 | 99 | 99 | 96 | 3 |  |
| Religious Studies A (Short Course) | Overall + 5 option routes | 2018–2019, 2022 (3) | 15 | 135 | 4 (2018–2020, 2022) | 14 | 14 | 14 | 14 | 0 |  |
| Religious Studies B | Overall + 40 option routes | 2018–2019, 2022–2026 (7) | 191 | 1719 | 8 (2018–2025) | 131 | 128 | 130 | 122 | 13 |  |
| Religious Studies B (Short Course) | Overall + 13 option routes | 2018–2019, 2022 (3) | 36 | 324 | 5 (2018–2022) | 54 | 54 | 54 | 49 | 5 |  |
| Russian (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 52 | 42 | 42 | 52 | 20 |  |
| Spanish (1SP0) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | 8 (2018–2025) | 60 | 48 | 46 | 60 | 26 |  |
| Spanish (1SP1) | Foundation, Higher | 2026 (1) | 2 | 12 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Statistics (Foundation) (1F 2F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 28 | 28 | 28 | 28 | 0 |  |
| Turkish (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2022–2026 (5) | 10 | 60 | 6 (2020–2025) | 44 | 36 | 36 | 44 | 16 |  |
| Urdu (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 51 | 42 | 42 | 49 | 20 |  |

## GCSE — OCR

| Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes |
| --- | --- | --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Ancient History | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 14 | 14 | 14 | 10 | 4 |  |
| Art & Design: 3D Design | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Art & Design: Art, Craft & Design | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Art & Design: Critical & Contextual Studies | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Art & Design: Fine Art | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Art & Design: Graphic Communication | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Art & Design: Photography | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Art & Design: Textile Design | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Biology A (Gateway Science) (J247F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Biology A (Gateway Science) (J247H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 14 | 2 |  |
| Biology B (Twenty First Century Science) (J257F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Biology B (Twenty First Century Science) (J257H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Business | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 |  |
| Chemistry A (Gateway Science) (J248F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Chemistry A (Gateway Science) (J248H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 14 | 2 |  |
| Chemistry B (Twenty First Century Science) (J258F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Chemistry B (Twenty First Century Science) (J258H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Citizenship Studies | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| Classical Civilisation | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 25 | 25 | 25 | 20 | 5 |  |
| Classical Greek | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 30 | 30 | 30 | 23 | 7 |  |
| Computer Science (J276) | Higher | 2018–2019 (2) | 2 | 18 | — | 0 | 0 | 0 | 0 | 0 | No public paper page — not published by the board |
| Computer Science (J277) | Higher | 2022–2026 (5) | 5 | 45 | 4 (2022–2025) | 8 | 8 | 8 | 8 | 0 |  |
| Design & Technology | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 5 | 5 | 5 | 4 | 1 |  |
| Drama | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 9 | 5 | 5 | 8 | 9 |  |
| Economics | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 |  |
| English Language | Higher | 2017–2019, 2022–2026 (8) | 8 | 72 | 8 (2021–2025) | 17 | 16 | 16 | 17 | 2 |  |
| English Literature | Higher | 2017–2019, 2022–2026 (8) | 8 | 72 | 5 (2021–2025) | 14 | 14 | 14 | 10 | 4 |  |
| Food Preparation & Nutrition | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 5 | 5 | 5 | 4 | 1 |  |
| Geography A (Geographical Themes) | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| Geography B (Geography for Enquiring Minds) | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| History A | Higher + 12 option routes | 2018–2019, 2022–2026 (7) | 54 | 486 | 5 (2021–2025) | 57 | 57 | 57 | 36 | 21 |  |
| History B | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 71 | 71 | 71 | 43 | 28 |  |
| Latin | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 30 | 30 | 30 | 24 | 6 |  |
| Mathematics (J560F) | Foundation | 2017–2019, 2022–2026 (8) | 8 | 40 | 15 (2017–2025) | 45 | 45 | 45 | 39 | 6 |  |
| Mathematics (J560H) | Higher | 2017–2019, 2022–2026 (8) | 8 | 56 | 15 (2017–2025) | 45 | 45 | 45 | 39 | 6 |  |
| Media Studies | Higher | 2019, 2022–2026 (6) | 6 | 54 | 3 (2023–2025) | 6 | 6 | 6 | 6 | 0 |  |
| Music | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 5 | 5 | 5 | 4 | 1 |  |
| Physical Education | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 |  |
| Physics A (Gateway Science) (J249F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Physics A (Gateway Science) (J249H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 14 | 2 |  |
| Physics B (Twenty First Century Science) (J259F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Physics B (Twenty First Century Science) (J259H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 |  |
| Psychology | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 |  |
| Religious Studies | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2021–2025) | 45 | 44 | 44 | 32 | 15 |  |

## AL — AQA

| Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes |
| --- | --- | --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Accounting | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 |  |
| Art & Design | Overall + 6 option routes | 2019, 2022–2026 (6) | 42 | 252 | 3 (2022–2023, 2025) | 19 | 6 | 0 | 13 | 38 |  |
| Bengali | Overall | 2022–2026 (5) | 5 | 30 | 5 (2020, 2022–2025) | 15 | 15 | 15 | 0 | 15 |  |
| Biblical Hebrew | Overall | 2022–2026 (5) | 5 | 30 | 4 (2022–2025) | 12 | 12 | 12 | 0 | 12 |  |
| Biology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 23 | 23 | 23 | 23 | 0 |  |
| Business | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 18 | 18 | 18 | 15 | 3 |  |
| Chemistry | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 |  |
| Computer Science | Overall + 5 option routes | 2019, 2022–2026 (6) | 31 | 186 | 6 (2020–2025) | 16 | 12 | 12 | 13 | 11 |  |
| D&T: Fashion and Textiles | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 32 | 24 | 24 | 24 | 24 | Shared paper page with D&T: Product Design; counts cover the shared page |
| D&T: Product Design | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 32 | 24 | 24 | 24 | 24 | Shared paper page with D&T: Fashion and Textiles; counts cover the shared page |
| Dance | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2020, 2022–2025) | 9 | 6 | 7 | 8 | 6 |  |
| Drama and Theatre | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 14 | 6 | 6 | 12 | 18 |  |
| Economics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 18 | 18 | 18 | 14 | 4 |  |
| English Language | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 16 | 12 | 12 | 12 | 12 |  |
| English Language and Literature | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 22 | 18 | 18 | 16 | 14 |  |
| English Literature A | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 16 | 12 | 12 | 10 | 14 |  |
| English Literature B | Overall + 4 option routes | 2019, 2022–2026 (6) | 30 | 180 | 6 (2020–2025) | 28 | 24 | 24 | 20 | 16 |  |
| Environmental Science | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 |  |
| French | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 16 | 12 | 16 | 12 | 8 |  |
| Further Mathematics | Overall + 3 option routes | 2019, 2022–2026 (6) | 24 | 144 | 7 (2019–2025) | 35 | 35 | 34 | 25 | 11 |  |
| Geography | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 16 | 12 | 12 | 14 | 10 |  |
| German | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 16 | 12 | 16 | 12 | 8 |  |
| History | Overall + 99 option routes | 2019, 2022–2026 (6) | 539 | 3234 | 6 (2020–2025) | 175 | 171 | 171 | 102 | 81 |  |
| Law | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 24 | 24 | 24 | 16 | 8 |  |
| Mathematics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 24 | 24 | 24 | 24 | 0 |  |
| Media Studies | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 16 | 12 | 12 | 12 | 12 |  |
| Modern Hebrew | Overall | 2022–2026 (5) | 5 | 30 | 5 (2021–2025) | 15 | 15 | 15 | 0 | 15 |  |
| Music | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2020, 2022–2025) | 13 | 5 | 5 | 12 | 17 |  |
| Panjabi | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 17 | 18 | 12 | 7 |  |
| Philosophy | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 12 | 12 | 12 | 7 | 5 |  |
| Physical Education | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 16 | 12 | 12 | 12 | 12 |  |
| Physics | Overall + 5 option routes | 2019, 2022–2026 (6) | 36 | 216 | 9 (2017–2025) | 72 | 72 | 72 | 62 | 10 |  |
| Polish | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 11 | 7 |  |
| Politics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 18 | 17 | 18 | 12 | 7 |  |
| Psychology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 19 | 18 | 18 | 18 | 3 |  |
| Religious Studies | Overall + 5 option routes | 2019, 2022–2026 (6) | 36 | 216 | 6 (2020–2025) | 36 | 36 | 36 | 14 | 22 |  |
| Sociology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 18 | 18 | 18 | 17 | 1 |  |
| Spanish | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 16 | 12 | 16 | 11 | 9 |  |

## AL — Edexcel

| Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes |
| --- | --- | --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Arabic | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 |  |
| Art and Design (3D Design) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | Shared paper page with Art and Design (Art, Craft and Design) and Art and Design (Fine Art) and Art and Design (Graphic Communication) and Art and Design (Photography) and Art and Design (Textile Design); counts cover the shared page |
| Art and Design (Art, Craft and Design) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | Shared paper page with Art and Design (3D Design) and Art and Design (Fine Art) and Art and Design (Graphic Communication) and Art and Design (Photography) and Art and Design (Textile Design); counts cover the shared page |
| Art and Design (Fine Art) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | Shared paper page with Art and Design (3D Design) and Art and Design (Art, Craft and Design) and Art and Design (Graphic Communication) and Art and Design (Photography) and Art and Design (Textile Design); counts cover the shared page |
| Art and Design (Graphic Communication) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | Shared paper page with Art and Design (3D Design) and Art and Design (Art, Craft and Design) and Art and Design (Fine Art) and Art and Design (Photography) and Art and Design (Textile Design); counts cover the shared page |
| Art and Design (Photography) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | Shared paper page with Art and Design (3D Design) and Art and Design (Art, Craft and Design) and Art and Design (Fine Art) and Art and Design (Graphic Communication) and Art and Design (Textile Design); counts cover the shared page |
| Art and Design (Textile Design) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | Shared paper page with Art and Design (3D Design) and Art and Design (Art, Craft and Design) and Art and Design (Fine Art) and Art and Design (Graphic Communication) and Art and Design (Photography); counts cover the shared page |
| Biology A (Salters Nuffield) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 58 | 54 | 54 | 58 | 8 | Shared paper page with Biology B; counts cover the shared page |
| Biology B | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 58 | 54 | 54 | 58 | 8 | Shared paper page with Biology A (Salters Nuffield); counts cover the shared page |
| Business | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 |  |
| Chemistry | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 29 | 27 | 27 | 29 | 4 |  |
| Chinese | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 19 | 16 | 18 | 19 | 4 |  |
| Design and Technology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 12 | 7 | 7 | 12 | 10 |  |
| Drama and Theatre | Overall + 3 option routes | 2019, 2022–2026 (6) | 9 | 54 | 8 (2018–2025) | 18 | 8 | 8 | 18 | 20 |  |
| Economics A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 |  |
| Economics B | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 |  |
| English Language | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 26 | 18 | 18 | 26 | 16 |  |
| English Language & Literature | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 35 | 27 | 27 | 35 | 16 |  |
| English Literature | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 34 | 27 | 27 | 34 | 14 |  |
| French | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 22 | 18 | 22 | 22 | 4 |  |
| Further Mathematics | Overall + 10 option routes | 2019, 2022–2026 (6) | 66 | 396 | 7 (2019–2025) | 70 | 70 | 70 | 69 | 1 |  |
| Geography | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 30 | 24 | 24 | 30 | 12 |  |
| German | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 22 | 18 | 22 | 22 | 4 |  |
| Greek | Overall | 2022–2026 (5) | 5 | 30 | 5 (2020, 2022–2025) | 15 | 15 | 15 | 15 | 0 |  |
| Gujarati | Overall | 2022–2026 (5) | 5 | 30 | 4 (2022–2025) | 12 | 12 | 12 | 12 | 0 |  |
| History | Overall + 96 option routes | 2019, 2022–2026 (6) | 441 | 2646 | 9 (2017–2025) | 237 | 230 | 230 | 237 | 14 |  |
| History of Art | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 14 | 14 | 12 | 14 | 2 |  |
| Italian | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 19 | 15 | 19 | 19 | 4 |  |
| Japanese | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 |  |
| Mathematics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 31 | 31 | 31 | 31 | 0 |  |
| Music | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2018–2025) | 21 | 11 | 8 | 20 | 24 |  |
| Music Technology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 24 | 14 | 14 | 24 | 20 |  |
| Persian | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 |  |
| Physical Education | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 28 | 16 | 16 | 28 | 24 |  |
| Physics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 29 | 27 | 27 | 29 | 4 |  |
| Politics | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 7 (2019–2025) | 28 | 28 | 28 | 28 | 0 |  |
| Portuguese | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 |  |
| Psychology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 |  |
| Religious Studies | Overall + 12 option routes | 2019, 2022–2026 (6) | 64 | 384 | 8 (2018–2025) | 65 | 65 | 65 | 63 | 2 |  |
| Russian | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 19 | 15 | 18 | 19 | 5 |  |
| Spanish | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 22 | 18 | 22 | 22 | 4 |  |
| Statistics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 21 | 21 | 21 | 21 | 0 |  |
| Turkish | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 |  |
| Urdu | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 |  |

## AL — OCR

| Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes |
| --- | --- | --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Ancient History | Overall + 9 option routes | 2019, 2022–2026 (6) | 33 | 198 | 5 (2021–2025) | 30 | 30 | 30 | 24 | 6 |  |
| Art and Design | Overall | 2019, 2023–2026 (5) | 5 | 30 | 1 (2019) | 1 | 1 | 0 | 0 | 2 |  |
| Biology A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 23 | 4 |  |
| Biology B (Advancing Biology) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 18 | 9 |  |
| Business | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| Chemistry A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 24 | 3 |  |
| Chemistry B (Salters) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 24 | 3 |  |
| Classical Civilisation | Overall + 16 option routes | 2019, 2022–2026 (6) | 102 | 612 | 5 (2021–2025) | 45 | 45 | 45 | 36 | 9 |  |
| Classical Greek | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 20 | 20 | 20 | 16 | 4 |  |
| Computer Science | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 10 | 10 | 10 | 10 | 0 |  |
| Design and Technology | Overall + 3 option routes | 2019, 2022–2026 (6) | 24 | 144 | 5 (2021–2025) | 30 | 30 | 30 | 15 | 15 |  |
| Drama and Theatre | Overall | 2019, 2022–2026 (6) | 6 | 36 | 4 (2022–2025) | 34 | 30 | 30 | 20 | 22 |  |
| Economics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| English Language | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 |  |
| English Language and Literature (EMC) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| English Literature | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 14 | 10 | 10 | 14 | 8 |  |
| Film Studies | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 |  |
| Further Mathematics A | Overall + 6 option routes | 2019, 2022–2026 (6) | 42 | 252 | 7 (2019–2025) | 42 | 42 | 42 | 32 | 10 |  |
| Further Mathematics B (MEI) | Overall + 30 option routes | 2019, 2022–2026 (6) | 161 | 966 | 7 (2019–2025) | 62 | 62 | 61 | 40 | 23 |  |
| Geography | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| Geology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| History A | Overall + 69 option routes | 2019, 2022–2026 (6) | 75 | 450 | 6 (2018, 2021–2025) | 298 | 294 | 294 | 160 | 146 |  |
| Latin | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 20 | 20 | 20 | 16 | 4 |  |
| Law (H415) | Overall | 2019 (1) | 1 | 6 | Shared page with H418 (no H415 rows) | 0 | 0 | 0 | 0 | 0 | Legacy H415 boundary; OCR Law page carries H418 papers only, so no H415 paper counts are attributed here |
| Law (H418) | Overall + 2 option routes | 2022–2026 (5) | 11 | 66 | 4 (2022–2025) | 16 | 16 | 16 | 16 | 0 | Shared paper page with Law (H415); counts cover the shared page |
| Mathematics A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 24 | 24 | 23 | 24 | 1 |  |
| Mathematics B (MEI) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 24 | 24 | 24 | 24 | 0 |  |
| Media Studies | Overall | 2019, 2022–2026 (6) | 6 | 36 | 3 (2023–2025) | 6 | 6 | 6 | 6 | 0 |  |
| Music | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 5 | 5 | 5 | 4 | 1 |  |
| Physical Education | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| Physics A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 24 | 3 |  |
| Physics B (Advancing Physics) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 21 | 6 |  |
| Psychology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |
| Religious Studies | Overall + 1 option route | 2019, 2022–2026 (6) | 7 | 42 | 5 (2021–2025) | 34 | 34 | 34 | 24 | 10 |  |
| Sociology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 |  |

## Component completeness

The check compares exam components, per tier, with the three most recent June series that have boundaries. It found 9 missing whole components. All are recorded as not published by the board:

| Level | Board | Subject | Tier | June series | Missing component | Rule |
| --- | --- | --- | --- | --- | --- | --- |
| GCSE | AQA | Biology | Higher | 2018 | 2H | `aqa-gcse-biology-2018-2h` |
| GCSE | AQA | Chemistry | Foundation | 2019 | 2F | `aqa-gcse-chemistry-2019-paper2` |
| GCSE | AQA | Chemistry | Higher | 2019 | 2H | `aqa-gcse-chemistry-2019-paper2` |
| GCSE | AQA | Mathematics | Foundation | 2019 | 3F | `aqa-gcse-maths-2019-3f` |
| GCSE | AQA | Physics | Foundation | 2018 | 1F | `aqa-gcse-physics-2018-paper1` |
| GCSE | AQA | Physics | Higher | 2018 | 1H | `aqa-gcse-physics-2018-paper1` |
| GCSE | AQA | Physics | Higher | 2019 | 1H | `aqa-gcse-physics-2019-1h` |
| GCSE | Edexcel | Religious Studies A | Overall | 2022 | Paper 2D | `edexcel-gcse-rs-a-2022-2d` |
| A-Level | AQA | Biology | Overall | 2019 | 1 | `aqa-al-biology-2019-paper1` |

The other 34 component exceptions cover component-code or option-route changes between series (for example OCR component renumbering in 2022 and Edexcel History option changes). Every remaining gap, including these component rows, is listed individually in [`remaining-gaps.csv`](remaining-gaps.csv).

## Paper-only subjects (no boundary table)

These Double Science qualifications use the Double award tier and publish paired grades (9-9 … 1-1) that the nine-column single-grade boundary schema cannot hold. They are included in the paper library and catalogue, with no boundary table or calculator.

| Level | Board | Subject | Papers | QP | MS | ER | Missing docs (covered) | Paper series |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| GCSE | AQA | Combined Science: Trilogy | 87 | 86 | 85 | 73 | 17 | 8 (2018–2025) |
| GCSE | AQA | Combined Science: Synergy | 52 | 50 | 52 | 36 | 18 | 8 (2018–2025) |
| GCSE | Edexcel | Combined Science (1SC0) | 72 | 72 | 72 | 72 | 0 | 6 (2020–2025) |
| GCSE | OCR | Combined Science A (Gateway Science) (J250) | 96 | 96 | 96 | 77 | 19 | 8 (2018–2025) |
| GCSE | OCR | Combined Science B (Twenty First Century Science) (J260) | 64 | 64 | 64 | 48 | 16 | 8 (2018–2025) |

## Gaps found and filled in this audit

1. **Boundary row added**: Edexcel GCSE English Language 2.0 (`1EN2`), June 2022, was missing from `data/grade-boundaries-gcse.csv`; added from Pearson's official June 2022 boundary PDF (max 160; 9=124, 8=115, 7=106, 6=93, 5=80, 4=68, 3=48, 2=29, 1=10). The GCSE dataset went from 1,080 to 1,081 subject-series (3,475 CSV data rows).
2. **Official document links recovered by parser/importer fixes**: 623 new official URLs compared with the previous commit (318 GCSE, 305 A-Level). The AQA filename parser now handles older no-prefix names, clean copies (CR), booklets (BK), `W-MS`, modified/large-print copies, dotted version numbers and four-letter months. AQA import fixes normalise MFL paper codes (1F/1H style to LF/LH style), split legacy option labels (History, MFL speaking, Computer Science languages), and merge paper labels (including NEA components). Recovered documents by subject are listed below.
3. **OCR fixes**: OCR A-Level question papers for Chemistry B (Salters) H433/02 and Classical Civilisation H408/23 that OCR mislabelled January 2024 were moved onto their matching June 2024 rows, completing those rows with their mark scheme and examiner report. AQA A-Level Computer Science 7517 examiner reports published under code `1AE` are attached to Paper 1. OCR GCSE supplementary non-paper files (errata, post-exam corrections, resource/formula booklets, teacher instructions and notices to centres) were removed from paper rows; out-of-scope OCR A-Level legacy-specification rows (pre-reform codes, 2012–2018) were dropped from current-spec pages.
4. **Exception registry added**: `src/data/paper-exceptions.json` records 18 missing subjects, 5 paper-only subjects, 101 paper-gap rules, 18 coverage rules and 14 component rules, each with an explicit reason and note. `npm run data:verify` now fails on any missing grade ladder value, any unmatched QP/MS/ER gap, any boundary/paper mismatch or any undeclared missing/paper-only subject.

### Official document links recovered (new URLs since previous commit)

| Level | Board | Subject | QP added | MS added | ER added |
| --- | --- | --- | ---: | ---: | ---: |
| AL | AQA | Accounting | 0 | 2 | 0 |
| AL | AQA | Art & Design | 6 | 0 | 0 |
| AL | AQA | Bengali | 0 | 3 | 0 |
| AL | AQA | Biology | 8 | 8 | 0 |
| AL | AQA | Business | 0 | 3 | 0 |
| AL | AQA | Chemistry | 0 | 12 | 0 |
| AL | AQA | Computer Science | 1 | 2 | 0 |
| AL | AQA | Dance | 1 | 1 | 0 |
| AL | AQA | Design and Technology | 1 | 4 | 0 |
| AL | AQA | Drama | 0 | 1 | 0 |
| AL | AQA | Economics | 1 | 3 | 0 |
| AL | AQA | English Language | 2 | 2 | 0 |
| AL | AQA | English Language and Literature | 2 | 3 | 0 |
| AL | AQA | English Literature A | 0 | 2 | 0 |
| AL | AQA | English Literature B | 1 | 4 | 0 |
| AL | AQA | Environmental Science | 7 | 2 | 0 |
| AL | AQA | French | 0 | 2 | 0 |
| AL | AQA | Further Mathematics | 0 | 10 | 0 |
| AL | AQA | Geography | 1 | 2 | 0 |
| AL | AQA | German | 0 | 2 | 0 |
| AL | AQA | History | 73 | 28 | 0 |
| AL | AQA | Law | 0 | 4 | 0 |
| AL | AQA | Mathematics | 0 | 9 | 0 |
| AL | AQA | Media Studies | 9 | 2 | 0 |
| AL | AQA | Music | 5 | 3 | 0 |
| AL | AQA | Panjabi | 0 | 3 | 0 |
| AL | AQA | Philosophy | 0 | 2 | 0 |
| AL | AQA | Physical Education | 0 | 2 | 0 |
| AL | AQA | Physics | 0 | 32 | 0 |
| AL | AQA | Polish | 1 | 3 | 0 |
| AL | AQA | Politics | 2 | 3 | 0 |
| AL | AQA | Psychology | 0 | 3 | 0 |
| AL | AQA | Religious Studies | 6 | 9 | 0 |
| AL | AQA | Sociology | 0 | 3 | 0 |
| AL | AQA | Spanish | 0 | 3 | 1 |
| GCSE | AQA | Art & Design (3D Design) | 1 | 0 | 0 |
| GCSE | AQA | Art & Design (Art Craft & Design) | 1 | 0 | 0 |
| GCSE | AQA | Art & Design (Fine Art) | 1 | 0 | 0 |
| GCSE | AQA | Art & Design (Graphic Comm) | 1 | 0 | 0 |
| GCSE | AQA | Art & Design (Photography) | 1 | 0 | 0 |
| GCSE | AQA | Art & Design (Textiles Design) | 1 | 0 | 0 |
| GCSE | AQA | Bengali | 14 | 9 | 0 |
| GCSE | AQA | Biology | 2 | 5 | 0 |
| GCSE | AQA | Business | 0 | 2 | 0 |
| GCSE | AQA | Chemistry | 0 | 10 | 0 |
| GCSE | AQA | Chinese (Spoken Mandarin) | 8 | 6 | 0 |
| GCSE | AQA | Citizenship Studies | 1 | 2 | 0 |
| GCSE | AQA | Combined Science: Synergy | 0 | 12 | 0 |
| GCSE | AQA | Combined Science: Trilogy | 1 | 27 | 0 |
| GCSE | AQA | Dance | 2 | 1 | 0 |
| GCSE | AQA | Design & Technology | 0 | 1 | 0 |
| GCSE | AQA | Drama | 3 | 1 | 0 |
| GCSE | AQA | Economics | 0 | 2 | 0 |
| GCSE | AQA | Engineering | 0 | 1 | 0 |
| GCSE | AQA | English Language | 5 | 2 | 0 |
| GCSE | AQA | English Literature | 4 | 2 | 0 |
| GCSE | AQA | Food Preparation & Nutrition | 0 | 1 | 0 |
| GCSE | AQA | Geography | 7 | 3 | 0 |
| GCSE | AQA | History | 0 | 16 | 0 |
| GCSE | AQA | Italian | 6 | 6 | 0 |
| GCSE | AQA | Mathematics | 1 | 41 | 0 |
| GCSE | AQA | Media Studies | 7 | 2 | 0 |
| GCSE | AQA | Modern Hebrew | 6 | 9 | 0 |
| GCSE | AQA | Music | 7 | 3 | 0 |
| GCSE | AQA | Panjabi | 6 | 9 | 0 |
| GCSE | AQA | Physical Education | 0 | 2 | 0 |
| GCSE | AQA | Physics | 0 | 9 | 0 |
| GCSE | AQA | Polish | 1 | 6 | 0 |
| GCSE | AQA | Psychology | 0 | 2 | 0 |
| GCSE | AQA | Religious Studies (Short Course) | 0 | 5 | 0 |
| GCSE | AQA | Religious Studies A | 0 | 9 | 0 |
| GCSE | AQA | Religious Studies B | 0 | 4 | 0 |
| GCSE | AQA | Sociology | 1 | 2 | 0 |
| GCSE | AQA | Statistics | 2 | 5 | 0 |
| GCSE | AQA | Urdu | 4 | 6 | 1 |
| **Total** | | | **221** | **400** | **2** |

Removed links compared with the previous commit: 473 (GCSE: 87; A-Level OCR legacy specs: 386). GCSE removals are OCR supplementary non-paper files and duplicate/old AQA rows; A-Level removals are out-of-scope OCR legacy pre-reform specification rows.

## Remaining gaps: subjects with no public papers

| Level | Board | Subject | Reason | Note |
| --- | --- | --- | --- | --- |
| GCSE | AQA | Computer Science (8520) | not published by the board | Legacy specification retired; AQA no longer lists 8520 past papers on its public website. Use Computer Science 8525. |
| GCSE | AQA | French (8652) | not published by the board | First examined June 2026. AQA has published sample assessment materials only; the papers are not public yet. |
| GCSE | AQA | French (8658) | not published by the board | AQA removed legacy 8658 past papers from its public website on 1 December 2026; they remain only on secure Centre Services. |
| GCSE | AQA | German (8662) | not published by the board | First examined June 2026. AQA has published sample assessment materials only; the papers are not public yet. |
| GCSE | AQA | German (8668) | not published by the board | AQA removed legacy 8668 past papers from its public website on 1 December 2026; they remain only on secure Centre Services. |
| GCSE | AQA | Spanish (8692) | not published by the board | First examined June 2026. AQA has published sample assessment materials only; the papers are not public yet. |
| GCSE | AQA | Spanish (8698) | not published by the board | AQA removed legacy 8698 past papers from its public website on 1 December 2026; they remain only on secure Centre Services. |
| GCSE | Edexcel | French (1FR1) | not published by the board | First examined June 2026. Pearson lists 2026 papers and mark schemes only behind secure Edexcel Online login; sample assessment materials are public. |
| GCSE | Edexcel | German (1GN1) | not published by the board | First examined June 2026. Pearson lists 2026 papers and mark schemes only behind secure Edexcel Online login; sample assessment materials are public. |
| GCSE | Edexcel | Spanish (1SP1) | not published by the board | First examined June 2026. Pearson lists 2026 papers and mark schemes only behind secure Edexcel Online login; sample assessment materials are public. |
| GCSE | OCR | Art & Design: 3D Design | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers. |
| GCSE | OCR | Art & Design: Art, Craft & Design | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers. |
| GCSE | OCR | Art & Design: Critical & Contextual Studies | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers. |
| GCSE | OCR | Art & Design: Fine Art | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers. |
| GCSE | OCR | Art & Design: Graphic Communication | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers. |
| GCSE | OCR | Art & Design: Photography | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers. |
| GCSE | OCR | Art & Design: Textile Design | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers. |
| GCSE | OCR | Computer Science (J276) | not published by the board | Legacy specification replaced by J277; OCR's J276 pages redirect to J277 and legacy papers are available only through Interchange or the OCR past-paper finder. |

## Remaining gaps: paper QP/MS/ER documents

These are the missing document links that remain. They are not download failures: each is recorded by a rule as board non-publication, outside the bundled boundary scope, or a non-paper row. Counts are the exact number of missing QP/MS/ER fields matched by each rule.

| Rule | Level | Board | Subject filter | Series filter | Code filter | Documents | Matched | Reason | Note |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- |
| resit-er-2020-2021 | * | * | — | `^November 202[01]$` | — | er | 717 | not published by the board | Boards did not publish examiner reports for many papers in the November 2020 and November 2021 resit series; where a report is published on the board page it is included. Both series were affected by the COVID-19 exam arrangements. |
| aqa-gcse-art-nea | GCSE | AQA | `^Art & Design \(` | — | — | qp/ms/er | 60 | not published by the board | Art and Design is assessed by NEA/portfolio and an externally set assignment; AQA publishes no question papers, mark schemes or component examiner reports. |
| aqa-gcse-nea-components | GCSE | AQA | `^(Dance|Drama|Media Studies|Physical Education)$` | — | `^(C|X)$` | qp/ms | 40 | not published by the board | Coursework, performance and externally set assignment components are non-exam assessment; there are no public question papers or mark schemes. |
| aqa-gcse-dt-engineering-nea | GCSE | AQA | `^(Design & Technology|Engineering)$` | — | `^(C|CE)$` | qp/ms | 16 | not published by the board | NEA coursework/design and make task: no public question paper or mark scheme exists. |
| aqa-gcse-food-nea | GCSE | AQA | `^Food Preparation & Nutrition$` | — | `^(C|NEA)$` | qp/ms | 8 | not published by the board | NEA food investigation and preparation task: no public question paper or mark scheme exists. |
| aqa-gcse-music-nea | GCSE | AQA | `^Music$` | — | `^(C|P|CE|PE)$` | qp/ms/er | 17 | not published by the board | Composing and performing components are non-exam assessment; mark schemes and examiner reports are not published for these components. |
| aqa-gcse-english-speaking | GCSE | AQA | `^English Language$` | — | `^(C|3)$` | qp/ms | 14 | not published by the board | Spoken language endorsement (NEA): no question paper or mark scheme is published. |
| aqa-gcse-english-p2-nov2023 | GCSE | AQA | `^English Language$` | `^November 2023$` | `^2$` | qp | 1 | not published by the board | AQA's November 2023 page lists the paper 2 mark scheme and examiner report only; no question paper is published. |
| aqa-gcse-media-p2-2025 | GCSE | AQA | `^Media Studies$` | `^June 2025$` | `^2$` | qp | 1 | not published by the board | AQA lists only modified-format and teacher-notes versions of the June 2025 Paper 2 question paper, not a standard question paper. |
| aqa-gcse-mfl-speaking | GCSE | AQA | `^(Italian|Bengali|Urdu|Chinese \(Spoken Mandarin\)|Panjabi|Polish)$` | — | `^S[FH]$` | qp | 47 | not published by the board | Speaking tests are not published as public question papers (secure/teacher access only). |
| aqa-gcse-italian-speaking-2022 | GCSE | AQA | `^Italian$` | `^June 2022$` | `^S[FH]$` | er | 2 | not published by the board | No speaking examiner report is published for June 2022. |
| aqa-gcse-italian-2fh-report | GCSE | AQA | `^Italian$` | — | `^2FH$` | qp/ms/er | 2 | not a paper row | Legacy tier-combined examiner report row for 2022; there is no separate Paper 2FH question paper or mark scheme. |
| aqa-gcse-modern-hebrew-foundation-er | GCSE | AQA | `^Modern Hebrew$` | — | `^[LRSW]F$` | er | 16 | not published by the board | AQA does not publish Foundation-tier examiner reports for Modern Hebrew (8678); Higher-tier reports are published. |
| aqa-gcse-modern-hebrew-speaking-qp | GCSE | AQA | `^Modern Hebrew$` | — | `^S[FH]$` | qp | 8 | not published by the board | Modern Hebrew speaking is teacher-conducted/endorsed assessment; AQA publishes no question paper for the speaking components. |
| aqa-gcse-modern-hebrew-2023-lf-qp | GCSE | AQA | `^Modern Hebrew$` | `^June 2023$` | `^LF$` | qp | 1 | not published by the board | AQA lists only the modified large-print (MQP) question paper for 8678/LF in June 2023; no standard question paper is published. |
| aqa-gcse-panjabi-wh-ms-2025 | GCSE | AQA | `^Panjabi$` | `^June 2025$` | `^WH$` | ms | 1 | not published by the board | AQA's June 2025 page lists the question paper and examiner report for Writing Higher but no mark scheme. |
| aqa-gcse-food-2019 | GCSE | AQA | `^Food Preparation & Nutrition$` | `^June 2019$` | `^W$` | qp/er | 2 | not published by the board | AQA's June 2019 page publishes the written-paper mark scheme only; no question paper or examiner report is listed. |
| aqa-gcse-engineering-w-er-2025 | GCSE | AQA | `^Engineering$` | `^June 2025$` | `^W$` | er | 1 | not published by the board | No written-paper examiner report is published for June 2025. |
| aqa-gcse-combined-2022-ms | GCSE | AQA | `^Combined Science: Trilogy$` | `^June 2022$` | `^C1[FH]$` | ms | 2 | not published by the board | AQA lists the Chemistry Paper 1 question papers and examiner reports but no mark schemes for June 2022. |
| aqa-gcse-combined-overall-2022 | GCSE | AQA | `^Combined Science: Trilogy$` | `^June 2022$` | `^C$` | qp/er | 2 | not published by the board | Report-only overall coursework row; no question paper exists and no examiner report is published. |
| aqa-gcse-trilogy-c1f-2019 | GCSE | AQA | `^Combined Science: Trilogy$` | `^June 2019$` | `^C1F$` | er | 1 | not published by the board | No Chemistry Paper 1 Foundation examiner report is published for June 2019. |
| aqa-gcse-synergy-2023-qp | GCSE | AQA | `^Combined Science: Synergy$` | `^June 2023$` | `^3[FH]$` | qp | 2 | not published by the board | AQA's June 2023 page lists mark schemes and examiner reports only for Paper 3. |
| aqa-gcse-cs-nov2020 | GCSE | AQA | `^Computer Science \(8525\)$` | `^November 2020$` | `^[12]$` | qp/ms | 4 | not published by the board | AQA lists examiner reports only for the November 2020 series; no question papers or mark schemes are public. |
| aqa-gcse-chem-jun2021 | GCSE | AQA | `^Chemistry$` | `^June 2021$` | `^1H$` | qp/er | 2 | not published by the board | AQA's June 2021 page lists a mark scheme only for Chemistry Paper 1 Higher (2021 GCSE exams were cancelled). |
| aqa-gcse-business-er-2024 | GCSE | AQA | `^Business$` | `^June 2024$` | — | er | 2 | not published by the board | No examiner reports are published for June 2024 Business papers. |
| aqa-gcse-economics-er-2022 | GCSE | AQA | `^Economics$` | `^June 2022$` | — | er | 1 | not published by the board | No examiner reports are published for June 2022 Economics papers. |
| aqa-gcse-sociology-er-2024 | GCSE | AQA | `^Sociology$` | `^June 2024$` | — | er | 2 | not published by the board | No examiner reports are published for June 2024 Sociology papers. |
| aqa-gcse-biology-er-2022 | GCSE | AQA | `^Biology$` | `^June 2022$` | — | er | 2 | not published by the board | No examiner reports are published for June 2022 Biology Paper 1 Foundation or Higher. |
| aqa-gcse-statistics-2023-er | GCSE | AQA | `^Statistics$` | `^June 2023$` | `^2H$` | er | 1 | not published by the board | No examiner report is published for June 2023 Statistics Paper 2 Higher. |
| aqa-gcse-statistics-2019 | GCSE | AQA | `^Statistics$` | `^June 2019$` | `^1[FH]$` | ms | 2 | not published by the board | AQA's June 2019 page lists only the Paper 2 Foundation mark scheme; Paper 1 mark schemes are not published. |
| aqa-gcse-statistics-2019-p2h | GCSE | AQA | `^Statistics$` | `^June 2019$` | `^2H$` | qp/ms | 2 | not published by the board | AQA's June 2019 page lists an examiner report only for Paper 2 Higher; no question paper or mark scheme is published. |
| aqa-al-art-nea | AL | AQA | `^Art & Design$` | — | — | qp/ms/er | 38 | not published by the board | A-Level Art and Design is a non-exam portfolio assessment; AQA publishes no question papers or mark schemes and not every component report. |
| aqa-al-nea-components | AL | AQA | `^(Computer Science|English Language|English Language and Literature|English Literature A|English Literature B|Media Studies|Physical Education)$` | — | `^C$` | qp/ms | 56 | not published by the board | Coursework/NEA component: no public question paper or mark scheme exists. |
| aqa-al-nea-cx | AL | AQA | `^(Dance|Drama)$` | — | `^(C|X)$` | qp/ms | 21 | not published by the board | Performance/choreography/devising NEA: no public question paper or mark scheme exists. |
| aqa-al-nea-ce | AL | AQA | `^Design and Technology$` | — | `^(C|CE)$` | qp/ms | 16 | not published by the board | Design and make NEA: no public question paper or mark scheme exists. |
| aqa-al-geography-history-nea | AL | AQA | `^(Geography|History)$` | — | `^(3|C)$` | qp/ms | 16 | not published by the board | Geographical investigation / historical investigation NEA: no public question paper or mark scheme exists. |
| aqa-al-music-nea | AL | AQA | `^Music$` | — | `^(C|P|CE)$` | qp/ms | 16 | not published by the board | Performance and composition NEA components: no public question papers or mark schemes exist. |
| aqa-al-mfl-speaking | AL | AQA | `^(French|German|Spanish|Panjabi)$` | — | `^3$` | qp | 13 | not published by the board | Oral/speaking examination is not published as a public question paper (teacher/visiting examiner access only). |
| aqa-al-small-languages-er | AL | AQA | `^(Bengali|Biblical Hebrew|Modern Hebrew)$` | — | — | er | 36 | not published by the board | AQA publishes question papers and mark schemes for these small-entry languages but no examiner reports. |
| aqa-al-history-er | AL | AQA | `^History$` | — | — | er | 22 | not published by the board | AQA publishes examiner reports for selected History options only; many optional papers have no published report. |
| aqa-al-rs-er | AL | AQA | `^Religious Studies$` | — | — | er | 10 | not published by the board | AQA does not publish examiner reports for every RS option and series. |
| aqa-al-physics-er | AL | AQA | `^Physics$` | — | — | er | 4 | not published by the board | No examiner reports are published for Paper 3BE (Turning Points) or for some November series. |
| aqa-al-single-gaps | AL | AQA | `^(Economics|English Literature A|Philosophy|Polish|Sociology|Spanish)$` | `^(June 2024|June 2025)$` | — | er | 7 | not published by the board | Checked against AQA's assessment page: the examiner report for this paper/series is not listed. |
| aqa-al-further-maths-ms-2022 | AL | AQA | `^Further Mathematics$` | `^June 2022$` | `^2$` | ms | 1 | not published by the board | No mark scheme is listed for Further Mathematics Paper 2 in June 2022. |
| aqa-al-politics-qp-2025 | AL | AQA | `^Politics$` | `^June 2025$` | `^1$` | qp | 1 | not published by the board | AQA's June 2025 page lists the Paper 1 mark scheme and examiner report but no question paper. |
| aqa-al-psychology-3r-2020 | AL | AQA | `^Psychology$` | `^November 2020$` | `^3R$` | qp/ms | 2 | not published by the board | AQA lists only the examiner report for Paper 3R in November 2020; no question paper or mark scheme is public. |
| edexcel-gcse-art-nea | GCSE | Edexcel | `^(Art & Design:|Art, Craft & Design)` | — | — | qp/ms/er | 126 | not published by the board | Art and Design is NEA/portfolio plus an externally set assignment; Pearson publishes no question papers, mark schemes or component examiner reports. |
| edexcel-gcse-mfl-speaking | GCSE | Edexcel | `^(Arabic|Chinese|French|German|Greek|Gujarati|Italian|Japanese|Persian|Portuguese|Russian|Spanish|Turkish|Urdu) \(` | — | `^Paper 2[FH]?$` | qp/ms | 270 | not published by the board | Speaking tests are not published publicly; teacher-conducted speaking materials are secure. |
| edexcel-gcse-mfl-er | GCSE | Edexcel | `^(Arabic|Chinese|French|German|Greek|Gujarati|Italian|Japanese|Persian|Portuguese|Russian|Spanish|Turkish|Urdu) \(` | — | — | er | 5 | not published by the board | Pearson does not publish examiner reports for some option/series entries (for example Arabic/Urdu Paper 3 2019 and Portuguese Paper 1 2022). |
| edexcel-gcse-secure-ms-nov2021 | GCSE | Edexcel | `^(Persian|Religious Studies B|Spanish)` | `^November 2021$` | — | ms | 4 | not published by the board | Pearson lists these November 2021 mark schemes only behind its secure Edexcel Online login; the public URLs redirect to login. |
| edexcel-gcse-music-nea | GCSE | Edexcel | `^Music \(01 02 03\)$` | — | — | qp/ms/er | 23 | not published by the board | Performing and composing components are NEA; Pearson publishes no question papers or mark schemes for these components. |
| edexcel-gcse-drama-nea | GCSE | Edexcel | `^Drama \(01 02 03\)$` | — | `^Paper [12]$` | qp/ms | 24 | not published by the board | Devising and performance components are NEA; no public question papers or mark schemes exist. |
| edexcel-gcse-drama-p3-2020 | GCSE | Edexcel | `^Drama \(01 02 03\)$` | `^November 2020$` | `^Paper 3$` | qp | 1 | not published by the board | No question paper is published for the November 2020 Paper 3. |
| edexcel-gcse-pe-nea | GCSE | Edexcel | `^Physical Education \(01 02 03 04\)$` | — | `^Paper [34]$` | qp/ms | 24 | not published by the board | Practical performance and personal exercise programme are NEA; no public question papers or mark schemes exist. |
| edexcel-gcse-pe-short-nea | GCSE | Edexcel | `^Physical Education \(Short Course\)` | — | `^Paper 2$` | qp/ms | 2 | not published by the board | Practical performance NEA component: no public question paper or mark scheme exists. |
| edexcel-gcse-dt-nea | GCSE | Edexcel | `^Design & Technology$` | — | `^Paper 2$` | qp/ms | 10 | not published by the board | Design and make NEA component: no public question paper or mark scheme exists. |
| edexcel-gcse-dt-reports | GCSE | Edexcel | `^Design & Technology$` | — | — | er | 6 | not published by the board | Pearson does not publish examiner reports for every D&T specialism/series. |
| edexcel-gcse-dt-all-specialisms | GCSE | Edexcel | `^Design & Technology$` | — | `^All specialisms$` | qp/ms/er | 2 | not a paper row | Report-only whole-cohort row; there is no question paper or mark scheme with this code. |
| edexcel-gcse-english-speaking | GCSE | Edexcel | `^English Language` | — | `^Spoken language endorsement$` | qp/ms | 34 | not published by the board | Spoken language endorsement is NEA: no question paper or mark scheme is published. |
| edexcel-gcse-history-unit4-2017 | GCSE | Edexcel | `^History$` | `^June 2017$` | `^History A: Unit 4$` | qp/ms | 2 | not published by the board | Legacy 2017 History A Unit 4 row; Pearson publishes no question paper or mark scheme for it. |
| edexcel-gcse-maths-report-rows | GCSE | Edexcel | `^Mathematics` | — | `^(Chief examiner report|Whole course)$` | qp/ms/er | 6 | not a paper row | Report-only record; there is no question paper or mark scheme for this row. |
| edexcel-gcse-rs-a-er | GCSE | Edexcel | `^Religious Studies A$` | — | — | er | 3 | not published by the board | Pearson does not publish an examiner report for every RS option/series. |
| edexcel-gcse-rs-b-er | GCSE | Edexcel | `^Religious Studies B$` | — | — | er | 9 | not published by the board | Pearson does not publish an examiner report for every RS option/series. |
| edexcel-gcse-rs-b-qp | GCSE | Edexcel | `^Religious Studies B$` | `^(June 2023|June 2024)$` | `^Paper 3[AF]$` | qp | 3 | not published by the board | Pearson does not list question papers for these RS B Paper 3 options in 2023/2024 (the 2024 mark schemes are listed). |
| edexcel-gcse-rs-b-short-er | GCSE | Edexcel | `^Religious Studies B \(Short Course\)$` | — | — | er | 5 | not published by the board | Pearson does not publish examiner reports for all Short Course option/series entries. |
| edexcel-al-art-nea | AL | Edexcel | `^Art & Design$` | — | — | qp/ms/er | 28 | not published by the board | A-Level Art and Design is NEA/portfolio plus an externally set assignment; Pearson publishes no question papers, mark schemes or component reports. |
| edexcel-al-practical-endorsement | AL | Edexcel | `^(Biology|Chemistry|Physics)$` | — | `^E$` | qp/ms | 16 | not published by the board | Practical endorsement is teacher-assessed NEA; no public question paper or mark scheme exists. |
| edexcel-al-mfl-speaking | AL | Edexcel | `^(Chinese|French|German|Italian|Russian|Spanish)$` | — | `^03$` | qp/ms | 25 | not published by the board | Speaking examination is not publicly published; 2019 mark schemes for Chinese and Russian are also not public. |
| edexcel-al-drama-nea | AL | Edexcel | `^Drama and Theatre$` | — | `^(Paper 1|Paper 2|01|02|2A|2B)$` | qp/ms | 20 | not published by the board | Devising and text-in-performance components are NEA; no public question papers or mark schemes exist. |
| edexcel-al-english-nea | AL | Edexcel | `^(English Language|English Language and Literature|English Literature)$` | — | `^(Paper 3|Paper 4|03|04)$` | qp/ms | 46 | not published by the board | Coursework/NEA component: no public question paper or mark scheme exists. |
| edexcel-al-geography-nea | AL | Edexcel | `^Geography$` | — | `^(Paper 4|04)$` | qp/ms | 12 | not published by the board | Independent investigation NEA: no public question paper or mark scheme exists. |
| edexcel-al-history-nea | AL | Edexcel | `^History$` | — | `^(Paper 4|04)$` | qp/ms | 14 | not published by the board | Historical enquiry NEA: no public question paper or mark scheme exists. |
| edexcel-al-music-tech-nea | AL | Edexcel | `^Music Technology$` | — | `^(Paper 1|Paper 2|01|02)$` | qp/ms | 20 | not published by the board | Sequencing/recording and composing/technology-based NEA components: no public question papers or mark schemes exist. |
| edexcel-al-music-nea | AL | Edexcel | `^Music$` | — | — | qp/ms/er | 24 | not published by the board | Performance and composition components are NEA; Pearson publishes no question papers or mark schemes and some examiner reports are absent. |
| edexcel-al-pe-nea | AL | Edexcel | `^Physical Education$` | — | `^(Paper 3|Paper 4|03|04)$` | qp/ms | 24 | not published by the board | Practical performance and performance analysis are NEA; no public question papers or mark schemes exist. |
| edexcel-al-product-design-nea | AL | Edexcel | `^Product Design$` | — | `^(Paper 2|02)$` | qp/ms | 10 | not published by the board | Design and make NEA: no public question paper or mark scheme exists. |
| edexcel-al-history-of-art-ms-2023 | AL | Edexcel | `^History of Art$` | `^June 2023$` | — | ms | 2 | not published by the board | Pearson lists the June 2023 History of Art mark schemes only behind its secure Edexcel Online login; the public URLs redirect to login. |
| edexcel-al-rs-er | AL | Edexcel | `^Religious Studies$` | — | — | er | 2 | not published by the board | No examiner reports are published for these RS option/series entries. |
| edexcel-al-further-maths-er-2019 | AL | Edexcel | `^Further Mathematics$` | `^June 2019$` | `^3A` | er | 1 | not published by the board | No examiner report is published for Further Pure Mathematics 1 in June 2019. |
| ocr-gcse-history-er | GCSE | OCR | `^History [AB]$` | — | — | er | 24 | not published by the board | OCR publishes examiner reports for some History options only; missing options were checked against OCR's assessment page. |
| ocr-gcse-rs-er | GCSE | OCR | `^Religious Studies$` | — | — | er | 5 | not published by the board | OCR does not publish an examiner report for every RS option/series. |
| ocr-gcse-classical-greek-2025 | GCSE | OCR | `^Classical Greek$` | `^June 2025$` | `^03$` | er | 1 | not published by the board | No examiner report is published for Prose Literature B in June 2025. |
| ocr-gcse-combined-a-2025 | GCSE | OCR | `^Combined Science A` | `^June 2025$` | `^03$` | er | 1 | not published by the board | No examiner report is published for Paper 3 Foundation in June 2025. |
| ocr-gcse-maths-overall-report | GCSE | OCR | `^Mathematics \(J560[FH]\)$` | — | `^overall$` | qp/ms | 8 | not a paper row | Whole-qualification examiner report row; there is no question paper or mark scheme for it. |
| ocr-gcse-maths-2017-er | GCSE | OCR | `^Mathematics \(J560[FH]\)$` | `2017` | — | er | 12 | not published by the board | OCR published one whole-qualification examiner report for 2017 (the overall row) and no per-component reports. |
| ocr-gcse-drama-nea | GCSE | OCR | `^Drama$` | — | `^03$` | qp/ms | 8 | not published by the board | Presenting and performing texts is NEA; no public question paper or mark scheme exists. |
| ocr-gcse-english-spoken | GCSE | OCR | `^English Language$` | — | `^03$` | qp/ms | 2 | not published by the board | Spoken language endorsement is NEA; no public question paper or mark scheme exists. |
| ocr-al-legacy-er | AL | OCR | — | `^(June|November) (2017|2018|2019)$` | — | er | 23 | not published by the board | OCR does not publish examiner reports for these legacy 2017-2019 series. |
| ocr-al-maths-a-2018-ms | AL | OCR | `^Mathematics A$` | `^June 2018$` | `^01$` | ms | 1 | not published by the board | No mark scheme is published for H240/01 Pure mathematics in June 2018. |
| ocr-al-history-er | AL | OCR | `^History A$` | — | — | er | 79 | not published by the board | OCR publishes examiner reports for selected History options only; many optional papers have no published report. |
| ocr-al-history-nea | AL | OCR | `^History A$` | — | — | qp/ms | 8 | not published by the board | Topic based essay is NEA; no public question paper or mark scheme exists. |
| ocr-al-art-nea | AL | OCR | `^Art and Design$` | — | — | qp/ms/er | 1 | not published by the board | Art and Design is NEA/portfolio with an externally set task; no exam question papers or mark schemes are published. |
| ocr-al-dt-er | AL | OCR | `^Design and Technology$` | — | — | er | 9 | not published by the board | OCR does not publish examiner reports for these D&T endorsement components/series. |
| ocr-al-drama-er | AL | OCR | `^Drama and Theatre$` | — | — | er | 14 | not published by the board | OCR does not publish examiner reports for every Drama and Theatre option/series. |
| ocr-al-drama-nea | AL | OCR | `^Drama and Theatre$` | — | `^21$` | qp/ms | 8 | not published by the board | Exploring and performing texts is NEA; no public question paper or mark scheme exists. |
| ocr-al-english-lit-nea | AL | OCR | `^English Literature$` | — | `^03$` | qp/ms | 8 | not published by the board | Literature post-1900 is NEA coursework; no public question paper or mark scheme exists. |
| ocr-al-further-maths-b-er | AL | OCR | `^Further Mathematics B \(MEI\)$` | — | — | er | 4 | not published by the board | OCR does not publish examiner reports for unit Y436 Further pure with technology and for some 2020/2021 series. |
| ocr-al-further-maths-b-ms-2023 | AL | OCR | `^Further Mathematics B \(MEI\)$` | `^June 2023$` | — | ms | 1 | not published by the board | No mark scheme is published for Modelling with algorithms (Y433/01) in June 2023. |
| ocr-al-rs-er | AL | OCR | `^Religious Studies$` | — | — | er | 4 | not published by the board | OCR does not publish examiner reports for every RS option/series. |
| aqa-gcse-chemistry-nov21-1h-ms | GCSE | AQA | `^Chemistry$` | `^November 2021$` | `^1H$` | ms | 1 | not published by the board | AQA published the November 2021 Chemistry Paper 1 Higher question paper and examiner report, but no mark scheme is listed on the public assessment resources page. |
| ocr-gcse-rs-nov25-01-qp-ms | GCSE | OCR | `^Religious Studies$` | `^November 2025$` | `^01$` | qp/ms | 2 | not published by the board | OCR lists only an examiner report for J625/01 in November 2025; no question paper or mark scheme is published for that component. |
| **Total** | | | | | | | **2265** | | |

## Remaining gaps: boundary/paper series and tier alignment

These exceptions cover boundary series/tier years that do not have a matching June paper series, or June paper tiers whose boundary series is not in the bundled data.

| Rule | Kind | Level | Board | Boundary subject filter | Paper subject filter | Year filter | Tier filter | Matched | Reason | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- |
| june-2026-papers-not-public | boundaryNoPapers | * | * | — | — | `^2026$` | — | 231 | not published by the board | June 2026 papers are not yet public on the AQA, OCR or Pearson public pages (Pearson lists some 2026 files behind secure login only). |
| aqa-gcse-legacy-no-papers | boundaryNoPapers | GCSE | AQA | — | — | `^(2017|2018|2019)$` | — | 54 | not published by the board | AQA no longer lists these legacy June series on its public assessment resources pages (older papers are available only through secure Centre Services). |
| aqa-al-2019-legacy-no-papers | boundaryNoPapers | AL | AQA | — | — | `^2019$` | — | 28 | not published by the board | AQA's 2019 A-Level papers are not publicly listed on its current assessment resources pages except for a few subjects; legacy series, secure Centre Services only. |
| aqa-art-nea-2024 | boundaryNoPapers | GCSE | AQA | `^Art & Design \(` | — | `^2024$` | — | 6 | not published by the board | Art and Design is NEA; AQA lists externally set assignment material dated January 2024, with no June paper series. |
| aqa-al-art-nea-2024 | boundaryNoPapers | AL | AQA | `^Art & Design$` | — | `^2024$` | — | 1 | not published by the board | A-Level Art and Design is NEA/portfolio; no June 2024 paper series is published. |
| ocr-gcse-legacy-no-papers | boundaryNoPapers | GCSE | OCR | — | — | `^(2017|2018|2019)$` | — | 37 | not published by the board | OCR's current public assessment pages do not list these legacy 2017-2019 GCSE series (legacy archive/secure Interchange only). |
| ocr-al-2019-legacy-no-papers | boundaryNoPapers | AL | OCR | — | — | `^2019$` | — | 23 | not published by the board | OCR's current A-Level assessment pages do not publicly list 2019 papers for these specifications (legacy series; secure Interchange). |
| ocr-al-art-nea-boundary | boundaryNoPapers | AL | OCR | `^Art and Design$` | — | `^(2023|2024|2025)$` | — | 3 | not published by the board | Art and Design is NEA/portfolio; no exam paper series is published. |
| ocr-media-2022 | boundaryNoPapers | * | OCR | `^Media Studies$` | — | `^2022$` | — | 2 | not published by the board | OCR's current Media Studies page starts at 2023; no 2022 papers are published there. |
| edexcel-science-2018-2019 | boundaryNoPapers | GCSE | Edexcel | `^(Biology|Chemistry|Physics) \(Foundation\)` | — | `^(2018|2019)$` | — | 6 | not published by the board | Pearson's public exam-materials index does not list these 2018/2019 science series (legacy/secure only). |
| edexcel-science-2018-tiers | tierNoPapers | GCSE | Edexcel | `^Mathematics \(Foundation\)` | — | `^2018$` | — | 2 | not published by the board | Only Pearson's chief examiner report is public for June 2018 Mathematics; no Foundation or Higher question papers/mark schemes are listed publicly. |
| edexcel-cs-legacy | boundaryNoPapers | GCSE | Edexcel | `^Computer Science \(01 & 02\)$` | — | `^(2018|2019)$` | — | 2 | not published by the board | Legacy 1CP1 series; Pearson's public index no longer lists 2018/2019 question papers. |
| legacy-al-2017-2018-papers | papersNoBoundary | AL | * | — | — | `^(2017|2018)$` | — | 67 | outside bundled boundary dataset scope | Pre-reform legacy A-Level series; the bundled A-Level boundary dataset starts in 2019. |
| legacy-gcse-2017-papers | papersNoBoundary | GCSE | Edexcel | — | — | `^2017$` | — | 4 | outside bundled boundary dataset scope | Legacy 2017 papers for specifications whose bundled 9-1 boundary series starts in 2018. |
| aqa-chem-june-2021-boundary | papersNoBoundary | GCSE | AQA | `^Chemistry$` | — | `^2021$` | — | 1 | not published by the board | Only a single mark-scheme record exists for June 2021 (GCSE exams were cancelled; 2021 entries are the November series), so no June 2021 grade boundaries are published. |
| ocr-al-law-h415-shared-page | papersNoBoundary | AL | OCR | `^Law \(H415\)$` | — | `^(2022|2023|2024|2025)$` | — | 4 | outside bundled boundary dataset scope | H415 is the legacy 2019 specification; the shared OCR Law page lists H418 papers for 2022-2025 and H418 boundaries are present. |
| aqa-gcse-biology-2018-foundation | tierNoPapers | GCSE | AQA | `^Biology$` | — | `^2018$` | `^Foundation$` | 1 | not published by the board | AQA current public assessment resources for 8461 list only Higher tier June 2018 papers and mark schemes; Foundation tier June 2018 papers are no longer published on the public site. |
| edexcel-al-music-2020 | papersNoBoundary | AL | Edexcel | `^Music$` | — | `^2020$` | — | 1 | not published by the board | June 2020 A-Level exams were cancelled. Pearson lists the legacy June 2020 Paper 2 for teaching use but published no grade boundaries for that series. |
| **Total** | | | | | | | | **473** | | |

