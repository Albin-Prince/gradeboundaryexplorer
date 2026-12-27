-- Add the Edexcel GCSE Statistics course so it has a public course page
-- and Study Notes section. Notes live at gcse/edexcel/statistics/.

INSERT INTO public.courses (slug, title, exam_board, qualification, sort_order, notes_repo_path)
VALUES ('edexcel-statistics', 'Edexcel GCSE Statistics', 'Edexcel', 'GCSE', 80, 'gcse/edexcel/statistics')
ON CONFLICT (slug) DO UPDATE
SET title = EXCLUDED.title,
    exam_board = EXCLUDED.exam_board,
    qualification = EXCLUDED.qualification,
    sort_order = EXCLUDED.sort_order,
    notes_repo_path = EXCLUDED.notes_repo_path,
    updated_at = now();

INSERT INTO public.course_sections (course_id, slug, title, kind, sort_order, classification)
SELECT c.id, 'study-notes', 'Study Notes', 'notes', 0, ''
FROM public.courses c
WHERE c.slug = 'edexcel-statistics'
ON CONFLICT (course_id, slug) DO UPDATE
SET title = EXCLUDED.title,
    kind = EXCLUDED.kind,
    sort_order = EXCLUDED.sort_order,
    classification = EXCLUDED.classification,
    updated_at = now();
