-- Add source_url and source_type to note_nodes for Google Docs integration
ALTER TABLE public.note_nodes
  ADD COLUMN IF NOT EXISTS source_url TEXT,
  ADD COLUMN IF NOT EXISTS source_type TEXT;

-- Add constraint for valid source_type values
ALTER TABLE public.note_nodes
  DROP CONSTRAINT IF EXISTS note_nodes_source_type_check;
ALTER TABLE public.note_nodes
  ADD CONSTRAINT note_nodes_source_type_check CHECK (source_type IS NULL OR source_type IN ('google_doc'));

-- Grant permissions
GRANT SELECT(source_url, source_type) ON public.note_nodes TO anon, authenticated;
GRANT UPDATE(source_url, source_type) ON public.note_nodes TO authenticated;
GRANT ALL(source_url, source_type) ON public.note_nodes TO service_role;
