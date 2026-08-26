import { useEffect, useRef, useState } from "react";
import { geoArea, geoCentroid, geoContains, geoEquirectangular, geoGraticule10, geoPath } from "d3-geo";
import { MAP, MAX_ZOOM, MIN_ZOOM } from "@/lib/atlas/constants";
import { fillFor, fillHover } from "@/lib/atlas/color";
import { loadBorders, loadPolities, prefetchBorders, bustBorders } from "@/lib/atlas/load";
import { displayName, isDependency, normalizeRuler } from "@/lib/atlas/rulers";
import { useAtlas } from "@/lib/atlas/store";
import type { PolityCollection, PolityFeature, PolityMeta } from "@/lib/atlas/types";
import { borderYear, nearestSnapshot, SNAPSHOT_FILE_YEARS } from "@/lib/atlas/years";

interface Prepared {
  feature: PolityFeature;
  name: string;
  ruler: string | null;
  fill: string;
  hoverFill: string;
  centroid: [number, number];
  dep: boolean;
}

interface PinchState {
  dist: number;
  zoom: number;
  lon: number;
  lat: number;
  geo: [number, number] | null;
}

const graticule = geoGraticule10();

function isGlobeFill(feature: PolityFeature): boolean {
  try {
    const area = geoArea(feature);
    return !Number.isFinite(area) || area > Math.PI;
  } catch {
    return true;
  }
}

function prepare(fc: PolityCollection): Prepared[] {
  const out: Prepared[] = [];
  for (const feature of fc.features) {
    if (isGlobeFill(feature)) continue;
    const name = displayName(feature.properties.NAME, feature.properties.SUBJECTO);
    const ruler = normalizeRuler(feature.properties.SUBJECTO);
    const centroid = geoCentroid(feature) as [number, number];
    if (!Number.isFinite(centroid[0]) || !Number.isFinite(centroid[1])) continue;
    out.push({
      feature,
      name: name ?? "",
      ruler,
      fill: fillFor(ruler ?? name),
      hoverFill: fillHover(ruler ?? name),
      centroid,
      dep: isDependency(feature.properties.NAME, feature.properties.SUBJECTO),
    });
  }
  return out;
}

