const JAKARTA_TIME_ZONE = "Asia/Jakarta";

/** Formats timestamps in Asia/Jakarta so SSR (UTC) and browser hydration match. */
export function formatJakartaDateTime(
  value: string | number | Date,
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "Tanggal tidak tersedia";
  return date.toLocaleString("id-ID", { timeZone: JAKARTA_TIME_ZONE, ...options });
}

/** Formats calendar dates in Asia/Jakarta so SSR (UTC) and browser hydration match. */
export function formatJakartaDate(
  value: string | number | Date,
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "Tanggal tidak tersedia";
  return date.toLocaleDateString("id-ID", { timeZone: JAKARTA_TIME_ZONE, ...options });
}
