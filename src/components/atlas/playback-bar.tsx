import type { ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FastForward,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MAX_ZOOM, MIN_ZOOM } from "@/lib/atlas/constants";
import { isAtEnd, isAtStart } from "@/lib/atlas/date";
import { useAtlas } from "@/lib/atlas/store";
import { cn } from "@/lib/utils";

const UNIT_WORD = { year: "year", month: "month", day: "day" } as const;

export function PlaybackBar() {
  const playing = useAtlas((s) => s.playing);
  const year = useAtlas((s) => s.year);
  const month = useAtlas((s) => s.month);
  const day = useAtlas((s) => s.day);
  const timeUnit = useAtlas((s) => s.timeUnit);
  const zoom = useAtlas((s) => s.zoom);
  const hideUi = useAtlas((s) => s.hideUi);
  const playMs = useAtlas((s) => s.playMs);
  const step = useAtlas((s) => s.stepYear);
  const setZoom = useAtlas((s) => s.setZoom);
  const play = useAtlas((s) => s.play);
  const pause = useAtlas((s) => s.pause);
  const accelerate = useAtlas((s) => s.accelerate);
  const resetSpeed = useAtlas((s) => s.resetSpeed);

  if (hideUi) return null;

  const speed = 1000 / playMs;
  const date = { year, month, day };
  const atStart = isAtStart(date, timeUnit);
  const atEnd = isAtEnd(date, timeUnit);
  const word = UNIT_WORD[timeUnit];
  const plural = (n: number) => `${n} ${word}${n === 1 ? "" : "s"}`;

  return (
    <div className="pointer-events-none absolute right-3 bottom-[3.25rem] z-20 flex flex-col gap-1 max-md:right-2 max-md:bottom-[4.5rem] md:top-1/2 md:right-3 md:bottom-auto md:-translate-y-1/2">
      <div className="pointer-events-auto flex flex-row items-center gap-1 rounded-xl bg-surface/92 p-1 shadow-[var(--shadow-panel)] backdrop-blur-sm md:flex-col">
        <IconBtn label="Zoom out" disabled={zoom <= MIN_ZOOM} onClick={() => setZoom(zoom - 0.5)}>
          <ZoomOut />
        </IconBtn>
        <IconBtn label="Zoom in" disabled={zoom >= MAX_ZOOM} onClick={() => setZoom(zoom + 0.5)}>
          <ZoomIn />
        </IconBtn>
      </div>
      <div className="pointer-events-auto flex flex-row items-center gap-0.5 rounded-xl bg-surface/92 p-1 shadow-[var(--shadow-panel)] backdrop-blur-sm md:flex-col">
        {playing ? (
          <>
            <IconBtn label="Pause" onClick={pause}>
              <Pause />
            </IconBtn>
            <IconBtn label="Slower" onClick={() => accelerate(0.5)}>
              <RotateCcw />
            </IconBtn>
            <IconBtn label="Faster" onClick={() => accelerate(2)}>
              <FastForward />
            </IconBtn>
            <div className="px-1 text-center font-mono text-[10px] text-muted tabular-nums md:py-1">
              {speed >= 10 ? `${Math.round(speed)}×` : `${speed.toFixed(1)}×`}
            </div>
            <IconBtn label="Reset speed" onClick={resetSpeed}>
              <span className="text-[10px] font-semibold">1×</span>
            </IconBtn>
          </>
        ) : (
          <>
            <IconBtn label={`Back ${plural(100)}`} disabled={atStart} onClick={() => step(-100)}>
              <TripleChevrons dir="left" />
            </IconBtn>
            <IconBtn label={`Back ${plural(10)}`} disabled={atStart} onClick={() => step(-10)}>
              <ChevronsLeft />
            </IconBtn>
            <IconBtn label={`Back ${plural(1)}`} disabled={atStart} onClick={() => step(-1)}>
              <ChevronLeft />
            </IconBtn>
            <IconBtn label="Play" disabled={atEnd} onClick={play}>
              <Play className="ml-0.5" />
            </IconBtn>
            <IconBtn label={`Forward ${plural(1)}`} disabled={atEnd} onClick={() => step(1)}>
              <ChevronRight />
            </IconBtn>
            <IconBtn label={`Forward ${plural(10)}`} disabled={atEnd} onClick={() => step(10)}>
              <ChevronsRight />
            </IconBtn>
            <IconBtn label={`Forward ${plural(100)}`} disabled={atEnd} onClick={() => step(100)}>
              <TripleChevrons dir="right" />
            </IconBtn>
            <div className="px-1 text-center font-mono text-[10px] tracking-wide text-muted uppercase md:py-1">
              {word}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function TripleChevrons({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={dir === "right" ? "size-4 -scale-x-100" : "size-4"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 17 15 12 20 7" />
      <polyline points="14 17 9 12 14 7" />
      <polyline points="8 17 3 12 8 7" />
    </svg>
  );
}

function IconBtn({
  label,
  children,
  onClick,
  disabled,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn("text-fg")}
    >
      {children}
    </Button>
  );
}
