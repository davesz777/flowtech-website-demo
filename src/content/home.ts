/*
  Home page copy – word for word from design-reference/{hu,en}/home.html.
  Strings may contain <em> for the italic FLOW.
*/
import type { Lang } from '../i18n/routes';

export const home = {
  hu: {
    title: 'Flowtech főoldal',
    description:
      'Élő közvetítés, rendezvénytechnika és videógyártás Budapesten. Az első promóvideótól az aftermovie-ig: egy csapat, egy FLOW.',
    heroPlaceholder: '[Teljes szélességű showreel videó vagy fotó<br>némítva, ismétlődve, valódi eseményekről]',
    heroLead: 'Az első promóvideótól az élő közvetítésen és a rendezvénytechnikán át az aftermovie-ig.<br /><span class="nowrap">Egy csapat, egy <em>FLOW</em>.</span>',
    timelineHeading: 'Egy esemény. Egy csapat. Az elejétől a végéig.',
    steps: [
      { label: '01 · Előtte', title: 'Promó', text: 'Beharangozó videók, meghívók és közösségimédia-tartalmak, hogy már az esemény előtt beszéljenek róla.' },
      { label: '02 · Alatta', title: 'Élő esemény', text: 'Hangtechnika, kamerák, vetítés és többkamerás élő közvetítés online streamre, helyszíni kijelzőkre vagy akár LED-falra.' },
      { label: '03 · Utána', title: 'Utókommunikáció', text: 'Aftermovie, highlight videók, interjúk és a teljes felvétel, hogy az esemény tovább éljen.' },
    ],
    servicesHeading: 'Szolgáltatások',
    services: [
      { id: 'live-streaming', title: 'Élő közvetítés', text: 'Többkamerás élő képkeverés LED-falra, kijelzőkre, valamint YouTube-ra, Facebookra vagy saját platformra. Grafika, feliratok, felvétel.' },
      { id: 'event-av', title: 'Rendezvénytechnika', text: 'Hangosítás és hangmérnöki munka, kameramunka, prezentáció- és videóvetítés, konferencia- és meetingtechnika.' },
      { id: 'video-production', title: 'Videógyártás', text: 'Promóvideók, interjúk, hangulat- és márkafilmek, aftermovie-k – az első ötlettől a kész vágásig.' },
    ],
    details: 'Részletek →',
    clientsLabel: 'Ügyfeleink',
    trustedBy: 'Akik már ránk bízták',
    logoPlaceholder: (n: number) => `[Ügyfél logó ${n}]`,
  },
  en: {
    title: 'Flowtech home',
    description:
      'Live streaming, event AV and video production in Budapest. From the first promo video to the aftermovie: one team, one FLOW.',
    heroPlaceholder: '[Full-width showreel video or photo<br>muted, looping, real event footage]',
    heroLead: 'From the first promotional video through live streaming and event technology to the aftermovie. One team, one <em>FLOW</em>.',
    timelineHeading: 'One event. One team. From beginning to end.',
    steps: [
      { label: '01 · Before', title: 'Promo', text: 'Teaser videos, invitations and social media content, so people are talking about your event before it starts.' },
      { label: '02 · During', title: 'Live event', text: 'Sound equipment, cameras, projection, and multi-camera live streaming to online streams, on-site screens, or even LED walls.' },
      { label: '03 · After', title: 'Post-event communication', text: 'Aftermovies, highlight videos, interviews and the full recording, so your event lives on.' },
    ],
    servicesHeading: 'Services',
    services: [
      { id: 'live-streaming', title: 'Live streaming', text: 'Multi-camera live mixing to LED walls, screens and YouTube, Facebook or your own platform. Graphics, titles, recording.' },
      { id: 'event-av', title: 'Event AV', text: 'Sound and sound engineering, camera work, presentation and video projection, conference and meeting technology.' },
      { id: 'video-production', title: 'Video production', text: 'Promo videos, interviews, mood and brand films, aftermovies – from the first idea to the final cut.' },
    ],
    details: 'Details →',
    clientsLabel: 'Clients we have worked with',
    trustedBy: 'Trusted by',
    logoPlaceholder: (n: number) => `[Client logo ${n}]`,
  },
} satisfies Record<Lang, unknown>;
