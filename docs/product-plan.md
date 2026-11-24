# Product plan v2: a free, student-only revision hub

**Scope change from v1:** no B2B, no teacher tools, no class tracking, free for every student.
Grade boundaries + revision notes + (later) flashcards in one place, positioned against Save My Exams
but without the paywall. Teacher licensing is parked in section 11, not planned.

**North star:** a student can land on one page for their board and subject, see the boundaries, convert
their mock mark into a grade, see exactly which topics they are missing, and revise those topics — free,
without an account.

---

## 1. Why free is a strategy, not a compromise

| Player | What they give | What they charge | Gap |
| --- | --- | --- | --- |
| Exam boards | Official boundaries PDFs | Free | Fragmented, no conversion, no notes |
| Save My Exams | Notes, exam questions, mark schemes | ~£8/mo | Paywalled at the exact moment of panic |
| BBC Bitesize | Notes, videos | Free | Not board-specific, no boundaries |
| Physics & Maths Tutor | Past papers | Free | No notes layer, no grade conversion |
| The Student Room / Reddit | Threads, leaked tables | Free | Unreliable, untraceable |

Free removes the biggest drop-off in exam season (no card at 07:55 on results day) and removes almost all
of the data-protection and safeguarding burden that accounts and tracking create. The cost moves from
infrastructure to content: that is the constraint this plan is built around.

Free does **not** mean vanity metrics. It means: no login wall, no tracking of minors, no ads that
profile children, and infrastructure that costs pocket money until traffic justifies more.

---

## 2. Product shape

Four surfaces, one loop:

1. **Hub page** `/gcse/aqa/maths` — the SEO destination and the product. Boundaries for every series,
   the mark-to-grade calculator inline, the spec topic map, links into notes, past papers, exam dates.
2. **Calculator** `/calculator?mark=57&board=aqa&subject=maths&tier=higher` — the front door for
   'what grade is 57 in AQA maths'. Shareable, embeddable, no login.
3. **Note page** `/gcse/aqa/maths/algebra/quadratics` — original explanation, worked examples,
   exam-style question with a mark scheme, common mistakes, spec references, related topics.
4. **Flashcards** (later) `/flashcards/gcse/aqa/maths` — generated from the notes, spaced repetition,
   local-first, works offline.

Every surface links to the other three, in both directions. The hub is the page that ranks; the note is
the page that gets bookmarked; the calculator is the page that gets shared; the flashcards are the reason
to come back in February.

---

## 3. Content model: write once, map to every board

This is the difference between a 400-page project and a 4,000-page one. Maths is maths; the boards differ
in codes, sequence and wording, not in the underlying concept.

  - **Concept library**: one canonical note per concept (e.g. 'solving quadratics by factorising').
  - **Spec mapping layer**: a table of board + spec code + tier + topic path -> concept id, plus the
    board's own wording where it matters. One concept then appears under AQA, Edexcel and OCR.
  - **Original content only**: never copy board specification text, mark schemes or Save My Exams. Use
    spec codes and topic names descriptively, with attribution, and link to official past papers rather
    than hosting them.

Coverage staircase (by share of exam entries, not by how interesting the subject is):

| Wave | Subjects | Concepts | Share of GCSE entries |
| --- | --- | --- | --- |
| 1 | Maths, Combined Science, English Language | ~90 | ~55% |
| 2 | Biology, Chemistry, Physics, English Literature | ~70 | ~75% |
| 3 | History, Geography, Computer Science, Business | ~90 | ~85% |
| 4 | Everything else, then A-Level | ~300 | 100% |

Production pipeline per page: LLM first draft -> teacher review -> spec/fact check -> publish -> annual
review. Realistic throughput solo is 3-5 pages/day at quality; with two part-time reviewers, 10-15.
Budget £20-40 per reviewed page if outsourced; 250 pages is £5-10k or ~150 hours of your own time.

---

## 4. Phases

### Phase 0 — Foundation (weeks 1-3)

  - Finish the data claim: A-Level from PDFs, Combined Science pairs, WJEC/Eduqas/CCEA/IGCSE, option routes.
  - Re-enable prerendering so every page exists as real HTML (without it, nothing else in this plan works).
  - Analytics that count pageviews, not people: no cookies, no user ids, no third-party profiling.
  - Legal: original-content policy, attribution page, 'not affiliated' terms, privacy notice, AADC note
    written even though there are no accounts yet.
  - **Exit:** every boundary row cites a source; sitemap live; build smoke test in CI.

### Phase 1 — The hub (weeks 3-8)

  - Generate one hub per qualification/board/subject/tier (~3,000 URLs) with boundaries, calculator,
    spec map, exam dates and note links.
  - Mark-to-grade calculator with shareable URL and OG image; instant, keyboard-friendly, works offline.
  - Results-day mode: publish banner, edge-cached JSON, static fallback, sub-second pages.
  - Search Console, sitemap submission, internal linking rules, breadcrumbs, JSON-LD.
  - **Exit:** 1,000+ pages indexed; 10k organic clicks/week in season; calculator completion >60%.

### Phase 2 — First notes (weeks 6-14)

  - Note template + MDX content pipeline in the repo; concept library + spec mapping tables.
  - 120 pages across Maths, Combined Science and English Language (wave 1), reviewed.
  - Each note carries: spec refs, exam-style question, mark scheme, common mistakes, related concepts.
  - Hub pages switch from 'notes coming soon' to real links as coverage lands per topic.
  - **Exit:** 120 reviewed pages, 85% of wave-1 topics covered, notes average 3+ minutes on page.

