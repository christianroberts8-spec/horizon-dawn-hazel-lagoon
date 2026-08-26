import { MIN_YEAR, MAX_YEAR } from "./constants.ts";
import type { SnapshotMeta } from "./types";

/**
 * Border snapshots from HistoryLayer-borders (historical-basemaps) through 2010,
 * plus a present-day Natural Earth frame for 2026.
 *
 * Years that reuse a neighboring file are real-world breakpoints (USSR 1991,
 * South Sudan 2011) so the playhead tracks living history instead of holding
 * a stale map for a decade.
 */
export const SNAPSHOTS: SnapshotMeta[] = [
  { year: -4000, era: "Neolithic" },
  { year: -3000, era: "Bronze Age" },
  { year: -2000, era: "Bronze Age" },
  { year: -1500, era: "Bronze Age" },
  { year: -1000, era: "Iron Age" },
  { year: -700, era: "Iron Age" },
  { year: -500, era: "Classical Antiquity" },
  { year: -400, era: "Classical Antiquity" },
  { year: -323, era: "Classical Antiquity" },
  { year: -300, era: "Classical Antiquity" },
  { year: -200, era: "Classical Antiquity" },
  { year: -100, era: "Classical Antiquity" },
  { year: -1, era: "Classical Antiquity" },
  { year: 100, era: "Classical Antiquity" },
  { year: 200, era: "Classical Antiquity" },
  { year: 300, era: "Classical Antiquity" },
  { year: 400, era: "Classical Antiquity" },
  { year: 500, era: "Middle Ages" },
  { year: 600, era: "Middle Ages" },
  { year: 700, era: "Middle Ages" },
  { year: 800, era: "Middle Ages" },
  { year: 900, era: "Middle Ages" },
  { year: 1000, era: "Middle Ages" },
  { year: 1100, era: "Middle Ages" },
  { year: 1200, era: "Middle Ages" },
  { year: 1279, era: "Middle Ages" },
  { year: 1300, era: "Middle Ages" },
  { year: 1400, era: "Middle Ages" },
  { year: 1492, era: "Middle Ages" },
  { year: 1500, era: "Early Modern" },
  { year: 1530, era: "Early Modern" },
  { year: 1600, era: "Early Modern" },
  { year: 1650, era: "Early Modern" },
  { year: 1700, era: "Early Modern" },
  { year: 1715, era: "Early Modern" },
  { year: 1783, era: "Early Modern" },
  { year: 1800, era: "Industrial Age" },
  { year: 1815, era: "Industrial Age" },
  { year: 1880, era: "Industrial Age" },
  { year: 1900, era: "Industrial Age" },
  { year: 1914, era: "World Wars" },
  { year: 1920, era: "World Wars" },
  { year: 1930, era: "World Wars" },
  { year: 1938, era: "World Wars" },
  { year: 1945, era: "Modern" },
  { year: 1960, era: "Modern" },
  { year: 1991, era: "Modern", fileYear: 1994 },
  { year: 1994, era: "Modern" },
  { year: 2000, era: "Modern" },
  { year: 2010, era: "Modern" },
  { year: 2011, era: "Modern", fileYear: 2026 },
  { year: 2026, era: "Modern" },
];

export const SNAPSHOT_YEARS = SNAPSHOTS.map((s) => s.year);

export function borderYear(snap: SnapshotMeta): number {
  return snap.fileYear ?? snap.year;
}

export const SNAPSHOT_FILE_YEARS = [...new Set(SNAPSHOTS.map(borderYear))];

export function clampYear(year: number): number {
  if (year < MIN_YEAR) return MIN_YEAR;
  if (year === 0) return 1;
  if (year > MAX_YEAR) return MAX_YEAR;
  return Math.round(year);
}

export function incrementYear(year: number, delta: number): number {
  if (delta === 0) return clampYear(year);
  let next = year + delta;
  if (next === 0 || (Math.sign(year) !== Math.sign(next) && year !== 0 && next !== 0)) {
    next += Math.sign(delta);
  }
  return clampYear(next);
}

/** Latest snapshot whose year is ≤ the playhead (or the first snapshot). */
export function nearestSnapshot(year: number): SnapshotMeta {
  const y = clampYear(year);
  let best = SNAPSHOTS[0]!;
  for (const snap of SNAPSHOTS) {
    if (snap.year <= y) best = snap;
    else break;
  }
  return best;
}

export function snapshotFilename(year: number): string {
  return `world_${year}.json`;
}

export const ERA_JUMPS: { label: string; year: number }[] = [
  { label: "Neolithic", year: -4000 },
  { label: "Bronze", year: -2000 },
  { label: "Iron", year: -1000 },
  { label: "Classical", year: -323 },
  { label: "Rome", year: 100 },
  { label: "Medieval", year: 800 },
  { label: "Mongol", year: 1279 },
  { label: "1492", year: 1492 },
  { label: "Westphalia", year: 1650 },
  { label: "Napoleon", year: 1815 },
  { label: "1914", year: 1914 },
  { label: "1945", year: 1945 },
  { label: "1991", year: 1991 },
  { label: "Now", year: 2026 },
];
