-- Add Edexcel and OCR GCSE Physics courses so the notes for all three boards
-- have their own course pages, notes repo path and static topic list.
-- The existing 'physics' course stays as the AQA GCSE Physics course at
-- /courses/physics/study-notes/.

UPDATE public.courses
SET title = 'AQA GCSE Physics',
    notes_repo_path = 'gcse/aqa/physics',
    updated_at = now()
WHERE slug = 'physics';

INSERT INTO public.courses (slug, title, exam_board, qualification, sort_order, notes_repo_path)
VALUES
  ('edexcel-physics', 'Edexcel GCSE Physics', 'Edexcel', 'GCSE', 1, 'gcse/edexcel/physics'),
  ('ocr-physics', 'OCR GCSE Physics', 'OCR', 'GCSE', 2, 'gcse/ocr/physics')
ON CONFLICT (slug) DO UPDATE
SET title = EXCLUDED.title,
    exam_board = EXCLUDED.exam_board,
    qualification = EXCLUDED.qualification,
    notes_repo_path = EXCLUDED.notes_repo_path,
    updated_at = now();

INSERT INTO public.course_sections (course_id, slug, title, kind, sort_order, classification)
SELECT c.id, 'study-notes', 'Study Notes', 'notes', 0, ''
FROM public.courses c
WHERE c.slug IN ('edexcel-physics', 'ocr-physics')
ON CONFLICT (course_id, slug) DO UPDATE
SET title = EXCLUDED.title,
    kind = EXCLUDED.kind,
    classification = EXCLUDED.classification,
    updated_at = now();
