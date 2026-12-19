do $$
declare
  v_rls boolean;
  v_constraint_count integer;
begin
  if to_regclass('public.lesson_engine_student_topic_reflections') is null then
    raise exception 'Student topic reflections table is missing';
  end if;
  select relrowsecurity into v_rls from pg_class
  where oid='public.lesson_engine_student_topic_reflections'::regclass;
  if v_rls is distinct from true then raise exception 'Student topic reflections RLS is not enabled'; end if;

  select count(*) into v_constraint_count from pg_constraint
  where conrelid='public.lesson_engine_student_topic_reflections'::regclass
    and conname in (
      'lesson_engine_reflections_learned_length_check',
      'lesson_engine_reflections_favorite_length_check',
      'lesson_engine_reflections_difficult_length_check'
    );
  if v_constraint_count <> 3 then raise exception 'Student topic reflection length constraints are missing'; end if;

  if has_table_privilege('anon','public.lesson_engine_student_topic_reflections','select')
     or has_table_privilege('anon','public.lesson_engine_student_topic_reflections','insert')
     or has_table_privilege('anon','public.lesson_engine_student_topic_reflections','update')
     or has_table_privilege('authenticated','public.lesson_engine_student_topic_reflections','select')
     or has_table_privilege('authenticated','public.lesson_engine_student_topic_reflections','insert')
     or has_table_privilege('authenticated','public.lesson_engine_student_topic_reflections','update') then
    raise exception 'Student topic reflections must not be directly accessible through anon/authenticated';
  end if;

  if not has_table_privilege('service_role','public.lesson_engine_student_topic_reflections','select')
     or not has_table_privilege('service_role','public.lesson_engine_student_topic_reflections','insert')
     or not has_table_privilege('service_role','public.lesson_engine_student_topic_reflections','update')
     or has_table_privilege('service_role','public.lesson_engine_student_topic_reflections','delete') then
    raise exception 'Student topic reflection service_role grants are not least-privilege';
  end if;

  if exists (select 1 from pg_policies where schemaname='public' and tablename='lesson_engine_student_topic_reflections') then
    raise exception 'Unexpected direct RLS policies found on the private reflection table';
  end if;
end;
$$;
