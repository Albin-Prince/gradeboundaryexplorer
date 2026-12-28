-- Add the OCR GCSE Ancient History course so it has a public course page
-- and Study Notes section. Notes live at gcse/ocr/ancient-history/ (~/notes repo path gcse/ocr/ancient-history).

INSERT INTO public.courses (slug, title, exam_board, qualification, sort_order, notes_repo_path)
VALUES ('ocr-ancient-history', 'OCR GCSE Ancient History', 'OCR', 'GCSE', 128, 'gcse/ocr/ancient-history')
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
WHERE c.slug = 'ocr-ancient-history'
ON CONFLICT (course_id, slug) DO UPDATE
SET title = EXCLUDED.title,
    kind = EXCLUDED.kind,
    sort_order = EXCLUDED.sort_order,
    classification = EXCLUDED.classification,
    updated_at = now();
