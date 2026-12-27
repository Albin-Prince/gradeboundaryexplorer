# Roadmap tracker rules

`src/data/roadmap.json` is the source of truth for the public `/roadmap/` page. The page only
renders what is in that file; do not edit roadmap groups in the page component.

## Data shape

- `releases` lists the top-level milestones, oldest first. Each has `version` (for example `0.7`),
  `title`, `summary` (one line) and `date`.
- `entries` lists every change, newest first. Each entry keeps its `date`, `tag`, `title`,
  `description` and optional `commits`, and adds:
  - `version`: the parent top-level version (for example `"0.7"`).
  - `subNumber`: the positive integer part number inside that release (for example `1` is
    `0.7.1`).
  - `partTitle` (optional): a readable title for a sub-item that puts several entries together.
- Entries with the same `version` and `subNumber` form one sub-item. A single-entry sub-item uses
  the entry title unless `partTitle` is set.
- Public anchors are `#v0.7` for a release and `#v0.7.1` for a sub-item.

## Numbering rules

1. **New milestone → next top-level number.** A new major stage gets the next top-level release
   (`0.29` after `0.28`; Drama, Music and Sociology are `0.26`, `0.27` and `0.28`). Add it to `releases` and give its
   entries that `version`. The helper `nextTopLevelVersion()` in `src/lib/roadmap.ts` returns the
   next number.
2. **New subject set under an open release → next sub-number.** When more parts arrive under the
   current release, keep the same `version` and give the new subject or board set the next
   `subNumber` (`0.28.4` after `0.28.3`; for example, a fourth board or part added to Sociology). The
   helper `nextSubNumber(version)` returns it.
3. **Fold small changes.** Fixes, refactors and deploy steps belong in the matching existing part
   or one final "fixes and deploy" part of the release. Do not create a top-level release or a new
   sub-item for every small change.
4. **Never renumber shipped releases.** Numbering only moves forward. Do not delete or rewrite old
   entries; keep every date, tag, title, description and commit link.
5. **Check the numbering.** Run `npm test`, `npm run build` and `npm run check:build` after
   changing the tracker. `src/lib/roadmap.test.ts` checks contiguous numbering and that every entry
   appears exactly once.
