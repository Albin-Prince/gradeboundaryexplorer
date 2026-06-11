# Fix Courses feature

I went through the Courses code end-to-end and found these real bugs that match "doesn't function properly". I'll fix them all in one pass.

## Bugs to fix

1. **Notes editor loses focus / cursor jumps while typing.**
   `RichTextEditor` has a `useEffect` that calls `editor.commands.setContent(value)` every time `value` changes. Since the parent's `onChange` updates `value` on every keystroke, the editor resets itself on every character, so the caret keeps jumping back. Fix: only call `setContent` when `value` differs *and* the change came from outside (e.g. switching nodes), by comparing against the editor's current HTML and gating on a ref that ignores our own `onUpdate` emissions.

2. **Switching between notes shows the previous note's content for a flash / mixes content.**
   Same root cause as #1 — the keyed remount (`key={selected.id}`) saves us partially, but the effect still races. Fixed by the same change.

3. **"Save" button on a note never lights up "Saved" reliably and there's no autosave.**
   Add a debounced autosave (1.5s after last keystroke) inside `NodeEditor`, plus keep the manual Save button. Show "Saving…" / "Saved" / "Unsaved" state.

4. **Paper button upload silently fails for brand-new buttons.**
   In `ButtonEditor.upload()` we call `upBtn` with the local `label` state, but if the user hasn't typed anything since opening edit mode, `label` is the placeholder value and the row's previous `url` is wiped to `null` even when the user only meant to attach a file. Fix: preserve existing `url` when uploading unless the user explicitly cleared it, and require a non-empty label before upload.

5. **Paper button file upload has no size/type guard.** Add a 25 MB limit and surface storage errors as toasts instead of `alert()`.

6. **Admin server functions accept unvalidated input.**
   `makeUpsert` / `makeDelete` pass `data` straight to Supabase with no Zod schema. Replace the generic helpers with per-table validators (`paper_groups`, `paper_subgroups`, `paper_rows`, `paper_buttons`) that whitelist fields, enforce string lengths, UUIDs, and `sort_order` bounds. Same for `upsertNoteNode` content length (already capped, leave as-is).

7. **Courses index / course / section pages don't render inside the app shell.**
   `src/routes/courses.tsx` returns a bare `<Outlet />`, so the sidebar disappears on `/courses*`. Check whether the shell lives in `__root.tsx` (then no change needed) or in a layout — if the latter, wrap Courses routes the same way other pages are wrapped. (I'll confirm during the edit and only change it if the shell is actually missing.)

8. **Dead import** of `signFilePath` in `admin.courses.tsx` — remove it.

## Files I'll touch

- `src/components/courses/RichTextEditor.tsx` — fix the setContent loop.
- `src/routes/admin.courses.tsx` — autosave for notes, fix button upload, drop dead import, tighten upload UX.
- `src/lib/courses.functions.ts` — replace `makeUpsert`/`makeDelete` with validated per-table server fns.
- `src/routes/courses.tsx` — only if the app shell is missing.

## What I will NOT change

- Database schema, RLS, storage bucket config.
- The PapersView / NotesView read components (they already render correctly once the data layer is fixed).
- Anything outside Courses.

Say go and I'll apply these fixes.
