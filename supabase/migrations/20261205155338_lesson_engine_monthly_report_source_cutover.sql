-- Move Admin monthly-report eligibility from archived Stage 3 test reports
-- to the operational Tutor session_reports table.
-- Preserve the existing SECURITY DEFINER contract and all draft/publish behavior.

create or replace function private.admin_save_monthly_report_impl(
  p_actor_id uuid,
  p_student_id uuid,
  p_tutor_id uuid,
  p_period text,
  p_rating text,
  p_summary text,
  p_strengths text,
  p_next_goals text,
  p_action text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_role text;
  v_version integer;
  v_start timestamptz;
  v_end timestamptz;
begin
  select role into v_role
  from public.profiles
  where id = p_actor_id;

  if v_role is distinct from 'admin' then
    raise exception 'Admin role required' using errcode = '42501';
  end if;

  if p_period is null
     or p_period !~ '^[0-9]{4}-(0[1-9]|1[0-2])$'
     or p_action not in ('draft','publish') then
    raise exception 'Invalid monthly report input' using errcode = '22023';
  end if;

  v_start := pg_catalog.make_timestamptz(
    substring(p_period from 1 for 4)::integer,
    substring(p_period from 6 for 2)::integer,
    1, 0, 0, 0, 'Asia/Jakarta'
  );
  v_end := v_start + interval '1 month';

  if not exists (
    select 1
    from public.session_reports sr
    join public.meetings m on m.id = sr.meeting_id
    where sr.student_id = p_student_id
      and sr.tutor_id = p_tutor_id
      and sr.status = 'submitted'
      and sr.submitted_at is not null
      and m.completion_status = 'selesai'
      and m.deleted_at is null
      and m.meeting_date >= v_start
      and m.meeting_date < v_end
  ) then
    raise exception 'No submitted tutor report for this period' using errcode = '55000';
  end if;

  if p_action = 'draft' then
    insert into public.monthly_evaluation_drafts (
      student_id, tutor_id, period, rating, summary, strengths, next_goals,
      version, created_at, updated_at
    )
    values (
      p_student_id, p_tutor_id, p_period, p_rating,
      coalesce(p_summary, ''), coalesce(p_strengths, ''), coalesce(p_next_goals, ''),
      1, pg_catalog.clock_timestamp(), pg_catalog.clock_timestamp()
    )
    on conflict (student_id, period) do update
    set tutor_id = excluded.tutor_id,
        rating = excluded.rating,
        summary = excluded.summary,
        strengths = excluded.strengths,
        next_goals = excluded.next_goals,
        version = public.monthly_evaluation_drafts.version + 1,
        updated_at = pg_catalog.clock_timestamp()
    returning version into v_version;

    return pg_catalog.jsonb_build_object('status', 'draft', 'draftVersion', v_version);
  end if;

  insert into public.monthly_evaluations (
    student_id, tutor_id, period, rating, summary, strengths, next_goals,
    status, version, created_at, updated_at, published_at
  )
  values (
    p_student_id, p_tutor_id, p_period, p_rating, p_summary, p_strengths, p_next_goals,
    'published', 1, pg_catalog.clock_timestamp(), pg_catalog.clock_timestamp(),
    pg_catalog.clock_timestamp()
  )
  on conflict (student_id, period) do update
  set tutor_id = excluded.tutor_id,
      rating = excluded.rating,
      summary = excluded.summary,
      strengths = excluded.strengths,
      next_goals = excluded.next_goals,
      status = 'published',
      version = public.monthly_evaluations.version + 1,
      updated_at = pg_catalog.clock_timestamp(),
      published_at = pg_catalog.clock_timestamp()
  returning version into v_version;

  delete from public.monthly_evaluation_drafts
  where student_id = p_student_id and period = p_period;

  return pg_catalog.jsonb_build_object('status', 'published', 'version', v_version);
end;
$function$;
