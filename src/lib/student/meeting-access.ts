export type MeetingAccessState =
  | { kind: "countdown"; opensAt: number }
  | { kind: "join" }
  | { kind: "finished" };

export function getMeetingAccessState(meetingDate: string, now: number): MeetingAccessState {
  const start = Date.parse(meetingDate);
  const opensAt = start - 10 * 60 * 1000;
  const closesAt = start + 70 * 60 * 1000;
  if (now >= closesAt) return { kind: "finished" };
  if (now >= opensAt) return { kind: "join" };
  return { kind: "countdown", opensAt };
}
