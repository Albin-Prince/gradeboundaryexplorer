# Product plan v3: a free, student-only revision hub

**Delivery detail:** week-by-week tasks, gates and budgets live in `docs/implementation-plan.md`.

**Scope:** free for every student; no B2B, no teacher tools, no class tracking. Boundaries, revision
notes, past-paper links, grade tracking and (later) flashcards in one place. Accounts exist only so a
student can save their own grades across devices. Teacher licensing is parked in section 12.

**North star:** a student lands on one page for their board and subject, sees the boundaries, converts a
mock mark into a grade, opens the official past paper and mark scheme, sees which topics to revise, and
tracks the result. Free; an account is only needed to save that tracking beyond one device.

---

## 1. Why free is a strategy, not a compromise

| Player                    | What they give                            | What they charge | Gap                                 |
| ------------------------- | ----------------------------------------- | ---------------- | ----------------------------------- |
| Exam boards               | Official boundaries and past papers (PDF) | Free             | Fragmented, no conversion, no notes |
| Save My Exams             | Notes, exam questions, mark schemes       | ~£8/mo           | Paywalled at the moment of panic    |
| BBC Bitesize              | Notes, videos                             | Free             | Not board-specific, no boundaries   |
| Physics & Maths Tutor     | Past papers by topic                      | Free             | No notes layer, no grade conversion |
| The Student Room / Reddit | Threads, leaked tables                    | Free             | Unreliable, untraceable             |

Free removes the biggest drop-off in exam season and makes the product shareable without a card. The cost
moves from infrastructure to content, which is the constraint this plan is built around.

