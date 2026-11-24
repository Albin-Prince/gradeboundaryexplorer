# Product plan: from a verified data site to a product millions of students use

**Assumption:** the invention is Grade Boundary Explorer — the TanStack/Supabase app in this repository
(verified AQA/Edexcel/OCR GCSE boundaries, 2027 projection, mock tracking, courses). If you meant a
different invention, say so and I will re-plan against it.

**Thesis.** Grade boundaries are a once-a-year, high-anxiety, high-intent search that no one owns well.
Students do not want a data table; they want to know *what grade this mark would have been*, for *their*
board, *their* spec, *their* tier, in under ten seconds, on a phone, on results morning. Win that moment,
then keep the relationship through mock season, then sell the same engine to the schools that run those
mocks. Millions of users is not a marketing problem here; it is a coverage + speed + findability problem
with a B2B revenue engine attached.

---

## 1. Where the product actually stands

| Area | State today | Verdict |
| --- | --- | --- |
| GCSE data | 3 boards, 77 subjects, 563 subject-series, 3,194 verified rows, 2017-2026 | Strong, but only 3 of 6+ UK boards |
| A-Level data | Curated legacy subset (AQA 2019/2022-25, Edexcel + OCR 2019 only) | Not shippable as a claim |
| Coverage gaps | No WJEC/Eduqas, CCEA, Cambridge Nationals, BTEC, Functional Skills, IGCSE | Blocks a national claim |
| Combined Science | Single 9-1 ladder instead of 9-9 ... 1-1 pairs | Wrong for ~300k entries a year |
| Option-heavy subjects | One median route shown (History, RS) | Acceptable if disclosed, better if selectable |
| Rendering | Client-side only after the build fix; no prerendered pages | **Biggest growth blocker: invisible to Google** |
| Calculator | Explorer table plus percentage toggle; no mark-in, grade-out | Missing the one thing students came for |
| Accounts / mocks | Auth, mock tracker and courses exist (Supabase) | Half-built retention loop |
| Monetisation | None | No revenue, no school tier |
| Ops | No analytics, error tracking, CI data checks, results-day runbook | Cannot survive a traffic spike |

Honest score: a credible data product with a broken distribution engine. The data work is the hard part
and it is done for GCSE; the reach work has not started.

---

## 2. The market, and what 'millions' has to mean

Roughly 700k GCSE candidates and 330k A-Level candidates sit exams each summer in the UK (JCQ), plus
~450k secondary teachers, ~100k private tutors, and a large international cohort sitting Edexcel
International GCSE / Cambridge IGCSE. A UK product that every 16-year-old touches once is a 1-3 million
unique-visitor peak, not a 1 million daily habit.

So set the target honestly:

  - **Peak reach** (results fortnight, mid-August): 1.5-3M unique visitors in 14 days.
  - **In-season habit** (Oct-Mar mocks): 250-400k monthly active students.
  - **Paying base**: 500-1,500 schools plus a small consumer Pro tier is a real business; 1M consumer
    subscriptions is not a realistic UK outcome.

Competition is free and authoritative: the boards' own grade-boundary pages, BBC Bitesize, Save My Exams,
Physics & Maths Tutor, The Student Room, r/GCSE. None of them does *mark in, grade out, across every board,
instantly*. None of them serves teachers a class-level mock conversion tool that is not a £2k-a-year
analytics platform (Sisra, Alps, 4Matrix). That is the gap.

---

## 3. What 'better' means (product principles)

1. **Answer, not archive.** The default surface is a mark box and a number, not a 40-row table.
2. **Trust is a feature.** Every boundary row cites the source PDF and page; a public corrections log;
   'last updated' on every page. One wrong boundary is a brand-ending event in exam season.
3. **Every board, or no claim.** A student who cannot find WJEC assumes the site is broken.
4. **Zero friction at the peak.** No login, no paywall, no cookie wall before the answer; works on a
   cheap Android on 4G; survives 200k people at 08:00.
5. **The teacher is the distribution channel.** Teachers tell 30 students per class; students tell
   teachers nothing.
6. **Be honest about predictions.** Publish predicted-vs-actual accuracy. A confidence band is more
   credible than a single number.

---

## 4. Phases

### Phase 0 — Trust and coverage (weeks 1-4)

