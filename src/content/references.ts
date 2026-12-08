/*
  References page copy – word for word from design-reference/{hu,en}/references.html.

  ▶ ADDING A PROJECT
  Copy one block in `projects` below, paste it where you want it in the grid,
  and fill it in:
    image – put the photo in public/media/references/ and write its path,
            e.g. '/media/references/szentmise.jpg' (null = grey placeholder box)
    url   – a link to the video or article, e.g. 'https://youtu.be/…'
            (null = the card is not clickable)
    hu/en – the small grey line above the name (client · type) and the project name
*/
import type { Lang } from '../i18n/routes';

export interface Project {
  image: string | null;
  url: string | null;
  hu: { meta: string; name: string };
  en: { meta: string; name: string };
}

/** The big card at the top of the page. */
export const featured = {
  image: null as string | null, // e.g. '/media/references/peregnek-a-szemek.jpg'
  url: null as string | null, // link to the video
  hu: {
    meta: 'Hagyományok Háza · Koncert · Élő közvetítés · Rendezvénytechnika',
    name: 'Peregnek a szemek',
    text: 'Koncert a Hagyományok Házában. 9 kamerás közvetítés fix és mozgó kamerákkal, élőben vágva. Háttérvizuál, bejátszók és élő kép a kivetítőre.',
  },
  en: {
    meta: 'Hagyományok Háza · Concert · Live streaming · Event AV',
    name: 'Peregnek a szemek',
    text: 'A concert at the Hagyományok Háza (House of Hungarian Heritage). A 9-camera live broadcast with fixed and moving cameras, mixed live, plus background visuals, video playback and the live picture on the projection screen.',
  },
};

/** The project grid. Order here = order on the page. */
export const projects: Project[] = [
  {
    image: '/media/references/reference02.jpg',
    url: null,
    hu: { meta: '[Ügyfél] · Hangosítás', name: 'Szalagavató' },
    en: { meta: '[Client] · Sound', name: 'Graduation ball' },
  },
  {
    image: '/media/references/reference03.jpg',
    url: null,
    hu: { meta: '[Ügyfél] · Konferencia · Rendezvénytechnika', name: '[Projekt neve]' },
    en: { meta: '[Client] · Conference · Event AV', name: '[Project name]' },
  },
  {
    image: '/media/references/reference04.jpg',
    url: null,
    hu: { meta: 'Bethesda · Közvetítés', name: 'Online szakmai előadás' },
    en: { meta: 'Bethesda · Live streaming', name: 'Online professional lecture' },
  },
  {
    image: '/media/references/reference05.jpg',
    url: null,
    hu: { meta: '[Templom] · Közvetítés · Hangosítás', name: 'Szentmise' },
    en: { meta: '[Church] · Live streaming · Sound', name: 'Holy Mass' },
  },
  {
    image: '/media/references/reference06.jpg',
    url: null,
    hu: { meta: '[Ügyfél] · Rendezvénytechnika', name: 'Konferencia' },
    en: { meta: '[Client] · Event AV', name: 'Conference' },
  },
  {
    image: '/media/references/reference07.jpg',
    url: null,
    hu: { meta: '[Ügyfél] · Hangosítás', name: 'Kültéri koncert' },
    en: { meta: '[Client] · Sound', name: 'Outdoor concert' },
  },
];

/** Client quote on the light band at the bottom. */
export const quote = {
  hu: { text: '[Rövid idézet egy valódi ügyféltől a közös munkáról.]', name: '[Név]', role: '[Beosztás, cég]' },
  en: { text: '[A short quote from a real client about working with Flowtech.]', name: '[Name]', role: '[Role, company]' },
};

/** Page texts. */
export const referencesPage: Record<
  Lang,
  {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: string;
    featuredBadge: string;
    featuredMedia: string;
    watch: string;
    projectPhoto: string;
    projectsLabel: string;
  }
> = {
  hu: {
    title: 'Flowtech referenciák',
    description:
      'Válogatás a Flowtech élő közvetítéseiből, rendezvénytechnikai munkáiból és videóiból. Koncertek, konferenciák, szentmisék és promóvideók Budapesten és vidéken.',
    eyebrow: 'Referenciák',
    heading: 'Események, amelyeknek részesei voltunk.',
    lead: 'Válogatás élő közvetítéseinkből, rendezvénytechnikai munkáinkból és videóinkból.',
    featuredBadge: 'Kiemelt',
    featuredMedia: '[Videó vagy fotó a projektből]',
    watch: 'Videó megtekintése →',
    projectPhoto: '[Projektfotó]',
    projectsLabel: 'További projektek',
  },
  en: {
    title: 'Flowtech references',
    description:
      'A selection of Flowtech live streams, event technology and video productions: concerts, conferences, church services and promo videos in Budapest and beyond.',
    eyebrow: 'References',
    heading: "Events we've been part of.",
    lead: 'A selection of our live streams, event technology and video productions.',
    featuredBadge: 'Featured',
    featuredMedia: '[Video or photo from the project]',
    watch: 'Watch the video →',
    projectPhoto: '[Project photo]',
    projectsLabel: 'More projects',
  },
};
