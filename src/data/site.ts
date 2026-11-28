/**
 * Single place for everything that must change at launch.
 * Nothing here is invented: phone/address are the "working details" already on the
 * homepage. Flip CONTACT_CONFIRMED to true ONLY when the real number/address are final;
 * until then they are kept OUT of structured data (schema.org) on purpose.
 */
export const SITE = {
  name: 'Vinyl Siding Repair & Partial Replacement — Michigan',
  shortName: 'Michigan Vinyl Siding Repair',
  locale: 'en_US',
  region: 'MI',
};

export const CONTACT = {
  phoneDisplay: '(888) 555-0147',
  phoneTel: '+18885550147',
  address: '12480 Hall Road, Suite 210, Sterling Heights, MI 48313',
  street: '12480 Hall Road, Suite 210',
  city: 'Sterling Heights',
  state: 'MI',
  zip: '48313',
};

/** false = phone/address never appear in JSON-LD. Set true when confirmed & verifiable. */
export const CONTACT_CONFIRMED = false;

/**
 * Combo pages (/service-areas/<city>/<service>/) are built ONLY for the
 * first 10 cities x the 6 siding pillar services (60 pages max). The
 * remaining 100 cities are data-ready in cities.json, not built, to avoid
 * thin pages. Set false to stop building combo pages entirely.
 */
export const COMBO_PAGES_ENABLED = true;

export const HERO_IMAGE = '/images/vinyl_siding_repair.webp';
export const HERO_ALT =
  'Two-story Michigan home with clean, straight beige vinyl siding — the finish a repair should match';

/** Phrases already used on the page (headings, FAQ, services) — no invented terms. */
export const KEYWORDS = [
  'vinyl siding repair Michigan',
  'vinyl siding partial replacement Michigan',
  'cracked vinyl siding repair',
  'warped vinyl siding repair',
  'loose vinyl siding panels',
  'vinyl siding panel matching',
  'discontinued vinyl siding profile',
  'faded vinyl siding match',
  'wood rot behind vinyl siding',
  'sheathing repair',
  'soffit and fascia repair',
  'J-channel repair',
  'corner post repair',
  'HOA siding violation repair',
  'pre-sale inspection siding repair',
  'vinyl siding repair cost Michigan',
  'Oakland County vinyl siding repair',
  'Macomb County vinyl siding repair',
  'Washtenaw County vinyl siding repair',
  'Wayne County vinyl siding repair',
  'Livingston County vinyl siding repair',
  'Monroe County vinyl siding repair',
  'Lenawee County vinyl siding repair',
].join(', ');

/** One owner-supplied photo per first-wave city page. Rotation uses only the
 * 11 user photos + 2 crops — never stock or generated images. The peeling
 * painted-wood header photo is NOT used on city pages; it stays only as the
 * honest fallback on service pages that have no real photo of their own. */
export const CITY_PHOTOS: Record<string, { src: string; alt: string; width: number; height: number }> = {
  'sterling-heights': { src: '/images/vinyl_siding_repair.webp', alt: 'Two-story Michigan home with clean, straight beige vinyl siding after repair', width: 1919, height: 1025 },
  'warren': { src: '/images/siding_repair.webp', alt: 'Small holes in a beige vinyl siding panel beside a corner post', width: 1919, height: 1017 },
  'troy': { src: '/images/vinyl_fixes.webp', alt: 'Hands locking a new vinyl siding panel into place, sheathing exposed behind it', width: 1919, height: 1041 },
  'livonia': { src: '/images/vinyl_replace.webp', alt: 'Worker installing a vinyl panel over an exposed wall with foam board and sheathing visible', width: 1916, height: 1038 },
  'novi': { src: '/images/sidings_replace.webp', alt: 'Worker on a scaffold holding a long white vinyl siding panel, house wrap visible behind', width: 1919, height: 1041 },
  'ann-arbor': { src: '/images/vinyl_cleaning.webp', alt: 'Worker fastening vinyl trim beside a window with a drill driver', width: 1919, height: 1041 },
  'clinton-township': { src: '/images/siding_services.webp', alt: 'Putty knife smoothing filler over a small repair on a vinyl siding panel', width: 1919, height: 1022 },
  'royal-oak': { src: '/images/vinyl_siding.webp', alt: 'Vinyl siding being washed with a brush and soap during a repair job', width: 1919, height: 859 },
  'rochester-hills': { src: '/images/matching.webp', alt: 'Vinyl siding panels and profiles standing on a store rack, ready for profile and color matching', width: 1919, height: 650 },
  'st-clair-shores': { src: '/images/wash.webp', alt: 'Vinyl siding being pressure washed, water spraying across the panels to wash off grime', width: 1919, height: 801 },
};
