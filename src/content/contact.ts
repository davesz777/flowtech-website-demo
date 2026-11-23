/*
  Contact page copy – word for word from design-reference/{hu,en}/contact-*.html,
  with the approved HU change "Meséld el az eseményed." → "Mesélj az eseményedről." (CLAUDE.md).
*/
import type { Lang } from '../i18n/routes';

export type ServiceId = 'live-streaming' | 'event-av' | 'video-production';

const hu = {
  title: 'Flowtech kapcsolat',
  description:
    'Ajánlatkérés élő közvetítésre, rendezvénytechnikára és videógyártásra. Írd le pár szóban az eseményed, vagy add meg a technikai igényeket, és egy munkanapon belül válaszolunk.',
  eyebrow: 'Kapcsolat',
  heading: 'Tervezzük meg együtt az eseményed.',
  location: 'Budapest – de bárhol dolgozunk',
  switchLabel: 'Ajánlatkérés típusa',
  general: { title: 'Általános ajánlatkérés', text: 'Írd le pár szóban, a részleteket közösen kidolgozzuk' },
  detailed: { title: 'Részletes ajánlatkérés', text: 'Add meg szolgáltatásonként a technikai igényeket' },

  // shared fields
  name: 'Név',
  namePh: 'Kovács Anna',
  email: 'E-mail',
  emailPh: 'anna@pelda.hu',
  company: 'Cég',
  companyPh: 'Példa Kft.',
  phone: 'Telefon',
  phonePh: '+36 30 123 4567',
  date: 'Dátum',
  locationField: 'Helyszín',
  locationPh: 'Budapest, Bálna',

  details: { title: 'Az adataid', text: 'Hogy tudjuk, kinek válaszoljunk.' },

  // general form
  generalEvent: {
    title: 'Mesélj az eseményedről.',
    text: 'Időpont, helyszín és az elképzeléseid. Egy vázlatos ötlet is elég.',
  },
  generalLocation: 'Helyszín',
  message: 'Az esemény és az igényeid',
  messagePh:
    'Kétnapos konferencia kb. 300 vendéggel. Szeretnénk az előadásokat YouTube-on közvetíteni, egy nagy kijelzőt a színpadra és egy rövid aftermovie-t.',
  sendGeneral: 'Ajánlatkérés küldése',

  // detailed form
  event: { title: 'Az esemény', text: 'Az alapok: mi, mikor és hol.' },
  eventType: 'Az esemény típusa',
  eventTypes: [
    'Vállalati rendezvény',
    'Konferencia',
    'Koncert',
    'Fesztivál',
    'Kulturális esemény',
    'Szentmise vagy istentisztelet',
    'Esküvő',
    'Egyéb',
  ],
  detailedLocation: 'Helyszín',
  inOut: 'Beltér vagy kültér',
  inOutOptions: ['Beltér', 'Kültér', 'Mindkettő'],
  duration: 'Időtartam',
  durationPh: '1 nap, 9:00–17:00',

  services: { title: 'Szolgáltatások', text: 'Válassz egyet vagy többet. Az alábbi kérdések ehhez igazodnak.' },
  serviceNames: {
    'live-streaming': 'Élő közvetítés',
    'event-av': 'Rendezvénytechnika',
    'video-production': 'Videógyártás',
  } as Record<ServiceId, string>,
  selected: 'Kiválasztva',
  notSelected: 'Nincs kiválasztva',

  tech: { title: 'Technikai részletek', text: 'Válaszolj arra, amit tudsz. A többire mi teszünk javaslatot.' },
  noService: 'Válassz fent legalább egy szolgáltatást, és itt megjelennek a hozzá tartozó kérdések.',
  live: {
    cameras: 'Kamerák száma',
    camerasOptions: ['Még nem tudom', '1', '2', '3', '4', '5 vagy több'],
    internet: 'Internet a helyszínen',
    internetOptions: ['Nem tudom', 'Van vezetékes kapcsolat', 'Csak Wi-Fi', 'Nincs internet'],
    cameraTypes: 'Kameratípusok',
    cameraTypesOptions: ['Fix kamerák', 'Mozgó vagy kézi kamerák'],
    where: 'Hol jelenjen meg?',
    whereOptions: ['YouTube', 'Facebook', 'Privát link vagy saját platform', 'Helyszíni kijelzők vagy LED-fal'],
    streamOrRec: 'Közvetítés vagy felvétel?',
    streamOrRecOptions: ['Élő közvetítés és felvétel', 'Csak élő közvetítés', 'Csak felvétel'],
    graphics: 'Grafika',
    graphicsOptions: ['Logók és névinzertek', 'Diák beillesztése a közvetítésbe'],
  },
  av: {
    rooms: 'Termek vagy színpadok száma',
    displays: 'Kijelzők',
    displaysOptions: ['TV-k', 'Vetítés', 'LED-falak'],
    also: 'Emellett szükséges',
    alsoOptions: ['Prezentáció lejátszása', 'Vizuálok és háttérgrafika', 'Hibrid meeting bekötése'],
  },
  video: {
    types: 'Videótípusok',
    typesOptions: [
      'Promó vagy beharangozó',
      'Interjúk',
      'Hangulat- vagy márkafilm',
      'Aftermovie vagy highlight',
      'Rövid, álló klipek közösségi médiára',
    ],
    count: 'Videók száma',
    length: 'Kívánt hossz',
    lengthOptions: ['Még nem tudom', '1 percnél rövidebb', '1–3 perc', '3–10 perc', 'Hosszabb'],
    deadline: 'Határidő',
    example: 'Egy videó, ami tetszik (link)',
  },

  more: { title: 'Mesélj az eseményedről.', text: 'Program, színpadméret, egyedi kérések: bármi, ami segít.' },
  anythingElse: 'Van még valami, amit tudnunk kell?',
  anythingElsePh: 'Program, színpadméret, időzítés, egyedi kérések',
  sendDetailed: 'Részletes ajánlatkérés küldése',

  // consent + footer note
  consentBefore: 'Hozzájárulok, hogy a Flowtech ezeket az adatokat az ajánlatkérésem megválaszolására használja az ',
  consentLink: 'Adatvédelmi tájékoztatóban',
  consentAfter: ' leírtak szerint.',
  replyNote: 'Egy munkanapon belül válaszolunk. Nagyobb rendezvényeknél az ajánlat előtt megnézzük a helyszínt.',

  // sending states (not in the design)
  honeypot: 'Ezt a mezőt hagyd üresen',
  sending: 'Küldés…',
  sent: 'Köszönjük! Megkaptuk az üzeneted, egy munkanapon belül válaszolunk.',
  error: 'Valami hiba történt, az üzenet nem ment el. Próbáld újra, vagy írj nekünk e-mailt:',
  notConnected: 'Az űrlap küldése még nincs beállítva. Addig írj nekünk e-mailt:',
};

