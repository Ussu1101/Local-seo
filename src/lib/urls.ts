/** Central URL helpers (savvity-style routing, adapted for this site). */
export const serviceUrl = (slug: string) => `/services/${slug}/`;
export const servicesUrl = '/services/';
export const areasUrl = '/service-areas/';
export const cityUrl = (citySlug: string) => `/service-areas/${citySlug}/`;
export const stateUrl = (stateSlug: string) => `/service-areas/${stateSlug}/`;
export const comboUrl = (citySlug: string, serviceSlug: string) =>
  `/service-areas/${citySlug}/${serviceSlug}/`;
export const aboutUrl = '/about/';
export const contactUrl = '/contact/';
export const privacyUrl = '/privacy-policy/';
export const blogUrl = (slug: string) => `/blog/${slug}/`;
export const blogIndexUrl = '/blog/';
