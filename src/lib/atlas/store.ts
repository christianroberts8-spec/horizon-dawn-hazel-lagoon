import { create } from "zustand";
import {
  DEFAULT_LAT,
  DEFAULT_LON,
  DEFAULT_PLAY_MS,
  DEFAULT_YEAR,
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  type Lang,
} from "./constants";
import { addDate, clampDate, formatPlayhead, type TimeUnit } from "./date";
import { clampYear, nearestSnapshot, borderYear } from "./years";

const STORAGE_KEY = "webhistory-atlas-view";

interface PersistShape {
  year: number;
  month: number;
  day: number;
  timeUnit: TimeUnit;
  zoom: number;
  lon: number;
  lat: number;
  lang: Lang;
  scaleMode: 0 | 1 | 2;
}

function readUrl(): Partial<PersistShape> {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const num = (k: string) => {
    const v = q.get(k);
    return v === null || v === "" ? undefined : Number(v);
  };
  const year = num("year");
  const month = num("month");
  const day = num("day");
  const zoom = num("zoom");
  const lon = num("lon");
  const lat = num("lat");
  const lang = q.get("lang");
  const scale = num("scale");
  const unit = q.get("unit");
  return {
    year: year === undefined || Number.isNaN(year) ? undefined : clampYear(year),
    month: month === undefined || Number.isNaN(month) ? undefined : month,
    day: day === undefined || Number.isNaN(day) ? undefined : day,
    timeUnit: unit === "month" || unit === "day" || unit === "year" ? unit : undefined,
    zoom: zoom === undefined || Number.isNaN(zoom) ? undefined : zoom,
    lon: lon === undefined || Number.isNaN(lon) ? undefined : lon,
    lat: lat === undefined || Number.isNaN(lat) ? undefined : lat,
    lang: lang === "ja" || lang === "zh" || lang === "en" ? lang : undefined,
    scaleMode: scale === 0 || scale === 1 || scale === 2 ? scale : undefined,
  };
}

function readStorage(): Partial<PersistShape> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PersistShape;
  } catch {
    return {};
  }
}

function writeUrl(s: PersistShape) {
  if (typeof window === "undefined") return;
  const q = new URLSearchParams();
  q.set("year", String(s.year));
  if (s.month !== 1) q.set("month", String(s.month));
  if (s.day !== 1) q.set("day", String(s.day));
  if (s.timeUnit !== "year") q.set("unit", s.timeUnit);
  q.set("zoom", s.zoom.toFixed(2));
  q.set("lon", s.lon.toFixed(2));
  q.set("lat", s.lat.toFixed(2));
  q.set("lang", s.lang);
  if (s.scaleMode !== 0) q.set("scale", String(s.scaleMode));
  const url = `${window.location.pathname}?${q.toString()}`;
  window.history.replaceState(null, "", url);
}

function writeStorage(s: PersistShape) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* quota */
  }
}

export interface AtlasState {
  year: number;
  month: number;
  day: number;
  timeUnit: TimeUnit;
  zoom: number;
  lon: number;
  lat: number;
  lang: Lang;
  scaleMode: 0 | 1 | 2;
  playing: boolean;
  playMs: number;
  hideUi: boolean;
  selected: string | null;
  hover: string | null;
  toast: string | null;
  helpOpen: boolean;
  searchOpen: boolean;
  settingsOpen: boolean;
  loading: boolean;
  hydrated: boolean;
  setYear: (year: number, opts?: { toast?: boolean; stop?: boolean }) => void;
  setMonth: (month: number) => void;
  setDay: (day: number) => void;
  setTimeUnit: (unit: TimeUnit) => void;
  stepYear: (delta: number) => void;
  setView: (partial: Partial<Pick<AtlasState, "zoom" | "lon" | "lat">>) => void;
  setZoom: (zoom: number) => void;
  setLang: (lang: Lang) => void;
  cycleScale: () => void;
  setScaleMode: (mode: 0 | 1 | 2) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  accelerate: (coef: number) => void;
  resetSpeed: () => void;
  setSelected: (name: string | null) => void;
  setHover: (name: string | null) => void;
  setHideUi: (hide: boolean) => void;
  setHelpOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setLoading: (loading: boolean) => void;
  persist: () => void;
  hydrate: () => void;
  snapshotYear: () => number;
}

function persistShape(s: AtlasState): PersistShape {
  return {
    year: s.year,
    month: s.month,
    day: s.day,
    timeUnit: s.timeUnit,
    zoom: s.zoom,
    lon: s.lon,
    lat: s.lat,
    lang: s.lang,
    scaleMode: s.scaleMode,
  };
}

