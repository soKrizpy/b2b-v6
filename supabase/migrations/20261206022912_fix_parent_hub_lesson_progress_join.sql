-- Restore the per-student lesson progress join omitted by the initial release-gate replacement.
create or replace function public.get_my_parent_hub_module(p_module_id bigint)
returns jsonb language plpgsql stable security definer set search_path = ''
as $function$
declare v_student_id uuid := auth.uid(); v_result jsonb;
begin
  if v_student_id is null or not private.is_student_actor() then
    raise exception 'Authenticated student session required' using errcode='42501';
  end if;
  if not exists (select 1 from public.student_modules sm where sm.student_id=v_student_id and sm.module_id=p_module_id and sm.status='active') then
    raise exception 'Module is not assigned to this student' using errcode='42501';
  end if;
  select jsonb_build_object(
    'topics',coalesce((select jsonb_agg(jsonb_build_object(
      'id',t.id,'title',t.title,'order',t.order_index,
      'lessonState',coalesce(lp.state,'not-started'),'updatedAt',lp.updated_at,
      'stages',coalesce((select jsonb_object_agg(s.stage_key,s.status) from public.student_topic_stage_progress s where s.student_id=v_student_id and s.topic_id=t.id),'{}'::jsonb),
      'quizAttempts',coalesce((select jsonb_agg(jsonb_build_object('attemptNumber',q.attempt_num,'score',q.score,'submittedAt',q.submitted_at) order by q.attempt_num) from public.topic_quiz_attempts q where q.student_id=v_student_id and q.topic_id=t.id),'[]'::jsonb),
      'projects',coalesce((select jsonb_agg(jsonb_build_object('id',cs.id,'title',c.title,'url',cs.submission_url,'status',cs.status,'submittedAt',cs.submitted_at,'reviewNote',cs.review_note) order by cs.submitted_at desc,cs.id desc) from public.challenge_submissions cs join public.challenges c on c.id=cs.challenge_id where cs.student_id=v_student_id and c.topic_id=t.id),'[]'::jsonb)
    ) order by t.order_index,t.id)
      from public.topics t join public.modules mod on mod.id=t.module_id and mod.is_active is true
      left join public.student_lesson_progress lp on lp.student_id=v_student_id and lp.topic_id=t.id
      where t.module_id=p_module_id and t.status='published'
        and exists (
          select 1 from public.student_modules sm
          join public.meetings m on m.module_id=sm.module_id and m.topic_id=t.id
          join public.meeting_students ms on ms.meeting_id=m.id and ms.student_id=sm.student_id
          where sm.student_id=v_student_id and sm.module_id=p_module_id and sm.status='active'
            and m.meeting_date<=now() and m.deleted_at is null
            and coalesce(m.completion_status,'scheduled') not in ('cancelled','soft_deleted')
        )
    ),'[]'::jsonb),
    'finalBoss',coalesce((select jsonb_build_object('attemptNumber',a.attempt_number,'score',a.score,'bestScore',a.best_score,'submittedAt',a.submitted_at) from public.module_assessment_attempts a join public.module_assessments ma on ma.id=a.assessment_id where a.student_id=v_student_id and ma.module_id=p_module_id order by a.submitted_at desc,a.id desc limit 1),'null'::jsonb),
    'certificate',coalesce((select jsonb_build_object('number',c.certificate_number,'tier',c.tier,'score',c.score,'issuedAt',c.issued_at) from public.certificates c where c.student_id=v_student_id and c.module_id=p_module_id order by c.issued_at desc limit 1),'null'::jsonb)
  ) into v_result;
  return v_result;
end;
$function$;
revoke all on function public.get_my_parent_hub_module(bigint) from public,anon;
grant execute on function public.get_my_parent_hub_module(bigint) to authenticated;
