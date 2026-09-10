-- Performance indexes for the public course/resource hierarchy.
-- These foreign-key indexes keep nested reads fast as the resource library grows.
CREATE INDEX IF NOT EXISTS course_sections_course_id_sort_idx
  ON public.course_sections (course_id, sort_order, title);

CREATE INDEX IF NOT EXISTS paper_groups_section_id_sort_idx
  ON public.paper_groups (section_id, sort_order, title);

CREATE INDEX IF NOT EXISTS paper_subgroups_group_id_sort_idx
  ON public.paper_subgroups (group_id, sort_order, title);

CREATE INDEX IF NOT EXISTS paper_rows_subgroup_id_sort_idx
  ON public.paper_rows (subgroup_id, sort_order, title);

CREATE INDEX IF NOT EXISTS paper_buttons_row_id_sort_idx
  ON public.paper_buttons (row_id, sort_order, label);

CREATE INDEX IF NOT EXISTS courses_qualification_board_sort_idx
  ON public.courses (qualification, exam_board, sort_order, title);

CREATE INDEX IF NOT EXISTS pages_placement_sort_idx
  ON public.pages (placement, footer_column, sort_order, created_at DESC);
