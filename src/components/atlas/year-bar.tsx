import { useEffect, useRef } from "react";
import { HISTORY_EVENTS } from "@/lib/atlas/events";
import { useAtlas } from "@/lib/atlas/store";
import { SCALE_MODES, xFromYear, yearFromX } from "@/lib/atlas/year-scale";
import { SNAPSHOTS } from "@/lib/atlas/years";

export function YearBar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const year = useAtlas((s) => s.year);
  const scaleMode = useAtlas((s) => s.scaleMode);
  const hideUi = useAtlas((s) => s.hideUi);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, rect.width);
      const height = 36;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#1a2129";
      ctx.fillRect(0, 0, width, height);

      const y = useAtlas.getState().year;
      const mode = useAtlas.getState().scaleMode;
      const sp = SCALE_MODES[mode]!;

      ctx.fillStyle = "#262e38";
      for (let yr = -4000; yr < 2026; yr += 200) {
        const x1 = xFromYear(yr, width, mode);
        const x2 = xFromYear(yr + 100, width, mode);
        ctx.fillRect(x1, 0, Math.max(1, x2 - x1), height);
      }

      ctx.fillStyle = "rgba(184, 196, 206, 0.38)";
      for (const snap of SNAPSHOTS) {
        const x = xFromYear(snap.year, width, mode);
        ctx.fillRect(x, 4, 1.2, height - 8);
      }

      ctx.fillStyle = "#c45c4a";
      for (const ev of HISTORY_EVENTS) {
        const x = xFromYear(ev.year, width, mode);
        ctx.beginPath();
        ctx.arc(x, 8, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#c9c3b8";
      ctx.font = "600 11px 'Source Sans 3', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const label of sp.yearLabels) {
        const x = xFromYear(label, width, mode);
        const text = label === 0 ? "1" : String(label);
        ctx.fillText(text, x, height / 2 + 7);
      }

      const cx = xFromYear(y, width, mode);
      ctx.fillStyle = "#ece8e1";
      ctx.beginPath();
      ctx.moveTo(cx, 1);
      ctx.lineTo(cx - 6, 15);
      ctx.lineTo(cx + 6, 15);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(cx - 1.25, 14, 2.5, height - 16);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(wrap);
    const unsub = useAtlas.subscribe(draw);
    return () => {
      ro.disconnect();
      unsub();
    };
  }, []);

  useEffect(() => {
    void year;
    void scaleMode;
  }, [year, scaleMode]);

  const pick = (clientX: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const y = yearFromX(clientX - rect.left, rect.width, useAtlas.getState().scaleMode);
    useAtlas.getState().setYear(y, { stop: true, toast: true });
  };

  return (
    <div
      ref={wrapRef}
      className={`relative h-9 w-full shrink-0 cursor-ew-resize touch-none select-none ${
        hideUi ? "pointer-events-none opacity-0" : ""
      }`}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        pick(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        if (e.clientY < 0) {
          useAtlas.getState().cycleScale();
          dragging.current = false;
          return;
        }
        pick(e.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <canvas ref={canvasRef} className="block h-9 w-full" />
    </div>
  );
}
