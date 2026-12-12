/**
 * Shared validation and date helpers for contact forms.
 */

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!/^[\d\s\-+()]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Returns today's date in the user's local timezone as YYYY-MM-DD.
 */
export function getLocalTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Compares a YYYY-MM-DD input date against local today to avoid UTC offset mismatches.
 */
export function isPastDate(dateStr: string): boolean {
  if (!dateStr) return false;
  return dateStr < getLocalTodayISO();
}
