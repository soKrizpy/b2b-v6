export const ADMIN_REPORT_BACKUP_DELAY_MS = 10 * 60 * 1000;

export function isAdminReportBackupTimeReached(meetingDate: string | Date, now: Date = new Date()): boolean {
  const startsAt = meetingDate instanceof Date ? meetingDate.getTime() : Date.parse(meetingDate);
  const current = now.getTime();
  return Number.isFinite(startsAt) && Number.isFinite(current) &&
    current >= startsAt + ADMIN_REPORT_BACKUP_DELAY_MS;
}

export function getAdminReportBackupBlockReason(input: {
  meetingDate: string | Date;
  now?: Date;
  topicReady: boolean;
  hasActiveEnrollment: boolean;
}): string | null {
  if (!isAdminReportBackupTimeReached(input.meetingDate, input.now)) {
    return "Tombol Backup tersedia setelah kelas berjalan 10 menit.";
  }
  if (!input.topicReady) return "Topik belum dipublikasikan atau modul belum aktif.";
  if (!input.hasActiveEnrollment) return "Enrollment siswa pada modul ini belum aktif.";
  return null;
}
