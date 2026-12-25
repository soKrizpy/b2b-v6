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

  it("previews the complete App Inventor lesson contract without student writes", () => {
    const html = renderToStaticMarkup(createElement(StaffTopicPreview, {
      backHref: "/admin/lessons",
      backLabel: "Kembali",
      roleLabel: "ADMIN",
      topic: { ...topic, id: 248, module_id: 36, title: "Kenalan dengan MIT App Inventor!" },
      lessonContent: {
        project: { title: "Peta Area Kerja Interaktif", description: "Aplikasi pengenalan area kerja.", instructions: "Buat empat tombol informasi." },
        learningPath: [
          { id: "ai2-m1", type: "lesson", title: "Kenali Designer", content: "Designer untuk menyusun tampilan." },
          { id: "ai2-p1", type: "practice", title: "Praktik Tombol", instructions: "Buat event Button.Click." },
        ],
        formativeCheck: {
          question: "Di bagian mana kita menyusun tindakan?",
          options: [{ id: "A", label: "Blocks", correct: true }, { id: "B", label: "Properties", correct: false }],
          correctOption: "A",
          correctFeedback: "Betul! Blocks menyusun logika.",
          incorrectFeedback: "Belum tepat. Blocks menyusun logika.",
        },
        quiz: Array.from({ length: 5 }, (_, index) => ({
          question: "Quiz " + (index + 1),
          options: ["A", "B", "C", "D"],
          answer_index: index % 4,
          explanation: "Pembahasan " + (index + 1),
        })),
        review: { keyConcepts: ["Designer dan Blocks"], learned: ["Kirim bukti aplikasi."] },
        challenge: [{ title: "Misi Bonus", instructions: "Tambahkan tombol Bersihkan.", xp: 30 }],
      },
    }));

    expect(html).toContain("Slide 1 dari 12");
    expect(html).toContain("Peta Area Kerja Interaktif");
    expect(html).toContain("Buka slide 4: Di bagian mana kita menyusun tindakan?");
    expect(html).toContain("Buka slide 5: Refleksi setelah Cek Pemahaman");
    expect(html).toContain("Buka slide 6: Quiz 1");
    expect(html).toContain("Buka slide 10: Quiz 5");
    expect(html).toContain("Buka slide 11: Hal penting yang sudah dipelajari");
    expect(html).toContain("Buka slide 12: Misi Bonus");
    expect(html).not.toContain("/api/student/lessons/");
  });

});
