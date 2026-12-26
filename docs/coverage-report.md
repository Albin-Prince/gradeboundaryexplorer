# Grade boundary and paper coverage report

Generated on 26 December 2026 from `src/data/gcse.json`, `src/data/a-level.json`, `src/data/papers.json`, the A-Level paper pages, `src/data/paper-exceptions.json`, `src/data/missing-paper-resources.json` and `src/data/double-award-grades.json` and `docs/coverage-evidence.json` (sample, boundary spot-check and site-check evidence). Boundary validation, paper-gap matching, coverage matching, component matching, paired-grade validation and exception totals are checked by `npm run data:verify`; per-subject tables are counted from the same data files. The exact list of every remaining gap is in [`remaining-gaps.csv`](remaining-gaps.csv).

## Definitions

- **Boundary sheets**: one published boundary ladder for a subject, tier/option route and series in the generated JSON. **Boundary grades** counts every non-empty threshold in those ladders.
- **Papers**: paper/component rows on the public paper page, excluding rows recorded as non-paper rows (for example report-only rows). **QP**, **MS** and **ER** count rows with a question paper, mark scheme and examiner report link. Nine ER links on report-only rows are excluded here; the audit's present-document count includes them (18,479 present core documents in total). Official language materials (audio, transcripts, speaking packs and teacher scripts) are stored in separate fields and counted in the [Language materials](#language-materials) section below. They open directly and never use the PDF viewer.
- **Boundary series** is the years present in the boundary dataset. **Paper series** counts series rows on the paper page (June, November or January). Not every boundary subject has a public paper page: 17 boundary subjects are recorded as missing subjects because the board does not publish their papers publicly (17 GCSE, 0 A-Level).
- **Core components**: for each subject tier, the exam components present in the three most recent June series with boundaries must also appear in older June series. Non-paper rows and non-exam components (NEA, speaking, endorsement, practical) are excluded. A missing component fails `data:verify` unless a narrow component rule explains it.
- Remaining gaps are recorded as exceptions: board non-publication (`not published by the board`), outside the bundled boundary scope, a non-paper row, a component code change, or an option not offered in that series. None are failed downloads.

## Second-pass completeness check (26 December 2026)

### 1. Subject list completeness

Current GCSE and A-Level subject/specification lists on AQA, Pearson Edexcel and OCR were compared with the repo. The second pass found two OCR GCSE gaps and one wrong missing-subject entry:

- **OCR GCSE Religious Studies (Short Course) J125** had no boundary subject row. Added June 2018, 2019 and 2022–2026 paired with J625's separate rows (max 126; 7 boundary sheets, 63 grades); fixed the paper importer mapping so J125 papers sit under `Religious Studies (Short Course)` instead of sharing the J625 subject name.
- **OCR GCSE Computer Science J276** was listed as a missing subject even though OCR still publishes legacy papers. Added 18 official documents across June 2018, June 2019, November 2020 and November 2021; removed J276 from the missing-subject list and added the subject to the catalogue and paper pages.
- **AQA GCSE 2018 boundaries**: replaced the stale 2018 source URL with the current official `AQA-GCSE-RF-GDE-BDY-JUN-2018.PDF`.
- **Edexcel GCSE and A-Level Modern Foreign Languages speaking materials**: Pearson publishes speaking-material ZIPs/booklets as public files under exam materials. Extended the Pearson scraper/importer and A-Level builder; added **138 GCSE** and **23 A-Level** speaking-material documents. The public speaking ZIPs (156 links: 138 GCSE, 18 A-Level) are stored in the separate `speaking` field and open as direct ZIP downloads, not in the PDF viewer; the other 5 added A-Level speaking documents are PDFs. Speaking mark schemes remain non-public and are documented.
- **New specifications with no published boundaries or papers yet** are documented, not invented: AQA A-Level Business (7138) and OCR A-Level Business (H436), Psychology (H569) and Sociology (H583). All three boards' current specifications that have published boundaries and papers are represented. AQA GCSE French 8652, German 8662 and Spanish 8692 and Edexcel GCSE French 1FR1, German 1GN1 and Spanish 1SP1 have public 2026 boundaries but their 2026 written papers are not public yet; OCR GCSE Art & Design is NEA only.

All 17 remaining missing-subject entries were rechecked against the boards' sites and the reasons are still true (see the table at the end of this report). OCR Computer Science J276 was removed from that list in this pass.

### 2. Tier and option-route completeness

- GCSE boundary data has 141 subjects, **181 tier entries** and **882 option routes**; every tier and option route has at least one non-empty grade ladder.
- A-Level boundary data has 117 subjects, **117 tiers** and **396 option routes**; every tier and route has at least one non-empty ladder.
- **Combined Science paired grades**: the 5 Combined Science paper-only subjects (AQA Trilogy and Synergy, Edexcel 1SC0, OCR J250 and J260) publish paired grades. Foundation ladders run from 5-5 to 1-1 (9 grades). Higher ladders run from 9-9 to 4-3 (12 grades); the 2018 Higher ladders also list 3-3 (13 grades). The single-grade schema cannot hold two-grade ladders, so the official tables are stored separately in `src/data/double-award-grades.json`: **5 subjects, 10 tiers, 70 tier-series ladders, 740 thresholds**, covering 2018–2019 and 2022–2026. The shared grade order and tier list live in the same JSON file. `DoubleAwardBoundaries` shows Foundation and Higher tables on each subject page, with source PDFs, and the static HTML fallback includes the same tables. A paired-grade mark-to-grade calculator is deliberately not offered: one raw mark maps to a two-grade outcome, so the single-grade calculator and trend schema do not apply. `npm run data:verify` validates every paired subject, tier, year, grade key, ladder order and max mark.

### 3. Exception sample (30 items)

A deterministic random sample (seed `20261226`) of 30 items was drawn from the remaining gaps before this pass's fixes: 15 document gaps, 10 coverage exceptions and 5 component exceptions, across AQA, Edexcel and OCR. Each was checked on the board's own site.

- **Raw sample result**: **2 of 30 sampled items were actually published (6.7% raw hit rate)** — sample 4 (Edexcel GCSE Spanish 1SP0 June 2025 Paper 2H QP, inside the public speaking-material ZIP) and sample 5 (Edexcel A-Level Italian June 2019 Paper 3 QP, published as the speaking booklet). Sampling also showed that sample 1's Japanese 2022 speaking ZIP contained the paired Paper 2H QP, which led to the systematic MFL speaking-material fix across 161 documents.
- **Post-fix result**: after the fix, both published items are filled and the 28 other sampled items were confirmed as genuinely unavailable or as accurate code-change/option/scope exceptions. **Remaining hit rate in the sample after the fix: 0 of 30 (0%)**. The 6.7% raw hit rate is the true rate of public material found among the pre-fix sample; the systematic fix addressed the wider speaking-material class rather than only the sampled files.
- Non-document exceptions checked included OCR History B 2022 old codes (published under new codes 41–83), Edexcel History 2018 Paper P5 (not offered that year; published as Option 28/29), and OCR Physics A 2018 (papers exist, but A-Level boundaries in this dataset start in 2019).

|# | Type | Level | Board | Subject | Year / series | Item | Verdict after official-site check|
|--- | --- | --- | --- | --- | --- | --- | ---|
|1 | document | GCSE | Edexcel | Japanese (Foundation) (1F 2F 3F 4F) | 2022 June 2022 | Paper 2H ms | confirmed missing (MS); its speaking material ZIP also yielded the public 2H QP (filled in the fix)|
|2 | document | A-Level | AQA | German | 2024 June 2024 | 3 qp | confirmed missing (oral paper not public)|
|3 | document | GCSE | AQA | Economics | 2020 November 2020 | 2 er | confirmed missing (Nov 2020 ER not published)|
|4 | document | GCSE | Edexcel | Spanish (1SP0) | 2025 June 2025 | Paper 2H qp | PUBLISHED in the speaking-material ZIP — filled|
|5 | document | A-Level | Edexcel | Italian | 2019 June 2019 | 03 qp | PUBLISHED (2019 speaking booklet) — filled|
|6 | document | A-Level | AQA | English Literature A | 2024 June 2024 | C qp | confirmed missing (NEA)|
|7 | document | GCSE | AQA | Modern Hebrew | 2024 June 2024 | SH qp | confirmed missing (speaking paper not public)|
|8 | document | GCSE | AQA | Dance | 2023 June 2023 | C qp | confirmed missing (NEA)|
|9 | document | GCSE | AQA | Bengali | 2022 June 2022 | SH qp | confirmed missing (speaking paper)|
|10 | document | A-Level | AQA | Polish | 2021 November 2021 | 1 er | confirmed missing (Nov 2021 ER)|
|11 | document | GCSE | AQA | Religious Studies A | 2020 November 2020 | 14 er | confirmed missing (Nov 2020 ER)|
|12 | document | GCSE | AQA | English Language | 2024 June 2024 | C qp | confirmed missing (speaking endorsement)|
|13 | document | GCSE | AQA | Statistics | 2020 November 2020 | 2F er | confirmed missing (Nov 2020 ER)|
|14 | document | GCSE | OCR | Ancient History | 2021 November 2021 | 11 er | confirmed missing (Nov 2021 ER)|
|15 | document | GCSE | Edexcel | Art & Design: Photography (01 02) | 2022 June 2022 | Paper 1 ms | confirmed missing (NEA)|
|16 | coverage | GCSE | AQA | Drama | 2018 |  | confirmed: legacy 2018 papers not public|
|17 | coverage | A-Level | Edexcel | Politics | 2026 |  | confirmed: June 2026 papers not public|
|18 | coverage | GCSE | AQA | Citizenship Studies | 2019 |  | confirmed: legacy 2019 papers not public|
|19 | coverage | GCSE | OCR | Economics | 2026 |  | confirmed: June 2026 papers not public|
|20 | coverage | A-Level | AQA | Art & Design | 2026 |  | confirmed: June 2026 papers not public|
|21 | coverage | GCSE | AQA | Art & Design (Art Craft & Design) | 2018 |  | confirmed: legacy 2018 papers not public|
|22 | coverage | GCSE | OCR | English Language | 2019 |  | confirmed: legacy 2019 papers not public|
|23 | coverage | A-Level | OCR | English Language and Literature (EMC) | 2019 |  | confirmed: legacy 2019 papers not public|
|24 | coverage | A-Level | OCR | Physics A | 2018 | Overall | confirmed: 2018 A-Level papers exist, outside bundled boundary scope (A-Level boundaries start 2019)|
|25 | coverage | GCSE | OCR | English Language | 2017 |  | confirmed: legacy 2017 papers not public|
|26 | component | GCSE | OCR | History B | 2022 | 38 | confirmed component code change (published under 2022 codes 41–83); not a missing resource|
|27 | component | GCSE | Edexcel | History | 2018 | Paper P5 | confirmed: Paper P5 not offered in 2018; published as Option 28/29|
|28 | component | GCSE | AQA | Biology | 2018 | 2H | confirmed missing (AQA does not publish 2018 2H)|
|29 | component | GCSE | OCR | History B | 2022 | 11 | confirmed component code change (published under new code); not a missing resource|
|30 | component | GCSE | OCR | History B | 2022 | 39 | confirmed component code change (published under new code); not a missing resource|

### 4. Boundary spot-check (25 rows)

25 boundary rows were compared with the official PDFs: all three boards, GCSE and A-Level, years 2018, 2019 and 2022–2026. **25/25 matched** on every grade threshold and max mark; **0 mismatches**. Two rows had wrapped PDF text where the max-mark column sat next to another label in the text extraction; both max marks were manually confirmed against the PDF (AQA GCSE French Foundation 2026 max 200; OCR GCSE Mathematics J560F 2024 max 300), and all 25 grade sequences matched.

|Level | Board | Subject | Tier | Year | Max mark | Boundary grades (9→1) | Result|
|--- | --- | --- | --- | --- | --- | --- | ---|
|GCSE | AQA | Biology | Higher | 2018 | 200 | 132, 117, 102, 85, 69, 53, 37 | matched official PDF|
|GCSE | AQA | Chemistry | Higher | 2023 | 200 | 149, 131, 113, 91, 69, 48, 37 | matched official PDF|
|GCSE | AQA | Biology | Higher | 2024 | 200 | 141, 126, 112, 90, 69, 48, 37 | matched official PDF|
|GCSE | AQA | French (8652) | Foundation | 2026 | 200 | 146, 134, 98, 62, 27 | matched official PDF|
|GCSE | AQA | French (8652) | Higher | 2026 | 200 | 179, 164, 149, 135, 121, 108, 101 | matched official PDF|
|GCSE | Edexcel | Arabic (Foundation) (1F 2F 3F 4F) | Foundation | 2024 | 280 | 158, 136, 109, 82, 55 | matched official PDF|
|GCSE | Edexcel | Chinese (Foundation) (1F 2F 3F 4F) | Foundation | 2025 | 280 | 199, 157, 115, 73, 31 | matched official PDF|
|GCSE | Edexcel | Mathematics (Foundation) (1F 2F 3F) | Foundation | 2023 | 240 | 182, 147, 109, 71, 33 | matched official PDF|
|GCSE | Edexcel | Chinese (Foundation) (1F 2F 3F 4F) | Higher | 2024 | 280 | 211, 184, 157, 130, 103, 77, 64 | matched official PDF|
|GCSE | OCR | Mathematics (J560F) | Foundation | 2024 | 300 | 180, 131, 93, 55, 18 | matched official PDF|
|GCSE | OCR | History B | Higher | 2022 | 170 | 134, 120, 107, 94, 81, 68, 51, 34, 18 | matched official PDF|
|GCSE | OCR | Religious Studies (Short Course) | Higher | 2025 | 126 | 99, 88, 77, 66, 56, 46, 34, 22, 10 | matched official PDF|
|GCSE | OCR | Computer Science (J277) | Higher | 2024 | 160 | 136, 126, 117, 102, 87, 72, 52, 32, 13 | matched official PDF|
|A-Level | AQA | Biology | Overall | 2019 | 260 | 178, 149, 125, 101, 77, 53 | matched official PDF|
|A-Level | AQA | Business | Overall | 2024 | 300 | 210, 188, 159, 131, 103, 75 | matched official PDF|
|A-Level | AQA | French | Overall | 2026 | 400 | 362, 329, 290, 251, 212, 174 | matched official PDF|
|A-Level | AQA | Law | Overall | 2019 | 300 | 205, 180, 150, 120, 90, 60 | matched official PDF|
|A-Level | Edexcel | Mathematics | Overall | 2019 | 300 | 217, 165, 134, 103, 73, 43 | matched official PDF|
|A-Level | Edexcel | Biology A (Salters Nuffield) | Overall | 2024 | 300 | 199, 171, 144, 117, 91, 65 | matched official PDF|
|A-Level | Edexcel | Business | Overall | 2026 | 335 | 251, 233, 203, 173, 143, 113 | matched official PDF|
|A-Level | Edexcel | Chemistry | Overall | 2026 | 300 | 246, 212, 176, 140, 104, 68 | matched official PDF|
|A-Level | OCR | Physics A | Overall | 2019 | 270 | 230, 204, 174, 144, 114, 84 | matched official PDF|
|A-Level | OCR | Law (H418) | Overall | 2024 | 240 | 184, 158, 128, 98, 69, 40 | matched official PDF|
|A-Level | OCR | Psychology | Overall | 2026 | 300 | 220, 200, 170, 140, 111, 82 | matched official PDF|
|A-Level | OCR | Mathematics A | Overall | 2026 | 300 | 250, 208, 172, 136, 100, 65 | matched official PDF|

