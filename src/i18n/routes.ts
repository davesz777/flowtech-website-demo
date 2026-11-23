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

export const path = (page: PageKey, lang: Lang) => routes[page][lang];
