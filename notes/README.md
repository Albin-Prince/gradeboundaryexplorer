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
- `<subject>` is lowercase, such as `physics`, `chemistry`, `biology`, `maths-foundation` / `maths-higher` for Mathematics, `history`, `geography`, `geography-a` / `geography-b`, `computer-science`, `business`, `religious-studies-a`, or `french-foundation` / `french-higher` for tiered language courses.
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

GCSE notes cover Physics, Chemistry, Biology, Mathematics, English Language, English Literature, History, Geography, Computer Science, Business, Religious Studies and Languages (French, Spanish and German). Physics, Chemistry and Biology cover AQA, Edexcel, OCR Gateway A and OCR Twenty First Century B, for both Combined Science and Separate (Triple) qualifications. Notes shared by both qualifications are marked `Combined and Separate`; topics or sections that are Separate only are marked in the note and in the manifest. Mathematics covers AQA 8300, Edexcel 1MA1 and OCR J560 at both Foundation and Higher tier. English covers AQA, Edexcel and OCR for both English Language and English Literature. History covers AQA 8145, Edexcel 1HI0, OCR B J411 and OCR A J410. Geography covers AQA 8035, Edexcel A 1GA0, Edexcel B 1GB0, OCR B J384 and OCR A J383. Computer Science covers AQA 8525, Edexcel 1CP2 and OCR J277. Business covers AQA 8132, Edexcel 1BS0 and OCR J204. Religious Studies covers AQA A 8062, AQA B 8063, Edexcel A 1RA0, Edexcel B 1RB0, OCR J625 (full course) and OCR J125 (Short Course). Languages cover AQA and Edexcel French, Spanish and German at Foundation and Higher: AQA 8652F/H, 8692F/H, 8662F/H and Edexcel 1FR1F/H, 1SP1F/H, 1GN1F/H. Legacy language codes (AQA 8658/8698/8668 and Edexcel 1FR0/1SP0/1GN0) are legacy specs and are not covered. OCR does not offer GCSE French, Spanish or German, so there are no OCR GCSE language notes. Art and Design covers AQA 8201–8206, Edexcel 1AD0, 1FA0, 1GC0, 1TE0, 1TD0, 1PY0 and OCR J170–J176, with all endorsement titles listed in each course. Physical Education covers AQA 8582, Edexcel 1PE0, Edexcel Short Course 3PE0 and OCR J587.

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

