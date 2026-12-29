# Implementation plan: detailed phases, weeks and gates

This is the delivery companion to `docs/product-plan.md` (strategy). It assumes:

- the product is Grade Boundary Explorer, in this repo, deployed on Cloudflare Pages;
- free for students, optional accounts, no teacher tools, papers linked not hosted;
- one developer (you) at roughly 3.5 days a week, plus contractors for review and design;
- every item below has a Definition of Done (DoD) and a phase gate; nothing ships without both.

Timeline: Phase 0 runs weeks 1-3, Phase 1 weeks 3-10, Phase 2 weeks 6-16, Phase 3 weeks 14-20,
Phase 4 months 5-12. Later phases overlap on purpose: content is never blocked by code.

---

## 0. Delivery model

**Workstreams**

| Code | Workstream         | Owns                                          |
| ---- | ------------------ | --------------------------------------------- |
| W1   | Data               | boundaries, coverage, importers, verification |
| W2   | Web/SEO            | rendering, routes, performance, search        |
| W3   | Papers             | harvesters, link checks, paper pages          |
| W4   | Accounts + tracker | auth, privacy, mock tracking                  |
| W5   | Content            | notes, spec mapping, review                   |
| W6   | Ops/legal          | CI, monitoring, runbooks, DPIA                |

**DoD (applies to every deliverable)**

1. Works on a mid-range Android over 4G, keyboard and screen reader included.
2. Covered by a test that fails if it breaks (unit, data validator, or build smoke test).
3. Documented in the repo (README section or `docs/`).
4. Measured: the metric it is supposed to move is on a dashboard before launch.

**Release gates**

| Gate        | Must be true                                            |
| ----------- | ------------------------------------------------------- |
| CI green    | typecheck, data:verify, build smoke, link dry-run       |
| Privacy     | no new personal data without DPIA entry                 |
| Performance | route within budget (below)                             |
| Rollback    | previous deploy one click away, data snapshots archived |

**Performance budgets**

| Route      | JS     | LCP   | CLS   |
| ---------- | ------ | ----- | ----- |
| Hub        | <120KB | <1.6s | <0.05 |
| Calculator | <100KB | <1.4s | <0.05 |
| Note       | <90KB  | <1.6s | <0.05 |
| Tracker    | <140KB | <1.8s | <0.05 |

---

## Phase 0 — Foundation (weeks 1-3, 9 dev-days)

**Objective:** the product can make a national claim, is indexable, and has the legal paperwork for
children's accounts before a single account exists.

### 0.1 Data claim completion (W1, 3 days)

| Task                                    | Detail                                                                                                                          | DoD                                                          |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 0.1.1 A-Level rebuild (done 2026-12-21) | Import AQA/Edexcel/OCR 2019 and 2022-2026 from official PDFs into `src/data/a-level.json` via `scripts/import-a-level.mjs`      | every row has board, spec, tier, series; `data:verify` green |
| 0.1.2 Combined Science pairs            | Publish 9-9 ... 1-1 ladders for AQA Trilogy and Edexcel Combined, replacing the single-ladder compromise                        | UI shows paired grades; old rows removed                     |
| 0.1.3 Missing boards                    | WJEC/Eduqas, CCEA, OCR Cambridge Nationals, Pearson BTEC Tech Awards, Functional Skills, Edexcel International GCSE, CAIE IGCSE | coverage matrix page lists each with row counts              |
| 0.1.4 Option routes (done 2026-12-21)   | History 1A-1F and RE routes selectable, not median-only                                                                         | every published route appears in the dropdown                |
| 0.1.5 Provenance                        | `source` block per dataset: URL, page, retrieved date, checksum                                                                 | every row traceable in one query                             |

### 0.2 Rendering and SEO foundation (W2, 2 days)

