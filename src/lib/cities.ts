import cities from '../data/cities.json';

export interface CityRecord {
  Phase: string;
  City: string;
  County: string;
  Slug: string;
  Title: string;
  H1: string;
  Target_Keyword: string;
  Zips: string;
  Payout: string;
  Population_2020: string;
  Top_Issue_1: string;
  Top_Issue_2: string;
  Top_Issue_3: string;
  Neighborhoods: string;
}

export const ALL_CITIES = cities as unknown as CityRecord[];

/** "Washtenaw County" in cities.json -> "Washtenaw", so schema never says "Washtenaw County County". */
export function normalizeCounty(county: string): string {
  const c = (county || '').trim();
  if (!c || /^NOT AVAILABLE/i.test(c)) return '';
  return c.replace(/\s+County$/i, '').trim();
}

/** '' when the county is missing, so callers omit the row entirely. */
export function countyLabel(county: string): string {
  const c = normalizeCounty(county);
  return c ? `${c} County` : '';
}

export function slugifyCity(name: string): string {
  return name
    .toLowerCase()
    .replace(/saint/g, 'st')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Display name: file spelling "Saint Clair Shores" renders as "St. Clair Shores". */
export function displayCity(name: string): string {
  return name === 'Saint Clair Shores' ? 'St. Clair Shores' : name;
}

/** Drop blank/placeholder entries so missing ZIPs are omitted, never rendered. */
export function cleanZips(zips: string[]): string[] {
  return (zips || []).map((z) => (z || '').trim()).filter((z) => z && !/^NOT AVAILABLE/i.test(z));
}

export function cityZips(c: CityRecord): string[] {
  return c.Zips.split(';').map((z) => z.trim()).filter((z) => z && !/^NOT AVAILABLE/i.test(z));
}

export function cityNeighborhoods(c: CityRecord): string[] {
  if (!c.Neighborhoods || /^NOT AVAILABLE/i.test(c.Neighborhoods.trim())) return [];
  return c.Neighborhoods.split(';').map((n) => n.trim()).filter(Boolean);
}

export function cityIssues(c: CityRecord): string[] {
  return [c.Top_Issue_1, c.Top_Issue_2, c.Top_Issue_3].filter((i) => i && !/^NOT AVAILABLE/i.test(i.trim()));
}

/** '' when no population figure exists, so callers omit the row entirely. */
export function populationLabel(c: CityRecord): string {
  const p = (c.Population_2020 || '').trim();
  if (!p || /^NOT AVAILABLE/i.test(p)) return '';
  const n = Number(p.replace(/,/g, ''));
  return Number.isFinite(n) ? n.toLocaleString('en-US') : '';
}

export function findCityByName(name: string): CityRecord | undefined {
  return ALL_CITIES.find((c) => c.City === name);
}

/**
 * First-10 cities (Phase 1 wave). Rochester Hills has no record of its own
 * in cities.json — only Rochester (Oakland, ZIPs 48306/48307/48309). The
 * Rochester Hills area page uses that record, with the population row
 * omitted rather than showing Rochester's figure.
 */
export interface FirstTenCity {
  slug: string;
  display: string;
  record: CityRecord;
  /** True when the page covers a neighboring record's data (Rochester Hills <- Rochester). */
  foldedFrom?: string;
  populationOverride?: string;
}

function firstTenEntry(display: string, recordName: string, foldedFrom?: string): FirstTenCity {
  const record = findCityByName(recordName);
  if (!record) throw new Error(`cities.json is missing record for ${recordName}`);
  return {
    slug: slugifyCity(display),
    display,
    record,
    foldedFrom,
    populationOverride: foldedFrom ? '' : undefined,
  };
}

export const FIRST_TEN: FirstTenCity[] = [
  firstTenEntry('Sterling Heights', 'Sterling Heights'),
  firstTenEntry('Warren', 'Warren'),
  firstTenEntry('Troy', 'Troy'),
  firstTenEntry('Livonia', 'Livonia'),
  firstTenEntry('Novi', 'Novi'),
  firstTenEntry('Ann Arbor', 'Ann Arbor'),
  firstTenEntry('Clinton Township', 'Clinton Township'),
  firstTenEntry('Royal Oak', 'Royal Oak'),
  firstTenEntry('Rochester Hills', 'Rochester', 'Rochester'),
  firstTenEntry('St. Clair Shores', 'Saint Clair Shores'),
];

export function firstTenBySlug(slug: string): FirstTenCity | undefined {
  return FIRST_TEN.find((c) => c.slug === slug);
}

/** The 12 pillar services that combo pages are built for. */
export const SIDING_PILLARS = [
  'siding-repair',
  'vinyl-siding-repair',
  'siding-replacement',
  'panel-color-matching',
  'wood-rot-sheathing-repair',
  'soffit-fascia',
  'hoa-violation-pre-sale-inspection-repair',
  'replacement-windows',
  'replacement-doors',
  'roofing',
  'seamless-gutters',
  'remodeling-home-improvements',
] as const;

export const COUNTIES = [...new Set(ALL_CITIES.map((c) => normalizeCounty(c.County)).filter(Boolean))].sort();

export function citiesByCounty(county: string): CityRecord[] {
  return ALL_CITIES.filter((c) => normalizeCounty(c.County) === county);
}

/* ---- 9-state data (Phase 1, Nov 2026) ---- */
import citiesAll from '../data/cities-all.json';
import statesData from '../data/states.json';

export interface AllCityRecord extends CityRecord {
  State: string;
  ZipsList: string[];
  PayoutMax: number;
  PayoutMin: number;
  Population2024: number | null;
  OriginalId: number;
  Slug: string;
  Rich: boolean;
}

export const ALL_CITIES_ALL = citiesAll as unknown as AllCityRecord[];
export const STATES = statesData as unknown as {
  code: string; name: string; slug: string; cities: number; zips: number;
  payoutMin: number; payoutMax: number;
  topCities: { City: string; Slug: string; PayoutMax: number; Population_2020: string; Zips: string }[];
}[];

export const STATE_NAMES: Record<string, string> = {
  PA: 'Pennsylvania', MD: 'Maryland', VA: 'Virginia', OH: 'Ohio',
  MI: 'Michigan', FL: 'Florida', CO: 'Colorado', TX: 'Texas', OK: 'Oklahoma',
};

export function stateName(code: string): string { return STATE_NAMES[code] ?? code; }
export function stateBySlug(slug: string) { return STATES.find((s) => s.slug === slug); }
export function citiesByState(code: string): AllCityRecord[] {
  return ALL_CITIES_ALL.filter((c) => c.State === code);
}
export function findAllCity(slug: string): AllCityRecord | undefined {
  return ALL_CITIES_ALL.find((c) => c.Slug === slug);
}
function popNum(c: AllCityRecord): number {
  const n = parseInt(c.Population_2020, 10);
  return Number.isNaN(n) ? -1 : n;
}
/** Top 10 built city pages per state: MI = the existing FIRST_TEN (rich data);
 *  other states = highest payout, then largest 2020 population. Kept for the
 *  "top cities" featured sections and the service pages' city lists.
 *  USAF Academy (CO) is EXCLUDED by user decision (28 Nov 2026): a federal
 *  military base with no private homeowner market. The filter runs AFTER the
 *  slice, so CO returns 9 built pages and the #11 city is NOT promoted. */
export const EXCLUDED_BUILT_SLUGS = ['usaf-academy-co'] as const;
export function topTenByState(code: string): AllCityRecord[] {
  if (code === 'MI') return FIRST_TEN.map((e) => ALL_CITIES_ALL.find((c) => c.City === e.record.City)!).filter(Boolean);
  return [...citiesByState(code)]
    .sort((a, b) => b.PayoutMax - a.PayoutMax || popNum(b) - popNum(a))
    .slice(0, 10)
    .filter((c) => !(EXCLUDED_BUILT_SLUGS as readonly string[]).includes(c.Slug));
}
/** Every city in cities-all.json with a dedicated page: all 1,161 cities
 *  except EXCLUDED_BUILT_SLUGS (USAF Academy only). Since 28 Nov 2026 every
 *  city gets its own page — the top-10 limit is gone. */
export function builtCitiesByState(code: string): AllCityRecord[] {
  return citiesByState(code).filter((c) => !(EXCLUDED_BUILT_SLUGS as readonly string[]).includes(c.Slug));
}
const FIRST_TEN_SLUGS = new Set(FIRST_TEN.map((e) => e.slug));
/** Slugs of all 1,161 city-page URLs: the 10 Michigan first-ten pages
 *  (Rochester Hills is a folded area page whose slug is NOT in cities-all.json)
 *  plus every cities-all.json slug except the first-ten overlap and USAF Academy.
 *  Total = 10 + (1,161 − 9 overlap − 1 excluded) = 1,161 page URLs covering
 *  1,160 listed cities. */
export const BUILT_CITY_SLUGS: string[] = [
  ...FIRST_TEN.map((e) => e.slug),
  ...ALL_CITIES_ALL.filter((c) => !FIRST_TEN_SLUGS.has(c.Slug) && !(EXCLUDED_BUILT_SLUGS as readonly string[]).includes(c.Slug)).map((c) => c.Slug),
];
export function isBuiltCity(slug: string): boolean { return BUILT_CITY_SLUGS.includes(slug); }
export function displayAllCity(c: AllCityRecord): string { return displayCity(c.City); }
export const TOTAL_CITIES = ALL_CITIES_ALL.length; // 1161
export const TOTAL_ZIPS = ALL_CITIES_ALL.reduce((n, c) => n + c.ZipsList.length, 0); // 1434
