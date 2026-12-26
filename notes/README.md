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
  "spec": "8463",
  "updated": "2026-12-26",
  "topics": [
    {
      "specCode": "4.5.1",
      "title": "Forces and Their Interactions",
      "file": "gcse/aqa/physics/4.5.1-forces-and-their-interactions.md"
    }
  ]
}
```

Topic order in `manifest.json` is the order shown on the site. `file` is the repo-root path to the Markdown file. Optional `slug` and `description` fields override the generated URL slug and summary.

## Writing notes

- Use standard Markdown: `##`/`###` headings become the table of contents, tables and lists are supported.
- Use `$...$` for inline maths and `$$...$$` for display maths (rendered with KaTeX).
- Put images in `images/<board>/<subject>/` and link them with a repo-root relative path such as `![Ray diagram](images/aqa/physics/ray-diagram.png)`. Relative paths like `../../../images/aqa/physics/ray-diagram.png` also work. The site rewrites them to jsDelivr URLs.
- Raw HTML is escaped by the site, so Markdown is all you need.

## What is here today

All notes migrated from Supabase (26 December 2026) are AQA GCSE Physics (8463):

| Area | Specification codes | Status |
| --- | --- | --- |
| Forces | 4.5.1 – 4.5.7 | Included (8 topic notes; 4.5.6.1–4.5.6.4 grouped into two notes) |
| Waves | 4.6.1 – 4.6.5 | Included (5 topic notes) |
| Specification summary | 8463 | Included |
| Energy, Electricity, Particle model of matter, Atomic structure, Magnetism and electromagnetism | AQA 4.1 – 4.4, 4.7 | No notes existed in Supabase; to be written |
| Edexcel GCSE Physics (1PH0) | All areas | No notes existed in Supabase; to be written |
| OCR GCSE Physics A (J249) / B (J259) | All areas | No notes existed in Supabase; to be written |

The AQA, Edexcel and OCR specification topic lists were checked against the Supabase export: every existing note is present above, and nothing was dropped. New topics can be added with a Markdown file and a manifest entry.

## Caching and updates

The site caches manifests and notes for about 10 minutes in its Cloudflare worker, at the edge and in the browser. jsDelivr can cache files for hours, so every push to `main` runs `.github/workflows/purge-jsdelivr.yml`, which calls the jsDelivr purge API for each changed Markdown, manifest or image file. Changes then appear as soon as the site cache expires.

You can also purge a single file by hand:

```
https://purge.jsdelivr.net/gh/Albin-Prince/gbe-notes@main/gcse/aqa/physics/4.5.1-forces-and-their-interactions.md
```

## License

[MIT](./LICENSE) © 2026 Albin Prince
