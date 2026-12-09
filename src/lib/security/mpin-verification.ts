import { timingSafeEqual } from "node:crypto";

export function compareSixDigitMpin(submitted: string, expected: string): boolean {
  if (!/^\d{6}$/.test(submitted) || !/^\d{6}$/.test(expected)) return false;
  const submittedBytes = Buffer.from(submitted, "utf8");
  const expectedBytes = Buffer.from(expected, "utf8");
  return submittedBytes.length === expectedBytes.length &&
    timingSafeEqual(submittedBytes, expectedBytes);
}
