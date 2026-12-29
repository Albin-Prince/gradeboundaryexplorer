# Material gaps — raw

This is the raw companion to docs/material-gaps.md. It lists the same courses, but with the verbatim note from the source data file where useful, so a reader can drill into the exact reason.

Coverage: a 153-URL sample link check ran for this release (3 hosts, 0 failures). See the Coverage section in docs/material-gaps.md.

## GCSE (materials-exceptions-gcse.json)

### Edexcel GCSE audio/transcript/script — not published by the board

- French (1FR0) — audio, transcript, script — Pearson publishes listening recordings (ZIP of MP3) for Jun 2022/2023/2024/2025 only; no recording listed for Jun 2018/2019/Nov 2020/Nov 2021; no public transcript; no public teacher script.
- German (1GN0) — audio, transcript, script — same pattern as French.
- Spanish (1SP0) — audio, transcript, script — same pattern as French.
- Arabic (Foundation) — audio, transcript, script — recordings published Jun 2019/2022/2023/2024/2025; none for Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Chinese (Foundation) — audio, transcript, script — recordings published Jun 2019/2022/2023/2024/2025; none for Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Greek (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; none for Jun 2019/Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Italian (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; none for Jun 2019/Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Japanese (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; none for Jun 2019/Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Russian (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; none for Jun 2019/Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Urdu (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; transcript published Jun 2019 only; no public transcript for other series; no public teacher script.
- Gujarati (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; none for Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Persian (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; none for Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Portuguese (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; none for Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Turkish (Foundation) — audio, transcript, script — recordings published Jun 2022/2023/2024/2025; none for Nov 2020/Nov 2021; no public transcript; no public teacher script.
- Biblical Hebrew (01 02) — speaking, audio, transcript, script — classical language with no listening/speaking assessment; no public audio/transcript/script.

### Edexcel GCSE first-examined June 2026

- French (1FR1), German (1GN1), Spanish (1SP1) — speaking, audio, transcript, script — first examined June 2026; 2026 files behind secure Edexcel Online; no public series attached yet.

### AQA GCSE transcript/speaking/script — not published by the board

- Italian — transcript (2 rows, LF Jun 2025 & Nov 2021 missing), speaking (8 rows), script (20 rows).
- Bengali — transcript (1 row, LF Nov 2020 missing), speaking (8 rows), script (20 rows).
- Urdu — transcript (1 row, LF Jun 2025 missing), speaking (8 rows), script (19 rows).
- Chinese (Spoken Mandarin) — speaking (8 rows), script (20 rows).
- Modern Hebrew — transcript (1 row, LF Jun 2025 missing), speaking (8 rows), script (20 rows).
- Panjabi — transcript (3 rows, LF/LH Jun 2025 + LF Nov 2020 missing), speaking (8 rows), script (20 rows).
- Polish — transcript (2 rows, LF/LH Jun 2025 missing), speaking (8 rows), script (20 rows).
- French (8652) — speaking, script — listening sample audio + transcripts linked; speaking sample PDFs only; no public speaking ZIP or teacher script.
- German (8662) — speaking, script — same pattern as French.
- Spanish (8692) — speaking, script — same pattern as French.
- French (8658), German (8668), Spanish (8698) — speaking, audio, transcript, script — legacy specs removed from public site 1 December 2026; remain on secure Centre Services.

### OCR GCSE classical languages — not applicable

- Classical Greek — speaking, audio, transcript, script — no listening/speaking component.
- Latin — speaking, audio, transcript, script — no listening/speaking component.

## A-Level (materials-exceptions-alevel.json)

### AQA A-Level

- Bengali — audio (1 row, Nov 2020 P3), script (15 rows), speaking (none).
- Biblical Hebrew — audio (none), script (12 rows), speaking (none), transcript (none).
- French — script (16 rows).
- German — script (16 rows), speaking (1 row, Jun 2025 P3).
- Modern Hebrew — script (15 rows), speaking (none).
- Panjabi — audio (1 row, Nov 2020 P3), script (18 rows), speaking (none), transcript (1 row, Jun 2023 P3).
- Polish — script (18 rows), speaking (none).
- Spanish — script (16 rows), speaking (1 row, Jun 2025 P3).

### Edexcel A-Level

- Arabic — script (18 rows), speaking (none), transcript (6 rows: Jun 2025/2024/2023/2022/Nov 2021/Oct 2020 P3).
- Chinese — script (19 rows), speaking (2 rows: Jun 2022 P3, Jun 2019 P3), transcript (6 rows: Jun 2025/2024/2023/2022/Nov 2021/Oct 2020 P1).
- French — audio (1 row: Jun 2019 P1, WAV exemplar only), script (22 rows), speaking (3 rows: Jun 2022/2019/2018 P3), transcript (6 rows: Jun 2025/2024/2023/2022/Nov 2021/Oct 2020 P1).
- German — audio (1 row: Jun 2019 P1, WAV exemplar only), script (22 rows), speaking (3 rows: Jun 2022/2019/2018 P3), transcript (7 rows: Jun 2025/2024/2023/2022/Nov 2021/Oct 2020/Jun 2018 P1).

## Courses with no public past papers on the board site (missing-paper-resources.json)

- AQA Computer Science (8520) — legacy pages retired; current spec is 8525.
- AQA French (8658), German (8668), Spanish (8698) — legacy specs removed from public site 1 December 2026; remain on secure Centre Services.
- OCR Art & Design (all GCSE titles) — assessed by portfolio + externally set task, not written exam papers; OCR publishes set tasks and moderation guidance.

## Source data files used

- src/data/materials-exceptions-gcse.json
- src/data/materials-exceptions-alevel.json
- src/data/missing-paper-resources.json
- tmp/link-audit-sample.json — sample link check (153 URLs, 3 hosts, 0 failures)
