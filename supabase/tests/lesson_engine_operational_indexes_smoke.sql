do $$
declare
  v_missing text[];
begin
  select array_agg(expected.name)
  into v_missing
  from (values
    ('lesson_engine_project_reviews_meeting_idx'),
    ('lesson_engine_project_reviews_reviewer_idx'),
    ('lesson_engine_project_reviews_topic_idx'),
    ('lesson_engine_project_submissions_topic_idx'),
    ('lesson_engine_quiz_attempts_topic_idx'),
    ('lesson_engine_quiz_feedback_topic_idx'),
    ('lesson_engine_release_released_by_idx'),
    ('lesson_engine_release_topic_idx'),
    ('lesson_engine_topic_submissions_topic_idx'),
    ('lesson_engine_stage_progress_topic_idx')
  ) as expected(name)
  left join pg_class c on c.relname = expected.name
  left join pg_namespace n on n.oid = c.relnamespace and n.nspname = 'public'
  where c.oid is null or n.oid is null;

  if v_missing is not null then
    raise exception 'Missing operational Lesson Engine indexes: %', v_missing;
  end if;
end;
$$;
