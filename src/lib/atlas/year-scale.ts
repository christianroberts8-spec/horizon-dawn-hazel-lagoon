/**
 * Piecewise year-bar mapping ported from patched-historical-atlas YearBar.js.
 * Three scale modes: original (compressed antiquity), flat, and modern-weighted.
 */
import { MAX_YEAR, MIN_YEAR } from "./constants";

export interface ScaleMode {
  yearLabels: number[];
  yearKnots: number[];
  rKnots: number[];
}

export const SCALE_MODES: ScaleMode[] = [
  {
    yearLabels: [-4000, -3000, -2000, -1000, 0, 1000, 2000],
    yearKnots: [-4200, -1000, 2100],
    rKnots: [0, 0.33, 1],
  },
  {
    yearLabels: [-4000, -3000, -2000, -1000, 0, 1000, 2000],
    yearKnots: [-4200, 2300],
    rKnots: [0, 1],
  },
  {
    yearLabels: [-1000, 0, 1000, 1500, 2000],
    yearKnots: [-4200, -1000, 0, 1000, 1500, 2050],
    rKnots: [0, 0.03, 0.1, 0.3, 0.5, 1],
  },
];

function linear(input: number, from0: number, from1: number, to0: number, to1: number): number {
  const s = (input - from0) / (from1 - from0);
  return (1 - s) * to0 + s * to1;
}

function piecewiseLinear(input: number, from: number[], to: number[]): number {
  const k = from.findIndex((z) => input < z);
  if (k > 0) return linear(input, from[k - 1]!, from[k]!, to[k - 1]!, to[k]!);
  if (k === 0) return to[0]!;
  return to[to.length - 1]!;
}

export function yearFromX(x: number, width: number, mode: number): number {
  const sp = SCALE_MODES[mode] ?? SCALE_MODES[0]!;
  const r = width <= 0 ? 0 : x / width;
  const year = Math.round(piecewiseLinear(r, sp.rKnots, sp.yearKnots));
  if (year === 0) return 1;
  if (year < MIN_YEAR) return MIN_YEAR;
  if (year > MAX_YEAR) return MAX_YEAR;
  return year;
}

export function xFromYear(year: number, width: number, mode: number): number {
  const sp = SCALE_MODES[mode] ?? SCALE_MODES[0]!;
  const r = piecewiseLinear(year, sp.yearKnots, sp.rKnots);
  return r * width;
}

export function cycleScaleMode(mode: number): 0 | 1 | 2 {
  return ((mode + 1) % SCALE_MODES.length) as 0 | 1 | 2;
}
