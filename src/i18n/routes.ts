/*
  Route map: every page has a Hungarian and an English address.
  The HU/EN switch and the hreflang tags use this list to find a page's twin.
*/
export type Lang = 'hu' | 'en';

export const routes = {
  home: { hu: '/', en: '/en/' },
  about: { hu: '/rolunk/', en: '/en/about/' },
  services: { hu: '/szolgaltatasok/', en: '/en/services/' },
  references: { hu: '/referenciak/', en: '/en/references/' },
  contact: { hu: '/kapcsolat/', en: '/en/contact/' },
  privacy: { hu: '/adatvedelem/', en: '/en/privacy/' },
  legal: { hu: '/impresszum/', en: '/en/legal-notice/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof routes;

// When the site lives in a sub-folder (e.g. the GitHub Pages demo at
// /flowtech-demo/), every address gets that folder in front. Locally it's just "/".
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const withBase = (p: string) => (p.startsWith('/') ? base + p : p);

export const path = (page: PageKey, lang: Lang) => withBase(routes[page][lang]);
