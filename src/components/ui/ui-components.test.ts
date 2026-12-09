import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  AVATAR_CHARACTERS,
  AvatarSvg,
  Badge,
  Button,
  Card,
  EmptyState,
  ProgressBar,
  StarRating,
} from "./index";

describe("v6 UI components", () => {
  describe("ProgressBar", () => {
    it("renders role=progressbar with accurate aria-valuemin, aria-valuemax, and aria-valuenow", () => {
      const html = renderToStaticMarkup(
        createElement(ProgressBar, { label: "Progres Belajar", value: 65 }),
      );

      expect(html).toContain('role="progressbar"');
      expect(html).toContain('aria-label="Progres Belajar"');
      expect(html).toContain('aria-valuemin="0"');
      expect(html).toContain('aria-valuemax="100"');
      expect(html).toContain('aria-valuenow="65"');
      expect(html).toContain("65%");
    });

    it("clamps out-of-bounds progress values cleanly between 0 and 100", () => {
      const overHtml = renderToStaticMarkup(
        createElement(ProgressBar, { label: "Selesai", value: 140 }),
      );
      const underHtml = renderToStaticMarkup(
        createElement(ProgressBar, { label: "Mulai", value: -10 }),
      );

      expect(overHtml).toContain('aria-valuenow="100"');
      expect(underHtml).toContain('aria-valuenow="0"');
    });
  });

  describe("StarRating", () => {
    it('displays "Belum dinilai" instead of 0 when value is empty or zero', () => {
      for (const emptyValue of [null, undefined, 0, Number.NaN]) {
        const html = renderToStaticMarkup(
          createElement(StarRating, { value: emptyValue, label: "Keaktifan" }),
        );

        expect(html).toContain("Belum dinilai");
        expect(html).toContain('aria-label="Keaktifan: Belum dinilai"');
        expect(html).not.toContain("0/5");
        expect(html).not.toContain("0 dari");
      }
    });

    it("renders accessible star summary and inline SVG icons for rated values", () => {
      const html = renderToStaticMarkup(
        createElement(StarRating, { value: 4, label: "Problem Solving" }),
      );

      expect(html).toContain('role="img"');
      expect(html).toContain('aria-label="Problem Solving: 4 dari 5 bintang"');
      expect(html).toContain("<svg");
      expect(html).toContain("4/5");
    });
  });

  describe("Button", () => {
    it("enforces at least 48px minimum height in rendered styles and v6 design tokens", () => {
      for (const variant of ["primary", "secondary", "ghost"] as const) {
        const html = renderToStaticMarkup(
          createElement(Button, { variant, children: "Lanjutkan" }),
        );

        expect(html).toContain(`v6-btn--${variant}`);
        expect(html).toContain("min-height:48px");
        expect(html).toContain("min-width:48px");
      }

      const tokensCss = readFileSync(resolve(process.cwd(), "src/styles/v6-tokens.css"), "utf8");
      expect(tokensCss).toContain("--v6-touch-min: 48px;");
      expect(tokensCss).toContain("min-height: var(--v6-touch-min);");
    });
  });

  describe("Card, Badge, EmptyState, and AvatarSvg", () => {
    it("renders Card, Badge, EmptyState, and 6 inline SVG avatars without pet characters", () => {
      const cardHtml = renderToStaticMarkup(
        createElement(Card, { tone: "encourage", children: "Coba lagi pelan-pelan" }),
      );
      const badgeHtml = renderToStaticMarkup(
        createElement(Badge, { tone: "success", children: "Misi Selesai" }),
      );
      const emptyHtml = renderToStaticMarkup(
        createElement(EmptyState, { title: "Belum ada tugas", description: "Istirahat sejenak." }),
      );

      expect(cardHtml).toContain("v6-card--encourage");
      expect(badgeHtml).toContain("Misi Selesai");
      expect(emptyHtml).toContain("Belum ada tugas");
      expect(AVATAR_CHARACTERS).toHaveLength(6);

      for (const item of AVATAR_CHARACTERS) {
        const avatarHtml = renderToStaticMarkup(
          createElement(AvatarSvg, { character: item.id, color: "biru" }),
        );
        expect(avatarHtml).toContain("<svg");
        expect(avatarHtml).toContain(`Avatar ${item.label}`);
      }
    });
  });
});
