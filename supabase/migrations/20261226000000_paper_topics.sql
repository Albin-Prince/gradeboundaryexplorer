-- Admin topic tags for paper rows and (where question data exists) individual
-- questions. Public reads show the tags; only admins can write. The seeded
-- specification topics live in src/data/topic-seeds.json and are merged with
-- these overrides at read time.

CREATE TABLE IF NOT EXISTS public.paper_topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  qual TEXT NOT NULL CHECK (qual IN ('GCSE', 'A-Level')),
  board TEXT NOT NULL CHECK (char_length(board) BETWEEN 1 AND 40),
  subject TEXT NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 200),
  tier TEXT NOT NULL DEFAULT '' CHECK (char_length(tier) <= 80),
  series_id TEXT NOT NULL DEFAULT '' CHECK (char_length(series_id) <= 80),
  paper_code TEXT NOT NULL CHECK (char_length(paper_code) BETWEEN 1 AND 200),
  question TEXT NOT NULL DEFAULT '' CHECK (char_length(question) <= 40),
  topic TEXT NOT NULL CHECK (char_length(topic) BETWEEN 1 AND 500),
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT paper_topics_row_key UNIQUE (qual, board, subject, tier, series_id, paper_code, question)
);

CREATE INDEX IF NOT EXISTS paper_topics_subject_idx
  ON public.paper_topics (qual, board, subject);

ALTER TABLE public.paper_topics ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.paper_topics TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.paper_topics TO authenticated;
GRANT ALL ON public.paper_topics TO service_role;

DROP POLICY IF EXISTS "paper_topics public read" ON public.paper_topics;
CREATE POLICY "paper_topics public read" ON public.paper_topics
  FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "paper_topics admin write" ON public.paper_topics;
CREATE POLICY "paper_topics admin write" ON public.paper_topics
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE OR REPLACE FUNCTION public.touch_paper_topics_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS paper_topics_touch_updated_at ON public.paper_topics;
CREATE TRIGGER paper_topics_touch_updated_at
  BEFORE UPDATE ON public.paper_topics
  FOR EACH ROW EXECUTE FUNCTION public.touch_paper_topics_updated_at();
