# A-level notes

Phase 8 adds original, free A-level revision notes to the existing `study-notes` course system. A-level notes live under `notes/a-level/<board>/<subject>/` and are served through the same jsDelivr-backed worker, static generation and hydration as GCSE notes.

## Subjects live now

| Course slug | Subject | Spec | Notes | Chapters | Coverage and official check |
| --- | --- | --- | --- | --- | --- |
| `aqa-a-level-mathematics` | AQA A-Level Mathematics | 7357 | 44 | 22 | Course overview plus 43 notes: OT1–OT3, 3.2 A through 3.20 S and 3.21.1 large data set. AQA 7357 specification Version 1.3 (31 January 2018); three 2-hour, 100-mark papers (7357/1, 7357/2, 7357/3) at 33.3% each; June 2027 papers on 26 May PM, 9 June PM and 16 June PM. |
| `aqa-a-level-biology` | AQA A-Level Biology | 7402 | 40 | 9 | Course overview plus one leaf note for every numbered section 3.1.1–3.8.4. AQA 7402 specification Version 1.6 (July 2026); Paper 1 and Paper 2 (2 hours, 91 marks, 35% each), Paper 3 (2 hours, 78 marks, 30%, includes a 25-mark essay); separate Practical Endorsement 7402/C; June 2027 papers on 7 June PM, 14 June PM and 18 June AM. |
| `aqa-a-level-chemistry` | AQA A-Level Chemistry | 7405 | 72 | 4 | Course overview plus Physical chemistry (3.1), Inorganic chemistry (3.2) and Organic chemistry (3.3) in specification order, including required practicals. AQA 7405 specification Version 1.2 (July 2026); Paper 1 and Paper 2 (2 hours, 105 marks, 35% each), Paper 3 (2 hours, 90 marks, 30%); separate Practical Endorsement 7405/C; June 2027 papers on 28 May AM, 10 June AM and 17 June AM. |
| `aqa-a-level-physics` | AQA A-Level Physics | 7408 | 50 | 14 | Course overview plus compulsory chapters 3.1–3.8 and all five optional units 3.9 Astrophysics, 3.10 Medical physics, 3.11 Engineering physics, 3.12 Turning points in physics and 3.13 Electronics, including the 12 required practicals. AQA 7408 specification Version 1.4 (July 2026); Paper 1 and Paper 2 (2 hours, 85 marks, 34% each), Paper 3 (2 hours, 80 marks, 32%; 45-mark compulsory practical/data section plus 35-mark optional unit); separate Practical Endorsement 7408/C. |
| `edexcel-a-level-mathematics` | Edexcel A-Level Mathematics | 9MA0 | 45 | 21 | Course overview plus Pure Mathematics topics 1–10, Statistics topics 1–5, Mechanics topics 6–9 and the large data set. Pearson Edexcel 9MA0 specification Issue 4 (February 2020); three 2-hour, 100-mark papers (9MA0/01 and 9MA0/02 Pure Mathematics; 9MA0/03 Statistics and Mechanics, 50 marks per section) at 33.33% each; June 2027 papers on 26 May PM, 9 June PM and 16 June PM. |

All five courses are registered in Supabase with qualification `A-Level` and sort orders 140–144, and are synced into `src/data/notes-course-map.json`. Their A-Level past-paper pages link to the matching Study Notes list.

## Chapter and topic sub-notes

A-level manifests use manifest version 2 and keep the flat `topics` array for compatibility. Each topic adds optional `chapterCode`, `chapterTitle`, `topicCode` and `topicTitle` fields. `groupNoteTopics` in `src/lib/notes.ts` groups topics into chapters and topic groups, and returns `null` for older GCSE manifests with no chapter fields. Both the React topic list (`NotesTopics.tsx`) and the static list page (`generate-notes-static.mjs`) show a chapter header with topic and note counts and expandable topic `<details>` with the small note links inside; GCSE lists keep the flat layout.

`npm run notes:check` validates every manifest, requires the four hierarchy fields for manifest v2, checks contiguous `order` values, files and unlisted Markdown files. `check:build` verifies the structured list markup, note hydration, sitemap entries and the A-level subject-page link.

## Still to add later

The remaining Phase 8 subjects are Computer Science, Economics, Geography, History, Psychology and English Literature. Add each new subject as a new manifest v2 set under `notes/a-level/<board>/<subject>/`, a Supabase course migration, a notes-course-map entry after `notes:sync`, and a roadmap entry in stop `0.15` (next sub-number 6) or a later stop.

Notes are student revision aids. Always check the official specification and your exam timetable before relying on a detail.
