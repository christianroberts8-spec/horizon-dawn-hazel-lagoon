import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as Search, c as Pause, d as ExternalLink, f as CircleHelp, g as ChevronLeft, h as ChevronRight, l as Menu, m as ChevronsLeft, n as ZoomOut, o as RotateCcw, p as ChevronsRight, r as X, s as Play, t as ZoomIn, u as FastForward } from "../_libs/lucide-react.mjs";
import { a as DEFAULT_ZOOM, c as MAX_YEAR, i as DEFAULT_YEAR, l as MIN_YEAR, n as APP_NAME, o as LANGS, r as DEFAULT_PLAY_MS, s as MAP, u as MIN_ZOOM } from "./router-JqD2uKRK.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { a as centroid_default, i as contains_default, n as path_default, o as area_default, r as graticule10, t as equirectangular_default } from "../_libs/d3-geo.mjs";
import { t as feature_default } from "../_libs/topojson-client.mjs";
import { a as DialogOverlay$1, c as Slot, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CH1ITUC-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Border snapshots from HistoryLayer-borders (historical-basemaps) through 2010,
* plus a present-day Natural Earth frame for 2026.
*
* Years that reuse a neighboring file are real-world breakpoints (USSR 1991,
* South Sudan 2011) so the playhead tracks living history instead of holding
* a stale map for a decade.
*/
var SNAPSHOTS = [
	{
		year: -4e3,
		era: "Neolithic"
	},
	{
		year: -3e3,
		era: "Bronze Age"
	},
	{
		year: -2e3,
		era: "Bronze Age"
	},
	{
		year: -1500,
		era: "Bronze Age"
	},
	{
		year: -1e3,
		era: "Iron Age"
	},
	{
		year: -700,
		era: "Iron Age"
	},
	{
		year: -500,
		era: "Classical Antiquity"
	},
	{
		year: -400,
		era: "Classical Antiquity"
	},
	{
		year: -323,
		era: "Classical Antiquity"
	},
	{
		year: -300,
		era: "Classical Antiquity"
	},
	{
		year: -200,
		era: "Classical Antiquity"
	},
	{
		year: -100,
		era: "Classical Antiquity"
	},
	{
		year: -1,
		era: "Classical Antiquity"
	},
	{
		year: 100,
		era: "Classical Antiquity"
	},
	{
		year: 200,
		era: "Classical Antiquity"
	},
	{
		year: 300,
		era: "Classical Antiquity"
	},
	{
		year: 400,
		era: "Classical Antiquity"
	},
	{
		year: 500,
		era: "Middle Ages"
	},
	{
		year: 600,
		era: "Middle Ages"
	},
	{
		year: 700,
		era: "Middle Ages"
	},
	{
		year: 800,
		era: "Middle Ages"
	},
	{
		year: 900,
		era: "Middle Ages"
	},
	{
		year: 1e3,
		era: "Middle Ages"
	},
	{
		year: 1100,
		era: "Middle Ages"
	},
	{
		year: 1200,
		era: "Middle Ages"
	},
	{
		year: 1279,
		era: "Middle Ages"
	},
	{
		year: 1300,
		era: "Middle Ages"
	},
	{
		year: 1400,
		era: "Middle Ages"
	},
	{
		year: 1492,
		era: "Middle Ages"
	},
	{
		year: 1500,
		era: "Early Modern"
	},
	{
		year: 1530,
		era: "Early Modern"
	},
	{
		year: 1600,
		era: "Early Modern"
	},
	{
		year: 1650,
		era: "Early Modern"
	},
	{
		year: 1700,
		era: "Early Modern"
	},
	{
		year: 1715,
		era: "Early Modern"
	},
	{
		year: 1783,
		era: "Early Modern"
	},
	{
		year: 1800,
		era: "Industrial Age"
	},
	{
		year: 1815,
		era: "Industrial Age"
	},
	{
		year: 1880,
		era: "Industrial Age"
	},
	{
		year: 1900,
		era: "Industrial Age"
	},
	{
		year: 1914,
		era: "World Wars"
	},
	{
		year: 1920,
		era: "World Wars"
	},
	{
		year: 1930,
		era: "World Wars"
	},
	{
		year: 1938,
		era: "World Wars"
	},
	{
		year: 1945,
		era: "Modern"
	},
	{
		year: 1960,
		era: "Modern"
	},
	{
		year: 1991,
		era: "Modern",
		fileYear: 1994
	},
	{
		year: 1994,
		era: "Modern"
	},
	{
		year: 2e3,
		era: "Modern"
	},
	{
		year: 2010,
		era: "Modern"
	},
	{
		year: 2011,
		era: "Modern",
		fileYear: 2026
	},
	{
		year: 2026,
		era: "Modern"
	}
];
SNAPSHOTS.map((s) => s.year);
function borderYear(snap) {
	return snap.fileYear ?? snap.year;
}
var SNAPSHOT_FILE_YEARS = [...new Set(SNAPSHOTS.map(borderYear))];
function clampYear(year) {
	if (year < -4e3) return MIN_YEAR;
	if (year === 0) return 1;
	if (year > 2026) return MAX_YEAR;
	return Math.round(year);
}
function incrementYear(year, delta) {
	if (delta === 0) return clampYear(year);
	let next = year + delta;
	if (next === 0 || Math.sign(year) !== Math.sign(next) && year !== 0 && next !== 0) next += Math.sign(delta);
	return clampYear(next);
}
/** Latest snapshot whose year is ≤ the playhead (or the first snapshot). */
function nearestSnapshot(year) {
	const y = clampYear(year);
	let best = SNAPSHOTS[0];
	for (const snap of SNAPSHOTS) if (snap.year <= y) best = snap;
	else break;
	return best;
}
function snapshotFilename(year) {
	return `world_${year}.json`;
}
var ERA_JUMPS = [
	{
		label: "Neolithic",
		year: -4e3
	},
	{
		label: "Bronze",
		year: -2e3
	},
	{
		label: "Iron",
		year: -1e3
	},
	{
		label: "Classical",
		year: -323
	},
	{
		label: "Rome",
		year: 100
	},
	{
		label: "Medieval",
		year: 800
	},
	{
		label: "Mongol",
		year: 1279
	},
	{
		label: "1492",
		year: 1492
	},
	{
		label: "Westphalia",
		year: 1650
	},
	{
		label: "Napoleon",
		year: 1815
	},
	{
		label: "1914",
		year: 1914
	},
	{
		label: "1945",
		year: 1945
	},
	{
		label: "1991",
		year: 1991
	},
	{
		label: "Now",
		year: 2026
	}
];
var TIME_UNITS = [
	{
		id: "year",
		label: "Year"
	},
	{
		id: "month",
		label: "Month"
	},
	{
		id: "day",
		label: "Day"
	}
];
var MONTH_SHORT = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function toAstronomical(year) {
	return year < 0 ? year + 1 : year;
}
function fromAstronomical(a) {
	return a <= 0 ? a - 1 : a;
}
function isLeap(year) {
	const y = toAstronomical(year);
	return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
}
function daysInMonth(year, month) {
	if (month === 2) return isLeap(year) ? 29 : 28;
	if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
	return 31;
}
function clampDate(year, month, day) {
	let y = clampYear(year);
	let m = Math.min(12, Math.max(1, Math.round(month) || 1));
	let d = Math.round(day) || 1;
	d = Math.min(daysInMonth(y, m), Math.max(1, d));
	if (y <= -4e3) {
		y = MIN_YEAR;
		if (m < 1 || m === 1 && d < 1) {
			m = 1;
			d = 1;
		}
	}
	if (y >= 2026) {
		y = MAX_YEAR;
		if (m > 12 || m === 12 && d > 31) {
			m = 12;
			d = 31;
		}
	}
	return {
		year: y,
		month: m,
		day: d
	};
}
function isAtStart(d, unit = "day") {
	if (d.year > -4e3) return false;
	if (unit === "year") return true;
	if (unit === "month") return d.month <= 1;
	return d.month <= 1 && d.day <= 1;
}
function isAtEnd(d, unit = "day") {
	if (d.year < 2026) return false;
	if (unit === "year") return true;
	if (unit === "month") return d.month >= 12;
	return d.month >= 12 && d.day >= 31;
}
function addYears(d, delta) {
	const year = incrementYear(d.year, delta);
	return clampDate(year, d.month, Math.min(d.day, daysInMonth(year, d.month)));
}
function addMonths(d, delta) {
	const total = toAstronomical(d.year) * 12 + (d.month - 1) + delta;
	const ny = Math.floor(total / 12);
	const nm = total - ny * 12;
	const year = fromAstronomical(ny);
	const month = nm + 1;
	if (year > 2026) return {
		year: MAX_YEAR,
		month: 12,
		day: 31
	};
	if (year < -4e3) return {
		year: MIN_YEAR,
		month: 1,
		day: 1
	};
	const y = clampYear(year);
	return clampDate(y, month, Math.min(d.day, daysInMonth(y, month)));
}
function addDays(d, delta) {
	let y = d.year;
	let m = d.month;
	let day = d.day;
	if (delta === 0) return clampDate(y, m, day);
	if (delta > 0) {
		let left = delta;
		let guard = 0;
		while (left > 0 && guard++ < 5e5) {
			if (y > 2026 || y === 2026 && m === 12 && day === 31) return {
				year: MAX_YEAR,
				month: 12,
				day: 31
			};
			const room = daysInMonth(y, m) - day;
			if (left <= room) {
				day += left;
				left = 0;
			} else {
				left -= room + 1;
				day = 1;
				m += 1;
				if (m > 12) {
					m = 1;
					const ny = incrementYear(y, 1);
					if (ny === y) return {
						year: MAX_YEAR,
						month: 12,
						day: 31
					};
					y = ny;
				}
			}
		}
	} else {
		let left = -delta;
		let guard = 0;
		while (left > 0 && guard++ < 5e5) {
			if (y < -4e3 || y === -4e3 && m === 1 && day === 1) return {
				year: MIN_YEAR,
				month: 1,
				day: 1
			};
			if (left < day) {
				day -= left;
				left = 0;
			} else {
				left -= day;
				m -= 1;
				if (m < 1) {
					m = 12;
					const ny = incrementYear(y, -1);
					if (ny === y) return {
						year: MIN_YEAR,
						month: 1,
						day: 1
					};
					y = ny;
				}
				day = daysInMonth(y, m);
			}
		}
	}
	return clampDate(y, m, day);
}
function addDate(d, unit, delta) {
	if (unit === "month") return addMonths(d, delta);
	if (unit === "day") return addDays(d, delta);
	return addYears(d, delta);
}
function monthLabel(month, lang) {
	const m = Math.min(12, Math.max(1, month));
	if (lang === "en") return MONTH_SHORT[m - 1];
	return `${m}月`;
}
function formatPlayhead(d, lang, unit = "year") {
	const y = lang === "en" ? d.year < 0 ? `${-d.year} BC` : `AD ${d.year}` : d.year < 0 ? `前${-d.year}年` : `${d.year}年`;
	const mon = monthLabel(d.month, lang);
	if (unit === "year") return y;
	if (unit === "month") return lang === "en" ? `${mon} ${y}` : `${y}${mon}`;
	if (lang === "en") return `${d.day} ${mon} ${y}`;
	return `${y}${mon}${d.day}日`;
}
var GANZHI10 = "甲乙丙丁戊已庚辛壬癸";
var GANZHI12 = "子丑寅卯辰巳午未申酉戌亥";
/** Start year → nengō. Descending; first match whose start ≤ year wins. */
var JP_ERAS = [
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
	[645, "大化"]
];
function suffix(i) {
	if (i >= 10 && i < 20) return "th";
	switch (i % 10) {
		case 1: return "st";
		case 2: return "nd";
		case 3: return "rd";
		default: return "th";
	}
}
function centuryText(year) {
	if (year < 0) {
		const c = Math.floor((-year - 1) / 100) + 1;
		return `${c}${suffix(c)} century BC`;
	}
	const c = Math.floor((year - 1) / 100) + 1;
	return `${c}${suffix(c)} century`;
}
function ganzhiText(year) {
	let y = year;
	if (y < 0) y += 1;
	y += 8036;
	return GANZHI10.charAt((y % 10 + 10) % 10) + GANZHI12.charAt((y % 12 + 12) % 12);
}
function jpEraText(year) {
	if (year < 645) return null;
	for (const [start, name] of JP_ERAS) if (year >= start) return `${name}${year - start + 1}年`;
	return null;
}
function formatYearPrimary(year, lang) {
	if (lang === "en") return year < 0 ? `${-year} BC` : `AD ${year}`;
	return year < 0 ? `前${-year}年` : `${year}年`;
}
function formatYearSecondary(year, lang, era) {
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
function wikipediaYearUrl(year) {
	if (year < 0) return `https://en.wikipedia.org/wiki/${-year}_BC`;
	if (year < 100) return `https://en.wikipedia.org/wiki/AD_${year}`;
	return `https://en.wikipedia.org/wiki/${year}`;
}
function wikipediaCenturyUrl(year) {
	if (year < 0) {
		const c = Math.floor((-year - 1) / 100) + 1;
		return `https://en.wikipedia.org/wiki/${c}${suffix(c)}_century_BC`;
	}
	const c = Math.floor((year - 1) / 100) + 1;
	return `https://en.wikipedia.org/wiki/${c}${suffix(c)}_century`;
}
function wikipediaDecadeUrl(year) {
	if (year < 0) return `https://en.wikipedia.org/wiki/${10 * Math.floor(-year / 10)}s_BC`;
	return `https://en.wikipedia.org/wiki/${10 * Math.floor(year / 10)}s`;
}
function wikipediaPolityUrl(name, article) {
	if (article) return article;
	return `https://en.wikipedia.org/wiki/${encodeURIComponent(name.replaceAll(" ", "_"))}`;
}
var STORAGE_KEY = "webhistory-atlas-view";
function readUrl() {
	if (typeof window === "undefined") return {};
	const q = new URLSearchParams(window.location.search);
	const num = (k) => {
		const v = q.get(k);
		return v === null || v === "" ? void 0 : Number(v);
	};
	const year = num("year");
	const month = num("month");
	const day = num("day");
	const zoom = num("zoom");
	const lon = num("lon");
	const lat = num("lat");
	const lang = q.get("lang");
	const scale = num("scale");
	const unit = q.get("unit");
	return {
		year: year === void 0 || Number.isNaN(year) ? void 0 : clampYear(year),
		month: month === void 0 || Number.isNaN(month) ? void 0 : month,
		day: day === void 0 || Number.isNaN(day) ? void 0 : day,
		timeUnit: unit === "month" || unit === "day" || unit === "year" ? unit : void 0,
		zoom: zoom === void 0 || Number.isNaN(zoom) ? void 0 : zoom,
		lon: lon === void 0 || Number.isNaN(lon) ? void 0 : lon,
		lat: lat === void 0 || Number.isNaN(lat) ? void 0 : lat,
		lang: lang === "ja" || lang === "zh" || lang === "en" ? lang : void 0,
		scaleMode: scale === 0 || scale === 1 || scale === 2 ? scale : void 0
	};
}
function readStorage() {
	if (typeof window === "undefined") return {};
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return {};
		return JSON.parse(raw);
	} catch {
		return {};
	}
}
function writeUrl(s) {
	if (typeof window === "undefined") return;
	const q = new URLSearchParams();
	q.set("year", String(s.year));
	if (s.month !== 1) q.set("month", String(s.month));
	if (s.day !== 1) q.set("day", String(s.day));
	if (s.timeUnit !== "year") q.set("unit", s.timeUnit);
	q.set("zoom", s.zoom.toFixed(2));
	q.set("lon", s.lon.toFixed(2));
	q.set("lat", s.lat.toFixed(2));
	q.set("lang", s.lang);
	if (s.scaleMode !== 0) q.set("scale", String(s.scaleMode));
	const url = `${window.location.pathname}?${q.toString()}`;
	window.history.replaceState(null, "", url);
}
function writeStorage(s) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
	} catch {}
}
function persistShape(s) {
	return {
		year: s.year,
		month: s.month,
		day: s.day,
		timeUnit: s.timeUnit,
		zoom: s.zoom,
		lon: s.lon,
		lat: s.lat,
		lang: s.lang,
		scaleMode: s.scaleMode
	};
}
var useAtlas = create((set, get) => ({
	year: DEFAULT_YEAR,
	month: 1,
	day: 1,
	timeUnit: "year",
	zoom: DEFAULT_ZOOM,
	lon: 28,
	lat: 28,
	lang: "en",
	scaleMode: 0,
	playing: false,
	playMs: DEFAULT_PLAY_MS,
	hideUi: false,
	selected: null,
	hover: null,
	toast: null,
	helpOpen: false,
	searchOpen: false,
	settingsOpen: false,
	loading: true,
	hydrated: false,
	hydrate: () => {
		if (get().hydrated) return;
		const boot = {
			...readStorage(),
			...readUrl()
		};
		const date = clampDate(boot.year ?? get().year, boot.month ?? get().month, boot.day ?? get().day);
		set({
			year: date.year,
			month: date.month,
			day: date.day,
			timeUnit: boot.timeUnit ?? get().timeUnit,
			zoom: boot.zoom ?? get().zoom,
			lon: boot.lon ?? get().lon,
			lat: boot.lat ?? get().lat,
			lang: boot.lang ?? get().lang,
			scaleMode: boot.scaleMode ?? get().scaleMode,
			hydrated: true
		});
		get().persist();
	},
	setYear: (year, opts) => {
		const cur = get();
		const next = clampDate(year, cur.month, cur.day);
		set({
			year: next.year,
			month: next.month,
			day: next.day,
			toast: opts?.toast === false ? cur.toast : formatPlayhead(next, cur.lang, "year"),
			playing: opts?.stop === false ? cur.playing : false,
			selected: null
		});
		get().persist();
	},
	setMonth: (month) => {
		const cur = get();
		const next = clampDate(cur.year, month, cur.day);
		set({
			year: next.year,
			month: next.month,
			day: next.day,
			timeUnit: "month",
			toast: formatPlayhead(next, cur.lang, "month"),
			selected: null
		});
		get().persist();
	},
	setDay: (day) => {
		const cur = get();
		const next = clampDate(cur.year, cur.month, day);
		set({
			year: next.year,
			month: next.month,
			day: next.day,
			timeUnit: "day",
			toast: formatPlayhead(next, cur.lang, "day"),
			selected: null
		});
		get().persist();
	},
	setTimeUnit: (unit) => {
		set({ timeUnit: unit });
		get().persist();
	},
	stepYear: (delta) => {
		const cur = get();
		const next = addDate({
			year: cur.year,
			month: cur.month,
			day: cur.day
		}, cur.timeUnit, delta);
		set({
			year: next.year,
			month: next.month,
			day: next.day,
			toast: formatPlayhead(next, cur.lang, cur.timeUnit),
			selected: null
		});
		get().persist();
	},
	setView: (partial) => {
		set(partial);
		get().persist();
	},
	setZoom: (zoom) => {
		set({ zoom: Math.max(MIN_ZOOM, Math.min(14, zoom)) });
		get().persist();
	},
	setLang: (lang) => {
		set({ lang });
		get().persist();
	},
	cycleScale: () => {
		set({ scaleMode: (get().scaleMode + 1) % 3 });
		get().persist();
	},
	setScaleMode: (mode) => {
		set({ scaleMode: mode });
		get().persist();
	},
	play: () => set({ playing: true }),
	pause: () => set({ playing: false }),
	togglePlay: () => set({ playing: !get().playing }),
	accelerate: (coef) => {
		set({
			playMs: Math.max(20, Math.min(8e3, get().playMs / coef)),
			playing: true
		});
	},
	resetSpeed: () => set({
		playMs: DEFAULT_PLAY_MS,
		playing: true
	}),
	setSelected: (name) => set({ selected: name }),
	setHover: (name) => set({ hover: name }),
	setHideUi: (hide) => set({ hideUi: hide }),
	setHelpOpen: (open) => set({
		helpOpen: open,
		playing: open ? false : get().playing
	}),
	setSearchOpen: (open) => set({
		searchOpen: open,
		playing: open ? false : get().playing
	}),
	setSettingsOpen: (open) => set({ settingsOpen: open }),
	setLoading: (loading) => set({ loading }),
	persist: () => {
		writeUrl(persistShape(get()));
		writeStorage(persistShape(get()));
	},
	snapshotYear: () => borderYear(nearestSnapshot(get().year))
}));
/** Conservative SUBJECTO aliases, ported in spirit from HistoryLayer-borders. */
var ALIASES = {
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
	"Kingdom of Hungary": "Hungary"
};
var NOT_A_RULER = /* @__PURE__ */ new Set([
	"3",
	"2",
	"1",
	"(Russian and Japanese claim)"
]);
function normalizeRuler(raw) {
	if (!raw) return null;
	const trimmed = raw.trim();
	if (!trimmed || NOT_A_RULER.has(trimmed)) return null;
	return ALIASES[trimmed] ?? trimmed;
}
function isDependency(name, subjecto) {
	const ruler = normalizeRuler(subjecto);
	if (!ruler || !name) return false;
	return normalizeRuler(name) !== ruler;
}
function displayName(name, subjecto) {
	const n = name?.trim();
	if (n) return n;
	return normalizeRuler(subjecto);
}
function hashHue(input) {
	let h = 2166136261;
	for (let i = 0; i < input.length; i++) {
		h ^= input.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return (h >>> 0) % 360;
}
/** Stable muted fill for a polity — atlas inks, not candy. */
function fillFor(name) {
	const key = normalizeRuler(name);
	if (!key) return MAP.unnamed;
	const hue = hashHue(key);
	return `hsl(${hue > 42 && hue < 78 ? hue + 48 : hue}, 26%, 38%)`;
}
function fillHover(name) {
	const key = normalizeRuler(name);
	if (!key) return "#3a4552";
	const hue = hashHue(key);
	return `hsl(${hue > 42 && hue < 78 ? hue + 48 : hue}, 32%, 46%)`;
}
var borderCache = /* @__PURE__ */ new Map();
var politiesPromise = null;
function objectName(topo) {
	const keys = Object.keys(topo.objects);
	const named = keys.find((k) => k.startsWith("world_")) ?? keys[0];
	if (!named) throw new Error("TopoJSON has no objects");
	return named;
}
function bordersUrl(year) {
	const path = `/atlas/years/${snapshotFilename(year)}`;
	if (typeof window === "undefined") return path;
	return new URL(path, window.location.origin).href;
}
async function loadBorders(year) {
	const hit = borderCache.get(year);
	if (hit) return hit;
	const pending = (async () => {
		const res = await fetch(bordersUrl(year));
		if (!res.ok) throw new Error(`Could not load borders for ${year}`);
		const topo = await res.json();
		const key = objectName(topo);
		return feature_default(topo, topo.objects[key]);
	})();
	borderCache.set(year, pending);
	pending.catch(() => borderCache.delete(year));
	return pending;
}
function prefetchBorders(year) {
	if (borderCache.has(year)) return;
	loadBorders(year);
}
function bustBorders(year) {
	borderCache.delete(year);
}
async function loadPolities() {
	if (!politiesPromise) politiesPromise = fetch("/atlas/polities.json").then((r) => {
		if (!r.ok) throw new Error("Could not load polity index");
		return r.json();
	}).catch((err) => {
		politiesPromise = null;
		throw err;
	});
	return politiesPromise;
}
if (typeof window !== "undefined") prefetchBorders(DEFAULT_YEAR);
var graticule = graticule10();
function isGlobeFill(feature) {
	try {
		const area = area_default(feature);
		return !Number.isFinite(area) || area > Math.PI;
	} catch {
		return true;
	}
}
function prepare(fc) {
	const out = [];
	for (const feature of fc.features) {
		if (isGlobeFill(feature)) continue;
		const name = displayName(feature.properties.NAME, feature.properties.SUBJECTO);
		const ruler = normalizeRuler(feature.properties.SUBJECTO);
		const centroid = centroid_default(feature);
		if (!Number.isFinite(centroid[0]) || !Number.isFinite(centroid[1])) continue;
		out.push({
			feature,
			name: name ?? "",
			ruler,
			fill: fillFor(ruler ?? name),
			hoverFill: fillHover(ruler ?? name),
			centroid,
			dep: isDependency(feature.properties.NAME, feature.properties.SUBJECTO)
		});
	}
	return out;
}
function AtlasMap() {
	const canvasRef = (0, import_react.useRef)(null);
	const wrapRef = (0, import_react.useRef)(null);
	const zoomChipRef = (0, import_react.useRef)(null);
	const preparedRef = (0, import_react.useRef)([]);
	const politiesRef = (0, import_react.useRef)({});
	const dragRef = (0, import_react.useRef)(null);
	const pinchRef = (0, import_react.useRef)(null);
	const cameraRef = (0, import_react.useRef)({
		lon: 0,
		lat: 0,
		zoom: 1
	});
	const dirtyRef = (0, import_react.useRef)(true);
	const hoverRef = (0, import_react.useRef)(null);
	const paintNowRef = (0, import_react.useRef)(() => {
		dirtyRef.current = true;
	});
	const [borderStatus, setBorderStatus] = (0, import_react.useState)("loading");
	const [reloadTick, setReloadTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		loadPolities().then((p) => {
			politiesRef.current = p;
		}).catch(() => {});
	}, []);
	(0, import_react.useEffect)(() => {
		const unsub = useAtlas.subscribe((s, prev) => {
			if (s.lon !== prev.lon || s.lat !== prev.lat || s.zoom !== prev.zoom) {
				if (!dragRef.current && !pinchRef.current) {
					cameraRef.current = {
						lon: s.lon,
						lat: s.lat,
						zoom: s.zoom
					};
					dirtyRef.current = true;
				}
			}
			if (s.selected !== prev.selected || s.hover !== prev.hover) dirtyRef.current = true;
		});
		const s = useAtlas.getState();
		cameraRef.current = {
			lon: s.lon,
			lat: s.lat,
			zoom: s.zoom
		};
		return unsub;
	}, []);
	const snapYear = useAtlas((s) => borderYear(nearestSnapshot(s.year)));
	(0, import_react.useEffect)(() => {
		let live = true;
		setBorderStatus("loading");
		useAtlas.getState().setLoading(true);
		const finish = (status) => {
			if (!live) return;
			dirtyRef.current = true;
			paintNowRef.current();
			setBorderStatus(status);
			useAtlas.getState().setLoading(false);
		};
		loadBorders(snapYear).then((fc) => {
			if (!live) return;
			try {
				preparedRef.current = prepare(fc);
			} catch {
				preparedRef.current = [];
			}
			finish(preparedRef.current.length ? "ready" : "error");
			const idx = SNAPSHOT_FILE_YEARS.indexOf(snapYear);
			if (idx >= 0) {
				if (SNAPSHOT_FILE_YEARS[idx - 1] !== void 0) prefetchBorders(SNAPSHOT_FILE_YEARS[idx - 1]);
				if (SNAPSHOT_FILE_YEARS[idx + 1] !== void 0) prefetchBorders(SNAPSHOT_FILE_YEARS[idx + 1]);
			}
		}).catch(() => {
			if (!live) return;
			preparedRef.current = [];
			finish("error");
		});
		const watchdog = window.setTimeout(() => {
			if (live && preparedRef.current.length === 0) finish("error");
		}, 1e4);
		return () => {
			live = false;
			window.clearTimeout(watchdog);
		};
	}, [snapYear, reloadTick]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const wrap = wrapRef.current;
		if (!canvas || !wrap) return;
		const ctx = canvas.getContext("2d", { alpha: false }) ?? canvas.getContext("2d");
		if (!ctx) return;
		const canvasEl = canvas;
		const wrapEl = wrap;
		const ctx2d = ctx;
		const pointers = /* @__PURE__ */ new Map();
		let usedPinch = false;
		const projection = equirectangular_default();
		const path = path_default(projection, ctx2d);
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
			return {
				width: cssW,
				height: cssH
			};
		}
		let { width, height } = size();
		function applyProjection() {
			const cam = cameraRef.current;
			const fitW = width / (2 * Math.PI);
			const fitH = height / Math.PI;
			const base = Math.min(fitW, fitH);
			projection.precision(.4).scale(base * cam.zoom).center([cam.lon, cam.lat]).translate([width / 2, height / 2]).clipExtent([[0, 0], [width, height]]);
		}
		function invert(x, y) {
			applyProjection();
			const p = projection.invert?.([x, y]);
			if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null;
			return [p[0], p[1]];
		}
		function zoomAround(mx, my, nextZoom) {
			const before = invert(mx, my);
			const cam = cameraRef.current;
			cam.zoom = Math.max(MIN_ZOOM, Math.min(14, nextZoom));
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
		function hit(x, y) {
			const geo = invert(x, y);
			if (!geo) return null;
			const items = preparedRef.current;
			for (let i = items.length - 1; i >= 0; i--) {
				const it = items[i];
				if (!it.name) continue;
				try {
					if (contains_default(it.feature, geo)) return it;
				} catch {}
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
			ctx2d.lineWidth = .6;
			for (const it of items) {
				ctx2d.beginPath();
				path(it.feature);
				const active = it.name && (it.name === selected || it.name === hover);
				ctx2d.fillStyle = active ? it.hoverFill : it.name ? it.fill : MAP.unnamed;
				ctx2d.fill();
			}
			ctx2d.beginPath();
			for (const it of items) path(it.feature);
			ctx2d.strokeStyle = MAP.border;
			ctx2d.lineWidth = .55;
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
			ctx2d.lineWidth = .6;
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
			({width, height} = size());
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
		function pair() {
			if (pointers.size < 2) return null;
			const pts = [...pointers.values()];
			return [pts[0], pts[1]];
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
				geo: invert(midX, midY)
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
			cam.zoom = Math.max(MIN_ZOOM, Math.min(14, pinch.zoom * (dist / pinch.dist)));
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
			useAtlas.getState().setView({
				zoom: cam.zoom,
				lon: cam.lon,
				lat: cam.lat
			});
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
				moved: true
			};
		}
		const onPointerDown = (e) => {
			if (e.pointerType === "mouse" && e.button !== 0) return;
			if (e.pointerType === "touch") e.preventDefault();
			pointers.set(e.pointerId, {
				x: e.clientX,
				y: e.clientY
			});
			if (e.pointerType === "mouse") try {
				canvasEl.setPointerCapture(e.pointerId);
			} catch {}
			if (pointers.size >= 2) {
				startPinch();
				return;
			}
			const cam = cameraRef.current;
			dragRef.current = {
				x: e.clientX,
				y: e.clientY,
				lon: cam.lon,
				lat: cam.lat,
				moved: false
			};
		};
		const onPointerMove = (e) => {
			if (pointers.has(e.pointerId)) {
				pointers.set(e.pointerId, {
					x: e.clientX,
					y: e.clientY
				});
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
					const degPerPx = 180 / (projection.scale() * Math.PI);
					cam.lon = wrapLon(drag.lon - dx * degPerPx);
					cam.lat = clampLat(drag.lat + dy * degPerPx);
					dirtyRef.current = true;
				}
				return;
			}
			if (e.pointerType !== "mouse") return;
			const rect = canvasEl.getBoundingClientRect();
			if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) return;
			const name = hit(e.clientX - rect.left, e.clientY - rect.top)?.name || null;
			if (name !== hoverRef.current) {
				hoverRef.current = name;
				useAtlas.getState().setHover(name);
				canvasEl.style.cursor = name ? "pointer" : "grab";
				dirtyRef.current = true;
			}
		};
		const onPointerUp = (e) => {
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
		const onWheel = (e) => {
			e.preventDefault();
			const rect = canvasEl.getBoundingClientRect();
			const mx = e.clientX - rect.left;
			const my = e.clientY - rect.top;
			const delta = -Math.sign(e.deltaY) * .12;
			const cam = cameraRef.current;
			zoomAround(mx, my, cam.zoom * (1 + delta));
			persistCamera();
			dirtyRef.current = true;
		};
		const preventGesture = (e) => {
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
			pinchBy: (ratio) => {
				const rect = canvasEl.getBoundingClientRect();
				zoomAround(rect.width / 2, rect.height / 2, cameraRef.current.zoom * ratio);
				persistCamera();
				dirtyRef.current = true;
				return { ...cameraRef.current };
			}
		};
		window.__atlasMap = probe;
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
			const w = window;
			if (w.__atlasMap === probe) delete w.__atlasMap;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: wrapRef,
		className: "absolute inset-0 h-full w-full touch-none bg-water",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "absolute inset-0 block h-full w-full cursor-grab touch-none",
				style: { touchAction: "none" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: zoomChipRef,
				"aria-hidden": "true",
				className: "pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface/90 px-3 py-1 font-mono text-sm text-fg opacity-0 shadow-[var(--shadow-panel)] tabular-nums transition-opacity duration-150"
			}),
			borderStatus === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute top-1/2 left-3 z-20 -translate-y-1/2 rounded-md bg-surface/80 px-3 py-2 text-xs text-muted",
				children: "Drawing borders…"
			}) : null,
			borderStatus === "error" && preparedRef.current.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-1/2 left-3 z-20 flex -translate-y-1/2 items-center gap-2 rounded-md bg-surface/90 px-3 py-2 text-xs text-fg shadow-[var(--shadow-panel)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Could not draw borders" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-md bg-accent px-2 py-1 font-medium text-accent-fg",
					onClick: () => {
						bustBorders(snapYear);
						setReloadTick((n) => n + 1);
					},
					children: "Retry"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinchHint, {})
		]
	});
}
function PinchHint() {
	const [show, setShow] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!window.matchMedia("(pointer: coarse)").matches) return;
		try {
			if (localStorage.getItem("webhistory-atlas-pinch-hint") === "1") return;
		} catch {}
		setShow(true);
		const hide = () => {
			setShow(false);
			try {
				localStorage.setItem("webhistory-atlas-pinch-hint", "1");
			} catch {}
		};
		const t = window.setTimeout(hide, 5200);
		window.addEventListener("atlas-pinched", hide);
		return () => {
			window.clearTimeout(t);
			window.removeEventListener("atlas-pinched", hide);
		};
	}, []);
	if (!show) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute bottom-28 left-1/2 z-20 w-max max-w-[min(92vw,20rem)] -translate-x-1/2 rounded-full bg-surface/92 px-3 py-1.5 text-center text-xs text-muted shadow-[var(--shadow-panel)] md:hidden",
		children: "Hold two fingers on the map, then pinch to zoom"
	});
}
function wrapLon(lon) {
	let x = lon;
	while (x < -180) x += 360;
	while (x > 180) x -= 360;
	return x;
}
function clampLat(lat) {
	return Math.max(-80, Math.min(80, lat));
}
function drawLabels(ctx, path, items, width, height, selected, hover, zoom) {
	if (zoom < 1.05) return;
	const scored = items.filter((it) => it.name).map((it) => ({
		it,
		area: Math.abs(path.area(it.feature))
	})).filter((s) => s.area > 140).sort((a, b) => b.area - a.area).slice(0, 80);
	const placed = [];
	ctx.font = `${zoom >= 3 ? 12 : 11}px "Source Sans 3", sans-serif`;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	let count = 0;
	for (const { it, area } of scored) {
		if (count >= 36) break;
		if (area < (it.name === selected || it.name === hover ? 80 : 220 / Math.min(zoom, 4))) continue;
		const xy = path.centroid(it.feature);
		if (!xy || !Number.isFinite(xy[0]) || !Number.isFinite(xy[1])) continue;
		const [x, y] = xy;
		if (x < 24 || y < 24 || x > width - 24 || y > height - 24) continue;
		const label = shortLabel(it.name, zoom);
		const w = ctx.measureText(label).width + 10;
		const h = 16;
		const box = {
			x: x - w / 2,
			y: y - h / 2,
			w,
			h
		};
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
function shortLabel(name, zoom) {
	if (zoom >= 2.4) return name;
	if (name.length <= 22) return name;
	return `${name.slice(0, 20)}…`;
}
function overlap(a, b) {
	return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("atlas-overlay fixed inset-0 z-50", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed top-1/2 left-1/2 z-50 w-[min(32rem,calc(100vw-1.5rem))] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-surface p-5 text-fg shadow-[var(--shadow-panel)] focus:outline-none", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute top-3 right-3 flex size-9 items-center justify-center rounded-md text-muted hover:bg-fg/8 hover:text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
function DialogHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("mb-4 pr-8", className),
		...props
	});
}
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("font-display text-xl leading-snug font-medium tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("mt-1 text-sm text-muted", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
function Separator({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("h-px w-full bg-border", className),
		...props
	});
}
var SHORTCUTS = [
	{
		keys: "Year / Month / Day",
		action: "Switch what the skip buttons step"
	},
	{
		keys: "chevron  /  Shift  /  Ctrl",
		action: "Step 1 / 10 / 100 of the unit"
	},
	{
		keys: "[  ]  or  ← →",
		action: "Step 1 of the selected unit"
	},
	{
		keys: "Home  End",
		action: "Jump to 4000 BC / 2026"
	},
	{
		keys: "0  /  1",
		action: "Jump to AD 1 / AD 1000"
	},
	{
		keys: "Enter",
		action: "Type a year"
	},
	{
		keys: "h j k l",
		action: "Pan the map"
	},
	{
		keys: "z  /  x",
		action: "Zoom in / out"
	},
	{
		keys: "Space",
		action: "Play or pause"
	},
	{
		keys: "/",
		action: "Search polities"
	},
	{
		keys: "C  D  Y",
		action: "Wikipedia century / decade / year"
	},
	{
		keys: "?",
		action: "This help"
	}
];
var TOUCH = [
	{
		keys: "One finger",
		action: "Drag to pan · tap a country"
	},
	{
		keys: "Two fingers",
		action: "Hold, then pinch to zoom the view"
	},
	{
		keys: "Two-finger drag",
		action: "Pan while zoomed"
	}
];
function HelpDialog() {
	const open = useAtlas((s) => s.helpOpen);
	const setOpen = useAtlas((s) => s.setHelpOpen);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[min(36rem,86vh)] overflow-y-auto atlas-scroll",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "WebHistory Atlas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Drag the map, scrub the year bar, or press play — political borders redraw from 4000 BC to 2026. Switch Year, Month, or Day beside the year; then one chevron steps 1, two chevrons step 10, and three chevrons step 100 of that unit. On a phone, hold two fingers on the map and pinch to zoom." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 text-sm font-medium text-fg",
					children: "On a phone"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mb-4 space-y-1.5 text-sm",
					children: TOUCH.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-accent",
							children: row.keys
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-right text-muted",
							children: row.action
						})]
					}, row.keys))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 text-sm font-medium text-fg",
					children: "Shortcuts"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1.5 text-sm",
					children: SHORTCUTS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-accent",
							children: row.keys
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-right text-muted",
							children: row.action
						})]
					}, row.keys))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-4" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs leading-relaxed text-subtle",
					children: "Interaction follows the patched World Historical Atlas scripts (year bar, playhead, shortcuts). Border snapshots are a modified version of aourednik/historical-basemaps, simplified as TopoJSON and licensed GPL-3.0. They are schematic — not a legal or academic authority."
				})
			]
		})
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-[opacity,transform,background-color,color,box-shadow] duration-[var(--motion-quick,150ms)] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-accent text-accent-fg hover:opacity-90 active:scale-[0.98]",
			secondary: "bg-surface-2 text-fg shadow-[0_0_0_1px_var(--color-border)] hover:bg-surface",
			ghost: "bg-transparent text-fg hover:bg-fg/8",
			outline: "bg-transparent text-fg shadow-[0_0_0_1px_var(--color-border)] hover:bg-fg/6"
		},
		size: {
			default: "h-11 px-4 text-sm",
			sm: "h-9 px-3 text-sm",
			lg: "h-12 px-5 text-base",
			icon: "size-11",
			"icon-sm": "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		ref,
		...props
	});
});
Button.displayName = "Button";
var UNIT_WORD = {
	year: "year",
	month: "month",
	day: "day"
};
function PlaybackBar() {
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
	const speed = 1e3 / playMs;
	const date = {
		year,
		month,
		day
	};
	const atStart = isAtStart(date, timeUnit);
	const atEnd = isAtEnd(date, timeUnit);
	const word = UNIT_WORD[timeUnit];
	const plural = (n) => `${n} ${word}${n === 1 ? "" : "s"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute right-3 bottom-[3.25rem] z-20 flex flex-col gap-1 max-md:right-2 max-md:bottom-[4.5rem] md:top-1/2 md:right-3 md:bottom-auto md:-translate-y-1/2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-auto flex flex-row items-center gap-1 rounded-xl bg-surface/92 p-1 shadow-[var(--shadow-panel)] backdrop-blur-sm md:flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
				label: "Zoom out",
				disabled: zoom <= MIN_ZOOM,
				onClick: () => setZoom(zoom - .5),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
				label: "Zoom in",
				disabled: zoom >= 14,
				onClick: () => setZoom(zoom + .5),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, {})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-auto flex flex-row items-center gap-0.5 rounded-xl bg-surface/92 p-1 shadow-[var(--shadow-panel)] backdrop-blur-sm md:flex-col",
			children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: "Pause",
					onClick: pause,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: "Slower",
					onClick: () => accelerate(.5),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: "Faster",
					onClick: () => accelerate(2),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FastForward, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-1 text-center font-mono text-[10px] text-muted tabular-nums md:py-1",
					children: speed >= 10 ? `${Math.round(speed)}×` : `${speed.toFixed(1)}×`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: "Reset speed",
					onClick: resetSpeed,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-semibold",
						children: "1×"
					})
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: `Back ${plural(100)}`,
					disabled: atStart,
					onClick: () => step(-100),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TripleChevrons, { dir: "left" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: `Back ${plural(10)}`,
					disabled: atStart,
					onClick: () => step(-10),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: `Back ${plural(1)}`,
					disabled: atStart,
					onClick: () => step(-1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: "Play",
					disabled: atEnd,
					onClick: play,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "ml-0.5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: `Forward ${plural(1)}`,
					disabled: atEnd,
					onClick: () => step(1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: `Forward ${plural(10)}`,
					disabled: atEnd,
					onClick: () => step(10),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
					label: `Forward ${plural(100)}`,
					disabled: atEnd,
					onClick: () => step(100),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TripleChevrons, { dir: "right" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-1 text-center font-mono text-[10px] tracking-wide text-muted uppercase md:py-1",
					children: word
				})
			] })
		})]
	});
}
function TripleChevrons({ dir }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: dir === "right" ? "size-4 -scale-x-100" : "size-4",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "20 17 15 12 20 7" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "14 17 9 12 14 7" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "8 17 3 12 8 7" })
		]
	});
}
function IconBtn({ label, children, onClick, disabled }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "button",
		variant: "ghost",
		size: "icon-sm",
		"aria-label": label,
		title: label,
		disabled,
		onClick,
		className: cn("text-fg"),
		children
	});
}
function Badge({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full bg-fg/8 px-2.5 py-0.5 text-xs font-medium tracking-wide text-muted", className),
		...props
	});
}
function PolityPanel() {
	const selected = useAtlas((s) => s.selected);
	const year = useAtlas((s) => s.year);
	const setSelected = useAtlas((s) => s.setSelected);
	const [meta, setMeta] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!selected) {
			setMeta(null);
			return;
		}
		let live = true;
		loadPolities().then((all) => {
			if (!live) return;
			setMeta(all[selected] ?? null);
		}).catch(() => {
			if (live) setMeta(null);
		});
		return () => {
			live = false;
		};
	}, [selected]);
	if (!selected) return null;
	const snap = nearestSnapshot(year);
	const article = wikipediaPolityUrl(selected, meta?.article);
	const span = meta?.seen && meta.seen.length === 2 ? `${fmt(meta.seen[0])} – ${fmt(meta.seen[1])}` : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "absolute top-16 left-3 z-20 w-[min(22rem,calc(100%-1.5rem))] rounded-xl bg-surface/94 p-4 shadow-[var(--shadow-panel)] backdrop-blur-sm max-md:top-auto max-md:bottom-[4.75rem]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl leading-snug font-medium tracking-tight text-fg",
					children: selected
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted",
					children: [snap.era, span ? ` · attested ${span}` : null]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					size: "icon-sm",
					"aria-label": "Close",
					onClick: () => setSelected(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1.5",
				children: [
					meta?.society ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: meta.society }) : null,
					meta?.kind ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: meta.kind }) : null,
					meta?.abbrev && meta.abbrev !== selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: meta.abbrev }) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: [
					"Political outline for this year comes from the ",
					fmt(borderYear(snap)),
					" border snapshot. Names follow the historical basemap, not a legal claim."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: article,
				target: "_blank",
				rel: "noreferrer",
				className: "mt-4 inline-flex h-11 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-fg",
				children: ["Open Wikipedia", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" })]
			})
		]
	});
}
function fmt(year) {
	if (year < 0) return `${-year} BC`;
	return String(year);
}
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
	type,
	className: cn("flex h-11 w-full rounded-md bg-surface-2 px-3 text-sm text-fg shadow-[0_0_0_1px_var(--color-border)] outline-none placeholder:text-subtle focus-visible:shadow-[0_0_0_2px_var(--color-accent)]", className),
	ref,
	...props
}));
Input.displayName = "Input";
function SearchDialog() {
	const open = useAtlas((s) => s.searchOpen);
	const setOpen = useAtlas((s) => s.setSearchOpen);
	const year = useAtlas((s) => s.year);
	const [query, setQuery] = (0, import_react.useState)("");
	const [names, setNames] = (0, import_react.useState)([]);
	const snap = borderYear(nearestSnapshot(year));
	(0, import_react.useEffect)(() => {
		if (!open) return;
		let live = true;
		loadBorders(snap).then((fc) => {
			if (!live) return;
			const seen = /* @__PURE__ */ new Map();
			for (const f of fc.features) {
				const name = displayName(f.properties.NAME, f.properties.SUBJECTO);
				if (!name || seen.has(name)) continue;
				const c = centroid_default(f);
				if (!Number.isFinite(c[0]) || !Number.isFinite(c[1])) continue;
				seen.set(name, {
					name,
					lon: c[0],
					lat: c[1]
				});
			}
			setNames([...seen.values()].sort((a, b) => a.name.localeCompare(b.name)));
		});
		return () => {
			live = false;
		};
	}, [open, snap]);
	const hits = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		if (!q) return names.slice(0, 18);
		return names.filter((n) => n.name.toLowerCase().includes(q)).slice(0, 18);
	}, [names, query]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Find a polity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Search names on the current border snapshot." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					autoFocus: true,
					value: query,
					placeholder: "Byzantine, Song, Mali…",
					onChange: (e) => setQuery(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "atlas-scroll mt-3 max-h-72 overflow-y-auto rounded-md bg-surface-2",
					children: hits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-3 py-6 text-center text-sm text-muted",
						children: "No matching names"
					}) : hits.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "flex w-full items-center justify-between px-3 py-2.5 text-left text-sm hover:bg-fg/6",
						onClick: () => {
							useAtlas.getState().setView({
								lon: hit.lon,
								lat: hit.lat,
								zoom: Math.max(2.4, useAtlas.getState().zoom)
							});
							useAtlas.getState().setSelected(hit.name);
							setOpen(false);
							setQuery("");
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hit.name })
					}) }, hit.name))
				})
			]
		})
	});
}
function SettingsDialog() {
	const open = useAtlas((s) => s.settingsOpen);
	const setOpen = useAtlas((s) => s.setSettingsOpen);
	const lang = useAtlas((s) => s.lang);
	const setLang = useAtlas((s) => s.setLang);
	const hideUi = useAtlas((s) => s.hideUi);
	const setHideUi = useAtlas((s) => s.setHideUi);
	const scaleMode = useAtlas((s) => s.scaleMode);
	const setScaleMode = useAtlas((s) => s.setScaleMode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Controls" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Display, language, and the year-bar scale." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hide buttons" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: hideUi,
						onChange: (e) => setHideUi(e.target.checked),
						className: "size-4 accent-accent"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Language" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: lang,
						onChange: (e) => setLang(e.target.value),
						className: "h-11 rounded-md bg-surface-2 px-2 text-fg shadow-[0_0_0_1px_var(--color-border)]",
						children: LANGS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: l.id,
							children: l.label
						}, l.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Year-bar scale" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: scaleMode,
						onChange: (e) => setScaleMode(Number(e.target.value)),
						className: "h-11 rounded-md bg-surface-2 px-2 text-fg shadow-[0_0_0_1px_var(--color-border)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 0,
								children: "Original (compress antiquity)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 1,
								children: "Linear"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 2,
								children: "Modern-weighted"
							})
						]
					})]
				})
			]
		})] })
	});
}
function TopBar() {
	const lang = useAtlas((s) => s.lang);
	const setLang = useAtlas((s) => s.setLang);
	const hideUi = useAtlas((s) => s.hideUi);
	const setHelpOpen = useAtlas((s) => s.setHelpOpen);
	const setSearchOpen = useAtlas((s) => s.setSearchOpen);
	const setSettingsOpen = useAtlas((s) => s.setSettingsOpen);
	const setYear = useAtlas((s) => s.setYear);
	const year = useAtlas((s) => s.year);
	if (hideUi) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "absolute top-3 left-3 z-20 rounded-md bg-surface/90 px-3 py-2 text-xs text-muted shadow-[var(--shadow-panel)]",
		onClick: () => useAtlas.getState().setHideUi(false),
		children: "Show controls"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "pointer-events-none absolute inset-x-0 top-0 z-20 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-auto flex items-start gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-surface/92 px-3 py-2 shadow-[var(--shadow-panel)] backdrop-blur-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg leading-none font-medium tracking-tight",
						children: APP_NAME
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 hidden text-[11px] text-muted sm:block",
						children: "4000 BC – 2026"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 rounded-xl bg-surface/92 p-1 shadow-[var(--shadow-panel)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon-sm",
							"aria-label": "Search",
							onClick: () => setSearchOpen(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon-sm",
							"aria-label": "Help",
							onClick: () => setHelpOpen(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleHelp, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon-sm",
							"aria-label": "Settings",
							onClick: () => setSettingsOpen(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "sr-only",
					htmlFor: "lang-select",
					children: "Language"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "lang-select",
					value: lang,
					onChange: (e) => setLang(e.target.value),
					className: "h-11 rounded-xl bg-surface/92 px-2 text-sm text-fg shadow-[var(--shadow-panel)]",
					children: LANGS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: l.id,
						children: l.label
					}, l.id))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-auto mt-2 hidden gap-1 overflow-x-auto pb-1 md:flex",
			children: ERA_JUMPS.map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setYear(j.year),
				className: `h-8 shrink-0 rounded-full px-2.5 text-[11px] ${year === j.year ? "bg-accent text-accent-fg" : "bg-surface/80 text-muted hover:text-fg"}`,
				children: j.label
			}, j.year))
		})]
	});
}
var HISTORY_EVENTS = [
	{
		year: -2560,
		title: "Great Pyramid",
		blurb: "Khufu’s pyramid rises at Giza."
	},
	{
		year: -1792,
		title: "Hammurabi",
		blurb: "Babylon’s lawgiver begins his reign."
	},
	{
		year: -1200,
		title: "Bronze Age collapse",
		blurb: "Palace economies of the eastern Mediterranean fall."
	},
	{
		year: -776,
		title: "First Olympics",
		blurb: "Games recorded at Olympia."
	},
	{
		year: -509,
		title: "Roman Republic",
		blurb: "Rome expels its kings."
	},
	{
		year: -323,
		title: "Alexander dies",
		blurb: "The Macedonian empire fractures among the Diadochi."
	},
	{
		year: -221,
		title: "Qin unifies China",
		blurb: "The First Emperor joins the warring states."
	},
	{
		year: -44,
		title: "Ides of March",
		blurb: "Julius Caesar is assassinated in Rome."
	},
	{
		year: 14,
		title: "Augustus dies",
		blurb: "The principate passes to Tiberius."
	},
	{
		year: 330,
		title: "Constantinople",
		blurb: "Constantine dedicates his new capital."
	},
	{
		year: 476,
		title: "Western Rome falls",
		blurb: "Odoacer deposes Romulus Augustulus."
	},
	{
		year: 622,
		title: "Hijra",
		blurb: "Muhammad’s community moves from Mecca to Medina."
	},
	{
		year: 800,
		title: "Charlemagne",
		blurb: "Crowned emperor in Rome on Christmas Day."
	},
	{
		year: 1066,
		title: "Hastings",
		blurb: "Norman conquest of England."
	},
	{
		year: 1206,
		title: "Genghis Khan",
		blurb: "Temüjin is acclaimed Great Khan."
	},
	{
		year: 1347,
		title: "Black Death",
		blurb: "Plague reaches the Mediterranean from the steppe."
	},
	{
		year: 1453,
		title: "Fall of Constantinople",
		blurb: "Ottomans take the Roman capital."
	},
	{
		year: 1492,
		title: "Ocean sea",
		blurb: "Castile reaches the Caribbean; Granada falls."
	},
	{
		year: 1517,
		title: "Reformation",
		blurb: "Luther’s theses spread through the Empire."
	},
	{
		year: 1588,
		title: "Spanish Armada",
		blurb: "Philip II’s fleet fails against England."
	},
	{
		year: 1648,
		title: "Westphalia",
		blurb: "The Thirty Years’ War ends."
	},
	{
		year: 1776,
		title: "American Independence",
		blurb: "Thirteen colonies declare a republic."
	},
	{
		year: 1789,
		title: "French Revolution",
		blurb: "The Estates-General becomes a National Assembly."
	},
	{
		year: 1815,
		title: "Waterloo",
		blurb: "Napoleon is defeated; the Congress of Vienna holds."
	},
	{
		year: 1861,
		title: "Nation-states",
		blurb: "Italy unifies; the American Civil War begins."
	},
	{
		year: 1914,
		title: "Great War",
		blurb: "A July crisis becomes a world war."
	},
	{
		year: 1917,
		title: "Russian Revolution",
		blurb: "The Romanov empire collapses."
	},
	{
		year: 1939,
		title: "Second World War",
		blurb: "Germany invades Poland."
	},
	{
		year: 1945,
		title: "United Nations",
		blurb: "The war ends; a new order is chartered."
	},
	{
		year: 1949,
		title: "People’s Republic",
		blurb: "The Chinese Civil War ends on the mainland."
	},
	{
		year: 1960,
		title: "Year of Africa",
		blurb: "Seventeen states gain independence."
	},
	{
		year: 1989,
		title: "Berlin Wall",
		blurb: "The inner-German border opens."
	},
	{
		year: 1991,
		title: "Soviet Union ends",
		blurb: "The USSR dissolves into republics."
	},
	{
		year: 2001,
		title: "New century",
		blurb: "The post-Cold War order is shaken."
	},
	{
		year: 2011,
		title: "South Sudan",
		blurb: "Africa’s newest UN member becomes independent."
	},
	{
		year: 2022,
		title: "Europe at war",
		blurb: "Russia invades Ukraine; borders on the map stay schematic."
	}
];
function eventAt(year) {
	return HISTORY_EVENTS.find((e) => e.year === year);
}
/**
* Piecewise year-bar mapping ported from patched-historical-atlas YearBar.js.
* Three scale modes: original (compressed antiquity), flat, and modern-weighted.
*/
var SCALE_MODES = [
	{
		yearLabels: [
			-4e3,
			-3e3,
			-2e3,
			-1e3,
			0,
			1e3,
			2e3
		],
		yearKnots: [
			-4200,
			-1e3,
			2100
		],
		rKnots: [
			0,
			.33,
			1
		]
	},
	{
		yearLabels: [
			-4e3,
			-3e3,
			-2e3,
			-1e3,
			0,
			1e3,
			2e3
		],
		yearKnots: [-4200, 2300],
		rKnots: [0, 1]
	},
	{
		yearLabels: [
			-1e3,
			0,
			1e3,
			1500,
			2e3
		],
		yearKnots: [
			-4200,
			-1e3,
			0,
			1e3,
			1500,
			2050
		],
		rKnots: [
			0,
			.03,
			.1,
			.3,
			.5,
			1
		]
	}
];
function linear(input, from0, from1, to0, to1) {
	const s = (input - from0) / (from1 - from0);
	return (1 - s) * to0 + s * to1;
}
function piecewiseLinear(input, from, to) {
	const k = from.findIndex((z) => input < z);
	if (k > 0) return linear(input, from[k - 1], from[k], to[k - 1], to[k]);
	if (k === 0) return to[0];
	return to[to.length - 1];
}
function yearFromX(x, width, mode) {
	const sp = SCALE_MODES[mode] ?? SCALE_MODES[0];
	const r = width <= 0 ? 0 : x / width;
	const year = Math.round(piecewiseLinear(r, sp.rKnots, sp.yearKnots));
	if (year === 0) return 1;
	if (year < -4e3) return MIN_YEAR;
	if (year > 2026) return MAX_YEAR;
	return year;
}
function xFromYear(year, width, mode) {
	const sp = SCALE_MODES[mode] ?? SCALE_MODES[0];
	return piecewiseLinear(year, sp.yearKnots, sp.rKnots) * width;
}
function YearBar() {
	const canvasRef = (0, import_react.useRef)(null);
	const wrapRef = (0, import_react.useRef)(null);
	const dragging = (0, import_react.useRef)(false);
	const year = useAtlas((s) => s.year);
	const scaleMode = useAtlas((s) => s.scaleMode);
	const hideUi = useAtlas((s) => s.hideUi);
	(0, import_react.useEffect)(() => {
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
			const sp = SCALE_MODES[mode];
			ctx.fillStyle = "#262e38";
			for (let yr = -4e3; yr < 2026; yr += 200) {
				const x1 = xFromYear(yr, width, mode);
				const x2 = xFromYear(yr + 100, width, mode);
				ctx.fillRect(x1, 0, Math.max(1, x2 - x1), height);
			}
			ctx.fillStyle = "rgba(184, 196, 206, 0.38)";
			for (const snap of SNAPSHOTS) {
				const x = xFromYear(snap.year, width, mode);
				ctx.fillRect(x, 4, 1.2, 28);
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
				ctx.fillText(text, x, 25);
			}
			const cx = xFromYear(y, width, mode);
			ctx.fillStyle = "#ece8e1";
			ctx.beginPath();
			ctx.moveTo(cx, 1);
			ctx.lineTo(cx - 6, 15);
			ctx.lineTo(cx + 6, 15);
			ctx.closePath();
			ctx.fill();
			ctx.fillRect(cx - 1.25, 14, 2.5, 20);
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
	(0, import_react.useEffect)(() => {}, [year, scaleMode]);
	const pick = (clientX) => {
		const wrap = wrapRef.current;
		if (!wrap) return;
		const rect = wrap.getBoundingClientRect();
		const y = yearFromX(clientX - rect.left, rect.width, useAtlas.getState().scaleMode);
		useAtlas.getState().setYear(y, {
			stop: true,
			toast: true
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: wrapRef,
		className: `relative h-9 w-full shrink-0 cursor-ew-resize touch-none select-none ${hideUi ? "pointer-events-none opacity-0" : ""}`,
		onPointerDown: (e) => {
			dragging.current = true;
			e.target.setPointerCapture(e.pointerId);
			pick(e.clientX);
		},
		onPointerMove: (e) => {
			if (!dragging.current) return;
			if (e.clientY < 0) {
				useAtlas.getState().cycleScale();
				dragging.current = false;
				return;
			}
			pick(e.clientX);
		},
		onPointerUp: () => {
			dragging.current = false;
		},
		onPointerCancel: () => {
			dragging.current = false;
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			className: "block h-9 w-full"
		})
	});
}
function YearHud() {
	const year = useAtlas((s) => s.year);
	const month = useAtlas((s) => s.month);
	const day = useAtlas((s) => s.day);
	const timeUnit = useAtlas((s) => s.timeUnit);
	const setTimeUnit = useAtlas((s) => s.setTimeUnit);
	const setMonth = useAtlas((s) => s.setMonth);
	const setDay = useAtlas((s) => s.setDay);
	const lang = useAtlas((s) => s.lang);
	const playing = useAtlas((s) => s.playing);
	const playMs = useAtlas((s) => s.playMs);
	const pause = useAtlas((s) => s.pause);
	const snap = nearestSnapshot(year);
	const asOf = borderYear(snap);
	const event = eventAt(year);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(String(year));
	const inputRef = (0, import_react.useRef)(null);
	const dim = daysInMonth(year, month);
	(0, import_react.useEffect)(() => {
		if (editing) inputRef.current?.select();
	}, [editing]);
	const commit = () => {
		const n = Number(draft);
		if (Number.isFinite(n)) useAtlas.getState().setYear(clampYear(n));
		setEditing(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute top-3 right-3 z-20 flex max-w-[min(100%-1.5rem,24rem)] flex-col items-end gap-1 max-md:top-[4.75rem]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto flex flex-wrap items-center justify-end gap-2",
				children: [
					playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: pause,
						className: "rounded-md bg-bg/80 px-2 py-1 font-mono text-xs text-accent tabular-nums",
						children: [(playMs / 1e3).toFixed(playMs >= 1e3 ? 1 : 2).replace(/\.0$/, ""), "s"]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex rounded-lg bg-surface/92 p-0.5 shadow-[var(--shadow-panel)]",
						role: "tablist",
						"aria-label": "Timeline unit",
						children: TIME_UNITS.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": timeUnit === u.id,
							title: `Step the timeline by ${u.label.toLowerCase()}s`,
							onClick: () => setTimeUnit(u.id),
							className: cn("h-8 rounded-md px-2.5 text-xs font-medium max-md:px-2", timeUnit === u.id ? "bg-accent text-accent-fg" : "text-muted hover:text-fg"),
							children: u.label
						}, u.id))
					}),
					editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							commit();
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							ref: inputRef,
							value: draft,
							inputMode: "numeric",
							"aria-label": "Year",
							className: "h-9 w-24 bg-bg text-right font-mono tabular-nums",
							onChange: (e) => setDraft(e.target.value),
							onBlur: commit,
							onKeyDown: (e) => {
								if (e.key === "Escape") setEditing(false);
							}
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-md bg-surface/92 px-3 py-1.5 font-display text-lg leading-none font-medium tracking-tight text-fg shadow-[var(--shadow-panel)] tabular-nums",
						onClick: () => {
							setDraft(String(year));
							setEditing(true);
							setTimeUnit("year");
						},
						title: "Type a year",
						children: formatYearPrimary(year, lang)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto flex items-center gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "sr-only",
						htmlFor: "atlas-month",
						children: "Month"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "atlas-month",
						value: month,
						"aria-label": "Month",
						title: "Month",
						onChange: (e) => setMonth(Number(e.target.value)),
						className: cn("h-7 rounded-md px-1.5 text-xs tabular-nums shadow-[var(--shadow-panel)]", timeUnit === "month" ? "bg-accent text-accent-fg" : "bg-bg/55 text-muted hover:text-fg"),
						children: Array.from({ length: 12 }, (_, i) => i + 1).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: m,
							children: monthLabel(m, lang)
						}, m))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "sr-only",
						htmlFor: "atlas-day",
						children: "Day"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "atlas-day",
						value: Math.min(day, dim),
						"aria-label": "Day",
						title: "Day",
						onChange: (e) => setDay(Number(e.target.value)),
						className: cn("h-7 rounded-md px-1.5 text-xs tabular-nums shadow-[var(--shadow-panel)]", timeUnit === "day" ? "bg-accent text-accent-fg" : "bg-bg/55 text-muted hover:text-fg"),
						children: Array.from({ length: dim }, (_, i) => i + 1).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: d,
							children: d
						}, d))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-md bg-bg/55 px-2 py-0.5 text-right text-xs text-muted backdrop-blur-sm",
				children: formatYearSecondary(year, lang, snap.era)
			}),
			asOf !== year ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-md bg-bg/55 px-2 py-0.5 text-right text-[11px] text-subtle",
				children: asOf === 2026 && year >= 2011 ? "Present-day borders" : `Borders as of ${asOf < 0 ? `${-asOf} BC` : asOf}`
			}) : null,
			event ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-56 rounded-md bg-surface/90 px-2 py-1 text-right text-[11px] text-fg shadow-[var(--shadow-panel)]",
				children: event.title
			}) : null
		]
	});
}
function YearToast() {
	const toast = useAtlas((s) => s.toast);
	const [visible, setVisible] = (0, import_react.useState)(false);
	const [text, setText] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		setText(toast);
		setVisible(true);
		const t = window.setTimeout(() => setVisible(false), 900);
		return () => window.clearTimeout(t);
	}, [toast]);
	if (!visible) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-0 z-30 flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-[min(22vw,10rem)] leading-none font-medium tracking-tight text-fg/18",
			children: text
		})
	});
}
function AtlasApp() {
	(0, import_react.useEffect)(() => {
		useAtlas.getState().hydrate();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasShell, {});
}
function AtlasShell() {
	const hover = useAtlas((s) => s.hover);
	const selected = useAtlas((s) => s.selected);
	const playing = useAtlas((s) => s.playing);
	const year = useAtlas((s) => s.year);
	const month = useAtlas((s) => s.month);
	const day = useAtlas((s) => s.day);
	const timeUnit = useAtlas((s) => s.timeUnit);
	const playMs = useAtlas((s) => s.playMs);
	(0, import_react.useEffect)(() => {
		const w = window;
		w.__atlasPlayhead = () => {
			const s = useAtlas.getState();
			return {
				year: s.year,
				month: s.month,
				day: s.day,
				timeUnit: s.timeUnit,
				loading: s.loading
			};
		};
		return () => {
			delete w.__atlasPlayhead;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		if (isAtEnd({
			year,
			month,
			day
		}, timeUnit)) {
			useAtlas.getState().pause();
			return;
		}
		const id = window.setTimeout(() => {
			useAtlas.getState().stepYear(1);
		}, playMs);
		return () => window.clearTimeout(id);
	}, [
		playing,
		year,
		month,
		day,
		timeUnit,
		playMs
	]);
	useAtlasKeys();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "fixed inset-0 overflow-hidden overscroll-none bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "atlas-sr",
				children: "WebHistory Atlas"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasMap, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YearHud, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolityPanel, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaybackBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-x-0 bottom-0 z-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YearBar, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YearToast, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpDialog, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchDialog, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsDialog, {}),
			hover && hover !== selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute bottom-14 left-1/2 z-20 -translate-x-1/2 rounded-full bg-surface/90 px-3 py-1 text-xs text-fg shadow-[var(--shadow-panel)]",
				children: hover
			}) : null
		]
	});
}
function useAtlasKeys() {
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const target = e.target;
			const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
			const s = useAtlas.getState();
			if (e.key === "Escape") {
				s.setHelpOpen(false);
				s.setSearchOpen(false);
				s.setSettingsOpen(false);
				s.setSelected(null);
				s.pause();
				return;
			}
			if (e.key === "?" && !typing) {
				e.preventDefault();
				s.setHelpOpen(!s.helpOpen);
				return;
			}
			if (typing) return;
			const step = e.shiftKey ? 10 : e.ctrlKey || e.metaKey ? 100 : 1;
			const pan = 18 / s.zoom;
			switch (e.key) {
				case ",":
				case "<":
				case "ArrowLeft":
					e.preventDefault();
					s.stepYear(-step);
					break;
				case ".":
				case ">":
				case "ArrowRight":
					e.preventDefault();
					s.stepYear(step);
					break;
				case "[":
					s.stepYear(-1);
					break;
				case "]":
					s.stepYear(1);
					break;
				case "Home":
					s.setYear(MIN_YEAR);
					break;
				case "End":
					s.setYear(MAX_YEAR);
					break;
				case "0":
					if (!e.ctrlKey) s.setYear(1);
					break;
				case "1":
					if (!e.ctrlKey) s.setYear(1e3);
					break;
				case "Enter":
					e.preventDefault();
					break;
				case " ":
					e.preventDefault();
					s.togglePlay();
					break;
				case "/":
					e.preventDefault();
					s.setSearchOpen(true);
					break;
				case "h":
					s.setView({ lon: s.lon - pan });
					break;
				case "l":
					s.setView({ lon: s.lon + pan });
					break;
				case "k":
					s.setView({ lat: Math.min(80, s.lat + pan) });
					break;
				case "j":
					s.setView({ lat: Math.max(-80, s.lat - pan) });
					break;
				case "z":
				case "i":
					s.setZoom(Math.min(14, s.zoom + .5));
					break;
				case "Z":
				case "x":
				case "o":
					s.setZoom(Math.max(MIN_ZOOM, s.zoom - .5));
					break;
				case "C":
					window.open(wikipediaCenturyUrl(s.year), "_blank");
					break;
				case "D":
					window.open(wikipediaDecadeUrl(s.year), "_blank");
					break;
				case "Y": window.open(wikipediaYearUrl(s.year), "_blank");
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasApp, {});
}
//#endregion
export { Home as component };
