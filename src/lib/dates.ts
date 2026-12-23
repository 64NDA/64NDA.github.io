// Dates in src/content are written the way they read on a resume: "Jun 2025".
// These helpers turn them into numbers for layout (the home-page timeline); formatDay
// formats the full dates of Log entries.

export type MonthDate = { year: number; month: number }; // month: 1-12

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Parse "Jun 2025". Throws on anything else, so a typo in the content fails the build. */
export function parseMonth(text: string): MonthDate {
  const match = /^([A-Z][a-z]{2}) (\d{4})$/.exec(text.trim());
  const month = match ? MONTHS.indexOf(match[1]) + 1 : 0;
  if (!match || month === 0) {
    throw new Error(`Expected a date like "Jun 2025", got "${text}"`);
  }
  return { year: Number(match[2]), month };
}

/** Months since year 0: lets dates be compared and subtracted as plain numbers. */
export function toMonthIndex({ year, month }: MonthDate): number {
  return year * 12 + (month - 1);
}

/**
 * A Log date as "Nov 28", or "Nov 28, 2025" outside the current year. In UTC: YAML reads
 * `date: 2026-11-28` as midnight UTC, and local time west of UTC would show Nov 27.
 */
export function formatDay(date: Date, now = new Date()): string {
  const sameYear = date.getUTCFullYear() === now.getUTCFullYear();
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: sameYear ? undefined : "numeric",
    timeZone: "UTC",
  });
}

/** The current month at build time. The static site is rebuilt on every deploy. */
export function currentMonth(now = new Date()): MonthDate {
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}
