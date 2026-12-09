import { describe, expect, it } from "vitest";
import { isSameOriginRequest } from "./request-origin";

describe("same-origin request guard", () => {
  const endpoint = "https://bits2bytes.vercel.app/api/admin/students/test/mpin";

  it("accepts a matching Origin", () => {
    const request = new Request(endpoint, { method: "PUT", headers: { origin: "https://bits2bytes.vercel.app" } });
    expect(isSameOriginRequest(request)).toBe(true);
  });

  it("rejects a foreign Origin", () => {
    const request = new Request(endpoint, { method: "PUT", headers: { origin: "https://attacker.example" } });
    expect(isSameOriginRequest(request)).toBe(false);
  });

  it("rejects cross-site fetch metadata even without Origin", () => {
    const request = new Request(endpoint, { method: "POST", headers: { "sec-fetch-site": "cross-site" } });
    expect(isSameOriginRequest(request)).toBe(false);
  });

  it("rejects malformed or missing Origin metadata", () => {
    const malformed = new Request(endpoint, { method: "POST", headers: { origin: "not a url" } });
    const missing = new Request(endpoint, { method: "POST" });
    expect(isSameOriginRequest(malformed)).toBe(false);
    expect(isSameOriginRequest(missing)).toBe(false);
  });
});
