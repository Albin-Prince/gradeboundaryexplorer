# Roadmap tracker rules

`src/data/roadmap.json` is the source of truth for the public `/roadmap/` page. The page only
renders what is in that file; do not edit roadmap groups in the page component.

## Data shape

- `releases` lists the top-level stops, oldest first. Each has `version` (for example `0.11`),
  `title`, `summary` (one line) and `date`.
  - `subjectGroups: true` marks a notes stop whose sub-items are subject sets. The page labels
    those sub-items as subjects, and each subject opens to show its boards and notes.
  - `status: "planned"` marks a stop that is not started yet. A planned stop has no subject
    sets or entries. It stays visible on the road with a muted, dashed marker and a
    "Not started yet" label.
- `entries` lists every change, newest first. Each entry keeps its `date`, `tag`, `title`,
  `description` and optional `commits`, and adds:
  - `version`: the parent top-level version (for example `"0.11"`).
  - `subNumber`: the positive integer subject number inside that stop (for example `1` is
    `0.11.1`, Maths).
  - `partTitle` (optional): a readable title for the sub-item that puts several entries together.
- Entries with the same `version` and `subNumber` form one sub-item. In a notes stop, that
  sub-item is one subject and its entries are that subject's boards and note sets. A
  single-entry sub-item uses the entry title unless `partTitle` is set.
- Public anchors are `#v0.11` for a stop and `#v0.11.1` for a subject or part.

## Current stops

The first ten stops (`0.1`–`0.10`) are the earlier non-notes releases and stay as they were.
The notes work is regrouped into five stops (`0.11`–`0.15`):

| Stop   | Title                 | Subjects or role                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------ | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `0.11` | GCSE Core notes       | `0.11.1` Maths, `0.11.2` Biology, `0.11.3` Chemistry, `0.11.4` Physics, `0.11.5` English, `0.11.6` Notes platform, `0.11.7` Statistics                                                                                                                                                                                                                                                                                                                                                                                                                |
| `0.12` | GCSE Languages notes  | `0.12.1` French, `0.12.2` Spanish, `0.12.3` German, `0.12.4` Other modern and community languages                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `0.13` | GCSE Humanities notes | `0.13.1` History, `0.13.2` Geography, `0.13.3` Religious Studies, `0.13.4` Sociology, `0.13.5` Business, `0.13.6` Media Studies                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `0.14` | GCSE Extras notes     | `0.14.1` Art and Design, `0.14.2` Design and Technology, `0.14.3` Food Preparation and Nutrition, `0.14.4` Drama, `0.14.5` Music, `0.14.6` Physical Education, `0.14.7` Computer Science, `0.14.8` Psychology, `0.14.9` Citizenship Studies, `0.14.10` Latin, `0.14.11` Economics, `0.14.12` Dance, `0.14.13` Engineering, `0.14.14` Ancient History, `0.14.15` Classical Civilisation, `0.14.16` Classical Greek, `0.14.17` Astronomy, `0.14.18` Biblical Hebrew, `0.14.19` English Language 2.0, `0.14.20` Physics B (Twenty First Century Science) |
| `0.15` | A-level notes         | 16 parts (`0.15.1`–`0.15.16`): AQA Mathematics, Biology, Chemistry, Physics, Computer Science, Economics, Geography, History, Psychology, English Literature, Further Mathematics; Edexcel Mathematics, Economics, Geography; OCR Computer Science, Mathematics                                                                                                                                                                                                                                                                                       |
| `0.16` | Summer 2027 exam timetable | One part (`0.16.1`): the Summer 2027 exam timetable — data, two views (month grid calendar and plain text list), a per-board-and-month .ics download, the wording pass to Summer 2027, a sampled live link audit and the material-gaps doc refresh. |

`0.15` is the current point of the road and the stop that starts open. `0.16` is the next
stop and is open for this release. There is no planned stop at present; `nextTopLevelVersion()`
returns `0.17` for the next new stop.