### History

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/history/`) | GCSE History 8145 | 9 | Paper 1 and Paper 2 overviews; period study, wider world depth study, thematic study, and British depth study with historic environment skills notes that work for any option; sources and interpretations method with exam-style guidance; significance, change and continuity method; exam planning and timing. Files are named `8145-<slug>.md`. |
| **Edexcel** (`gcse/edexcel/history/`) | GCSE History 1HI0 | 10 | Paper 1, Paper 2 and Paper 3 overviews; thematic study and historic environment, period study, British depth study and modern depth study skills notes that work for any option; sources and interpretations method with exam-style guidance; significance, change and continuity method; exam planning and timing. Files are named `1HI0-<slug>.md`. |
| **OCR B** (`gcse/ocr/history-b/`) | GCSE History B (Schools History Project) J411 | 11 | Paper 1, Paper 2 and Paper 3 overviews; thematic study, British depth study, History Around Us site study, world period study and world depth study skills notes that work for any option or site; sources and interpretations method with exam-style guidance; significance, change and continuity method; exam planning and timing. Files are named `J411-<slug>.md`. |
| **OCR A** (`gcse/ocr/history-a/`) | GCSE History A (Explaining the Modern World) J410 | 10 | Paper 1, Paper 2 and Paper 3 overviews; period study, non-British depth study, British thematic study, and British depth study with historic environment skills notes that work for any option; sources and interpretations method with exam-style guidance; significance, change and continuity method; exam planning and timing. Files are named `J410-<slug>.md`. |

Set-option notes name the current options on each board and teach the skills for that section, so they still apply if a school's options change. Every History note has simple English, short sections, key terms, a mark scheme in plain words, exam tips, common mistakes and practice material. Each course has two original diagrams in `images/<board>/history/` (essay planning or paper question maps, and source or interpretation method grids).

### Geography

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/geography/`) | GCSE Geography 8035 | 13 | Paper 1, Paper 2 and Paper 3 overviews; The Challenge of Natural Hazards, The Living World, Physical Landscapes in the UK, Urban Issues and Challenges, The Changing Economic World, The Challenge of Resource Management; fieldwork and geographical skills; Paper 3 issue evaluation; case studies with named examples; exam planning and timing. Files are named `8035-<slug>.md`. |
| **Edexcel A** (`gcse/edexcel/geography-a/`) | GCSE Geography A 1GA0 | 12 | Paper 1, Paper 2 and Paper 3 overviews; Changing Landscapes of the UK, Weather Hazards and Climate Change, Ecosystems, Biodiversity and Management, Changing Cities, Global Development, Resource Management; fieldwork and UK challenges; case studies with named examples; exam planning and timing. Files are named `1GA0-<slug>.md`. |
| **Edexcel B** (`gcse/edexcel/geography-b/`) | GCSE Geography B 1GB0 | 15 | Paper 1, Paper 2 and Paper 3 overviews; Hazardous Earth, Development Dynamics, Challenges of an Urbanising World, The UK's Evolving Physical Landscape, The UK's Evolving Human Landscape, Geographical Investigations: Fieldwork, People and the Biosphere, Forests Under Threat, Consuming Energy Resources; Paper 3 Making Geographical Decisions; case studies with named examples; exam planning and timing. Files are named `1GB0-<slug>.md`. |
| **OCR B** (`gcse/ocr/geography-b/`) | GCSE Geography B (Geography for Enquiring Minds) J384 | 15 | Paper 1, Paper 2 and Paper 3 overviews; Global Hazards, Changing Climate, Distinctive Landscapes, Sustaining Ecosystems, Urban Futures, Dynamic Development, UK in the 21st Century, Resource Reliance; fieldwork and geographical skills; Paper 3 decision-making exercise; case studies with named examples; exam planning and timing. Files are named `J384-<slug>.md`. |
| **OCR A** (`gcse/ocr/geography-a/`) | GCSE Geography A (Geographical Themes) J383 | 12 | Paper 1, Paper 2 and Paper 3 overviews; Landscapes of the UK, People of the UK, UK Environmental Challenges, Ecosystems of the Planet, People of the Planet, Environmental Threats to Our Planet; fieldwork and geographical skills; case studies with named examples; exam planning and timing. Files are named `J383-<slug>.md`. |

OCR Geography A uses the official code **J383** and OCR Geography B uses the official code **J384**. Every Geography note has simple English, short sections, key terms, a mark scheme in plain words, exam tips and common mistakes. Case study notes give named examples students can learn. Each course has two original diagrams in `images/<board>/geography*/` (fieldwork enquiry cycle or decision-making grids, and a paper map or case study grid).

### Computer Science

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/computer-science/`) | GCSE Computer Science 8525 | 12 | Paper 1 and Paper 2 overviews; algorithms and computational thinking; programming fundamentals; data representation (binary, hex and data units); computer systems, architecture and Boolean logic; computer networks and protocols; cyber security; relational databases and SQL; legal, ethical and environmental impacts; programming project skills (design, test and refine); exam planning, timing and model answers. Files are named `8525-<slug>.md`. |
| **Edexcel** (`gcse/edexcel/computer-science/`) | GCSE Computer Science 1CP2 | 12 | Paper 1 and Paper 2 overviews; algorithms and computational thinking; programming fundamentals in Python; data representation; computer systems, architecture and Boolean logic; networks and protocols; cyber security; relational databases and SQL (enrichment: not assessed in 1CP2); legal, ethical and environmental impacts; programming project skills; exam planning, timing and model answers. Files are named `1CP2-<slug>.md`. |
| **OCR** (`gcse/ocr/computer-science/`) | GCSE Computer Science J277 | 12 | Paper 1 and Paper 2 overviews; algorithms and computational thinking; programming fundamentals and robust programs; data representation; computer systems, architecture and Boolean logic; networks and protocols; cyber security; relational databases and SQL; legal, ethical, cultural and environmental impacts; programming project skills; exam planning, timing and model answers. Files are named `J277-<slug>.md`. |

Every Computer Science note has simple English, short sections, key terms, a mark scheme in plain words, exam tips, common mistakes, fenced code samples (Python 3 and SQL) and worked binary and hexadecimal examples where relevant. AQA 8525 notes flag content removed from the current specification for first exam in 2027. Each course has two original diagrams in `images/<board>/computer-science/` (a binary-search flowchart and a binary and hexadecimal place-value chart). The Edexcel 1CP2 databases note is extra enrichment because databases and SQL are not assessed in 1CP2.

### Business

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/business/`) | GCSE Business 8132 | 10 | Paper 1 and Paper 2 overviews; business in the real world; influences on business; business operations; human resources; marketing; finance; business calculations and quantitative skills; exam planning and timing. Files are named `8132-<slug>.md`. |
| **Edexcel** (`gcse/edexcel/business/`) | GCSE Business 1BS0 | 14 | Paper 1 and Paper 2 overviews; Theme 1 topics 1.1–1.5; Theme 2 topics 2.1–2.5; business calculations and quantitative skills; exam planning and timing. Files are named `1BS0-<slug>.md`. |
| **OCR** (`gcse/ocr/business/`) | GCSE Business J204 | 10 | Paper 1 and Paper 2 overviews; business activity; marketing; people; operations; finance; influences on business; interdependence of business and quantitative skills; exam planning and timing. Files are named `J204-<slug>.md`. |

