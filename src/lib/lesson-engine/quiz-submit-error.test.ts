import { describe, expect, it } from "vitest";
import { mapQuizSubmitRpcError } from "./quiz-submit-error";

describe("mapQuizSubmitRpcError", () => {
  it("maps the exhausted-attempts rule to 409", () => {
    expect(mapQuizSubmitRpcError("Maximum of two Quiz attempts reached")).toMatchObject({ status: 409, reload: true });
  });

  it("maps unmet gates to 409 with the gate message", () => {
    const result = mapQuizSubmitRpcError("Main project submission is required");
    expect(result.status).toBe(409);
    expect(result.error).toContain("Syarat Quiz belum terpenuhi");
  });

  it("maps a non-sequential or already-processed submit to 409 with an actionable reload message", () => {
    const result = mapQuizSubmitRpcError("All five Quiz questions must be answered sequentially before submission");
    expect(result.status).toBe(409);
    expect(result.reload).toBe(true);
    expect(result.error).toContain("Muat ulang halaman");
  });

  it("keeps unknown failures as 503 without exposing internals", () => {
    const result = mapQuizSubmitRpcError("some internal postgres detail");
    expect(result).toEqual({ status: 503, error: "Jawaban Quiz belum dapat disimpan.", reload: true });
    expect(result.error).not.toContain("postgres");
  });
});
