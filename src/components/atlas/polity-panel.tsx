import { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { wikipediaPolityUrl } from "@/lib/atlas/format-year";
import { loadPolities } from "@/lib/atlas/load";
import { useAtlas } from "@/lib/atlas/store";
import type { PolityMeta } from "@/lib/atlas/types";
import { borderYear, nearestSnapshot } from "@/lib/atlas/years";

export function PolityPanel() {
  const selected = useAtlas((s) => s.selected);
  const year = useAtlas((s) => s.year);
  const setSelected = useAtlas((s) => s.setSelected);
  const [meta, setMeta] = useState<PolityMeta | null>(null);

  useEffect(() => {
    if (!selected) {
      setMeta(null);
      return;
    }
    let live = true;
    void loadPolities()
      .then((all) => {
        if (!live) return;
        setMeta(all[selected] ?? null);
      })
      .catch(() => {
        if (live) setMeta(null);
      });
    return () => {
      live = false;
    };
  }, [selected]);

  if (!selected) return null;

  const snap = nearestSnapshot(year);
  const article = wikipediaPolityUrl(selected, meta?.article);
  const span =
    meta?.seen && meta.seen.length === 2
      ? `${fmt(meta.seen[0]!)} – ${fmt(meta.seen[1]!)}`
      : null;

  return (
    <aside className="absolute top-16 left-3 z-20 w-[min(22rem,calc(100%-1.5rem))] rounded-xl bg-surface/94 p-4 shadow-[var(--shadow-panel)] backdrop-blur-sm max-md:top-auto max-md:bottom-[4.75rem]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl leading-snug font-medium tracking-tight text-fg">
            {selected}
          </h2>
          <p className="mt-1 text-xs text-muted">
            {snap.era}
            {span ? ` · attested ${span}` : null}
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Close"
          onClick={() => setSelected(null)}
        >
          <X />
        </Button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {meta?.society ? <Badge>{meta.society}</Badge> : null}
        {meta?.kind ? <Badge>{meta.kind}</Badge> : null}
        {meta?.abbrev && meta.abbrev !== selected ? <Badge>{meta.abbrev}</Badge> : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Political outline for this year comes from the {fmt(borderYear(snap))} border snapshot.
        Names follow the historical basemap, not a legal claim.
      </p>
      <a
        href={article}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex h-11 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-fg"
      >
        Open Wikipedia
        <ExternalLink className="size-3.5" />
      </a>
    </aside>
  );
}

function fmt(year: number): string {
  if (year < 0) return `${-year} BC`;
  return String(year);
}