Every Business note has simple English, short sections, key terms, a mark scheme in plain words, exam tips, common mistakes, worked business calculations and model answers. Each course has two original diagrams in `images/<board>/business/` (an answer-plan grid and a paper map). Cambridge National or WJEC Eduqas Business is not listed on the site, so those are not included.

### Religious Studies

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA A** (`gcse/aqa/religious-studies-a/`) | GCSE Religious Studies A 8062 | 14 | Paper 1 and Paper 2 overviews; study-of-religions skills for any religion; Christianity, Islam and Judaism; Themes A–F; St Mark's Gospel Themes G and H; exam planning and timing. Files are named `8062-<slug>.md`. |
| **AQA B** (`gcse/aqa/religious-studies-b/`) | GCSE Religious Studies B 8063 | 11 | Paper 1 and Paper 2 overviews; Catholic Christianity beliefs and practices; Islam and Judaism; Themes A–C; St Mark's Gospel Themes D and E; exam planning and timing. Files are named `8063-<slug>.md`. |
| **Edexcel A** (`gcse/edexcel/religious-studies-a/`) | GCSE Religious Studies A 1RA0 | 10 | Paper 1 to Paper 4 overviews; study-of-religion skills for any religion; Christianity; Islam; philosophy and ethics; textual studies for Mark's Gospel and The Qur'an; exam planning and timing. Files are named `1RA0-<slug>.md`. |
| **Edexcel B** (`gcse/edexcel/religious-studies-b/`) | GCSE Religious Studies B 1RB0 | 8 | Paper 1 to Paper 3 overviews; religion and ethics; religion, peace and conflict; religion, philosophy and social justice; religions and sources of wisdom and authority; exam planning and timing. Files are named `1RB0-<slug>.md`. |
| **OCR** (`gcse/ocr/religious-studies/`) | GCSE Religious Studies J625 (full course) | 9 | Paper 1 and Paper 2 overviews; Christianity, Islam, Judaism, Buddhism and Hinduism; the four philosophy and ethics themes; exam planning and timing. Files are named `J625-<slug>.md`. |
| **OCR Short Course** (`gcse/ocr/religious-studies-short-course/`) | GCSE Religious Studies (Short Course) J125 | 6 | Paper overview; Christianity, Islam and Judaism; relationships and dialogue for Sections B and C; exam planning and timing. Files are named `J125-<slug>.md`. |

OCR uses **J625** for the full course and **J125** for the Short Course; no OCR J626 code is used. Set-option notes name all current religion, theme, area and text options on the board and work for any option, with sources of wisdom and authority, balanced religious and non-religious views, exam-style guidance, model answers, key terms, a mark scheme in plain words, exam tips and common mistakes. Each course has two original diagrams in `images/<board>/religious-studies*/` (an answer-plan grid and a paper map). AQA Short Course 8061 and the Edexcel Short Course qualifications are not included yet.

