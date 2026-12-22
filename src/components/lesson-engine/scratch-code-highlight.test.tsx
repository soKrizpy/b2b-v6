import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ScratchCodeHighlight from "./scratch-code-highlight";

describe("Scratch code syntax highlighting", () => {
  it("highlights Scratch command names by category and leaves parameters neutral", () => {
    const html = renderToStaticMarkup(createElement(ScratchCodeHighlight, {
      code: [
        "gerak 10 langkah",
        "katakan Halo selama 2 detik",
        "ketika bendera hijau diklik",
        "ulangi 10 kali",
        "menyentuh mouse-pointer?",
        "gabungkan Halo dan Dunia",
        "atur [Skor] ke 0",
        "mainkan suara Meow",
        "define gerak-cepat",
        "turunkan pena",
      ].join("\n"),
    }));

    for (const category of ["motion", "looks", "events", "control", "sensing", "operators", "variables", "sound", "my-blocks", "pen"]) {
      expect(html).toContain(`data-scratch-category="${category}"`);
    }
    expect(html).toContain(">gerak</span> 10 langkah");
    expect(html).toContain(">atur [Skor] ke</span> 0");
    expect(html).not.toContain("<svg");
    expect(html).not.toContain("scratch-block-shape");
  });

  it("keeps unknown lines and line breaks unchanged", () => {
    const html = renderToStaticMarkup(createElement(ScratchCodeHighlight, {
      code: "Mulai proyek\ncatatan bebas\ngerak 5 langkah",
    }));
    expect(html).toContain("Mulai proyek");
    expect(html).toContain("catatan bebas");
    expect(html).toContain("gerak 5 langkah");
    expect(html).toContain("\n");
  });
});
