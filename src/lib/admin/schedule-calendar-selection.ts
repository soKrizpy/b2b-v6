export function getDefaultSelectedScheduleDate(month: string, now = new Date()): string {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  return today.startsWith(month) ? today : month + "-01";
}
