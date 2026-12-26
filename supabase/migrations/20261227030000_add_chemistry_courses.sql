-- Add GCSE Chemistry courses for AQA, Edexcel, OCR Gateway A and OCR Twenty
-- First Century B so each notes repository path has a public course page and
-- Study Notes section. The OCR B course lives at /courses/ocr-b-chemistry/ and
-- reads notes from gcse/ocr-b/chemistry/.

INSERT INTO public.courses (slug, title, exam_board, qualification, sort_order, notes_repo_path)
VALUES
  ('chemistry', 'AQA GCSE Chemistry', 'AQA', 'GCSE', 3, 'gcse/aqa/chemistry'),
  ('edexcel-chemistry', 'Edexcel GCSE Chemistry', 'Edexcel', 'GCSE', 4, 'gcse/edexcel/chemistry'),
  ('ocr-chemistry', 'OCR GCSE Chemistry A (Gateway)', 'OCR', 'GCSE', 5, 'gcse/ocr/chemistry'),
  ('ocr-b-chemistry', 'OCR GCSE Chemistry B (Twenty First Century)', 'OCR', 'GCSE', 6, 'gcse/ocr-b/chemistry')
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
WHERE c.slug IN ('chemistry', 'edexcel-chemistry', 'ocr-chemistry', 'ocr-b-chemistry')
ON CONFLICT (course_id, slug) DO UPDATE
SET title = EXCLUDED.title,
    kind = EXCLUDED.kind,
    sort_order = EXCLUDED.sort_order,
    classification = EXCLUDED.classification,
    updated_at = now();
