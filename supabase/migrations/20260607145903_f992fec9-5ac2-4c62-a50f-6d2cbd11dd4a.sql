
-- 1. Page placement fields
ALTER TABLE public.pages
  ADD COLUMN IF NOT EXISTS placement text NOT NULL DEFAULT 'footer',
  ADD COLUMN IF NOT EXISTS footer_column text,
  ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0;

ALTER TABLE public.pages
  DROP CONSTRAINT IF EXISTS pages_placement_check;
ALTER TABLE public.pages
  ADD CONSTRAINT pages_placement_check CHECK (placement IN ('sidebar','footer'));

-- 2. Page visits tracker
CREATE TABLE IF NOT EXISTS public.page_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  user_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS page_visits_created_at_idx ON public.page_visits (created_at DESC);

GRANT INSERT ON public.page_visits TO anon, authenticated;
GRANT SELECT ON public.page_visits TO authenticated;
GRANT ALL ON public.page_visits TO service_role;

ALTER TABLE public.page_visits ENABLE ROW LEVEL SECURITY;

-- Anyone can record a visit (no row-leak risk: insert only)
CREATE POLICY "visits insert any" ON public.page_visits
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Only admins can read aggregated visits
CREATE POLICY "visits admin read" ON public.page_visits
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
