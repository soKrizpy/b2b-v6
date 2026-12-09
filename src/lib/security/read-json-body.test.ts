import { describe, expect, it } from "vitest";
import { readJsonBody } from "./read-json-body";

describe("bounded JSON request reader", () => {
  it("parses a valid UTF-8 JSON body", async () => {
    const request = new Request("https://example.test", {
      method: "POST",
      body: JSON.stringify({ message: "halo" }),
    });
    await expect(readJsonBody(request, 1024)).resolves.toEqual({
      ok: true,
      value: { message: "halo" },
    });
  });

  it("rejects a chunked body over the byte limit without Content-Length", async () => {
    const request = new Request("https://example.test", {
      method: "POST",
      body: JSON.stringify({ padding: "x".repeat(2048) }),
    });
    await expect(readJsonBody(request, 1024)).resolves.toEqual({
      ok: false,
      reason: "too_large",
    });
  });

  it("measures UTF-8 bytes rather than JavaScript character count", async () => {
    const request = new Request("https://example.test", {
      method: "POST",
      body: JSON.stringify({ value: "界".repeat(400) }),
    });
    await expect(readJsonBody(request, 1024)).resolves.toEqual({
      ok: false,
      reason: "too_large",
    });
  });

  it("rejects malformed JSON and invalid UTF-8", async () => {
    const malformed = new Request("https://example.test", { method: "POST", body: "{" });
    const invalidUtf8 = new Request("https://example.test", {
      method: "POST",
      body: new Uint8Array([0xff, 0xfe]),
    });
    await expect(readJsonBody(malformed, 1024)).resolves.toEqual({
      ok: false,
      reason: "invalid",
    });
    await expect(readJsonBody(invalidUtf8, 1024)).resolves.toEqual({
      ok: false,
      reason: "invalid",
    });
  });
});
