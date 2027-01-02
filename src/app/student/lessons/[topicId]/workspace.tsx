"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { removeRepeatedLeadingParagraphs } from "@/lib/lesson-engine/presentation";
import { formatJakartaDateTime } from "@/lib/date-format";
import { MissionCelebration } from "@/components/ui/studio-illustrations";
import { getTopicCheckQuestion } from "@/lib/lesson-engine/check-questions";
import { SCRATCH_BEGINNER_MODULE_ID } from "@/lib/constants/curriculum";

type StageKey = "brief" | "materials" | "practice" | "check" | "challenge" | "submission";
type DisplayStageKey = StageKey | "reflection";
type StageRow = { stage_key: StageKey; status: "in_progress" | "completed" | "skipped"; check_answers?: string[] };
type ReflectionAnswers = { learnedToday: string; favoritePart: string; difficultPart: string; updatedAt?: string | null };
type Node = {
  id?: string;
  type?: string;
  title?: string;
  content?: string;
  explanation?: string;
  code?: string | { content?: string; language?: string };
  instructions?: string;
  options?: string[];
  xp?: number;
};
type Challenge = { title?: string; instructions?: string; code?: string; submission_type?: string; xp?: number };
type ProjectReview = { decision: "approved" | "revision_requested"; feedback: string; reviewed_at: string } | null;
type ProjectHistoryRow = {
  id: string;
  version: number;
  submission_url: string | null;
  submission_note: string | null;
  submitted_at: string;
  review: ProjectReview;
};
type Submission = { submission_url: string | null; submission_note: string | null; status: string; submitted_at: string } | null;
type Props = {
  topic: { id: number; module_id: number; module_title: string; title: string; description: string | null; order_index: number; engine_topic_id: string };
  content: {
    learningPath: Node[];
    formativeCheck?: unknown;
    challenge: Challenge[];
    project?: { title?: string; description?: string; instructions?: string; referenceUrl?: string } | null;
    estimatedDurationMinutes: number | null;
    introduction?: { title?: string; description?: string; analogy?: string } | null;
    objectives?: string[] | null;
    review?: { learned?: string[]; keyConcepts?: string[] } | null;
    completion?: { title?: string; achievement?: string } | null;
  };
  stages: StageRow[];
  submission: Submission;
  projectHistory: ProjectHistoryRow[];
  reflection?: ReflectionAnswers | null;
  reflectionStorageReady?: boolean;
  quizUnlocked?: boolean;
};
function renderScratchBlockText(text: string) {
  const parts = text.split(/(\(?pilih acak\s*\([^)]*\)\s*sampai\s*\([^)]*\)\)?|\(?pick random\s*\([^)]*\)\s*to\s*\([^)]*\)\)?|\((?:gabungkan|join|lebih besar|lebih kecil|sama dengan|item\s+\([^)]*\)\s+dari\s+\[[^\]]+\]|panjang dari\s+\[[^\]]+\])\)|<[^>\n]*(?:touching|menyentuh|key \[|tombol|mouse down|mouse x|mouse y|\s(?:[<>]=?|=|≠|≤|≥)\s|\b(?:and|or|not)\b)[^>\n]*>)/gi);
  return parts.map((part, index) => {
    const sensing = /^<[^>]*(?:touching|menyentuh|key \[|tombol|mouse down|mouse x|mouse y)/i.test(part);
    const variable = /^\(?\s*(?:item\s+\([^)]*\)\s+dari|panjang dari)\b/i.test(part);
    const operator = /^\(?\s*(?:pilih acak|pick random|gabungkan|join|lebih besar|lebih kecil|sama dengan)\b/i.test(part) ||
      /^<[^>]*(?:\s(?:[<>]=?|=|≠|≤|≥)\s|\b(?:and|or|not)\b)/i.test(part);
    if (sensing) return <span className="scratch-block-reporter scratch-block-reporter--sensing" key={index}>{part}</span>;
    if (variable) return <span className="scratch-block-reporter scratch-block-reporter--variable" key={index}>{part}</span>;
    if (operator) return <span className="scratch-block-reporter" key={index}>{part}</span>;
    return <span key={index}>{part}</span>;
  });
}

function ScratchBlockPreview({ code }: { code: string }) {
  const lines = code.replace(/\\n/g, "\n").split("\n");
  const rows = lines.map((raw, index) => {
    const trimmedLine = raw.trim();
    const previousLine = lines[index - 1]?.trim() ?? "";
    if (/^y\s*:/i.test(trimmedLine) && (/^pergi ke x\s*:/i.test(previousLine) || /^x\s*:/i.test(previousLine))) return null;
    const nextLine = lines[index + 1]?.trim() ?? "";
    const trimmed = (/^pergi ke x\s*:/i.test(trimmedLine) || /^x\s*:/i.test(trimmedLine)) && /^y\s*:/i.test(nextLine)
      ? `${trimmedLine} ${nextLine}`
      : trimmedLine;
    if (!trimmed || /^akhir$/i.test(trimmed)) return null;
    const indent = Math.min(Math.floor((raw.length - raw.trimStart().length) / 2), 5);

    // Sprite names and teaching instructions describe the script; they are
    // deliberately kept as plain text, outside the executable block stack.
    if (/^(sprite|objek|karakter|latar)(?:\s+[^:]+)?\s*:/i.test(trimmed)) {
      return <div className="scratch-block-label" key={index} style={{
        margin: "7px 0 2px", padding: 0, border: 0, borderRadius: 0,
        background: "transparent", color: "var(--v6-color-text, #243247)",
        fontSize: 13, fontWeight: 800, letterSpacing: 0,
      }}>{trimmed}</div>;
    }

    const lower = trimmed.toLowerCase();
    const kind =
      /^(ketika |when |upon |broadcast |siarkan |kirim pesan |saat menerima |when i receive )/.test(lower) ? "event" :
      /^(gerak |move |putar |turn |pergi ke |go to |meluncur |glide |ubah x |ubah y |set x |set y |point in direction|arahkan ke |bounce on edge|jika di tepi|atur x ke |atur y ke |x\s*:)/.test(lower) ? "motion" :
      /^(katakan |say |pikirkan |think |ubah kostum |switch costume|ganti kostum|show\b|hide\b|next costume|kostum berikutnya|switch backdrop|ganti latar|tampilkan|sembunyikan|change .* effect|ubah efek|clear graphic effects|hapus efek grafis|change size|set size)/.test(lower) ? "looks" :
      /^(start sound|play sound|stop all sounds|mainkan suara|mulai suara|hentikan semua suara|change volume|set volume)/.test(lower) ? "sound" :
      /^(ulangi |repeat |selamanya|forever|jika\b|if\b|tunggu |wait |kalau tidak|else\b|stop |buat clone|create clone|delete this clone|hapus clone|buat salinan dari|buat klon dari|hapus salinan ini|hapus klon ini|wait until|tunggu sampai)/.test(lower) ? "control" :
      /^(ask |tanya |answer\b|jawaban\b|touching\b|menyentuh\b|key \[|tombol \[|mouse x|mouse y|mouse down|distance to|jarak ke|timer\b|reset timer)/.test(lower) ? "sensing" :
      /^\(*\s*(gabungkan |join |acak |pick random|pilih acak|lebih besar|lebih kecil|sama dengan|and |or |not |\+|\-|\*|\/)/.test(lower) ? "operator" :
      /^(ubah \[|set \[|tambah \[|change \[|setel \[|atur \[|make a variable|delete a variable|set \w+ to |change \w+ by |atur \w+ ke |tambahkan?\s+\[|hapus (?:semua )?(?:dari|item)|hapus \(|ganti item|sisipkan .* ke |insert .* into |delete .* of |replace item)/.test(lower) ? "variable" :
      /^(pen up|pen down|stamp\b|erase all|set pen |atur pena|cap sprite|hapus semua gambar pena)/.test(lower) ? "pen" :
      /^(definisi |define |blok kustom |my block )/.test(lower) ? "custom" :
      null;

    // Unknown prose is never styled as a Scratch block.
    if (!kind) {
      return <div className="scratch-block-context" key={index} style={{
        maxWidth: "min(100%, 620px)", margin: "4px 0", color: "var(--v6-color-text-muted, #64748b)",
        fontSize: 13, lineHeight: 1.55, whiteSpace: "normal",
      }}>{trimmed}</div>;
    }

    return <div className={`scratch-block-row scratch-block--${kind}`} key={index} style={{ marginLeft: `${indent * 14}px` }}>
      <span>{renderScratchBlockText(trimmed)}</span>
    </div>;
  });
  return <div className="scratch-block-preview" aria-label="Susunan blok Scratch">
    {rows}
  </div>;
}

type LessonStep = {
  id: string;
  stage: DisplayStageKey;
  kind: "intro" | "node" | "check" | "reflection" | "submission";
  title: string;
  node?: Node;
  nodes?: Node[];
};

const stageOrder: StageKey[] = ["brief", "materials", "practice", "check", "challenge", "submission"];
const displayOrder: DisplayStageKey[] = ["brief", "materials", "practice", "check", "reflection", "challenge", "submission"];
const stageLabels: Record<DisplayStageKey, string> = {
  brief: "Brief",
  materials: "Materi",
  practice: "Praktik",
  check: "Cek Pemahaman",
  reflection: "Refleksi",
  challenge: "Tantangan",
  submission: "Kirim tugas",
};

function isDone(row?: StageRow) {
  return row?.status === "completed" || row?.status === "skipped";
}

function nodeTitle(node: Node, fallback: string) {
  return node.title?.trim() || fallback;
}

function isPracticeNode(node: Node) {
  if (node.type === "practice") return true;
  // "Coba Dulu!" is authored as a lesson node in the database, but its
  // learning objective is a hands-on experiment, so it belongs in Praktik.
  return node.type === "lesson" && /^(coba dulu!?|praktik(?:\s|$)|uji coba(?:\s|$))/i.test(node.title?.trim() ?? "");
}

export default function LessonWorkspace({
  topic,
  content,
  stages: initialStages,
  submission: initialSubmission,
  projectHistory: initialProjectHistory,
  reflection: initialReflection,
  reflectionStorageReady = false,
  quizUnlocked = false,
}: Props) {
  const router = useRouter();
  const checkQuestion = getTopicCheckQuestion(
    topic.order_index,
    content.formativeCheck,
    topic.module_id === SCRATCH_BEGINNER_MODULE_ID,
  );
  const lessonSteps = useMemo<LessonStep[]>(() => {
    const path = Array.isArray(content.learningPath) ? content.learningPath : [];
    const learningNodes = path;
    // The first authored overview node belongs inside Brief, not on a second
    // slide with the same "Ini yang Akan Kamu Buat!" heading.
    const briefNode = learningNodes[0]?.title?.trim().toLowerCase() === "ini yang akan kamu buat!"
      ? learningNodes[0]
      : undefined;
    // Keep authored reflection prompts, but render them in the single optional
    // Reflection activity after Cek Pemahaman instead of dropping them.
    const reflectionNodes = learningNodes.filter((node) =>
      node.type === "reflection" || /refleksi|reflection/i.test(node.title?.trim() ?? ""),
    );
    const challenges = learningNodes.filter((node) => node.type === "challenge");

    // Keep the authored order. Classify by learning purpose: explanation and
    // code demonstrations stay in Materi; hands-on experiments go to Praktik.
    const guidedNodes = learningNodes.filter((node) =>
      node !== briefNode &&
      !reflectionNodes.includes(node) &&
      node.type !== "challenge" &&
      !(node.type === "practice" && /^(cek pemahaman|pemeriksaan pemahaman)$/i.test(node.title?.trim() ?? "")),
    );
    // Keep authored order within each learning stage, but render all Materi
    // before Praktik so a practice slide can never be reached before Materi is done.
    const guidedSteps: LessonStep[] = [
      ...guidedNodes.filter((node) => !isPracticeNode(node)).map((node, index) => ({
        id: node.id || `materials-${index}`,
        stage: "materials" as const,
        kind: "node" as const,
        title: nodeTitle(node, `Materi ${index + 1}`),
        nodes: [node],
      })),
      ...guidedNodes.filter((node) => isPracticeNode(node)).map((node, index) => ({
        id: node.id || `practice-${index}`,
        stage: "practice" as const,
        kind: "node" as const,
        title: nodeTitle(node, `Praktik ${index + 1}`),
        nodes: [node],
      })),
    ];
    const steps: LessonStep[] = [
      { id: "brief", stage: "brief", kind: "intro", title: "Ini yang Akan Kamu Buat!", node: briefNode },
      ...(guidedSteps.length
        ? guidedSteps
        : [{
            id: "guided-overview",
            stage: "materials" as const,
            kind: "node" as const,
            title: "Kenali lalu Coba",
            nodes: [{
              title: "Kenali lalu Coba",
              content: "Buka Scratch, lalu coba gunakan blok yang berkaitan dengan topik ini. Amati hasilnya dan ubah satu hal untuk bereksperimen.",
            }],
          }]),
      { id: "check", stage: "check", kind: "check", title: "Cek Pemahaman" },
      { id: "reflection", stage: "reflection", kind: "reflection", title: "Refleksi", nodes: reflectionNodes },
      ...(challenges.length
        ? challenges.map((node, index) => ({
            id: node.id || `challenge-${index}`,
            stage: "challenge" as const,
            kind: "node" as const,
            title: nodeTitle(node, `Tantangan ${index + 1}`),
            node,
          }))
        : (content.challenge ?? []).length
          ? (content.challenge ?? []).map((challenge, index) => ({
              id: `legacy-challenge-${index}`,
              stage: "challenge" as const,
              kind: "node" as const,
              title: challenge.title || `Tantangan ${index + 1}`,
              node: {
                type: "challenge",
                title: challenge.title || `Tantangan ${index + 1}`,
                instructions: challenge.instructions,
                code: challenge.code,
                xp: challenge.xp,
              },
            }))
          : [
              {
                id: "challenge-optional",
                stage: "challenge" as const,
                kind: "node" as const,
                title: "Tantangan Opsional",
                node: {
                  type: "challenge",
                  title: "Tantangan Opsional",
                  instructions:
                    "Coba tambahkan satu ide kreatif pada proyekmu. Kamu boleh melewati tantangan ini dan langsung mengirim tugas utama.",
                },
              },
            ]),
      { id: "submission", stage: "submission", kind: "submission", title: "Kirim Tugas Utama" },
    ];
    return steps;
  }, [content]);

  const [completed, setCompleted] = useState<StageRow[]>(initialStages);
  const hasMaterialsSteps = lessonSteps.some((step) => step.stage === "materials");
  const hasPracticeSteps = lessonSteps.some((step) => step.stage === "practice");
  const firstIncompleteStage =
    stageOrder.find((key) => !isDone(initialStages.find((row) => row.stage_key === key))) ?? "submission";
  const shouldOfferReflection = isDone(initialStages.find((row) => row.stage_key === "check"))
    && !initialStages.some((row) => row.stage_key === "challenge");
  const firstDisplayStage = firstIncompleteStage === "materials" && !hasMaterialsSteps
    ? "practice"
    : firstIncompleteStage === "practice" && !hasPracticeSteps
      ? "check"
      : firstIncompleteStage;
  const firstIndex = Math.max(
    0,
    lessonSteps.findIndex((step) => step.stage === (shouldOfferReflection ? "reflection" : firstDisplayStage)),
  );
  const [stepIndex, setStepIndex] = useState(firstIndex);
  const [submission, setSubmission] = useState<Submission>(initialSubmission);
  const [projectHistory, setProjectHistory] = useState<ProjectHistoryRow[]>(initialProjectHistory ?? []);
  const [reflectionAnswers, setReflectionAnswers] = useState<ReflectionAnswers>({
    learnedToday: initialReflection?.learnedToday ?? "",
    favoritePart: initialReflection?.favoritePart ?? "",
    difficultPart: initialReflection?.difficultPart ?? "",
    updatedAt: initialReflection?.updatedAt ?? null,
  });
  const [reflectionDirty, setReflectionDirty] = useState(false);
  const [reflectionSaveStatus, setReflectionSaveStatus] = useState<"idle" | "saving" | "saved" | "error" | "unavailable">(
    reflectionStorageReady ? (initialReflection?.updatedAt ? "saved" : "idle") : "unavailable",
  );
  const reflectionRevision = useRef(0);
  const reflectionSaveQueue = useRef<Promise<void>>(Promise.resolve());
  useEffect(() => {
    setProjectHistory(initialProjectHistory ?? []);
    setSubmission(initialSubmission);
  }, [initialProjectHistory, initialSubmission]);

  // Keep the open Student workspace in sync after a Tutor reviews the project.
  const lastRefreshAt = useRef(0);
  useEffect(() => {
    if (!submission) return;
    const refreshWhenVisible = () => {
      const now = Date.now();
      if (document.visibilityState !== "visible" || now - lastRefreshAt.current < 15000) return;
      lastRefreshAt.current = now;
      router.refresh();
    };
    const interval = window.setInterval(refreshWhenVisible, 20000);
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [router, submission?.submitted_at]);

  const latestProject = projectHistory[projectHistory.length - 1] ?? null;
  const canResubmit = latestProject?.review?.decision === "revision_requested";
  const projectApproved = latestProject?.review?.decision === "approved";
  const [url, setUrl] = useState(initialSubmission?.submission_url ?? "");
  const [note, setNote] = useState(initialSubmission?.submission_note ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [feedbackTone, setFeedbackTone] = useState<"encourage" | "success">("encourage");

  useEffect(() => {
    if (!message || feedbackTone !== "success") return;
    const timeout = window.setTimeout(() => setMessage(""), 2200);
    return () => window.clearTimeout(timeout);
  }, [feedbackTone, message]);

  const [restored, setRestored] = useState(false);
  const savedCheckAnswers = initialStages.find((row) => row.stage_key === "check")?.check_answers ?? [];
  const [checkAnswers, setCheckAnswers] = useState<Record<number, string>>(() =>
    Object.fromEntries(savedCheckAnswers.map((answer, index) => [index, answer])),
  );
  const currentStep = lessonSteps[Math.min(stepIndex, lessonSteps.length - 1)];
  const currentStage = currentStep.stage;
  const visibleDisplayOrder = displayOrder.filter((key) =>
    (key !== "materials" || hasMaterialsSteps) && (key !== "practice" || hasPracticeSteps),
  );
  const stageSteps = lessonSteps.filter((step) => step.stage === currentStage);
  const stageStepIndex = stageSteps.findIndex((step) => step.id === currentStep.id);
  const currentRow = currentStage === "reflection" ? undefined : completed.find((row) => row.stage_key === currentStage);
  const storageKey = `b2b:lesson-step:${topic.id}:reflection-v1`;

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(storageKey));
      if (Number.isInteger(saved) && saved >= 0 && saved < lessonSteps.length) {
        const candidate = lessonSteps[saved];
        const candidateStageIndex = candidate.stage === "reflection"
          ? stageOrder.indexOf("check") + 1
          : stageOrder.indexOf(candidate.stage);
        const allowed = stageOrder
          .slice(0, candidateStageIndex)
          .every((key) => isDone(initialStages.find((row) => row.stage_key === key)));
        if (allowed) {
          setStepIndex(saved);
        } else {
          // A stale browser position must never reopen a stage whose server
          // prerequisite is incomplete (for example Praktik while Materi is locked).
          setStepIndex(firstIndex);
        }
      } else {
        setStepIndex(firstIndex);
      }
    } catch {
      /* Storage can be unavailable; server progress remains authoritative. */
      setStepIndex(firstIndex);
    }
    setRestored(true);
  }, [firstIndex, initialStages, lessonSteps, storageKey]);

  useEffect(() => {
    if (!restored) return;
    try {
      window.localStorage.setItem(storageKey, String(stepIndex));
    } catch {
      /* Ignore unavailable storage. */
    }
  }, [restored, stepIndex, storageKey]);

  function updateReflectionAnswer(field: "learnedToday" | "favoritePart" | "difficultPart", value: string) {
    if (value.length > 2000) return;
    reflectionRevision.current += 1;
    setReflectionAnswers((current) => ({ ...current, [field]: value }));
    setReflectionDirty(true);
  }

  useEffect(() => {
    if (!reflectionDirty) return;
    if (!reflectionStorageReady) { setReflectionSaveStatus("unavailable"); return; }
    const snapshot = { learnedToday: reflectionAnswers.learnedToday, favoritePart: reflectionAnswers.favoritePart, difficultPart: reflectionAnswers.difficultPart };
    const revision = reflectionRevision.current;
    setReflectionSaveStatus("saving");
    const timeout = window.setTimeout(() => {
      reflectionSaveQueue.current = reflectionSaveQueue.current.then(async () => {
        const response = await fetch(`/api/student/lessons/${topic.id}/reflection`, {
          method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(snapshot),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Refleksi belum tersimpan.");
        if (reflectionRevision.current === revision) { setReflectionDirty(false); setReflectionSaveStatus("saved"); }
      }).catch(() => { if (reflectionRevision.current === revision) setReflectionSaveStatus("error"); });
    }, 700);
    return () => window.clearTimeout(timeout);
  }, [reflectionAnswers, reflectionDirty, reflectionStorageReady, topic.id]);

  async function saveStage(stageKey: StageKey, status: "completed" | "skipped", answers?: string[]) {
    const existing = completed.find((row) => row.stage_key === stageKey);
    const isNewCheckAnswer = stageKey === "check" && answers?.length === 1 &&
      (existing?.check_answers?.length !== 1 || !["A", "B"].includes(existing.check_answers[0]));
    if (isDone(existing) && !isNewCheckAnswer) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`/api/student/lessons/${topic.id}/progress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stageKey,
          status,
          ...(stageKey === "check" && answers ? { checkAnswers: answers } : {}),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Progres belum dapat disimpan.");
      setCompleted((rows) =>
        rows.some((row) => row.stage_key === stageKey)
          ? rows.map((row) => (row.stage_key === stageKey ? { ...row, status, ...(stageKey === "check" && answers ? { check_answers: answers } : {}) } : row))
          : [...rows, { stage_key: stageKey, status, ...(stageKey === "check" && answers ? { check_answers: answers } : {}) }],
      );
    } catch (error) {
      throw error;
    } finally {
      setBusy(false);
    }
  }

  async function goNext() {
    if (busy || currentStep.kind === "submission") return;
    setMessage("");
    try {
      const lastInStage = stageStepIndex === stageSteps.length - 1;
      if (lastInStage && currentStage !== "reflection") {
        if (currentStage === "brief") {
          await saveStage("brief", "completed");
          if (!hasMaterialsSteps) await saveStage("materials", "completed");
          if (!hasMaterialsSteps && !hasPracticeSteps) await saveStage("practice", "completed");
        } else if (currentStage === "check") {
          const selected = checkAnswers[0];
          if (!checkQuestion || (selected !== "A" && selected !== "B")) {
            setFeedbackTone("encourage");
            setMessage("Pilih satu jawaban dulu sebelum melanjutkan.");
            return;
          }
          await saveStage(currentStage, "completed", [selected]);
        } else if (currentStage === "materials") {
          await saveStage("materials", "completed");
          if (!hasPracticeSteps) await saveStage("practice", "completed");
        } else {
          await saveStage(currentStage, "completed");
        }
      }
      setStepIndex((index) => Math.min(index + 1, lessonSteps.length - 1));
      // Progress is saved silently; avoid a distracting success toast on every slide transition.
    } catch (error) {
      setFeedbackTone("encourage");
      setMessage(error instanceof Error ? error.message : "Sebentar ya, progres belum tersimpan. Yuk coba lagi.");
    }
  }

  async function skipChallenge() {
    try {
      await saveStage("challenge", "skipped");
      const nextIndex = lessonSteps.findIndex((step) => step.stage === "submission");
      setStepIndex(nextIndex >= 0 ? nextIndex : lessonSteps.length - 1);
      setFeedbackTone("success");
      setMessage("Tantangan opsional dilewati. Sekarang kamu bisa mengirim tugas utama!");
    } catch (error) {
      setFeedbackTone("encourage");
      setMessage(error instanceof Error ? error.message : "Yuk coba tekan lagi tombol lewati tantangan.");
    }
  }

  async function submitProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`/api/student/lessons/${topic.id}/submission`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionUrl: url, submissionNote: note }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Tugas belum dapat dikirim.");
      const submittedAt = new Date().toISOString();
      setSubmission({
        submission_url: url || null,
        submission_note: note || null,
        status: result.resubmitted ? "resubmitted" : "submitted",
        submitted_at: submittedAt,
      });
      if (typeof result.submissionVersionId === "string") {
        setProjectHistory((rows) => [
          ...rows,
          {
            id: result.submissionVersionId,
            version: Number(result.version ?? rows.length + 1),
            submission_url: url || null,
            submission_note: note || null,
            submitted_at: submittedAt,
            review: null,
          },
        ]);
      }
      await saveStage("submission", "completed");
      setFeedbackTone("success");
      setMessage(
        result.resubmitted
          ? "Hebat! Revisi tugasmu berhasil dikirim. Tutor akan meninjau versi terbaru."
          : "Hore! Tugasmu berhasil dikirim. Tutor dapat meninjaunya sekarang.",
      );
    } catch (error) {
      setFeedbackTone("encourage");
      setMessage(error instanceof Error ? error.message : "Belum berhasil terkirim, yuk periksa datamu lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  const completedStagesCount = stageOrder.filter((key) =>
    isDone(completed.find((row) => row.stage_key === key)),
  ).length;
  const stageProgressPercent = Math.round((completedStagesCount / stageOrder.length) * 100);
  const stepNumber = stepIndex + 1;

  const panelStyle: React.CSSProperties = {
    background: "var(--v6-color-surface, var(--card, #fff))",
    border: "1px solid var(--v6-color-border, var(--border, #e5e7eb))",
    borderRadius: 18,
    padding: 22,
  };
  const buttonStyle: React.CSSProperties = {
    border: "1px solid var(--v6-color-border-strong, var(--border, #d1d5db))",
    borderRadius: 14,
    padding: "12px 16px",
    minHeight: 48,
    minWidth: 48,
    background: "var(--v6-color-surface, var(--card, #fff))",
    color: "var(--v6-color-text, inherit)",
    cursor: "pointer",
    fontWeight: 700,
  };

  const renderNode = (node: Node) => {
    const codeText = typeof node.code === "string" ? node.code : node.code?.content;
    const codeLanguage = typeof node.code === "object" ? node.code.language : undefined;
    const isGenericPracticeGuide = node.explanation?.trim().startsWith("Ikuti alur kerja berikut untuk membangun");
    const explanation = isGenericPracticeGuide
      ? null
      : removeRepeatedLeadingParagraphs(node.content, node.explanation);
    const cleanContent =
      node.title === "Tujuan dan Konsep Inti"
        ? (node.content ?? "").split("\n\nDi Scratch, proyek dibangun dari hubungan antara sprite")[0]
        : node.title === "Rangkuman dan Checklist Mandiri"
          ? (node.content ?? "").replace(
              /\n\nJika semua poin terpenuhi, lanjutkan ke 5 quiz topik dan selesaikan tryout proyek pada bagian Challenge\.?/i,
              "\n\nJika semua poin terpenuhi, proyek utama siap dikirim untuk ditinjau tutor.",
            )
          : node.content;
    const renderCopyParagraphs = (value?: string | null, className = "lesson-node-copy") => {
      const paragraphs = (value ?? "").split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
      return paragraphs.map((paragraph, index) => (
        <p className={className} key={index}>{paragraph}</p>
      ));
    };
    // Keep "Coba Dulu!" visually distinct as an experiment while its existing
    // stage classification and learning/progress behavior remain unchanged.
    const isExperimentNode = /^(coba dulu!?)$/i.test(node.title?.trim() ?? "");
    const nodeKind = isExperimentNode ? "experiment" : node.type === "practice" ? "practice" : node.type === "code" ? "code" : node.type === "challenge" ? "challenge" : "lesson";
    const nodeVisual = {
      lesson: { icon: "📘", label: "PAHAMI SINGKAT" },
      practice: { icon: "🛠️", label: "LANGSUNG COBA" },
      experiment: { icon: "💡", label: "COBA DULU" },
      code: { icon: "🧩", label: "CONTOH BLOK" },
      challenge: { icon: "🚀", label: "MISI BONUS" },
    }[nodeKind];
    return (
      <article className={`lesson-node lesson-node--${nodeKind}`} key={node.id ?? node.title} aria-label={nodeKind === "challenge" ? "Tantangan topik" : undefined}>
        <header className="lesson-node-header">
          <span className="lesson-node-icon" aria-hidden="true">{nodeVisual.icon}</span>
          <div className="lesson-node-heading">
            <p className="lesson-node-kicker">
              {/tips|variasi|eksplorasi/i.test(node.title ?? "") ? "TIPS & VARIASI" : /kode lengkap|program lengkap/i.test(node.title ?? "") ? "KODE LENGKAP" : nodeVisual.label}
            </p>
            <h3>{node.title || "Langkah Pembelajaran"}</h3>
            {nodeKind === "challenge" && node.xp ? <span className="lesson-node-xp">+{node.xp} XP</span> : null}
          </div>
        </header>
        <div className="lesson-node-body">
          {renderCopyParagraphs(cleanContent)}
          {explanation && (
            <aside className="lesson-node-explanation">
              <span className="lesson-node-callout-label">💡 INGAT!</span>
              {renderCopyParagraphs(explanation)}
            </aside>
          )}
          {node.instructions && (
            <div className="lesson-node-instructions">
              <span aria-hidden="true">👉</span>
              <p className="lesson-node-copy">{node.instructions}</p>
            </div>
          )}
          {codeText && (
            <div className="lesson-code-wrap">
              <div className="lesson-code-header">
                <span className="lesson-code-language"><span aria-hidden="true">🧩</span> {nodeKind === "challenge" ? "CONTOH BLOK SCRATCH" : codeLanguage || "CONTOH BLOK"}</span>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(codeText);
                      setFeedbackTone("success");
                      setMessage("Tersalin");
                    } catch {
                      setFeedbackTone("encourage");
                      setMessage("Kode belum bisa disalin. Kamu tetap bisa membacanya dan menyusun blok di Scratch.");
                    }
                  }}
                  className="lesson-code-copy"
                  aria-label={nodeKind === "challenge" ? "Salin contoh kode tantangan" : `Salin kode untuk ${node.title || "langkah ini"}`}
                >
                  <span aria-hidden="true">📋</span> Salin kode
                </button>
              </div>
              {[29, 32, 34].includes(topic.module_id) ? <ScratchBlockPreview code={codeText} /> : <pre><code>{codeText}</code></pre>}
            </div>
          )}
          {nodeKind === "challenge" && (
            <p className="lesson-node-challenge-hint">Tidak harus langsung berhasil. Coba, jalankan proyek, lalu perhatikan apa yang terjadi. Kamu boleh meminta bantuan Tutor.</p>
          )}
          {node.options && (
            <ul className="lesson-node-options">
              {node.options.map((option, index) => (
                <li key={index}><span aria-hidden="true">✓</span>{option}</li>
              ))}
            </ul>
          )}
        </div>
      </article>
    );
  };

  return (
    <main className="page lesson-workspace lesson-slide-mode">
      <Link className="lesson-workspace-back" href="/student/lessons">
        ← Kembali ke Peta Petualangan
      </Link>
      <h1
        className="lesson-topic-heading"
        style={{ margin: "12px 0 16px", fontSize: "clamp(1.5rem, 3vw, 2rem)", lineHeight: 1.2, fontWeight: 800 }}
      >
        {topic.title}
      </h1>
      <section className="lesson-workspace-progress lesson-slide-progress" aria-label="Progres langkah belajar" style={panelStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <strong>
            {currentStage === "reflection" ? "Refleksi opsional" : `Tahap ${stageOrder.indexOf(currentStage) + 1} dari ${stageOrder.length}`} · Posisi langkah {stepNumber} dari{" "}
            {lessonSteps.length}
          </strong>
          <span style={{ fontSize: 13, opacity: 0.8 }}>
            Tahap workflow selesai: {completedStagesCount}/{stageOrder.length} ({stageProgressPercent}%)
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Progres tahap workflow"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={stageProgressPercent}
          style={{
            height: 10,
            borderRadius: 99,
            background: "var(--muted, #e5e7eb)",
            overflow: "hidden",
            marginTop: 10,
          }}
        >
          <div
            style={{
              width: `${stageProgressPercent}%`,
              height: "100%",
              borderRadius: 99,
              background: "var(--v6-color-accent-lime-strong, var(--v6-color-primary, #1d4ed8))",
              transition: "width .2s ease",
            }}
          />
        </div>

        <small style={{ display: "block", marginTop: 10, lineHeight: 1.5, opacity: 0.75 }}>
          Materi dan Praktik dipelajari pada tahap terpisah. Refleksi hanya muncul sekali setelah Cek Pemahaman.
        </small>

        <nav
          className="quest-workflow-map"
          aria-label="Jalur misi belajar"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 0,
            overflowX: "auto",
            padding: "18px 4px 12px",
            marginTop: 8,
            scrollbarWidth: "thin",
          }}
        >
          {visibleDisplayOrder.map((key, idx) => {
            const row = key === "reflection" ? undefined : completed.find((item) => item.stage_key === key);
            const reflectionDone = [reflectionAnswers.learnedToday, reflectionAnswers.favoritePart, reflectionAnswers.difficultPart].some((answer) => answer.trim().length > 0);
            const done = key === "reflection" ? reflectionDone : isDone(row);
            const isCurrent = key === currentStage;
            const persistedStagesBefore = stageOrder.filter((stage) => visibleDisplayOrder.indexOf(stage) < idx);
            const prevStagesDone = persistedStagesBefore.every((prevKey) => isDone(completed.find((item) => item.stage_key === prevKey)));
            // Current visual position is not an unlock grant: only completed
            // stages or satisfied prerequisites may be opened.
            const canJump = key === "reflection" ? prevStagesDone : done || prevStagesDone;
            const targetStep = lessonSteps.findIndex((step) => step.stage === key);
            const statusText = key === "reflection"
              ? (reflectionDone ? "Ada cerita" : "Opsional")
              : row?.status === "completed" ? "Selesai" : row?.status === "skipped" ? "Dilewati" : isCurrent ? "Misi aktif" : "Terkunci";
            const nodeIcon: Record<DisplayStageKey, string> = {
              brief: "🧭",
              materials: "📖",
              practice: "🛠️",
              check: "💡",
              reflection: "💬",
              challenge: "🎁",
              submission: "🏁",
            };
            return (
              <div key={key} style={{ display: "flex", alignItems: "flex-start", flex: "0 0 auto" }}>
                <button
                  type="button"
                  disabled={!canJump || targetStep < 0 || busy}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-label={`${key === "check" ? "Cek" : stageLabels[key]}: ${statusText}`}
                  onClick={() => {
                    if (targetStep >= 0) {
                      setStepIndex(targetStep);
                      setMessage("");
                    }
                  }}
                  style={{
                    width: 94,
                    minHeight: 112,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: 7,
                    padding: "4px 5px",
                    border: 0,
                    borderRadius: 14,
                    background: isCurrent ? "var(--v6-color-primary-soft, #dbeafe)" : "transparent",
                    color: "inherit",
                    opacity: canJump ? 1 : 0.48,
                    cursor: canJump ? "pointer" : "not-allowed",
                    font: "inherit",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 54,
                      height: 54,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "50%",
                      fontSize: 25,
                      background: done
                        ? "var(--v6-color-success-soft, #dcfce7)"
                        : isCurrent
                          ? "var(--v6-color-primary, #2563eb)"
                          : "var(--surface, var(--muted, #eef2f7))",
                      color: done ? "var(--v6-color-success-text, #14532D)" : isCurrent ? "var(--v6-color-on-primary, #FFFFFF)" : "inherit",
                      border: isCurrent ? "3px solid var(--v6-color-primary, #2563eb)" : "2px solid var(--border, #d1d5db)",
                      boxShadow: isCurrent ? "0 0 0 5px color-mix(in srgb, var(--v6-color-primary, #2563eb) 16%, transparent)" : done ? "0 3px 0 var(--v6-color-success-border, #86efac)" : "0 3px 0 var(--border, #d1d5db)",
                    }}
                  >
                    {done ? "⭐" : nodeIcon[key]}
                  </span>
                  <strong style={{ minHeight: 30, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, lineHeight: 1.25, textAlign: "center" }}>
                    {key === "challenge" ? "Bonus · Opsional" : stageLabels[key]}
                  </strong>
                  <small style={{ minHeight: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, lineHeight: 1.2, textAlign: "center", color: isCurrent ? "var(--v6-color-primary-text, var(--v6-color-primary, #125FC0))" : "var(--v6-color-text-muted, #5E6B64)" }}>
                    {key === "reflection"
                      ? (reflectionDone ? "✓ Ada cerita" : canJump ? "Opsional" : "🔒 Terkunci")
                      : done ? "✓ Selesai" : isCurrent ? "● Misi aktif" : "🔒 Terkunci"}
                  </small>
                </button>
                {idx < visibleDisplayOrder.length - 1 && (
                  <span
                    aria-hidden="true"
                    style={{
                      width: 20,
                      height: 5,
                      flex: "0 0 20px",
                      borderRadius: 99,
                      margin: "27px -2px 0",
                      background: done ? "var(--v6-color-success, #22c55e)" : "var(--border, #cbd5e1)",
                    }}
                  />
                )}
              </div>
            );
          })}
        </nav>

        <p className="mpin-eyebrow" style={{ margin: "14px 0 4px" }}>
          {currentStage === "challenge"
            ? "BONUS OPSIONAL · DI LUAR 6 TAHAP WAJIB"
            : `${stageLabels[currentStage].toUpperCase()} · LANGKAH ${stageStepIndex + 1} DARI ${stageSteps.length}`}
        </p>
        <h2
          className="lesson-current-step-title"
          style={{ textAlign: "center" }}
        >
          {currentStep.kind === "node" ? (currentStage === "challenge" ? "Misi Tantangan" : (currentStep.nodes?.[0] && isPracticeNode(currentStep.nodes[0])) ? "Saatnya Mencoba" : "Kenali Konsepnya") : currentStep.title}
        </h2>
      </section>

      <section key={currentStep.id} className={`lesson-stage-panel lesson-slide-card lesson-stage-card lesson-stage-card--${currentStep.kind === "node" ? (currentStep.nodes?.[0]?.title?.trim().toLowerCase() === "coba dulu!" || currentStep.nodes?.[0]?.title?.trim().toLowerCase() === "coba dulu" ? "experiment" : currentStage === "challenge" ? "challenge" : currentStep.nodes?.[0]?.type === "practice" ? "practice" : currentStep.nodes?.[0]?.type === "code" ? "code" : "lesson") : currentStep.kind}`} aria-label="Slide pembelajaran saat ini" style={panelStyle}>
        {currentStep.kind === "intro" && (
          <>
            {content.introduction?.title && content.introduction.title !== currentStep.title && (
              <h3>{content.introduction.title}</h3>
            )}
            {content.introduction?.analogy && (
              <p style={{ margin: "8px 0", padding: "10px 14px", borderRadius: 12, background: "var(--v6-color-primary-soft, #fff7ed)", lineHeight: 1.6 }}>
                <strong>Analogi:</strong> {content.introduction.analogy}
              </p>
            )}
            <p style={{ lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
              {content.introduction?.description || topic.description ||
                "Di akhir topik ini, kamu akan menyelesaikan proyek Scratch sesuai tujuan belajar."}
            </p>
            {currentStep.node?.content && (
              <p aria-label="Gambaran misi topik" style={{ lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
                {currentStep.node.content}
              </p>
            )}
            <p>
              Kenali misi lewat Brief, pahami konsepnya di Materi, lalu ikuti setiap langkah Praktik secara berurutan.
              Setelah itu, cek pemahamanmu, coba tantangan bonus, dan kirim hasil karyamu.
            </p>
            {Array.isArray(content.objectives) && content.objectives.length > 0 && (
              <section aria-label="Tujuan belajar" style={{ marginTop: 16 }}>
                <h4 style={{ margin: "0 0 8px", fontSize: 18 }}>Tujuan belajar</h4>
                <ol style={{ paddingLeft: 22, lineHeight: 1.7 }}>
                  {content.objectives.map((objective, index) => (
                    <li key={index}>{objective}</li>
                  ))}
                </ol>
              </section>
            )}
            {content.project?.title && (
              <section
                aria-label="Hasil misi"
                style={{ marginTop: 18, padding: 18, borderRadius: 14, border: "1px solid var(--v6-color-border, var(--border, #d1d5db))", background: "var(--v6-color-primary-soft, var(--muted, #f3f4f6))" }}
              >
                <p className="mpin-eyebrow" style={{ marginBottom: 6 }}>HASIL MISI TOPIK INI</p>
                <h4 style={{ margin: "0 0 8px", fontSize: 18 }}>{content.project.title}</h4>
                {content.project.description && <p style={{ margin: 0, lineHeight: 1.65 }}>{content.project.description}</p>}
              </section>
            )}
            <aside className="lesson-tips-callout">
              <strong>Tips Belajar</strong>
              <p style={{ marginBottom: 0 }}>
                Kamu boleh membuka kembali tahap yang sudah selesai. Membaca ulang materi tidak mengubah progres atau
                hasil proyekmu.
              </p>
            </aside>
          </>
        )}
        {currentStep.kind === "node" && (
          <div className="lesson-node-stack" style={{ display: "grid", gap: 18 }}>
            {(currentStep.nodes ?? (currentStep.node ? [currentStep.node] : [])).map((node, index) => (
              <div key={node.id ?? `${currentStep.id}-node-${index}`}>{renderNode(node)}</div>
            ))}
          </div>
        )}
        {currentStep.kind === "check" && (
          <>
            <p>
              Pilih satu jawaban yang paling tepat. Setelah memilih, kamu langsung melihat penjelasannya.
              Ini latihan santai, bukan nilai Kuis.
            </p>
            {checkQuestion ? (
              <fieldset
                style={{
                  padding: 16,
                  border: "1px solid var(--v6-color-border, var(--border, #d1d5db))",
                  borderRadius: 14,
                  margin: "14px 0",
                  display: "grid",
                  gap: 12,
                  minWidth: 0,
                }}
              >
                <legend style={{ padding: "0 6px", fontWeight: 800, lineHeight: 1.5 }}>
                  {checkQuestion.question}
                </legend>
                {checkQuestion.options.map((option) => (
                  <label
                    key={option.id}
                    className={
                      checkAnswers[0] !== option.id
                        ? "lesson-check-option"
                        : checkAnswers[0] === checkQuestion.correctOption
                          ? "lesson-check-option lesson-check-option--correct"
                          : "lesson-check-option lesson-check-option--wrong"
                    }
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: 14,
                      minHeight: 52,
                      border: "1px solid var(--v6-color-border, var(--border, #d1d5db))",
                      borderRadius: 12,
                      background: "var(--v6-color-surface, #fff)",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="radio"
                      name={`check-answer-${topic.id}`}
                      value={option.id}
                      checked={checkAnswers[0] === option.id}
                      onChange={() => setCheckAnswers({ 0: option.id })}
                      style={{ width: 20, height: 20, flex: "0 0 auto" }}
                    />
                    <span><strong>{option.id}.</strong> {option.label}</span>
                  </label>
                ))}
                {(checkAnswers[0] === "A" || checkAnswers[0] === "B") && (
                  <aside
                    role="status"
                    aria-live="polite"
                    className={
                      checkAnswers[0] === checkQuestion.correctOption
                        ? "lesson-check-feedback lesson-check-feedback--correct"
                        : "lesson-check-feedback lesson-check-feedback--wrong"
                    }
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      color: "var(--v6-color-text, inherit)",
                    }}
                  >
                    <strong>{checkAnswers[0] === checkQuestion.correctOption ? "Hebat, jawabanmu tepat!" : "Belum tepat, yuk coba lagi!"}</strong>
                    <p style={{ margin: "6px 0 0", lineHeight: 1.65 }}>
                      {checkAnswers[0] === checkQuestion.correctOption
                        ? checkQuestion.correctFeedback
                        : checkQuestion.incorrectFeedback}
                    </p>
                  </aside>
                )}
              </fieldset>
            ) : (
              <p role="status">Pertanyaan untuk topik ini belum tersedia. Hubungi Tutor sebelum melanjutkan.</p>
            )}
            <p>
              Cek Pemahaman tidak diberi skor dan tidak mengurangi kesempatan Kuis. Kamu boleh mengganti pilihan sebelum lanjut.
            </p>
          </>
        )}
        {currentStep.kind === "reflection" && (
          <section aria-label="Refleksi siswa" style={{ display: "grid", gap: 16 }}>
            {(currentStep.nodes ?? []).map((node, index) => (
              <div key={node.id ?? `reflection-prompt-${index}`}>{renderNode(node)}</div>
            ))}
            <div>
              <p style={{ margin: "0 0 6px", color: "var(--v6-color-text-muted, #5E6B64)" }}>Ceritakan pengalaman belajarmu. Tidak ada jawaban benar atau salah.</p>
              <p style={{ margin: 0, fontSize: 14 }}>Jawab dengan singkat atau panjang. Kamu boleh melewati bagian ini.</p>
            </div>
            {!reflectionStorageReady && <p role="status" style={{ margin: 0, padding: 12, borderRadius: 12, background: "var(--v6-color-surface-muted, #f3f4f6)" }}>Penyimpanan refleksi belum tersedia di lingkungan ini. Jawaban belum dapat disimpan.</p>}
            {([
              ["learnedToday", "Apa hal baru yang kamu pelajari hari ini?", "Aku belajar..."],
              ["favoritePart", "Bagian mana yang paling kamu sukai?", "Aku paling suka..."],
              ["difficultPart", "Bagian mana yang masih terasa sulit?", "Bagian yang masih sulit..."],
            ] as const).map(([field, question, placeholder], index) => (
              <label key={field} style={{ display: "grid", gap: 8, padding: 16, border: "1px solid var(--v6-color-border, var(--border, #e5e7eb))", borderRadius: 16, background: "var(--v6-color-surface, var(--card, #fff))" }}>
                <strong style={{ fontSize: 16 }}>{index + 1}. {question}</strong>
                <textarea rows={4} maxLength={2000} disabled={!reflectionStorageReady} value={reflectionAnswers[field]}
                  onChange={(event) => updateReflectionAnswer(field, event.target.value)} placeholder={placeholder}
                  style={{ width: "100%", minHeight: 112, resize: "vertical", padding: 14, borderRadius: 12, border: "1px solid var(--v6-color-border, var(--border, #d1d5db))", background: "var(--v6-color-surface-muted, var(--muted, #f8fafc))", color: "inherit", font: "inherit", lineHeight: 1.6 }} />
                <small style={{ textAlign: "right", color: "var(--v6-color-text-muted, #5E6B64)" }}>{reflectionAnswers[field].length}/2000</small>
              </label>
            ))}
            <p role="status" aria-live="polite" style={{ margin: 0, fontSize: 13, color: "var(--v6-color-text-muted, #5E6B64)" }}>
              {reflectionSaveStatus === "saving" ? "Menyimpan jawaban..." : reflectionSaveStatus === "saved" ? "✓ Jawaban tersimpan otomatis." : reflectionSaveStatus === "error" ? "Belum tersimpan. Periksa koneksi lalu coba ubah jawaban lagi." : reflectionSaveStatus === "unavailable" ? "Penyimpanan belum aktif." : "Jawaban akan tersimpan otomatis."}
            </p>
          </section>
        )}
        {currentStep.kind === "submission" && (
          <>
            {content.project?.title && <h3 style={{ margin: "0 0 8px" }}>{content.project.title}</h3>}
            {content.project?.description && (
              <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{content.project.description}</p>
            )}
            {content.project?.instructions && (
              <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{content.project.instructions}</p>
            )}
            {content.project?.referenceUrl && (
              <p>
                <a href={content.project.referenceUrl} target="_blank" rel="noreferrer">
                  Buka referensi proyek
                </a>
              </p>
            )}
            <p>
              "Periksa kembali tautan atau catatan tugas sebelum dikirim. Setelah terkirim, bukti proyek akan disimpan dengan aman."
            </p>
            {submission && !canResubmit ? (
              <div>
                <MissionCelebration
                  title={projectApproved ? "Misi Tuntas! Karyamu Disetujui Tutor" : "Hebat! Tugas Berhasil Dikirim"}
                  subtitle="Langkah belajarmu tersimpan rapi. Kamu bisa meninjau kembali materi kapan saja."
                />
                <div style={{ padding: 16, borderRadius: 14, background: "var(--v6-color-surface-muted, var(--muted, #f3f4f6))" }}>
                  <strong>
                    {projectApproved
                      ? "Keren! Tugasmu disetujui Tutor"
                      : "Tugas sudah terkirim · Menunggu peninjauan Tutor"}
                  </strong>
                {submission.submission_url && (
                  <p>
                    <a href={submission.submission_url} target="_blank" rel="noreferrer">
                      Buka tautan proyek
                    </a>
                  </p>
                )}
                {submission.submission_note && <p style={{ whiteSpace: "pre-wrap" }}>{submission.submission_note}</p>}
                {latestProject?.review && (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--border, #d1d5db)" }}>
                    <strong>
                      {latestProject.review.decision === "approved"
                        ? "Catatan Tutor"
                        : "Yuk perbaiki bersama sesuai catatan Tutor"}
                    </strong>
                    <p style={{ whiteSpace: "pre-wrap", marginBottom: 4 }}>{latestProject.review.feedback}</p>
                    <small>{formatJakartaDateTime(latestProject.review.reviewed_at)}</small>
                  </div>
                )}
                <small style={{ display: "block", marginTop: 10 }}>
                  Riwayat pengumpulan dan penilaian tetap tersimpan.
                </small>
                {quizUnlocked ? (
                  <div style={{ marginTop: 16 }}>
                    <Link className="v6-btn v6-btn--primary" href={`/student/lessons/${topic.id}/quiz`}>
                      Lanjut ke Kuis Topik →
                    </Link>
                  </div>
                ) : null}
                </div>
              </div>
            ) : (
              <form onSubmit={submitProject} style={{ display: "grid", gap: 12 }}>
                {canResubmit && (
                  <div
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      background: "var(--v6-color-encourage-soft, #fef3c7)",
                      border: "1px solid var(--v6-color-encourage-border, #fcd34d)",
                      color: "var(--v6-color-encourage-text, #78350f)",
                    }}
                  >
                    <strong>Tutor memberi masukan untuk revisi · Versi {latestProject?.version}</strong>
                    <p style={{ whiteSpace: "pre-wrap", marginBottom: 4 }}>{latestProject?.review?.feedback}</p>
                    <small>Semangat! Perbaiki proyek sesuai catatan Tutor lalu kirim ulang. Versi lama tetap tersimpan.</small>
                  </div>
                )}
                <label style={{ display: "grid", gap: 6 }}>
                  Tautan proyek (opsional)
                  <input
                    type="url"
                    value={url}
                    onChange={(event) => setUrl(event.target.value)}
                    maxLength={2048}
                    placeholder="https://scratch.mit.edu/projects/..."
                    style={{
                      minHeight: 48,
                      padding: "0 12px",
                      border: "1px solid var(--border, #d1d5db)",
                      borderRadius: 12,
                    }}
                  />
                </label>
                <label style={{ display: "grid", gap: 6 }}>
                  Catatan proyek (opsional)
                  <textarea
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    maxLength={5000}
                    rows={4}
                    placeholder="Ceritakan hasil karyamu atau bagian yang ingin ditinjau..."
                    style={{ padding: 12, border: "1px solid var(--border, #d1d5db)", borderRadius: 12 }}
                  />
                </label>
                <button
                  type="submit"
                  disabled={busy || (!url.trim() && !note.trim())}
                  style={{
                    ...buttonStyle,
                    background: "var(--v6-color-primary-btn, #1573E2)",
                    color: "var(--v6-color-on-primary, #ffffff)",
                    border: 0,
                    justifySelf: "start",
                  }}
                >
                  {busy ? "Mengirim..." : canResubmit ? "Kirim revisi tugas" : "Kirim tugas utama"}
                </button>
              </form>
            )}
            {projectHistory.length > 0 && (
              <details style={{ marginTop: 18 }}>
                <summary style={{ cursor: "pointer", fontWeight: 700 }}>
                  Riwayat proyek ({projectHistory.length} versi)
                </summary>
                <ol style={{ display: "grid", gap: 10, paddingLeft: 22 }}>
                  {projectHistory.map((item) => (
                    <li key={item.id}>
                      <strong>Versi {item.version}</strong> · {formatJakartaDateTime(item.submitted_at)}
                      {item.review && (
                        <p style={{ margin: "4px 0", whiteSpace: "pre-wrap" }}>
                          {item.review.decision === "approved" ? "Disetujui" : "Masukan revisi"} —{" "}
                          {item.review.feedback}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </>
        )}

        {message && (
          <p
            role="status"
            aria-live="polite"
            style={{
              position: feedbackTone === "success" ? "fixed" : "relative",
              left: feedbackTone === "success" ? "50%" : undefined,
              bottom: feedbackTone === "success" ? 24 : undefined,
              transform: feedbackTone === "success" ? "translateX(-50%)" : undefined,
              zIndex: feedbackTone === "success" ? 1000 : undefined,
              marginTop: feedbackTone === "success" ? 0 : 16,
              padding: "10px 18px",
              borderRadius: 999,
              background:
                feedbackTone === "success"
                  ? "var(--v6-color-success-soft, #dcfce7)"
                  : "var(--v6-color-encourage-soft, #fef3c7)",
              border:
                feedbackTone === "success"
                  ? "1px solid var(--v6-color-success-border, #86efac)"
                  : "1px solid var(--v6-color-encourage-border, #fcd34d)",
              color:
                feedbackTone === "success"
                  ? "var(--v6-color-success-text, #14532d)"
                  : "var(--v6-color-encourage-text, #78350f)",
              fontWeight: 600,
            }}
          >
            {message}
          </p>
        )}
        <div className="lesson-workspace-actions lesson-slide-actions">
          {stepIndex > 0 && (
            <button
              type="button"
              style={buttonStyle}
              disabled={busy}
              onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
            >
              ← Sebelumnya
            </button>
          )}
          {currentStep.kind === "submission" ? (
            submission ? (
              quizUnlocked ? (
                <Link className="v6-btn v6-btn--primary" href={`/student/lessons/${topic.id}/quiz`}>
                  Kerjakan Kuis Topik →
                </Link>
              ) : (
                <Link className="v6-btn v6-btn--secondary" href="/student/lessons">
                  Kembali ke Peta Petualangan
                </Link>
              )
            ) : null
          ) : (
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {currentStage === "challenge" && !isDone(currentRow) && (
                <button type="button" style={buttonStyle} disabled={busy} onClick={skipChallenge}>
                  Lewati tantangan
                </button>
              )}
              <button
                type="button"
                style={{
                  ...buttonStyle,
                  background: "var(--v6-color-primary-btn, #1573E2)",
                  color: "var(--v6-color-on-primary, #ffffff)",
                  border: 0,
                }}
                disabled={busy}
                onClick={goNext}
              >
                {busy
                  ? "Menyimpan..."
                  : currentStage === "challenge" && stageStepIndex === stageSteps.length - 1
                    ? "Lanjut ke Kirim tugas →"
                    : currentStage === "reflection"
                      ? "Lanjut ke Tantangan →"
                      : "Selanjutnya →"}
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
