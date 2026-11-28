-- Account hardening: terms acceptance, least-privilege profile updates, and
-- RLS that stops suspended accounts writing tracker data even with a valid JWT.

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS terms_accepted_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS terms_version TEXT;

-- Profiles are user-editable for display_name only. In particular a user must
-- not be able to clear their own suspended_until value.
REVOKE UPDATE ON public.profiles FROM authenticated;
GRANT UPDATE (display_name) ON public.profiles TO authenticated;

-- Existing rows are unaffected. The service role keeps full access for admin
-- actions and for recording terms acceptance server-side.

DROP POLICY IF EXISTS "pinned self read" ON public.pinned_subjects;
CREATE POLICY "pinned self read" ON public.pinned_subjects
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS "pinned self" ON public.pinned_subjects;
CREATE POLICY "pinned self" ON public.pinned_subjects
  FOR ALL TO authenticated
  USING (user_id = auth.uid() AND NOT public.is_suspended(auth.uid()))
  WITH CHECK (user_id = auth.uid() AND NOT public.is_suspended(auth.uid()));

DROP POLICY IF EXISTS "mocks self read" ON public.mock_scores;
CREATE POLICY "mocks self read" ON public.mock_scores
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS "mocks self" ON public.mock_scores;
CREATE POLICY "mocks self" ON public.mock_scores
  FOR ALL TO authenticated
  USING (user_id = auth.uid() AND NOT public.is_suspended(auth.uid()))
  WITH CHECK (user_id = auth.uid() AND NOT public.is_suspended(auth.uid()));
