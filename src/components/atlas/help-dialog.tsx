import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useAtlas } from "@/lib/atlas/store";

const SHORTCUTS: { keys: string; action: string }[] = [
  { keys: "Year / Month / Day", action: "Switch what the skip buttons step" },
  { keys: "chevron  /  Shift  /  Ctrl", action: "Step 1 / 10 / 100 of the unit" },
  { keys: "[  ]  or  ← →", action: "Step 1 of the selected unit" },
  { keys: "Home  End", action: "Jump to 4000 BC / 2026" },
  { keys: "0  /  1", action: "Jump to AD 1 / AD 1000" },
  { keys: "Enter", action: "Type a year" },
  { keys: "h j k l", action: "Pan the map" },
  { keys: "z  /  x", action: "Zoom in / out" },
  { keys: "Space", action: "Play or pause" },
  { keys: "/", action: "Search polities" },
  { keys: "C  D  Y", action: "Wikipedia century / decade / year" },
  { keys: "?", action: "This help" },
];

const TOUCH: { keys: string; action: string }[] = [
  { keys: "One finger", action: "Drag to pan · tap a country" },
  { keys: "Two fingers", action: "Hold, then pinch to zoom the view" },
  { keys: "Two-finger drag", action: "Pan while zoomed" },
];

export function HelpDialog() {
  const open = useAtlas((s) => s.helpOpen);
  const setOpen = useAtlas((s) => s.setHelpOpen);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[min(36rem,86vh)] overflow-y-auto atlas-scroll">
        <DialogHeader>
          <DialogTitle>WebHistory Atlas</DialogTitle>
          <DialogDescription>
            Drag the map, scrub the year bar, or press play — political borders redraw from 4000
            BC to 2026. Switch Year, Month, or Day beside the year; then one chevron steps 1,
            two chevrons step 10, and three chevrons step 100 of that unit. On a phone, hold two
            fingers on the map and pinch to zoom.
          </DialogDescription>
        </DialogHeader>
        <h3 className="mb-2 text-sm font-medium text-fg">On a phone</h3>
        <ul className="mb-4 space-y-1.5 text-sm">
          {TOUCH.map((row) => (
            <li key={row.keys} className="flex justify-between gap-4">
              <span className="font-mono text-xs text-accent">{row.keys}</span>
              <span className="text-right text-muted">{row.action}</span>
            </li>
          ))}
        </ul>
        <h3 className="mb-2 text-sm font-medium text-fg">Shortcuts</h3>
        <ul className="space-y-1.5 text-sm">
          {SHORTCUTS.map((row) => (
            <li key={row.keys} className="flex justify-between gap-4">
              <span className="font-mono text-xs text-accent">{row.keys}</span>
              <span className="text-right text-muted">{row.action}</span>
            </li>
          ))}
        </ul>
        <Separator className="my-4" />
        <p className="text-xs leading-relaxed text-subtle">
          Interaction follows the patched World Historical Atlas scripts (year bar, playhead,
          shortcuts). Border snapshots are a modified version of aourednik/historical-basemaps,
          simplified as TopoJSON and licensed GPL-3.0. They are schematic — not a legal or
          academic authority.
        </p>
      </DialogContent>
    </Dialog>
  );
}