Goal: the product can make a national claim without lying.

  - Rebuild A-Level from official PDFs for AQA, Edexcel, OCR (2019, 2022-2026).
  - Add WJEC/Eduqas, CCEA, OCR Cambridge Nationals, Pearson BTEC Tech Awards, Functional Skills, ELC.
  - Add international: Edexcel International GCSE, Oxford AQA International GCSE, Cambridge IGCSE (CAIE).
  - Fix Combined Science to real 9-9 ... 1-1 pairs (AQA Trilogy, Edexcel Combined) — highest-value data fix.
  - Expose every option route (History 1A-1F, RS routes) as selectable, not a median.
  - Coverage matrix page, source citation and a public corrections log.
  - Legal: terms, privacy notice, children's-code (AADC) assessment, data-protection fee, 'not affiliated'
    disclaimer, database-right review of the boundary tables.
  - **Exit:** every qualification a UK 16-18 student sits is covered; every row traceable to a PDF;
    `npm run data:verify` green in CI; no known correctness bug.

### Phase 1 — Findable and instant (weeks 3-10)

Goal: win the search and the ten-second answer.

  - Restore real prerendering: one page per qualification/board/subject/tier (~3,000 URLs), sitemap,
    canonical tags, JSON-LD, per-page meta. This is the growth engine and it is currently off.
  - Mark-to-grade calculator as the primary landing route: board, spec, tier, mark in, grade out,
    shareable URL (`?mark=57`), OG image with the result.
  - Page weight budget: under 100KB JS on the calculator route, LCP under 1.5s on a mid-range Android over 4G.
  - Results-day mode: 08:00 publish banner, edge-cached boundary JSON, 'just published' state,
    pre-warmed cache, static fallback if the API is down.
  - Instrumentation: privacy-first analytics, Search Console, error tracking, uptime checks.
  - **Exit:** over 1,000 indexed pages; 10k+ organic clicks/week in exam season; calculator completion >60%;
    p95 under 500ms under 1k rps synthetic load.

### Phase 2 — Retention: mocks and predictions (weeks 8-16)

Goal: turn one August visit into an October-March relationship.

  - Finish the mock tracker: paper-level mark entry, grade conversion, gap to target, progress across mocks.
  - Target grades and saved subjects; predicted grades per spec with uncertainty bands.
  - Publish a calibration page: 2026 predictions vs published 2026 boundaries, by board and subject.
  - Email/push capture with two honest triggers: 'boundaries published' and 'mocks marking time'.
  - Results-day share card (grade + subject, no PII) — the only organic loop this product has.
  - **Exit:** 30k accounts, 25% week-4 retention among mock users, 100k alert subscribers, forecast error
    median under 6 marks.

### Phase 3 — Schools (weeks 12-24): the revenue engine

Goal: 50 schools and the first real ARR.

  - Teacher workspace: class CSV import, mock paper to boundary mapping, grade distribution, gap analysis,
    cohort comparison, export to SIMS/Arbor-friendly CSV.
  - SSO (Google/Microsoft), roles, audit log, DPA, retention policy, no student PII beyond marks.
  - Pricing: free single teacher; department £149/yr; school £499-1,500/yr; MAT tier on request.
  - Pilot with 20 schools in mock season; 5 paid; case study with a real department.
  - **Exit:** 50 schools, £25-40k ARR, NPS over 40, one MAT reference.

### Phase 4 — Monetise consumers and scale (months 6-12)

Goal: 1M+ peak monthly and a blended revenue mix.

  - Freemium: all boundaries free; Pro £2.99/mo or £14.99/yr for history depth, prediction bands,
    mock analytics and alerts. No ads to under-18s.
  - Affiliate placement (tutoring, revision resources) kept clearly separate from the data.
  - Read API for MIS/analytics vendors (paid) — the same verified dataset, different buyer.
  - International expansion behind demand data: Ireland (Junior/Leaving Cert), IB, CAIE.
  - **Exit:** 1M+ peak monthly uniques, £150k blended ARR, CAC under £3, infra under £300/mo.

### Phase 5 — Moat (year 2+)

  - Automated PDF-to-data pipeline with year-on-year diff alerts (flag any boundary moving over 10 marks).
  - Historical archive back to 2010 and grade-inflation analysis — the press story that drives August traffic.
  - Policy tracking (Ofqual consultations, reforms) and admissions context.
  - Open-data partnerships and a citable methodology page; become the reference others link to.

---

## 5. Data strategy (the real moat)

| Layer | Move |
| --- | --- |
| Coverage | All UK boards + international, every qualification type, every tier and option route |
| Freshness | Boundaries live within 60 minutes of publication; automated diff vs last year |
| Provenance | Source PDF, page number and retrieval date on every row |
| QA | Machine import, human spot-check, descending/range/tier validators in CI |
| Corrections | Public log with timestamps; a 'report an error' link on every page |
| Licensing | Written confirmation where needed; facts with attribution, not table copies |

Pipeline: per-board PDF fetch, table extraction, LLM-assisted normalisation, schema validation,
diff review, publish. Budget one data-ops day per board per series, and a second pair of eyes on every
changed row.

---

## 6. Growth engine

