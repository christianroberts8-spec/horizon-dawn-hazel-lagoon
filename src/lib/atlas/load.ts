import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import { DEFAULT_YEAR } from "./constants";
import type { PolityCollection, PolityMeta, PolityProps } from "./types";
import { snapshotFilename } from "./years";

const borderCache = new Map<number, Promise<PolityCollection>>();
let politiesPromise: Promise<Record<string, PolityMeta>> | null = null;

function objectName(topo: Topology): string {
  const keys = Object.keys(topo.objects);
  const named = keys.find((k) => k.startsWith("world_")) ?? keys[0];
  if (!named) throw new Error("TopoJSON has no objects");
  return named;
}

function bordersUrl(year: number): string {
  const path = `/atlas/years/${snapshotFilename(year)}`;
  if (typeof window === "undefined") return path;
  return new URL(path, window.location.origin).href;
}

export async function loadBorders(year: number): Promise<PolityCollection> {
  const hit = borderCache.get(year);
  if (hit) return hit;

  const pending = (async () => {
    const res = await fetch(bordersUrl(year));
    if (!res.ok) throw new Error(`Could not load borders for ${year}`);
    const topo = (await res.json()) as Topology<{
      [k: string]: GeometryCollection<PolityProps>;
    }>;
    const key = objectName(topo);
    const fc = feature(topo, topo.objects[key]!);
    return fc as unknown as PolityCollection;
  })();

  borderCache.set(year, pending);
  pending.catch(() => borderCache.delete(year));
  return pending;
}

export function prefetchBorders(year: number): void {
  if (borderCache.has(year)) return;
  void loadBorders(year);
}

export function bustBorders(year: number): void {
  borderCache.delete(year);
}

export async function loadPolities(): Promise<Record<string, PolityMeta>> {
  if (!politiesPromise) {
    politiesPromise = fetch("/atlas/polities.json")
      .then((r) => {
        if (!r.ok) throw new Error("Could not load polity index");
        return r.json() as Promise<Record<string, PolityMeta>>;
      })
      .catch((err) => {
        politiesPromise = null;
        throw err;
      });
  }
  return politiesPromise;
}

if (typeof window !== "undefined") {
  prefetchBorders(DEFAULT_YEAR);
}
