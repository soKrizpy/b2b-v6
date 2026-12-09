-- Cover operational Lesson Engine foreign keys used by Tutor, Student and Parent Hub queries.
-- This is additive and safe to re-run.

create index if not exists lesson_engine_project_reviews_meeting_idx
  on public.lesson_engine_project_reviews (meeting_id);
create index if not exists lesson_engine_project_reviews_reviewer_idx
  on public.lesson_engine_project_reviews (reviewed_by);
create index if not exists lesson_engine_project_reviews_topic_idx
  on public.lesson_engine_project_reviews (topic_id);
create index if not exists lesson_engine_project_submissions_topic_idx
  on public.lesson_engine_project_submissions (topic_id);
create index if not exists lesson_engine_quiz_attempts_topic_idx
  on public.lesson_engine_topic_quiz_attempts (topic_id);
create index if not exists lesson_engine_quiz_feedback_topic_idx
  on public.lesson_engine_topic_quiz_feedback_progress (topic_id);
create index if not exists lesson_engine_release_released_by_idx
  on public.lesson_engine_topic_release_events (released_by);
create index if not exists lesson_engine_release_topic_idx
  on public.lesson_engine_topic_release_events (topic_id);
create index if not exists lesson_engine_topic_submissions_topic_idx
  on public.lesson_engine_topic_submissions (topic_id);
create index if not exists lesson_engine_stage_progress_topic_idx
  on public.lesson_engine_student_topic_stage_progress (topic_id);
