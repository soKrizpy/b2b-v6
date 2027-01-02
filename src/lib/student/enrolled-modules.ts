import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isOperationalLessonEngineEnabled } from "@/lib/lesson-engine/storage";
import { isCompleteTutorReport } from "@/lib/lesson-engine/report-validation";
import { resolveSequentialTopicAccess } from "@/lib/lesson-engine/sequential-topic-access";
import { QUIZ_MAX_ATTEMPTS } from "@/lib/constants/curriculum";

export type EnrolledModuleTopic = { id:number; title:string; orderIndex:number; state:"locked"|"available"|"in_progress"|"completed" };
export type StudentEnrolledModule = { id:string; title:string; status:"active"|"paused"; completedCount:number; totalTopics:number; progressPercent:number; topics:EnrolledModuleTopic[] };

/** Resolve only the active module needed by the Student home page, without loading its full progress graph twice. */
export async function getActiveStudentModule(studentId: string): Promise<{ id: string; title: string } | null> {
  if (!studentId.trim()) throw new Error("Student identity is required.");
  const admin = createSupabaseAdminClient();
  const { data: assignments, error: assignmentError } = await admin
    .from("student_modules")
    .select("module_id")
    .eq("student_id", studentId)
    .eq("status", "active");
  if (assignmentError) throw new Error("Unable to load student module enrollments.");

  const moduleIds = [...new Set((assignments ?? [])
    .map((row) => Number(row.module_id))
    .filter((id) => Number.isSafeInteger(id) && id > 0))];
  if (!moduleIds.length) return null;

  const { data: modules, error: moduleError } = await admin
    .from("modules")
    .select("id,title,is_active")
    .in("id", moduleIds)
    .eq("is_active", true)
    .order("title", { ascending: true })
    .limit(1);
  if (moduleError) throw new Error("Unable to load active student module.");
  const active = modules?.[0];
  return active ? { id: String(active.id), title: String(active.title) } : null;
}

