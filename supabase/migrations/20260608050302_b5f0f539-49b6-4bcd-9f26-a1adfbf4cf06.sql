-- Tighten page_visits insert policy to prevent user_id spoofing
DROP POLICY IF EXISTS "visits insert any" ON public.page_visits;
CREATE POLICY "visits insert any"
  ON public.page_visits
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (user_id IS NULL OR user_id = auth.uid());

-- Add explicit admin-only SELECT policy on page-assets storage bucket.
-- Signed URLs are minted via the service role and remain unaffected.
DROP POLICY IF EXISTS "page-assets admin read" ON storage.objects;
CREATE POLICY "page-assets admin read"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (bucket_id = 'page-assets' AND public.has_role(auth.uid(), 'admin'::public.app_role));
