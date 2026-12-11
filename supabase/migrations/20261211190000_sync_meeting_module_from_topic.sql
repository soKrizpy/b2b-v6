-- Keep meetings.module_id aligned with the selected published topic.
-- Admin schedule forms already persist topic_id; Tutor release/report flows also
-- require module_id. Derive it centrally so single and recurring schedule RPCs
-- cannot create a topic/module mismatch. The trigger name sorts before the existing
-- meetings_single_module_per_series trigger, so series consistency sees the derived ID.

create or replace function private.sync_meeting_module_from_topic()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_module_id bigint;
begin
  if new.topic_id is null then
    return new;
  end if;

  select t.module_id
    into v_module_id
  from public.topics t
  join public.modules m on m.id = t.module_id
  where t.id = new.topic_id
    and t.status = 'published'
    and t.published_at is not null
    and m.is_active is true;

  if v_module_id is null then
    raise exception 'Selected topic is not published or its module is inactive'
      using errcode = '22023';
  end if;

  new.module_id := v_module_id;
  return new;
end;
$$;

revoke all on function private.sync_meeting_module_from_topic() from public, anon, authenticated;

-- Keep the existing series guard aligned with the derived module value. An
-- UPDATE that changes only topic_id must also run the series guard because the
-- sync trigger assigns NEW.module_id before this alphabetically later trigger.
create or replace function public.enforce_meeting_series_single_module()
returns trigger
language plpgsql
set search_path = 'pg_catalog'
as $function$
begin
  if new.series_id is not null
     and new.module_id is not null
     and exists (
       select 1
       from public.meetings existing
       where existing.series_id = new.series_id
         and existing.id is distinct from new.id
         and existing.module_id is not null
         and existing.module_id is distinct from new.module_id
     ) then
    raise exception 'All assigned meetings in a series must belong to the same module'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$function$;

drop trigger if exists meetings_single_module_per_series on public.meetings;
create trigger meetings_single_module_per_series
before insert or update of topic_id, module_id
on public.meetings
for each row
execute function public.enforce_meeting_series_single_module();

revoke all on function public.enforce_meeting_series_single_module() from public, anon, authenticated;

drop trigger if exists meetings_sync_module_from_topic on public.meetings;
drop trigger if exists meetings_module_from_topic_sync on public.meetings;
create trigger meetings_module_from_topic_sync
before insert or update of topic_id, module_id
on public.meetings
for each row
execute function private.sync_meeting_module_from_topic();
