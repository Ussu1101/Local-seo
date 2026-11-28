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
  Neighbourhoods: string;
  Sources: string;
}

export const ALL_CITIES = cities as unknown as CityRecord[];

/** "Washtenaw County" in cities.json -> "Washtenaw", so schema never says "Washtenaw County County". */
export function normalizeCounty(county: string): string {
  return county.replace(/\s+County$/i, '').trim();
}

export function countyLabel(county: string): string {
  return `${normalizeCounty(county)} County`;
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

export function cityZips(c: CityRecord): string[] {
  return c.Zips.split(';').map((z) => z.trim()).filter(Boolean);
}

export function cityNeighbourhoods(c: CityRecord): string[] {
  if (!c.Neighbourhoods || /^NOT AVAILABLE/i.test(c.Neighbourhoods.trim())) return [];
  return c.Neighbourhoods.split(';').map((n) => n.trim()).filter(Boolean);
}

export function cityIssues(c: CityRecord): string[] {
  return [c.Top_Issue_1, c.Top_Issue_2, c.Top_Issue_3].filter(Boolean);
}

export function populationLabel(c: CityRecord): string {
  const p = (c.Population_2020 || '').trim();
  if (!p || /^NOT AVAILABLE/i.test(p)) return 'NOT AVAILABLE';
  return Number(p).toLocaleString('en-US');
}

export function findCityByName(name: string): CityRecord | undefined {
  return ALL_CITIES.find((c) => c.City === name);
}

/**
 * First-10 cities (Phase 1 wave). Rochester Hills has NO record in
 * cities.json — only Rochester (Oakland, ZIPs 48306/48307/48309, $141.50,
 * pop 13,031). The Rochester Hills area page is built from those folded
 * ZIPs with population NOT AVAILABLE — never invented.
 */
export interface FirstTenCity {
  slug: string;
  display: string;
  record: CityRecord;
  /** True when the page covers a neighbouring record's data (Rochester Hills <- Rochester). */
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
    populationOverride: foldedFrom ? 'NOT AVAILABLE' : undefined,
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

/** The 6 siding pillar services that combo pages are built for. */
export const SIDING_PILLARS = [
  'siding-installation',
  'siding-repair',
  'vinyl-siding-installation',
  'vinyl-siding-repair',
  'fiber-cement-siding',
  'siding-replacement',
] as const;

export const COUNTIES = [...new Set(ALL_CITIES.map((c) => normalizeCounty(c.County)))].sort();

export function citiesByCounty(county: string): CityRecord[] {
  return ALL_CITIES.filter((c) => normalizeCounty(c.County) === county);
}
