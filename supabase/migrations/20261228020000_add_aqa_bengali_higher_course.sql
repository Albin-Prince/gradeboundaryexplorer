-- Add the AQA GCSE Bengali (Higher) course so it has a public course page
-- and Study Notes section. Notes live at gcse/aqa/bengali-higher/ (~/notes repo path gcse/aqa/bengali-higher).

INSERT INTO public.courses (slug, title, exam_board, qualification, sort_order, notes_repo_path)
VALUES ('aqa-bengali-higher', 'AQA GCSE Bengali (Higher)', 'AQA', 'GCSE', 83, 'gcse/aqa/bengali-higher')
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
WHERE c.slug = 'aqa-bengali-higher'
ON CONFLICT (course_id, slug) DO UPDATE
SET title = EXCLUDED.title,
    kind = EXCLUDED.kind,
    sort_order = EXCLUDED.sort_order,
    classification = EXCLUDED.classification,
    updated_at = now();
