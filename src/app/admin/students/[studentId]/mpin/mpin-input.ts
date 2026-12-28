/** Keep MPIN input handling consistent between reveal responses and updates. */
export function sanitizeMpinInput(value: string): string {
  return value.replace(/\D/g, "").slice(0, 6);
}

export function isSixDigitMpin(value: string): boolean {
  return /^\d{6}$/.test(value);
}
