import { BEGIN_TO_SCRATCH_TOTAL_TOPICS } from "@/lib/constants/curriculum";

export type StudentDashboardTopic = {
  id: number;
  title: string;
  order_index: number;
  status: string;
  stageCount: number;
  attemptCount: number;
  tutorNote: string | null;
  tutorReportSubmittedAt: string | null;
};

export type StudentDashboardSummary = {
  totalTopics: number;
  completedTopics: number;
  inProgressTopics: number;
  waitingTutorTopics: number;
  progressPercent: number;
  nextTopic: StudentDashboardTopic | null;
  latestFeedback: {
    topicId: number;
    topicTitle: string;
    note: string;
    submittedAt: string | null;
  } | null;
};

export type StudentNextStepAction = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
};

export function summarizeStudentDashboard(topics: StudentDashboardTopic[], totalPublishedTopics = topics.length): StudentDashboardSummary {
  const completedTopics = topics.filter((topic) => topic.status === "Evaluasi selesai").length;
  const feedback = topics
    .filter((topic) => Boolean(topic.tutorNote?.trim()))
    .slice()
    .sort((a, b) => {
      const at = a.tutorReportSubmittedAt ? new Date(a.tutorReportSubmittedAt).getTime() : 0;
      const bt = b.tutorReportSubmittedAt ? new Date(b.tutorReportSubmittedAt).getTime() : 0;
      return bt - at;
    })[0] ?? null;

  return {
    totalTopics: Math.max(topics.length, Number.isSafeInteger(totalPublishedTopics) ? totalPublishedTopics : topics.length),
    completedTopics,
    inProgressTopics: topics.filter(
      (topic) => topic.status === "Sedang dipelajari" || topic.status === "Quiz kesempatan kedua",
    ).length,
    waitingTutorTopics: topics.filter((topic) => topic.status === "Menunggu laporan tutor").length,
    progressPercent: totalPublishedTopics > 0 ? Math.round((completedTopics / Math.max(topics.length, totalPublishedTopics)) * 100) : 0,
    nextTopic: topics.find((topic) => topic.status !== "Evaluasi selesai") ?? null,
    latestFeedback:
      feedback && feedback.tutorNote
        ? {
            topicId: feedback.id,
            topicTitle: feedback.title,
            note: feedback.tutorNote,
            submittedAt: feedback.tutorReportSubmittedAt,
          }
        : null,
  };
}

export function getStudentNextStep(summary: StudentDashboardSummary): StudentNextStepAction {
  const next = summary.nextTopic;

  if (next) {
    if (next.status === "Quiz tersedia") {
      return {
        eyebrow: "LANGKAH BERIKUTNYA · QUIZ",
        title: `Kerjakan Quiz: ${next.title}`,
        description: "Laporan Tutor sudah siap! Yuk jawab 5 pertanyaan Quiz untuk menuntaskan topik ini.",
        actionLabel: "Kerjakan Quiz",
        href: `/student/lessons/${next.id}/quiz`,
      };
    }

    if (next.status === "Quiz kesempatan kedua") {
      return {
        eyebrow: "LANGKAH BERIKUTNYA · QUIZ",
        title: `Kesempatan Kedua Quiz: ${next.title}`,
        description: "Kamu masih punya 1 kesempatan lagi. Nilai terbaik dari kedua percobaan akan disimpan!",
        actionLabel: "Coba Kesempatan Kedua",
        href: `/student/lessons/${next.id}/quiz`,
      };
    }

    if (next.status === "Menunggu laporan tutor") {
      return {
        eyebrow: "LANGKAH BERIKUTNYA · PETA PETUALANGAN",
        title: `Proyek ${next.title} Sudah Terkirim`,
        description: "Keren! Sambil menunggu Tutormu mengirim laporan sesi, yuk lihat Peta Petualanganmu.",
        actionLabel: "Buka Peta Petualangan",
        href: "/student/lessons",
      };
    }

    if (next.status === "Sedang dipelajari") {
      return {
        eyebrow: "LANGKAH BERIKUTNYA · LANJUTKAN",
        title: `Lanjutkan Topik: ${next.title}`,
        description: "Ayo lanjutkan langkah belajar yang sedang berjalan sampai proyekmu siap dikirim!",
        actionLabel: "Lanjutkan Topik",
        href: `/student/lessons/${next.id}`,
      };
    }

    return {
      eyebrow: "LANGKAH BERIKUTNYA · TOPIK BARU",
      title: `Mulai Topik Baru: ${next.title}`,
      description: "Pulau baru sudah terbuka untukmu. Yuk baca misi awalnya dan mulai berkarya!",
      actionLabel: "Buka Topik Baru",
      href: `/student/lessons/${next.id}`,
    };
  }

  if (
    summary.totalTopics >= BEGIN_TO_SCRATCH_TOTAL_TOPICS &&
    summary.completedTopics >= BEGIN_TO_SCRATCH_TOTAL_TOPICS
  ) {
    return {
      eyebrow: "LANGKAH BERIKUTNYA · FINAL BOSS",
      title: "Tantangan Terakhir: Final Boss",
      description: "Hebat! Seluruh 16 pulau Begin to Scratch sudah selesai. Saatnya menaklukkan Final Boss!",
      actionLabel: "Buka Final Boss",
      href: "/student/lessons/final-boss",
    };
  }

  return {
    eyebrow: "LANGKAH BERIKUTNYA · PETA PETUALANGAN",
    title: "Jelajahi Peta Petualangan",
    description:
      summary.totalTopics === 0
        ? "Buka Peta Petualangan untuk melihat pulau belajarmu dan modul yang aktif."
        : "Semua topik yang terbuka sudah tuntas! Buka Peta Petualangan untuk melihat perjalananmu.",
    actionLabel: "Buka Peta Petualangan",
    href: "/student/lessons",
  };
}
