import { MAX_YEAR, MIN_YEAR } from "./constants.ts";
import { clampYear, incrementYear } from "./years.ts";

export type TimeUnit = "year" | "month" | "day";

export interface AtlasDate {
  year: number;
  month: number;
  day: number;
}

export const TIME_UNITS: { id: TimeUnit; label: string }[] = [
  { id: "year", label: "Year" },
  { id: "month", label: "Month" },
  { id: "day", label: "Day" },
];

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function toAstronomical(year: number): number {
  return year < 0 ? year + 1 : year;
}

function fromAstronomical(a: number): number {
  return a <= 0 ? a - 1 : a;
}

function isLeap(year: number): boolean {
  const y = toAstronomical(year);
  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
}

export function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeap(year) ? 29 : 28;
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
  return 31;
}

export function clampDate(year: number, month: number, day: number): AtlasDate {
  let y = clampYear(year);
  let m = Math.min(12, Math.max(1, Math.round(month) || 1));
  let d = Math.round(day) || 1;
  d = Math.min(daysInMonth(y, m), Math.max(1, d));
  if (y <= MIN_YEAR) {
    y = MIN_YEAR;
    if (m < 1 || (m === 1 && d < 1)) {
      m = 1;
      d = 1;
    }
  }
  if (y >= MAX_YEAR) {
    y = MAX_YEAR;
    if (m > 12 || (m === 12 && d > 31)) {
      m = 12;
      d = 31;
    }
  }
  return { year: y, month: m, day: d };
}

export function isAtStart(d: AtlasDate, unit: TimeUnit = "day"): boolean {
  if (d.year > MIN_YEAR) return false;
  if (unit === "year") return true;
  if (unit === "month") return d.month <= 1;
  return d.month <= 1 && d.day <= 1;
}

export function isAtEnd(d: AtlasDate, unit: TimeUnit = "day"): boolean {
  if (d.year < MAX_YEAR) return false;
  if (unit === "year") return true;
  if (unit === "month") return d.month >= 12;
  return d.month >= 12 && d.day >= 31;
}

export function addYears(d: AtlasDate, delta: number): AtlasDate {
  const year = incrementYear(d.year, delta);
  return clampDate(year, d.month, Math.min(d.day, daysInMonth(year, d.month)));
}

export function addMonths(d: AtlasDate, delta: number): AtlasDate {
  const total = toAstronomical(d.year) * 12 + (d.month - 1) + delta;
  const ny = Math.floor(total / 12);
  const nm = total - ny * 12;
  const year = fromAstronomical(ny);
  const month = nm + 1;
  if (year > MAX_YEAR) return { year: MAX_YEAR, month: 12, day: 31 };
  if (year < MIN_YEAR) return { year: MIN_YEAR, month: 1, day: 1 };
  const y = clampYear(year);
  return clampDate(y, month, Math.min(d.day, daysInMonth(y, month)));
}

export function addDays(d: AtlasDate, delta: number): AtlasDate {
  let y = d.year;
  let m = d.month;
  let day = d.day;
  if (delta === 0) return clampDate(y, m, day);
  if (delta > 0) {
    let left = delta;
    let guard = 0;
    while (left > 0 && guard++ < 500000) {
      if (y > MAX_YEAR || (y === MAX_YEAR && m === 12 && day === 31)) {
        return { year: MAX_YEAR, month: 12, day: 31 };
      }
      const dim = daysInMonth(y, m);
      const room = dim - day;
      if (left <= room) {
        day += left;
        left = 0;
      } else {
        left -= room + 1;
        day = 1;
        m += 1;
        if (m > 12) {
          m = 1;
          const ny = incrementYear(y, 1);
          if (ny === y) return { year: MAX_YEAR, month: 12, day: 31 };
          y = ny;
        }
      }
    }
  } else {
    let left = -delta;
    let guard = 0;
    while (left > 0 && guard++ < 500000) {
      if (y < MIN_YEAR || (y === MIN_YEAR && m === 1 && day === 1)) {
        return { year: MIN_YEAR, month: 1, day: 1 };
      }
      if (left < day) {
        day -= left;
        left = 0;
      } else {
        left -= day;
        m -= 1;
        if (m < 1) {
          m = 12;
          const ny = incrementYear(y, -1);
          if (ny === y) return { year: MIN_YEAR, month: 1, day: 1 };
          y = ny;
        }
        day = daysInMonth(y, m);
      }
    }
  }
  return clampDate(y, m, day);
}

export function addDate(d: AtlasDate, unit: TimeUnit, delta: number): AtlasDate {
  if (unit === "month") return addMonths(d, delta);
  if (unit === "day") return addDays(d, delta);
  return addYears(d, delta);
}

export function monthLabel(month: number, lang: "en" | "ja" | "zh"): string {
  const m = Math.min(12, Math.max(1, month));
  if (lang === "en") return MONTH_SHORT[m - 1]!;
  return `${m}月`;
}

export function formatPlayhead(
  d: AtlasDate,
  lang: "en" | "ja" | "zh",
  unit: TimeUnit = "year",
): string {
  const y =
    lang === "en" ? (d.year < 0 ? `${-d.year} BC` : `AD ${d.year}`) : d.year < 0 ? `前${-d.year}年` : `${d.year}年`;
  const mon = monthLabel(d.month, lang);
  if (unit === "year") return y;
  if (unit === "month") return lang === "en" ? `${mon} ${y}` : `${y}${mon}`;
  if (lang === "en") return `${d.day} ${mon} ${y}`;
  return `${y}${mon}${d.day}日`;
}

export function formatDateLine(d: AtlasDate, lang: "en" | "ja" | "zh"): string {
  const mon = monthLabel(d.month, lang);
  if (lang === "en") return `${mon} ${d.day}`;
  return `${mon}${d.day}日`;
}
