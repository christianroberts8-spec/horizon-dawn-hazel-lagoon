import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { TIME_UNITS, daysInMonth, monthLabel } from "@/lib/atlas/date";
import { formatYearPrimary, formatYearSecondary } from "@/lib/atlas/format-year";
import { useAtlas } from "@/lib/atlas/store";
import { clampYear, nearestSnapshot, borderYear } from "@/lib/atlas/years";
import { eventAt } from "@/lib/atlas/events";
import { cn } from "@/lib/utils";

export function YearHud() {
  const year = useAtlas((s) => s.year);
  const month = useAtlas((s) => s.month);
  const day = useAtlas((s) => s.day);
  const timeUnit = useAtlas((s) => s.timeUnit);
  const setTimeUnit = useAtlas((s) => s.setTimeUnit);
  const setMonth = useAtlas((s) => s.setMonth);
  const setDay = useAtlas((s) => s.setDay);
  const lang = useAtlas((s) => s.lang);
  const playing = useAtlas((s) => s.playing);
  const playMs = useAtlas((s) => s.playMs);
  const pause = useAtlas((s) => s.pause);
  const snap = nearestSnapshot(year);
  const asOf = borderYear(snap);
  const event = eventAt(year);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(year));
  const inputRef = useRef<HTMLInputElement>(null);
  const dim = daysInMonth(year, month);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const commit = () => {
    const n = Number(draft);
    if (Number.isFinite(n)) useAtlas.getState().setYear(clampYear(n));
    setEditing(false);
  };

  return (
    <div className="pointer-events-none absolute top-3 right-3 z-20 flex max-w-[min(100%-1.5rem,24rem)] flex-col items-end gap-1 max-md:top-[4.75rem]">
      <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
        {playing ? (
          <button
            type="button"
            onClick={pause}
            className="rounded-md bg-bg/80 px-2 py-1 font-mono text-xs text-accent tabular-nums"
          >
            {(playMs / 1000).toFixed(playMs >= 1000 ? 1 : 2).replace(/\.0$/, "")}s
          </button>
        ) : null}
        <div
          className="flex rounded-lg bg-surface/92 p-0.5 shadow-[var(--shadow-panel)]"
          role="tablist"
          aria-label="Timeline unit"
        >
          {TIME_UNITS.map((u) => (
            <button
              key={u.id}
              type="button"
              role="tab"
              aria-selected={timeUnit === u.id}
              title={`Step the timeline by ${u.label.toLowerCase()}s`}
              onClick={() => setTimeUnit(u.id)}
              className={cn(
                "h-8 rounded-md px-2.5 text-xs font-medium max-md:px-2",
                timeUnit === u.id ? "bg-accent text-accent-fg" : "text-muted hover:text-fg",
              )}
            >
              {u.label}
            </button>
          ))}
        </div>
        {editing ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              commit();
            }}
          >
            <Input
              ref={inputRef}
              value={draft}
              inputMode="numeric"
              aria-label="Year"
              className="h-9 w-24 bg-bg text-right font-mono tabular-nums"
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commit}
              onKeyDown={(e) => {
                if (e.key === "Escape") setEditing(false);
              }}
            />
          </form>
        ) : (
          <button
            type="button"
            className="rounded-md bg-surface/92 px-3 py-1.5 font-display text-lg leading-none font-medium tracking-tight text-fg shadow-[var(--shadow-panel)] tabular-nums"
            onClick={() => {
              setDraft(String(year));
              setEditing(true);
              setTimeUnit("year");
            }}
            title="Type a year"
          >
            {formatYearPrimary(year, lang)}
          </button>
        )}
      </div>
      <div className="pointer-events-auto flex items-center gap-1">
        <label className="sr-only" htmlFor="atlas-month">
          Month
        </label>
        <select
          id="atlas-month"
          value={month}
          aria-label="Month"
          title="Month"
          onChange={(e) => setMonth(Number(e.target.value))}
          className={cn(
            "h-7 rounded-md px-1.5 text-xs tabular-nums shadow-[var(--shadow-panel)]",
            timeUnit === "month" ? "bg-accent text-accent-fg" : "bg-bg/55 text-muted hover:text-fg",
          )}
        >
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <option key={m} value={m}>
              {monthLabel(m, lang)}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="atlas-day">
          Day
        </label>
        <select
          id="atlas-day"
          value={Math.min(day, dim)}
          aria-label="Day"
          title="Day"
          onChange={(e) => setDay(Number(e.target.value))}
          className={cn(
            "h-7 rounded-md px-1.5 text-xs tabular-nums shadow-[var(--shadow-panel)]",
            timeUnit === "day" ? "bg-accent text-accent-fg" : "bg-bg/55 text-muted hover:text-fg",
          )}
        >
          {Array.from({ length: dim }, (_, i) => i + 1).map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>
      <p className="rounded-md bg-bg/55 px-2 py-0.5 text-right text-xs text-muted backdrop-blur-sm">
        {formatYearSecondary(year, lang, snap.era)}
      </p>
      {asOf !== year ? (
        <p className="rounded-md bg-bg/55 px-2 py-0.5 text-right text-[11px] text-subtle">
          {asOf === 2026 && year >= 2011
            ? "Present-day borders"
            : `Borders as of ${asOf < 0 ? `${-asOf} BC` : asOf}`}
        </p>
      ) : null}
      {event ? (
        <p className="max-w-56 rounded-md bg-surface/90 px-2 py-1 text-right text-[11px] text-fg shadow-[var(--shadow-panel)]">
          {event.title}
        </p>
      ) : null}
    </div>
  );
}
