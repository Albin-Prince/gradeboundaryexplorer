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
- `<subject>` is lowercase, such as `physics`, `chemistry`, `biology`, or `maths-foundation` / `maths-higher` for Mathematics.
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

GCSE notes cover Physics, Chemistry, Biology, Mathematics, English Language and English Literature. Physics, Chemistry and Biology cover AQA, Edexcel, OCR Gateway A and OCR Twenty First Century B, for both Combined Science and Separate (Triple) qualifications. Notes shared by both qualifications are marked `Combined and Separate`; topics or sections that are Separate only are marked in the note and in the manifest. Mathematics covers AQA 8300, Edexcel 1MA1 and OCR J560 at both Foundation and Higher tier. English covers AQA, Edexcel and OCR for both English Language and English Literature.

### Physics

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/physics/`) | Separate Physics 8463 · Combined Science: Trilogy 8464 (physics 6.1–6.7) | 27 | Specification summary, Energy 4.1, Electricity 4.2, Particle model 4.3, Atomic structure 4.4, Forces 4.5, Waves 4.6, Magnetism and electromagnetism 4.7, Space physics 4.8 (Separate only). The original 14 Forces and Waves notes from Supabase are kept and extended with tier notes, KaTeX, key terms, worked examples, exam tips and common mistakes. |
| **Edexcel** (`gcse/edexcel/physics/`) | Separate Physics 1PH0 · Combined Science 1SC0 | 15 | Topics 1–15 in order. Topics 7 (Astronomy) and 11 (Static electricity) are Separate only; Physics-only (P) statements inside shared topics are labelled. |
| **OCR Gateway A** (`gcse/ocr/physics/`) | Separate Physics A J249 · Combined Science A J250 | 8 | Topics P1–P8 of J249, mapped to J250 P1–P6. Separate-only content (for example P1.3 pressure, P5.3 wave interaction, P6.2 uses and hazards, P8.3 Beyond Earth) is labelled. |

OCR Twenty First Century Physics B (J259) and Combined Science B (J260) are not included yet.

### Chemistry

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/chemistry/`) | Separate Chemistry 8462 · Combined Science: Trilogy 8464 (chemistry 5.1–5.10) | 10 | Topics 4.1–4.10 in order: atomic structure and the periodic table, bonding and structure, quantitative chemistry, chemical changes, energy changes, rate and extent of chemical change, organic chemistry, chemical analysis, chemistry of the atmosphere, using resources. Separate-only and Higher-tier content is labelled inside each note. |
| **Edexcel** (`gcse/edexcel/chemistry/`) | Separate Chemistry 1CH0 · Combined Science 1SC0 | 10 | Topic 0 (formulae, equations and hazards) and Topics 1–9 in order. Topics 5 (Separate chemistry 1) and 9 (Separate chemistry 2) are Separate only; Combined Science covers Topic 1–4, 6–8 and Topic 0. |
| **OCR Gateway A** (`gcse/ocr/chemistry/`) | Separate Chemistry A J248 · Combined Science A J250 | 7 | Topics C1–C6 in order, plus C7 Practical skills (8 PAGs for J248; J250 uses CS7 with 5 chemistry PAGs). Separate-only content (for example C4.2 ion tests, C5.1 monitoring, C6.1 industrial processes and C6.2 organic chemistry) is labelled. |
| **OCR Twenty First Century B** (`gcse/ocr-b/chemistry/`) | Separate Chemistry B J258 · Combined Science B J260 | 8 | Chapters C1–C8 in the Twenty First Century chapter structure: air and water, chemical patterns, chemicals of the natural environment, material choices, chemical analysis, making useful chemicals, ideas about science and practical skills. J260 maps C1–C6 unchanged and calls the skills chapters BCP7 and BCP8. |

