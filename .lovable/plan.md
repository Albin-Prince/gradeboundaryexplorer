# Grade Boundary Explorer — Major Upgrade

## 1. Enable Lovable Cloud
Turn on Cloud so admin updates sync across devices and students can log in.

## 2. Database schema (migration)
- `profiles` — id (FK auth.users), email, display_name
- `user_roles` + `app_role` enum (`admin`, `student`) + `has_role()` security definer
- `pages` — id, slug (unique), title, text, created_by, created_at, updated_at
- `page_files` — id, page_id, name, mime, storage_path, is_image, sort
- `pinned_subjects` — id, user_id, qual, board, subject, tier (unique per user)
- `mock_scores` — id, user_id, qual, board, subject, tier, mock_label, mock_color, date, marks (jsonb: `{overall: 80, paper1: 40, paper2: 40}`), max_marks (jsonb)
- Storage bucket `page-assets` (public) for admin photos/files
- RLS: pages readable by all, writable by admins; mock_scores + pinned_subjects owner-only; profiles owner-read

## 3. Parse paper-by-paper data
Re-run a Python script over `/dev-server/csv-source/*.csv` to extract the per-paper sections at the bottom of each CSV. Output `src/data/explorer.json` extended so each subject/tier has `papers: { "Paper 1": { max_mark, years: {...} }, "Paper 2": {...} }` alongside the existing overall.

## 4. Auth
- `/auth` route — email+password sign-up / sign-in via Lovable Cloud
- Root `onAuthStateChange` listener invalidates router on sign-in/out
- `_authenticated/` layout (client-only gate, `ssr:false`) for student pages
- Promote first admin: hard-code `Admin / Admin@123` → on first sign-in seed a row in `user_roles` with `admin`. Existing `/admin` login screen stays as a shortcut that signs into Cloud with that account.

## 5. Admin (cloud-backed)
Rewrite `/admin`:
- Sign in with the admin account → checks `has_role(user, 'admin')`
- CRUD `pages` table via server functions (`pages.functions.ts`)
- Upload images/files to `page-assets` bucket; store metadata in `page_files`
- Public `/p/$slug` reads from DB so every visitor sees latest content

## 6. Mock Grade Predictor (`/predictor`)
- Pick board/subject/tier → enter raw mark → bar chart showing what grade that mark earned each year 2019–2025 plus the predicted 2026 grade
- Uses existing `gradeForMark` logic against `explorer.json`

## 7. Subject explorer enhancements (existing `/`)
- New "Paper" selector after Tier: Overall / Paper 1 / Paper 2 / etc.
- Checkbox row "Show % of max mark" — toggles raw marks vs percentages in the historical table

## 8. Student mock tracker (`/_authenticated/mocks`)
- Pin subjects (writes `pinned_subjects`)
- Add mock score form: pick pinned subject + paper, choose mock label (Mock 1 / Mock 2 / ...) + color, enter marks (overall, paper 1, paper 2…)
- Progress line chart per subject: x = date, y = % of max, one colored line per mock label
- Comparison vs grade boundaries shown alongside

## 9. Dark mode
Add a theme toggle in the sidebar header. CSS variables in `src/styles.css` already drive theming — add a `[data-theme="dark"]` block + a `ThemeToggle` component that flips `document.documentElement.dataset.theme` and persists to `localStorage`.

## 10. Charts
Use Recharts (already in project) for the predictor bar chart and mock progress line chart so they render reliably.

---

## Technical notes
- Server fns under `src/lib/*.functions.ts`; admin client `client.server` only inside `.handler()` via `await import()`.
- `attachSupabaseAuth` middleware (verify it's wired in `src/start.ts`).
- Migrations create tables + GRANTs + RLS in same file.
- Storage bucket created via `supabase--storage_create_bucket`.
- Existing `src/lib/pages-store.ts` removed; replaced by server-fn calls. Old localStorage pages won't migrate (one-time loss — admin re-enters them).

---

## Out of scope for this round
- Password reset flow (can add later)
- Sharing mocks between students
- Editing existing mock entries (delete + re-add for v1)

Shall I proceed?