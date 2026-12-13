import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import StaffTopicPreview from "./staff-topic-preview";

vi.mock("next/link", () => ({ default: "a" }));

const topic = {
  id: 101,
  module_id: 11,
  title: "Topik 1 - Kucing Berjalan",
  description: "Belajar membuat sprite berjalan.",
  order_index: 1,
  engine_topic_id: "begin-to-scratch-01",
};

describe("StaffTopicPreview", () => {
  it("renders the authored Begin to Scratch lesson in read-only preview mode", () => {
    const html = renderToStaticMarkup(createElement(StaffTopicPreview, {
      backHref: "/admin/lessons",
      backLabel: "Kembali",
      roleLabel: "ADMIN",
      topic,
      lessonContent: {},
    }));

    expect(html).toContain("Mode pratinjau");
    expect(html).toContain("Slide 1 dari");
    expect(html).toContain("Misi yang akan kamu selesaikan");
    expect(html).not.toContain("Kenali Stage, sprite, dan titik awal");
    expect(html).toContain("Navigasi slide");
    expect(html).not.toContain("Praktik 7 — Uji dan Perbaiki");
    expect(html).not.toContain("Instruksi pengumpulan");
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