### 5. Site check (built site and live data)

- Built static HTML checked for every page: **141 GCSE boundary pages**, **5 Combined Science paired-grade pages**, **109 A-Level paper pages**, plus board/catalogue links. All have an H1, canonical URL, visible content and boundary/paper data; 141 GCSE static fallbacks contain a real threshold from the data; 5 paired pages contain both Foundation and Higher paired tables (9-9 to 1-1) and paper links. **124 GCSE boundary subjects have public papers**; the other **17** are documented missing subjects with boundaries and no-paper notes.
- **Headless browser check of the built site** (real client hydration, every subject page, every tier and a first/last option-route sample for every subject with routes; A-Level explorer boundary pages and A-Level paper pages): **745/745 passed, 0 failed** (gcse-options: 26/26; gcse-core: 327/327; al-core: 234/234; al-options: 49/49; al-papers: 109/109). All 26 sampled GCSE option routes passed. Every checked page rendered boundary numbers, tiers and paper links; **no empty pages, error pages or hidden boundary rows were found**. A-Level paper pages are shared where boards publish one paper page for several specifications (for example Edexcel Art & Design and Biology), and all 117 A-Level boundary subjects map to a paper page or a documented exception.
- **Live site**: checked on 26 December 2026 at `https://gradeboundaryexplorer.pages.dev`. The J125 page returns HTTP 200 with the 2025 Higher thresholds, the J276 page returns HTTP 200 with its legacy series, the AQA Combined Science: Trilogy page contains both paired-grade tables, and the hydrated Edexcel Spanish 1SP0 page shows four speaking-material ZIP links. PDFs open in the viewer; ZIP archives open directly as labelled ZIP downloads.

### 6. Fixed in this pass

1. Added OCR GCSE Religious Studies (Short Course) J125 boundary rows and corrected its paper subject mapping.
2. Added OCR GCSE Computer Science J276 legacy papers (18 documents) and removed the wrong missing-subject entry.
3. Recovered 161 Edexcel/A-Level MFL speaking-material question papers (138 GCSE, 23 A-Level) via scraper/importer/builder changes, and narrowed the speaking rules so they cover only genuinely non-public documents.
4. Fixed the AQA GCSE 2018 boundary source URL.
5. Added and validated paired 9-9 to 1-1 tables for all 5 Combined Science subjects, shown on their pages with Foundation/Higher tables and static fallback content.
6. Extended the data audit with paired-grade validation, a `--gaps-csv` exporter, and corrected non-exam component detection when a public question paper exists.
7. Updated stale "paired boundaries not included yet" wording across UI, static HTML, README and this report; added `docs/remaining-gaps.csv`.
8. Fixed document-link handling: only https board PDFs open in the PDF viewer; the 156 Edexcel speaking-material ZIP archives (138 GCSE, 18 A-Level) open directly and are labelled "(ZIP)" in buttons and accessible names.
9. Tightened paired-grade validation to require the exact Foundation (5-5 to 1-1) and Higher (9-9 to 4-3; 2018 also 3-3) grade sets, moved the shared grade order and tier list into the paired-grade JSON, removed one unused OCR exception rule (paper rules 104 → 103), and made this report reproducible with `npm run report:coverage` and committed evidence.

After fixes, the audit reports: **6,911 paper rows** across 258 boundary subjects, **18,623 documents present**, **2,275 missing documents all covered (0 unmatched)**, **476 coverage exceptions**, **43 component exceptions**, **17 missing subjects**, **5 paper-only subjects**, **107 paper rules**, **18 coverage rules** and **14 component rules**. All boundary datasets validate.

## Board summary

|Level | Board | Boundary subjects | Paper pages | No-paper boundary subjects | Paper-only subjects | Boundary sheets | Boundary grades | Paper rows | QP | MS | ER | Document gaps covered | Coverage exceptions | Component exceptions|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|GCSE | AQA | 46 | 44 | 7 | 2 | 1,571 | 13,551 | 1,136 | 1,005 | 1,049 | 876 | 474 | 101 | 8|
|GCSE | Edexcel | 50 | 48 | 3 | 1 | 1,525 | 13,023 | 1,789 | 1,552 | 1,509 | 1,741 | 573 | 54 | 17|
|GCSE | OCR | 45 | 40 | 7 | 2 | 352 | 2,868 | 876 | 868 | 868 | 676 | 224 | 77 | 17|
|AL | AQA | 38 | 37 | 0 | 0 | 979 | 5,874 | 902 | 811 | 819 | 628 | 448 | 74 | 1|
|AL | Edexcel | 44 | 38 | 0 | 0 | 824 | 4,944 | 1,191 | 1,074 | 1,078 | 1,182 | 239 | 90 | 0|
|AL | OCR | 35 | 34 | 0 | 0 | 611 | 3,666 | 1,017 | 1,005 | 1,002 | 727 | 317 | 80 | 0|
|**GCSE total** | **All** | 141 | 132 | 17 | 5 | 3,448 | 29,442 | 3,801 | 3,425 | 3,426 | 3,293 | 1,271 | 232 | 42|
|**AL total** | **All** | 117 | 109 | 0 | 0 | 2,414 | 14,484 | 3,110 | 2,890 | 2,899 | 2,537 | 1,004 | 244 | 1|

Across both levels: 2,275 missing document links (QP/MS/ER) are covered by documented exceptions; 476 boundary/paper series-tier alignment exceptions are covered; 43 component exceptions are covered by 14 narrow component rules; 17 boundary subjects have no public paper page; 5 Combined Science subjects have papers and paired-grade tables outside the single-grade schema.

## Combined Science double awards (paired 9-9 to 1-1 boundaries)

These 5 Double Science qualifications publish paired grades, which the nine-column single-grade boundary schema cannot hold. Foundation ladders run from 5-5 to 1-1; Higher ladders run from 9-9 to 4-3, and the 2018 Higher ladders also list 3-3. Instead of flattening them into a wrong ladder, their official paired-grade tables are stored separately in `src/data/double-award-grades.json` and shown on each subject page next to the paper archive. No paired-grade calculator is offered because one raw mark maps to a pair of grades.

|Board | Subject | Tiers and max marks | Years | Tiers | Ladders | Thresholds | Page|
|--- | --- | --- | --- | --- | --- | --- | ---|
|AQA | Combined Science: Trilogy | Foundation: max 420, 7 series, 63 thresholds; Higher: max 420, 7 series, 85 thresholds | 2018–2019, 2022–2026 (7) | 2 | 14 | 148 | https://gradeboundaryexplorer.pages.dev/gcse/aqa/combined-science-trilogy/|
|AQA | Combined Science: Synergy | Foundation: max 400, 7 series, 63 thresholds; Higher: max 400, 7 series, 85 thresholds | 2018–2019, 2022–2026 (7) | 2 | 14 | 148 | https://gradeboundaryexplorer.pages.dev/gcse/aqa/combined-science-synergy/|
|Edexcel | Combined Science (1SC0) | Foundation: max 360, 7 series, 63 thresholds; Higher: max 360, 7 series, 85 thresholds | 2018–2019, 2022–2026 (7) | 2 | 14 | 148 | https://gradeboundaryexplorer.pages.dev/gcse/edexcel/combined-science-1sc0/|
|OCR | Combined Science A (Gateway Science) (J250) | Foundation: max 360, 7 series, 63 thresholds; Higher: max 360, 7 series, 85 thresholds | 2018–2019, 2022–2026 (7) | 2 | 14 | 148 | https://gradeboundaryexplorer.pages.dev/gcse/ocr/combined-science-a-gateway-science-j250/|
|OCR | Combined Science B (Twenty First Century Science) (J260) | Foundation: max 360, 7 series, 63 thresholds; Higher: max 360, 7 series, 85 thresholds | 2018–2019, 2022–2026 (7) | 2 | 14 | 148 | https://gradeboundaryexplorer.pages.dev/gcse/ocr/combined-science-b-twenty-first-century-science-j260/|

|Level | Board | Subject | Papers | QP | MS | ER | Missing docs (covered) | Paper series | Paired grade years|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|GCSE | AQA | Combined Science: Trilogy | 87 | 86 | 85 | 73 | 17 | 8 (2018–2025) | 2018–2019, 2022–2026 (7)|
|GCSE | AQA | Combined Science: Synergy | 52 | 50 | 52 | 36 | 18 | 8 (2018–2025) | 2018–2019, 2022–2026 (7)|
|GCSE | Edexcel | Combined Science (1SC0) | 72 | 72 | 72 | 72 | 0 | 6 (2020–2025) | 2018–2019, 2022–2026 (7)|
|GCSE | OCR | Combined Science A (Gateway Science) (J250) | 96 | 96 | 96 | 77 | 19 | 8 (2018–2025) | 2018–2019, 2022–2026 (7)|
|GCSE | OCR | Combined Science B (Twenty First Century Science) (J260) | 64 | 64 | 64 | 48 | 16 | 8 (2018–2025) | 2018–2019, 2022–2026 (7)|

## Component completeness

The component audit compares exam components, per tier, with the three most recent June series that have boundaries. It found **43 component exceptions**, all matched by 14 narrow rules (0 unmatched). Of these, the earlier whole-component gap rows (such as AQA 2018 Biology 2H, AQA 2019 Chemistry Paper 2, AQA 2018/2019 Physics, Edexcel 2022 RS 2D and AQA 2019 A-Level Biology Paper 1) are recorded as not published by the board; the rest cover component-code or option-route changes between series (for example OCR component renumbering in 2022 and Edexcel History option changes). Every remaining gap is listed individually in [`remaining-gaps.csv`](remaining-gaps.csv).

|Rule | Level | Board | Boundary subject filter | Paper subject filter | Year filter | Tier filter | Code filter | Matched | Reason | Note|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|ocr-gcse-history-b-2022-codes | GCSE | OCR | `^History B$` | `^History B$` | `^2022$` | `^Higher$` | — | 13 | component code changed | OCR History B uses different option component numbering in June 2022 than in 2023-2025; the June 2022 option set is complete for that series.|
|edexcel-gcse-history-2018-2019-routes | GCSE | Edexcel | `^History$` | `^History$` | `^(2018\|2019)$` | `^Overall$` | `^(Option 13\|Paper [BP][1-5])$` | 11 | option not offered | Pearson paper routes changed between 2018, 2019 and later series (Option 13 and legacy Paper B/P route rows are not offered throughout). Boundary routes are unaffected.|
|edexcel-gcse-drama-2018-2019-paper3 | GCSE | Edexcel | `^Drama \(01 02 03\)$` | `^Drama \(01 02 03\)$` | `^(2018\|2019)$` | `^Overall$` | `^Paper 3[AB]$` | 4 | component code changed | In 2018 and 2019 the written Drama component is listed as Paper 3; later series split it into Paper 3A and Paper 3B. No component is missing.|
|aqa-gcse-chemistry-2019-paper2 | GCSE | AQA | `^Chemistry$` | `^Chemistry$` | `^2019$` | `^(Foundation\|Higher)$` | `^2[FH]$` | 2 | not published by the board | AQA current public assessment resources for 8462 list only Paper 1 (Foundation and Higher) for June 2019; Paper 2 is not listed publicly.|
|aqa-gcse-physics-2018-paper1 | GCSE | AQA | `^Physics$` | `^Physics$` | `^2018$` | `^(Foundation\|Higher)$` | `^1[FH]$` | 2 | not published by the board | AQA current public assessment resources for 8463 list only Paper 2 (Foundation and Higher) for June 2018; Paper 1 is not listed publicly.|
|ocr-gcse-ancient-history-2022-codes | GCSE | OCR | `^Ancient History$` | `^Ancient History$` | `^2022$` | `^Higher$` | `^(01\|02)$` | 2 | component code changed | OCR June 2022 lists Ancient History components under codes 11, 12, 21 and 22; later series use 01 and 02. No component is missing.|
|ocr-gcse-english-literature-2022-codes | GCSE | OCR | `^English Literature$` | `^English Literature$` | `^2022$` | `^Higher$` | `^(01\|02)$` | 2 | component code changed | OCR June 2022 lists English Literature components under codes 11, 12, 21 and 22; later series use 01 and 02. No component is missing.|
|aqa-al-biology-2019-paper1 | AL | AQA | `^Biology$` | `^Biology$` | `^2019$` | `^Overall$` | `^1$` | 1 | not published by the board | AQA current public assessment resources list only legacy June 2019 Biology Papers 2 and 3; Paper 1 is available through secure Centre Services only.|
|aqa-gcse-biology-2018-2h | GCSE | AQA | `^Biology$` | `^Biology$` | `^2018$` | `^Higher$` | `^2H$` | 1 | not published by the board | AQA current public assessment resources for 8461 list only Paper 1 Higher for June 2018; Paper 2 Higher and both Foundation papers are not public.|
|aqa-gcse-english-literature-2022-paper1 | GCSE | AQA | `^English Literature$` | `^English Literature$` | `^2022$` | `^Overall$` | `^1$` | 1 | component code changed | AQA lists June 2022 as Paper 1M, 1N and 1P; later series list a combined Paper 1. No component is missing.|
|aqa-gcse-maths-2019-3f | GCSE | AQA | `^Mathematics$` | `^Mathematics$` | `^2019$` | `^Foundation$` | `^3F$` | 1 | not published by the board | AQA current public assessment resources list Foundation Papers 1F and 2F for June 2019 but not Paper 3F.|
|aqa-gcse-physics-2019-1h | GCSE | AQA | `^Physics$` | `^Physics$` | `^2019$` | `^Higher$` | `^1H$` | 1 | not published by the board | AQA current public assessment resources list Foundation Papers 1F and 2F and Higher Paper 2H for June 2019, but not Higher Paper 1H.|
|edexcel-gcse-english-literature-2022-paper2 | GCSE | Edexcel | `^English Literature \(01 02\)$` | `^English Literature \(01 02\)$` | `^2022$` | `^Overall$` | `^Paper 2$` | 1 | component code changed | Pearson lists June 2022 as Paper 2N and Paper 2P; later series list a combined Paper 2. No component is missing.|
|edexcel-gcse-rs-a-2022-2d | GCSE | Edexcel | `^Religious Studies A$` | `^Religious Studies A$` | `^2022$` | `^Overall$` | `^Paper 2D$` | 1 | not published by the board | Pearson June 2022 Religious Studies A page does not list Paper 2D; it reappears in 2023-2025.|

