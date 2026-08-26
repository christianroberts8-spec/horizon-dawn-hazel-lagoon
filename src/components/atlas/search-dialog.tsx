import { useEffect, useMemo, useState } from "react";
import { geoCentroid } from "d3-geo";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { loadBorders } from "@/lib/atlas/load";
import { displayName } from "@/lib/atlas/rulers";
import { useAtlas } from "@/lib/atlas/store";
import { borderYear, nearestSnapshot } from "@/lib/atlas/years";

export function SearchDialog() {
  const open = useAtlas((s) => s.searchOpen);
  const setOpen = useAtlas((s) => s.setSearchOpen);
  const year = useAtlas((s) => s.year);
  const [query, setQuery] = useState("");
  const [names, setNames] = useState<{ name: string; lon: number; lat: number }[]>([]);

  const snap = borderYear(nearestSnapshot(year));

  useEffect(() => {
    if (!open) return;
    let live = true;
    void loadBorders(snap).then((fc) => {
      if (!live) return;
      const seen = new Map<string, { name: string; lon: number; lat: number }>();
      for (const f of fc.features) {
        const name = displayName(f.properties.NAME, f.properties.SUBJECTO);
        if (!name || seen.has(name)) continue;
        const c = geoCentroid(f);
        if (!Number.isFinite(c[0]) || !Number.isFinite(c[1])) continue;
        seen.set(name, { name, lon: c[0], lat: c[1] });
      }
      setNames([...seen.values()].sort((a, b) => a.name.localeCompare(b.name)));
    });
    return () => {
      live = false;
    };
  }, [open, snap]);

  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return names.slice(0, 18);
    return names.filter((n) => n.name.toLowerCase().includes(q)).slice(0, 18);
  }, [names, query]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-4">
        <DialogHeader>
          <DialogTitle>Find a polity</DialogTitle>
          <DialogDescription>Search names on the current border snapshot.</DialogDescription>
        </DialogHeader>
        <Input
          autoFocus
          value={query}
          placeholder="Byzantine, Song, Mali…"
          onChange={(e) => setQuery(e.target.value)}
        />
        <ul className="atlas-scroll mt-3 max-h-72 overflow-y-auto rounded-md bg-surface-2">
          {hits.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-muted">No matching names</li>
          ) : (
            hits.map((hit) => (
              <li key={hit.name}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm hover:bg-fg/6"
                  onClick={() => {
                    useAtlas.getState().setView({ lon: hit.lon, lat: hit.lat, zoom: Math.max(2.4, useAtlas.getState().zoom) });
                    useAtlas.getState().setSelected(hit.name);
                    setOpen(false);
                    setQuery("");
                  }}
                >
                  <span>{hit.name}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
