/** Conservative SUBJECTO aliases, ported in spirit from HistoryLayer-borders. */
const ALIASES: Record<string, string> = {
  "United Kingdom of Great Britain and Ireland": "United Kingdom",
  "United Kingdom of Great Britain and Northern Ireland": "United Kingdom",
  "Great Britain": "United Kingdom",
  UK: "United Kingdom",
  USA: "United States",
  "United States of America": "United States",
  "Kingfom of Italy": "Italy",
  "Kingdom of Italy": "Italy",
  Persi: "Persia",
  "Russian Empire": "Russia",
  "Kingdom of France": "France",
  "Kingdom of Hungary": "Hungary",
};

const NOT_A_RULER = new Set(["3", "2", "1", "(Russian and Japanese claim)"]);

export function normalizeRuler(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || NOT_A_RULER.has(trimmed)) return null;
  return ALIASES[trimmed] ?? trimmed;
}

export function isDependency(name?: string | null, subjecto?: string | null): boolean {
  const ruler = normalizeRuler(subjecto);
  if (!ruler || !name) return false;
  return normalizeRuler(name) !== ruler;
}

export function displayName(name?: string | null, subjecto?: string | null): string | null {
  const n = name?.trim();
  if (n) return n;
  return normalizeRuler(subjecto);
}