| Task                   | Detail                                                                                                   | DoD                                               |
| ---------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 0.2.1 Prerender        | Re-enable route generation for every hub/note/paper route (~3,000 URLs)                                  | `dist/**/index.html` for each route, real content |
| 0.2.2 Build smoke test | CI asserts the shell references `/assets/index-*.js`, is >2KB, and 5 sample routes contain boundary text | blank build fails CI                              |
| 0.2.3 Discovery        | `sitemap.xml` generated from the data, `robots.txt`, canonicals, breadcrumbs                             | sitemap URL count matches route count             |
| 0.2.4 Structured data  | JSON-LD: BreadcrumbList, FAQPage on hubs, Dataset provenance                                             | validator clean on 3 sample pages                 |

### 0.3 Instrumentation (W6, 1 day)

- Privacy-first analytics (no cookies, no user ids), error tracking, uptime monitor, weekly digest.
- Two dashboards only: Search (impressions, clicks, indexed pages) and Product (calculator sessions,
  tracker mocks, paper clicks).

### 0.4 Legal and safeguarding basis (W6, 2 days)

- Original-content policy, attribution page, terms, 'not affiliated' statement, corrections log page.
- DPIA draft for student accounts + AADC assessment; ICO data-protection fee; retention rules written.
- Privacy notice in plain English, 500 words, reviewed for reading age.

### 0.5 CI, environments, backups (W6, 1 day)

- GitHub Actions: typecheck, data:verify, build smoke, link dry-run, Lighthouse budget.
- Preview deployments per branch; production only from `main`; JSON data snapshots archived per release.

**Phase 0 gate:** coverage matrix green for AQA/Edexcel/OCR/WJEC/Eduqas/CCEA; 3,000 pages prerendered;
CI gates live; DPIA drafted; analytics receiving events.

---

## Phase 1 — Hub, calculator, papers, accounts, tracker (weeks 3-10, 24 dev-days)

**Objective:** one page per subject that ranks, answers 'what grade is this mark', hands over the official
PDF, and lets a student save the result.

### 1A Hub template and route generation (W2, 4 days)

| Task                | Detail                                                                                                           | DoD                                        |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 1A.1 Route          | `/gcse/$board/$subject` with `?tier=`; `/alevel/...`; 404 for unknown combos                                     | 3,000 routes, no soft 200s                 |
| 1A.2 Content        | boundaries for all series, inline calculator, spec map, papers block, exam dates, related subjects, FAQ, sources | all above the fold on mobile in that order |
| 1A.3 Switchers      | board/subject/tier change without a full reload                                                                  | state in URL, back button works            |
| 1A.4 Internal links | hub -> notes, hub -> papers, note -> hub, note -> related concepts                                               | no orphan pages; link graph checked in CI  |

### 1B Calculator (W2, 3 days)

| Task       | Detail                                                                       | DoD                                             |
| ---------- | ---------------------------------------------------------------------------- | ----------------------------------------------- |
| 1B.1 Logic | mark -> grade + 'next grade needs X more marks'; unit tests across all tiers | 100% agreement with dataset on 500 random marks |
| 1B.2 URL   | `?mark=57` shareable; copy link button                                       | reload reproduces result                        |
| 1B.3 Share | client-side result image (canvas), no PII; OG meta per hub                   | image downloads on iOS and Android              |
| 1B.4 A11y  | labelled input, keyboard submit, aria-live result                            | axe clean, screen-reader walkthrough recorded   |

### 1C Papers layer (W3, 6 days)

| Task                       | Detail                                                                                 | DoD                                                    |
| -------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1C.1 Schema                | `papers` table + generated `src/data/papers.json` snapshot                             | schema validated at build                              |
| 1C.2 Harvest AQA           | parse materials pages, extract QP/MS/ER anchors, normalise component + series          | 2022-2026 QP+MS >=95% coverage                         |
| 1C.3 Harvest Edexcel + OCR | same, opaque ids allowed                                                               | 2022-2026 QP+MS >=90%                                  |
| 1C.4 Link checker          | weekly HEAD, expect 200 + `application/pdf`; write `papers-status.json`                | 0 dead links at launch; failures auto-fallback         |
| 1C.5 UI                    | papers block on hub + `/paper-{n}` pages, 'not published' state, source + checked date | student can go hub -> paper 1 -> 2024 QP in two clicks |

### 1D Accounts (W4, 5 days)

