
-- Enum for roles
CREATE TYPE public.app_role AS ENUM ('admin', 'student');

-- Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  display_name TEXT,
  suspended_until TIMESTAMPTZ,
  terms_accepted_at TIMESTAMPTZ,
  terms_version TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "profiles self read" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "profiles self update" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);
CREATE POLICY "profiles self insert" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.is_suspended(user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = user_id
      AND suspended_until IS NOT NULL
      AND suspended_until > now()
  );
$$;

-- User roles
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "roles self read" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email,'@',1)))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END; $$;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Pages
CREATE TABLE public.pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  text TEXT NOT NULL DEFAULT '',
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.pages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pages TO authenticated;
GRANT ALL ON public.pages TO service_role;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pages public read" ON public.pages FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "pages admin write" ON public.pages FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Page files
CREATE TABLE public.page_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id UUID NOT NULL REFERENCES public.pages(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  mime TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  is_image BOOLEAN NOT NULL DEFAULT false,
  sort INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.page_files TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.page_files TO authenticated;
GRANT ALL ON public.page_files TO service_role;
ALTER TABLE public.page_files ENABLE ROW LEVEL SECURITY;
CREATE POLICY "page_files public read" ON public.page_files FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "page_files admin write" ON public.page_files FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Pinned subjects
CREATE TABLE public.pinned_subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  qual TEXT NOT NULL,
  board TEXT NOT NULL,
  subject TEXT NOT NULL,
  tier TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, qual, board, subject, tier)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pinned_subjects TO authenticated;
GRANT ALL ON public.pinned_subjects TO service_role;
ALTER TABLE public.pinned_subjects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pinned self read" ON public.pinned_subjects FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "pinned self" ON public.pinned_subjects FOR ALL TO authenticated USING (user_id = auth.uid() AND NOT public.is_suspended(auth.uid())) WITH CHECK (user_id = auth.uid() AND NOT public.is_suspended(auth.uid()));

-- Mock scores
CREATE TABLE public.mock_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  qual TEXT NOT NULL,
  board TEXT NOT NULL,
  subject TEXT NOT NULL,
  tier TEXT NOT NULL,
  mock_label TEXT NOT NULL,
  mock_color TEXT NOT NULL DEFAULT '#3b82f6',
  mock_date DATE NOT NULL DEFAULT CURRENT_DATE,
  marks JSONB NOT NULL DEFAULT '{}'::jsonb,
  max_marks JSONB NOT NULL DEFAULT '{}'::jsonb,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.mock_scores TO authenticated;
GRANT ALL ON public.mock_scores TO service_role;
ALTER TABLE public.mock_scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "mocks self read" ON public.mock_scores FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "mocks self" ON public.mock_scores FOR ALL TO authenticated USING (user_id = auth.uid() AND NOT public.is_suspended(auth.uid())) WITH CHECK (user_id = auth.uid() AND NOT public.is_suspended(auth.uid()));

REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, public;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO service_role;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, anon;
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

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$
LANGUAGE plpgsql SET search_path = public;

CREATE TABLE public.courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  exam_board text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.courses TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.courses TO authenticated;
GRANT ALL ON public.courses TO service_role;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "courses public read" ON public.courses FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "courses admin write" ON public.courses FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin'::app_role)) WITH CHECK (has_role(auth.uid(),'admin'::app_role));

CREATE TABLE public.course_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  slug text NOT NULL,
  title text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('papers','notes')),
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (course_id, slug)
);
GRANT SELECT ON public.course_sections TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.course_sections TO authenticated;
GRANT ALL ON public.course_sections TO service_role;
ALTER TABLE public.course_sections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sections public read" ON public.course_sections FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "sections admin write" ON public.course_sections FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin'::app_role)) WITH CHECK (has_role(auth.uid(),'admin'::app_role));

