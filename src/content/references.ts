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
            (\n in a name starts a new line)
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
  // a silent looping clip; if video is null, the photo (image) is shown instead
  video: '/media/video/showreel-720.mp4' as string | null,
  poster: '/media/video/showreel-poster.jpg' as string | null,
  image: null as string | null,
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
    hu: { meta: 'Hangosítás', name: 'Szalagavatók' },
    en: { meta: 'Sound', name: 'Graduation balls' },
  },
  {
    image: '/media/references/reference03.jpg',
    url: null,
    hu: { meta: 'Hangosítás', name: 'Színházi előadások' },
    en: { meta: 'Sound', name: 'Theatre performances' },
  },
  {
    image: '/media/references/reference04.jpg',
    url: null,
    hu: { meta: 'Bethesda · Közvetítés', name: 'Online szakmai előadások' },
    en: { meta: 'Bethesda · Live streaming', name: 'Online professional lectures' },
  },
  {
    image: '/media/references/reference05.jpg',
    url: null,
    hu: { meta: 'Közvetítés · Hangosítás', name: 'Szentmisék\nSzent István Bazilika' },
    en: { meta: 'Live streaming · Sound', name: 'Holy Masses\nSt Stephen’s Basilica' },
  },
  {
    image: '/media/references/reference06.jpg',
    url: null,
    hu: { meta: 'Rendezvénytechnika', name: 'Konferenciák' },
    en: { meta: 'Event AV', name: 'Conferences' },
  },
  {
    image: '/media/references/reference07.jpg',
    url: null,
    hu: { meta: 'Hangosítás', name: 'Kültéri koncertek' },
    en: { meta: 'Sound', name: 'Outdoor concerts' },
  },
];

/** Client quote on the light band at the bottom. Each line in `text` is one paragraph. */
export const quote = {
  hu: {
    text: [
      'Az előzetes egyeztetések során rendkívül alaposak és türelmesek, aminek köszönhetően a rendezvény napján minden gördülékenyen zajlik. Hozzáállásuk profi, szakmailag maximálisan felkészültek, és az egész csapat nagyon segítőkész, megnyugtató a jelenlétük.',
      'Bátran ajánlom őket azoknak is, akik nem mozognak otthonosan a technika világában, személyes tapasztalatból tudom, hogy nyitottan és figyelmesen állnak a kevésbé hozzáértő partnerekhez is.',
    ],
    name: 'Kriszti',
    role: '3in1',
  },
  en: {
    text: [
      'During the preliminary consultations, they are extremely thorough and patient, which ensures that everything runs smoothly on the day of the event. Their approach is professional; they are perfectly prepared from a technical standpoint, and the entire team is very helpful – their presence is reassuring.',
      'I highly recommend them even to those who aren’t comfortable with technology; I know from personal experience that they are open-minded and attentive even toward partners who are less tech-savvy.',
    ],
    name: 'Kriszti',
    role: '3in1',
  },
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
    projectPhoto: '[Project photo]',
    projectsLabel: 'More projects',
  },
};
