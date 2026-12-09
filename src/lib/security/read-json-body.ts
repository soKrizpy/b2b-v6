export type JsonBodyReadResult =
  | { ok: true; value: unknown }
  | { ok: false; reason: "too_large" | "invalid" };

/**
 * Reads a JSON request with a hard byte limit. Stops consuming the stream as
 * soon as the limit is exceeded, including when Content-Length is absent or
 * inaccurate.
 */
export async function readJsonBody(
  request: Request,
  maxBytes: number,
): Promise<JsonBodyReadResult> {
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1) {
    throw new Error("A positive JSON body limit is required.");
  }

  const reader = request.body?.getReader();
  if (!reader) return { ok: false, reason: "invalid" };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;

      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          // The size limit is already enforced; cancellation is best-effort.
        }
        return { ok: false, reason: "too_large" };
      }
      chunks.push(value);
    }

    const bytes = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }

    const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { ok: true, value: JSON.parse(decoded) as unknown };
  } catch {
    try {
      await reader.cancel();
    } catch {
      // Ignore stream cleanup errors after rejecting the body.
    }
    return { ok: false, reason: "invalid" };
  }
}
