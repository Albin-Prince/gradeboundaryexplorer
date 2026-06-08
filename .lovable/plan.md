# Courses Feature

A new **Courses** entry in the sidebar. Admin builds the entire library; everyone can browse.

## What admins can build

```
Courses
└── Subject  (title + exam board, e.g. "GCSE Maths — AQA")
    └── Section  (admin adds as many as they want: "Past Papers", "Notes", "Videos"…)
        ├── kind = papers   → editable groups of buttons (links or uploaded files)
        └── kind = notes    → hierarchical tree (Unit › Topic › Section › Subsection) with rich-text + images
```

## Papers section (matches image 1)

```
[Title: AQA GCSE Maths Past Papers June 2024]
  [Subheading: Foundation]
    Paper 1: Non-Calc — [Past Paper] [Mark Scheme] [Sit Online]   ← each button editable: name + (URL or uploaded file)
    Paper 2: Calculator — …
  [Subheading: Higher]
    …
```

Admin can add/remove/reorder groups, subheadings, rows, and buttons. Each button stores either a URL or a file from the `page-assets` bucket. Visitors click → opens in new tab.

## Notes section (matches image 2)

Left tree of nodes (Unit › Topic › Section › Subsection), right panel renders the selected node's rich-text content (TipTap with headings, paragraphs, lists, images). Images upload to `page-assets`.

## Routes

- `/courses` — grid of subjects
- `/courses/$subject` — list of sections
- `/courses/$subject/$section` — papers view OR notes view
- `/admin/courses` — full CRUD: subjects, sections, papers tree, notes tree, rich-text editor

Sidebar gets a new **Courses** link (icon: BookOpen) above Pages.

## Technical

### Schema (one migration)

```
courses(id, slug, title, exam_board, sort_order, timestamps)
course_sections(id, course_id, title, kind enum['papers','notes'], sort_order)

paper_groups(id, section_id, title, sort_order)
paper_subgroups(id, group_id, title, sort_order)        -- "Foundation" / "Higher"
paper_rows(id, subgroup_id, title, sort_order)          -- "Paper 1: Non-Calc"
paper_buttons(id, row_id, label, url, storage_path, sort_order)  -- one of url/storage_path

note_nodes(id, section_id, parent_id, title, content html, sort_order)
```

RLS: public SELECT on all course tables; admin-only write via `has_role(auth.uid(),'admin')`. GRANTs for anon (read) + authenticated + service_role.

### Server fns (`src/lib/courses.functions.ts`)

Public: `listCourses`, `getCourse(slug)`, `getSection(courseSlug, sectionSlug)` returning the full nested tree with signed URLs for uploaded files.

Admin: `upsertCourse`, `deleteCourse`, `upsertSection`, `deleteSection`, `upsertPaperGroup/Subgroup/Row/Button` + deletes, `upsertNoteNode` + delete, `reorderCourses/Sections/...`.

### Components

- `src/components/courses/PapersView.tsx` — read-only render
- `src/components/courses/NotesView.tsx` — tree + content pane
- `src/components/courses/admin/CoursesAdmin.tsx` — CRUD UI with TipTap editor
- Routes: `src/routes/courses.tsx` (layout), `courses.index.tsx`, `courses.$slug.tsx`, `courses.$slug.$section.tsx`, `admin.courses.tsx`

### Deps

Add `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-image`, `@tiptap/extension-link`.

## What I will NOT touch

- Existing Pages system, Explorer, Predictor, Mocks, Admin dashboard analytics — all untouched. Courses is additive.

Ready to build on your go-ahead.