| **Total** | | | | | | | | **43** | | |


## Language materials

Official AQA, Edexcel and OCR language materials are linked on the matching series and component row as separate labelled links: **Listening audio (MP3)** for direct MP3 recordings, **Listening audio (ZIP)** for ZIP packs of MP3 recordings, **Transcript**, **Speaking materials (ZIP)**, **Speaking materials** (where the board publishes a PDF) and **Teacher script**. Speaking materials are no longer stored as question papers: the Edexcel GCSE speaking packs (138 rows) and the A-Level Paper 3 speaking packs (28 rows, including 18 moved from QP) now sit in the speaking field. AQA listening MP3s/transcripts and speaking cards are linked from AQA's public assessment pages. The current AQA GCSE French 8652, German 8662 and Spanish 8692 specifications (first examined June 2026) carry their official Paper 1 Listening sample-set MP3s, transcripts, question papers and mark schemes on a Sample set 1 series row. Materials open directly and are never sent to the PDF viewer.

|Level | Board | Rows with materials | Audio | Transcripts | Speaking packs | Teacher scripts|
|--- | --- | --- | --- | --- | --- | ---|
|GCSE | AQA | 89 | 89 | 79 | 0 | 0|
|GCSE | Edexcel | 256 | 116 | 2 | 138 | 0|
|GCSE | OCR | 0 | 0 | 0 | 0 | 0|
|A-Level | AQA | 50 | 38 | 39 | 10 | 0|
|A-Level | Edexcel | 108 | 85 | 8 | 18 | 0|
|A-Level | OCR | 0 | 0 | 0 | 0 | 0|

### Language material exceptions

Every material the board does not publish is recorded with a reason in `src/data/materials-exceptions-gcse.json` and `src/data/materials-exceptions-alevel.json`, and `npm run data:verify` validates every material URL and exception entry. Totals: **179 documented material exceptions**. AQA GCSE French 8652, German 8662 and Spanish 8692 publish sample-set listening materials only; June 2026 written papers are not public yet, so their Paper 1 Listening sample-set MP3s and transcripts are linked on a Sample set 1 series row and the missing June 2026 papers remain documented. Legacy 8658, 8668 and 8698 were removed from AQA's public site. OCR Classical Greek and Latin have no listening or speaking materials. Pearson does not publish public transcripts or teacher scripts for most Edexcel language specifications; teacher-facing content is inside the speaking material packs where published.

<details>
<summary>All 179 language material exceptions</summary>

