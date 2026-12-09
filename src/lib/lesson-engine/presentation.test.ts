import { describe, expect, it } from "vitest";
import {
  getChallengeContentSource,
  removeRepeatedLeadingParagraphs,
} from "./presentation";

describe("Lesson Engine content presentation", () => {
  it("prefers ordered challenge nodes when the newer curriculum duplicates the legacy challenge array", () => {
    expect(getChallengeContentSource(1, 1)).toBe("learningPath");
  });

  it("falls back to the legacy challenge array for older curriculum records", () => {
    expect(getChallengeContentSource(0, 1)).toBe("legacy");
  });

  it("returns no challenge source when both formats are empty", () => {
    expect(getChallengeContentSource(0, 0)).toBe("none");
  });

  it("removes repeated leading paragraphs but preserves additional explanation", () => {
    expect(removeRepeatedLeadingParagraphs(
      "Konsep utama.\n\nDetail yang sudah ada.",
      "Konsep utama.\n\nPenjelasan tambahan yang berguna.",
    )).toBe("Penjelasan tambahan yang berguna.");
  });

  it("returns null when the explanation only repeats the content", () => {
    expect(removeRepeatedLeadingParagraphs("Penjelasan yang sama.", "Penjelasan yang sama.")).toBeNull();
  });

  it("keeps a distinct explanation unchanged", () => {
    expect(removeRepeatedLeadingParagraphs("Konten utama.", "Contoh tambahan.")).toBe("Contoh tambahan.");
  });
});
