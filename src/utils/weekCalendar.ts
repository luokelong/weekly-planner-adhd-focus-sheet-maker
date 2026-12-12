import type { PlannerDay, PlannerWeekInfo, WeekStart } from '../types/print';

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const WEEKDAY_LONG = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;
const WEEKDAY_INITIAL = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const;

const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const MONTH_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

interface CalendarTuple {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function formatIsoDate(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${pad2(month)}-${pad2(day)}`;
}

/**
 * Returns today's date in the user's local calendar as YYYY-MM-DD.
 */
export function getTodayIsoDate(): string {
  const now = new Date();
  return formatIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

/**
 * Strictly validates a YYYY-MM-DD calendar date (rejects invalid dates like 2026-02-30).
 */
export function parseIsoDate(iso: string): CalendarTuple | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() + 1 !== month ||
    probe.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

export function isValidIsoDate(iso: string): boolean {
  return parseIsoDate(iso) !== null;
}

/**
 * Adds a signed number of days using UTC calendar arithmetic (immune to DST or local timezone shifts).
 */
export function addDaysIso(iso: string, deltaDays: number): string {
  const parsed = parseIsoDate(iso) ?? parseIsoDate(getTodayIsoDate())!;
  const utc = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day + deltaDays));
  return formatIsoDate(utc.getUTCFullYear(), utc.getUTCMonth() + 1, utc.getUTCDate());
}

/**
 * Snaps any calendar date to the enclosing week's chosen start day (Monday or Sunday).
 */
export function snapToWeekStart(iso: string, weekStart: WeekStart): string {
  const parsed = parseIsoDate(iso) ?? parseIsoDate(getTodayIsoDate())!;
  const utc = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day));
  const dow = utc.getUTCDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const offset = weekStart === 'monday' ? (dow === 0 ? -6 : 1 - dow) : -dow;
  return addDaysIso(formatIsoDate(parsed.year, parsed.month, parsed.day), offset);
}

/**
 * Computes ISO-8601 week number for a UTC date (used as a clean secondary week badge).
 */
function computeIsoWeekNumber(year: number, month: number, day: number): number {
  const date = new Date(Date.UTC(year, month - 1, day));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

/**
 * Computes the complete 7-day calendar week accurately across month, year, and leap-year boundaries.
 */
export function computePlannerWeek(referenceIso: string, weekStart: WeekStart): PlannerWeekInfo {
  const snappedStartIso = snapToWeekStart(referenceIso, weekStart);
  const startTuple = parseIsoDate(snappedStartIso)!;

  const days: PlannerDay[] = [];
  for (let i = 0; i < 7; i += 1) {
    const utc = new Date(Date.UTC(startTuple.year, startTuple.month - 1, startTuple.day + i));
    const year = utc.getUTCFullYear();
    const month = utc.getUTCMonth() + 1;
    const day = utc.getUTCDate();
    const dayOfWeek = utc.getUTCDay();
    const prevDay = i > 0 ? days[i - 1] : null;
    const isMonthBoundary = i === 0 || (prevDay !== null && prevDay.month !== month);

    days.push({
      iso: formatIsoDate(year, month, day),
      year,
      month,
      day,
      dayOfWeek,
      weekdayShort: WEEKDAY_SHORT[dayOfWeek],
      weekdayLong: WEEKDAY_LONG[dayOfWeek],
      weekdayInitial: WEEKDAY_INITIAL[dayOfWeek],
      monthShort: MONTH_SHORT[month - 1],
      monthLong: MONTH_LONG[month - 1],
      isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
      isMonthBoundary,
    });
  }

  const first = days[0];
  const last = days[6];

  let rangeLabel: string;
  let monthYearLabel: string;

  if (first.year !== last.year) {
    // Cross-year boundary (e.g., Dec 28, 2026 – Jan 3, 2027)
    rangeLabel = `${first.monthShort} ${first.day}, ${first.year} – ${last.monthShort} ${last.day}, ${last.year}`;
    monthYearLabel = `${first.monthShort} ${first.year} / ${last.monthShort} ${last.year}`;
  } else if (first.month !== last.month) {
    // Cross-month boundary (e.g., Nov 30 – Dec 6, 2026)
    rangeLabel = `${first.monthShort} ${first.day} – ${last.monthShort} ${last.day}, ${last.year}`;
    monthYearLabel = `${first.monthLong} / ${last.monthLong} ${last.year}`;
  } else {
    // Same month (e.g., Dec 7 – 13, 2026)
    rangeLabel = `${first.monthShort} ${first.day} – ${last.day}, ${first.year}`;
    monthYearLabel = `${first.monthLong} ${first.year}`;
  }

  // Anchor ISO week number to Thursday of the visible week for consistent week numbering
  const mid = days[3];
  const weekNumber = computeIsoWeekNumber(mid.year, mid.month, mid.day);

  return {
    snappedStartIso,
    endIso: last.iso,
    days,
    rangeLabel,
    monthYearLabel,
    weekNumber,
  };
}
