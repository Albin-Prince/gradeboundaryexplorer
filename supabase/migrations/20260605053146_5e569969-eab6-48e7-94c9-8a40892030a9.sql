
CREATE POLICY "page-assets admin upload" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'page-assets' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "page-assets admin update" ON storage.objects
FOR UPDATE TO authenticated
USING (bucket_id = 'page-assets' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "page-assets admin delete" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'page-assets' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "page-assets public read" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'page-assets');
