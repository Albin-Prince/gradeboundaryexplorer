-- Each course can point at a folder in the public Albin-Prince/gbe-notes repo.
-- The site reads <notes_repo_path>/manifest.json to list topics and notes.
ALTER TABLE public.courses
  ADD COLUMN IF NOT EXISTS notes_repo_path TEXT NOT NULL DEFAULT '';

COMMENT ON COLUMN public.courses.notes_repo_path IS
  'Path inside Albin-Prince/gbe-notes for this course notes, e.g. gcse/aqa/physics';

UPDATE public.courses
SET notes_repo_path = 'gcse/aqa/physics'
WHERE slug = 'physics'
  AND (notes_repo_path IS NULL OR notes_repo_path = '');
