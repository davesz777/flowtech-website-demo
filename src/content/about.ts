/*
  About page copy – word for word from design-reference/{hu,en}/about.html.
*/
import type { Lang } from '../i18n/routes';

export const about = {
  hu: {
    title: 'Flowtech rólunk',
    description:
      'Rendezvény-, hang- és videótechnikai produkciós csapat Budapesten, több mint 10 éve együtt. Élő közvetítés, rendezvénytechnika és videógyártás egy kézben.',
    eyebrow: 'Rólunk',
    heading: 'Az eseményed, egy kézben.',
    lead: 'Teljes körű hang- és videótechnikai szolgáltatás.',
    photo: '[Csapatfotó egy valódi eseményen]',
    body: [
      'A Flowtech egy rendezvény-, hang- és videótechnikai produkciós csapat. Több mint 10 éve dolgozunk együtt, és számtalan rendezvény és videós produktum van a hátunk mögött. Nemcsak szeretjük, amit csinálunk, hanem jó barátok is vagyunk, ami sokat segít abban, hogy hatékonyan kommunikáljunk egymással, az ügyfeleinkkel és a rendezvényszervezőkkel.',
      'Széles eszközparkunknak és partnerhálózatunknak köszönhetően minden rendezvénytechnikai és ügyféligényt ki tudunk szolgálni.',
    ],
    workflowEyebrow: 'Munkafolyamat',
    workflowHeading: 'Így dolgozunk együtt',
    steps: [
      { title: 'Kapcsolatfelvétel', text: 'Átbeszéljük az esemény részleteit, és azt, hogy mire van szükségetek tőlünk.' },
      { title: 'Promóciós videók', text: 'Opcionális előzetes kommunikáció és promóciós tartalom az eseményhez.' },
      { title: 'Élő esemény', text: 'Hangtechnika, kamerák, vetítés és többkamerás élő közvetítés online streamre, helyszíni kijelzőkre vagy akár LED-falra.' },
      { title: 'Utómunka', text: 'A felvétel, a videóanyagok és a tervezett utókommunikációs anyagok vágása.' },
    ],
  },
  en: {
    title: 'About Flowtech',
    description:
      'An event, audio and video technology production team in Budapest, working together for more than 10 years. Live streaming, event AV and video production in one place.',
    eyebrow: 'About us',
    heading: 'Your event, all in one place.',
    lead: 'Complete audio and video technology services.',
    photo: '[Team photo at a real event]',
    body: [
      'Flowtech is an event, audio, and video technology production team. We started working together more than 10 years ago, and have countless events and video productions behind us. We not only love what we do, but we are also good friends, which helps us communicate effectively with each other, our clients, and event organizers.',
      'Thanks to our extensive equipment inventory and network of partners, we can meet all event technology and client requirements.',
    ],
    workflowEyebrow: 'Our workflow',
    workflowHeading: 'How we work with you',
    steps: [
      { title: 'Initial contact', text: 'We discuss the details of your event and what you need from us.' },
      { title: 'Promotional videos', text: 'Optional pre-event communication and promotional content for your event.' },
      { title: 'Live event', text: 'Sound equipment, cameras, projection, and multi-camera live streaming to online streams, on-site screens, or even LED walls.' },
      { title: 'Post-production', text: 'Editing the recording, video footage, and planned post-event communication materials.' },
    ],
  },
} satisfies Record<Lang, unknown>;
