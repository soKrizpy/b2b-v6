-- Keep the operational Quiz progress reset trigger in migration history.
-- The shared project already had this trigger; this migration makes fresh CI databases
-- and future environments reproduce the same atomic behavior.
create or replace function public.lesson_engine_reset_stale_quiz_progress()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog
as $function$
declare
  v_student_id uuid;
begin
  if (old.lesson_content -> 'quiz') is not distinct from (new.lesson_content -> 'quiz') then
    return new;
  end if;

  -- Serialize the content edit with the per-student/topic Quiz feedback RPCs.
  for v_student_id in
    select distinct p.student_id
    from public.lesson_engine_topic_quiz_feedback_progress p
    where p.topic_id = new.id and p.completed_at is null
    order by p.student_id
  loop
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended(v_student_id::text || ':' || new.id::text, 0)
    );
  end loop;

  update public.lesson_engine_topic_quiz_feedback_progress
  set current_question_index = 0,
      answers = '[]'::jsonb,
      last_feedback_question_index = null,
      last_feedback = null,
      updated_at = pg_catalog.now()
  where topic_id = new.id
    and completed_at is null;

  return new;
end;
$function$;

revoke all on function public.lesson_engine_reset_stale_quiz_progress()
  from public, anon, authenticated;

drop trigger if exists lesson_engine_reset_stale_quiz_progress on public.topics;
create trigger lesson_engine_reset_stale_quiz_progress
before update of lesson_content on public.topics
for each row
when ((old.lesson_content -> 'quiz') is distinct from (new.lesson_content -> 'quiz'))
execute function public.lesson_engine_reset_stale_quiz_progress();