### Biology

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/biology/`) | Separate Biology 8461 · Combined Science: Trilogy 8464 (biology 4.1–4.7) | 7 | Topics 4.1 Cell biology, 4.2 Organisation, 4.3 Infection and response, 4.4 Bioenergetics, 4.5 Homeostasis and response, 4.6 Inheritance, variation and evolution and 4.7 Ecology. Separate-only and Higher-tier content is labelled inside each note. All 10 AQA Biology required practicals have their own sections with Trilogy numbering noted where it differs. |
| **Edexcel** (`gcse/edexcel/biology/`) | Separate Biology 1BI0 · Combined Science 1SC0 | 9 | Topics 1–9 in order: key concepts in biology, cells and control, genetics, natural selection and genetic modification, health, disease and the development of medicines, plant structures and their functions, animal coordination, control and homeostasis, exchange and transport in animals, ecosystems and material cycles. Separate-only (B) and Higher-tier content is labelled inside each note. All 8 Edexcel Biology core practicals have their own sections. |
| **OCR Gateway A** (`gcse/ocr/biology/`) | Separate Biology A J247 · Combined Science A J250 | 7 | Topics B1 Cell level systems, B2 Scaling up, B3 Organism level systems, B4 Community level systems, B5 Genes, inheritance and selection, B6 Global challenges and B7 Practical skills (all 8 J247 PAGs; J250 PAGs B1–B5). Separate-only and Higher-tier content is labelled inside each note. |
| **OCR Twenty First Century B** (`gcse/ocr-b/biology/`) | Separate Biology B J257 · Combined Science B J260 | 8 | Chapters B1 You and your genes, B2 Keeping healthy, B3 Living together – food and ecosystems, B4 Using food and controlling growth, B5 The human body – staying alive, B6 Life on Earth – past, present and future, B7 Ideas about Science and B8 Practical Skills. J260 maps the chapters and calls the skills chapters BCP7 and BCP8. All J257 PAGs 1–8 are covered with the J260 mapping. |

### Mathematics

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA Foundation** (`gcse/aqa/maths-foundation/`) | GCSE Mathematics 8300 (Foundation) | 13 | 13 topics in 8300 specification order: Number, Algebra Basics, Equations and Inequalities, Sequences, Graphs, Ratio, Proportion and Rates, Percentages and Interest, Geometry Basics and Angles, Perimeter, Area and Volume, Pythagoras and Trigonometry, Transformations and Constructions, Probability and Statistics. Files are named `8300-<slug>.md`. Higher-only content that builds on Foundation ideas is noted in the tier notes. |
| **AQA Higher** (`gcse/aqa/maths-higher/`) | GCSE Mathematics 8300 (Higher) | 17 | 17 topics in 8300 specification order, adding Further Algebra and Proof, Further Graphs and Functions, Percentages, Interest and Growth, Circle Theorems, Transformations, Similarity and Constructions, and Vectors to the Foundation topic set. Higher-only content is labelled inside each note, and files are named `8300-<slug>.md`. |
| **Edexcel Foundation** (`gcse/edexcel/maths-foundation/`) | GCSE Mathematics 1MA1 (Foundation) | 13 | 13 topics in 1MA1 specification order: Number, Algebra Basics, Equations and Inequalities, Sequences, Graphs, Ratio, Proportion and Rates, Percentages and Interest, Geometry Basics and Angles, Perimeter, Area and Volume, Pythagoras and Trigonometry, Transformations and Constructions, Probability and Statistics. Files are named `1MA1-<slug>.md`. |
| **Edexcel Higher** (`gcse/edexcel/maths-higher/`) | GCSE Mathematics 1MA1 (Higher) | 17 | 17 topics in 1MA1 specification order, adding Further Algebra and Proof, Further Graphs and Functions, Percentages, Interest and Growth, Circle Theorems, Transformations, Similarity and Constructions, and Vectors to the Foundation topic set. Higher-only content is labelled inside each note, and files are named `1MA1-<slug>.md`. |
| **OCR Foundation** (`gcse/ocr/maths-foundation/`) | GCSE Mathematics J560 (Foundation) | 13 | 13 topics in J560 specification order: Number, Algebra Basics, Equations and Inequalities, Sequences, Graphs, Ratio, Proportion and Rates, Percentages and Interest, Geometry Basics and Angles, Perimeter, Area and Volume, Pythagoras and Trigonometry, Transformations and Constructions, Probability and Statistics. Files are named `J560-<slug>.md`. |
| **OCR Higher** (`gcse/ocr/maths-higher/`) | GCSE Mathematics J560 (Higher) | 17 | 17 topics in J560 specification order, adding Further Algebra and Proof, Further Graphs and Functions, Percentages, Interest and Growth, Circle Theorems, Transformations, Similarity and Constructions, and Vectors to the Foundation topic set. Higher-only content is labelled inside each note, and files are named `J560-<slug>.md`. |

Each Mathematics board and tier has one `manifest.json` with topics in specification order. Every Mathematics note has key terms and formulas, KaTeX maths, two worked examples (one easy, one exam-style), exam tips, common mistakes, tier notes, a list of the specification references it covers and original diagrams in `images/<board>/maths-<tier>/`.

Every note has short sections, key terms defined, KaTeX maths, a worked example where it helps, exam tips, common mistakes and a tier and specification section. Required practicals and PAGs have their own sections with method, variables, safety and expected result. More topics can be added with a Markdown file and a manifest entry. Every diagram is an original small PNG in `images/<board>/<subject>/` and is linked with a relative path.

To publish a note or a manifest change, push to `gbe-notes`, then run `npm run notes:sync && npm run build` and deploy the site. The build uses the local `notes/` snapshot to create a static page, sitemap entry and embedded note data for each topic. New notes do not have a worker fallback at their note URL until the site is rebuilt.

### English Language

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/english-language/`) | GCSE English Language 8700 | 11 | Paper 1 and Paper 2 overviews, reading retrieval, language and structure, evaluation, comparison, creative writing, transactional writing, writing accuracy, spoken language, and exam planning and timing. Files are named `8700-<slug>.md`. |
| **Edexcel** (`gcse/edexcel/english-language/`) | GCSE English Language 1EN0 | 11 | Paper 1 and Paper 2 overviews, reading retrieval, language and structure, evaluation, comparison, creative writing, transactional writing, writing accuracy, spoken language, and exam planning and timing. Files are named `1EN0-<slug>.md`. |
| **OCR** (`gcse/ocr/english-language/`) | GCSE English Language J351 | 11 | Component 01 and Component 02 overviews, reading retrieval, language and structure, evaluation, comparison, creative writing, transactional writing, writing accuracy, spoken language, and exam planning and timing. Files are named `J351-<slug>.md`. |

