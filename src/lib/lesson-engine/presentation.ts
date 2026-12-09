export type ChallengeContentSource = "learningPath" | "legacy" | "none";

/**
 * Newer curriculum records duplicate their challenge in learningPath and the
 * legacy challenge array. Prefer the ordered learningPath node when present.
 */
export function getChallengeContentSource(
  learningPathChallengeCount: number,
  legacyChallengeCount: number,
): ChallengeContentSource {
  if (learningPathChallengeCount > 0) return "learningPath";
  if (legacyChallengeCount > 0) return "legacy";
  return "none";
}

/**
 * Remove paragraphs repeated at the beginning of explanation while retaining
 * any additional explanation paragraphs that add information.
 */
export function removeRepeatedLeadingParagraphs(
  content: string | undefined,
  explanation: string | undefined,
): string | null {
  const normalize = (value: string) => value.trim().replace(/\s+/g, " ");
  const contentParagraphs = new Set(
    (content ?? "").split(/\n\s*\n/).map(normalize).filter(Boolean),
  );
  const remaining = (explanation ?? "").trim().split(/\n\s*\n/).filter(Boolean);

  while (remaining.length && contentParagraphs.has(normalize(remaining[0]))) {
    remaining.shift();
  }

  const result = remaining.join("\n\n").trim();
  return result || null;
}
