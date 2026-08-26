import type { Feature, FeatureCollection, MultiPolygon, Polygon } from "geojson";
import type { Lang } from "./constants";

export type PolityGeometry = Polygon | MultiPolygon;

export interface PolityProps {
  NAME: string | null;
  SUBJECTO: string | null;
  BORDERPRECISION?: number;
  PARTOF?: string | null;
  ABBREVN?: string | null;
  SOCIETY?: string | null;
}

export type PolityFeature = Feature<PolityGeometry, PolityProps>;
export type PolityCollection = FeatureCollection<PolityGeometry, PolityProps>;

export interface SnapshotMeta {
  year: number;
  era: string;
  /** When set, this frame reuses another year’s TopoJSON file. */
  fileYear?: number;
}

export interface PolityMeta {
  abbrev?: string;
  society?: string;
  kind?: string;
  article?: string;
  qid?: string;
  seen?: [number, number];
}

export interface HistoryEvent {
  year: number;
  title: string;
  blurb: string;
}

export interface AtlasView {
  year: number;
  zoom: number;
  lon: number;
  lat: number;
  lang: Lang;
  scaleMode: 0 | 1 | 2;
}
