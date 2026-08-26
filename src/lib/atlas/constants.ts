export const APP_NAME = "WebHistory Atlas";
export const MIN_YEAR = -4000;
export const MAX_YEAR = 2026;
export const DEFAULT_YEAR = 1000;
export const DEFAULT_LON = 28;
export const DEFAULT_LAT = 28;
export const DEFAULT_ZOOM = 1.28;
export const MIN_ZOOM = 0.35;
export const MAX_ZOOM = 14;
export const DEFAULT_PLAY_MS = 1000;

export const MAP = {
  ocean: "#1c2733",
  unnamed: "#2a333e",
  unnamedStroke: "#1a222b",
  border: "rgba(8, 10, 12, 0.45)",
  selectedStroke: "#ece8e1",
  hoverStroke: "#c9d2da",
  graticule: "rgba(236, 232, 225, 0.07)",
  label: "#ece8e1",
  labelHalo: "rgba(12, 16, 20, 0.82)",
} as const;

export type Lang = "en" | "ja" | "zh";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "ja", label: "日本語" },
  { id: "zh", label: "中文" },
];