export const useAtlas = create<AtlasState>((set, get) => ({
  year: DEFAULT_YEAR,
  month: 1,
  day: 1,
  timeUnit: "year",
  zoom: DEFAULT_ZOOM,
  lon: DEFAULT_LON,
  lat: DEFAULT_LAT,
  lang: "en",
  scaleMode: 0,
  playing: false,
  playMs: DEFAULT_PLAY_MS,
  hideUi: false,
  selected: null,
  hover: null,
  toast: null,
  helpOpen: false,
  searchOpen: false,
  settingsOpen: false,
  loading: true,
  hydrated: false,
  hydrate: () => {
    if (get().hydrated) return;
    const boot = { ...readStorage(), ...readUrl() };
    const date = clampDate(boot.year ?? get().year, boot.month ?? get().month, boot.day ?? get().day);
    set({
      year: date.year,
      month: date.month,
      day: date.day,
      timeUnit: boot.timeUnit ?? get().timeUnit,
      zoom: boot.zoom ?? get().zoom,
      lon: boot.lon ?? get().lon,
      lat: boot.lat ?? get().lat,
      lang: boot.lang ?? get().lang,
      scaleMode: boot.scaleMode ?? get().scaleMode,
      hydrated: true,
    });
    get().persist();
  },
  setYear: (year, opts) => {
    const cur = get();
    const next = clampDate(year, cur.month, cur.day);
    set({
      year: next.year,
      month: next.month,
      day: next.day,
      toast: opts?.toast === false ? cur.toast : formatPlayhead(next, cur.lang, "year"),
      playing: opts?.stop === false ? cur.playing : false,
      selected: null,
    });
    get().persist();
  },
  setMonth: (month) => {
    const cur = get();
    const next = clampDate(cur.year, month, cur.day);
    set({
      year: next.year,
      month: next.month,
      day: next.day,
      timeUnit: "month",
      toast: formatPlayhead(next, cur.lang, "month"),
      selected: null,
    });
    get().persist();
  },
  setDay: (day) => {
    const cur = get();
    const next = clampDate(cur.year, cur.month, day);
    set({
      year: next.year,
      month: next.month,
      day: next.day,
      timeUnit: "day",
      toast: formatPlayhead(next, cur.lang, "day"),
      selected: null,
    });
    get().persist();
  },
  setTimeUnit: (unit) => {
    set({ timeUnit: unit });
    get().persist();
  },
  stepYear: (delta) => {
    const cur = get();
    const next = addDate({ year: cur.year, month: cur.month, day: cur.day }, cur.timeUnit, delta);
    set({
      year: next.year,
      month: next.month,
      day: next.day,
      toast: formatPlayhead(next, cur.lang, cur.timeUnit),
      selected: null,
    });
    get().persist();
  },
  setView: (partial) => {
    set(partial);
    get().persist();
  },
  setZoom: (zoom) => {
    const z = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));
    set({ zoom: z });
    get().persist();
  },
  setLang: (lang) => {
    set({ lang });
    get().persist();
  },
  cycleScale: () => {
    set({ scaleMode: (((get().scaleMode + 1) % 3) as 0 | 1 | 2) });
    get().persist();
  },
  setScaleMode: (mode) => {
    set({ scaleMode: mode });
    get().persist();
  },
  play: () => set({ playing: true }),
  pause: () => set({ playing: false }),
  togglePlay: () => set({ playing: !get().playing }),
  accelerate: (coef) => {
    const next = Math.max(20, Math.min(8000, get().playMs / coef));
    set({ playMs: next, playing: true });
  },
  resetSpeed: () => set({ playMs: DEFAULT_PLAY_MS, playing: true }),
  setSelected: (name) => set({ selected: name }),
  setHover: (name) => set({ hover: name }),
  setHideUi: (hide) => set({ hideUi: hide }),
  setHelpOpen: (open) => set({ helpOpen: open, playing: open ? false : get().playing }),
  setSearchOpen: (open) => set({ searchOpen: open, playing: open ? false : get().playing }),
  setSettingsOpen: (open) => set({ settingsOpen: open }),
  setLoading: (loading) => set({ loading }),
  persist: () => {
    writeUrl(persistShape(get()));
    writeStorage(persistShape(get()));
  },
  snapshotYear: () => borderYear(nearestSnapshot(get().year)),
}));
