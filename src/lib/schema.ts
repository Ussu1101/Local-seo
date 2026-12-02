import { SITE, CONTACT, CONTACT_CONFIRMED, HERO_IMAGE } from '../data/site';
import { STATES, BUILT_CITY_SLUGS, findAllCity, displayCity } from './cities';

const strip = (h: string) =>
  h
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ').trim();

type Faq = { q: string; a: string };
type Step = { name: string; body: string };
type Service = { name: string; desc: string };
type City = { City: string; County: string };

export interface BreadcrumbItem {
  name: string;
  url?: string;
}

/** Shorten a meta description to ~155 chars at a word boundary (Google truncates longer ones). */
export function shortDesc(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

/** JSON-LD serialiser: escapes `<` as \u003c so a `</script>` can never break out of the tag. */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function buildGraph(opts: {
  origin: string; // e.g. https://example.com (no trailing slash)
  url: string; // canonical page url
  title: string;
  description: string;
  faqs?: Faq[];
  steps?: Step[];
  services?: Service[];
  cities?: City[];
  /** Extra breadcrumb trail after Home, e.g. Services > Vinyl Siding Repair. */
  breadcrumbs?: BreadcrumbItem[];
  /** Single Service node for a service / combo page. */
  service?: { name: string; description: string; url?: string };
  /** Set false on pages that do not show FAQs (no FAQPage then). */
  includeFaq?: boolean;
  /** Set false on pages without the 6-step process (no HowTo then). */
  includeHowTo?: boolean;
}) {
  const {
    origin, url, title, description,
    faqs = [], steps = [], services = [], cities = [],
    breadcrumbs = [], service, includeFaq = true, includeHowTo = true,
  } = opts;
  const bizId = `${origin}/#business`;
  const siteId = `${origin}/#website`;
  const pageId = `${url}#webpage`;
  const heroUrl = origin + HERO_IMAGE;

  /** Site-wide service area: the 9 states + the built city pages ("City, ST").
   *  Rochester Hills has no cities-all.json record of its own — its page is
   *  built from the Rochester record (folded ZIPs), so it maps to that record
   *  and still renders as "Rochester Hills, MI". */
  const builtCityArea = (slug: string): Record<string, unknown> | null => {
    if (slug === 'rochester-hills') {
      const c = findAllCity('rochester');
      return c ? { '@type': 'City', name: `Rochester Hills, ${c.State}` } : null;
    }
    const c = findAllCity(slug);
    return c ? { '@type': 'City', name: `${displayCity(c.City)}, ${c.State}` } : null;
  };
  const areaServed: Record<string, unknown>[] = [
    ...STATES.map((s) => ({ '@type': 'AdministrativeArea', name: s.name })),
    ...BUILT_CITY_SLUGS.map(builtCityArea).filter((c): c is Record<string, unknown> => c !== null),
  ];

  const business: Record<string, unknown> = {
    '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': bizId,
    name: SITE.name,
    url: origin + '/',
    description,
    image: heroUrl,
    areaServed,
    knowsAbout: [
      'Vinyl siding repair', 'Partial siding replacement', 'Vinyl siding panel matching',
      'Wood rot and sheathing repair', 'Soffit, fascia and J-channel repair',
    ],
  };
  if (services.length) {
    business.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Vinyl siding repair services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: strip(s.name), description: strip(s.desc), areaServed },
      })),
    };
  }
  // Never publish unconfirmed contact data in structured data.
  if (CONTACT_CONFIRMED) {
    business.telephone = CONTACT.phoneTel;
    business.address = {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.street, addressLocality: CONTACT.city,
      addressRegion: CONTACT.state, postalCode: CONTACT.zip, addressCountry: 'US',
    };
  }

  const crumbItems: BreadcrumbItem[] = [{ name: 'Home', url: origin + '/' }, ...breadcrumbs];
  const breadcrumbList = {
    '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
    itemListElement: crumbItems.map((b, i) => ({
      '@type': 'ListItem', position: i + 1, name: b.name, ...(b.url ? { item: b.url } : {}),
    })),
  };

  const graph: Record<string, unknown>[] = [
    { '@type': 'WebSite', '@id': siteId, url: origin + '/', name: SITE.name, inLanguage: 'en-US', publisher: { '@id': bizId } },
    business,
    {
      '@type': 'WebPage', '@id': pageId, url, name: title, description, inLanguage: 'en-US',
      isPartOf: { '@id': siteId }, about: { '@id': bizId },
      primaryImageOfPage: { '@type': 'ImageObject', url: heroUrl },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    breadcrumbList,
  ];

  if (service) {
    graph.push({
      '@type': 'Service', '@id': `${url}#service`,
      name: strip(service.name), description: strip(service.description),
      url: service.url ?? url,
      provider: { '@id': bizId },
      areaServed,
    });
  }

  // FAQPage ONLY where the page visibly shows those FAQs. No Review /
  // AggregateRating anywhere: the reviews on the homepage are placeholders.
  if (includeFaq && faqs.length) {
    graph.push({
      '@type': 'FAQPage', '@id': `${url}#faq`, isPartOf: { '@id': pageId },
      mainEntity: faqs.map((f) => ({
        '@type': 'Question', name: strip(f.q),
        acceptedAnswer: { '@type': 'Answer', text: strip(f.a) },
      })),
    });
  }

  if (includeHowTo && steps.length) {
    graph.push({
      '@type': 'HowTo', '@id': `${url}#howto`,
      name: 'How a vinyl siding repair job runs — 6 steps',
      step: steps.map((s, i) => ({
        '@type': 'HowToStep', position: i + 1, name: strip(s.name), text: strip(s.body),
        url: `${url}#process`,
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