| Task           | Detail                                                                   | DoD                                   |
| -------------- | ------------------------------------------------------------------------ | ------------------------------------- |
| 1D.1 Sign-up   | magic link + password, email verification, Turnstile, rate limits        | enumeration-safe errors               |
| 1D.2 Age gate  | bracket select; under-13 blocked with guest-mode explanation             | no account rows for under-13          |
| 1D.3 Profile   | pseudonym allowed; no school/name/DOB/phone; delete + export in settings | export JSON complete; delete cascades |
| 1D.4 RLS tests | automated tests that user A cannot read user B's mocks                   | CI red if a policy regresses          |
| 1D.5 Sessions  | revoke on password change, 30-day refresh, logout everywhere             | tested on two devices                 |

### 1E Tracker v1 (W4, 6 days)

| Task              | Detail                                                                   | DoD                                     |
| ----------------- | ------------------------------------------------------------------------ | --------------------------------------- |
| 1E.1 Guest store  | localStorage: subjects, mocks (label, date, marks, max), targets         | survives reload; export/import JSON     |
| 1E.2 Grade engine | compute grade + distance to target from the dataset in the browser       | matches hub exactly                     |
| 1E.3 UI           | `/my-grades` list, per-subject trend, add/edit/delete mock, empty states | usable one-handed on a 360px screen     |
| 1E.4 Sync         | first sign-in offers merge; newest-wins with a summary of what moved     | no data loss in 20 scripted merge cases |
| 1E.5 Privacy copy | one screen explaining what is stored and what is never stored            | plain English, no dark patterns         |

**Phase 1 gate:** 1,000+ pages indexed; calculator and tracker work without an account; AQA/Edexcel/OCR
papers 2022-2026 mostly linked; zero dead links; DPIA signed off for accounts.

---

## Phase 2 — Notes wave 1 (weeks 6-16, 34 days: 7 dev + 27 content)

**Objective:** 120 reviewed note pages covering ~55% of GCSE entries, linked from every relevant hub.

### 2.1 Content system (W5/W2, 3 days)

| Task               | Detail                                                                                                                 | DoD                                  |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 2.1.1 Schema       | MDX front matter: concept id, board refs, tier, spec codes, prerequisites, exam question, mark scheme, common mistakes | build fails on missing fields        |
| 2.1.2 Build checks | broken links, missing mark scheme, duplicate concept ids, orphan concepts                                              | CI red on any                        |
| 2.1.3 Preview      | `/notes/preview/{slug}` for reviewed drafts                                                                            | reviewers can read without deploying |

### 2.2 Note template (W2, 2 days)

- Sections: 'what the examiner wants', explanation, worked examples (2), exam-style question with
  collapsible mark scheme, three common mistakes, related concepts, spec references.
- Print stylesheet; no login, no upsell, no ads.

### 2.3 Spec mapping (W5, 2 days)

- One mapping file per subject: topic path per board/tier -> concept id, plus board wording where it
  differs (AQA 'Algebra' vs Edexcel 'Equations, formulae and identities').
- Checked against the spec PDF page numbers so every note can cite 'AQA 8300 2.3'.

### 2.4 Authoring (W5, 27 days)

| Subject               | Concepts | Notes                                                     |
| --------------------- | -------- | --------------------------------------------------------- |
| GCSE Maths            | 50       | number, algebra, ratio, geometry, probability, statistics |
| GCSE Combined Science | 40       | biology, chemistry, physics core                          |
| GCSE English Language | 30       | reading, writing, spoken language, exam technique         |

Per page: 600-900 words, 2 worked examples, 1 exam-style question with mark scheme, 3 mistakes, 2+
related links. Review rubric: factual accuracy, spec alignment, originality, reading age 14, no copied
text, accessibility.

### 2.5 Review and publish (W5, 2 days)

- Batch review by a subject teacher (contractor, £20-40/page); two-pass: content then spec.
- Sample audit of 20 pages against the spec; publish in batches of 20 with index requests.

**Phase 2 gate:** 120 pages live and linked; sample audit finds no factual errors; 85% of wave-1 topics
covered; average time on page >3 minutes.

