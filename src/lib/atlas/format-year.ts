import type { Lang } from "./constants";

const GANZHI10 = "甲乙丙丁戊已庚辛壬癸";
const GANZHI12 = "子丑寅卯辰巳午未申酉戌亥";

/** Start year → nengō. Descending; first match whose start ≤ year wins. */
const JP_ERAS: [number, string][] = [
  [2019, "令和"],
  [1989, "平成"],
  [1926, "昭和"],
  [1912, "大正"],
  [1868, "明治"],
  [1865, "慶応"],
  [1864, "元治"],
  [1861, "文久"],
  [1860, "万延"],
  [1854, "安政"],
  [1848, "嘉永"],
  [1844, "弘化"],
  [1830, "天保"],
  [1818, "文政"],
  [1804, "文化"],
  [1801, "享和"],
  [1789, "寛政"],
  [1781, "天明"],
  [1772, "安永"],
  [1764, "明和"],
  [1751, "宝暦"],
  [1748, "寛延"],
  [1741, "寛保"],
  [1736, "元文"],
  [1716, "享保"],
  [1711, "正徳"],
  [1704, "宝永"],
  [1688, "元禄"],
  [1684, "貞享"],
  [1681, "天和"],
  [1673, "延宝"],
  [1658, "万治"],
  [1655, "明暦"],
  [1652, "承応"],
  [1648, "慶安"],
  [1645, "正保"],
  [1644, "正保"],
  [1624, "寛永"],
  [1615, "元和"],
  [1596, "慶長"],
  [1573, "天正"],
  [1558, "永禄"],
  [1555, "弘治"],
  [1532, "天文"],
  [1521, "大永"],
  [1504, "永正"],
  [1501, "文亀"],
  [1469, "文明"],
  [1467, "応仁"],
  [1394, "応永"],
  [1338, "暦応"],
  [1334, "建武"],
  [1185, "文治"],
  [794, "延暦"],
  [710, "和銅"],
  [645, "大化"],
];

function suffix(i: number): string {
  if (i >= 10 && i < 20) return "th";
  switch (i % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

export function centuryText(year: number): string {
  if (year < 0) {
    const c = Math.floor((-year - 1) / 100) + 1;
    return `${c}${suffix(c)} century BC`;
  }
  const c = Math.floor((year - 1) / 100) + 1;
  return `${c}${suffix(c)} century`;
}

export function ganzhiText(year: number): string {
  let y = year;
  if (y < 0) y += 1;
  y += 8036;
  return GANZHI10.charAt(((y % 10) + 10) % 10) + GANZHI12.charAt(((y % 12) + 12) % 12);
}

export function jpEraText(year: number): string | null {
  if (year < 645) return null;
  for (const [start, name] of JP_ERAS) {
    if (year >= start) return `${name}${year - start + 1}年`;
  }
  return null;
}

export function formatYearPrimary(year: number, lang: Lang): string {
  if (lang === "en") return year < 0 ? `${-year} BC` : `AD ${year}`;
  return year < 0 ? `前${-year}年` : `${year}年`;
}

export function formatYearSecondary(year: number, lang: Lang, era?: string): string {
  if (lang === "en") {
    const century = centuryText(year);
    return era ? `${era} · ${century}` : century;
  }
  const gz = ganzhiText(year);
  if (lang === "ja") {
    const nengo = jpEraText(year);
    const lead = nengo ? `${nengo} / ` : "";
    return era ? `${lead}${gz} · ${era}` : `${lead}${gz}`;
  }
  return era ? `${gz} · ${era}` : gz;
}

export function wikipediaYearUrl(year: number): string {
  if (year < 0) return `https://en.wikipedia.org/wiki/${-year}_BC`;
  if (year < 100) return `https://en.wikipedia.org/wiki/AD_${year}`;
  return `https://en.wikipedia.org/wiki/${year}`;
}

export function wikipediaCenturyUrl(year: number): string {
  if (year < 0) {
    const c = Math.floor((-year - 1) / 100) + 1;
    return `https://en.wikipedia.org/wiki/${c}${suffix(c)}_century_BC`;
  }
  const c = Math.floor((year - 1) / 100) + 1;
  return `https://en.wikipedia.org/wiki/${c}${suffix(c)}_century`;
}

export function wikipediaDecadeUrl(year: number): string {
  if (year < 0) {
    const d = 10 * Math.floor(-year / 10);
    return `https://en.wikipedia.org/wiki/${d}s_BC`;
  }
  const d = 10 * Math.floor(year / 10);
  return `https://en.wikipedia.org/wiki/${d}s`;
}

export function wikipediaPolityUrl(name: string, article?: string): string {
  if (article) return article;
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(name.replaceAll(" ", "_"))}`;
}