CREATE TABLE public.paper_groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id uuid NOT NULL REFERENCES public.course_sections(id) ON DELETE CASCADE,
  title text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.paper_groups TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.paper_groups TO authenticated;
GRANT ALL ON public.paper_groups TO service_role;
ALTER TABLE public.paper_groups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pgroups public read" ON public.paper_groups FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "pgroups admin write" ON public.paper_groups FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin'::app_role)) WITH CHECK (has_role(auth.uid(),'admin'::app_role));

CREATE TABLE public.paper_subgroups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid NOT NULL REFERENCES public.paper_groups(id) ON DELETE CASCADE,
  title text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.paper_subgroups TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.paper_subgroups TO authenticated;
GRANT ALL ON public.paper_subgroups TO service_role;
ALTER TABLE public.paper_subgroups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "psubgroups public read" ON public.paper_subgroups FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "psubgroups admin write" ON public.paper_subgroups FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin'::app_role)) WITH CHECK (has_role(auth.uid(),'admin'::app_role));

CREATE TABLE public.paper_rows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subgroup_id uuid NOT NULL REFERENCES public.paper_subgroups(id) ON DELETE CASCADE,
  title text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.paper_rows TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.paper_rows TO authenticated;
GRANT ALL ON public.paper_rows TO service_role;
ALTER TABLE public.paper_rows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "prows public read" ON public.paper_rows FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "prows admin write" ON public.paper_rows FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin'::app_role)) WITH CHECK (has_role(auth.uid(),'admin'::app_role));

CREATE TABLE public.paper_buttons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  row_id uuid NOT NULL REFERENCES public.paper_rows(id) ON DELETE CASCADE,
  label text NOT NULL,
  url text,
  storage_path text,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.paper_buttons TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.paper_buttons TO authenticated;
GRANT ALL ON public.paper_buttons TO service_role;
ALTER TABLE public.paper_buttons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pbuttons public read" ON public.paper_buttons FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "pbuttons admin write" ON public.paper_buttons FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin'::app_role)) WITH CHECK (has_role(auth.uid(),'admin'::app_role));

CREATE TABLE public.note_nodes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id uuid NOT NULL REFERENCES public.course_sections(id) ON DELETE CASCADE,
  parent_id uuid REFERENCES public.note_nodes(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0,
  source_url TEXT,
  source_type TEXT,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX note_nodes_section_idx ON public.note_nodes(section_id);
CREATE INDEX note_nodes_parent_idx ON public.note_nodes(parent_id);
GRANT SELECT ON public.note_nodes TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.note_nodes TO authenticated;
GRANT ALL ON public.note_nodes TO service_role;
ALTER TABLE public.note_nodes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "notes public read" ON public.note_nodes FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "notes admin write" ON public.note_nodes FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin'::app_role)) WITH CHECK (has_role(auth.uid(),'admin'::app_role));

CREATE TRIGGER courses_updated_at BEFORE UPDATE ON public.courses FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER sections_updated_at BEFORE UPDATE ON public.course_sections FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER notes_updated_at BEFORE UPDATE ON public.note_nodes FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
-- Add suspended_until column to profiles
-- NULL = not suspended, future date = suspended until, past date = auto-reactivated
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS suspended_until TIMESTAMPTZ;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS terms_accepted_at TIMESTAMPTZ;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS terms_version TEXT;

GRANT SELECT(suspended_until) ON public.profiles TO authenticated;
GRANT UPDATE(suspended_until) ON public.profiles TO service_role;

-- Users may edit only their display name; a table-level UPDATE grant would let
-- them clear their own suspension.
REVOKE UPDATE ON public.profiles FROM authenticated;
GRANT UPDATE (display_name) ON public.profiles TO authenticated;

-- Function to check if a user is currently suspended (for use in RLS if needed)
CREATE OR REPLACE FUNCTION public.is_suspended(user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = user_id
      AND suspended_until IS NOT NULL
      AND suspended_until > now()
  );
$$;