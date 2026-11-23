/*
  "Events we work on" grid – shared by the About and Services pages.
  Copy word for word from design-reference.
*/
import type { Lang } from '../i18n/routes';

export const eventTypes = {
  hu: {
    eyebrow: 'Akikkel dolgozunk',
    heading: 'Rendezvények, amelyeken dolgozunk',
    lead: 'Egy 30 fős vezetői megbeszéléstől a fesztiválszínpadig ugyanaz a csapat és ugyanaz a hozzáállás.',
    items: [
      { title: 'Vállalati rendezvények', text: 'Gálák, évzárók, termékbemutatók' },
      { title: 'Konferenciák', text: 'Helyszíni, hibrid és online' },
      { title: 'Koncertek és fesztiválok', text: 'Beltéren vagy szabadtéren, a hangról és a képről is gondoskodunk.' },
      { title: 'Kulturális események és egyházi alkalmak', text: 'Előadások, kiállításmegnyitók, szentmisék és istentiszteletek, a helyszínen és élőben közvetítve' },
    ],
    weddings: { title: 'Esküvők', text: 'Szertartás, zenekar és buli hangosítása, élő közvetítés', link: 'Részletek →' },
    more: { title: 'És még sok más', text: 'Díjátadók, sportesemények, iskolai rendezvények, bemutatók.', link: 'Meséld el, mit tervezel →' },
  },
  en: {
    eyebrow: 'Who we work with',
    heading: 'Events we work on',
    lead: 'From a 30-person board meeting to a festival stage, the team and the approach are the same.',
    items: [
      { title: 'Corporate events', text: 'Galas, year-end parties, product launches' },
      { title: 'Conferences', text: 'On-site, hybrid and online' },
      { title: 'Concerts and festivals', text: 'Indoor or outdoor, sound and camera all taken care of.' },
      { title: 'Cultural events and church services', text: 'Performances, exhibition openings, masses and services, on site and streamed live' },
    ],
    weddings: { title: 'Weddings', text: 'Ceremony sound, band and party sound, live streaming', link: 'Details →' },
    more: { title: 'And more', text: 'Award ceremonies, sports events, school events, launches.', link: 'Tell us about yours →' },
  },
} satisfies Record<Lang, unknown>;
