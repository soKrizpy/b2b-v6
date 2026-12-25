import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import TopicEditor from "./topic-editor";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("next/link", () => ({ default: "a" }));

const topics = [{
  id: 248,
  title: "Kenalan dengan MIT App Inventor!",
  description: "Mengenal Designer dan Blocks.",
  orderIndex: 0,
  engineTopicId: "mit-app-inventor-beginner-01",
  project: {
    title: "Peta Area Kerja Interaktif",
    description: "Aplikasi mini pengenalan area kerja.",
    instructions: "Buat empat tombol informasi.",
    referenceUrl: "",
  },
}];

describe("TopicEditor read-only mode", () => {
  it("shows App Inventor topic details and full preview without mutation controls", () => {
    const html = renderToStaticMarkup(createElement(TopicEditor, {
      moduleTitle: "MIT App Inventor Beginner — 16 Topik",
      topics,
      readOnly: true,
    }));

    expect(html).toContain("TOPIK 1");
    expect(html).toContain("Peta Area Kerja Interaktif");
    expect(html).toContain("Pratinjau Materi Lengkap");
    expect(html).toContain("/admin/lessons/248/preview");
    expect(html).toContain("mode baca-saja");
    expect(html).not.toContain("<form");
    expect(html).not.toContain("Simpan Perubahan");
    expect(html).not.toContain("Hapus / Arsipkan Topik");
  });

  it("keeps the existing editable form available when read-only is not requested", () => {
    const html = renderToStaticMarkup(createElement(TopicEditor, {
      moduleTitle: "Scratch Beginner — 16 Topik",
      topics,
    }));

    expect(html).toContain("<form");
    expect(html).toContain("Simpan Perubahan");
    expect(html).toContain("Hapus / Arsipkan Topik");
  });
});
