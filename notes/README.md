# gbe-notes

Free revision notes for **[Grade Boundary Explorer](https://gradeboundaryexplorer.pages.dev)** — a free GCSE and A-level revision site with no paywall and no ads.

This public repository stores the notes as plain Markdown so they can be edited with normal Git tools, reviewed in pull requests, and served quickly through [jsDelivr](https://www.jsdelivr.com/) with raw GitHub as a fallback.

## Repository layout

```
gcse/<board>/<subject>/<speccode>-<slug>.md   one Markdown file per topic
gcse/<board>/<subject>/manifest.json          ordered topic list for the subject
images/<board>/<subject>/                     images used by those notes
```

- `<board>` is lowercase: `aqa`, `edexcel`, `ocr`, …
- `<subject>` is lowercase: `physics`, `mathematics`, …
- `<speccode>-<slug>` starts with the specification code (`4.5.1`, `8463`, …) followed by a short slug of the topic title.
- Subject manifests use this shape:

```json
{
  "version": 1,
  "qualification": "GCSE",
  "board": "AQA",
  "subject": "Physics",
  "spec": "8463 / 8464",
  "updated": "2026-12-26",
  "topics": [
    {
      "specCode": "4.5.1",
      "title": "Forces and Their Interactions",
      "slug": "4.5.1-forces-and-their-interactions",
      "order": 1,
      "file": "gcse/aqa/physics/4.5.1-forces-and-their-interactions.md",
      "path": "gcse/aqa/physics/4.5.1-forces-and-their-interactions.md",
      "tier": "Combined and Separate",
      "description": "Scalars, vectors, contact and non-contact forces, gravity and resultant forces."
    }
  ]
}
```

Topic order in `manifest.json` is the order shown on the site. Each topic carries `order` (its 1-based position), `path` (the repo-root path to the Markdown file) and `file` (the same path, kept for compatibility with older code). Each topic also carries `slug` (the URL segment), `specCode`, `tier` (for example `Combined and Separate` or `Separate only`) and a short `description`.

## Writing notes

- Use standard Markdown: `##`/`###` headings become the table of contents, tables and lists are supported.
- Use `$...$` for inline maths and `$$...$$` for display maths (rendered with KaTeX).
- Put images in `images/<board>/<subject>/` and link them with a repo-root relative path such as `![Ray diagram](images/aqa/physics/ray-diagram.png)`. Relative paths like `../../../images/aqa/physics/ray-diagram.png` also work. The site rewrites them to jsDelivr URLs.
- Raw HTML is escaped by the site, so Markdown is all you need.

## What is here today

GCSE Physics notes cover AQA, Edexcel and OCR Gateway A, for both Combined Science and Separate (Triple) Physics. Notes shared by both qualifications are marked `Combined and Separate`; topics or sections that are Separate Physics only are marked in the note and in the manifest.

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/physics/`) | Separate Physics 8463 · Combined Science: Trilogy 8464 (physics 6.1–6.7) | 27 | Specification summary, Energy 4.1, Electricity 4.2, Particle model 4.3, Atomic structure 4.4, Forces 4.5, Waves 4.6, Magnetism and electromagnetism 4.7, Space physics 4.8 (Separate only). The original 14 Forces and Waves notes from Supabase are kept and extended with tier notes, KaTeX, key terms, worked examples, exam tips and common mistakes. |
| **Edexcel** (`gcse/edexcel/physics/`) | Separate Physics 1PH0 · Combined Science 1SC0 | 15 | Topics 1–15 in order. Topics 7 (Astronomy) and 11 (Static electricity) are Separate only; Physics-only (P) statements inside shared topics are labelled. |
| **OCR Gateway A** (`gcse/ocr/physics/`) | Separate Physics A J249 · Combined Science A J250 | 8 | Topics P1–P8 of J249, mapped to J250 P1–P6. Separate-only content (for example P1.3 pressure, P5.3 wave interaction, P6.2 uses and hazards, P8.3 Beyond Earth) is labelled. |

Every note has short sections, key terms defined, KaTeX maths, a worked example where it helps, exam tips and common mistakes. OCR Twenty First Century Physics B (J259) and Combined Science B (J260) use a different chapter structure and are not included yet. More topics can be added with a Markdown file and a manifest entry. Every diagram is an original small PNG in `images/<board>/physics/` and is linked with a relative path.

## Caching and updates

The site fetches files through jsDelivr at `@latest` and falls back to raw GitHub at `@main`. `@main` on jsDelivr can serve an old copy of a changed file for up to 12 hours even after a purge, so the site uses `@latest`, which follows HEAD and supports purging. The site caches manifests and notes for about 10 minutes in its Cloudflare worker, at the edge and in the browser. Every push to `main` runs `.github/workflows/purge-jsdelivr.yml`, which calls the jsDelivr purge API for each changed Markdown, manifest or image file on both `@latest` and `@main`. Changes then appear as soon as the site cache expires.

You can also purge a single file by hand:

```
https://purge.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/gcse/aqa/physics/4.5.1-forces-and-their-interactions.md
```

## License

[MIT](./LICENSE) © 2026 Albin Prince