/** Loads each enrolled module and the student's progress, including topics not yet released. */
export async function getStudentEnrolledModules(studentId:string):Promise<StudentEnrolledModule[]> {
  if (!studentId.trim()) throw new Error("Student identity is required.");
  const admin=createSupabaseAdminClient();
  const {data:assignments,error:assignmentError}=await admin.from("student_modules").select("module_id,status").eq("student_id",studentId);
  if (assignmentError) throw new Error("Unable to load student module enrollments.");
  if (!assignments?.length) return [];
  const moduleIds=assignments.map(row=>Number(row.module_id)).filter(Number.isSafeInteger);
  const [{data:modules,error:moduleError},{data:topics,error:topicError}]=await Promise.all([
    admin.from("modules").select("id,title,is_active").in("id",moduleIds).order("title",{ascending:true}),
    admin.from("topics").select("id,module_id,title,order_index,status,published_at").in("module_id",moduleIds).eq("status","published").not("published_at","is",null).order("order_index",{ascending:true}),
  ]);
  if (moduleError||topicError) throw new Error("Unable to load enrolled module curriculum.");
  // Archived modules remain in the database for historical records, but must not
  // appear in the student's selectable modules or progress map.
  const availableModules=(modules??[]).filter(module=>module.is_active===true);
  const availableModuleIds=new Set(availableModules.map(module=>Number(module.id)));
  const topicRows=(topics??[]).filter(topic=>availableModuleIds.has(Number(topic.module_id)));
  const topicIds=topicRows.map(row=>Number(row.id));
  const scope=topicIds.length?topicIds:[-1];
  const operational=isOperationalLessonEngineEnabled();
  const [releaseResult,stageResult,submissionResult,reportResult,attemptResult]=await Promise.all([
    admin.from(operational?"lesson_engine_topic_release_events":"stage3_test_topic_release_events")
      .select("topic_id,release_source,source_ref").eq("student_id",studentId).in("topic_id",scope)
      .in("release_source",["meeting","admin_release"]),
    admin.from(operational?"lesson_engine_student_topic_stage_progress":"stage3_test_student_topic_stage_progress").select("topic_id,stage_key,status").eq("student_id",studentId).in("topic_id",scope),
    admin.from(operational?"lesson_engine_topic_submissions":"stage3_test_student_topic_submissions").select("topic_id,status").eq("student_id",studentId).in("topic_id",scope),
    admin.from(operational?"session_reports":"stage3_test_session_reports").select("topic_id,status,evaluation,tutor_note,submitted_at").eq("student_id",studentId).in("topic_id",scope),
    admin.from(operational?"lesson_engine_topic_quiz_attempts":"stage3_test_topic_quiz_attempts").select("topic_id,score,attempt_num").eq("student_id",studentId).in("topic_id",scope),
  ]);
  if (releaseResult.error||stageResult.error||submissionResult.error||reportResult.error||attemptResult.error) throw new Error("Unable to load enrolled module progress.");
  const released=new Set((releaseResult.data??[]).map(row=>Number(row.topic_id)));
  const stagesByTopic=new Map<number,Array<{stage_key:string;status:string}>>();
  for (const row of stageResult.data??[]) { const id=Number(row.topic_id); const list=stagesByTopic.get(id)??[]; list.push(row); stagesByTopic.set(id,list); }
  const submitted=new Set((submissionResult.data??[]).filter(row=>["submitted","resubmitted"].includes(String(row.status))).map(row=>Number(row.topic_id)));
  const reportTopics=new Set((reportResult.data??[]).filter(isCompleteTutorReport).map(row=>Number(row.topic_id)));
  const attemptsByTopic=new Map<number,number>();
  for (const row of attemptResult.data??[]) { const id=Number(row.topic_id); attemptsByTopic.set(id,(attemptsByTopic.get(id)??0)+1); }
  const statusByModule=new Map(assignments.map(row=>[String(row.module_id),row.status==="active"?"active" as const:"paused" as const]));
  const activeModuleIds=new Set(availableModules.filter(module=>statusByModule.get(String(module.id))==="active").map(module=>Number(module.id)));
  const completedTopicIds = new Set<number>();
  const inProgressTopicIds = new Set<number>();
  for (const topic of topicRows) {
    const id = Number(topic.id);
    const rows = stagesByTopic.get(id) ?? [];
    const required = ["brief", "materials", "practice", "check", "submission"];
    const requiredComplete = required.every(key => rows.some(row => row.stage_key === key && (row.status === "completed" || row.status === "skipped")));
    const hasSubmission = submitted.has(id);
    const hasReport = reportTopics.has(id);
    const attempts = attemptsByTopic.get(id) ?? 0;
    if (requiredComplete && hasSubmission && hasReport && attempts >= QUIZ_MAX_ATTEMPTS) completedTopicIds.add(id);
    else if (rows.length > 0 || hasSubmission) inProgressTopicIds.add(id);
  }
  const accessByTopic = new Map<number, ReturnType<typeof resolveSequentialTopicAccess>[number]>();
  for (const module of availableModules) {
    const moduleId = Number(module.id);
    const access = resolveSequentialTopicAccess({
      topics: topicRows.filter(topic => Number(topic.module_id) === moduleId).map(topic => ({ id: Number(topic.id), orderIndex: Number(topic.order_index) })),
      completedTopicIds,
      manuallyReleasedTopicIds: released,
      inProgressTopicIds,
      moduleActive: activeModuleIds.has(moduleId),
    });
    for (const item of access) accessByTopic.set(item.topicId, item);
  }
  const topicsByModule=new Map<number,EnrolledModuleTopic[]>();
  for (const topic of topicRows) {
    const id = Number(topic.id);
    const moduleId = Number(topic.module_id);
    const state = accessByTopic.get(id)?.state ?? "locked";
    const list=topicsByModule.get(moduleId)??[];
    list.push({id,title:String(topic.title),orderIndex:Number(topic.order_index),state}); topicsByModule.set(moduleId,list);
  }
  return availableModules.map(module=>{
    const moduleTopics=topicsByModule.get(Number(module.id))??[];
    const completedCount=moduleTopics.filter(topic=>topic.state==="completed").length;
    return {id:String(module.id),title:String(module.title),status:activeModuleIds.has(Number(module.id))?"active":"paused",completedCount,totalTopics:moduleTopics.length,progressPercent:moduleTopics.length?Math.round(completedCount/moduleTopics.length*100):0,topics:moduleTopics};
  });
}
