import Link from "next/link";
import type { ReactNode } from "react";
import StaffTopicPreviewSlides from "@/components/lesson-engine/staff-topic-preview-slides";

type PreviewNode = {
  id?: string; type?: string; title?: string; content?: string; explanation?: string;
  instructions?: string; code?: string | { content?: string; language?: string };
  options?: string[]; xp?: number;
};
type PreviewQuestion = {
  question?: string; guidance?: string; options?: Array<string | { id?: string; label?: string }>;
  answer_index?: number; explanation?: string;
};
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
function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0) : [];
}

export default function StaffTopicPreview({ backHref, backLabel, roleLabel, topic, lessonContent }: Props) {
  const learningPath = nodeList(lessonContent.learningPath);
  const materials = learningPath.filter((node) => node.type === "lesson");
  const practices = learningPath.filter((node) => node.type === "practice" || node.type === "code");
  const formativeCheck = objectValue(lessonContent.formativeCheck);
  const hasAuthoredFormativeCheck = typeof formativeCheck.question === "string" && Array.isArray(formativeCheck.options);
  const questions = questionList(lessonContent.check);
  const formalQuiz = questionList(lessonContent.quiz);
  const challenges = Array.isArray(lessonContent.challenge) ? nodeList(lessonContent.challenge) : [];
  const review = objectValue(lessonContent.review);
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

  if (hasAuthoredFormativeCheck) {
  if (typeof project.title === "string" && project.title) {
    slides.push({
      section: "Project Brief",
      title: project.title,
      content: <>
        {typeof project.description === "string" && <p>{project.description}</p>}
        {typeof project.instructions === "string" && <p>{project.instructions}</p>}
        {typeof project.referenceUrl === "string" && project.referenceUrl ? <p><a href={project.referenceUrl} target="_blank" rel="noreferrer">Buka referensi proyek</a></p> : null}
      </>,
    });
  }
    learningPath.forEach((node, index) => slides.push({
      section: node.type === "practice" || node.type === "code" ? "Latihan & Praktik" : "Materi",
      title: node.title?.trim() || "Langkah " + (index + 1),
      content: renderNode(node, index),
    }));
    const checkOptions = Array.isArray(formativeCheck.options) ? formativeCheck.options : [];
    slides.push({
      section: "Cek Pemahaman",
      title: String(formativeCheck.question),
      content: <>
        <ol type="A">{checkOptions.map((option, index) => {
          const item = objectValue(option);
          const label = typeof item.label === "string" ? item.label : typeof option === "string" ? option : "";
          const optionId = typeof item.id === "string" ? item.id : String.fromCharCode(65 + index);
          return <li key={optionId}>{label}{roleLabel === "ADMIN" && item.correct === true ? " (Jawaban benar)" : ""}</li>;
        })}</ol>
        {typeof formativeCheck.correctFeedback === "string" && <p><strong>Umpan balik benar:</strong> {formativeCheck.correctFeedback}</p>}
        {typeof formativeCheck.incorrectFeedback === "string" && <p><strong>Umpan balik belum tepat:</strong> {formativeCheck.incorrectFeedback}</p>}
      </>,
    });
    slides.push({
      section: "Refleksi",
      title: "Refleksi setelah Cek Pemahaman",
      content: <ol>
        <li>Apa hal baru yang kamu pelajari hari ini?</li>
        <li>Bagian mana yang paling kamu suka?</li>
        <li>Bagian mana yang masih terasa sulit?</li>
      </ol>,
    });
    challenges.forEach((node, index) => slides.push({
      section: "Misi Bonus",
      title: node.title?.trim() || "Tantangan " + (index + 1),
      content: <>{renderNode(node, index)}{typeof node.xp === "number" ? <p>XP: {node.xp}</p> : null}</>,
    }));
    formalQuiz.forEach((question, index) => slides.push({
      section: "Quiz Formal",
      title: question.question?.trim() || "Pertanyaan " + (index + 1),
      content: <>
        {question.options?.length ? <ol type="A">{question.options.map((option, optionIndex) => {
          const label = typeof option === "string" ? option : typeof option.label === "string" ? option.label : "";
          return <li key={optionIndex}>{label}{roleLabel === "ADMIN" && question.answer_index === optionIndex ? " (Kunci jawaban)" : ""}</li>;
        })}</ol> : null}
        {roleLabel === "ADMIN" && question.explanation && <p><strong>Pembahasan:</strong> {question.explanation}</p>}
      </>,
    }));
    const learned = stringList(review.learned);
    const keyConcepts = stringList(review.keyConcepts);
    if (learned.length || keyConcepts.length) {
      slides.push({
        section: "Rangkuman",
        title: "Hal penting yang sudah dipelajari",
        content: <>
          {keyConcepts.length ? <><strong>Konsep utama</strong><ul>{keyConcepts.map((item, index) => <li key={index}>{item}</li>)}</ul></> : null}
          {learned.length ? <><strong>Hasil dan bukti karya</strong><ul>{learned.map((item, index) => <li key={index}>{item}</li>)}</ul></> : null}
        </>,
      });
    }
  } else {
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
    challenges.forEach((node, index) => slides.push({
      section: "Tantangan",
      title: node.title?.trim() || "Tantangan " + (index + 1),
      content: renderNode(node, index),
    }));
  if (typeof project.title === "string" && project.title) {
    slides.push({
      section: "Project Brief",
      title: project.title,
      content: <>
        {typeof project.description === "string" && <p>{project.description}</p>}
        {typeof project.instructions === "string" && <p>{project.instructions}</p>}
        {typeof project.referenceUrl === "string" && project.referenceUrl ? <p><a href={project.referenceUrl} target="_blank" rel="noreferrer">Buka referensi proyek</a></p> : null}
      </>,
    });
  }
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