### Languages

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA French Foundation** (`gcse/aqa/french-foundation/`) | GCSE French 8652F (Foundation) | 9 | Course overview; Theme 1 People and lifestyle; Theme 2 Popular culture; Theme 3 Communication and the world around us; Paper 1 Listening; Paper 2 Speaking; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `8652F-<slug>.md`. |
| **AQA French Higher** (`gcse/aqa/french-higher/`) | GCSE French 8652H (Higher) | 9 | Course overview; Theme 1 People and lifestyle; Theme 2 Popular culture; Theme 3 Communication and the world around us; Paper 1 Listening; Paper 2 Speaking; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `8652H-<slug>.md`. |
| **Edexcel French Foundation** (`gcse/edexcel/french-foundation/`) | GCSE French 1FR1F (Foundation) | 12 | Course overview; six thematic contexts (My personal world; Lifestyle and wellbeing; My neighbourhood; Media and technology; Studying and my future; Travel and tourism); Paper 1 Speaking; Paper 2 Listening; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `1FR1F-<slug>.md`. |
| **Edexcel French Higher** (`gcse/edexcel/french-higher/`) | GCSE French 1FR1H (Higher) | 12 | Course overview; six thematic contexts (My personal world; Lifestyle and wellbeing; My neighbourhood; Media and technology; Studying and my future; Travel and tourism); Paper 1 Speaking; Paper 2 Listening; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `1FR1H-<slug>.md`. |
| **AQA Spanish Foundation** (`gcse/aqa/spanish-foundation/`) | GCSE Spanish 8692F (Foundation) | 9 | Course overview; Theme 1 People and lifestyle; Theme 2 Popular culture; Theme 3 Communication and the world around us; Paper 1 Listening; Paper 2 Speaking; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `8692F-<slug>.md`. |
| **AQA Spanish Higher** (`gcse/aqa/spanish-higher/`) | GCSE Spanish 8692H (Higher) | 9 | Course overview; Theme 1 People and lifestyle; Theme 2 Popular culture; Theme 3 Communication and the world around us; Paper 1 Listening; Paper 2 Speaking; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `8692H-<slug>.md`. |
| **Edexcel Spanish Foundation** (`gcse/edexcel/spanish-foundation/`) | GCSE Spanish 1SP1F (Foundation) | 12 | Course overview; six thematic contexts (My personal world; Lifestyle and wellbeing; My neighbourhood; Media and technology; Studying and my future; Travel and tourism); Paper 1 Speaking; Paper 2 Listening; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `1SP1F-<slug>.md`. |
| **Edexcel Spanish Higher** (`gcse/edexcel/spanish-higher/`) | GCSE Spanish 1SP1H (Higher) | 12 | Course overview; six thematic contexts (My personal world; Lifestyle and wellbeing; My neighbourhood; Media and technology; Studying and my future; Travel and tourism); Paper 1 Speaking; Paper 2 Listening; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `1SP1H-<slug>.md`. |
| **AQA German Foundation** (`gcse/aqa/german-foundation/`) | GCSE German 8662F (Foundation) | 9 | Course overview; Theme 1 People and lifestyle; Theme 2 Popular culture; Theme 3 Communication and the world around us; Paper 1 Listening; Paper 2 Speaking; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `8662F-<slug>.md`. |
| **AQA German Higher** (`gcse/aqa/german-higher/`) | GCSE German 8662H (Higher) | 9 | Course overview; Theme 1 People and lifestyle; Theme 2 Popular culture; Theme 3 Communication and the world around us; Paper 1 Listening; Paper 2 Speaking; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `8662H-<slug>.md`. |
| **Edexcel German Foundation** (`gcse/edexcel/german-foundation/`) | GCSE German 1GN1F (Foundation) | 12 | Course overview; six thematic contexts (My personal world; Lifestyle and wellbeing; My neighbourhood; Media and technology; Studying and my future; Travel and tourism); Paper 1 Speaking; Paper 2 Listening; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `1GN1F-<slug>.md`. |
| **Edexcel German Higher** (`gcse/edexcel/german-higher/`) | GCSE German 1GN1H (Higher) | 12 | Course overview; six thematic contexts (My personal world; Lifestyle and wellbeing; My neighbourhood; Media and technology; Studying and my future; Travel and tourism); Paper 1 Speaking; Paper 2 Listening; Paper 3 Reading; Paper 4 Writing; grammar and vocabulary guide. Files are named `1GN1H-<slug>.md`. |

