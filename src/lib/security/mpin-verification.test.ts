import { describe, expect, it } from "vitest";
import { compareSixDigitMpin } from "./mpin-verification";

describe("constant-time six-digit MPIN comparison", () => {
  it("accepts an exact match including leading zeroes", () => {
    expect(compareSixDigitMpin("042781", "042781")).toBe(true);
  });

  it("rejects a different six-digit MPIN", () => {
    expect(compareSixDigitMpin("042781", "042782")).toBe(false);
  });

  it("rejects malformed lengths and non-numeric values", () => {
    expect(compareSixDigitMpin("42781", "042781")).toBe(false);
    expect(compareSixDigitMpin("0427810", "042781")).toBe(false);
    expect(compareSixDigitMpin("04a781", "042781")).toBe(false);
    expect(compareSixDigitMpin("042781", "abcdef")).toBe(false);
  });
});
