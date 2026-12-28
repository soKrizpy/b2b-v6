import { describe, expect, it } from "vitest";
import { isSixDigitMpin, sanitizeMpinInput } from "./mpin-input";

describe("Admin MPIN input helpers", () => {
  it("keeps leading zeroes and strips non-digit characters", () => {
    expect(sanitizeMpinInput("04a2-78 19")).toBe("042781");
  });

  it("limits input to six digits", () => {
    expect(sanitizeMpinInput("123456789")).toBe("123456");
  });

  it("accepts exactly six ASCII digits, including a leading zero", () => {
    expect(isSixDigitMpin("042781")).toBe(true);
  });

  it("rejects short, long, and non-digit values", () => {
    expect(isSixDigitMpin("12345")).toBe(false);
    expect(isSixDigitMpin("1234567")).toBe(false);
    expect(isSixDigitMpin("12a456")).toBe(false);
    expect(isSixDigitMpin("１２３４５６")).toBe(false);
  });
});