Language notes cover the four skills (listening, speaking, reading and writing) in every theme or thematic context, original vocabulary groups written in our own words rather than copied from board lists, tier-appropriate grammar points with target-language examples and English meanings, and one exam-technique note per paper. Each note has simple English, short sections, key terms, a mark scheme in plain words, exam tips, common mistakes and a worked example with model answer. Foundation and Higher are separate courses: the tier appears in the folder path, in the manifest `spec`/`tier` fields and in every file name. Each course has two original diagrams in `images/<board>/<language>-<tier>/` (a four-skills grid and a paper map). Legacy language codes (AQA 8658/8698/8668 and Edexcel 1FR0/1SP0/1GN0) are legacy specs and are not covered. OCR does not offer GCSE French, Spanish or German, so there are no OCR GCSE language notes.

### Art and Design

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/art-and-design/`) | GCSE Art and Design 8201–8206: 8201 Art, Craft and Design; 8202 Fine Art; 8203 Graphic Communication; 8204 Textile Design; 8205 Three-dimensional Design; 8206 Photography | 11 | Course overview and endorsement choices; Component 1 Portfolio; Component 2 Externally set assignment; assessment objectives and mark scheme; recording observations and drawing; artist and designer research; experimenting and refining; developing personal ideas; presenting a personal response; endorsement focus for every title; planning, annotation and timing. Files are named `8201-<slug>.md`. |
| **Edexcel** (`gcse/edexcel/art-and-design/`) | GCSE Art and Design 1AD0 Art, Craft and Design; 1FA0 Fine Art; 1GC0 Graphic Communication; 1TE0 Textile Design; 1TD0 Three-dimensional Design; 1PY0 Photography | 11 | Course overview and endorsement choices; Component 1 Personal Portfolio; Component 2 Externally Set Assignment; assessment objectives and mark scheme; recording observations and drawing; artist and designer research; experimenting and refining; developing personal ideas; presenting a personal response; endorsement focus for every title; planning, annotation and timing. Files are named `1AD0-<slug>.md`. |
| **OCR** (`gcse/ocr/art-and-design/`) | GCSE Art and Design J170–J176: J170 Art, Craft and Design; J171 Fine Art; J172 Graphic Communication; J173 Photography; J174 Textile Design; J175 Three-dimensional Design; J176 Critical and Contextual Studies | 11 | Course overview and endorsement choices; Component 01 Portfolio; Component 02 Externally set task; assessment objectives and mark scheme; recording observations and drawing; artist and designer research; experimenting and refining; developing personal ideas; presenting a personal response; endorsement focus for every title; planning, annotation and timing. Files are named `J170-<slug>.md`. |

There is no written exam: both components are non-exam assessment, internally marked and externally moderated, and the four assessment objectives (AO1 Develop, AO2 Refine, AO3 Record and AO4 Present) are equally weighted. AQA Component 1 and Component 2 are each 96 marks (24 marks per AO), worth 60% and 40%; from first assessment in summer 2027 Component 1 needs a minimum of one sustained project only, with further work optional, and 8201 Art, Craft and Design must use areas of study from at least two of the other titles in Component 1. Edexcel components are each 72 marks (18 marks per AO), worth 60% and 40%; the ESA paper is released on 2 January, the preparatory period has no set length, and the 10 hours of sustained focus may be split into no more than four sessions over three consecutive weeks. OCR Component 01 is worth 120 marks (60%) and Component 02 is worth 80 marks (40%), giving each AO 30 marks in Component 01 and 20 marks in Component 02 (25% overall); Component 02 offers five themes and 10 supervised hours. OCR J176 Critical and Contextual Studies is being withdrawn (final first teach September 2026, final assessment June 2028), and from June 2027 OCR centres choose visiting moderation or digital upload (digital upload only when all candidates in the specialism produce digital work). Every Art and Design note has nine sections, key terms, a mark scheme in plain words, exam tips, common mistakes, a worked example with a model response, and two original diagrams in `images/<board>/art-and-design/` (a paper and component map, and a portfolio and ESA planning grid). Always confirm your title, entry code and current moderation arrangements with your teacher.

### Physical Education

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/physical-education/`) | GCSE Physical Education 8582 | 12 | Course overview and assessment; Paper 1 overview; applied anatomy and physiology; movement analysis; physical training; Paper 2 overview; sports psychology; socio-cultural influences; health, fitness and well-being; use of data and exam skills; practical performance and analysis (NEA); exam planning and timing. Files are named `8582-<slug>.md`. |
| **Edexcel** (`gcse/edexcel/physical-education/`) | GCSE Physical Education 1PE0 | 12 | Course overview; Component 1 overview; applied anatomy and physiology; movement analysis; physical training; Component 2 overview; health, fitness and well-being; sport psychology; socio-cultural influences; use of data and exam skills; practical performance and the Personal Exercise Programme (PEP); exam planning and timing. Files are named `1PE0-<slug>.md`. |
| **Edexcel Short Course** (`gcse/edexcel/physical-education-short-course/`) | GCSE Physical Education (Short Course) 3PE0 | 6 | Course overview and assessment; Component 1 theory; applied anatomy and physiology; movement analysis and health; Component 2 practical performance; exam planning and timing. Files are named `3PE0-<slug>.md`. |
| **OCR** (`gcse/ocr/physical-education/`) | GCSE Physical Education J587 | 12 | Course overview; Component 01 overview; applied anatomy and physiology; physical training; Component 02 overview; socio-cultural influences; sports psychology; health, fitness and well-being; practical performances (J587/04); analysing and evaluating performance (J587/05); use of data and exam skills; exam planning and timing. Files are named `J587-<slug>.md`. |

