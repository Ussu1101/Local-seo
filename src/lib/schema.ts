import { SITE, CONTACT, CONTACT_CONFIRMED, HERO_IMAGE } from '../data/site';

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

export function buildGraph(opts: {
  origin: string; // e.g. https://example.com (no trailing slash)
  url: string;    // canonical page url
  title: string;
  description: string;
  faqs: Faq[];
  steps: Step[];
  services: Service[];
  cities: City[];
}) {
  const { origin, url, title, description, faqs, steps, services, cities } = opts;
  const bizId = `${origin}/#business`;
  const siteId = `${origin}/#website`;
  const pageId = `${url}#webpage`;
  const heroUrl = origin + HERO_IMAGE;

  const counties = [...new Set(cities.map((c) => c.County))];

  const business: Record<string, unknown> = {
    '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': bizId,
    name: SITE.name,
    url: origin + '/',
    description,
    image: heroUrl,
    areaServed: [
      ...counties.map((c) => ({ '@type': 'AdministrativeArea', name: `${c} County, Michigan` })),
      ...cities.map((c) => ({ '@type': 'City', name: `${c.City}, MI` })),
    ],
    knowsAbout: [
      'Vinyl siding repair', 'Partial siding replacement', 'Vinyl siding panel matching',
      'Wood rot and sheathing repair', 'Soffit, fascia and J-channel repair',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Vinyl siding repair services in Michigan',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: strip(s.name), description: strip(s.desc), areaServed: 'Southeast Michigan' },
      })),
    },
  };
  // Never publish unconfirmed contact data in structured data.
  if (CONTACT_CONFIRMED) {
    business.telephone = CONTACT.phoneTel;
    business.address = {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.street, addressLocality: CONTACT.city,
      addressRegion: CONTACT.state, postalCode: CONTACT.zip, addressCountry: 'US',
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': siteId, url: origin + '/', name: SITE.name, inLanguage: 'en-US', publisher: { '@id': bizId } },
      business,
      {
        '@type': 'WebPage', '@id': pageId, url, name: title, description, inLanguage: 'en-US',
        isPartOf: { '@id': siteId }, about: { '@id': bizId },
        primaryImageOfPage: { '@type': 'ImageObject', url: heroUrl },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' }],
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`, isPartOf: { '@id': pageId },
        mainEntity: faqs.map((f) => ({
          '@type': 'Question', name: strip(f.q),
          acceptedAnswer: { '@type': 'Answer', text: strip(f.a) },
        })),
      },
      {
        '@type': 'HowTo', '@id': `${url}#howto`,
        name: 'How a vinyl siding repair job runs — 6 steps',
        step: steps.map((s, i) => ({
          '@type': 'HowToStep', position: i + 1, name: strip(s.name), text: strip(s.body),
          url: `${url}#process`,
        })),
      },
    ],
  };
}
