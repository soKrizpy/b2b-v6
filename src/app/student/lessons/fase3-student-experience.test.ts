import { beforeEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const mocks = vi.hoisted(() => ({
  createSupabaseAdminClient: vi.fn(),
  from: vi.fn(),
  rpc: vi.fn(),
  getReleasedTopicIdsForTopic: vi.fn(),
  queries: [] as Array<{ table: string; selectCols?: string }>,
}));

vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));
vi.mock("@/lib/lesson-engine/student", () => ({
  BEGIN_TO_SCRATCH_MODULE_ID: 29,
  getReleasedTopicIdsForTopic: mocks.getReleasedTopicIdsForTopic,
}));
vi.mock("@/lib/lesson-engine/report-validation", () => ({
  isCompleteTutorReport: () => true,
}));
vi.mock("@/lib/lesson-engine/storage", () => ({
  isOperationalLessonEngineEnabled: () => false,
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) =>
    createElement("a", { href, ...props }, children),
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }),
}));

import {
  BEGIN_TO_SCRATCH_MODULE_ID,
  BEGIN_TO_SCRATCH_TOTAL_TOPICS,
  FINAL_BOSS_MAX_ATTEMPTS,
  QUIZ_MAX_ATTEMPTS,
} from "@/lib/constants/curriculum";
import { canUnlockFinalBoss, resolveQuestNodeState } from "@/lib/lesson-engine/quest-map-state";
import { getQuizAttemptSnapshot, getStudentQuizData } from "@/lib/lesson-engine/quiz";
import { getStudentNextStep, summarizeStudentDashboard } from "@/lib/student/dashboard";
import QuestMapPanel from "./quest-map-dialog";
import ModuleEnrollmentPanel from "./module-enrollment-panel";
import LessonWorkspace from "./[topicId]/workspace";
import QuizRunner from "./[topicId]/quiz/quiz-runner";
import FinalBossRunner from "./final-boss/final-boss-runner";
import StudentDashboardLoading from "../loading";
import StudentLessonsLoading from "./loading";

function makeQuizBuilder(table: string, attemptCount: number) {
  const record = { table, selectCols: "" };
  mocks.queries.push(record);
  const builder: Record<string, unknown> = {};
  for (const method of ["eq", "not", "order", "limit", "upsert"]) {
    builder[method] = () => builder;
  }
  builder.select = (cols: string) => {
    record.selectCols = cols;
    return builder;
  };
  let response: { data: unknown; error: unknown } = { data: null, error: null };
  if (table === "topics") {
    response = {
      data: {
        id: 28,
        title: "Kucing Berjalan",
        lesson_content: {
          quiz: Array.from({ length: 5 }, (_, idx) => ({
            question: `Soal ${idx + 1}`,
            options: ["Opsi A", "Opsi B", "Opsi C", "Opsi D"],
            answer_index: 2,
            explanation: "Penjelasan rahasia server",
          })),
        },
      },
      error: null,
    };
  } else if (table === "stage3_test_student_topic_submissions") {
    response = { data: { id: "sub-1", status: "submitted" }, error: null };
  } else if (table === "stage3_test_session_reports") {
    response = { data: { id: "rep-1", status: "submitted", submitted_at: "2026-12-08T10:00:00Z" }, error: null };
  } else if (table === "stage3_test_topic_quiz_attempts") {
    const rows = Array.from({ length: attemptCount }, (_, idx) => ({
      id: `att-${idx + 1}`,
      topic_id: 28,
      attempt_num: idx + 1,
      score: idx === 0 ? 60 : 80,
      submitted_at: "2026-12-08T10:00:00Z",
    }));
    response = { data: rows.length === 1 && attemptCount === 1 ? rows : rows, error: null };
    if (attemptCount === 1) {
      builder.maybeSingle = () => Promise.resolve({ data: rows[0], error: null });
    }
  } else if (table === "stage3_test_topic_quiz_feedback_progress") {
    response = {
      data: {
        current_question_index: 0,
        answers: [],
        last_feedback_question_index: null,
        last_feedback: null,
      },
      error: null,
    };
  } else if (table === "stage3_test_topic_quiz_attempt_snapshots") {
    response = {
      data: {
        quiz_snapshot: {
          quizVersion: 1,
          questions: Array.from({ length: 5 }, (_, idx) => ({
            question: `Soal ${idx + 1}`,
            options: ["A", "B", "C", "D"],
            answer_index: 3,
            explanation: "Pembahasan",
          })),
        },
      },
      error: null,
    };
  }
  if (!builder.maybeSingle) {
    builder.maybeSingle = () => Promise.resolve(response);
  }
  builder.then = (resolve: (value: typeof response) => unknown) => Promise.resolve(response).then(resolve);
  return builder;
}