---

## Phase 3 — Flashcards and habit (weeks 14-20, 14 dev-days)

| Task                       | Detail                                                                     | DoD                                  |
| -------------------------- | -------------------------------------------------------------------------- | ------------------------------------ |
| 3.1 Deck generator         | derive cards from note front/back fields at build; deck per subject/tier   | 1,200+ cards from wave 1             |
| 3.2 Scheduling             | FSRS in the browser; localStorage; offline PWA                             | review session works with no network |
| 3.3 Sync                   | signed-in only; last-write-wins per card; conflict summary                 | two-device test passes               |
| 3.4 Habit without pressure | exam countdown from the dataset; one optional email; no streaks, no nudges | AADC review signs off                |
| 3.5 Metrics                | sessions, cards reviewed, return rate                                      | dashboard live before launch         |

**Phase 3 gate:** 20k deck sessions in season; 30% week-4 return; offline works; no privacy regressions.

---

## Phase 4 — Library, results day, annual cycle (months 5-12)

| Month | Focus            | Deliverable                                                                                           |
| ----- | ---------------- | ----------------------------------------------------------------------------------------------------- |
| 5     | Wave 2 notes     | Biology, Chemistry, Physics, English Literature: 70 pages                                             |
| 6     | Wave 3 notes     | History, Geography, Computer Science, Business: 90 pages                                              |
| 7     | A-Level          | hubs + notes for the top 10 A-Level subjects; A-Level papers harvester                                |
| 8     | Results-day prep | load test 1k rps, pre-warm cache, status page, runbook, press pack, dry-run import of 2026 boundaries |
| 9     | Results day      | A-Level then GCSE: publish within the hour, corrections rota, share cards, press data story           |
| 10    | Wave 4 + refresh | remaining GCSE subjects; annual PDF-to-data pipeline with diff alerts                                 |
| 11    | Topic index      | past-paper questions indexed by topic (links out)                                                     |
| 12    | Year 2 plan      | coverage gaps, retention data, pricing decision deferred                                              |

**Year 2 operating rhythm**

| Window            | Work                                                           |
| ----------------- | -------------------------------------------------------------- |
| August            | results day, boundaries refresh, press, retrospective          |
| September-October | target-setting content, school-year acquisition push           |
| November-March    | mock season: tracker campaigns, flashcard habit, notes refresh |
| April-June        | exam-season pages, 'last minute' content, load hardening       |
| July              | maintenance, accessibility audit, dependency upgrades          |

---

## Cross-cutting checklists

### SEO checklist (every page)

- Unique title and description, canonical, breadcrumbs, JSON-LD where relevant.
- Real HTML content (no client-only render), internal links in and out, image alt text.
- Indexed within 48h of publish; monthly coverage review in Search Console.

### Security checklist

- RLS on every table, tests for each; no service-role key client-side; rate limits on auth and
  calculators; Turnstile on sign-up/reset; dependency audit monthly; secrets only in Pages settings.

### Accessibility checklist

- WCAG 2.2 AA; axe in CI; keyboard path for calculator, tracker and flashcards; focus states;
  colour-blind-safe grades; reduced-motion respected.

### Data QA checklist

- `data:verify` on every build; spot-check 5 random rows per board per series against the PDF;
  diff vs last year flags >10-mark moves; corrections log entry for every fix.

### Incident runbook (results day)

1. Detect: uptime + error rate alert. 2. Triage: cache miss vs worker vs DB. 3. Mitigate: flip to
   static fallback, disable tracker writes, post status. 4. Communicate: status page + one social post.
2. Review: within 48h, written.

---

## Metrics and phase gates

| Gate    | Metric     | Threshold                                             |
| ------- | ---------- | ----------------------------------------------------- |
| Phase 0 | coverage   | every UK board + IGCSE, 0 unknown rows                |
| Phase 1 | indexation | 1,000+ pages indexed, 10k clicks/week in season       |
| Phase 1 | papers     | >=95% AQA/Edexcel/OCR QP+MS for 2022-26, 0 dead links |
| Phase 2 | content    | 120 reviewed pages, 0 factual errors in audit         |
| Phase 3 | habit      | 20k sessions, 30% W4 return                           |
| Phase 4 | scale      | 1M+ peak monthly, p95 <500ms                          |