Physical Education is linear and untiered (grades 9–1). AQA has Paper 1 and Paper 2 (each 1 hour 15 minutes, 78 marks, 30%) and one non-exam assessment worth 100 marks and 40%, split into practical performance in three activities (75 marks) and analysis and evaluation in one activity (25 marks). Edexcel 1PE0 has Component 1 Fitness and Body Systems (1 hour 30 minutes, 80 marks, 36%), Component 2 Health and Performance (1 hour 15 minutes, 60 marks, 24%), Component 3 Practical Performance (105 marks, 30%, three activities worth 35 marks each) and Component 4 Personal Exercise Programme (20 marks, 10%). Edexcel Short Course 3PE0 has Component 1 Theory (1 hour 30 minutes, 80 marks, 60%) and Component 2 Practical Performance (70 marks, 40%, two activities worth 35 marks each, with no PEP). OCR J587 has Component 01 and Component 02 (each 1 hour, 60 marks, 30%), Component 04 Practical Performances (60 marks, 30%) and Component 05 Analysing and Evaluating Performance (20 marks, 10%, written under controlled conditions). Practical activities must come from the current approved lists, with team and individual activities as required. Every Physical Education note has nine sections, key terms, a mark scheme in plain words, exam tips, common mistakes, a worked example with a model answer, and two original diagrams in `images/<board>/<course>/` (an assessment map and a revision and exam planning grid). Always confirm activity lists, NEA guidance and your entry with your teacher.