describe("Fase 3 student learning flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.queries.length = 0;
    process.env.SUPABASE_SECRET_KEY = "test-only-signing-secret";
    mocks.getReleasedTopicIdsForTopic.mockResolvedValue([28]);
    mocks.createSupabaseAdminClient.mockReturnValue({ from: mocks.from, rpc: mocks.rpc });
  });

  it("derives all 16 topic states cleanly and gates Final Boss until all 16 are completed", () => {
    expect(BEGIN_TO_SCRATCH_MODULE_ID).toBe(29);
    expect(BEGIN_TO_SCRATCH_TOTAL_TOPICS).toBe(16);
    expect(resolveQuestNodeState({ released: false })).toBe("locked");
    expect(resolveQuestNodeState({ released: true, stageCount: 0 })).toBe("available");
    expect(resolveQuestNodeState({ released: true, stageCount: 2 })).toBe("in_progress");
    expect(resolveQuestNodeState({ released: true, completed: true })).toBe("completed");

    const fifteenDone = Array.from({ length: 16 }, (_, idx) => (idx < 15 ? "completed" : "in_progress")) as Array<
      "locked" | "available" | "in_progress" | "completed"
    >;
    const sixteenDone = Array.from({ length: 16 }, () => "completed") as Array<
      "locked" | "available" | "in_progress" | "completed"
    >;
    expect(canUnlockFinalBoss(fifteenDone)).toBe(false);
    expect(canUnlockFinalBoss(sixteenDone)).toBe(true);
  });

  it("renders 16 Quest Map topic cards and wires aria-expanded + aria-controls on module cards", () => {
    const nodes = Array.from({ length: 16 }, (_, idx) => ({
      id: idx + 100,
      orderIndex: idx + 1,
      title: `Pulau ${idx + 1}`,
      engineTopicId: `scratch-${idx + 1}`,
      state: idx === 0 ? ("completed" as const) : idx === 1 ? ("available" as const) : ("locked" as const),
      stageCount: idx === 0 ? 6 : 0,
    }));
    const modules = [
      {
        id: "29",
        title: "Scratch Beginner",
        status: "active" as const,
        completedCount: 1,
        totalTopics: 16,
        progressPercent: 6,
        topics: nodes.map((n) => ({ id: n.id, title: n.title, orderIndex: n.orderIndex, state: n.state })),
      },
    ];

    const mapHtml = renderToStaticMarkup(createElement(QuestMapPanel, { modules, questNodes: nodes, finalBossUnlocked: false }));
    expect(mapHtml).toContain("Jelajahi Semua Misi");
    expect(mapHtml).toContain('href="/student/lessons/100"');
    expect(mapHtml).toContain('aria-label="Topik 3: Pulau 3, Terkunci" aria-disabled="true"');
    expect(mapHtml).not.toContain('href="/student/lessons/102"');

    const enrollmentHtml = renderToStaticMarkup(createElement(ModuleEnrollmentPanel, { modules }));
    expect(enrollmentHtml).toContain('aria-expanded="false"');
    expect(enrollmentHtml).toContain('aria-controls="module-topic-detail-29"');
    expect(enrollmentHtml).toContain('id="module-topic-detail-29"');
  });

  it("never sends Quiz answer keys in getStudentQuizData or getQuizAttemptSnapshot", async () => {
    mocks.from.mockImplementation((table: string) => makeQuizBuilder(table, 1));

    const quizData = await getStudentQuizData("student-a", 28);
    expect(quizData).not.toBeNull();
    expect(quizData?.questions).toHaveLength(5);
    const quizJson = JSON.stringify(quizData);
    expect(quizJson).not.toMatch(/answer_index|correctAnswerIndex|correctOption|correct_option|correctAnswer/i);

    mocks.from.mockImplementation((table: string) => {
      const builder = makeQuizBuilder(table, 1);
      if (table === "stage3_test_topic_quiz_attempts") {
        builder.maybeSingle = () =>
          Promise.resolve({
            data: { id: "att-1", topic_id: 28, score: 80, attempt_num: 1, submitted_at: "2026-12-08T10:00:00Z" },
            error: null,
          });
      }
      return builder;
    });
    const snapshot = await getQuizAttemptSnapshot("student-a", "att-1");
    expect(snapshot).not.toBeNull();
    expect(JSON.stringify(snapshot)).not.toMatch(/answer_index|correctAnswerIndex|correctOption|correct_option|correctAnswer/i);
  });

  it("shows remaining attempts, best score, and limit lock at 2 attempts in QuizRunner & FinalBossRunner", () => {
    expect(QUIZ_MAX_ATTEMPTS).toBe(2);
    expect(FINAL_BOSS_MAX_ATTEMPTS).toBe(2);

    const quizOneAttempt = renderToStaticMarkup(
      createElement(QuizRunner, {
        topic: { id: 28, title: "Kucing Berjalan" },
        questions: Array.from({ length: 5 }, (_, idx) => ({
          id: idx + 1,
          question: `Soal ${idx + 1}`,
          options: ["A", "B", "C", "D"],
        })),
        attempts: [{ attemptNumber: 1, score: 80, submittedAt: "2026-12-08T10:00:00Z" }],
        bestScore: 80,
        feedbackToken: "tok",
        questionIndex: 0,
        savedAnswers: [],
        resumeFeedback: null,
      }),
    );
    expect(quizOneAttempt).toContain("Sisa kesempatan: <strong>1</strong> dari 2");
    expect(quizOneAttempt).toContain("Nilai terbaik: <strong>80/100</strong>");

    const quizExhausted = renderToStaticMarkup(
      createElement(QuizRunner, {
        topic: { id: 28, title: "Kucing Berjalan" },
        questions: [],
        attempts: [
          { attemptNumber: 1, score: 60, submittedAt: "2026-12-08T10:00:00Z" },
          { attemptNumber: 2, score: 80, submittedAt: "2026-12-08T11:00:00Z" },
        ],
        bestScore: 80,
        feedbackToken: null,
        questionIndex: 0,
        savedAnswers: [],
        resumeFeedback: null,
      }),
    );
    expect(quizExhausted).toContain("Sisa kesempatan: <strong>0</strong> dari 2");
    expect(quizExhausted).toContain("Kesempatan Kuis sudah selesai");

    const bossExhausted = renderToStaticMarkup(
      createElement(FinalBossRunner, {
        title: "Ujian Begin to Scratch",
        questions: Array.from({ length: 20 }, (_, idx) => ({
          id: idx + 1,
          questionText: `Boss ${idx + 1}`,
          options: ["A", "B", "C", "D"] as [string, string, string, string],
        })),
        initialAttempts: [
          { attemptNumber: 1, score: 75, bestScore: 75, totalQuestions: 20, correctCount: 15, submittedAt: "2026-12-08T10:00:00Z" },
          { attemptNumber: 2, score: 90, bestScore: 90, totalQuestions: 20, correctCount: 18, submittedAt: "2026-12-08T11:00:00Z" },
        ],
      }),
    );
    expect(bossExhausted).toContain("Sisa kesempatan: 0 dari 2");
    expect(bossExhausted).toContain("90/100");
    expect(bossExhausted).toContain("Luar biasa!");
  });

  it("hides long project instructions from the Brief for every topic while keeping the mission outcome", () => {
    const longInstructions = "Fitur wajib: sprite mengganti kostum empat kali memakai ulangi (4) dan kostum berikutnya; ada tunggu di setiap langkah.";
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 28, module_id: 29, module_title: "Scratch Beginner", title: "Kucing Berjalan", description: "Topik 1", order_index: 0, engine_topic_id: "beginner-scratch-01" },
      content: {
        learningPath: [],
        challenge: [],
        project: { title: "Animasi Kostum", description: "Buat animasi sederhana.", instructions: longInstructions },
        estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "in_progress" }],
      submission: null,
      projectHistory: [],
      quizUnlocked: false,
    }));

    expect(html).not.toContain("PETUNJUK BRIEF");
    expect(html).not.toContain(longInstructions);
    expect(html).toContain("HASIL MISI TOPIK INI");
    expect(html).toContain("Animasi Kostum");
    expect(html).toContain("Buat animasi sederhana.");
  });

  it("renders all 6 workspace stages with completion status and next-step guidance", () => {
    const html = renderToStaticMarkup(
      createElement(LessonWorkspace, {
        topic: { id: 28, module_id: 29, module_title: "Scratch Beginner", title: "Kucing Berjalan", description: "Topik 1", order_index: 0, engine_topic_id: "beginner-scratch-01" },
        content: { learningPath: [], challenge: [], project: null, estimatedDurationMinutes: 45 },
        stages: [
          { stage_key: "brief", status: "completed" },
          { stage_key: "materials", status: "in_progress" },
        ],
        submission: null,
        projectHistory: [],
        quizUnlocked: false,
      }),
    );
    expect(html).not.toContain("TOPIK 1");
    expect(html).toContain("Tahap workflow selesai: 1/6 (17%)");
    expect(html).toContain("Progres tahap workflow");
    expect(html).toContain('aria-label="Jalur misi belajar"');
    expect(html).toContain('aria-label="Brief: Selesai"');
    expect(html).toContain('aria-label="Materi: Misi aktif"');
    expect(html).not.toContain('aria-label="Praktik: Terkunci"');
    expect(html).not.toContain("Materi + Praktik");
    expect(html).toContain('aria-label="Cek: Terkunci"');
    expect(html).toContain('aria-label="Refleksi: Opsional"');
    expect(html).toContain('aria-label="Tantangan: Terkunci"');
    expect(html).toContain('aria-label="Kirim tugas: Terkunci"');
    expect(html).toContain("⭐");
    expect(html).toContain("📖");
    expect(html).toContain("🏁");
    expect(html).toContain("🔒 Terkunci");
    expect(html).not.toContain("Langkah berikutnya");
    expect(html).not.toContain("lesson-next-guidance");
    expect(html).toContain("lesson-slide-mode");
    expect(html).toContain("lesson-slide-card");
    expect(html).toContain("lesson-slide-actions");
  });

  it("preserves authored learning-node order as individual steps and removes pre-check Reflection nodes", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 28, module_id: 29, module_title: "Scratch Beginner", title: "Kucing Berjalan", description: "Topik 1", order_index: 0, engine_topic_id: "beginner-scratch-01" },
      content: {
        learningPath: [
          { id: "lesson-a", type: "lesson", title: "Kenali Blok Gerak", content: "Blok gerak membuat sprite berpindah. Pilih blok sesuai arah yang kamu mau.\n\nPenjelasan tambahan yang tidak harus langsung dibaca." },
          { id: "practice-a", type: "practice", title: "Coba Gerakkan Sprite", content: "Tarik blok gerak ke area kode lalu jalankan." },
          { id: "reflection-old", type: "practice", title: "Refleksi Sebelum Cek", content: "Konten refleksi lama tidak boleh muncul." },
          { id: "code-a", type: "code", title: "Contoh Blok", code: "move 10 steps" },
        ],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain("Blok gerak membuat sprite berpindah.");
    expect(html).not.toContain("Contoh kode praktik");

    expect(html).not.toContain("Coba Gerakkan Sprite");
    expect(html).not.toContain("Tarik blok gerak ke area kode lalu jalankan.");
    expect(html).not.toContain("Contoh Blok");
    expect(html).toContain("Posisi langkah 2 dari 8");
    expect(html).toContain("Penjelasan tambahan yang tidak harus langsung dibaca.");
    expect(html).toContain('aria-label="Materi: Misi aktif"');
    expect(html).toContain('aria-label="Praktik: Terkunci"');
    expect(html).not.toContain("Baca penjelasan tambahan");
    expect(html).not.toContain("<details");
    expect(html).not.toContain("Refleksi Sebelum Cek");
    expect(html).not.toContain("Konten refleksi lama tidak boleh muncul.");
    expect(html.match(/aria-label="Refleksi: Opsional"/g) ?? []).toHaveLength(1);
  });

  it("keeps practice accessible when a topic has no authored materials node", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 319, module_id: 29, module_title: "Scratch Beginner", title: "Gerak Sprite", description: null, order_index: 2, engine_topic_id: "scratch-beginner-03" },
      content: {
        learningPath: [{ id: "practice-only", type: "practice", title: "Coba Gerakkan Sprite", content: "Tarik blok gerak lalu jalankan." }],
        challenge: [], project: null, estimatedDurationMinutes: 30,
      },
      stages: [{ stage_key: "brief", status: "completed" }, { stage_key: "materials", status: "in_progress" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain('aria-label="Praktik: Misi aktif"');
    expect(html).not.toContain('aria-label="Materi: Terkunci"');
    expect(html).toContain("Coba Gerakkan Sprite");
    expect(html).toContain("Posisi langkah 2 dari 6");
  });

  it("folds the first authored overview into Brief instead of showing a duplicate slide", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 146, module_id: 29, module_title: "Scratch Beginner", title: "Mengenal Scratch", description: "Deskripsi topik", order_index: 0, engine_topic_id: "scratch-foundation-01" },
      content: {
        learningPath: [
          { id: "node-01", type: "lesson", title: "Ini yang Akan Kamu Buat!", content: "Dua tokoh akan menyapa saat bendera hijau diklik." },
          { id: "node-02", type: "lesson", title: "Mengenal Area Kerja", content: "Panggung dan sprite." },
        ],
        challenge: [], project: { title: "Kartu Perkenalan", description: "Dua tokoh menyapa." }, estimatedDurationMinutes: 45,
      },
      stages: [], submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain("Dua tokoh akan menyapa saat bendera hijau diklik.");
    expect(html.match(/Ini yang Akan Kamu Buat!/g) ?? []).toHaveLength(1);
    expect(html).toContain('aria-label="Materi: Terkunci"');
    expect(html).not.toContain("Mengenal Area Kerja");
  });

  it("classifies hands-on Coba Dulu lesson nodes as Praktik", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 146, module_id: 29, module_title: "Scratch Beginner", title: "Mengenal Scratch", description: null, order_index: 0, engine_topic_id: "scratch-foundation-01" },
      content: {
        learningPath: [
          { id: "overview", type: "lesson", title: "Ini yang Akan Kamu Buat!", content: "Buat dua tokoh." },
          { id: "try", type: "lesson", title: "Coba Dulu!", content: "Jalankan satu blok untuk melihat hasilnya." },
        ],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }, { stage_key: "materials", status: "completed" }, { stage_key: "practice", status: "in_progress" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain('aria-label="Praktik: Misi aktif"');
    expect(html).toContain("lesson-node--experiment");
    expect(html).toContain("COBA DULU");
    expect(html).toContain("Coba Dulu!");
    expect(html).toContain("Jalankan satu blok untuk melihat hasilnya.");
  });

  it("preserves each topic's authored reflection prompt inside the optional Reflection stage", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 146, module_id: 29, module_title: "Scratch Beginner", title: "Mengenal Scratch", description: null, order_index: 0, engine_topic_id: "scratch-foundation-01" },
      content: {
        learningPath: [
          { id: "overview", type: "lesson", title: "Ini yang Akan Kamu Buat!", content: "Buat dua tokoh." },
          { id: "reflection", type: "practice", title: "Refleksi", content: "Apa fungsi bendera hijau? Apa beda katakan dan katakan selama dua detik?" },
        ],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [
        { stage_key: "brief", status: "completed" },
        { stage_key: "materials", status: "completed" },
        { stage_key: "practice", status: "completed" },
        { stage_key: "check", status: "completed" },
      ],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain("Apa fungsi bendera hijau?");
    expect(html).toContain("Apa hal baru yang kamu pelajari hari ini?");
    expect(html.match(/aria-label="Refleksi siswa"/g) ?? []).toHaveLength(1);
  });

  it("renders Scratch-style blocks for Beginner and Intermediate topics while keeping non-Scratch modules unchanged", () => {
    const renderTopic = (orderIndex: number, moduleId = 29) => renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: {
        id: 146 + orderIndex,
        module_id: moduleId,
        module_title: moduleId === 29 ? "Scratch Beginner" : "Other Module",
        title: orderIndex === 0 ? "Mengenal Scratch" : `Topik ${orderIndex + 1}`,
        description: null,
        order_index: orderIndex,
        engine_topic_id: `scratch-foundation-${String(orderIndex + 1).padStart(2, "0")}`,
      },
      content: {
        learningPath: [
          { id: "overview", type: "lesson", title: "Ini yang Akan Kamu Buat!", content: "Dua tokoh akan menyapa." },
          { id: "blocks", type: "lesson", title: "Susun Blok", content: "Coba susun blok berikut.", code: "Sprite Kucing:\\nketika bendera hijau diklik\\ngerak 10 langkah\\nkatakan [Halo!] selama (2) detik" },
        ],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }, { stage_key: "materials", status: "in_progress" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    for (const orderIndex of [0, 1, 7, 15]) {
      const html = renderTopic(orderIndex);
      expect(html, `Scratch Beginner topic ${orderIndex + 1}`).toContain("scratch-block-preview");
      expect(html).toContain("scratch-block--event");
      expect(html).toContain("scratch-block--motion");
      expect(html).toContain("scratch-block--looks");
      expect(html).toContain("scratch-block-label");
      expect(html).not.toContain("<pre>");
    }

    const otherModule = renderTopic(0, 30);
    expect(otherModule).toContain("<pre>");
    expect(otherModule).not.toContain("scratch-block-preview");
  });



  it("colors Scratch Intermediate List blocks, List reporters, and custom blocks", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 198, module_id: 32, module_title: "Scratch Intermediate", title: "Mengenal List dan Kumpulan Data", description: null, order_index: 0, engine_topic_id: "scratch-intermediate-01" },
      content: {
        learningPath: [{
          id: "intermediate-list", type: "code", title: "Contoh Pengelola List",
          content: "Simpan pasangan nama dan kategori hewan.",
          code: "Sprite Pengelola:\\nketika bendera hijau diklik\\natur [Indeks Pilihan] ke (1)\\ntambahkan [Kucing] ke [Koleksi Hewan]\\nsay (item (Indeks Pilihan) dari [Koleksi Hewan])\\nganti item (Indeks Pilihan) dari [Koleksi Hewan] dengan (Nama Hewan Baru)\\nhapus (Indeks Pilihan) dari [Koleksi Hewan]\\nDefinisi [Periksa Jawaban]\\njika <(Jawaban Pemain) = (item (Nomor Soal) dari [Kunci Jawaban])> maka\\n  ubah [Skor] sebesar (1)\\nend",
        }],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain("scratch-block--variable");
    expect(html).toContain("scratch-block-reporter--variable");
    expect(html).toContain("scratch-block--custom");
    expect(html).toContain("scratch-block--control");
    expect(html).toContain("scratch-block--event");
    expect(html).toContain("scratch-block-label");
    expect(html).not.toContain("<pre>");
  });

  it("renders Scratch Advance code with the same colored block system", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 230, module_id: 34, module_title: "Scratch Advance", title: "State Machine dan Arsitektur Perilaku", description: null, order_index: 0, engine_topic_id: "scratch-advance-01" },
      content: {
        learningPath: [{
          id: "advance-state-machine", type: "code", title: "Pengendali State",
          content: "Gunakan satu variabel State untuk mengatur perilaku agen.",
          code: "Sprite Pengendali:\nketika bendera hijau diklik\natur [State] ke [Idle]\nselamanya\n  jika <(State) = [Explore]> maka\n    siarkan [Mulai Jelajah]\n  end\n(lebih besar (Skor) (5))\nDefinisi [Pindah State]"},
        ],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain("scratch-block-preview");
    expect(html).toContain("scratch-block--event");
    expect(html).toContain("scratch-block--variable");
    expect(html).toContain("scratch-block--control");
    expect(html).toContain("scratch-block--operator");
    expect(html).toContain("scratch-block--custom");
    expect(html).toContain("scratch-block-label");
    expect(html).not.toContain("<pre>");
  });

  it("renders a standalone x/y coordinate pair as one colored Motion block", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 153, module_id: 29, module_title: "Scratch Beginner", title: "Operator, Perbandingan, dan Angka Acak", description: null, order_index: 7, engine_topic_id: "scratch-foundation-08" },
      content: {
        learningPath: [{
          id: "safe-position", type: "lesson", title: "Batas Posisi Aman",
          content: "Gunakan batas posisi berikut.",
          code: "Batas posisi yang aman:\nx: (pilih acak (-200) sampai (200))\ny: (pilih acak (-150) sampai (150))",
        }],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html.match(/scratch-block--motion/g) ?? []).toHaveLength(1);
    expect(html).toContain("scratch-block-reporter");
    expect(html).toContain("x:");
    expect(html).toContain("y:");
    expect(html).not.toContain(">y: (pilih acak");
  });

  it("renders random reporters as green inline blocks and combines x/y coordinates in one Motion block", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 153, module_id: 29, module_title: "Scratch Beginner", title: "Operator, Perbandingan, dan Angka Acak", description: null, order_index: 7, engine_topic_id: "scratch-foundation-08" },
      content: {
        learningPath: [{
          id: "random-position", type: "lesson", title: "Pilih Acak",
          content: "Atur posisi Bintang secara acak.",
          code: "Sprite Bintang:\\n(pilih acak (1) sampai (10))\\npergi ke x: (pilih acak (-200) sampai (200))\\ny: (pilih acak (-150) sampai (150))",
        }],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain("scratch-block-reporter");
    expect(html).toContain("scratch-block--operator");
    expect(html).toContain(">(pilih acak (1) sampai (10))</span>");
    expect(html).toContain(">(pilih acak (-200) sampai (200))</span>");
    expect(html).toContain(">(pilih acak (-150) sampai (150))</span>");
    expect(html).toContain("pergi ke x:");
    expect(html).toContain("y:");
    expect(html.match(/scratch-block--motion/g) ?? []).toHaveLength(1);
    expect(html).not.toContain(">y: (pilih acak");
  });

  it("colors Scratch sensing, sound, control, looks, event, and variable blocks", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 153, module_id: 29, module_title: "Scratch Beginner", title: "Efek Suara dan Umpan Balik Game", description: null, order_index: 14, engine_topic_id: "scratch-foundation-15" },
      content: {
        learningPath: [{
          id: "full-block-families", type: "practice", title: "Contoh Kode",
          content: "Uji respons saat sprite menyentuh target.",
          code: "when green flag clicked\\natur [Score] ke 0\\nforever\\n  if <touching [Target]?> then\\n    start sound [berhasil]\\n    change [color] effect by 25\\n    tunggu sampai <not <touching [Target]?>>\\n    change [Score] by 1\\n    siarkan [Mulai]\\n    sembunyikan\\n    pergi ke x: pilih acak (-200) sampai (200)\\n    y: pilih acak (-150) sampai (150)\\n  end",
        }],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));
    for (const kind of ["event", "variable", "control", "sound", "looks"]) {
      expect(html).toContain("scratch-block--" + kind);
    }
    expect(html).toContain("scratch-block-reporter--sensing");
    expect(html).toContain("touching [Target]?");
    expect(html).toContain("siarkan [Mulai]");
    expect(html).toContain("scratch-block-reporter");
    expect(html).toContain("pilih acak (-200) sampai (200)");
  });

  it("renders code examples for lesson and practice nodes, not only code-type nodes", () => {
    const renderNode = (node: { id: string; type: string; title: string; content: string; code: string }) =>
      renderToStaticMarkup(createElement(LessonWorkspace, {
        topic: { id: 153, module_id: 29, module_title: "Scratch Beginner", title: "Operator, Perbandingan, dan Angka Acak", description: null, order_index: 7, engine_topic_id: "scratch-foundation-08" },
        content: {
          learningPath: [node],
          challenge: [], project: null, estimatedDurationMinutes: 45,
        },
        stages: [{ stage_key: "brief", status: "completed" }],
        submission: null, projectHistory: [], quizUnlocked: false,
      }));

    const lessonHtml = renderNode({
      id: "comparison", type: "lesson", title: "Operator Perbandingan",
      content: "Bandingkan nilai Skor.", code: "<(Skor) > (5)>",
    });
    const practiceHtml = renderNode({
      id: "test-values", type: "practice", title: "Uji Acak",
      content: "Coba Skor 4, 5, dan 6.",
      code: "Skor 4 → Terus kumpulkan!\\nSkor 5 → Terus kumpulkan!\\nSkor 6 → Hebat!",
    });

    expect(lessonHtml).toContain("Salin kode");
    expect(lessonHtml).toContain("&lt;(Skor) &gt; (5)&gt;");
    expect(practiceHtml).toContain("Salin kode");
    expect(practiceHtml).toContain("Skor 4");
    expect(practiceHtml).toContain("Skor 6");
  });

  it("shows optional Reflection after Cek Pemahaman without adding a workflow completion requirement", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 28, module_id: 29, module_title: "Scratch Beginner", title: "Kucing Berjalan", description: "Topik 1", order_index: 0, engine_topic_id: "beginner-scratch-01" },
      content: { learningPath: [], challenge: [], project: null, estimatedDurationMinutes: 45 },
      stages: [
        { stage_key: "brief", status: "completed" },
        { stage_key: "materials", status: "completed" },
        { stage_key: "practice", status: "completed" },
        { stage_key: "check", status: "completed" },
      ],
      submission: null, projectHistory: [],
      reflection: { learnedToday: "Aku belajar sprite.", favoritePart: "", difficultPart: "", updatedAt: null },
      reflectionStorageReady: true,
      quizUnlocked: false,
    }));
    expect(html).toContain("Apa hal baru yang kamu pelajari hari ini?");
    expect(html).toContain("Bagian mana yang paling kamu sukai?");
    expect(html).toContain("Bagian mana yang masih terasa sulit?");
    expect(html).toContain("Tidak ada jawaban benar atau salah.");
    expect(html).toContain("Tahap workflow selesai: 4/6 (67%)");
    expect(html).toContain("Aku belajar sprite.");
    expect(html).not.toContain("Cek Pemahaman tidak diberi skor");
  });

  it("lets students continue when all reflection answers are empty", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 28, module_id: 29, module_title: "Scratch Beginner", title: "Kucing Berjalan", description: "Topik 1", order_index: 0, engine_topic_id: "beginner-scratch-01" },
      content: { learningPath: [], challenge: [], project: null, estimatedDurationMinutes: 45 },
      stages: [
        { stage_key: "brief", status: "completed" },
        { stage_key: "materials", status: "completed" },
        { stage_key: "practice", status: "completed" },
        { stage_key: "check", status: "completed" },
      ],
      submission: null, projectHistory: [],
      reflection: { learnedToday: "", favoritePart: "", difficultPart: "", updatedAt: null },
      reflectionStorageReady: true,
      quizUnlocked: false,
    }));
    expect(html).toContain("Lanjut ke Tantangan →");
    expect(html).toContain("Tahap workflow selesai: 4/6 (67%)");
    expect(html).not.toContain("Pilih satu jawaban dulu sebelum melanjutkan.");
  });

  it("uses stored database lesson content for Scratch Beginner", () => {
    const html = renderToStaticMarkup(
      createElement(LessonWorkspace, {
        topic: { id: 301, module_id: 29, module_title: "Scratch Beginner", title: "Topik 1", description: "Deskripsi dari database", order_index: 0, engine_topic_id: "scratch-beginner-01" },
        content: {
          learningPath: [{ id: "scratch-db-lesson", type: "lesson", title: "Materi dari Modul 29", content: "Konten resmi dari database Modul 29." }],
          challenge: [], project: null, estimatedDurationMinutes: 45,
        },
        stages: [{ stage_key: "brief", status: "completed" }],
        submission: null, projectHistory: [], quizUnlocked: false,
      }),
    );

    expect(html).toContain("Materi dari Modul 29");
    expect(html).toContain("Konten resmi dari database Modul 29.");
    expect(html).not.toContain("Buat kucing yang berjalan bolak-balik");
  });

  it("presents each topic's optional challenge as a named bonus mission with its own instructions and XP", () => {
    const html = renderToStaticMarkup(
      createElement(LessonWorkspace, {
        topic: { id: 309, module_id: 29, module_title: "Scratch Beginner", title: "Robot Pengantar Pesan", description: "Buat dua robot saling mengirim pesan.", order_index: 8, engine_topic_id: "scratch-beginner-09" },
        content: {
          learningPath: [],
          challenge: [{ title: "Pesan Rahasia", instructions: "Tambahkan pesan kedua yang hanya muncul setelah menerima broadcast.", code: "when this sprite clicked\\nbroadcast [pesan kedua]", xp: 15 }],
          project: null,
          estimatedDurationMinutes: 45,
        },
        stages: [
          { stage_key: "brief", status: "completed" },
          { stage_key: "materials", status: "completed" },
          { stage_key: "practice", status: "completed" },
          { stage_key: "check", status: "completed" },
          { stage_key: "challenge", status: "in_progress" },
        ],
        submission: null, projectHistory: [], quizUnlocked: false,
      }),
    );
    expect(html).toContain('aria-label="Tantangan topik"');
    expect(html).toContain("MISI BONUS");
    expect(html).toContain("lesson-node--challenge");
    expect(html).toContain("Kamu boleh meminta bantuan Tutor.");
    expect(html).toContain("Pesan Rahasia");
    expect(html).toContain("Tambahkan pesan kedua yang hanya muncul setelah menerima broadcast.");
    expect(html).toContain("+15 XP");
    expect(html).toContain("CONTOH BLOK SCRATCH");
    expect(html).toContain("broadcast [pesan kedua]");
    expect(html).toContain("aria-label=\"Salin contoh kode tantangan\"");
    expect(html).toContain("Kamu boleh meminta bantuan Tutor.");
  });

  it("uses the same Challenge renderer for authored learning-path challenge nodes", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 320, module_id: 29, module_title: "Scratch Beginner", title: "Kebun Kupu-Kupu", description: null, order_index: 4, engine_topic_id: "scratch-beginner-05" },
      content: {
        learningPath: [{
          id: "challenge-node",
          type: "challenge",
          title: "Kebun Kupu-Kupu",
          instructions: "Buat tiga kupu-kupu dengan kecepatan berbeda.",
          code: "glide to mouse-pointer",
          xp: 20,
        }],
        challenge: [], project: null, estimatedDurationMinutes: 40,
      },
      stages: [
        { stage_key: "brief", status: "completed" },
        { stage_key: "materials", status: "completed" },
        { stage_key: "practice", status: "completed" },
        { stage_key: "check", status: "completed" },
        { stage_key: "challenge", status: "in_progress" },
      ],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain('aria-label="Tantangan topik"');
    expect(html).toContain("lesson-node--challenge");
    expect(html).toContain("Kebun Kupu-Kupu");
    expect(html).toContain("Buat tiga kupu-kupu dengan kecepatan berbeda.");
    expect(html).toContain("+20 XP");
    expect(html).toContain("glide to mouse-pointer");
    expect(html).toContain('aria-label="Salin contoh kode tantangan"');
  });

  it("shows the topic-specific project outcome and lets students copy its code example", () => {
    const topic = {
      id: 301, module_id: 29, module_title: "Scratch Beginner", title: "Robot Pengantar Pesan",
      description: "Buat dua robot saling mengirim pesan.", order_index: 8, engine_topic_id: "scratch-beginner-09",
    };
    const missionHtml = renderToStaticMarkup(
      createElement(LessonWorkspace, {
        topic,
        content: {
          learningPath: [],
          challenge: [],
          project: { title: "Percakapan Dua Robot", description: "Buat Robot A dan Robot B saling merespons pesan." },
          estimatedDurationMinutes: 45,
        },
        stages: [], submission: null, projectHistory: [], quizUnlocked: false,
      }),
    );
    expect(missionHtml).toContain('aria-label="Hasil misi"');
    expect(missionHtml).toContain("Percakapan Dua Robot");
    expect(missionHtml).toContain("Robot A dan Robot B");

    const codeHtml = renderToStaticMarkup(
      createElement(LessonWorkspace, {
        topic,
        content: {
          learningPath: [{ id: "robot-code", type: "lesson", title: "Kirim pesan", content: "Susun blok broadcast.", code: "when this sprite clicked\\nsay [Halo!]\\nbroadcast [pesan]" }],
          challenge: [], project: null, estimatedDurationMinutes: 45,
        },
        stages: [{ stage_key: "brief", status: "completed" }],
        submission: null, projectHistory: [], quizUnlocked: false,
      }),
    );
    expect(codeHtml).toContain('aria-label="Salin kode untuk Kirim pesan"');
    expect(codeHtml).toContain("Salin kode");
    expect(codeHtml).toContain("broadcast");
  });

  it("keeps the redundant topic-number hero out of the student workspace", () => {
    const renderTopicNumber = (orderIndex: number) =>
      renderToStaticMarkup(
        createElement(LessonWorkspace, {
          topic: {
            id: orderIndex + 146,
            module_id: 29,
            module_title: "Scratch Beginner",
            title: `Topik ${orderIndex + 1}`,
            description: null,
            order_index: orderIndex,
            engine_topic_id: `scratch-beginner-${String(orderIndex + 1).padStart(2, "0")}`,
          },
          content: { learningPath: [], challenge: [], project: null, estimatedDurationMinutes: null },
          stages: [],
          submission: null,
          projectHistory: [],
          quizUnlocked: false,
        }),
      );

    expect(renderTopicNumber(0)).not.toContain("TOPIK 1");
    expect(renderTopicNumber(15)).not.toContain("TOPIK 16");
  });

  it("reports completed workflow stages independently from the current slide position", () => {
    const stages = ["brief", "materials", "practice", "check", "challenge", "submission"].map((stage_key) => ({
      stage_key: stage_key as "brief" | "materials" | "practice" | "check" | "challenge" | "submission",
      status: "completed" as const,
    }));
    const learningPath = Array.from({ length: 12 }, (_, index) => ({
      id: `node-${index + 1}`,
      type: index < 7 ? "lesson" : "practice",
      title: `Node ${index + 1}`,
      content: `Konten node ${index + 1}`,
    }));
    const html = renderToStaticMarkup(
      createElement(LessonWorkspace, {
        topic: {
          id: 146,
          module_id: 29,
          module_title: "Scratch Beginner",
          title: "Mengenal Scratch",
          description: null,
          order_index: 0,
          engine_topic_id: "scratch-beginner-01",
        },
        content: { learningPath, challenge: [], project: null, estimatedDurationMinutes: null },
        stages,
        submission: null,
        projectHistory: [],
        quizUnlocked: false,
      }),
    );

    expect(html).toContain("Tahap workflow selesai: 6/6 (100%)");
    expect(html).toContain('aria-valuenow="100"');
    expect(html).toContain("Posisi langkah 17 dari 17");
  });

  it("derives Final Boss as the next step when all 16 topics are completed", () => {
    const topics = Array.from({ length: 16 }, (_, idx) => ({
      id: idx + 28,
      title: `Topik ${idx + 1}`,
      order_index: idx + 1,
      status: "Evaluasi selesai",
      stageCount: 6,
      attemptCount: 2,
      tutorNote: null,
      tutorReportSubmittedAt: null,
    }));
    const summary = summarizeStudentDashboard(topics);
    expect(getStudentNextStep(summary)).toMatchObject({
      href: "/student/lessons/final-boss",
      actionLabel: "Buka Final Boss",
    });
  });

  it("keeps Praktik locked until the Materi stage is completed", () => {
    const html = renderToStaticMarkup(createElement(LessonWorkspace, {
      topic: { id: 151, module_id: 29, module_title: "Scratch Beginner", title: "Sensing dan Kondisi if/else", description: null, order_index: 5, engine_topic_id: "scratch-foundation-06" },
      content: {
        learningPath: [
          { id: "materi-1", type: "lesson", title: "Kenali Sensing", content: "Materi pengenalan." },
          { id: "praktik-1", type: "practice", title: "Coba Deteksi Sentuhan", content: "Uji sentuhan." },
        ],
        challenge: [], project: null, estimatedDurationMinutes: 45,
      },
      stages: [{ stage_key: "brief", status: "completed" }],
      submission: null, projectHistory: [], quizUnlocked: false,
    }));

    expect(html).toContain('aria-label="Materi: Misi aktif"');
    expect(html).toContain('aria-label="Praktik: Terkunci"');
    expect(html).toContain("Tahap 2 dari 6");
  });

  it("renders accessible loading skeletons", () => {
    const dashSkeleton = renderToStaticMarkup(createElement(StudentDashboardLoading));
    const mapSkeleton = renderToStaticMarkup(createElement(StudentLessonsLoading));
    expect(dashSkeleton).toContain('aria-busy="true"');
    expect(mapSkeleton).toContain('aria-busy="true"');
  });
});
