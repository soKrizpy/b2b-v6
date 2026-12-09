-- Store the five tutor ratings and positive tutor note separately from lesson competencies.
ALTER TABLE public.stage3_test_session_reports
  ADD COLUMN IF NOT EXISTS evaluation jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS tutor_note text NOT NULL DEFAULT '';

COMMENT ON COLUMN public.stage3_test_session_reports.evaluation IS
  'Five 1-5 star ratings: participation, problem_solving, understanding, creativity, independence.';
COMMENT ON COLUMN public.stage3_test_session_reports.tutor_note IS
  'Positive, evidence-based tutor note shown in the student Parent Hub.';