### Phase 3 — Flashcards and habit (weeks 12-20)

  - Auto-generate card decks from note front/back fields (design the schema now, not later).
  - Spaced repetition with local-first storage; optional magic-link account purely for sync, no PII.
  - Progress is local and private: 'you are 6 marks off a 7 in Algebra' with no server-side profile.
  - Exam-season reminder via optional email only; no push notifications to minors.
  - **Exit:** 20k deck sessions, 30% week-4 return among flashcard users.

### Phase 4 — Complete the library (months 5-12)

  - Waves 2-4 of notes; A-Level notes for the top 10 subjects.
  - Past-paper question index by topic (links, not hosted copies).
  - Results-day machine: first to publish, press-ready data stories, share cards.
  - Annual refresh pipeline so 2027 boundaries land within an hour of publication.
  - **Exit:** 85% of GCSE entries have notes for their board; 1M+ peak monthly; 70% returning in season.

---

## 5. Growth

1. **SEO is the product.** Two query families land on the same hub: 'AQA GCSE maths grade boundaries'
   and 'AQA GCSE maths revision notes'. The hub ranks for both, the notes keep the visit, the calculator
   earns the share. Target 3,000-5,000 indexable pages by year two.
2. **Results day.** Publish boundaries within the hour, free, no sign-up. Every newsroom and every
   group chat needs one link; be that link. Pre-write the grade-inflation story with real numbers.
3. **Shareable calculator.** 'I got 57 in AQA Maths Higher, that is a 6' as an image. Zero PII, free
   distribution, works in Snapchat/TikTok/WhatsApp.
4. **Communities and creators.** r/GCSE, The Student Room, TikTok revision accounts; give them a free
   link that is better than a screenshot of a PDF.
5. **Teachers, without tracking them.** They will recommend the site because it is free and accurate.
   That is word of mouth, not a product surface: no class lists, no dashboards, no accounts for staff.

---

## 6. Money and cost

Free for students; the site must be cheap enough that nobody has to pay for it.

| Line | Monthly |
| --- | --- |
| Cloudflare Pages/Workers + CDN | £0-20 |
| Supabase (only for optional sync/alerts) | £0-25 |
| Email alerts (Resend free tier) | £0 |
| Search/analytics (privacy-first) | £0-9 |
| Domain, misc | £2 |
| **Total** | **under £60** |

Content is the only real cost: ~£25/page reviewed, or your time. Funding options that do not break the
free promise, in order of preference:

1. Self-funded until traffic proves the wedge (recommended while solo).
2. Donations / 'buy me a coffee' after results day; low yield but zero strings.
3. Contextual sponsorship from a revision-adjacent brand (one static slot, no tracking, no profiling,
   never an ad network aimed at minors).
4. A future Pro tier for extras (past-paper packs, printable workbooks) that never gates boundaries,
   notes or flashcards. Decide in year two, with data.

Deliberately rejected: behaviourally targeted ads (illegal-ish for under-18s under the AADC), paywalling
boundaries, selling data, and school licensing.

---

## 7. Technical shape

  - Content as MDX in the repo, validated at build time (front matter: board, spec refs, concept id,
    tier, exam question, mark scheme). Broken links or missing mark schemes fail the build.
  - Everything prerendered; the worker serves static HTML and a small JSON API for the calculator.
  - No database on the read path; no auth for readers; optional Supabase only for email alerts and sync.
  - Flashcard scheduling in the browser (FSRS or SM-2) with localStorage; export/import as JSON.
  - Search: build-time index (Pagefind or a small JSON index), no third-party search script.
  - Budgets: <100KB JS on hub and note pages, LCP <1.5s on mid-range Android, Lighthouse 95+.

---

## 8. Legal and safeguarding

  - Notes and questions are original; past papers are linked to the board's own site, never rehosted.
  - Boundaries are facts with a source citation and retrieval date; a public corrections log.
  - No accounts for minors means no profiles, no tracking, no cookies beyond a theme preference.
  - If email alerts ship: single field, double opt-in, delete-on-request, no marketing beyond the
    two alerts the student asked for.
  - Accessibility: WCAG 2.2 AA, keyboard-first calculator, colour-blind-safe grade colours.

---

## 9. Metrics

| Metric | Year 1 | Year 2 | Year 3 |
| --- | --- | --- | --- |
| Indexed pages | 1,500 | 4,000 | 6,000 |
| Reviewed note pages | 120 | 600 | 1,200 |
| Peak monthly uniques (August) | 300k | 1M | 2M |
| In-season monthly actives | 50k | 200k | 350k |
| Calculator sessions / month (season) | 80k | 400k | 800k |
| Flashcard sessions / month | 5k | 80k | 250k |
| Organic clicks/week (season) | 8k | 60k | 150k |
| Results-day p95 response | <800ms | <500ms | <400ms |

Vanity metrics to ignore: registered users, pageviews without completion, social followers.

---

## 10. First 90 days

1. Restore prerendering + build smoke test; submit sitemap.
2. Finish the data claim: A-Level, Combined Science pairs, WJEC/Eduqas/CCEA, IGCSE.
3. Ship the mark-to-grade calculator route with shareable URL and OG image.
4. Build the hub template and generate every subject page from the dataset.
5. Write the note schema and 12 pilot pages in AQA Maths, with teacher review.
6. Instrument privacy-first analytics and set the two dashboards: search and calculator.
7. Write the content pipeline docs (how a page gets drafted, reviewed and published) so contributors
   can help without you in the loop.

---

## 11. Parked (not in this plan)

  - Teacher/class dashboards, student tracking, school licences, MAT analytics.
  - Paid tiers of any kind until year two at the earliest.
  - Behavioural ads, data licensing, or anything requiring a profile of a minor.

Revisit only if the free product reaches 500k+ in-season actives and the content pipeline is stable; the
same dataset and note library would make the B2B version cheap to add later, in that order, not before.
