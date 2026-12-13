import Link from "next/link";
import type { ReactNode } from "react";
import { getAuthoredBeginToScratchTopic } from "@/lib/lesson-engine/begin-to-scratch-steps";
import { BEGIN_TO_SCRATCH_MODULE_ID } from "@/lib/constants/curriculum";
import StaffTopicPreviewSlides from "@/components/lesson-engine/staff-topic-preview-slides";

type PreviewNode = {
  id?: string; type?: string; title?: string; content?: string; explanation?: string;
  instructions?: string; code?: string | { content?: string; language?: string };
  options?: string[];
};
type PreviewQuestion = { question?: string; guidance?: string };
type Props = {
  backHref: string; backLabel: string; roleLabel: "ADMIN" | "TUTOR";
  topic: { id: number; title: string; description: string | null; order_index: number; engine_topic_id: string; module_id: number };
  lessonContent: Record<string, unknown>;
};
type PreviewSlide = { section: string; title: string; content: ReactNode };

function objectValue(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}
function nodeList(value: unknown): PreviewNode[] {
  return Array.isArray(value) ? value.filter((item): item is PreviewNode => Boolean(item) && typeof item === "object") : [];
}
function questionList(value: unknown): PreviewQuestion[] {
  return Array.isArray(value) ? value.filter((item): item is PreviewQuestion => Boolean(item) && typeof item === "object") : [];
}

export default function StaffTopicPreview({ backHref, backLabel, roleLabel, topic, lessonContent }: Props) {
  const authored = topic.module_id === BEGIN_TO_SCRATCH_MODULE_ID ? getAuthoredBeginToScratchTopic(topic.order_index) : null;
  const learningPath = nodeList(lessonContent.learningPath);
  const materials = authored?.materials ?? learningPath.filter((node) => node.type === "lesson");
  const practices = authored?.practice ?? learningPath.filter((node) => node.type === "practice" || node.type === "code");
  const questions = authored?.check ?? questionList(lessonContent.check);
  const challenges = Array.isArray(lessonContent.challenge) ? nodeList(lessonContent.challenge) : [];
  const project = objectValue(lessonContent.project);

  function renderNode(node: PreviewNode, index: number) {
    const code = typeof node.code === "string" ? node.code : node.code?.content;
    const language = typeof node.code === "object" ? node.code.language : undefined;
    return <article className="staff-topic-preview-node" key={node.id ?? (node.title ?? "node") + "-" + index}>
      {node.content && <p>{node.content}</p>}
      {node.explanation && <p>{node.explanation}</p>}
      {node.instructions && <p>{node.instructions}</p>}
      {code && <div className="lesson-code-wrap">{language && <small>{language}</small>}<pre><code>{code}</code></pre></div>}
      {node.options?.length ? <ul>{node.options.map((item, optionIndex) => <li key={optionIndex}>{item}</li>)}</ul> : null}
    </article>;
  }

  const slides: PreviewSlide[] = [];
  if (authored?.mission) {
    slides.push({ section: "Misi topik", title: "Misi yang akan kamu selesaikan", content: <p>{authored.mission}</p> });
  }
  materials.forEach((node, index) => slides.push({
    section: "Materi",
    title: node.title?.trim() || "Materi " + (index + 1),
    content: renderNode(node, index),
  }));
  practices.forEach((node, index) => slides.push({
    section: "Latihan & Praktik",
    title: node.title?.trim() || "Praktik " + (index + 1),
    content: renderNode(node, index),
  }));
  questions.forEach((question, index) => slides.push({
    section: "Cek Pemahaman",
    title: question.question?.trim() || "Pertanyaan " + (index + 1),
    content: <>{question.guidance && <p><strong>Panduan evaluasi:</strong> {question.guidance}</p>}</>,
  }));
  if (authored?.challenge) {
    slides.push({ section: "Tantangan", title: "Tantangan tambahan", content: <p>{authored.challenge}</p> });
  } else {
    challenges.forEach((node, index) => slides.push({
      section: "Tantangan",
      title: node.title?.trim() || "Tantangan " + (index + 1),
      content: renderNode(node, index),
    }));
  }
  if (typeof project.title === "string" && project.title) {
    slides.push({
      section: "Proyek & Pengumpulan",
      title: project.title,
      content: <>
        {typeof project.description === "string" && <p>{project.description}</p>}
        {typeof project.instructions === "string" && <p>{project.instructions}</p>}
        {typeof project.referenceUrl === "string" && project.referenceUrl ? <p><a href={project.referenceUrl} target="_blank" rel="noreferrer">Buka referensi proyek</a></p> : null}
      </>,
    });
  }
  if (authored?.submission) {
    slides.push({ section: "Proyek & Pengumpulan", title: "Instruksi pengumpulan", content: <p>{authored.submission}</p> });
  }
  if (!slides.length) {
    slides.push({ section: "Materi", title: "Konten belum tersedia", content: <p>Belum ada node materi, praktik, atau proyek untuk topik ini.</p> });
  }

  return <main className="page staff-topic-preview-page">
    <Link href={backHref} className="lesson-workspace-back">← {backLabel}</Link>
    <header className="staff-topic-preview-header">
      <p className="mpin-eyebrow">BITS2BYTES · {roleLabel} · PREVIEW MATERI</p>
      <h1>{topic.title}</h1>
      {topic.description && <p>{topic.description}</p>}
      <div className="staff-topic-preview-notice"><strong>Mode pratinjau · Read-only</strong><span>Melihat materi di sini tidak membuka topik siswa, tidak menyimpan progres, dan tidak mengirim jawaban atau tugas.</span></div>
    </header>
    <StaffTopicPreviewSlides slides={slides} />
  </main>;
}
