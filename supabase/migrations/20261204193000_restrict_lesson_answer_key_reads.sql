-- Restrict direct authenticated reads of lesson content and quiz answer keys.
-- v2 reads these sensitive fields through the server-side Supabase Admin client;
-- service_role access remains unchanged. RLS policies are not modified.
--
-- Rollback (only if a verified legacy client requires direct reads):
-- GRANT SELECT ON TABLE public.topics, public.quiz_questions TO authenticated;
--
-- Keep all non-sensitive columns readable by authenticated clients.

REVOKE SELECT ON TABLE public.topics FROM authenticated;
GRANT SELECT (
  id,
  module_id,
  title,
  description,
  order_index,
  created_at,
  project_link,
  topic_link,
  engine_topic_id,
  status,
  published_at
) ON TABLE public.topics TO authenticated;

REVOKE SELECT ON TABLE public.quiz_questions FROM authenticated;
GRANT SELECT (
  id,
  quiz_id,
  question_text,
  option_a,
  option_b,
  option_c,
  option_d,
  created_at,
  source
) ON TABLE public.quiz_questions TO authenticated;