|Level | Board | Subject | Material | Reason | Count | Note|
|--- | --- | --- | --- | --- | --- | ---|
|GCSE | Edexcel | French (1FR0) | audio | not published by the board | 8 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for June 2018, June 2019, November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | French (1FR0) | transcript | not published by the board | 16 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2018, June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | French (1FR0) | script | not published by the board | 28 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 28 listening/speaking rows.|
|GCSE | Edexcel | German (1GN0) | audio | not published by the board | 8 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for June 2018, June 2019, November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | German (1GN0) | transcript | not published by the board | 16 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2018, June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | German (1GN0) | script | not published by the board | 28 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 28 listening/speaking rows.|
|GCSE | Edexcel | Spanish (1SP0) | audio | not published by the board | 8 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for June 2018, June 2019, November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Spanish (1SP0) | transcript | not published by the board | 16 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2018, June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Spanish (1SP0) | script | not published by the board | 28 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 28 listening/speaking rows.|
|GCSE | Edexcel | Arabic (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 4 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2019, June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Arabic (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 14 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Arabic (Foundation) (1F 2F 3F 4F) | script | not published by the board | 24 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 24 listening/speaking rows.|
|GCSE | Edexcel | Chinese (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 3 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2019, June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Chinese (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 13 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Chinese (Foundation) (1F 2F 3F 4F) | script | not published by the board | 23 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 23 listening/speaking rows.|
|GCSE | Edexcel | Greek (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 4 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for June 2019, November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Greek (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 12 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Greek (Foundation) (1F 2F 3F 4F) | script | not published by the board | 22 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 22 listening/speaking rows.|
|GCSE | Edexcel | Italian (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 5 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for June 2019, November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Italian (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 13 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Italian (Foundation) (1F 2F 3F 4F) | script | not published by the board | 23 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 23 listening/speaking rows.|
|GCSE | Edexcel | Japanese (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 4 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for June 2019, November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Japanese (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 12 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Japanese (Foundation) (1F 2F 3F 4F) | script | not published by the board | 22 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 22 listening/speaking rows.|
|GCSE | Edexcel | Russian (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 6 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for June 2019, November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Russian (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 14 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for June 2019, November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Russian (Foundation) (1F 2F 3F 4F) | script | not published by the board | 24 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 24 listening/speaking rows.|
|GCSE | Edexcel | Urdu (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 6 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for June 2019, November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Urdu (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 12 | Pearson publishes listening transcripts for June 2019 only; no transcript is listed in its public index for November 2020, November 2021, June 2022, June 2023, June 2024, June 2025. Published transcripts are linked as transcript.|
|GCSE | Edexcel | Urdu (Foundation) (1F 2F 3F 4F) | script | not published by the board | 24 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 24 listening/speaking rows.|
|GCSE | Edexcel | Gujarati (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 2 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Gujarati (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 10 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Gujarati (Foundation) (1F 2F 3F 4F) | script | not published by the board | 18 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 18 listening/speaking rows.|
|GCSE | Edexcel | Persian (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 2 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Persian (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 10 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Persian (Foundation) (1F 2F 3F 4F) | script | not published by the board | 18 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 18 listening/speaking rows.|
|GCSE | Edexcel | Portuguese (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 3 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Portuguese (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 11 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Portuguese (Foundation) (1F 2F 3F 4F) | script | not published by the board | 19 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 19 listening/speaking rows.|
|GCSE | Edexcel | Turkish (Foundation) (1F 2F 3F 4F) | audio | not published by the board | 4 | Pearson publishes listening recordings (ZIP archives of MP3 files) for June 2022, June 2023, June 2024, June 2025. No recording is listed in Pearson's public exam-materials index for November 2020, November 2021. Published recordings are linked as audio.|
|GCSE | Edexcel | Turkish (Foundation) (1F 2F 3F 4F) | transcript | not published by the board | 12 | Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for November 2020, November 2021, June 2022, June 2023, June 2024, June 2025.|
|GCSE | Edexcel | Turkish (Foundation) (1F 2F 3F 4F) | script | not published by the board | 20 | Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for 20 listening/speaking rows.|
|GCSE | Edexcel | Biblical Hebrew (01 02) | speaking | not published by the board | — | Classical language: Pearson's GCSE Biblical Hebrew specification has no listening or speaking assessment. Pearson publishes question papers, mark schemes and examiner reports only, so no speaking materials (ZIP) exists.|
|GCSE | Edexcel | Biblical Hebrew (01 02) | audio | not published by the board | — | Classical language: Pearson's GCSE Biblical Hebrew specification has no listening or speaking assessment. Pearson publishes question papers, mark schemes and examiner reports only, so no listening audio (MP3) exists.|
|GCSE | Edexcel | Biblical Hebrew (01 02) | transcript | not published by the board | — | Classical language: Pearson's GCSE Biblical Hebrew specification has no listening or speaking assessment. Pearson publishes question papers, mark schemes and examiner reports only, so no listening transcript exists.|
|GCSE | Edexcel | Biblical Hebrew (01 02) | script | not published by the board | — | Classical language: Pearson's GCSE Biblical Hebrew specification has no listening or speaking assessment. Pearson publishes question papers, mark schemes and examiner reports only, so no teacher script exists.|
|GCSE | Edexcel | French (1FR1) | speaking | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public speaking materials (ZIP) link is attached.|
|GCSE | Edexcel | French (1FR1) | audio | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public listening audio (MP3) link is attached.|
|GCSE | Edexcel | French (1FR1) | transcript | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public listening transcript link is attached.|
|GCSE | Edexcel | French (1FR1) | script | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public teacher script link is attached.|
|GCSE | Edexcel | German (1GN1) | speaking | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public speaking materials (ZIP) link is attached.|
|GCSE | Edexcel | German (1GN1) | audio | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public listening audio (MP3) link is attached.|
|GCSE | Edexcel | German (1GN1) | transcript | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public listening transcript link is attached.|
|GCSE | Edexcel | German (1GN1) | script | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public teacher script link is attached.|
|GCSE | Edexcel | Spanish (1SP1) | speaking | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public speaking materials (ZIP) link is attached.|
|GCSE | Edexcel | Spanish (1SP1) | audio | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public listening audio (MP3) link is attached.|
|GCSE | Edexcel | Spanish (1SP1) | transcript | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public listening transcript link is attached.|
|GCSE | Edexcel | Spanish (1SP1) | script | not published by the board | — | First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public teacher script link is attached.|
|GCSE | AQA | Italian | transcript | not published by the board | 2 | AQA publishes listening transcripts on its public assessment-resources pages for 10 of the 12 listening rows; no transcript is published for LF (June 2025, November 2021). Published transcripts are linked as transcript.|
|GCSE | AQA | Italian | speaking | not published by the board | 8 | AQA does not publish speaking materials or teacher booklets publicly; speaking tests use teacher-conducted materials on secure AQA centre services, so no speaking ZIP exists for the 8 speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Italian | script | not published by the board | 20 | AQA does not publish separate teacher scripts for listening or speaking on its public assessment-resources pages (listening transcripts are linked separately), so no script exists for the 20 listening and speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Bengali | transcript | not published by the board | 1 | AQA publishes listening transcripts on its public assessment-resources pages for 11 of the 12 listening rows; no transcript is published for LF (November 2020). Published transcripts are linked as transcript.|
|GCSE | AQA | Bengali | speaking | not published by the board | 8 | AQA does not publish speaking materials or teacher booklets publicly; speaking tests use teacher-conducted materials on secure AQA centre services, so no speaking ZIP exists for the 8 speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Bengali | script | not published by the board | 20 | AQA does not publish separate teacher scripts for listening or speaking on its public assessment-resources pages (listening transcripts are linked separately), so no script exists for the 20 listening and speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Urdu | transcript | not published by the board | 1 | AQA publishes listening transcripts on its public assessment-resources pages for 10 of the 11 listening rows; no transcript is published for LF (June 2025). Published transcripts are linked as transcript.|
|GCSE | AQA | Urdu | speaking | not published by the board | 8 | AQA does not publish speaking materials or teacher booklets publicly; speaking tests use teacher-conducted materials on secure AQA centre services, so no speaking ZIP exists for the 8 speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Urdu | script | not published by the board | 19 | AQA does not publish separate teacher scripts for listening or speaking on its public assessment-resources pages (listening transcripts are linked separately), so no script exists for the 19 listening and speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Chinese (Spoken Mandarin) | speaking | not published by the board | 8 | AQA does not publish speaking materials or teacher booklets publicly; speaking tests use teacher-conducted materials on secure AQA centre services, so no speaking ZIP exists for the 8 speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Chinese (Spoken Mandarin) | script | not published by the board | 20 | AQA does not publish separate teacher scripts for listening or speaking on its public assessment-resources pages (listening transcripts are linked separately), so no script exists for the 20 listening and speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Modern Hebrew | transcript | not published by the board | 1 | AQA publishes listening transcripts on its public assessment-resources pages for 11 of the 12 listening rows; no transcript is published for LF (June 2025). Published transcripts are linked as transcript.|
|GCSE | AQA | Modern Hebrew | speaking | not published by the board | 8 | AQA does not publish speaking materials or teacher booklets publicly; speaking tests use teacher-conducted materials on secure AQA centre services, so no speaking ZIP exists for the 8 speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Modern Hebrew | script | not published by the board | 20 | AQA does not publish separate teacher scripts for listening or speaking on its public assessment-resources pages (listening transcripts are linked separately), so no script exists for the 20 listening and speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Panjabi | transcript | not published by the board | 3 | AQA publishes listening transcripts on its public assessment-resources pages for 9 of the 12 listening rows; no transcript is published for LF (June 2025, November 2020); LH (June 2025). Published transcripts are linked as transcript.|
|GCSE | AQA | Panjabi | speaking | not published by the board | 8 | AQA does not publish speaking materials or teacher booklets publicly; speaking tests use teacher-conducted materials on secure AQA centre services, so no speaking ZIP exists for the 8 speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Panjabi | script | not published by the board | 20 | AQA does not publish separate teacher scripts for listening or speaking on its public assessment-resources pages (listening transcripts are linked separately), so no script exists for the 20 listening and speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Polish | transcript | not published by the board | 2 | AQA publishes listening transcripts on its public assessment-resources pages for 10 of the 12 listening rows; no transcript is published for LF (June 2025); LH (June 2025). Published transcripts are linked as transcript.|
|GCSE | AQA | Polish | speaking | not published by the board | 8 | AQA does not publish speaking materials or teacher booklets publicly; speaking tests use teacher-conducted materials on secure AQA centre services, so no speaking ZIP exists for the 8 speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | Polish | script | not published by the board | 20 | AQA does not publish separate teacher scripts for listening or speaking on its public assessment-resources pages (listening transcripts are linked separately), so no script exists for the 20 listening and speaking rows across the 6 indexed series (November 2020 to June 2025).|
|GCSE | AQA | French (8652) | speaking | not published by the board | — | Sample set 1 listening audio (MP3) and transcripts are linked on this site. AQA publishes speaking sample materials as PDFs and does not publish a public speaking materials ZIP or teacher script for this specification, so no speaking materials (ZIP) link is attached.|
|GCSE | AQA | French (8652) | script | not published by the board | — | Sample set 1 listening audio (MP3) and transcripts are linked on this site. AQA publishes speaking sample materials as PDFs and does not publish a public speaking materials ZIP or teacher script for this specification, so no teacher script link is attached.|
|GCSE | AQA | German (8662) | speaking | not published by the board | — | Sample set 1 listening audio (MP3) and transcripts are linked on this site. AQA publishes speaking sample materials as PDFs and does not publish a public speaking materials ZIP or teacher script for this specification, so no speaking materials (ZIP) link is attached.|
|GCSE | AQA | German (8662) | script | not published by the board | — | Sample set 1 listening audio (MP3) and transcripts are linked on this site. AQA publishes speaking sample materials as PDFs and does not publish a public speaking materials ZIP or teacher script for this specification, so no teacher script link is attached.|
|GCSE | AQA | Spanish (8692) | speaking | not published by the board | — | Sample set 1 listening audio (MP3) and transcripts are linked on this site. AQA publishes speaking sample materials as PDFs and does not publish a public speaking materials ZIP or teacher script for this specification, so no speaking materials (ZIP) link is attached.|
|GCSE | AQA | Spanish (8692) | script | not published by the board | — | Sample set 1 listening audio (MP3) and transcripts are linked on this site. AQA publishes speaking sample materials as PDFs and does not publish a public speaking materials ZIP or teacher script for this specification, so no teacher script link is attached.|
|GCSE | AQA | French (8658) | speaking | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public speaking materials (ZIP) link exists.|
|GCSE | AQA | French (8658) | audio | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public listening audio (MP3) link exists.|
|GCSE | AQA | French (8658) | transcript | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public listening transcript link exists.|
|GCSE | AQA | French (8658) | script | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public teacher script link exists.|
|GCSE | AQA | German (8668) | speaking | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public speaking materials (ZIP) link exists.|
|GCSE | AQA | German (8668) | audio | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public listening audio (MP3) link exists.|
|GCSE | AQA | German (8668) | transcript | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public listening transcript link exists.|
|GCSE | AQA | German (8668) | script | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public teacher script link exists.|
|GCSE | AQA | Spanish (8698) | speaking | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public speaking materials (ZIP) link exists.|
|GCSE | AQA | Spanish (8698) | audio | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public listening audio (MP3) link exists.|
|GCSE | AQA | Spanish (8698) | transcript | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public listening transcript link exists.|
|GCSE | AQA | Spanish (8698) | script | not published by the board | — | Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public teacher script link exists.|
|GCSE | OCR | Classical Greek | speaking | not published by the board | — | Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no speaking materials (ZIP) exists.|
|GCSE | OCR | Classical Greek | audio | not published by the board | — | Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no listening audio (MP3) exists.|
|GCSE | OCR | Classical Greek | transcript | not published by the board | — | Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no listening transcript exists.|
|GCSE | OCR | Classical Greek | script | not published by the board | — | Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no teacher script exists.|
|GCSE | OCR | Latin | speaking | not published by the board | — | Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no speaking materials (ZIP) exists.|
|GCSE | OCR | Latin | audio | not published by the board | — | Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no listening audio (MP3) exists.|
|GCSE | OCR | Latin | transcript | not published by the board | — | Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no listening transcript exists.|
|GCSE | OCR | Latin | script | not published by the board | — | Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no teacher script exists.|
|A-Level | AQA | Bengali | audio | not published by the board | 1 | AQA's public assessment-resources page does not list a listening recording (MP3 or tracked ZIP) for these rows.|
|A-Level | AQA | Bengali | script | not published by the board | 15 | AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.|
|A-Level | AQA | Bengali | speaking | not published by the board | 0 | AQA publishes no speaking materials for this specification on its public assessment-resources page.|
|A-Level | AQA | Biblical Hebrew | audio | not published by the board | 0 | AQA's public assessment-resources page for this specification lists no listening audio; the specification has no public listening recording.|
|A-Level | AQA | Biblical Hebrew | script | not published by the board | 12 | AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.|
|A-Level | AQA | Biblical Hebrew | speaking | not published by the board | 0 | AQA publishes no speaking materials for this specification on its public assessment-resources page.|
|A-Level | AQA | Biblical Hebrew | transcript | not published by the board | 0 | AQA's public assessment-resources page for this specification lists no listening transcript.|
|A-Level | AQA | French | script | not published by the board | 16 | AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.|
|A-Level | AQA | German | script | not published by the board | 16 | AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.|
|A-Level | AQA | German | speaking | not published by the board | 1 | AQA publishes Paper 3 speaking candidate materials as PDF cards for the June series where available (linked here). No candidate material is published for these rows, and AQA does not publish per-series speaking ZIP packs.|
|A-Level | AQA | Modern Hebrew | script | not published by the board | 15 | AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.|
|A-Level | AQA | Modern Hebrew | speaking | not published by the board | 0 | AQA publishes no speaking materials for this specification on its public assessment-resources page.|
|A-Level | AQA | Panjabi | audio | not published by the board | 1 | AQA's public assessment-resources page does not list a listening recording (MP3 or tracked ZIP) for these rows.|
|A-Level | AQA | Panjabi | script | not published by the board | 18 | AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.|
|A-Level | AQA | Panjabi | speaking | not published by the board | 0 | AQA publishes no speaking materials for this specification on its public assessment-resources page.|
|A-Level | AQA | Panjabi | transcript | not published by the board | 1 | AQA's public assessment-resources page does not list a listening transcript for these rows.|
|A-Level | AQA | Polish | script | not published by the board | 18 | AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.|
|A-Level | AQA | Polish | speaking | not published by the board | 0 | AQA publishes no speaking materials for this specification on its public assessment-resources page.|
|A-Level | AQA | Spanish | script | not published by the board | 16 | AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.|
|A-Level | AQA | Spanish | speaking | not published by the board | 1 | AQA publishes Paper 3 speaking candidate materials as PDF cards for the June series where available (linked here). No candidate material is published for these rows, and AQA does not publish per-series speaking ZIP packs.|
|A-Level | Edexcel | Arabic | script | not published by the board | 18 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Arabic | speaking | not published by the board | 0 | Pearson publishes no speaking materials for this specification in its public exam-materials index.|
|A-Level | Edexcel | Arabic | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Chinese | script | not published by the board | 19 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Chinese | speaking | not published by the board | 2 | Pearson publishes this Paper 3 speaking material as a ZIP pack for 2023-2025 (linked here). For earlier series the candidate booklet is published as a PDF question paper (linked under QP), and no separate speaking-materials ZIP is published.|
|A-Level | Edexcel | Chinese | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | French | audio | not published by the board | 1 | Pearson does not list a public MP3 or recording ZIP for these Paper 1 rows in its public exam-materials index. Where a recording is published, this page links the official MP3 (or the official recording ZIP pack when no MP3 is published). For June 2019 Pearson publishes only WAV exemplar recordings, which are not linked in the MP3 audio field.|
|A-Level | Edexcel | French | script | not published by the board | 22 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | French | speaking | not published by the board | 3 | Pearson publishes this Paper 3 speaking material as a ZIP pack for 2023-2025 (linked here). For earlier series the candidate booklet is published as a PDF question paper (linked under QP), and no separate speaking-materials ZIP is published.|
|A-Level | Edexcel | French | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | German | audio | not published by the board | 1 | Pearson does not list a public MP3 or recording ZIP for these Paper 1 rows in its public exam-materials index. Where a recording is published, this page links the official MP3 (or the official recording ZIP pack when no MP3 is published). For June 2019 Pearson publishes only WAV exemplar recordings, which are not linked in the MP3 audio field.|
|A-Level | Edexcel | German | script | not published by the board | 22 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | German | speaking | not published by the board | 3 | Pearson publishes this Paper 3 speaking material as a ZIP pack for 2023-2025 (linked here). For earlier series the candidate booklet is published as a PDF question paper (linked under QP), and no separate speaking-materials ZIP is published.|
|A-Level | Edexcel | German | transcript | not published by the board | 7 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Greek | script | not published by the board | 15 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Greek | speaking | not published by the board | 0 | Pearson publishes no speaking materials for this specification in its public exam-materials index.|
|A-Level | Edexcel | Greek | transcript | not published by the board | 5 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Gujarati | script | not published by the board | 12 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Gujarati | speaking | not published by the board | 0 | Pearson publishes no speaking materials for this specification in its public exam-materials index.|
|A-Level | Edexcel | Gujarati | transcript | not published by the board | 4 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Italian | audio | not published by the board | 1 | Pearson does not list a public MP3 or recording ZIP for these Paper 1 rows in its public exam-materials index. Where a recording is published, this page links the official MP3 (or the official recording ZIP pack when no MP3 is published). For June 2019 Pearson publishes only WAV exemplar recordings, which are not linked in the MP3 audio field.|
|A-Level | Edexcel | Italian | script | not published by the board | 19 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Italian | speaking | not published by the board | 2 | Pearson publishes this Paper 3 speaking material as a ZIP pack for 2023-2025 (linked here). For earlier series the candidate booklet is published as a PDF question paper (linked under QP), and no separate speaking-materials ZIP is published.|
|A-Level | Edexcel | Italian | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Japanese | script | not published by the board | 18 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Japanese | speaking | not published by the board | 0 | Pearson publishes no speaking materials for this specification in its public exam-materials index.|
|A-Level | Edexcel | Japanese | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Persian | script | not published by the board | 18 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Persian | speaking | not published by the board | 0 | Pearson publishes no speaking materials for this specification in its public exam-materials index.|
|A-Level | Edexcel | Persian | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Portuguese | script | not published by the board | 18 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Portuguese | speaking | not published by the board | 0 | Pearson publishes no speaking materials for this specification in its public exam-materials index.|
|A-Level | Edexcel | Portuguese | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Russian | audio | not published by the board | 1 | Pearson does not list a public MP3 or recording ZIP for these Paper 1 rows in its public exam-materials index. Where a recording is published, this page links the official MP3 (or the official recording ZIP pack when no MP3 is published). For June 2019 Pearson publishes only WAV exemplar recordings, which are not linked in the MP3 audio field.|
|A-Level | Edexcel | Russian | script | not published by the board | 19 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Russian | speaking | not published by the board | 2 | Pearson publishes this Paper 3 speaking material as a ZIP pack for 2023-2025 (linked here). For earlier series the candidate booklet is published as a PDF question paper (linked under QP), and no separate speaking-materials ZIP is published.|
|A-Level | Edexcel | Russian | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Spanish | audio | not published by the board | 1 | Pearson does not list a public MP3 or recording ZIP for these Paper 1 rows in its public exam-materials index. Where a recording is published, this page links the official MP3 (or the official recording ZIP pack when no MP3 is published). For June 2019 Pearson publishes only WAV exemplar recordings, which are not linked in the MP3 audio field.|
|A-Level | Edexcel | Spanish | script | not published by the board | 22 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Spanish | speaking | not published by the board | 3 | Pearson publishes this Paper 3 speaking material as a ZIP pack for 2023-2025 (linked here). For earlier series the candidate booklet is published as a PDF question paper (linked under QP), and no separate speaking-materials ZIP is published.|
|A-Level | Edexcel | Spanish | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Turkish | script | not published by the board | 18 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Turkish | speaking | not published by the board | 0 | Pearson publishes no speaking materials for this specification in its public exam-materials index.|
|A-Level | Edexcel | Turkish | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | Edexcel | Urdu | script | not published by the board | 18 | Pearson publishes no teacher scripts publicly for this specification.|
|A-Level | Edexcel | Urdu | speaking | not published by the board | 0 | Pearson publishes no speaking materials for this specification in its public exam-materials index.|
|A-Level | Edexcel | Urdu | transcript | not published by the board | 6 | Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.|
|A-Level | OCR | Classical Greek | audio | not published by the board | 0 | OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.|
|A-Level | OCR | Classical Greek | script | not published by the board | 0 | OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.|
|A-Level | OCR | Classical Greek | speaking | not published by the board | 0 | OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.|
|A-Level | OCR | Classical Greek | transcript | not published by the board | 0 | OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.|
|A-Level | OCR | Latin | audio | not published by the board | 0 | OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.|
|A-Level | OCR | Latin | script | not published by the board | 0 | OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.|
|A-Level | OCR | Latin | speaking | not published by the board | 0 | OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.|
|A-Level | OCR | Latin | transcript | not published by the board | 0 | OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.|

</details>

## Per-subject coverage tables

## GCSE — AQA

|Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|Art & Design (3D Design) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 | |
|Art & Design (Art Craft & Design) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 | |
|Art & Design (Fine Art) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 | |
|Art & Design (Graphic Comm) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 | |
|Art & Design (Photography) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 | |
|Art & Design (Textiles Design) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 4 (2022–2025) | 5 | 2 | 0 | 3 | 10 | |
|Bengali | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 36 | 44 | 32 | 20 | |
|Biology | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 7 (2018, 2020–2025) | 25 | 25 | 25 | 21 | 4 | |
|Business | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 | |
|Chemistry | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 9 (2018–2025) | 31 | 30 | 30 | 26 | 7 | |
|Chinese (Spoken Mandarin) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 37 | 44 | 32 | 19 | |
|Citizenship Studies | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 | |
|Computer Science (8520) | Overall | 2018–2019 (2) | 2 | 18 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Computer Science (8525) | Overall + 3 option routes | 2022–2026 (5) | 20 | 180 | 6 (2020–2025) | 20 | 18 | 18 | 18 | 6 | |
|Dance | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 10 | 6 | 6 | 8 | 10 | |
|Design & Technology | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 10 | 6 | 6 | 9 | 9 | |
|Drama | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 14 | 6 | 6 | 12 | 18 | |
|Economics | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 12 | 12 | 12 | 7 | 5 | |
|Engineering | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 10 | 6 | 6 | 7 | 11 | |
|English Language | Overall | 2017–2019, 2022–2026 (8) | 8 | 72 | 10 (2020–2025) | 27 | 19 | 20 | 27 | 15 | |
|English Literature | Overall + 3 option routes | 2017–2019, 2022–2026 (8) | 11 | 99 | 6 (2020–2025) | 16 | 16 | 16 | 16 | 0 | |
|Food Preparation & Nutrition | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 7 (2019–2025) | 11 | 6 | 7 | 8 | 12 | |
|French (8652) | Foundation, Higher | 2026 (1) | 2 | 12 | 1 (2026) | 2 | 2 | 2 | 0 | 0 | |
|French (8658) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Geography | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 | |
|German (8662) | Foundation, Higher | 2026 (1) | 2 | 12 | 1 (2026) | 2 | 2 | 2 | 0 | 0 | |
|German (8668) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|History | Overall + 234 option routes | 2018–2019, 2022–2026 (7) | 954 | 8,586 | 6 (2020–2025) | 95 | 95 | 95 | 67 | 28 | |
|Italian | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 36 | 44 | 33 | 21 | |
|Mathematics | Foundation, Higher | 2017–2019, 2022–2026 (8) | 16 | 96 | 16 (2017–2025) | 95 | 95 | 95 | 95 | 0 | |
|Media Studies | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 16 | 11 | 12 | 12 | 13 | |
|Modern Hebrew | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 35 | 44 | 16 | 37 | |
|Music | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 15 | 7 | 6 | 12 | 20 | |
|Panjabi | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 36 | 43 | 32 | 21 | |
|Physical Education | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2020–2025) | 16 | 12 | 12 | 12 | 12 | |
|Physics | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 8 (2018–2025) | 29 | 29 | 29 | 25 | 4 | |
|Polish | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 44 | 36 | 44 | 38 | 14 | |
|Psychology | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 | |
|Religious Studies (Short Course) | Overall + 6 option routes | 2018–2019, 2022–2026 (7) | 46 | 414 | 6 (2020–2025) | 29 | 29 | 29 | 22 | 7 | |
|Religious Studies A | Overall + 29 option routes | 2018–2019, 2022–2026 (7) | 169 | 1,521 | 6 (2020–2025) | 53 | 53 | 53 | 42 | 11 | |
|Religious Studies B | Overall + 4 option routes | 2018–2019, 2022–2026 (7) | 32 | 288 | 6 (2020–2025) | 28 | 28 | 28 | 20 | 8 | |
|Sociology | Overall | 2019, 2022–2026 (6) | 6 | 54 | 6 (2020–2025) | 12 | 12 | 12 | 7 | 5 | |
|Spanish (8692) | Foundation, Higher | 2026 (1) | 2 | 12 | 1 (2026) | 2 | 2 | 2 | 0 | 0 | |
|Spanish (8698) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Statistics | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 28 | 27 | 25 | 19 | 13 | |
|Urdu | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 6 (2020–2025) | 41 | 33 | 41 | 32 | 17 | |

## GCSE — Edexcel

|Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|Arabic (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 52 | 42 | 42 | 51 | 21 | |
|Art & Design: 3D Design (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 | |
|Art & Design: Fine Art (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 | |
|Art & Design: Graphic Communication (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 | |
|Art & Design: Photography (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 | |
|Art & Design: Textile Design (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 | |
|Art, Craft & Design (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 13 | 7 | 0 | 11 | 21 | |
|Astronomy (01 02) | Overall | 2019, 2022–2026 (6) | 6 | 54 | 7 (2019–2025) | 14 | 14 | 14 | 14 | 0 | |
|Biblical Hebrew (01 02) | Overall | 2022–2026 (5) | 5 | 45 | 5 (2020, 2022–2025) | 10 | 10 | 10 | 10 | 0 | |
|Biology (Foundation) (1F 2F) | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 6 (2020–2025) | 24 | 24 | 24 | 24 | 0 | |
|Business (01 02) | Overall | 2019, 2022–2026 (6) | 6 | 54 | 7 (2019–2025) | 14 | 14 | 14 | 14 | 0 | |
|Chemistry (Foundation) (1F 2F) | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 6 (2020–2025) | 24 | 24 | 24 | 24 | 0 | |
|Chinese (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 49 | 39 | 39 | 49 | 20 | |
|Citizenship Studies (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 16 | 16 | 16 | 16 | 0 | |
|Computer Science (01 & 02) | Overall | 2018–2019 (2) | 2 | 18 | 2 (2017, 2021) | 3 | 3 | 3 | 2 | 1 | |
|Computer Science (01 02) | Overall | 2022–2026 (5) | 5 | 45 | 4 (2022–2025) | 8 | 8 | 8 | 8 | 0 | |
|Design & Technology | Overall + 7 option routes | 2019, 2022–2026 (6) | 41 | 369 | 7 (2019–2025) | 47 | 42 | 42 | 37 | 22 | |
|Drama (01 02 03) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 24 | 11 | 12 | 24 | 25 | |
|English Language (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 16 (2017–2025) | 43 | 32 | 32 | 43 | 22 | |
|English Language 2.0 (01 02) | Overall | 2022–2026 (5) | 5 | 45 | 8 (2022–2025) | 22 | 16 | 16 | 22 | 12 | |
|English Literature (01 02) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 9 (2017–2025) | 20 | 20 | 20 | 20 | 0 | |
|French (1FR0) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | 8 (2018–2025) | 60 | 48 | 48 | 60 | 24 | |
|French (1FR1) | Foundation, Higher | 2026 (1) | 2 | 12 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Geography A (01 02 03) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 24 | 24 | 24 | 24 | 0 | |
|Geography B (01 02 03) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 24 | 24 | 24 | 24 | 0 | |
|German (1GN0) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | 8 (2018–2025) | 60 | 48 | 48 | 60 | 24 | |
|German (1GN1) | Foundation, Higher | 2026 (1) | 2 | 12 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Greek (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 46 | 36 | 36 | 46 | 20 | |
|Gujarati (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2022–2026 (5) | 10 | 60 | 6 (2020–2025) | 38 | 30 | 30 | 38 | 16 | |
|History | Overall + 507 option routes | 2018–2019, 2022–2026 (7) | 772 | 6,948 | 9 (2017–2025) | 146 | 145 | 145 | 146 | 2 | |
|Italian (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 49 | 39 | 39 | 49 | 20 | |
|Japanese (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 46 | 36 | 36 | 46 | 20 | |
|Mathematics (Foundation) (1F 2F 3F) | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 14 (2017–2025) | 72 | 72 | 72 | 72 | 6 | |
|Music (01 02 03) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 20 | 9 | 8 | 20 | 23 | |
|Persian (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2022–2026 (5) | 10 | 60 | 6 (2020–2025) | 38 | 30 | 29 | 38 | 17 | |
|Physical Education (01 02 03 04) | Overall | 2018–2019, 2022–2026 (7) | 7 | 63 | 8 (2018–2025) | 28 | 16 | 16 | 28 | 24 | |
|Physical Education (Short Course) (01 & 02) | Overall | 2018–2019, 2022 (3) | 3 | 27 | 4 (2018–2020, 2022) | 5 | 4 | 4 | 5 | 2 | |
|Physics (Foundation) (1F 2F) | Foundation, Higher | 2018–2019, 2022–2026 (7) | 14 | 84 | 6 (2020–2025) | 24 | 24 | 24 | 24 | 0 | |
|Portuguese (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2022–2026 (5) | 10 | 60 | 6 (2020–2025) | 41 | 33 | 33 | 37 | 20 | |
|Psychology (01 02) | Overall | 2019, 2022–2026 (6) | 6 | 54 | 7 (2019–2025) | 14 | 14 | 14 | 14 | 0 | |
|Religious Studies A | Overall + 19 option routes | 2018–2019, 2022–2026 (7) | 100 | 900 | 8 (2018–2025) | 99 | 99 | 99 | 96 | 3 | |
|Religious Studies A (Short Course) | Overall + 5 option routes | 2018–2019, 2022 (3) | 15 | 135 | 4 (2018–2020, 2022) | 14 | 14 | 14 | 14 | 0 | |
|Religious Studies B | Overall + 40 option routes | 2018–2019, 2022–2026 (7) | 191 | 1,719 | 8 (2018–2025) | 131 | 128 | 130 | 122 | 13 | |
|Religious Studies B (Short Course) | Overall + 13 option routes | 2018–2019, 2022 (3) | 36 | 324 | 5 (2018–2022) | 54 | 54 | 54 | 49 | 5 | |
|Russian (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 52 | 42 | 42 | 52 | 20 | |
|Spanish (1SP0) | Foundation, Higher | 2018–2019, 2022–2025 (6) | 12 | 72 | 8 (2018–2025) | 60 | 48 | 46 | 60 | 26 | |
|Spanish (1SP1) | Foundation, Higher | 2026 (1) | 2 | 12 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Statistics (Foundation) (1F 2F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 28 | 28 | 28 | 28 | 0 | |
|Turkish (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2022–2026 (5) | 10 | 60 | 6 (2020–2025) | 44 | 36 | 36 | 44 | 16 | |
|Urdu (Foundation) (1F 2F 3F 4F) | Foundation, Higher | 2019, 2022–2026 (6) | 12 | 72 | 7 (2019–2025) | 52 | 42 | 42 | 49 | 23 | |

## GCSE — OCR

|Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|Ancient History | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 14 | 14 | 14 | 10 | 4 | |
|Art & Design: 3D Design | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Art & Design: Art, Craft & Design | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Art & Design: Critical & Contextual Studies | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Art & Design: Fine Art | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Art & Design: Graphic Communication | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Art & Design: Photography | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Art & Design: Textile Design | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | — | — | — | — | — | 0 | No public paper page — not published by the board|
|Biology A (Gateway Science) (J247F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Biology A (Gateway Science) (J247H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 14 | 2 | |
|Biology B (Twenty First Century Science) (J257F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Biology B (Twenty First Century Science) (J257H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Business | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 | |
|Chemistry A (Gateway Science) (J248F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Chemistry A (Gateway Science) (J248H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 14 | 2 | |
|Chemistry B (Twenty First Century Science) (J258F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Chemistry B (Twenty First Century Science) (J258H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Citizenship Studies | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|Classical Civilisation | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 25 | 25 | 25 | 20 | 5 | |
|Classical Greek | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 30 | 30 | 30 | 23 | 7 | |
|Computer Science (J276) | Higher | 2018–2019 (2) | 2 | 18 | 4 (2018–2021) | 8 | 6 | 6 | 6 | 6 | |
|Computer Science (J277) | Higher | 2022–2026 (5) | 5 | 45 | 4 (2022–2025) | 8 | 8 | 8 | 8 | 0 | |
|Design & Technology | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 5 | 5 | 5 | 4 | 1 | |
|Drama | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 9 | 5 | 5 | 8 | 9 | |
|Economics | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 | |
|English Language | Higher | 2017–2019, 2022–2026 (8) | 8 | 72 | 8 (2021–2025) | 17 | 16 | 16 | 17 | 2 | |
|English Literature | Higher | 2017–2019, 2022–2026 (8) | 8 | 72 | 5 (2021–2025) | 14 | 14 | 14 | 10 | 4 | |
|Food Preparation & Nutrition | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 5 | 5 | 5 | 4 | 1 | |
|Geography A (Geographical Themes) | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|Geography B (Geography for Enquiring Minds) | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|History A | Higher + 12 option routes | 2018–2019, 2022–2026 (7) | 54 | 486 | 5 (2021–2025) | 57 | 57 | 57 | 36 | 21 | |
|History B | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 71 | 71 | 71 | 43 | 28 | |
|Latin | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 30 | 30 | 30 | 24 | 6 | |
|Mathematics (J560F) | Foundation | 2017–2019, 2022–2026 (8) | 8 | 40 | 15 (2017–2025) | 45 | 45 | 45 | 39 | 10 | |
|Mathematics (J560H) | Higher | 2017–2019, 2022–2026 (8) | 8 | 56 | 15 (2017–2025) | 45 | 45 | 45 | 39 | 10 | |
|Media Studies | Higher | 2019, 2022–2026 (6) | 6 | 54 | 3 (2023–2025) | 6 | 6 | 6 | 6 | 0 | |
|Music | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 5 | 5 | 5 | 4 | 1 | |
|Physical Education | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 | |
|Physics A (Gateway Science) (J249F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Physics A (Gateway Science) (J249H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 14 | 2 | |
|Physics B (Twenty First Century Science) (J259F) | Foundation | 2018–2019, 2022–2026 (7) | 7 | 35 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Physics B (Twenty First Century Science) (J259H) | Higher | 2018–2019, 2022–2026 (7) | 7 | 49 | 8 (2018–2025) | 16 | 16 | 16 | 12 | 4 | |
|Psychology | Higher | 2019, 2022–2026 (6) | 6 | 54 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 | |
|Religious Studies | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 5 (2021–2025) | 39 | 39 | 39 | 28 | 11 | |
|Religious Studies (Short Course) | Higher | 2018–2019, 2022–2026 (7) | 7 | 63 | 6 (2021–2025) | 6 | 5 | 5 | 4 | 4 | |

## AL — AQA

|Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|Accounting | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 | |
|Art & Design | Overall + 6 option routes | 2019, 2022–2026 (6) | 42 | 252 | 3 (2022–2023, 2025) | 19 | 6 | 0 | 13 | 38 | |
|Bengali | Overall | 2022–2026 (5) | 5 | 30 | 5 (2020, 2022–2025) | 15 | 15 | 15 | 0 | 15 | |
|Biblical Hebrew | Overall | 2022–2026 (5) | 5 | 30 | 4 (2022–2025) | 12 | 12 | 12 | 0 | 12 | |
|Biology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 23 | 23 | 23 | 23 | 0 | |
|Business | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 18 | 18 | 18 | 15 | 3 | |
|Chemistry | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 | |
|Computer Science | Overall + 5 option routes | 2019, 2022–2026 (6) | 31 | 186 | 6 (2020–2025) | 16 | 12 | 12 | 13 | 11 | |
|D&T: Fashion and Textiles | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 32 | 24 | 24 | 24 | 24 | |
|D&T: Product Design | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 32 | 24 | 24 | 24 | 24 | |
|Dance | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2020, 2022–2025) | 9 | 6 | 7 | 8 | 6 | |
|Drama and Theatre | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 14 | 6 | 6 | 12 | 18 | |
|Economics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 18 | 18 | 18 | 14 | 4 | |
|English Language | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 16 | 12 | 12 | 12 | 12 | |
|English Language and Literature | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 22 | 18 | 18 | 16 | 14 | |
|English Literature A | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 16 | 12 | 12 | 10 | 14 | |
|English Literature B | Overall + 4 option routes | 2019, 2022–2026 (6) | 30 | 180 | 6 (2020–2025) | 28 | 24 | 24 | 20 | 16 | |
|Environmental Science | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 12 | 12 | 12 | 8 | 4 | |
|French | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 16 | 12 | 16 | 12 | 8 | |
|Further Mathematics | Overall + 3 option routes | 2019, 2022–2026 (6) | 24 | 144 | 7 (2019–2025) | 35 | 35 | 34 | 25 | 11 | |
|Geography | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 16 | 12 | 12 | 14 | 10 | |
|German | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 16 | 12 | 16 | 12 | 8 | |
|History | Overall + 99 option routes | 2019, 2022–2026 (6) | 539 | 3,234 | 6 (2020–2025) | 175 | 171 | 171 | 102 | 81 | |
|Law | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 24 | 24 | 24 | 16 | 8 | |
|Mathematics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 24 | 24 | 24 | 24 | 0 | |
|Media Studies | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 16 | 12 | 12 | 12 | 12 | |
|Modern Hebrew | Overall | 2022–2026 (5) | 5 | 30 | 5 (2021–2025) | 15 | 15 | 15 | 0 | 15 | |
|Music | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2020, 2022–2025) | 13 | 5 | 5 | 12 | 17 | |
|Panjabi | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 17 | 18 | 12 | 7 | |
|Philosophy | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 12 | 12 | 12 | 7 | 5 | |
|Physical Education | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 16 | 12 | 12 | 12 | 12 | |
|Physics | Overall + 5 option routes | 2019, 2022–2026 (6) | 36 | 216 | 9 (2017–2025) | 72 | 72 | 72 | 62 | 10 | |
|Polish | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 11 | 7 | |
|Politics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 18 | 17 | 18 | 12 | 7 | |
|Psychology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 19 | 18 | 18 | 18 | 3 | |
|Religious Studies | Overall + 5 option routes | 2019, 2022–2026 (6) | 36 | 216 | 6 (2020–2025) | 36 | 36 | 36 | 14 | 22 | |
|Sociology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 6 (2020–2025) | 18 | 18 | 18 | 17 | 1 | |
|Spanish | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 6 (2020–2025) | 16 | 12 | 16 | 11 | 9 | |

## AL — Edexcel

|Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|Arabic | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 | |
|Art and Design (3D Design) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | |
|Art and Design (Art, Craft and Design) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | |
|Art and Design (Fine Art) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | |
|Art and Design (Graphic Communication) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | |
|Art and Design (Photography) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | |
|Art and Design (Textile Design) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 15 | 7 | 0 | 10 | 28 | |
|Biology A (Salters Nuffield) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 58 | 54 | 54 | 58 | 8 | |
|Biology B | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 58 | 54 | 54 | 58 | 8 | |
|Business | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 | |
|Chemistry | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 29 | 27 | 27 | 29 | 4 | |
|Chinese | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 19 | 16 | 18 | 19 | 4 | |
|Design and Technology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 12 | 7 | 7 | 12 | 10 | |
|Drama and Theatre | Overall + 3 option routes | 2019, 2022–2026 (6) | 9 | 54 | 8 (2018–2025) | 18 | 8 | 8 | 18 | 20 | |
|Economics A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 | |
|Economics B | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 | |
|English Language | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 26 | 18 | 18 | 26 | 16 | |
|English Language & Literature | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 35 | 27 | 27 | 35 | 16 | |
|English Literature | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 34 | 27 | 27 | 34 | 14 | |
|French | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 22 | 19 | 22 | 22 | 3 | |
|Further Mathematics | Overall + 10 option routes | 2019, 2022–2026 (6) | 66 | 396 | 7 (2019–2025) | 70 | 70 | 70 | 69 | 1 | |
|Geography | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 30 | 24 | 24 | 30 | 12 | |
|German | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 22 | 19 | 22 | 22 | 3 | |
|Greek | Overall | 2022–2026 (5) | 5 | 30 | 5 (2020, 2022–2025) | 15 | 15 | 15 | 15 | 0 | |
|Gujarati | Overall | 2022–2026 (5) | 5 | 30 | 4 (2022–2025) | 12 | 12 | 12 | 12 | 0 | |
|History | Overall + 96 option routes | 2019, 2022–2026 (6) | 441 | 2,646 | 9 (2017–2025) | 237 | 230 | 230 | 237 | 14 | |
|History of Art | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 14 | 14 | 12 | 14 | 2 | |
|Italian | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 19 | 16 | 19 | 19 | 3 | |
|Japanese | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 | |
|Mathematics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 31 | 31 | 31 | 31 | 0 | |
|Music | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2018–2025) | 21 | 11 | 8 | 20 | 24 | |
|Music Technology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 24 | 14 | 14 | 24 | 20 | |
|Persian | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 | |
|Physical Education | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 28 | 16 | 16 | 28 | 24 | |
|Physics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 29 | 27 | 27 | 29 | 4 | |
|Politics | Overall + 2 option routes | 2019, 2022–2026 (6) | 18 | 108 | 7 (2019–2025) | 28 | 28 | 28 | 28 | 0 | |
|Portuguese | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 | |
|Psychology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 27 | 0 | |
|Religious Studies | Overall + 12 option routes | 2019, 2022–2026 (6) | 64 | 384 | 8 (2018–2025) | 65 | 65 | 65 | 63 | 2 | |
|Russian | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 19 | 16 | 18 | 19 | 4 | |
|Spanish | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 22 | 19 | 22 | 22 | 3 | |
|Statistics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 7 (2019–2025) | 21 | 21 | 21 | 21 | 0 | |
|Turkish | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 | |
|Urdu | Overall | 2022–2026 (5) | 5 | 30 | 6 (2020–2025) | 18 | 18 | 18 | 18 | 0 | |

## AL — OCR

|Subject | Tiers | Boundary series | Boundary sheets | Boundary grades | Paper series | Papers | QP | MS | ER | Missing docs (covered) | Notes|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|Ancient History | Overall + 9 option routes | 2019, 2022–2026 (6) | 33 | 198 | 5 (2021–2025) | 30 | 30 | 30 | 24 | 6 | |
|Art and Design | Overall | 2019, 2023–2026 (5) | 5 | 30 | 1 (2019) | 1 | 1 | 0 | 0 | 2 | |
|Biology A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 23 | 4 | |
|Biology B (Advancing Biology) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 18 | 9 | |
|Business | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|Chemistry A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 24 | 3 | |
|Chemistry B (Salters) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 24 | 3 | |
|Classical Civilisation | Overall + 16 option routes | 2019, 2022–2026 (6) | 102 | 612 | 5 (2021–2025) | 45 | 45 | 45 | 36 | 9 | |
|Classical Greek | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 20 | 20 | 20 | 16 | 4 | |
|Computer Science | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 10 | 10 | 10 | 10 | 0 | |
|Design and Technology | Overall + 3 option routes | 2019, 2022–2026 (6) | 24 | 144 | 5 (2021–2025) | 30 | 30 | 30 | 15 | 15 | |
|Drama and Theatre | Overall | 2019, 2022–2026 (6) | 6 | 36 | 4 (2022–2025) | 34 | 30 | 30 | 20 | 22 | |
|Economics | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|English Language | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 | |
|English Language and Literature (EMC) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|English Literature | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 14 | 10 | 10 | 14 | 8 | |
|Film Studies | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 10 | 10 | 10 | 8 | 2 | |
|Further Mathematics A | Overall + 6 option routes | 2019, 2022–2026 (6) | 42 | 252 | 7 (2019–2025) | 42 | 42 | 42 | 32 | 10 | |
|Further Mathematics B (MEI) | Overall + 30 option routes | 2019, 2022–2026 (6) | 161 | 966 | 7 (2019–2025) | 62 | 62 | 61 | 40 | 23 | |
|Geography | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|Geology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|History A | Overall + 69 option routes | 2019, 2022–2026 (6) | 75 | 450 | 6 (2018, 2021–2025) | 298 | 294 | 294 | 160 | 146 | |
|Latin | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 20 | 20 | 20 | 16 | 4 | |
|Law (H415) | Overall | 2019 (1) | 1 | 6 | 4 (2022–2025) | 16 | 16 | 16 | 16 | 0 | |
|Law (H418) | Overall + 2 option routes | 2022–2026 (5) | 11 | 66 | 4 (2022–2025) | 16 | 16 | 16 | 16 | 0 | |
|Mathematics A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 24 | 24 | 23 | 24 | 1 | |
|Mathematics B (MEI) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 8 (2018–2025) | 24 | 24 | 24 | 24 | 0 | |
|Media Studies | Overall | 2019, 2022–2026 (6) | 6 | 36 | 3 (2023–2025) | 6 | 6 | 6 | 6 | 0 | |
|Music | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 5 | 5 | 5 | 4 | 1 | |
|Physical Education | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|Physics A | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 24 | 3 | |
|Physics B (Advancing Physics) | Overall | 2019, 2022–2026 (6) | 6 | 36 | 9 (2017–2025) | 27 | 27 | 27 | 21 | 6 | |
|Psychology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |
|Religious Studies | Overall + 1 option routes | 2019, 2022–2026 (6) | 7 | 42 | 5 (2021–2025) | 34 | 34 | 34 | 24 | 10 | |
|Sociology | Overall | 2019, 2022–2026 (6) | 6 | 36 | 5 (2021–2025) | 15 | 15 | 15 | 12 | 3 | |


## Remaining gaps: subjects with no public papers

All 17 entries were rechecked in this pass; the reasons remain true. OCR Computer Science J276 was removed from this list because its legacy papers were added.

|Level | Board | Subject | Reason | Note|
|--- | --- | --- | --- | ---|
|GCSE | AQA | Computer Science (8520) | not published by the board | Legacy specification retired; AQA no longer lists 8520 past papers on its public website. Use Computer Science 8525.|
|GCSE | AQA | French (8658) | not published by the board | AQA removed legacy 8658 past papers from its public website on 1 December 2026; they remain only on secure Centre Services.|
|GCSE | AQA | German (8668) | not published by the board | AQA removed legacy 8668 past papers from its public website on 1 December 2026; they remain only on secure Centre Services.|
|GCSE | AQA | Spanish (8698) | not published by the board | AQA removed legacy 8698 past papers from its public website on 1 December 2026; they remain only on secure Centre Services.|
|GCSE | Edexcel | French (1FR1) | not published by the board | First examined June 2026. Pearson lists 2026 papers and mark schemes only behind secure Edexcel Online login; sample assessment materials are public.|
|GCSE | Edexcel | German (1GN1) | not published by the board | First examined June 2026. Pearson lists 2026 papers and mark schemes only behind secure Edexcel Online login; sample assessment materials are public.|
|GCSE | Edexcel | Spanish (1SP1) | not published by the board | First examined June 2026. Pearson lists 2026 papers and mark schemes only behind secure Edexcel Online login; sample assessment materials are public.|
|GCSE | OCR | Art & Design: 3D Design | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers.|
|GCSE | OCR | Art & Design: Art, Craft & Design | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers.|
|GCSE | OCR | Art & Design: Critical & Contextual Studies | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers.|
|GCSE | OCR | Art & Design: Fine Art | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers.|
|GCSE | OCR | Art & Design: Graphic Communication | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers.|
|GCSE | OCR | Art & Design: Photography | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers.|
|GCSE | OCR | Art & Design: Textile Design | not published by the board | Non-exam assessment (portfolio and externally set task). OCR publishes set tasks and moderation guidance, not written exam papers.|

## Remaining gaps: paper QP/MS/ER documents

These are the 2,275 missing document links that remain. They are not download failures: each is recorded by a rule as board non-publication, outside the bundled boundary scope, or a non-paper row. Counts are the exact number of missing QP/MS/ER fields matched by each rule.

|Rule | Level | Board | Subject filter | Boundary subject filter | Paper subject filter | Series filter | Year filter | Tier filter | Code filter | Documents | Matched | Reason | Note|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|resit-er-2020-2021 | * | * | — | — | — | `^November 202[01]$` | — | — | — | er | 719 | not published by the board | Boards did not publish examiner reports for many papers in the November 2020 and November 2021 resit series; where a report is published on the board page it is included. Both series were affected by the COVID-19 exam arrangements.|
|edexcel-gcse-mfl-speaking | GCSE | Edexcel | `^(Arabic\|Chinese\|French\|German\|Greek\|Gujarati\|Italian\|Japanese\|Persian\|Portuguese\|Russian\|Spanish\|Turkish\|Urdu) \(` | — | — | — | — | — | `^Paper 2[FH]?$` | qp/ms | 276 | not published by the board | Pearson publishes the speaking test as teacher/candidate speaking materials (public ZIP packs), linked separately in the Speaking materials (ZIP) field. It does not publish a separate question paper PDF or mark scheme for the speaking test.|
|edexcel-gcse-art-nea | GCSE | Edexcel | `^(Art & Design:\|Art, Craft & Design)` | — | — | — | — | — | — | — | 126 | not published by the board | Art and Design is NEA/portfolio plus an externally set assignment; Pearson publishes no question papers, mark schemes or component examiner reports.|
|ocr-al-history-er | AL | OCR | `^History A$` | — | — | — | — | — | — | er | 79 | not published by the board | OCR publishes examiner reports for selected History options only; many optional papers have no published report.|
|aqa-gcse-art-nea | GCSE | AQA | `^Art & Design \(` | — | — | — | — | — | — | — | 60 | not published by the board | Art and Design is assessed by NEA/portfolio and an externally set assignment; AQA publishes no question papers, mark schemes or component examiner reports.|
|aqa-al-nea-components | AL | AQA | `^(Computer Science\|English Language\|English Language and Literature\|English Literature A\|English Literature B\|Media Studies\|Physical Education)$` | — | — | — | — | — | `^C$` | qp/ms | 56 | not published by the board | Coursework/NEA component: no public question paper or mark scheme exists.|
|aqa-gcse-mfl-speaking | GCSE | AQA | `^(Italian\|Bengali\|Urdu\|Chinese \(Spoken Mandarin\)\|Panjabi\|Polish)$` | — | — | — | — | — | `^S[FH]$` | qp | 47 | not published by the board | Speaking tests are not published as public question papers (secure/teacher access only).|
|edexcel-al-english-nea | AL | Edexcel | `^(English Language\|English Language and Literature\|English Literature)$` | — | — | — | — | — | `^(Paper 3\|Paper 4\|03\|04)$` | qp/ms | 46 | not published by the board | Coursework/NEA component: no public question paper or mark scheme exists.|
|aqa-gcse-nea-components | GCSE | AQA | `^(Dance\|Drama\|Media Studies\|Physical Education)$` | — | — | — | — | — | `^(C\|X)$` | qp/ms | 40 | not published by the board | Coursework, performance and externally set assignment components are non-exam assessment; there are no public question papers or mark schemes.|
|aqa-al-art-nea | AL | AQA | `^Art & Design$` | — | — | — | — | — | — | — | 38 | not published by the board | A-Level Art and Design is a non-exam portfolio assessment; AQA publishes no question papers or mark schemes and not every component report.|
|aqa-al-small-languages-er | AL | AQA | `^(Bengali\|Biblical Hebrew\|Modern Hebrew)$` | — | — | — | — | — | — | er | 36 | not published by the board | AQA publishes question papers and mark schemes for these small-entry languages but no examiner reports.|
|edexcel-gcse-english-speaking | GCSE | Edexcel | `^English Language` | — | — | — | — | — | `^Spoken language endorsement$` | qp/ms | 34 | not published by the board | Spoken language endorsement is NEA: no question paper or mark scheme is published.|
|edexcel-al-art-nea | AL | Edexcel | `^Art & Design$` | — | — | — | — | — | — | — | 28 | not published by the board | A-Level Art and Design is NEA/portfolio plus an externally set assignment; Pearson publishes no question papers, mark schemes or component reports.|
|edexcel-al-music-nea | AL | Edexcel | `^Music$` | — | — | — | — | — | — | — | 24 | not published by the board | Performance and composition components are NEA; Pearson publishes no question papers or mark schemes and some examiner reports are absent.|
|edexcel-al-pe-nea | AL | Edexcel | `^Physical Education$` | — | — | — | — | — | `^(Paper 3\|Paper 4\|03\|04)$` | qp/ms | 24 | not published by the board | Practical performance and performance analysis are NEA; no public question papers or mark schemes exist.|
|edexcel-gcse-drama-nea | GCSE | Edexcel | `^Drama \(01 02 03\)$` | — | — | — | — | — | `^Paper [12]$` | qp/ms | 24 | not published by the board | Devising and performance components are NEA; no public question papers or mark schemes exist.|
|edexcel-gcse-pe-nea | GCSE | Edexcel | `^Physical Education \(01 02 03 04\)$` | — | — | — | — | — | `^Paper [34]$` | qp/ms | 24 | not published by the board | Practical performance and personal exercise programme are NEA; no public question papers or mark schemes exist.|
|ocr-gcse-history-er | GCSE | OCR | `^History [AB]$` | — | — | — | — | — | — | er | 24 | not published by the board | OCR publishes examiner reports for some History options only; missing options were checked against OCR's assessment page.|
|edexcel-gcse-music-nea | GCSE | Edexcel | `^Music \(01 02 03\)$` | — | — | — | — | — | — | — | 23 | not published by the board | Performing and composing components are NEA; Pearson publishes no question papers or mark schemes for these components.|
|ocr-al-legacy-er | AL | OCR | — | — | — | `^(June\|November) (2017\|2018\|2019)$` | — | — | — | er | 23 | not published by the board | OCR does not publish examiner reports for these legacy 2017-2019 series.|
|aqa-al-history-er | AL | AQA | `^History$` | — | — | — | — | — | — | er | 22 | not published by the board | AQA publishes examiner reports for selected History options only; many optional papers have no published report.|
|aqa-al-nea-cx | AL | AQA | `^(Dance\|Drama)$` | — | — | — | — | — | `^(C\|X)$` | qp/ms | 21 | not published by the board | Performance/choreography/devising NEA: no public question paper or mark scheme exists.|
|edexcel-al-drama-nea | AL | Edexcel | `^Drama and Theatre$` | — | — | — | — | — | `^(Paper 1\|Paper 2\|01\|02\|2A\|2B)$` | qp/ms | 20 | not published by the board | Devising and text-in-performance components are NEA; no public question papers or mark schemes exist.|
|edexcel-al-music-tech-nea | AL | Edexcel | `^Music Technology$` | — | — | — | — | — | `^(Paper 1\|Paper 2\|01\|02)$` | qp/ms | 20 | not published by the board | Sequencing/recording and composing/technology-based NEA components: no public question papers or mark schemes exist.|
|edexcel-al-mfl-speaking-materials | AL | Edexcel | `^(Chinese\|French\|German\|Italian\|Russian\|Spanish)$` | — | — | `^June 202[345]$` | — | — | `^03$` | qp | 18 | not published by the board | Pearson publishes Paper 3 speaking materials as public ZIP packs (teacher and candidate booklets), linked separately in the Speaking materials (ZIP) field. It does not publish a separate question paper PDF for these rows.|
|aqa-gcse-music-nea | GCSE | AQA | `^Music$` | — | — | — | — | — | `^(C\|P\|CE\|PE)$` | — | 17 | not published by the board | Composing and performing components are non-exam assessment; mark schemes and examiner reports are not published for these components.|
|aqa-al-geography-history-nea | AL | AQA | `^(Geography\|History)$` | — | — | — | — | — | `^(3\|C)$` | qp/ms | 16 | not published by the board | Geographical investigation / historical investigation NEA: no public question paper or mark scheme exists.|
|aqa-al-music-nea | AL | AQA | `^Music$` | — | — | — | — | — | `^(C\|P\|CE)$` | qp/ms | 16 | not published by the board | Performance and composition NEA components: no public question papers or mark schemes exist.|
|aqa-al-nea-ce | AL | AQA | `^Design and Technology$` | — | — | — | — | — | `^(C\|CE)$` | qp/ms | 16 | not published by the board | Design and make NEA: no public question paper or mark scheme exists.|
|aqa-gcse-dt-engineering-nea | GCSE | AQA | `^(Design & Technology\|Engineering)$` | — | — | — | — | — | `^(C\|CE)$` | qp/ms | 16 | not published by the board | NEA coursework/design and make task: no public question paper or mark scheme exists.|
|aqa-gcse-modern-hebrew-foundation-er | GCSE | AQA | `^Modern Hebrew$` | — | — | — | — | — | `^[LRSW]F$` | er | 16 | not published by the board | AQA does not publish Foundation-tier examiner reports for Modern Hebrew (8678); Higher-tier reports are published.|
|edexcel-al-practical-endorsement | AL | Edexcel | `^(Biology\|Chemistry\|Physics)$` | — | — | — | — | — | `^E$` | qp/ms | 16 | not published by the board | Practical endorsement is teacher-assessed NEA; no public question paper or mark scheme exists.|
|aqa-gcse-english-speaking | GCSE | AQA | `^English Language$` | — | — | — | — | — | `^(C\|3)$` | qp/ms | 14 | not published by the board | Spoken language endorsement (NEA): no question paper or mark scheme is published.|
|edexcel-al-history-nea | AL | Edexcel | `^History$` | — | — | — | — | — | `^(Paper 4\|04)$` | qp/ms | 14 | not published by the board | Historical enquiry NEA: no public question paper or mark scheme exists.|
|ocr-al-drama-er | AL | OCR | `^Drama and Theatre$` | — | — | — | — | — | — | er | 14 | not published by the board | OCR does not publish examiner reports for every Drama and Theatre option/series.|
|aqa-al-mfl-speaking | AL | AQA | `^(French\|German\|Spanish\|Panjabi)$` | — | — | — | — | — | `^3$` | qp | 13 | not published by the board | Oral/speaking examination is not published as a public question paper (teacher/visiting examiner access only).|
|edexcel-al-geography-nea | AL | Edexcel | `^Geography$` | — | — | — | — | — | `^(Paper 4\|04)$` | qp/ms | 12 | not published by the board | Independent investigation NEA: no public question paper or mark scheme exists.|
|ocr-gcse-maths-2017-er | GCSE | OCR | `^Mathematics \(J560[FH]\)$` | — | — | `2017` | — | — | — | er | 12 | not published by the board | OCR published one whole-qualification examiner report for 2017 (the overall row) and no per-component reports.|
|aqa-al-rs-er | AL | AQA | `^Religious Studies$` | — | — | — | — | — | — | er | 10 | not published by the board | AQA does not publish examiner reports for every RS option and series.|
|edexcel-al-product-design-nea | AL | Edexcel | `^Product Design$` | — | — | — | — | — | `^(Paper 2\|02)$` | qp/ms | 10 | not published by the board | Design and make NEA: no public question paper or mark scheme exists.|
|edexcel-gcse-dt-nea | GCSE | Edexcel | `^Design & Technology$` | — | — | — | — | — | `^Paper 2$` | qp/ms | 10 | not published by the board | Design and make NEA component: no public question paper or mark scheme exists.|
|edexcel-gcse-rs-b-er | GCSE | Edexcel | `^Religious Studies B$` | — | — | — | — | — | — | er | 9 | not published by the board | Pearson does not publish an examiner report for every RS option/series.|
|ocr-al-dt-er | AL | OCR | `^Design and Technology$` | — | — | — | — | — | — | er | 9 | not published by the board | OCR does not publish examiner reports for these D&T endorsement components/series.|
|aqa-gcse-food-nea | GCSE | AQA | `^Food Preparation & Nutrition$` | — | — | — | — | — | `^(C\|NEA)$` | qp/ms | 8 | not published by the board | NEA food investigation and preparation task: no public question paper or mark scheme exists.|
|aqa-gcse-modern-hebrew-speaking-qp | GCSE | AQA | `^Modern Hebrew$` | — | — | — | — | — | `^S[FH]$` | qp | 8 | not published by the board | Modern Hebrew speaking is teacher-conducted/endorsed assessment; AQA publishes no question paper for the speaking components.|
|edexcel-gcse-mfl-er | GCSE | Edexcel | `^(Arabic\|Chinese\|French\|German\|Greek\|Gujarati\|Italian\|Japanese\|Persian\|Portuguese\|Russian\|Spanish\|Turkish\|Urdu) \(` | — | — | — | — | — | — | er | 8 | not published by the board | Pearson does not publish examiner reports for some option/series entries (for example Arabic/Urdu Paper 3 2019 and Portuguese Paper 1 2022).|
|ocr-al-drama-nea | AL | OCR | `^Drama and Theatre$` | — | — | — | — | — | `^21$` | qp/ms | 8 | not published by the board | Exploring and performing texts is NEA; no public question paper or mark scheme exists.|
|ocr-al-english-lit-nea | AL | OCR | `^English Literature$` | — | — | — | — | — | `^03$` | qp/ms | 8 | not published by the board | Literature post-1900 is NEA coursework; no public question paper or mark scheme exists.|
|ocr-al-history-nea | AL | OCR | `^History A$` | — | — | — | — | — | — | qp/ms | 8 | not published by the board | Topic based essay is NEA; no public question paper or mark scheme exists.|
|ocr-gcse-drama-nea | GCSE | OCR | `^Drama$` | — | — | — | — | — | `^03$` | qp/ms | 8 | not published by the board | Presenting and performing texts is NEA; no public question paper or mark scheme exists.|
|ocr-gcse-maths-overall-report | GCSE | OCR | `^Mathematics \(J560[FH]\)$` | — | — | — | — | — | `^overall$` | qp/ms | 8 | not a paper row | Whole-qualification examiner report row; there is no question paper or mark scheme for it.|
|aqa-al-single-gaps | AL | AQA | `^(Economics\|English Literature A\|Philosophy\|Polish\|Sociology\|Spanish)$` | — | — | `^(June 2024\|June 2025)$` | — | — | — | er | 7 | not published by the board | Checked against AQA's assessment page: the examiner report for this paper/series is not listed.|
|edexcel-gcse-dt-reports | GCSE | Edexcel | `^Design & Technology$` | — | — | — | — | — | — | er | 6 | not published by the board | Pearson does not publish examiner reports for every D&T specialism/series.|
|edexcel-gcse-maths-report-rows | GCSE | Edexcel | `^Mathematics` | — | — | — | — | — | `^(Chief examiner report\|Whole course)$` | — | 6 | not a paper row | Report-only record; there is no question paper or mark scheme for this row.|
|edexcel-gcse-rs-b-short-er | GCSE | Edexcel | `^Religious Studies B \(Short Course\)$` | — | — | — | — | — | — | er | 5 | not published by the board | Pearson does not publish examiner reports for all Short Course option/series entries.|
|aqa-al-physics-er | AL | AQA | `^Physics$` | — | — | — | — | — | — | er | 4 | not published by the board | No examiner reports are published for Paper 3BE (Turning Points) or for some November series.|
|aqa-gcse-cs-nov2020 | GCSE | AQA | `^Computer Science \(8525\)$` | — | — | `^November 2020$` | — | — | `^[12]$` | qp/ms | 4 | not published by the board | AQA lists examiner reports only for the November 2020 series; no question papers or mark schemes are public.|
|edexcel-gcse-secure-ms-nov2021 | GCSE | Edexcel | `^(Persian\|Religious Studies B\|Spanish)` | — | — | `^November 2021$` | — | — | — | ms | 4 | not published by the board | Pearson lists these November 2021 mark schemes only behind its secure Edexcel Online login; the public URLs redirect to login.|
|ocr-al-further-maths-b-er | AL | OCR | `^Further Mathematics B \(MEI\)$` | — | — | — | — | — | — | er | 4 | not published by the board | OCR does not publish examiner reports for unit Y436 Further pure with technology and for some 2020/2021 series.|
|ocr-al-rs-er | AL | OCR | `^Religious Studies$` | — | — | — | — | — | — | er | 4 | not published by the board | OCR does not publish examiner reports for every RS option/series.|
|ocr-gcse-j276-nov2020-papers | GCSE | OCR | `^Computer Science \(J276\)$` | — | — | `^November 2020$` | — | — | — | qp/ms | 4 | not published by the board | OCR's current J276 page redirects to J277. The November 2020 question papers and mark schemes formerly hosted by OCR (IDs 642760-642763) now return HTTP 404; only the two examiner reports remain public.|
|ocr-gcse-rs-er | GCSE | OCR | `^Religious Studies$` | — | — | — | — | — | — | er | 4 | not published by the board | OCR does not publish an examiner report for every RS option/series.|
|edexcel-gcse-rs-a-er | GCSE | Edexcel | `^Religious Studies A$` | — | — | — | — | — | — | er | 3 | not published by the board | Pearson does not publish an examiner report for every RS option/series.|
|edexcel-gcse-rs-b-qp | GCSE | Edexcel | `^Religious Studies B$` | — | — | `^(June 2023\|June 2024)$` | — | — | `^Paper 3[AF]$` | qp | 3 | not published by the board | Pearson does not list question papers for these RS B Paper 3 options in 2023/2024 (the 2024 mark schemes are listed).|
|aqa-al-psychology-3r-2020 | AL | AQA | `^Psychology$` | — | — | `^November 2020$` | — | — | `^3R$` | qp/ms | 2 | not published by the board | AQA lists only the examiner report for Paper 3R in November 2020; no question paper or mark scheme is public.|
|aqa-gcse-biology-er-2022 | GCSE | AQA | `^Biology$` | — | — | `^June 2022$` | — | — | — | er | 2 | not published by the board | No examiner reports are published for June 2022 Biology Paper 1 Foundation or Higher.|
|aqa-gcse-business-er-2024 | GCSE | AQA | `^Business$` | — | — | `^June 2024$` | — | — | — | er | 2 | not published by the board | No examiner reports are published for June 2024 Business papers.|
|aqa-gcse-chem-jun2021 | GCSE | AQA | `^Chemistry$` | — | — | `^June 2021$` | — | — | `^1H$` | qp/er | 2 | not published by the board | AQA's June 2021 page lists a mark scheme only for Chemistry Paper 1 Higher (2021 GCSE exams were cancelled).|
|aqa-gcse-combined-2022-ms | GCSE | AQA | `^Combined Science: Trilogy$` | — | — | `^June 2022$` | — | — | `^C1[FH]$` | ms | 2 | not published by the board | AQA lists the Chemistry Paper 1 question papers and examiner reports but no mark schemes for June 2022.|
|aqa-gcse-combined-overall-2022 | GCSE | AQA | `^Combined Science: Trilogy$` | — | — | `^June 2022$` | — | — | `^C$` | qp/er | 2 | not published by the board | Report-only overall coursework row; no question paper exists and no examiner report is published.|
|aqa-gcse-food-2019 | GCSE | AQA | `^Food Preparation & Nutrition$` | — | — | `^June 2019$` | — | — | `^W$` | qp/er | 2 | not published by the board | AQA's June 2019 page publishes the written-paper mark scheme only; no question paper or examiner report is listed.|
|aqa-gcse-italian-2fh-report | GCSE | AQA | `^Italian$` | — | — | — | — | — | `^2FH$` | — | 2 | not a paper row | Legacy tier-combined examiner report row for 2022; there is no separate Paper 2FH question paper or mark scheme.|
|aqa-gcse-italian-speaking-2022 | GCSE | AQA | `^Italian$` | — | — | `^June 2022$` | — | — | `^S[FH]$` | er | 2 | not published by the board | No speaking examiner report is published for June 2022.|
|aqa-gcse-sociology-er-2024 | GCSE | AQA | `^Sociology$` | — | — | `^June 2024$` | — | — | — | er | 2 | not published by the board | No examiner reports are published for June 2024 Sociology papers.|
|aqa-gcse-statistics-2019 | GCSE | AQA | `^Statistics$` | — | — | `^June 2019$` | — | — | `^1[FH]$` | ms | 2 | not published by the board | AQA's June 2019 page lists only the Paper 2 Foundation mark scheme; Paper 1 mark schemes are not published.|
|aqa-gcse-statistics-2019-p2h | GCSE | AQA | `^Statistics$` | — | — | `^June 2019$` | — | — | `^2H$` | qp/ms | 2 | not published by the board | AQA's June 2019 page lists an examiner report only for Paper 2 Higher; no question paper or mark scheme is published.|
|aqa-gcse-synergy-2023-qp | GCSE | AQA | `^Combined Science: Synergy$` | — | — | `^June 2023$` | — | — | `^3[FH]$` | qp | 2 | not published by the board | AQA's June 2023 page lists mark schemes and examiner reports only for Paper 3.|
|edexcel-al-history-of-art-ms-2023 | AL | Edexcel | `^History of Art$` | — | — | `^June 2023$` | — | — | — | ms | 2 | not published by the board | Pearson lists the June 2023 History of Art mark schemes only behind its secure Edexcel Online login; the public URLs redirect to login.|
|edexcel-al-mfl-speaking | AL | Edexcel | `^(Chinese\|Russian)$` | — | — | `^June 2019$` | — | — | `^03$` | ms | 2 | not published by the board | Pearson publishes the 2019 A-Level Paper 3 speaking materials booklets for all six languages and the mark schemes for French, German, Italian and Spanish. Only the June 2019 Chinese and Russian speaking mark schemes are not public (the other years' speaking materials and mark schemes are linked where public).|
|edexcel-al-rs-er | AL | Edexcel | `^Religious Studies$` | — | — | — | — | — | — | er | 2 | not published by the board | No examiner reports are published for these RS option/series entries.|
|edexcel-gcse-dt-all-specialisms | GCSE | Edexcel | `^Design & Technology$` | — | — | — | — | — | `^All specialisms$` | — | 2 | not a paper row | Report-only whole-cohort row; there is no question paper or mark scheme with this code.|
|edexcel-gcse-history-unit4-2017 | GCSE | Edexcel | `^History$` | — | — | `^June 2017$` | — | — | `^History A: Unit 4$` | qp/ms | 2 | not published by the board | Legacy 2017 History A Unit 4 row; Pearson publishes no question paper or mark scheme for it.|
|edexcel-gcse-pe-short-nea | GCSE | Edexcel | `^Physical Education \(Short Course\)` | — | — | — | — | — | `^Paper 2$` | qp/ms | 2 | not published by the board | Practical performance NEA component: no public question paper or mark scheme exists.|
|ocr-gcse-english-spoken | GCSE | OCR | `^English Language$` | — | — | — | — | — | `^03$` | qp/ms | 2 | not published by the board | Spoken language endorsement is NEA; no public question paper or mark scheme exists.|
|ocr-gcse-j125-nov2025-papers | GCSE | OCR | `^Religious Studies \(Short Course\)$` | — | — | `^November 2025$` | — | — | — | qp/ms | 2 | not published by the board | OCR's J125 assessment page lists only the November 2025 examiner report; no question paper or mark scheme is public.|
|aqa-al-further-maths-ms-2022 | AL | AQA | `^Further Mathematics$` | — | — | `^June 2022$` | — | — | `^2$` | ms | 1 | not published by the board | No mark scheme is listed for Further Mathematics Paper 2 in June 2022.|
|aqa-al-politics-qp-2025 | AL | AQA | `^Politics$` | — | — | `^June 2025$` | — | — | `^1$` | qp | 1 | not published by the board | AQA's June 2025 page lists the Paper 1 mark scheme and examiner report but no question paper.|
|aqa-gcse-chemistry-nov21-1h-ms | GCSE | AQA | `^Chemistry$` | — | — | `^November 2021$` | — | — | `^1H$` | ms | 1 | not published by the board | AQA published the November 2021 Chemistry Paper 1 Higher question paper and examiner report, but no mark scheme is listed on the public assessment resources page.|
|aqa-gcse-economics-er-2022 | GCSE | AQA | `^Economics$` | — | — | `^June 2022$` | — | — | — | er | 1 | not published by the board | No examiner reports are published for June 2022 Economics papers.|
|aqa-gcse-engineering-w-er-2025 | GCSE | AQA | `^Engineering$` | — | — | `^June 2025$` | — | — | `^W$` | er | 1 | not published by the board | No written-paper examiner report is published for June 2025.|
|aqa-gcse-english-p2-nov2023 | GCSE | AQA | `^English Language$` | — | — | `^November 2023$` | — | — | `^2$` | qp | 1 | not published by the board | AQA's November 2023 page lists the paper 2 mark scheme and examiner report only; no question paper is published.|
|aqa-gcse-media-p2-2025 | GCSE | AQA | `^Media Studies$` | — | — | `^June 2025$` | — | — | `^2$` | qp | 1 | not published by the board | AQA lists only modified-format and teacher-notes versions of the June 2025 Paper 2 question paper, not a standard question paper.|
|aqa-gcse-modern-hebrew-2023-lf-qp | GCSE | AQA | `^Modern Hebrew$` | — | — | `^June 2023$` | — | — | `^LF$` | qp | 1 | not published by the board | AQA lists only the modified large-print (MQP) question paper for 8678/LF in June 2023; no standard question paper is published.|
|aqa-gcse-panjabi-wh-ms-2025 | GCSE | AQA | `^Panjabi$` | — | — | `^June 2025$` | — | — | `^WH$` | ms | 1 | not published by the board | AQA's June 2025 page lists the question paper and examiner report for Writing Higher but no mark scheme.|
|aqa-gcse-statistics-2023-er | GCSE | AQA | `^Statistics$` | — | — | `^June 2023$` | — | — | `^2H$` | er | 1 | not published by the board | No examiner report is published for June 2023 Statistics Paper 2 Higher.|
|aqa-gcse-trilogy-c1f-2019 | GCSE | AQA | `^Combined Science: Trilogy$` | — | — | `^June 2019$` | — | — | `^C1F$` | er | 1 | not published by the board | No Chemistry Paper 1 Foundation examiner report is published for June 2019.|
|edexcel-al-further-maths-er-2019 | AL | Edexcel | `^Further Mathematics$` | — | — | `^June 2019$` | — | — | `^3A` | er | 1 | not published by the board | No examiner report is published for Further Pure Mathematics 1 in June 2019.|
|edexcel-gcse-drama-p3-2020 | GCSE | Edexcel | `^Drama \(01 02 03\)$` | — | — | `^November 2020$` | — | — | `^Paper 3$` | qp | 1 | not published by the board | No question paper is published for the November 2020 Paper 3.|
|ocr-al-art-nea | AL | OCR | `^Art and Design$` | — | — | — | — | — | — | — | 1 | not published by the board | Art and Design is NEA/portfolio with an externally set task; no exam question papers or mark schemes are published.|
|ocr-al-further-maths-b-ms-2023 | AL | OCR | `^Further Mathematics B \(MEI\)$` | — | — | `^June 2023$` | — | — | — | ms | 1 | not published by the board | No mark scheme is published for Modelling with algorithms (Y433/01) in June 2023.|
|ocr-al-maths-a-2018-ms | AL | OCR | `^Mathematics A$` | — | — | `^June 2018$` | — | — | `^01$` | ms | 1 | not published by the board | No mark scheme is published for H240/01 Pure mathematics in June 2018.|
|ocr-gcse-classical-greek-2025 | GCSE | OCR | `^Classical Greek$` | — | — | `^June 2025$` | — | — | `^03$` | er | 1 | not published by the board | No examiner report is published for Prose Literature B in June 2025.|
|ocr-gcse-combined-a-2025 | GCSE | OCR | `^Combined Science A` | — | — | `^June 2025$` | — | — | `^03$` | er | 1 | not published by the board | No examiner report is published for Paper 3 Foundation in June 2025.|
|ocr-gcse-j125-june2025-er | GCSE | OCR | `^Religious Studies \(Short Course\)$` | — | — | `^June 2025$` | — | — | — | er | 1 | not published by the board | OCR's J125 assessment page lists the June 2025 question paper and mark scheme only; no examiner report is listed.|
|aqa-gcse-sample-er-8652 | GCSE | AQA | `^French \(8652\)$` | — | — | `^Sample set 1$` | — | — | `^L[FH]$` | er | 0 | not published by the board | AQA publishes sample question papers and mark schemes for Paper 1 Listening, but no examiner report is published for sample assessment materials.|
|aqa-gcse-sample-er-8662 | GCSE | AQA | `^German \(8662\)$` | — | — | `^Sample set 1$` | — | — | `^L[FH]$` | er | 0 | not published by the board | AQA publishes sample question papers and mark schemes for Paper 1 Listening, but no examiner report is published for sample assessment materials.|
|aqa-gcse-sample-er-8692 | GCSE | AQA | `^Spanish \(8692\)$` | — | — | `^Sample set 1$` | — | — | `^L[FH]$` | er | 0 | not published by the board | AQA publishes sample question papers and mark schemes for Paper 1 Listening, but no examiner report is published for sample assessment materials.|

| **Total** | | | | | | | | | | | **2,275** | | |


## Remaining gaps: boundary/paper series and tier alignment

These 476 exceptions cover boundary series/tier years that do not have a matching June paper series, or June paper tiers whose boundary series is not in the bundled data.

|Rule | Kind | Level | Board | Boundary subject filter | Paper subject filter | Year filter | Tier filter | Matched | Reason | Note|
|--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---|
|june-2026-papers-not-public | boundaryNoPapers | * | * | — | — | `^2026$` | — | 232 | not published by the board | June 2026 papers are not yet public on the AQA, OCR or Pearson public pages (Pearson lists some 2026 files behind secure login only).|
|legacy-al-2017-2018-papers | papersNoBoundary | AL | * | — | — | `^(2017\|2018)$` | — | 67 | outside bundled boundary dataset scope | Pre-reform legacy A-Level series; the bundled A-Level boundary dataset starts in 2019.|
|aqa-gcse-legacy-no-papers | boundaryNoPapers | GCSE | AQA | — | — | `^(2017\|2018\|2019)$` | — | 54 | not published by the board | AQA no longer lists these legacy June series on its public assessment resources pages (older papers are available only through secure Centre Services).|
|ocr-gcse-legacy-no-papers | boundaryNoPapers | GCSE | OCR | — | — | `^(2017\|2018\|2019)$` | — | 39 | not published by the board | OCR's current public assessment pages do not list these legacy 2017-2019 GCSE series (legacy archive/secure Interchange only).|
|aqa-al-2019-legacy-no-papers | boundaryNoPapers | AL | AQA | — | — | `^2019$` | — | 28 | not published by the board | AQA's 2019 A-Level papers are not publicly listed on its current assessment resources pages except for a few subjects; legacy series, secure Centre Services only.|
|ocr-al-2019-legacy-no-papers | boundaryNoPapers | AL | OCR | — | — | `^2019$` | — | 23 | not published by the board | OCR's current A-Level assessment pages do not publicly list 2019 papers for these specifications (legacy series; secure Interchange).|
|aqa-art-nea-2024 | boundaryNoPapers | GCSE | AQA | `^Art & Design \(` | — | `^2024$` | — | 6 | not published by the board | Art and Design is NEA; AQA lists externally set assignment material dated January 2024, with no June paper series.|
|edexcel-science-2018-2019 | boundaryNoPapers | GCSE | Edexcel | `^(Biology\|Chemistry\|Physics) \(Foundation\)` | — | `^(2018\|2019)$` | — | 6 | not published by the board | Pearson's public exam-materials index does not list these 2018/2019 science series (legacy/secure only).|
|legacy-gcse-2017-papers | papersNoBoundary | GCSE | Edexcel | — | — | `^2017$` | — | 4 | outside bundled boundary dataset scope | Legacy 2017 papers for specifications whose bundled 9-1 boundary series starts in 2018.|
|ocr-al-law-h415-shared-page | papersNoBoundary | AL | OCR | `^Law \(H415\)$` | — | `^(2022\|2023\|2024\|2025)$` | — | 4 | outside bundled boundary dataset scope | H415 is the legacy 2019 specification; the shared OCR Law page lists H418 papers for 2022-2025 and H418 boundaries are present.|
|ocr-al-art-nea-boundary | boundaryNoPapers | AL | OCR | `^Art and Design$` | — | `^(2023\|2024\|2025)$` | — | 3 | not published by the board | Art and Design is NEA/portfolio; no exam paper series is published.|
|edexcel-cs-legacy | boundaryNoPapers | GCSE | Edexcel | `^Computer Science \(01 & 02\)$` | — | `^(2018\|2019)$` | — | 2 | not published by the board | Legacy 1CP1 series; Pearson's public index no longer lists 2018/2019 question papers.|
|edexcel-science-2018-tiers | tierNoPapers | GCSE | Edexcel | `^Mathematics \(Foundation\)` | — | `^2018$` | — | 2 | not published by the board | Only Pearson's chief examiner report is public for June 2018 Mathematics; no Foundation or Higher question papers/mark schemes are listed publicly.|
|ocr-media-2022 | boundaryNoPapers | * | OCR | `^Media Studies$` | — | `^2022$` | — | 2 | not published by the board | OCR's current Media Studies page starts at 2023; no 2022 papers are published there.|
|aqa-al-art-nea-2024 | boundaryNoPapers | AL | AQA | `^Art & Design$` | — | `^2024$` | — | 1 | not published by the board | A-Level Art and Design is NEA/portfolio; no June 2024 paper series is published.|
|aqa-chem-june-2021-boundary | papersNoBoundary | GCSE | AQA | `^Chemistry$` | — | `^2021$` | — | 1 | not published by the board | Only a single mark-scheme record exists for June 2021 (GCSE exams were cancelled; 2021 entries are the November series), so no June 2021 grade boundaries are published.|
|aqa-gcse-biology-2018-foundation | tierNoPapers | GCSE | AQA | `^Biology$` | — | `^2018$` | `^Foundation$` | 1 | not published by the board | AQA current public assessment resources for 8461 list only Higher tier June 2018 papers and mark schemes; Foundation tier June 2018 papers are no longer published on the public site.|
|edexcel-al-music-2020 | papersNoBoundary | AL | Edexcel | `^Music$` | — | `^2020$` | — | 1 | not published by the board | June 2020 A-Level exams were cancelled. Pearson lists the legacy June 2020 Paper 2 for teaching use but published no grade boundaries for that series.|

| **Total** | | | | | | | | **476** | | |


## Previous passes

The first pass added the Edexcel GCSE English Language 2.0 (`1EN2`) June 2022 boundary row, recovered hundreds of official AQA/Edexcel/OCR paper links through parser and importer fixes, corrected OCR A-Level mislabelled January 2024 papers, removed OCR supplementary non-paper rows, and created the exception registry. The exact first-pass recovered-URL list is preserved in git history. The second pass (this report) added J125 and J276, recovered Edexcel MFL speaking materials, added paired-grade tables, and rechecked the exception sample, 25 boundary rows and every built subject page. A follow-up check fixed ZIP link handling, corrected report subject matching and series counts, tightened paired-grade validation, and removed one unused rule. The current pass added separate language material fields and links for GCSE and A-Level languages, the language material exception registry, validation of material URLs in `data:verify`, topic seeds, and the five new study features.