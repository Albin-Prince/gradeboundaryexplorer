ALTER TABLE public.note_nodes
  ADD COLUMN IF NOT EXISTS gdrive_file_id TEXT;

GRANT SELECT(gdrive_file_id) ON public.note_nodes TO anon, authenticated;
GRANT UPDATE(gdrive_file_id) ON public.note_nodes TO authenticated;
GRANT ALL(gdrive_file_id) ON public.note_nodes TO service_role;
