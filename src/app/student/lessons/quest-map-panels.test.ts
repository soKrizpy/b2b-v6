import { beforeEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) =>
    createElement("a", { href, ...props }, children),
}));

import QuestMapPanel from "./quest-map-dialog";
import ModuleEnrollmentPanel from "./module-enrollment-panel";
import type { StudentEnrolledModule } from "@/lib/student/enrolled-modules";
import type { StudentQuestNode } from "@/lib/lesson-engine/quest-map";

const topic = (id: number, state: StudentQuestNode["state"]): StudentQuestNode => ({
  id,
  orderIndex: id,
  title: `Topik ${id}`,
  engineTopicId: `engine-${id}`,
  state,
  stageCount: state === "completed" ? 5 : 0,
});

const modules: StudentEnrolledModule[] = [
  {
    id: "29",
    title: "Scratch Beginner",
    status: "active",
    completedCount: 1,
    totalTopics: 16,
    progressPercent: 6,
    topics: [
      { id: 101, title: "Topik 1", orderIndex: 1, state: "available" },
      { id: 102, title: "Topik 2", orderIndex: 2, state: "locked" },
    ],
  },
  {
    id: "12",
    title: "Python Dasar",
    status: "paused",
    completedCount: 0,
    totalTopics: 4,
    progressPercent: 0,
    topics: [{ id: 201, title: "Variabel Python", orderIndex: 1, state: "locked" }],
  },
];

describe("QuestMapPanel", () => {
  beforeEach(() => vi.clearAllMocks());

  it("defaults to the active module and exposes each enrolled module in the selector", () => {
    const html = renderToStaticMarkup(createElement(QuestMapPanel, {
      modules,
      questNodes: [topic(101, "available")],
      finalBossUnlocked: false,
    }));

    expect(html).toContain("quest-map-card-layout");
    expect(html).toContain("quest-topic-card-grid");
    expect(html).toContain("quest-topic-card-footer");
    expect(html).not.toContain("Pelajari materi, ikuti latihan, dan buat proyek untuk topik ini.");
    expect(html).toContain("quest-topic-card-art");
    expect(html).toContain("Jelajahi Semua Misi");
    expect(html).toContain("quest-topic-card-current");
    expect(html).toContain("Jelajahi Semua Misi");
    expect(html).not.toContain("<small>Scratch Beginner</small>");
    expect(html).toContain("Ayo mulai");
    expect(html).not.toContain("Scratch Archipelago");
    expect(html).toContain("Scratch Beginner");
    expect(html).toContain("Python Dasar · Dijeda");
    expect(html).toContain('value="29" selected');
    expect(html).toContain('id="quest-map-module-select"');
    expect(html).toContain('value="12"');
  });

  it("shows a paused-state explanation and does not render navigable topic links", () => {
    const html = renderToStaticMarkup(createElement(QuestMapPanel, {
      modules: [modules[1]],
      questNodes: [],
      finalBossUnlocked: false,
    }));

    expect(html).toContain("Petualangan sedang istirahat");
    expect(html).toContain("Tutor atau Admin perlu mengaktifkan kembali modul ini sebelum kamu bisa melanjutkan.");
    expect(html).toContain("Variabel Python");
    expect(html).not.toContain('href="/student/lessons/201"');
  });

  it("keeps unlocked and completed topics revisitable while locked topics stay non-interactive", () => {
    const html = renderToStaticMarkup(createElement(QuestMapPanel, {
      modules: [modules[0]],
      questNodes: [
        topic(1, "available"),
        topic(2, "in_progress"),
        topic(3, "completed"),
        topic(4, "locked"),
      ],
      finalBossUnlocked: false,
    }));

    expect(html).toContain('href="/student/lessons/1"');
    expect(html).toContain('aria-label="Topik 1: Topik 1, Siap dimulai"');
    expect(html).toContain('aria-label="Topik 4: Topik 4, Terkunci" aria-disabled="true"');
    expect(html).toContain('href="/student/lessons/2"');
    expect(html).toContain('href="/student/lessons/3"');
    expect(html).not.toContain('href="/student/lessons/4"');
    expect(html).toContain("Terkunci");
    expect(html).toContain("Menunggu tutor");
    expect(html).toContain("Sedang dikerjakan");
    expect(html).toContain("Selesai");
  });

  it("renders Final Boss as a link only when the server says it is unlocked", () => {
    const locked = renderToStaticMarkup(createElement(QuestMapPanel, {
      modules: [modules[0]],
      questNodes: [topic(1, "available")],
      finalBossUnlocked: false,
    }));
    const unlocked = renderToStaticMarkup(createElement(QuestMapPanel, {
      modules: [modules[0]],
      questNodes: [topic(1, "completed")],
      finalBossUnlocked: true,
    }));

    expect(locked).toContain("Selesaikan semua 16 misi untuk membuka tantangan terakhir.");
    expect(locked).not.toContain('href="/student/lessons/final-boss"');
    expect(unlocked).toContain('href="/student/lessons/final-boss"');
    expect(unlocked).toContain("Keren! Tantangan terakhir sudah terbuka.");
  });

  it("shows an explicit empty state when the student has no module enrollment", () => {
    const html = renderToStaticMarkup(createElement(QuestMapPanel, {
      modules: [],
      questNodes: [],
      finalBossUnlocked: false,
    }));

    expect(html).toContain("Petualangan belum tersedia");
    expect(html).toContain("Admin menyiapkannya");
  });
});

describe("ModuleEnrollmentPanel", () => {
  it("lists each assigned module with its independent active or paused status", () => {
    const html = renderToStaticMarkup(createElement(ModuleEnrollmentPanel, { modules }));

    expect(html).toContain("Modul Saya");
    expect(html).toContain("2 modul");
    expect(html).toContain("Scratch Beginner");
    expect(html).toContain("Python Dasar");
    expect(html).toContain("Aktif");
    expect(html).toContain("Pause");
    expect(html).toContain("Progres Scratch Beginner");
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-valuenow="6"');
  });

  it("shows a clear empty state when the student has no assigned modules", () => {
    const html = renderToStaticMarkup(createElement(ModuleEnrollmentPanel, { modules: [] }));

    expect(html).toContain("Belum ada modul yang di-enroll untukmu");
  });

  it("renders 1-based topic numbers even when database orderIndex starts at zero", () => {
    const zeroBasedModule: StudentEnrolledModule = {
      id: "29",
      title: "Scratch Beginner",
      status: "active",
      completedCount: 0,
      totalTopics: 1,
      progressPercent: 0,
      topics: [{ id: 301, title: "Kenalan dengan Scratch", orderIndex: 0, state: "locked" }],
    };
    const html = renderToStaticMarkup(createElement(ModuleEnrollmentPanel, { modules: [zeroBasedModule] }));

    expect(html).toContain("Topik 1");
    expect(html).not.toContain("Topik 0");
  });
});