Free does **not** mean: login walls, tracked minors, published personal data, or ad networks that profile
children. Accounts exist for one purpose (saving a student's own marks) and the site is fully usable
without one.

---

## 2. Product shape

Five surfaces, one loop:

1. **Subject hub** `/gcse/aqa/maths` — the SEO destination. Boundaries for every series, the calculator,
   the spec topic map, the papers table, note links, exam dates.
2. **Calculator** `/gcse/aqa/maths/calculator?mark=57` — 'what grade is 57 in AQA maths', shareable,
   embeddable, no login.
3. **Papers** `/gcse/aqa/maths/paper-1` — every series for that component with Question paper / Mark
   scheme / Examiner report buttons that open the **board's own PDF**, plus the subject landing page.
4. **Note page** `/gcse/aqa/maths/algebra/quadratics` — original explanation, worked examples,
   exam-style question with mark scheme, common mistakes, spec refs, related topics.
5. **Tracker** `/my-grades` — mock marks, computed grades, target grades, progress across the year.
   Works locally without an account; an account syncs it across devices.

The hub ranks; the paper page captures the long tail ('AQA maths paper 1 mark scheme 2024'); the note gets
bookmarked; the calculator gets shared; the tracker brings them back in February.

---

## 3. Papers layer: link to the boards, never host

Students want the real PDF from the board, not a copy. We store a verified link and send them to
`filestore.aqa.org.uk`, `qualifications.pearson.com`, `ocr.org.uk` or `wjec.co.uk`.

**Data model** (`papers` table, one row per asset):

| Field                   | Example                                                 |
| ----------------------- | ------------------------------------------------------- |
| qual / board / spec     | GCSE / AQA / 8300                                       |
| component               | Paper 1 (Non-calculator), 8300/1H                       |
| series                  | 2024 June                                               |
| asset                   | qp / ms / er                                            |
| url                     | https://filestore.aqa.org.uk/.../AQA-8300H-QP-JUN24.PDF |
| filename, bytes         | AQA-8300H-QP-JUN24.PDF, 1.2 MB                          |
| source_page             | the board materials page it was found on                |
| checked_at, http_status | 2026-11-24, 200                                         |

**Never construct a URL at request time.** Board schemes change without notice, so every URL is discovered
from the board's own materials page at import, stored, and re-checked monthly. What the schemes actually
look like:

| Board            | Pattern                                                                                                          | Reality                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| AQA              | `filestore.aqa.org.uk/sample-papers-and-mark-schemes/{yyyy}/{month}/AQA-{spec}{tier}-{QP\|MS\|ER}-{MON}{YY}.PDF` | Close to regular; verify each component, tiers and series                                      |
| Pearson Edexcel  | `qualifications.pearson.com/content/dam/pdf/.../1MA1_1H_que_20230606.pdf`                                        | Per-series filenames, no runtime pattern; harvest from Exam materials                          |
| OCR              | `ocr.org.uk/Images/{opaque-id}.pdf`                                                                              | Opaque numeric ids; must be harvested                                                          |
| WJEC / Eduqas    | `wjec.co.uk/media/...`, `eduqas.co.uk/media/...`                                                                 | Opaque; harvest per qualification                                                              |
| CCEA             | `ccea.org.uk/...`                                                                                                | Opaque; harvest                                                                                |
| Cambridge (CAIE) | papers portal                                                                                                    | Recent series often need a school login: link the qualification page, label 'account required' |

**Rules:**

- Link only. No proxying, no caching, no rehosting, no framebuffer; `rel="noopener"`, straight to the PDF.
- Examiner reports are published late and some boards have stopped: show 'not published', never a dead link.
- Every paper row also stores a `landing_url` (the qualification's materials page) used when a deep link
  rots, so a 404 still lands the student somewhere useful.
- Weekly link check (HEAD, expect 200 + `application/pdf`); failures are flagged in the admin view and
  replaced by the landing page automatically.
- Cite the source ('Source: AQA') and the date checked.

**Import pipeline:** per board + spec, fetch the official materials page once per series, extract anchors
ending in `.pdf`, classify by label (question paper, mark scheme, examiner report), normalise to component
and series, then human-check a sample per board. Discovered links only; no guessing.

---

## 4. Accounts and grade tracking

Optional, minimal, and built for under-18s from the start.

**Guest first.** The tracker writes to localStorage: subjects, mock series, marks, target grades. No
account, no cookie, no prompt. 'Save this across devices' is the only reason to sign up, offered after the
student has entered their first mock, not before.

**Account:** email magic link or email + password (Supabase Auth). Sign-up asks for an email, an optional
display name (pseudonyms welcome), and an age bracket (under 13 / 13-15 / 16-17 / 18+). Under 13 is
blocked from accounts and stays in guest mode. No school, no real name, no date of birth beyond the
bracket, no phone number, no location.

**Data stored:** pinned subject/tier, mock label and date, marks and max marks per paper, optional target
grade, optional short note. The grade itself is computed in the browser from the boundary dataset, so the
server never needs to store a derived grade or a history of what was viewed. Existing schema already has
`profiles`, `pinned_subjects`, `mock_scores` with RLS per user; the tracker mostly completes what is there.

**Security:** RLS on every table (already present), Turnstile on sign-up and reset, rate limits on auth,
email verification before first sign-in, session revocation on password change, no service-role key in the
browser, RLS test suite in CI.

**Rights:** one-click export (JSON of everything the student entered) and one-click delete (cascade).
Inactive accounts get a reminder at 18 months and are deleted at 24 months. Privacy notice in plain
English, with a DPIA and AADC assessment written before launch because the users are children.

**Defaults for children (AADC):** high privacy, no profiling, no behavioural ads, no nudge techniques, no
streak pressure, no location, no contact access. The tracker is a notebook, not a growth loop.

---

## 5. Content model: write once, map to every board

One canonical note per concept, mapped to each board's spec codes and topic names. Maths is maths;
duplicating by board would triple the work for no student benefit.

- **Concept library:** one note per concept (e.g. 'solving quadratics by factorising').
- **Spec mapping:** board + spec code + tier + topic path -> concept id, with the board's wording
  where it matters.
- **Original content only:** never copy board specification text, mark schemes or a competitor's notes.
  Past papers are linked, not mirrored (section 3).

Coverage staircase, by share of exam entries:

| Wave | Subjects                                        | Concepts | Share of GCSE entries |
| ---- | ----------------------------------------------- | -------- | --------------------- |
| 1    | Maths, Combined Science, English Language       | ~90      | ~55%                  |
| 2    | Biology, Chemistry, Physics, English Literature | ~70      | ~75%                  |
| 3    | History, Geography, Computer Science, Business  | ~90      | ~85%                  |
| 4    | Everything else, then A-Level                   | ~300     | 100%                  |

Pipeline: LLM draft -> teacher review -> spec/fact check -> publish -> annual review. Solo throughput is
3-5 pages/day at quality; two part-time reviewers get 10-15. £20-40 per reviewed page outsourced.

---

## 6. Phases

### Phase 0 — Foundation (weeks 1-3)

- Finish the data claim: A-Level from PDFs, Combined Science pairs, WJEC/Eduqas/CCEA/IGCSE, option routes.
- Restore prerendering so every page is real HTML; build smoke test in CI.
- Privacy-first analytics (pageviews, no people, no cookies).
- Legal: original-content policy, attribution, terms, privacy notice, DPIA and AADC assessment for
  accounts and children's data.
- **Exit:** every boundary row cites a source; sitemap live; DPIA signed off.

### Phase 1 — The hub, the papers and the tracker (weeks 3-10)

- Hub template + one page per qual/board/subject/tier (~3,000 URLs).
- Calculator route with shareable URL and OG image.
- Papers: `papers` table, per-board harvesters, weekly link checker, landing-page fallback,
  component pages (`/gcse/aqa/maths/paper-1`).
- Accounts: magic link, 13+ gate, export, delete, RLS tests, Turnstile, rate limits.
- Tracker v1: add mock, compute grade, set target, see distance to next grade; guest mode first.
- **Exit:** 1,000+ pages indexed; 95% of AQA/Edexcel/OCR series have working QP + MS links;
  tracker usable end to end without an account.

### Phase 2 — First notes (weeks 6-14)

- Note schema + 120 reviewed pages across Maths, Combined Science, English Language.
- Each note: spec refs, exam-style question, mark scheme, common mistakes, related concepts.
- Hub pages link real notes as coverage lands.
- **Exit:** 120 reviewed pages; 85% of wave-1 topics covered.

### Phase 3 — Flashcards and habit (weeks 12-20)

- Decks generated from note front/back fields; FSRS scheduling in the browser; works offline.
- Sync only when signed in; guest decks stay local.
- Two honest emails at most: 'boundaries published' and 'mock season'.
- **Exit:** 20k deck sessions, 30% week-4 return among flashcard users.

### Phase 4 — Complete the library (months 5-12)

- Waves 2-4 notes; A-Level notes for the top 10 subjects.
- Past-paper questions indexed by topic (links out, never rehosted).
- Results-day machine: publish first, press-ready data stories, share cards.
- Annual refresh so 2027 boundaries and 2026 papers land within the hour.
- **Exit:** 85% of GCSE entries covered by notes; 1M+ peak monthly; 70% returning in season.

---

## 7. Growth

1. **SEO is the product.** Two query families hit the same hub: 'AQA GCSE maths grade boundaries' and
   'AQA GCSE maths revision notes'; a third hits the paper pages: 'AQA maths paper 1 2024 mark scheme'.
2. **Results day.** Publish within the hour, free, no sign-up; be the link every group chat shares.
3. **Shareable calculator and result cards.** Image, no PII, works in WhatsApp/TikTok.
4. **Communities and creators.** r/GCSE, The Student Room, TikTok revision accounts.
5. **Teachers by word of mouth only.** No staff accounts, no class lists, no dashboards.

---

## 8. Money and cost

| Line                                              | Monthly       |
| ------------------------------------------------- | ------------- |
| Cloudflare Pages/Workers + CDN                    | £0-20         |
| Supabase (auth, tracker, alerts; free to 50k MAU) | £0-25         |
| Email (Resend free tier)                          | £0            |
| Analytics, domain, misc                           | £0-11         |
| **Total**                                         | **under £60** |

Content is the real cost (~£25/page reviewed, or time). Funding that keeps the free promise: self-funded
first, donations after results day, one contextual sponsorship slot (no tracking), and a future Pro tier
for extras (printable workbooks) that never gates boundaries, papers, notes or flashcards.

Rejected: behavioural ads, paywalling boundaries, selling data, school licensing.

---

## 9. Technical shape

- Content as MDX in the repo, validated at build (front matter: board, spec refs, concept id, tier,
  question, mark scheme). Missing pieces fail the build.
- Everything prerendered; worker serves static HTML plus small JSON (boundaries, papers).
- No DB on the read path; Supabase only for auth, tracker and alerts.
- Papers served from a generated JSON snapshot, refreshed by the harvester; link checker runs weekly.
- Flashcards: FSRS in the browser, localStorage, JSON export; sync via Supabase when signed in.
- Budgets: <100KB JS on hub/paper pages, LCP <1.5s mid-range Android, Lighthouse 95+.

---

## 10. Legal and safeguarding

- Notes and questions original; past papers linked to the board's domain, never rehosted.
- Boundaries are facts with source citation and retrieval date; public corrections log.
- Accounts: DPIA, AADC defaults, data minimisation, 13+ gate, export/delete, 24-month retention rule.
- No ads that profile children; no third-party scripts on pages aimed at students.
- Accessibility: WCAG 2.2 AA, keyboard-first calculator, colour-blind-safe grade colours.

---

## 11. Metrics

| Metric                               | Year 1 | Year 2 | Year 3 |
| ------------------------------------ | ------ | ------ | ------ |
| Indexed pages                        | 1,500  | 4,000  | 6,000  |
| Reviewed note pages                  | 120    | 600    | 1,200  |
| Past-paper links verified            | 2,000  | 6,000  | 9,000  |
| Broken paper links (weekly)          | 0      | 0      | 0      |
| Peak monthly uniques (August)        | 300k   | 1M     | 2M     |
| In-season monthly actives            | 50k    | 200k   | 350k   |
| Calculator sessions / month (season) | 80k    | 400k   | 800k   |
| Mocks logged / month (season)        | 15k    | 120k   | 300k   |
| Accounts created                     | 10k    | 60k    | 150k   |
| Organic clicks/week (season)         | 8k     | 60k    | 150k   |
| Results-day p95 response             | <800ms | <500ms | <400ms |

Vanity metrics to ignore: followers, pageviews without completion, time on page without an action.

---

## 12. First 90 days

1. Prerendering + build smoke test; sitemap submitted.
2. Data claim finished: A-Level, Combined Science pairs, WJEC/Eduqas/CCEA, IGCSE.
3. Calculator route with shareable URL and OG image.
4. Hub template generated from the dataset.
5. Papers: schema, AQA/Edexcel/OCR harvesters, weekly link checker, component pages, landing fallbacks.
6. Accounts: magic link, 13+ gate, Turnstile, export, delete, RLS tests, DPIA/AADC paperwork.
7. Tracker v1: guest mode + signed-in sync, mock entry, grade and target display.
8. Note schema + 12 pilot pages in AQA Maths with teacher review.
9. Privacy-first analytics, Search Console, weekly metrics review.

---

## 13. Parked (not in this plan)

- Teacher/class dashboards, school licences, MAT analytics.
- Paid tiers until year two at the earliest.
- Behavioural ads, data licensing, anything requiring a profile of a minor.

Revisit only if the free product reaches 500k+ in-season actives and the content pipeline is stable.
