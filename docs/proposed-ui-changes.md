# Proposed UI Changes — Academic & Save My Exams–Inspired Redesign

## Vision

Evolve **Grade Boundary Explorer** from its current consumer-SaaS aesthetic (`Plus Jakarta Sans`, pill buttons, lime-green announcement banner, marketing-style hero) into an **authoritative, Save My Exams–style academic workspace**:

1. **Save My Exams clarity & structure**: Clear qualification → exam board → subject → topic/paper hierarchy, persistent left-rail navigation on subject/course pages, scannable cards with counts, and an integrated study workspace (boundaries, mark converter, past papers, and notes in one cohesive flow).
2. **Academic & institutional professionalism**: Restrained scholarly palette, serif + sans + tabular-mono typographic hierarchy, crisp hairline borders, explicit data provenance/methodology citations, and information-dense statistical tables.

---

## 1. Visual Design System (`src/styles.css`)

### Color Palette

Replace the current bright cobalt + neon lime (`#265bf6` / `#c9f24d`) SaaS palette with a calm, archival academic palette:

| Token                | Current   | Proposed                                                            | Purpose                                   |
| -------------------- | --------- | ------------------------------------------------------------------- | ----------------------------------------- |
| `--background`       | `#fbfafa` | `#f8fafc`                                                           | Cool archival paper background            |
| `--card`             | `#ffffff` | `#ffffff`                                                           | Crisp elevated content surfaces           |
| `--foreground`       | `#323232` | `#0f172a`                                                           | High-contrast slate-ink body & headings   |
| `--muted-foreground` | `#626262` | `#475569`                                                           | Secondary labels, metadata, captions      |
| `--primary`          | `#265bf6` | `#1e40af` (Deep Academic Indigo)                                    | Primary actions, active states, links     |
| `--brand-navy`       | `#0b1437` | `#0f172a`                                                           | Structural headers, dark callouts         |
| `--brand-lime`       | `#c9f24d` | _Remove_ (replace with `#0d9488` Teal / `#b45309` Amber for status) | Keep status/accents scholarly, never neon |
| `--border`           | `#e6e6e6` | `#e2e8f0`                                                           | Crisp 1px hairline dividers               |

- **Exam board identity accents** (subtle left borders or tinted badges only):
  - **AQA**: `#7c3aed` (muted violet)
  - **Edexcel**: `#0369a1` (cerulean)
  - **OCR**: `#0f766e` (slate teal)

### Typography

- **Display / Page Headings**: `Newsreader` or `Source Serif 4` (editorial academic authority on `h1` / `h2` titles) — or `IBM Plex Sans` / `Inter` if preferring a pure modern-university feel.
- **UI & Body**: `Inter` or `IBM Plex Sans` (`15px` base, `1.6` line-height for notes and explanations).
- **Data, Marks & Codes**: `IBM Plex Mono` or `JetBrains Mono` with `font-variant-numeric: tabular-nums` for all mark thresholds, percentages, specification codes (`8300`, `1MA1`, `J277`), and regression stats.

### Geometry & Surfaces

- **Border radius**: Tighten `--radius` from `1rem` (`16px`) to `0.5rem` (`8px`) for cards and `0.375rem` (`6px`) for inputs/buttons.
- **Buttons**: Replace `border-radius: 999px` pill buttons (`.btn`) with crisp `6px` rectangular academic buttons and subtle `1px` borders.
- **Cards**: Remove `.card-hover` bouncy `translateY(-2px)` animations; use subtle border darkening (`hover:border-slate-300`) and flat `1px` borders instead of heavy drop shadows.

---

## 2. Global Navigation & Chrome (`SiteHeader.tsx`, `SiteFooter.tsx`)

- **Remove the marketing announcement bar**: Replace the `#0b1437` + `#c9f24d` "June 2026 GCSE boundaries are in. Check yours →" banner with a quiet, single-line **data status pill** in the sub-header or footer (`Verified against official AQA, Edexcel & OCR releases · Updated 26 Nov 2026`).
- **Streamline `SiteHeader.tsx`**:
  - Left: Wordmark + compact qualification switcher (`GCSE` | `A-Level`).
  - Center: Prominent **Command/Subject Search** (`⌘K` / `/` shortcut) styled like Save My Exams' instant syllabus search.
  - Right: Primary links (`Boundaries`, `Past Papers`, `Calculator`, `Compare`, `My Progress`) + `UserMenu`.
- **Academic `SiteFooter.tsx`**:
  - Include a formal **Data Provenance & Disclaimer** block (stating non-affiliation with exam boards, linear regression methodology caveats, and direct links to official board boundary archives).

---

## 3. Home Page (`src/routes/index.tsx`)

Shift from a SaaS landing page ("Know the mark. Know the grade.") to a **Save My Exams–style Academic Directory & Quick-Lookup**:

