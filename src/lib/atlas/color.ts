import { MAP } from "./constants";
import { normalizeRuler } from "./rulers";

function hashHue(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 360;
}

/** Stable muted fill for a polity — atlas inks, not candy. */
export function fillFor(name: string | null | undefined): string {
  const key = normalizeRuler(name);
  if (!key) return MAP.unnamed;
  const hue = hashHue(key);
  // Keep chroma low; skip a muddy yellow-green band that reads as gold.
  const shifted = hue > 42 && hue < 78 ? hue + 48 : hue;
  return `hsl(${shifted}, 26%, 38%)`;
}

export function fillHover(name: string | null | undefined): string {
  const key = normalizeRuler(name);
  if (!key) return "#3a4552";
  const hue = hashHue(key);
  const shifted = hue > 42 && hue < 78 ? hue + 48 : hue;
  return `hsl(${shifted}, 32%, 46%)`;
}
