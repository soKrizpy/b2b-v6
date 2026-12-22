import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ScratchCodeHighlight from "./scratch-code-highlight";

describe("Scratch code syntax highlighting", () => {
  it("highlights command names by Scratch category and keeps values neutral", () => {
    const html = renderToStaticMarkup(createElement(ScratchCodeHighlight, {
      code: [
        "ketika bendera hijau diklik",
        "ulangi (4) kali",
        "  kostum berikutnya",
        "  mainkan suara [Meow] sampai selesai",
        "  tunggu (0.5) detik",
        "akhir",
        "katakan [Selesai!] selama (2) detik",
        "gerak 10 langkah",
        "menyentuh mouse-pointer?",
        "gabungkan Halo dan Dunia",
        "atur [Skor] ke 0",
        "define gerak-cepat",
        "turunkan pena",
      ].join("\n"),
    }));

    for (const category of ["motion", "looks", "events", "control", "sensing", "operators", "variables", "sound", "my-blocks", "pen"]) {
      expect(html).toContain(`data-scratch-category="${category}"`);
    }
    expect(html).toContain(">ketika bendera hijau diklik</span>");
    expect(html).toContain(">ulangi</span>");
    expect(html).toContain("scratch-code-value\">(4)</span>");
    expect(html).toContain("scratch-code-value\">kali</span>");
    expect(html).not.toContain("akhir");
    expect(html).toContain(">katakan </span><span class=\"scratch-code-value\">[Selesai!]</span><span");
    expect(html).toContain("> selama </span><span class=\"scratch-code-value\">(2)</span><span");
    expect(html).toContain("scratch-code-value\">detik</span>");
    expect(html).toContain("scratch-code-value\">(0.5)</span>");
    expect(html).not.toContain("data-scratch-structure");
    expect(html).not.toContain("<svg");
    expect(html).not.toContain("scratch-block-shape");
  });

  it("renders Sprite labels as context metadata, not code", () => {
    const html = renderToStaticMarkup(createElement(ScratchCodeHighlight, {
      code: "Sprite Kucing:\nketika bendera hijau diklik",
    }));
    expect(html).toContain('data-scratch-context="sprite"');
    expect(html).toContain('class="scratch-code-context-type">Sprite</span>');
    expect(html).toContain('class="scratch-code-context-name">Kucing</span>');
  });

  it("keeps unknown lines and line breaks unchanged", () => {
    const html = renderToStaticMarkup(createElement(ScratchCodeHighlight, {
      code: "Mulai proyek\ncatatan bebas\ngerak 5 langkah",
    }));
    expect(html).toContain("Mulai proyek");
    expect(html).toContain("catatan bebas");
    expect(html).toContain(">gerak </span>");
    expect(html).toContain("scratch-code-value\">5</span>");
    expect(html).toContain("scratch-code-value\">langkah</span>");
    expect(html).toContain("\n");
  });
});
