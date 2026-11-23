/*
  Short interface texts (menu, buttons, footer) in both languages.
  Copy is word for word from design-reference/.
*/
import type { Lang } from './routes';

export const ui = {
  hu: {
    nav: {
      home: 'Főoldal',
      about: 'Rólunk',
      services: 'Szolgáltatások',
      references: 'Referenciák',
      contact: 'Kapcsolat',
    },
    mainMenu: 'Főmenü',
    menuOpen: 'Menü megnyitása',
    menuClose: 'Menü bezárása',
    menu: 'Menü',
    languageSwitch: 'Nyelv',
    requestQuote: 'Ajánlatkérés',
    homeLink: 'Flowtech főoldal',
    footerCta: 'Mesélj az eseményedről',
    privacy: 'Adatvédelmi tájékoztató',
    legal: 'Impresszum',
    skipToContent: 'Ugrás a tartalomra',
    newTab: '(új lapon nyílik meg)',
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About us',
      services: 'Services',
      references: 'References',
      contact: 'Contact',
    },
    mainMenu: 'Main menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    menu: 'Menu',
    languageSwitch: 'Language',
    requestQuote: 'Request a quote',
    homeLink: 'Flowtech home',
    footerCta: 'Tell us about your event',
    privacy: 'Privacy Policy',
    legal: 'Legal Notice',
    skipToContent: 'Skip to content',
    newTab: '(opens in a new tab)',
  },
} as const satisfies Record<Lang, unknown>;

export const t = (lang: Lang) => ui[lang];