The old per-subject notes releases (`0.11`–`0.28` before the regroup) were folded into
`0.11`–`0.15`. Every original entry is kept with its date, tag, title, description and commit
links; only its parent stop, subject number and `partTitle` changed. Earlier notes stop and
subject anchors (`#v0.28`, `#v0.28.1`, and so on) are replaced by the new anchors. Physics and
Chemistry keep their original combined board entries because those releases shipped one entry
per subject covering all boards; the board names stay in the entry title and description.

## Numbering rules

1. **New milestone or new group stop → next top-level number.** A new stage gets the next
   top-level stop (`0.16` after `0.15`). Add it to `releases` and give its entries that
   `version`. The helper `nextTopLevelVersion()` in `src/lib/roadmap.ts` returns the next
   number.
2. **New subject set inside an existing notes group → next sub-number in that group.** Keep
   the group's `version` and give the new subject the next `subNumber` in that stop
   (`nextSubNumber("0.11")` gives `8` after Maths, Biology, Chemistry, Physics, English,
   Notes platform and Statistics; `nextSubNumber("0.14")` gives `11` after the ten Extras subjects, Art and Design through Latin, `12` after Economics, `13` after Dance, `14` after Engineering, `15` after Ancient History, `16` after Classical Civilisation, `17` after Classical Greek, `18` after Astronomy, `19` after Biblical Hebrew, `20` after English Language 2.0 and `21` after Physics B (Twenty First Century Science);
   `nextSubNumber("0.15")` gives `17` after the sixteen A-level subjects). Give every entry for
   that subject the same `version`, `subNumber` and `partTitle`.
3. **New board or note set for an existing subject → a new entry in that subject's existing
   sub-item.** Do not create a new sub-number and do not open a new stop. Add the entry with
   the subject's current `version`, `subNumber` and `partTitle`.
4. **Adding to the live A-level stop.** Stop `0.15` is shipped. Add another A-level subject as
   the next sub-number in `0.15` (`nextSubNumber("0.15")` gives `17`). A new group stop after
   A-level notes uses `0.16`. A `status: "planned"` stop must stay empty (no parts and no
   entries) until it ships; then remove the status and add its subject sets and entries.
5. **Fold small changes.** Fixes, refactors and deploy steps belong in the matching subject
   sub-item, or in one final "fixes and deploy" sub-item of the stop. Do not create a top-level
   stop or a new subject for every small change.
6. **Do not renumber shipped stops or subjects again.** Numbering only moves forward. Keep
   every entry's date, tag, title, description and commit links. Do not reuse old notes anchors
   for different stops.
7. **Check the numbering.** Run `npm test`, `npm run build` and `npm run check:build` after
   changing the tracker. `src/lib/roadmap.test.ts` checks contiguous numbering, the group
   membership, shipped and planned stops, and that every entry appears exactly once.
## `0.18` — Missing-material coverage, cross-browser and real-device quality

Two parts (`0.18.1` and `0.18.2`):

1. **`0.18.1` — Missing-material coverage and honest gaps doc.** Bounded coverage sweep of official past papers, mark schemes and examiner reports for AQA, Edexcel and OCR (GCSE and A-level); bounded dead-link sample (≤150 URLs, ≤3 hosts, 90s per host); honest rewrite of docs/material-gaps.md and docs/material-gaps-raw.md naming per board and per subject what is missing and why; timetable wording check confirming Summer 2027 everywhere.
2. **`0.18.2` — Cross-browser and real-device quality, offline note images and canonical fix.** Chromium, Firefox and WebKit pass over 11 key pages at 360, 390, 768, 1280 and 1920 px plus note clips, note images and PDF download; fixes for the 360 px header overflow, duplicate predictor hero, mega-menu hover/click race, timetable calendar/list canonical route head, iOS input zoom, mobile safe-area and dvh overlays, note-clip focus ring and tracker dialog focus trap; capped offline note-image cache (40 images, 1.5 MB each, 20 MB total) beside the 20-note text cache; docs/phase-14.md, docs/quality.md known limits and roadmap entries.
