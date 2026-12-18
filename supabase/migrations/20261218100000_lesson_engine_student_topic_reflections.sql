-- Student-authored, open-ended lesson reflections.
-- Additive only. Do not apply to the shared Production Supabase project.
create table public.lesson_engine_student_topic_reflections (
  student_id uuid not null references public.students(id) on delete restrict,
  topic_id bigint not null references public.topics(id) on delete restrict,
  learned_today text not null default '',
  favorite_part text not null default '',
  difficult_part text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (student_id, topic_id),
  constraint lesson_engine_reflections_learned_length_check check (char_length(learned_today) <= 2000),
  constraint lesson_engine_reflections_favorite_length_check check (char_length(favorite_part) <= 2000),
  constraint lesson_engine_reflections_difficult_length_check check (char_length(difficult_part) <= 2000)
);

create index lesson_engine_student_topic_reflections_topic_idx
  on public.lesson_engine_student_topic_reflections(topic_id, student_id);

comment on table public.lesson_engine_student_topic_reflections is
  'Private student-authored reflection answers, one row per student and lesson topic.';

alter table public.lesson_engine_student_topic_reflections enable row level security;

-- No direct Data API access for anon/authenticated. The server validates the
-- Student identity or Tutor meeting/attendee scope before using service_role.
revoke all on table public.lesson_engine_student_topic_reflections from public, anon, authenticated;
grant select, insert, update on table public.lesson_engine_student_topic_reflections to service_role;