Every Language note has simple English, short sections, key terms, a mark scheme in plain words, exam tips, common mistakes and model sentence starters. Each course has two original diagrams in `images/<board>/english-language/` (a planning grid and a comparison grid).

### English Literature

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/english-literature/`) | GCSE English Literature 8702 | 9 | Paper 1 and Paper 2 overviews, Shakespeare, the 19th-century novel, modern text, poetry anthology, unseen poetry, using quotations, and planning under time. Files are named `8702-<slug>.md`. |
| **Edexcel** (`gcse/edexcel/english-literature/`) | GCSE English Literature 1ET0 | 9 | Paper 1 and Paper 2 overviews, Shakespeare, the 19th-century novel, modern text, poetry anthology, unseen poetry, using quotations, and planning under time. Files are named `1ET0-<slug>.md`. |
| **OCR** (`gcse/ocr/english-literature/`) | GCSE English Literature J352 | 9 | Component 01 and Component 02 overviews, Shakespeare, the 19th-century novel, modern text, poetry anthology, unseen poetry, using quotations, and planning under time. Files are named `J352-<slug>.md`. |

Set-text notes are text-agnostic where the board offers choices: each has a worked example from a common set text and names the other choices so students can apply the method to their own text. Every Literature note has simple English, short sections, key terms, a mark scheme in plain words, exam tips, common mistakes, short quotations and model paragraphs or sentence starters. Each course has two original diagrams in `images/<board>/english-literature/` (an essay planning grid and a poetry comparison grid).

## Caching and updates

Static note list and note pages are built from the local `notes/` snapshot. They embed their manifest and Markdown, and each note page renders its maths as MathML. Links between built notes load the pre-rendered page from the CDN, so opening and moving between built notes makes no worker request. Text changes on a static page appear after the next site build and deploy. Images on static pages load from jsDelivr and update after the purge below. Dynamic routes (course pages, sign-in, admin and an unbuilt notes section using the client fetch fallback) fetch files through jsDelivr at `@latest` and fall back to raw GitHub at `@main`. `@main` on jsDelivr can serve an old copy of a changed file for up to 12 hours even after a purge, so the site uses `@latest`, which follows HEAD and supports purging. The worker caches manifests and notes for about 10 minutes in memory, at the edge and in the browser. Every push to `main` runs `.github/workflows/purge-jsdelivr.yml`, which calls the jsDelivr purge API for each changed Markdown, manifest or image file on both `@latest` and `@main`.

You can also purge a single file by hand:

```
https://purge.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/gcse/aqa/physics/4.5.1-forces-and-their-interactions.md
```

## License

[MIT](./LICENSE) © 2026 Albin Prince
