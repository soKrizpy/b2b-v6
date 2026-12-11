import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthorizationError, requireTeacher } from "@/lib/auth/require-admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sanitizeStudentLessonContent } from "@/lib/lesson-engine/sanitize";

export const dynamic = "force-dynamic";

function textValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export default async function TutorMeetingTopicPage({ params }: { params: Promise<{ meetingId: string }> }) {
  let user;
  try { ({ user } = await requireTeacher()); }
  catch (error) { if (error instanceof AuthorizationError) redirect("/tutor/login"); throw error; }

  const { meetingId: rawId } = await params;
  const meetingId = Number(rawId);
  if (!Number.isSafeInteger(meetingId) || meetingId <= 0) notFound();

  const admin = createSupabaseAdminClient();
  const { data: meeting, error: meetingError } = await admin.from("meetings")
    .select("id,title,topic_id,module_id,completion_status")
    .eq("id", meetingId).eq("teacher_id", user.id).is("deleted_at", null).maybeSingle();
  if (meetingError) throw new Error("Unable to verify Tutor class.");
  if (!meeting || !meeting.topic_id || ["cancelled", "soft_deleted"].includes(String(meeting.completion_status))) notFound();

  const { data: topic, error: topicError } = await admin.from("topics")
    .select("id,module_id,title,description,lesson_content")
    .eq("id", meeting.topic_id).eq("status", "published").not("published_at", "is", null).maybeSingle();
  if (topicError) throw new Error("Unable to load class topic.");
  if (!topic || (meeting.module_id && Number(topic.module_id) !== Number(meeting.module_id))) notFound();
  const { data: module, error: moduleError } = await admin.from("modules")
    .select("id,title,is_active").eq("id", Number(topic.module_id)).maybeSingle();
  if (moduleError) throw new Error("Unable to load class module.");
  if (!module || module.is_active !== true) notFound();

  const content = sanitizeStudentLessonContent((topic.lesson_content ?? {}) as Record<string, unknown>);
  const nodes = Array.isArray(content.learningPath) ? content.learningPath as Array<Record<string, unknown>> : [];
  const challenges = Array.isArray(content.challenge) ? content.challenge as Array<Record<string, unknown>> : [];
  const project = content.project && typeof content.project === "object" ? content.project as Record<string, unknown> : null;

  return <main className="page tutor-topic-page">
    <Link href={`/tutor/classes/${meetingId}#topik`} prefetch className="tutor-class-back">← Kembali ke ruang kelas & rilis topik</Link>
    <header className="tutor-topic-header">
      <p className="mpin-eyebrow">BITS2BYTES · MATERI KELAS</p>
      <h1>{topic.title}</h1>
      <p>{meeting.title} · {module.title}</p>
      {topic.description ? <p>{topic.description}</p> : null}
      {typeof content.estimatedDurationMinutes === "number" ? <span>Estimasi {content.estimatedDurationMinutes} menit</span> : null}
    </header>

    <section className="tutor-topic-nodes">
      <div className="tutor-dashboard-section-heading"><div><p className="mpin-eyebrow">ALUR PEMBELAJARAN</p><h2>Materi dan langkah praktik</h2></div><span>{nodes.length} bagian</span></div>
      {nodes.length ? nodes.map((node, index) => {
        const title = textValue(node.title) || `Bagian ${index + 1}`;
        const description = textValue(node.content) || textValue(node.explanation);
        const instructions = textValue(node.instructions);
        const code = textValue(node.code);
        const options = Array.isArray(node.options) ? node.options.filter((item): item is string => typeof item === "string") : [];
        return <article className="tutor-topic-node" key={String(node.id ?? index)}>
          <div className="tutor-topic-node-heading"><span>{index + 1}</span><div><small>{textValue(node.type) || "MATERI"}</small><h3>{title}</h3></div></div>
          {description ? <p>{description}</p> : null}
          {instructions ? <p>{instructions}</p> : null}
          {code ? <pre><code>{code}</code></pre> : null}
          {options.length ? <ul>{options.map((option, optionIndex) => <li key={optionIndex}>{option}</li>)}</ul> : null}
        </article>;
      }) : <div className="tutor-dashboard-empty">Belum ada materi pembelajaran pada topik ini.</div>}
    </section>

    {project ? <section className="tutor-topic-node">
      <p className="mpin-eyebrow">PROYEK UTAMA</p>
      <h2>{textValue(project.title) || "Proyek topik"}</h2>
      {textValue(project.description) ? <p>{textValue(project.description)}</p> : null}
      {textValue(project.instructions) ? <p>{textValue(project.instructions)}</p> : null}
      {textValue(project.referenceUrl) ? <p><a href={textValue(project.referenceUrl)} target="_blank" rel="noopener noreferrer">Buka referensi proyek</a></p> : null}
    </section> : null}

    {challenges.length ? <section className="tutor-topic-nodes">
      <p className="mpin-eyebrow">TANTANGAN TAMBAHAN</p>
      {challenges.map((challenge, index) => <article className="tutor-topic-node" key={index}>
        <h3>{textValue(challenge.title) || `Tantangan ${index + 1}`}</h3>
        {textValue(challenge.instructions) ? <p>{textValue(challenge.instructions)}</p> : null}
      </article>)}
    </section> : null}

    <Link href={`/tutor/classes/${meetingId}#topik`} className="mpin-button">Rilis topik ke siswa di kelas ini</Link>
  </main>;
}
