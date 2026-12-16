import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import StaffTopicPreview from "./staff-topic-preview";

vi.mock("next/link", () => ({ default: "a" }));

const topic = {
  id: 101,
  module_id: 29,
  title: "Topik 1 - Kucing Berjalan",
  description: "Belajar membuat sprite berjalan.",
  order_index: 0,
  engine_topic_id: "scratch-beginner-01",
};

describe("StaffTopicPreview", () => {
  it("renders the Scratch Beginner database curriculum in read-only preview mode", () => {
    const html = renderToStaticMarkup(createElement(StaffTopicPreview, {
      backHref: "/admin/lessons",
      backLabel: "Kembali",
      roleLabel: "ADMIN",
      topic,
      lessonContent: {
        learningPath: [
          { id: "scratch-m1", type: "lesson", title: "Materi dari Database", content: "Belajar sprite Scratch." },
          { id: "scratch-c1", type: "code", title: "Kode dari Database", code: "move (10) steps" },
        ],
        challenge: [{ title: "Tantangan Database", instructions: "Uji gerakan sprite." }],
        project: { title: "Proyek Database", description: "Buat animasi sederhana." },
      },
    }));

    expect(html).toContain("Mode pratinjau");
    expect(html).toContain("Slide 1 dari");
    expect(html).toContain("Materi dari Database");
    expect(html).not.toContain("Kenali Stage, sprite, dan titik awal");
    expect(html).toContain("Navigasi slide");
    expect(html).not.toContain("/api/student/lessons/");
  });
  it("uses stored curriculum content for modules other than Begin to Scratch", () => {
    const html = renderToStaticMarkup(createElement(StaffTopicPreview, {
      backHref: "/tutor",
      backLabel: "Kembali",
      roleLabel: "TUTOR",
      topic: { ...topic, module_id: 99, title: "HTML Dasar" },
      lessonContent: {
        learningPath: [
          { id: "html-m1", type: "lesson", title: "Tag HTML", content: "Kenali elemen HTML." },
          { id: "html-p1", type: "practice", title: "Praktik Tag", instructions: "Buat paragraf." },
        ],
        check: [{ question: "Apa fungsi tag p?", guidance: "Untuk paragraf." }],
        challenge: [{ title: "Tantangan", instructions: "Buat halaman profil." }],
      },
    }));

    expect(html).toContain("Slide 1 dari");
    expect(html).toContain("Tag HTML");
    expect(html).not.toContain("Praktik Tag");
    expect(html).not.toContain("Apa fungsi tag p?");
    expect(html).not.toContain("Tantangan");
    expect(html).not.toContain("Kenali Stage, sprite, dan titik awal");
  });
});
