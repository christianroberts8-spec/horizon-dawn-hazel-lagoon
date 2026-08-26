import { useEffect } from "react";
import { MAX_YEAR, MAX_ZOOM, MIN_YEAR, MIN_ZOOM } from "@/lib/atlas/constants";
import { isAtEnd } from "@/lib/atlas/date";
import {
  wikipediaCenturyUrl,
  wikipediaDecadeUrl,
  wikipediaYearUrl,
} from "@/lib/atlas/format-year";
import { useAtlas } from "@/lib/atlas/store";
import { AtlasMap } from "./atlas-map";
import { HelpDialog } from "./help-dialog";
import { PlaybackBar } from "./playback-bar";
import { PolityPanel } from "./polity-panel";
import { SearchDialog } from "./search-dialog";
import { SettingsDialog } from "./settings-dialog";
import { TopBar } from "./top-bar";
import { YearBar } from "./year-bar";
import { YearHud } from "./year-hud";
import { YearToast } from "./year-toast";

export function AtlasApp() {
  useEffect(() => {
    useAtlas.getState().hydrate();
  }, []);
  return <AtlasShell />;
}

function AtlasShell() {
  const hover = useAtlas((s) => s.hover);
  const selected = useAtlas((s) => s.selected);
  const playing = useAtlas((s) => s.playing);
  const year = useAtlas((s) => s.year);
  const month = useAtlas((s) => s.month);
  const day = useAtlas((s) => s.day);
  const timeUnit = useAtlas((s) => s.timeUnit);
  const playMs = useAtlas((s) => s.playMs);

  useEffect(() => {
    const w = window as Window & {
      __atlasPlayhead?: () => { year: number; month: number; day: number; timeUnit: string };
    };
    w.__atlasPlayhead = () => {
      const s = useAtlas.getState();
      return { year: s.year, month: s.month, day: s.day, timeUnit: s.timeUnit, loading: s.loading };
    };
    return () => {
      delete w.__atlasPlayhead;
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (isAtEnd({ year, month, day }, timeUnit)) {
      useAtlas.getState().pause();
      return;
    }
    const id = window.setTimeout(() => {
      useAtlas.getState().stepYear(1);
    }, playMs);
    return () => window.clearTimeout(id);
  }, [playing, year, month, day, timeUnit, playMs]);

  useAtlasKeys();

  return (
    <main className="fixed inset-0 overflow-hidden overscroll-none bg-bg text-fg">
      <h1 className="atlas-sr">WebHistory Atlas</h1>
      <AtlasMap />
      <TopBar />
      <YearHud />
      <PolityPanel />
      <PlaybackBar />
      <div className="absolute inset-x-0 bottom-0 z-20">
        <YearBar />
      </div>
      <YearToast />
      <HelpDialog />
      <SearchDialog />
      <SettingsDialog />
      {hover && hover !== selected ? (
        <div className="pointer-events-none absolute bottom-14 left-1/2 z-20 -translate-x-1/2 rounded-full bg-surface/90 px-3 py-1 text-xs text-fg shadow-[var(--shadow-panel)]">
          {hover}
        </div>
      ) : null}
    </main>
  );
}

function useAtlasKeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      const s = useAtlas.getState();

      if (e.key === "Escape") {
        s.setHelpOpen(false);
        s.setSearchOpen(false);
        s.setSettingsOpen(false);
        s.setSelected(null);
        s.pause();
        return;
      }
      if (e.key === "?" && !typing) {
        e.preventDefault();
        s.setHelpOpen(!s.helpOpen);
        return;
      }
      if (typing) return;

      const step = e.shiftKey ? 10 : e.ctrlKey || e.metaKey ? 100 : 1;
      const pan = 18 / s.zoom;

      switch (e.key) {
        case ",":
        case "<":
        case "ArrowLeft":
          e.preventDefault();
          s.stepYear(-step);
          break;
        case ".":
        case ">":
        case "ArrowRight":
          e.preventDefault();
          s.stepYear(step);
          break;
        case "[":
          s.stepYear(-1);
          break;
        case "]":
          s.stepYear(1);
          break;
        case "Home":
          s.setYear(MIN_YEAR);
          break;
        case "End":
          s.setYear(MAX_YEAR);
          break;
        case "0":
          if (!e.ctrlKey) s.setYear(1);
          break;
        case "1":
          if (!e.ctrlKey) s.setYear(1000);
          break;
        case "Enter":
          e.preventDefault();
          break;
        case " ":
          e.preventDefault();
          s.togglePlay();
          break;
        case "/":
          e.preventDefault();
          s.setSearchOpen(true);
          break;
        case "h":
          s.setView({ lon: s.lon - pan });
          break;
        case "l":
          s.setView({ lon: s.lon + pan });
          break;
        case "k":
          s.setView({ lat: Math.min(80, s.lat + pan) });
          break;
        case "j":
          s.setView({ lat: Math.max(-80, s.lat - pan) });
          break;
        case "z":
        case "i":
          s.setZoom(Math.min(MAX_ZOOM, s.zoom + 0.5));
          break;
        case "Z":
        case "x":
        case "o":
          s.setZoom(Math.max(MIN_ZOOM, s.zoom - 0.5));
          break;
        case "C":
          window.open(wikipediaCenturyUrl(s.year), "_blank");
          break;
        case "D":
          window.open(wikipediaDecadeUrl(s.year), "_blank");
          break;
        case "Y":
          window.open(wikipediaYearUrl(s.year), "_blank");
          break;
        default:
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