export function AtlasMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const zoomChipRef = useRef<HTMLDivElement>(null);
  const preparedRef = useRef<Prepared[]>([]);
  const politiesRef = useRef<Record<string, PolityMeta>>({});
  const dragRef = useRef<{ x: number; y: number; lon: number; lat: number; moved: boolean } | null>(
    null,
  );
  const pinchRef = useRef<PinchState | null>(null);
  const cameraRef = useRef({ lon: 0, lat: 0, zoom: 1 });
  const dirtyRef = useRef(true);
  const hoverRef = useRef<string | null>(null);
  const paintNowRef = useRef<() => void>(() => {
    dirtyRef.current = true;
  });
  const [borderStatus, setBorderStatus] = useState<"loading" | "ready" | "error">("loading");
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    void loadPolities()
      .then((p) => {
        politiesRef.current = p;
      })
      .catch(() => {
        /* index is optional */
      });
  }, []);

  useEffect(() => {
    const unsub = useAtlas.subscribe((s, prev) => {
      if (s.lon !== prev.lon || s.lat !== prev.lat || s.zoom !== prev.zoom) {
        if (!dragRef.current && !pinchRef.current) {
          cameraRef.current = { lon: s.lon, lat: s.lat, zoom: s.zoom };
          dirtyRef.current = true;
        }
      }
      if (s.selected !== prev.selected || s.hover !== prev.hover) {
        dirtyRef.current = true;
      }
    });
    const s = useAtlas.getState();
    cameraRef.current = { lon: s.lon, lat: s.lat, zoom: s.zoom };
    return unsub;
  }, []);

  const snapYear = useAtlas((s) => borderYear(nearestSnapshot(s.year)));

  useEffect(() => {
    let live = true;
    setBorderStatus("loading");
    useAtlas.getState().setLoading(true);

    const finish = (status: "ready" | "error") => {
      if (!live) return;
      dirtyRef.current = true;
      paintNowRef.current();
      setBorderStatus(status);
      useAtlas.getState().setLoading(false);
    };

    void loadBorders(snapYear)
      .then((fc) => {
        if (!live) return;
        try {
          preparedRef.current = prepare(fc);
        } catch {
          preparedRef.current = [];
        }
        finish(preparedRef.current.length ? "ready" : "error");
        const idx = SNAPSHOT_FILE_YEARS.indexOf(snapYear);
        if (idx >= 0) {
          if (SNAPSHOT_FILE_YEARS[idx - 1] !== undefined) prefetchBorders(SNAPSHOT_FILE_YEARS[idx - 1]!);
          if (SNAPSHOT_FILE_YEARS[idx + 1] !== undefined) prefetchBorders(SNAPSHOT_FILE_YEARS[idx + 1]!);
        }
      })
      .catch(() => {
        if (!live) return;
        preparedRef.current = [];
        finish("error");
      });

    const watchdog = window.setTimeout(() => {
      if (live && preparedRef.current.length === 0) finish("error");
    }, 10000);

    return () => {
      live = false;
      window.clearTimeout(watchdog);
    };
  }, [snapYear, reloadTick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d", { alpha: false }) ?? canvas.getContext("2d");
    if (!ctx) return;

    const canvasEl = canvas;
    const wrapEl = wrap;
    const ctx2d = ctx;
    const pointers = new Map<number, { x: number; y: number }>();
    let usedPinch = false;

    const projection = geoEquirectangular();
    const path = geoPath(projection, ctx2d);

    function size() {
      const rect = wrapEl.getBoundingClientRect();
      const cssW = Math.max(8, rect.width || wrapEl.clientWidth);
      const cssH = Math.max(8, rect.height || wrapEl.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.max(1, Math.floor(cssW * dpr));
      canvasEl.height = Math.max(1, Math.floor(cssH * dpr));
      canvasEl.style.width = "100%";
      canvasEl.style.height = "100%";
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirtyRef.current = true;
      return { width: cssW, height: cssH };
    }

    let { width, height } = size();

    function applyProjection() {
      const cam = cameraRef.current;
      const fitW = width / (2 * Math.PI);
      const fitH = height / Math.PI;
      const base = Math.min(fitW, fitH);
      projection
        .precision(0.4)
        .scale(base * cam.zoom)
        .center([cam.lon, cam.lat])
        .translate([width / 2, height / 2])
        .clipExtent([
          [0, 0],
          [width, height],
        ]);
    }

    function invert(x: number, y: number): [number, number] | null {
      applyProjection();
      const p = projection.invert?.([x, y]);
      if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null;
      return [p[0], p[1]];
    }

    function zoomAround(mx: number, my: number, nextZoom: number) {
      const before = invert(mx, my);
      const cam = cameraRef.current;
      cam.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
      if (before) {
        applyProjection();
        const after = projection(before);
        if (after) {
          const k = projection.scale();
          const degPerPx = 180 / (Math.PI * k);
          cam.lon = wrapLon(cam.lon + (after[0] - mx) * degPerPx);
          cam.lat = clampLat(cam.lat - (after[1] - my) * degPerPx);
        }
      }
    }

    function showZoomChip() {
      const chip = zoomChipRef.current;
      if (!chip) return;
      chip.textContent = `${cameraRef.current.zoom.toFixed(1)}×`;
      chip.style.opacity = "1";
    }

    function hideZoomChip() {
      const chip = zoomChipRef.current;
      if (!chip) return;
      chip.style.opacity = "0";
    }

    function hit(x: number, y: number): Prepared | null {
      const geo = invert(x, y);
      if (!geo) return null;
      const items = preparedRef.current;
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i]!;
        if (!it.name) continue;
        try {
          if (geoContains(it.feature, geo)) return it;
        } catch {
          /* degenerate rings */
        }
      }
      return null;
    }

    function draw() {
      applyProjection();
      ctx2d.fillStyle = MAP.ocean;
      ctx2d.fillRect(0, 0, width, height);

      const selected = useAtlas.getState().selected;
      const hover = hoverRef.current;
      const items = preparedRef.current;

      ctx2d.lineJoin = "round";
      ctx2d.lineWidth = 0.6;

      for (const it of items) {
        ctx2d.beginPath();
        path(it.feature);
        const active = it.name && (it.name === selected || it.name === hover);
        ctx2d.fillStyle = active ? it.hoverFill : it.name ? it.fill : MAP.unnamed;
        ctx2d.fill();
      }

      ctx2d.beginPath();
      for (const it of items) {
        path(it.feature);
      }
      ctx2d.strokeStyle = MAP.border;
      ctx2d.lineWidth = 0.55;
      ctx2d.stroke();

      if (selected || hover) {
        ctx2d.lineWidth = 1.6;
        for (const it of items) {
          if (it.name !== selected && it.name !== hover) continue;
          ctx2d.beginPath();
          path(it.feature);
          ctx2d.strokeStyle = it.name === selected ? MAP.selectedStroke : MAP.hoverStroke;
          ctx2d.stroke();
        }
      }

      ctx2d.beginPath();
      path(graticule);
      ctx2d.strokeStyle = MAP.graticule;
      ctx2d.lineWidth = 0.6;
      ctx2d.stroke();

      drawLabels(ctx2d, path, items, width, height, selected, hover, cameraRef.current.zoom);
    }

    let raf = 0;
    const loop = () => {
      if (dirtyRef.current) {
        dirtyRef.current = false;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    paintNowRef.current = () => {
      dirtyRef.current = false;
      draw();
    };
    draw();

    const onViewport = () => {
      ({ width, height } = size());
      draw();
    };
    const ro = new ResizeObserver(onViewport);
    ro.observe(wrapEl);
    window.addEventListener("resize", onViewport);
    window.visualViewport?.addEventListener("resize", onViewport);
    const onVis = () => {
      if (document.visibilityState === "hidden") return;
      dirtyRef.current = true;
      draw();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pageshow", onVis);

    function pair(): [{ x: number; y: number }, { x: number; y: number }] | null {
      if (pointers.size < 2) return null;
      const pts = [...pointers.values()];
      return [pts[0]!, pts[1]!];
    }

    function startPinch() {
      const pts = pair();
      if (!pts) return;
      const [a, b] = pts;
      const rect = canvasEl.getBoundingClientRect();
      const midX = (a.x + b.x) / 2 - rect.left;
      const midY = (a.y + b.y) / 2 - rect.top;
      const cam = cameraRef.current;
      pinchRef.current = {
        dist: Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)),
        zoom: cam.zoom,
        lon: cam.lon,
        lat: cam.lat,
        geo: invert(midX, midY),
      };
      dragRef.current = null;
      usedPinch = true;
      hoverRef.current = null;
      useAtlas.getState().setHover(null);
      canvasEl.style.cursor = "grabbing";
      showZoomChip();
    }

    function applyPinch() {
      const pts = pair();
      const pinch = pinchRef.current;
      if (!pts || !pinch) return;
      const [a, b] = pts;
      const rect = canvasEl.getBoundingClientRect();
      const midX = (a.x + b.x) / 2 - rect.left;
      const midY = (a.y + b.y) / 2 - rect.top;
      const dist = Math.max(24, Math.hypot(a.x - b.x, a.y - b.y));
      const cam = cameraRef.current;
      cam.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, pinch.zoom * (dist / pinch.dist)));
      cam.lon = pinch.lon;
      cam.lat = pinch.lat;
      if (pinch.geo) {
        applyProjection();
        const after = projection(pinch.geo);
        if (after) {
          const k = projection.scale();
          const degPerPx = 180 / (Math.PI * k);
          cam.lon = wrapLon(pinch.lon + (after[0] - midX) * degPerPx);
          cam.lat = clampLat(pinch.lat - (after[1] - midY) * degPerPx);
        }
      }
      dirtyRef.current = true;
      showZoomChip();
    }

    function persistCamera() {
      const cam = cameraRef.current;
      useAtlas.getState().setView({ zoom: cam.zoom, lon: cam.lon, lat: cam.lat });
    }

    function resumeDragFromRemaining() {
      const leftover = [...pointers.values()][0];
      const cam = cameraRef.current;
      if (!leftover) {
        dragRef.current = null;
        return;
      }
      dragRef.current = {
        x: leftover.x,
        y: leftover.y,
        lon: cam.lon,
        lat: cam.lat,
        moved: true,
      };
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.pointerType === "touch") e.preventDefault();
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (e.pointerType === "mouse") {
        try {
          canvasEl.setPointerCapture(e.pointerId);
        } catch {
          /* capture optional */
        }
      }
      if (pointers.size >= 2) {
        startPinch();
        return;
      }
      const cam = cameraRef.current;
      dragRef.current = { x: e.clientX, y: e.clientY, lon: cam.lon, lat: cam.lat, moved: false };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointers.has(e.pointerId)) {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size >= 2) {
          if (!pinchRef.current) startPinch();
          applyPinch();
          return;
        }
        const drag = dragRef.current;
        if (drag) {
          const dx = e.clientX - drag.x;
          const dy = e.clientY - drag.y;
          if (Math.hypot(dx, dy) > 3) drag.moved = true;
          const cam = cameraRef.current;
          applyProjection();
          const k = projection.scale();
          const degPerPx = 180 / (k * Math.PI);
          cam.lon = wrapLon(drag.lon - dx * degPerPx);
          cam.lat = clampLat(drag.lat + dy * degPerPx);
          dirtyRef.current = true;
        }
        return;
      }
      if (e.pointerType !== "mouse") return;
      const rect = canvasEl.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return;
      }
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const found = hit(mx, my);
      const name = found?.name || null;
      if (name !== hoverRef.current) {
        hoverRef.current = name;
        useAtlas.getState().setHover(name);
        canvasEl.style.cursor = name ? "pointer" : "grab";
        dirtyRef.current = true;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pointers.has(e.pointerId) && !dragRef.current && !pinchRef.current) return;
      const wasPinch = Boolean(pinchRef.current) || usedPinch;
      const drag = dragRef.current;
      pointers.delete(e.pointerId);

      if (pointers.size >= 2) {
        startPinch();
        return;
      }

      pinchRef.current = null;
      if (pointers.size === 1) {
        resumeDragFromRemaining();
        persistCamera();
        return;
      }

      persistCamera();
      dragRef.current = null;
      canvasEl.style.cursor = "grab";
      hideZoomChip();

      if (wasPinch) {
        usedPinch = false;
        window.dispatchEvent(new Event("atlas-pinched"));
        return;
      }
      usedPinch = false;
      if (!drag || drag.moved) return;
      const rect = canvasEl.getBoundingClientRect();
      const found = hit(e.clientX - rect.left, e.clientY - rect.top);
      useAtlas.getState().setSelected(found?.name || null);
      dirtyRef.current = true;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = canvasEl.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const delta = -Math.sign(e.deltaY) * 0.12;
      const cam = cameraRef.current;
      zoomAround(mx, my, cam.zoom * (1 + delta));
      persistCamera();
      dirtyRef.current = true;
    };

    const preventGesture = (e: Event) => {
      e.preventDefault();
    };

    canvasEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    canvasEl.addEventListener("wheel", onWheel, { passive: false });
    canvasEl.addEventListener("touchmove", preventGesture, { passive: false });
    canvasEl.addEventListener("gesturestart", preventGesture);
    canvasEl.addEventListener("gesturechange", preventGesture);
    canvasEl.addEventListener("gestureend", preventGesture);

    const probe = {
      getCamera: () => ({ ...cameraRef.current }),
      featureCount: () => preparedRef.current.length,
      pinchBy: (ratio: number) => {
        const rect = canvasEl.getBoundingClientRect();
        zoomAround(rect.width / 2, rect.height / 2, cameraRef.current.zoom * ratio);
        persistCamera();
        dirtyRef.current = true;
        return { ...cameraRef.current };
      },
    };
    (window as Window & { __atlasMap?: typeof probe }).__atlasMap = probe;

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", onViewport);
      window.visualViewport?.removeEventListener("resize", onViewport);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pageshow", onVis);
      canvasEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      canvasEl.removeEventListener("wheel", onWheel);
      canvasEl.removeEventListener("touchmove", preventGesture);
      canvasEl.removeEventListener("gesturestart", preventGesture);
      canvasEl.removeEventListener("gesturechange", preventGesture);
      canvasEl.removeEventListener("gestureend", preventGesture);
      const w = window as Window & { __atlasMap?: typeof probe };
      if (w.__atlasMap === probe) delete w.__atlasMap;
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0 h-full w-full touch-none bg-water">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full cursor-grab touch-none"
        style={{ touchAction: "none" }}
      />
      <div
        ref={zoomChipRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface/90 px-3 py-1 font-mono text-sm text-fg opacity-0 shadow-[var(--shadow-panel)] tabular-nums transition-opacity duration-150"
      />
      {borderStatus === "loading" ? (
        <div className="pointer-events-none absolute top-1/2 left-3 z-20 -translate-y-1/2 rounded-md bg-surface/80 px-3 py-2 text-xs text-muted">
          Drawing borders…
        </div>
      ) : null}
      {borderStatus === "error" && preparedRef.current.length === 0 ? (
        <div className="absolute top-1/2 left-3 z-20 flex -translate-y-1/2 items-center gap-2 rounded-md bg-surface/90 px-3 py-2 text-xs text-fg shadow-[var(--shadow-panel)]">
          <span>Could not draw borders</span>
          <button
            type="button"
            className="rounded-md bg-accent px-2 py-1 font-medium text-accent-fg"
            onClick={() => {
              bustBorders(snapYear);
              setReloadTick((n) => n + 1);
            }}
          >
            Retry
          </button>
        </div>
      ) : null}
      <PinchHint />
    </div>
  );
}

