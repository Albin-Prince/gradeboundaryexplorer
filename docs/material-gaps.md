# Material gaps — Summer 2027 exam materials

One row per course for materials the boards do not publish publicly: past papers, mark schemes, examiner reports, listening audio, transcripts, speaking materials and teacher scripts.

> Coverage: a bounded dead-link sample was checked for this release (see **Coverage** below). The full audit from the Summer 2027 timetable release checked 10,652 URLs across 9 hosts and found 1 failure, already fixed (OCR timetable .xlsx 404 → PDF at 758618).

## How to read this doc

- **past papers** — question papers the board does not list publicly.
- **mark schemes** — mark schemes the board does not list publicly.
- **examiner reports** — examiner reports the board does not list publicly.
- **audio** — listening recordings (MP3 or tracked ZIP).
- **transcript** — listening transcripts.
- **speaking** — speaking materials / candidate cards / teacher booklets.
- **script** — teacher-facing scripts or teacher booklets.

A course row appears here only when the project data files record a real gap for it. Where a board still publishes the item elsewhere (for example behind a secure teacher login or a current-specification finder), that is noted in the row rather than listed as a public gap.

## Boards with no machine-readable paper lists

These boards publish no public, machine-readable past-paper list. The project cannot add links for them without manual collection of every paper, mark scheme and examiner report. The course pages for these boards are therefore empty until that work is done.

| Board | Why no links | What the board does publish |
|---|---|---|
| WJEC (GCSE + A-level) | No public machine-readable paper list. Papers are reached through the WJEC/CBAC private teacher area or individual qualification pages that do not expose a stable list. | Qualification pages and (for some subjects) a secure teacher download area. |
| Eduqas (GCSE + A-level) | No public machine-readable paper list. Paper links sit behind the WJEC/Eduqas secure teacher login or are buried in qualification pages without a stable list. | Qualification pages and a secure teacher area. |
| CCEA (GCSE + A-level) | No public machine-readable paper list. Papers are in the CCEA secure teacher area and are not exposed as a stable list. | Qualification pages and a secure teacher area. |
| OCR B (Cambridge Nationals) | No public machine-readable paper list analogous to the GCSE/A-level finder. | Unit-level assessment pages, with papers reached per-unit rather than from one list. |

## Boards with public paper lists — coverage summary

The project carries official past-paper, mark-scheme and examiner-report links for AQA, Edexcel and OCR GCSE and A-level subjects in `src/data/papers.json`. The summary per board (from that file):

- **AQA** — 44 subjects, 1,152 paper rows, 399 missing documents. Subjects where the board has retired or removed the public pages (AQA Computer Science 8520, AQA French/German/Spanish 8658/8668/8698) are listed below as public gaps, not as missing links in an otherwise-published subject.
- **Edexcel** — 51 subjects, 1,817 paper rows, 343 missing documents. The missing documents are mostly listening audio, transcripts and teacher scripts for language subjects (not published publicly by Pearson), plus the first-examined-2026 language specs (1FR1, 1GN1, 1SP1) whose 2026 files are behind secure Edexcel Online.
- **OCR** — 40 subjects, 882 paper rows, 214 missing documents. The biggest groups are OCR Art & Design (no written exam papers — portfolio assessment) and OCR Classical Civilisation / Classical Greek / Latin (no listening/speaking component, so audio/speaking/transcript/script rows are not applicable).

## Courses with no public past papers on the board site (missing-paper-resources.json)

### AQA GCSE — legacy specifications removed from the public site

| Course | Board | Missing items | Status |
|---|---|---|---|
| Computer Science (8520) | AQA | past papers, mark schemes, examiner reports | AQA retired the legacy 8520 qualification pages; the current specification is 8525. Use the AQA past-papers finder for the papers it still publishes. |
| French (8658) | AQA | past papers, mark schemes, examiner reports | Legacy spec removed from the public website on 1 December 2026; remains on secure AQA Centre Services. |
| German (8668) | AQA | past papers, mark schemes, examiner reports | Legacy spec removed from the public website on 1 December 2026; remains on secure AQA Centre Services. |
| Spanish (8698) | AQA | past papers, mark schemes, examiner reports | Legacy spec removed from the public website on 1 December 2026; remains on secure AQA Centre Services. |

### OCR GCSE — assessed by portfolio, not written exam papers

| Course | Board | Missing items | Status |
|---|---|---|---|
| Art & Design: 3D Design | OCR | past papers, mark schemes, examiner reports | Assessed by portfolio and an externally set task, not written exam papers. OCR publishes the set tasks and moderation guidance on its assessment page. |
| Art & Design: Art, Craft & Design | OCR | past papers, mark schemes, examiner reports | Same as above. |
| Art & Design: Critical & Contextual Studies | OCR | past papers, mark schemes, examiner reports | Same as above. |
| Art & Design: Fine Art | OCR | past papers, mark schemes, examiner reports | Same as above. |
| Art & Design: Graphic Communication | OCR | past papers, mark schemes, examiner reports | Same as above. |
| Art & Design: Photography | OCR | past papers, mark schemes, examiner reports | Same as above. |
| Art & Design: Textile Design | OCR | past papers, mark schemes, examiner reports | Same as above. |

## Listening materials not published publicly (GCSE languages)

These are real gaps for listening audio, transcripts and teacher scripts that the board does not publish on its public site. They are not dead links — the board simply does not publish them publicly.

### Edexcel GCSE languages — audio / transcript / script not published publicly

| Course | Board | Missing items | Status |
|---|---|---|---|
| French (1FR0) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| German (1GN0) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Spanish (1SP0) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Arabic (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Chinese (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Greek (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Italian (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Japanese (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Russian (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Urdu (Foundation) | Edexcel | audio, transcript, script | Not published by the board (transcript published for June 2019 only). |
| Gujarati (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Persian (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Portuguese (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the public site. |
| Turkish (Foundation) | Edexcel | audio, transcript, script | Not published by the board on the publi