1. **Compact Academic Header + Instant Lookup Bar**:
   - Concise title, live search bar (`Search by subject, spec code e.g. 8300, or paper...`), and quick-filter pills by **Qualification** (`GCSE`, `A-Level`) and **Board** (`AQA`, `Edexcel`, `OCR`).
2. **Board & Qualification Grid**:
   - Clean 3-column grid for **AQA**, **Edexcel**, and **OCR** showing GCSE & A-Level subject counts, available past-paper counts, and direct links to `/gcse/$board/` and `/courses/a-level/$board/`.
3. **Pinned / Quick-Access Workspace**:
   - If signed in (or via localStorage for guests), surface the student's **Pinned Subjects** and **Recent Mock Scores** at the top, mimicking Save My Exams' "My Subjects" dashboard.
4. **Core Tools Strip**:
   - 3 clean, flat-bordered utility cards: **Boundary Explorer** (`/explorer/`), **Mark-to-Grade Calculator** (`/predictor/`), and **Mock Progress Tracker** (`/mocks/`).

---

## 4. Subject Hub & Boundary Pages (`gcse.$board.$subject.tsx`, `ALevelSubjectPage.tsx`, `BoundariesTable.tsx`)

This is the core experience where **Save My Exams** structure meets **academic rigour**:

### Two-Column Subject Workspace

- **Left Sticky Rail (`260px` on desktop)**:
  - **Qualification & Board Badge** + Specification code (e.g., `AQA GCSE · 8300`).
  - **Tier / Route Selector**: Clean segmented control (`Higher` / `Foundation`) and route/option dropdown.
  - **In-Page Section Nav**: `Boundary Table`, `Mark Calculator`, `Historical Trend`, `Past Papers`, `Revision Notes`.
  - **Summary Stat Box**: Max mark, series coverage (`2017–2026`), and latest key thresholds (e.g., Grade 9 / Grade 7 / Grade 4 or A* / A / C).
- **Main Content Column**:
  - **Enhanced `BoundariesTable.tsx`**:
    - Add a **Raw Marks / Percentage (%) toggle** at the top-right of the table (essential for academic comparison when max marks change across series, e.g., `year_max`).
    - Add subtle **Year-over-Year Delta** indicators (`+3`, `-2`) on hover or via an optional toggle.
    - Keep sticky `Grade` column, tabular numerals, and direct `Official PDF ↗` links in the footer row.
  - **Integrated Trend Chart**:
    - Clean Recharts line/area chart directly below or tabbed beside the table, showing grade boundary movement over time with a dashed projection line for `PREDICTION_YEAR` and an explicit methodology footnote (least-squares linear fit, $n \ge 3$ series).
  - **Past Papers & Mark Schemes (`PapersSection.tsx` / `PapersView.tsx`)**:
    - Group by **Series (Year)** in clean collapsible accordions (Save My Exams style) with one-click **Question Paper**, **Mark Scheme**, and **Examiner Report** buttons opening in the split-pane PDF viewer (`/viewer/`).

---

## 5. Explorer, Calculator & Mock Tracker (`explorer.tsx`, `predictor.tsx`, `mocks.tsx`)

- **Explorer (`/explorer/`)**:
  - Move filter controls (`Qualification`, `Board`, `Subject`, `Tier/Route`) into a sticky **top toolbar** with shareable URL state and a **CSV / Print-friendly Export** button for teachers and tutors.
- **Grade Calculator (`/predictor/`)**:
  - Support **paper-by-paper mark entry** alongside total mark entry, showing exact marks needed for the next grade boundary (`"4 marks from a Grade 8"`).
- **Mock Tracker (`/mocks/`)**:
  - Present as an **Academic Progress Ledger**: clean summary KPIs (Target vs. Current Grade, Average %, Trend), filterable table of logged mocks, and direct `"Practise weakest paper →"` links.

---

## 6. Phased Implementation Plan

1. **Phase 1 — Design Tokens & Chrome**: Update `src/styles.css` (palette, typography, `6px–8px` radii, flat academic cards/buttons) and simplify `SiteHeader.tsx` / `SiteFooter.tsx` (remove neon lime banner, add board badges & provenance footer).
2. **Phase 2 — Home & Directory**: Redesign `src/routes/index.tsx` and qualification hubs (`QualificationHub.tsx`, `ALevelHub.tsx`) into a search-first, board-organized academic directory.
3. **Phase 3 — Subject Workspace**: Refactor `gcse.$board.$subject.tsx` and `ALevelSubjectPage.tsx` into the 2-column sticky-rail layout; upgrade `BoundariesTable.tsx` with `%` toggle and YoY deltas.
4. **Phase 4 — Past Papers & Tracker Polish**: Group `PapersSection.tsx` / `PapersView.tsx` by series with inline PDF viewer links, and refine `explorer.tsx` & `mocks.tsx` with tabular academic styling and export options.