function PinchHint() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (!coarse) return;
    try {
      if (localStorage.getItem("webhistory-atlas-pinch-hint") === "1") return;
    } catch {
      /* private mode */
    }
    setShow(true);
    const hide = () => {
      setShow(false);
      try {
        localStorage.setItem("webhistory-atlas-pinch-hint", "1");
      } catch {
        /* quota */
      }
    };
    const t = window.setTimeout(hide, 5200);
    window.addEventListener("atlas-pinched", hide);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("atlas-pinched", hide);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="pointer-events-none absolute bottom-28 left-1/2 z-20 w-max max-w-[min(92vw,20rem)] -translate-x-1/2 rounded-full bg-surface/92 px-3 py-1.5 text-center text-xs text-muted shadow-[var(--shadow-panel)] md:hidden">
      Hold two fingers on the map, then pinch to zoom
    </div>
  );
}

function wrapLon(lon: number): number {
  let x = lon;
  while (x < -180) x += 360;
  while (x > 180) x -= 360;
  return x;
}

function clampLat(lat: number): number {
  return Math.max(-80, Math.min(80, lat));
}

function drawLabels(
  ctx: CanvasRenderingContext2D,
  path: ReturnType<typeof geoPath>,
  items: Prepared[],
  width: number,
  height: number,
  selected: string | null,
  hover: string | null,
  zoom: number,
) {
  if (zoom < 1.05) return;
  const scored = items
    .filter((it) => it.name)
    .map((it) => ({ it, area: Math.abs(path.area(it.feature)) }))
    .filter((s) => s.area > 140)
    .sort((a, b) => b.area - a.area)
    .slice(0, 80);

  const placed: { x: number; y: number; w: number; h: number }[] = [];
  ctx.font = `${zoom >= 3 ? 12 : 11}px "Source Sans 3", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let count = 0;
  for (const { it, area } of scored) {
    if (count >= 36) break;
    const minArea = it.name === selected || it.name === hover ? 80 : 220 / Math.min(zoom, 4);
    if (area < minArea) continue;
    const xy = path.centroid(it.feature);
    if (!xy || !Number.isFinite(xy[0]) || !Number.isFinite(xy[1])) continue;
    const [x, y] = xy;
    if (x < 24 || y < 24 || x > width - 24 || y > height - 24) continue;
    const label = shortLabel(it.name, zoom);
    const w = ctx.measureText(label).width + 10;
    const h = 16;
    const box = { x: x - w / 2, y: y - h / 2, w, h };
    if (placed.some((p) => overlap(p, box))) continue;
    placed.push(box);
    count++;
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = MAP.labelHalo;
    ctx.fillStyle = MAP.label;
    ctx.strokeText(label, x, y);
    ctx.fillText(label, x, y);
  }
}

function shortLabel(name: string, zoom: number): string {
  if (zoom >= 2.4) return name;
  if (name.length <= 22) return name;
  return `${name.slice(0, 20)}…`;
}

function overlap(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
