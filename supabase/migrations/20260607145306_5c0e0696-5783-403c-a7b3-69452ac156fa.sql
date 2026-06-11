
-- 1. Owner role via DB (replace hardcoded email check)
CREATE TABLE IF NOT EXISTS public.app_owners (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.app_owners TO authenticated;
GRANT ALL ON public.app_owners TO service_role;

ALTER TABLE public.app_owners ENABLE ROW LEVEL SECURITY;

-- Owners can see their own row; no one can write via API (service_role only)
CREATE POLICY "owners read self" ON public.app_owners
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

-- Security-definer lookup
CREATE OR REPLACE FUNCTION public.is_owner(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.app_owners WHERE user_id = _user_id)
$$;

-- Lock down EXECUTE: only authenticated needs it for server fn checks
REVOKE ALL ON FUNCTION public.is_owner(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_owner(uuid) TO authenticated, service_role;

-- 2. Tighten existing SECURITY DEFINER functions
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated, service_role;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
-- handle_new_user is invoked by a trigger as table owner; no API role needs EXECUTE

-- 3. Seed owner row for the designated account if it exists
INSERT INTO public.app_owners (user_id)
SELECT id FROM auth.users WHERE lower(email) = 'albinprinceashok@gmail.com'
ON CONFLICT (user_id) DO NOTHING;

-- 4. Remove public read policy on page-assets storage bucket
DROP POLICY IF EXISTS "page-assets public read" ON storage.objects;