### Design and Technology

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/design-and-technology/`) | GCSE Design and Technology 8552 | 9 | Course overview and assessment; core technical principles; specialist technical principles and materials; designing and making principles; designers, design movements and wider issues; the design and make NEA; maths and science in design; exam skills and command words; exam planning and timing. Files are named `8552-<slug>.md`. |
| **Edexcel** (`gcse/edexcel/design-and-technology/`) | GCSE Design and Technology 1DT0 (papers 1DT0/1A Metals, 1DT0/1B Papers and boards, 1DT0/1C Polymers, 1DT0/1D Systems, 1DT0/1E Textiles, 1DT0/1F Timbers) | 9 | Course overview and assessment; core technical principles; specialist technical principles and all six material categories; designing and making principles; designers and wider issues; the design and make NEA; maths and science in design; exam skills and command words; exam planning and timing. Files are named `1DT0-<slug>.md`. |
| **OCR** (`gcse/ocr/design-and-technology/`) | GCSE Design and Technology J310 (Component 01 J310/01; NEA Component 02 J310/02 moderated upload or Component 03 J310/03 moderated postal) | 9 | Course overview and assessment; core technical principles; material considerations and technical understanding; designing and making principles; designers and wider issues; the Iterative Design Challenge; maths and science in design; exam skills and command words; exam planning and timing. Files are named `J310-<slug>.md`. |

All three boards are linear and untiered (grades 9–1), with 50% written examination and 50% non-exam assessment. AQA 8552 has one 2-hour written paper (100 marks: Section A core technical principles 20, Section B specialist technical principles 30, Section C designing and making principles 50) and a 100-mark design and make NEA with six sections A–F (10, 10, 20, 20, 20, 20); at least 15% of the paper assesses maths and 10% science. Edexcel 1DT0 has Component 1 (1 hour 45 minutes, 100 marks: Section A core 40, Section B chosen material category 60) and Component 2 NEA (100 marks: Investigate 16, Design 42, Make 36, Evaluate 6); students choose one of six material categories, each with its own paper code 1DT0/1A–1F, and the contextual challenge is released on 1 June. OCR J310 has Component 01 (2 hours, 100 marks, 50%) and the Iterative Design Challenge NEA (Components 02/03, 100 marks, about 40 hours, 50%), marked through five strands: Explore 20, Create: Design Thinking 24, Create: Design Communication 16, Create: Final Prototype 20 and Evaluate 20; Components 02 and 03 are submission routes only, and the upload route requires a 360-degree prototype video. Every Design and Technology note has nine sections, key terms, a mark scheme in plain words, exam tips, common mistakes, a worked example with a model answer, and two original diagrams in `images/<board>/design-and-technology/` (an assessment map and a revision and exam planning grid). Always confirm your entry code, material category, contextual challenge and NEA arrangements with your teacher.

### Food Preparation and Nutrition

| Board and course | Specification | Notes | Coverage |
| --- | --- | --- | --- |
| **AQA** (`gcse/aqa/food-preparation-and-nutrition/`) | GCSE Food Preparation and Nutrition 8585 | 10 | Course overview and assessment; food, nutrition and health; food science; food safety; food choice; food provenance and sustainability; food preparation skills and cooking methods; the two NEA tasks (Food investigation and Food preparation assessment); exam skills and command words; exam planning and timing. Files are named `8585-<slug>.md`. |
| **OCR** (`gcse/ocr/food-preparation-and-nutrition/`) | GCSE Food Preparation and Nutrition J309 (Component 01 J309/01; Food Investigation Task J309/02 moderated upload or J309/03 moderated postal; Food Preparation Task J309/04 moderated upload or J309/05 moderated postal) | 10 | Course overview and assessment; food, nutrition and health; food science; food safety; food choice; food provenance and sustainability; food preparation skills and cooking methods; the Food Investigation and Food Preparation tasks; exam skills and command words; exam planning and timing. Files are named `J309-<slug>.md`. |

Both boards are linear and untiered (grades 9–1), with 50% written examination and 50% non-exam assessment. AQA 8585 has one 1 hour 45 minute written paper (100 marks: Section A 20 multiple-choice questions, Section B five structured questions) and two NEA tasks: Food investigation (30 marks, 15%) and Food preparation assessment (70 marks, 35%, a final menu of three dishes within a single period of no more than three hours). OCR J309 has Component 01 (1 hour 30 minutes, 100 marks weighted to 150, 50%), the Food Investigation Task (45 marks, 15%, report of 1500–2000 words with supporting photographs or recordings) and the Food Preparation Task (105 marks, 35%, written plan plus three dishes in a 3-hour practical); students take either Components 01, 02 and 04 (Repository upload) or 01, 03 and 05 (postal). Every Food Preparation and Nutrition note has nine sections, key terms, a mark scheme in plain words, exam tips, common mistakes, a worked example with a model answer, and two original diagrams in `images/<board>/food-preparation-and-nutrition/` (an assessment map and a revision and exam planning grid). Always confirm task issue dates, submission route, NEA guidance and your entry with your teacher.

## Caching and updates

Static note list and note pages are built from the local `notes/` snapshot. They embed their manifest and Markdown, and each note page renders its maths as MathML. Links between built notes load the pre-rendered page from the CDN, so opening and moving between built notes makes no worker request. Text changes on a static page appear after the next site build and deploy. Images on static pages load from jsDelivr and update after the purge below. Dynamic routes (course pages, sign-in, admin and an unbuilt notes section using the client fetch fallback) fetch files through jsDelivr at `@latest` and fall back to raw GitHub at `@main`. `@main` on jsDelivr can serve an old copy of a changed file for up to 12 hours even after a purge, so the site uses `@latest`, which follows HEAD and supports purging. The worker caches manifests and notes for about 10 minutes in memory, at the edge and in the browser. Every push to `main` runs `.github/workflows/purge-jsdelivr.yml`, which calls the jsDelivr purge API for each changed Markdown, manifest or image file on both `@latest` and `@main`.

You can also purge a single file by hand:

```
https://purge.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/gcse/aqa/physics/4.5.1-forces-and-their-interactions.md
```

## License

[MIT](./LICENSE) © 2026 Albin Prince
