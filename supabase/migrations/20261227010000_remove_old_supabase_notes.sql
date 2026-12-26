-- The revision notes now live as Markdown in the public Albin-Prince/gbe-notes
-- repo and the site loads them through /api/notes. The old note editor and its
-- Supabase rows are no longer used, so remove the migrated rows.
-- The table itself stays (empty) so existing foreign keys and policies remain valid.
DELETE FROM public.note_nodes;