Review weekly (metrics), monthly (gate), quarterly (kill/continue per channel).

---

## Risk register

| Risk                        | L   | I   | Mitigation                                                         | Trigger                          |
| --------------------------- | --- | --- | ------------------------------------------------------------------ | -------------------------------- |
| Board URL scheme changes    | H   | M   | Store verified URLs, weekly checker, landing fallback              | >5% broken in a week             |
| Content slower than planned | H   | H   | Coverage staircase, publish in batches of 20, contractor reviewers | <40 pages by week 12             |
| Indexation stalls           | M   | H   | Prerender, sitemap, internal links, Search Console weekly          | <300 pages indexed after 6 weeks |
| Results-day outage          | M   | H   | Static fallback, load test, pre-warm, rollback                     | error rate >1%                   |
| Privacy complaint           | L   | H   | DPIA, minimisation, export/delete, no third-party scripts          | any report                       |
| Solo burnout                | M   | H   | Phase gates, contractors, explicit 'not now' list                  | 3 weeks without a ship           |

---

## Budget and effort

| Phase      | Dev-days | Cash                                 |
| ---------- | -------- | ------------------------------------ |
| 0          | 9        | £0-500 (domain, fees)                |
| 1          | 24       | £1-2k (design, contractor QA)        |
| 2          | 34       | £3-5k (120 pages reviewed at £25-40) |
| 3          | 14       | £0-500                               |
| 4          | 60       | £5-8k (contractors, load testing)    |
| **Year 1** | **141**  | **£9-16k**                           |

Infrastructure stays under £60/month throughout (Cloudflare + Supabase free tiers, Resend free tier).

---

## Next 10 working days, day by day

| Day | Work                                                                      | Output                         |
| --- | ------------------------------------------------------------------------- | ------------------------------ |
| 1   | Coverage audit of the current dataset; list every missing qual/board/spec | `docs/coverage-gaps.md`        |
| 2   | Prerender route generator; build smoke test                               | 3,000 HTML routes locally      |
| 3   | Sitemap, robots, canonicals; Search Console verification                  | sitemap submitted              |
| 4   | Hub template skeleton with real data                                      | one route rendering end to end |
| 5   | Calculator logic + unit tests                                             | 500-mark test suite green      |
| 6   | Calculator route, URL state, share text                                   | `/calculator?mark=57` works    |
| 7   | Papers schema + AQA harvester spike (one subject, 3 series)               | `papers.json` sample           |
| 8   | Link checker script + status file                                         | weekly job defined             |
| 9   | DPIA draft + privacy notice skeleton                                      | `docs/dpia.md`                 |
| 10  | Review: what shipped, what slipped, re-plan week 3                        | phase 0 status note            |

---

## Appendix: surfaces, files and jobs

| Surface     | Route                                   | Source                                |
| ----------- | --------------------------------------- | ------------------------------------- |
| Subject hub | `/gcse/$board/$subject`                 | `src/routes/gcse.$board.$subject.tsx` |
| Calculator  | `/gcse/$board/$subject/calculator`      | same folder, `calculator` route       |
| Paper page  | `/gcse/$board/$subject/paper-$n`        | generated from `papers.json`          |
| Note        | `/gcse/$board/$subject/$topic/$concept` | MDX content collection                |
| Tracker     | `/my-grades`                            | Supabase + localStorage               |
| Flashcards  | `/flashcards/$subject`                  | generated decks                       |

| Job                          | Frequency          | Output                             |
| ---------------------------- | ------------------ | ---------------------------------- |
| `data:build` + `data:verify` | per release        | `src/data/*.json`                  |
| papers harvest               | per series         | `src/data/papers.json`             |
| link check                   | weekly             | `papers-status.json` + admin flags |
| load test                    | before results day | report in `docs/load-tests/`       |
| dependency audit             | monthly            | PR or ticket                       |