1. **SEO (70% of reach).** Thousands of long-tail pages ('AQA GCSE Maths grade boundaries 2026',
   'Edexcel 1MA1 higher boundaries') with real prerendered HTML, fast pages, structured data and a
   calculator embedded above the table. Own the query, own the traffic.
2. **Results-day playbook.** Publish first, publish free, publish fast. Pre-written data stories
   (grade inflation, subject shifts) for education journalists; a live page press can cite.
3. **Social.** TikTok/Instagram exam-season clips ('what mark is a 7 in AQA Maths?'), plus share cards.
4. **Communities.** r/GCSE, The Student Room, teacher Facebook groups — participate, do not spam.
5. **Schools.** The free teacher tool is the wedge; department licences are the revenue; a teacher
   demoing in class is worth 1,000 ad impressions.
6. **Partnerships.** Tutors, revision sites, school MIS vendors, university outreach teams.

---

## 7. Technical shape for peak load

  - Static/prerendered pages at the edge for every subject page; boundary JSON cached with a version key.
  - Worker serves HTML shell + API; DB is never on the hot path for reads (build-time or edge cache).
  - Results-day: pre-warm cache at 07:30, feature-flag the publish banner, queue writes, status page.
  - Supabase Pro + read-through cache; Cloudflare Workers Paid; budget under £300/mo at 1M monthly uniques.
  - Observability: error tracking, p95 dashboards, synthetic load test in CI (k6, 1k rps, 10 min).
  - CI gates: typecheck, data:verify, build smoke test (dist shell must reference a hashed client bundle),
    Lighthouse budget, link check.

---

## 8. Legal, safeguarding, compliance

  - UK GDPR: data minimisation (marks, optional email), no behavioural ads to minors, parental consent
    only where required, retention limits, DSAR process.
  - Age Appropriate Design Code assessment before any account feature ships.
  - WCAG 2.2 AA; keyboard and screen-reader support; colour-blind-safe grade colours.
  - Terms that make the 'not affiliated with any exam board' position explicit; predictions labelled as
    estimates, not advice.
  - ICO data-protection fee; public liability insurance once schools pay.

---

## 9. Team and budget

| Phase | People | Cash (12 months) |
| --- | --- | --- |
| 0-1 | You + contract designer (2 weeks) | £3-6k |
| 2 | Plus part-time content/SEO | £15-25k |
| 3 | Plus part-time schools sales (September start) | £60-90k |
| 4 | Plus data ops (August peak) and support | £150-220k |

Bootstrapped path: phases 0-2 are achievable solo; school revenue funds phases 3-4.

---

## 10. Risks

| Risk | Mitigation |
| --- | --- |
| Board objects to redistribution | Facts + attribution + written confirmation; be ready to link rather than mirror |
| Wrong boundary in August | Two-person QA, diff alerts, corrections log, rollback in minutes |
| SEO never lands (CSR, thin pages) | Prerender in phase 1, measured weekly, kill or pivot at 90 days |
| Seasonality cash flow | School annual licences smooth the year; Pro annual pricing |
| School sales cycle is slow | Start in the September budget window; free tier to build pipeline |
| Prediction reputation damage | Publish accuracy, widen bands, never label a projection as a boundary |
| Single-founder bus factor | Runbooks, data scripts in repo, contractor on call in August |

---

## 11. First 90 days, concretely (against this repo)

1. Re-enable prerendering with real routes and a build smoke test (a blank shell must fail CI).
2. Rebuild A-Level from official PDFs; wire `data:verify --strict` into CI.
3. Import WJEC/Eduqas, CCEA, Cambridge Nationals, BTEC Tech Awards, Functional Skills, IGCSE.
4. Combined Science paired grades (9-9 ... 1-1).
5. Mark-to-grade calculator route with shareable URL and OG image.
6. Sitemap, robots, JSON-LD, Search Console, per-page metadata.
7. Results-day runbook, status page, cache pre-warm script.
8. Privacy-first analytics, error tracking, uptime monitor.
9. Legal pages, AADC assessment, corrections log.
10. Teacher mock-conversion prototype behind a flag, tested with 3 teachers.

---

## 12. How you will know it is working

| Metric | Year 1 | Year 2 | Year 3 |
| --- | --- | --- | --- |
| Peak monthly uniques (August) | 400k | 1.2M | 2.5M |
| In-season monthly actives (Oct-Mar) | 60k | 250k | 400k |
| Registered students | 10k | 60k | 150k |
| Paying schools | 0 | 50 | 500 |
| Blended ARR | £0 | £50k | £400k |
| Organic clicks/week in season | 10k | 80k | 200k |
| Forecast median error (marks) | under 8 | under 6 | under 5 |
| Results-day p95 response | under 800ms | under 500ms | under 400ms |

Review cadence: weekly metrics, monthly phase gate, quarterly kill/continue decision per channel.