const en: typeof hu = {
  title: 'Contact Flowtech',
  description:
    'Request a quote for live streaming, event AV and video production in Budapest. Tell us about your event in a few words or specify the technical needs, and we reply within one working day.',
  eyebrow: 'Contact',
  heading: "Let's plan your event.",
  location: 'Budapest, working anywhere',
  switchLabel: 'Request type',
  general: { title: 'General request', text: "Tell us in a few words, we'll work out the details together" },
  detailed: { title: 'Detailed request', text: 'Specify the technical needs for each service' },

  name: 'Name',
  namePh: 'Anna Kovács',
  email: 'Email',
  emailPh: 'anna@example.com',
  company: 'Company',
  companyPh: 'Example Ltd.',
  phone: 'Phone',
  phonePh: '+36 30 123 4567',
  date: 'Date',
  locationField: 'Location',
  locationPh: 'Budapest, Bálna',

  details: { title: 'Your details', text: 'So we know who to reply to.' },

  generalEvent: {
    title: 'Tell us about your event.',
    text: 'Dates, place and what you have in mind. Rough ideas are fine.',
  },
  generalLocation: 'Location',
  message: 'Your event and what you need',
  messagePh:
    "A two-day conference for about 300 guests. We'd like the talks streamed on YouTube, a big screen on stage and a short aftermovie.",
  sendGeneral: 'Send request',

  event: { title: 'Your event', text: 'The basics: what, when and where.' },
  eventType: 'Type of event',
  eventTypes: [
    'Corporate event',
    'Conference',
    'Concert',
    'Festival',
    'Cultural event',
    'Church service or mass',
    'Wedding',
    'Other',
  ],
  detailedLocation: 'Location or venue',
  inOut: 'Indoor or outdoor',
  inOutOptions: ['Indoor', 'Outdoor', 'Both'],
  duration: 'Duration',
  durationPh: '1 day, 9:00–17:00',

  services: { title: 'Services', text: 'Select one or more. The questions below follow your choice.' },
  serviceNames: {
    'live-streaming': 'Live streaming',
    'event-av': 'Event AV',
    'video-production': 'Video production',
  },
  selected: 'Selected',
  notSelected: 'Not selected',

  tech: { title: 'Technical details', text: 'Answer what you know. Leave the rest for us to suggest.' },
  noService: 'Select at least one service above and its questions will appear here.',
  live: {
    cameras: 'Number of cameras',
    camerasOptions: ['Not sure yet', '1', '2', '3', '4', '5 or more'],
    internet: 'Internet at the venue',
    internetOptions: ["I don't know", 'Wired connection available', 'Wi-Fi only', 'No internet'],
    cameraTypes: 'Camera types',
    cameraTypesOptions: ['Fixed cameras', 'Moving or handheld cameras'],
    where: 'Where should it be shown?',
    whereOptions: ['YouTube', 'Facebook', 'Private link or own platform', 'On-site screens or LED wall'],
    streamOrRec: 'Stream or recording?',
    streamOrRecOptions: ['Live stream and recording', 'Live stream only', 'Recording only'],
    graphics: 'Graphics',
    graphicsOptions: ['Logos and name straps', 'Slides inserted into the stream'],
  },
  av: {
    rooms: 'Number of rooms or stages',
    displays: 'Displays',
    displaysOptions: ['TV screens', 'Projection', 'LED walls'],
    also: 'Also needed',
    alsoOptions: ['Presentation playback', 'Visuals and background graphics', 'Hybrid meeting connection'],
  },
  video: {
    types: 'Types of video',
    typesOptions: [
      'Promo or teaser',
      'Interviews',
      'Mood or brand film',
      'Aftermovie or highlights',
      'Short vertical clips for social media',
    ],
    count: 'Number of videos',
    length: 'Preferred length',
    lengthOptions: ['Not sure yet', 'Under 1 minute', '1–3 minutes', '3–10 minutes', 'Longer'],
    deadline: 'Deadline',
    example: 'A video you like (link)',
  },

  more: { title: 'Tell us about your event.', text: 'Schedule, stage size, special requests: anything that helps.' },
  anythingElse: 'Anything else we should know?',
  anythingElsePh: 'Programme, stage size, timing, special requests',
  sendDetailed: 'Send detailed request',

  consentBefore: 'I agree that Flowtech may use these details to reply to my request, as described in the ',
  consentLink: 'Privacy Policy',
  consentAfter: '.',
  replyNote: 'We reply within one working day. For larger events we visit the venue before the quote.',

  honeypot: 'Leave this field empty',
  sending: 'Sending…',
  sent: "Thank you! We've received your message and will reply within one working day.",
  error: "Something went wrong and the message wasn't sent. Please try again or email us:",
  notConnected: "Form sending isn't set up yet. Until then, please email us:",
};

export const contact: Record<Lang, typeof hu> = { hu, en };
