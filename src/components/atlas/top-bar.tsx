import { CircleHelp, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_NAME, LANGS } from "@/lib/atlas/constants";
import { useAtlas } from "@/lib/atlas/store";
import { ERA_JUMPS } from "@/lib/atlas/years";

export function TopBar() {
  const lang = useAtlas((s) => s.lang);
  const setLang = useAtlas((s) => s.setLang);
  const hideUi = useAtlas((s) => s.hideUi);
  const setHelpOpen = useAtlas((s) => s.setHelpOpen);
  const setSearchOpen = useAtlas((s) => s.setSearchOpen);
  const setSettingsOpen = useAtlas((s) => s.setSettingsOpen);
  const setYear = useAtlas((s) => s.setYear);
  const year = useAtlas((s) => s.year);

  if (hideUi) {
    return (
      <button
        type="button"
        className="absolute top-3 left-3 z-20 rounded-md bg-surface/90 px-3 py-2 text-xs text-muted shadow-[var(--shadow-panel)]"
        onClick={() => useAtlas.getState().setHideUi(false)}
      >
        Show controls
      </button>
    );
  }

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 p-3">
      <div className="pointer-events-auto flex items-start gap-2">
        <div className="rounded-xl bg-surface/92 px-3 py-2 shadow-[var(--shadow-panel)] backdrop-blur-sm">
          <p className="font-display text-lg leading-none font-medium tracking-tight">{APP_NAME}</p>
          <p className="mt-1 hidden text-[11px] text-muted sm:block">4000 BC – 2026</p>
        </div>
        <div className="flex items-center gap-1 rounded-xl bg-surface/92 p-1 shadow-[var(--shadow-panel)]">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
          >
            <Search />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Help"
            onClick={() => setHelpOpen(true)}
          >
            <CircleHelp />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Settings"
            onClick={() => setSettingsOpen(true)}
          >
            <Menu />
          </Button>
        </div>
        <label className="sr-only" htmlFor="lang-select">
          Language
        </label>
        <select
          id="lang-select"
          value={lang}
          onChange={(e) => setLang(e.target.value as typeof lang)}
          className="h-11 rounded-xl bg-surface/92 px-2 text-sm text-fg shadow-[var(--shadow-panel)]"
        >
          {LANGS.map((l) => (
            <option key={l.id} value={l.id}>
              {l.label}
            </option>
          ))}
        </select>
      </div>
      <div className="pointer-events-auto mt-2 hidden gap-1 overflow-x-auto pb-1 md:flex">
        {ERA_JUMPS.map((j) => (
          <button
            key={j.year}
            type="button"
            onClick={() => setYear(j.year)}
            className={`h-8 shrink-0 rounded-full px-2.5 text-[11px] ${
              year === j.year ? "bg-accent text-accent-fg" : "bg-surface/80 text-muted hover:text-fg"
            }`}
          >
            {j.label}
          </button>
        ))}
      </div>
    </header>
  );
}
