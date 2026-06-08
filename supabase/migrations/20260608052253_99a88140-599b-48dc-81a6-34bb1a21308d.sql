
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
