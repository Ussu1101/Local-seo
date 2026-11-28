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

/** true = small "placeholder" labels above sample testimonials / case studies. Set false once replaced with verified ones. */
export const SHOW_PLACEHOLDER_LABELS = true;

/**
 * Form integration — see README "Forms".
 * FORM_ENDPOINT = '' means NOT CONNECTED: the estimate form shows a
 * "form not yet connected — call (888) 555-0147" fallback and never fakes a
 * success. Set it to a real endpoint (e.g. a Netlify Forms action URL or a
 * Formspree endpoint) to enable real submissions. FORM_PROVIDER is a label
 * for docs only ('none' | 'netlify' | 'formspree' | 'webhook').
 */
export const FORM_ENDPOINT = '';
export const FORM_PROVIDER = 'none' as const;

/**
 * Combo pages (/service-areas/<city>/<service>/) are built ONLY for the
 * first 10 cities x the 6 siding pillar services (60 pages max). The
 * remaining 100 cities are data-ready in cities.json, not built, to avoid
 * thin pages. Set false to stop building combo pages entirely.
 */
export const COMBO_PAGES_ENABLED = true;

export const HERO_IMAGE = '/images/Vinyl_repair_services__Header.webp';
export const HERO_ALT =
  'House gable with damaged, peeling siding and a round window — the kind of exterior damage Michigan homeowners call about';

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
