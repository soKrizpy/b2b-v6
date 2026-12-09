-- Harden the isolated Stage 3 test trigger function search path.
alter function public.stage3_test_reject_quiz_history_mutation()
  set search_path = pg_catalog, public;
