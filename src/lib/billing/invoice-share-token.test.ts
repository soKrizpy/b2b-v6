import { beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { createInvoiceShareToken, verifyInvoiceShareToken } from "./invoice-share-token";
const id = "10000000-0000-4000-8000-000000000001";
describe("signed invoice share token", () => {
  beforeEach(() => { process.env.INVOICE_SHARE_SECRET = "test-secret-value-that-is-long-enough-for-hmac"; });
  it("round trips a valid invoice identifier and expiry", () => {
    const token = createInvoiceShareToken(id, 1_800_000_000_000);
    expect(verifyInvoiceShareToken(token, 1_800_000_000_000)).toMatchObject({ v: 1, invoiceId: id });
  });
  it("rejects tampering", () => {
    const token = createInvoiceShareToken(id, 1_800_000_000_000);
    expect(verifyInvoiceShareToken(token.slice(0, -1) + (token.endsWith("a") ? "b" : "a"), 1_800_000_000_000)).toBeNull();
  });
  it("rejects expired tokens", () => {
    const token = createInvoiceShareToken(id, 1_800_000_000_000, 60);
    expect(verifyInvoiceShareToken(token, 1_800_000_061_000)).toBeNull();
  });
  it("defaults to the agreed 30-day lifetime", () => {
    const now = 1_800_000_000_000;
    const token = createInvoiceShareToken(id, now);
    expect(verifyInvoiceShareToken(token, now + 30 * 24 * 60 * 60 * 1000 - 1000)).not.toBeNull();
    expect(verifyInvoiceShareToken(token, now + 30 * 24 * 60 * 60 * 1000 + 1000)).toBeNull();
  });
  it("rejects malformed tokens", () => expect(verifyInvoiceShareToken("x.y")).toBeNull());
});
