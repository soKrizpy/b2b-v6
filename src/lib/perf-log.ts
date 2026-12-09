export function isPerfLoggingEnabled(nodeEnv: string | undefined = process.env.NODE_ENV): boolean {
  return nodeEnv !== "production";
}

export function logPerf(
  tagOrPayload: string | Record<string, unknown>,
  payload?: Record<string, unknown>,
): void {
  if (!isPerfLoggingEnabled()) return;
  if (typeof tagOrPayload === "string") {
    console.info(tagOrPayload, JSON.stringify(payload ?? {}));
    return;
  }
  console.info(JSON.stringify(tagOrPayload));
}
