"use client";

import Link from "next/link";
import { getAuthoredBeginToScratchTopic } from "@/lib/lesson-engine/begin-to-scratch-steps";
import { BEGIN_TO_SCRATCH_MODULE_ID } from "@/lib/constants/curriculum";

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
      <h3>{node.title?.trim() || "Langkah " + (index + 1)}</h3>
      {node.content && <p>{node.content}</p>}
      {node.explanation && <p>{node.explanation}</p>}
      {node.instructions && <p>{node.instructions}</p>}
      {code && <div className="lesson-code-wrap">{language && <small>{language}</small>}<pre><code>{code}</code></pre></div>}
      {node.options?.length ? <ul>{node.options.map((item, optionIndex) => <li key={optionIndex}>{item}</li>)}</ul> : null}
    </article>;
  }

  return <main className="page staff-topic-preview-page">
    <Link href={backHref} className="lesson-workspace-back">← {backLabel}</Link>
    <header className="staff-topic-preview-header">
      <p className="mpin-eyebrow">BITS2BYTES · {roleLabel} · PREVIEW MATERI</p>
      <h1>{topic.title}</h1>
      {topic.description && <p>{topic.description}</p>}
      <div className="staff-topic-preview-notice"><strong>Mode pratinjau · Read-only</strong><span>Melihat materi di sini tidak membuka topik siswa, tidak menyimpan progres, dan tidak mengirim jawaban atau tugas.</span></div>
      {authored?.mission && <section className="staff-topic-preview-mission"><p className="mpin-eyebrow">MISI TOPIK {topic.order_index}</p><p>{authored.mission}</p></section>}
    </header>
    <section className="staff-topic-preview-section">
      <div className="tutor-dashboard-section-heading"><div><p className="mpin-eyebrow">BAGIAN 1</p><h2>Materi</h2></div><span>{materials.length} node</span></div>
      {materials.length ? materials.map(renderNode) : <p className="tutor-dashboard-empty">Belum ada node materi pada topik ini.</p>}
    </section>
    <section className="staff-topic-preview-section">
      <div className="tutor-dashboard-section-heading"><div><p className="mpin-eyebrow">BAGIAN 2</p><h2>Latihan &amp; Praktik</h2></div><span>{practices.length} node</span></div>
      {practices.length ? practices.map(renderNode) : <p className="tutor-dashboard-empty">Belum ada node latihan pada topik ini.</p>}
    </section>
    <section className="staff-topic-preview-section">
      <div className="tutor-dashboard-section-heading"><div><p className="mpin-eyebrow">BAGIAN 3</p><h2>Cek Pemahaman</h2></div><span>{questions.length} pertanyaan</span></div>
      {questions.length ? questions.map((question, index) => <article className="staff-topic-preview-node" key={index}><h3>{index + 1}. {question.question || "Pertanyaan"}</h3>{question.guidance && <p><strong>Panduan evaluasi:</strong> {question.guidance}</p>}</article>) : <p className="tutor-dashboard-empty">Belum ada pertanyaan cek pemahaman.</p>}
    </section>
    <section className="staff-topic-preview-section">
      <div className="tutor-dashboard-section-heading"><div><p className="mpin-eyebrow">BAGIAN 4</p><h2>Tantangan</h2></div><span>{authored?.challenge ? "Tersedia" : challenges.length + " item"}</span></div>
      {authored?.challenge ? <article className="staff-topic-preview-node"><p>{authored.challenge}</p></article> : challenges.length ? challenges.map(renderNode) : <p className="tutor-dashboard-empty">Belum ada tantangan tambahan.</p>}
    </section>
    <section className="staff-topic-preview-section">
      <div className="tutor-dashboard-section-heading"><div><p className="mpin-eyebrow">BAGIAN 5</p><h2>Proyek &amp; Pengumpulan</h2></div></div>
      {typeof project.title === "string" && project.title ? <article className="staff-topic-preview-node"><h3>{project.title}</h3>{typeof project.description === "string" && <p>{project.description}</p>}{typeof project.instructions === "string" && <p>{project.instructions}</p>}{typeof project.referenceUrl === "string" && project.referenceUrl ? <p><a href={project.referenceUrl} target="_blank" rel="noreferrer">Buka referensi proyek</a></p> : null}</article> : <p className="tutor-dashboard-empty">Tidak ada brief proyek terpisah untuk topik ini.</p>}
      {authored?.submission && <article className="staff-topic-preview-node"><h3>Instruksi pengumpulan</h3><p>{authored.submission}</p></article>}
    </section>
  </main>;
}
