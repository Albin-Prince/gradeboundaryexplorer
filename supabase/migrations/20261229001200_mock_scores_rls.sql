-- Keep mock tracker rows private to their owner. This restates the existing
-- hardening policies so a fresh database or a drifted project always has the
-- same least-privilege rules: only authenticated owners can read/write their
-- own rows, suspended accounts cannot write, and anon has no table privileges.

ALTER TABLE public.mock_scores ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.mock_scores FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.mock_scores TO authenticated;
GRANT ALL ON public.mock_scores TO service_role;

DROP POLICY IF EXISTS "mocks self read" ON public.mock_scores;
CREATE POLICY "mocks self read" ON public.mock_scores
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS "mocks self" ON public.mock_scores;
CREATE POLICY "mocks self" ON public.mock_scores
  FOR ALL TO authenticated
  USING (user_id = auth.uid() AND NOT public.is_suspended(auth.uid()))
  WITH CHECK (user_id = auth.uid() AND NOT public.is_suspended(auth.uid()));
