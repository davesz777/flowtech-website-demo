/*
  Services page copy – word for word from design-reference/{hu,en}/services.html.
*/
import type { Lang } from '../i18n/routes';

type Feature = { title: string; text: string };
type Block = {
  id: 'live-streaming' | 'event-av' | 'video-production';
  label: string;
  heading: string;
  text: string;
  media: string;
  features: Feature[];
  book: string;
  note?: string;
};

type ServicesCopy = {
  title: string;
  description: string;
  heroMedia: string;
  eyebrow: string;
  heading: string;
  lead: string;
  quickLinksLabel: string;
  quickLinks: { id: Block['id']; label: string }[];
  detailsAndPackages: string;
  blocks: Block[];
  weddings: {
    label: string;
    heading: string;
    text: string;
    media: string;
    features: Feature[];
    partnerEyebrow: string;
    partnerName: string;
    partnerText: string;
    partnerLink: string;
    book: string;
  };
  closing: { heading: string; text: string };
};

export const services: Record<Lang, ServicesCopy> = {
  hu: {
    title: 'Flowtech szolgáltatások',
    description:
      'Élő közvetítés, rendezvénytechnika és videógyártás egy csapattól Budapesten. Többkamerás streaming, hangosítás, vetítés, promó- és aftermovie-k.',
    heroMedia: '[Teljes szélességű fotó: stáb, kamerák és LED-fal egy valódi eseményen]',
    eyebrow: 'Szolgáltatások',
    heading: 'Kép, hang és közvetítés. Külön is, együtt még jobban.',
    lead: 'Három szolgáltatás, egy csapat. Kérheted őket külön is, de a legjobb eredményt akkor kapod, ha az eseményed teljes képét és hangját ránk bízod.',
    quickLinksLabel: 'Szolgáltatások',
    quickLinks: [
      { id: 'live-streaming', label: 'Élő közvetítés' },
      { id: 'event-av', label: 'Rendezvénytechnika' },
      { id: 'video-production', label: 'Videógyártás' },
    ],
    detailsAndPackages: 'Részletek és csomagok',
    blocks: [
      {
        id: 'live-streaming',
        label: '01 · Élő közvetítés',
        heading: 'Több kamera, élőben vágva. A kijelzőn és online.',
        text: 'Több kamerából élőben vágjuk az eseményt, és ugyanazt a tiszta képet tudjuk küldeni akár a helyszíni kijelzőkre, akár streamre. A távoli közönség is ugyanazt látja, mint a teremben ülők.',
        media: '[Fotó: képkeverő élő eseményen,<br>háttérben a LED-fal]',
        features: [
          { title: 'Többkamerás gyártás', text: 'Totál, közeli és mozgó, akár vezeték nélküli kamerák, élő rendezéssel' },
          { title: 'Helyszíni + stream kép', text: 'Egy vágott kép, két kimenet egyszerre' },
          { title: 'Bármely platform', text: 'YouTube, Facebook, Vimeo vagy privát link' },
          { title: 'Grafika', text: 'Feliratok, logók, névinzertek' },
        ],
        book: 'Élő közvetítést kérek',
      },
      {
        id: 'event-av',
        label: '02 · Rendezvénytechnika',
        heading: 'Tiszta hang, éles kép, pontos vetítés.',
        text: 'Hangosítás, kameramunka és vetítés egy csapattól. Mi figyelünk a mikrofonokra, a diákra és a kijelzőkre, te pedig a vendégeidre.',
        media: '[Fotó: keverőpult és színpad<br>egy konferencián]',
        features: [
          { title: 'Hangosítás', text: 'Hangmérnök, mikrofonok, keverés, hangrendszer' },
          { title: 'Kameramunka', text: 'Felvétel későbbi vágáshoz, ha szükséges.' },
          { title: 'Vetítés', text: 'Prezentációk, videók, visszaszámláló, TV-k, projektor vagy akár LED-fal' },
          { title: 'Konferencia és meeting', text: 'Hibrid meeting, online résztvevők bekötése' },
        ],
        book: 'Technikát kérek',
      },
      {
        id: 'video-production',
        label: '03 · Videógyártás',
        heading: 'Videók az esemény előtt, alatt és után.',
        text: 'Promóvideó, interjú, hangulatfilm vagy aftermovie: az első ötlettől a kész vágásig mi visszük, a közösségi médiára szánt rövid változatokkal együtt.',
        media: '[Képkocka egy saját promóvideónkból]',
        features: [
          { title: 'Promóvideó', text: 'Beharangozó, meghívó, termékvideó' },
          { title: 'Interjú', text: 'Előadók, vezetők, résztvevők' },
          { title: 'Hangulat- és márkafilm', text: 'Egy hely, egy csapat, egy márka története' },
          { title: 'Aftermovie', text: 'Highlight- és hangulatvideók az esemény utókommunikációjához és a jövőbeni promócióhoz' },
        ],
        book: 'Videót kérek',
        note: 'Ötlet → forgatás → vágás → átadás',
      },
    ],
    weddings: {
      label: 'Esküvők',
      heading: 'Minden szó hallatszik. Mindenki ott lehet, távolról is.',
      text: 'Gondoskodunk az esküvő hangjáról és élő közvetítéséről a szertartástól a buli utolsó daláig, hogy ti gond nélkül élvezhessétek a napot.',
      media: '[Fotó: szabadtéri szertartás<br>diszkrét hangtechnikával]',
      features: [
        { title: 'Szertartás hangosítása', text: 'Kül- és beltéri szertartások: mikrofon a szertartásvezetőnek és a fogadalomhoz, zene a bevonuláshoz' },
        { title: 'Zenekar hangosítása', text: 'Hangrendszer és hangmérnök élőzenekarokhoz' },
        { title: 'Buli hangosítása', text: 'Beszédek, pohárköszöntők és tánc, egész éjjel' },
        { title: 'A szertartás élő közvetítése', text: 'Családtagoknak és barátoknak, akik nem lehetnek ott személyesen' },
      ],
      partnerEyebrow: 'Esküvői film partnerünk',
      partnerName: 'VERONA esküvői filmstúdió',
      partnerText: 'Mi a hangot és az élő közvetítést visszük, a VERONA a filmet készíti. Egy nap, két jól összehangolt csapat.',
      partnerLink: 'veronafilm.hu →',
      book: 'Esküvői hangosítást kérek',
    },
    closing: {
      heading: 'Mindhárom, egy kézben.',
      text: 'Promó az esemény előtt, technika és közvetítés a napján, aftermovie utána. Egy csapat, egy kapcsolattartó, egy ajánlat.',
    },
  },
  en: {
    title: 'Flowtech services',
    description:
      'Live streaming, event AV and video production from one team in Budapest. Multi-camera streaming, sound, projection, promo videos and aftermovies.',
    heroMedia: '[Full-width photo: crew, cameras and LED wall at a real event]',
    eyebrow: 'Services',
    heading: 'Picture, sound and streaming. Great apart, even better together.',
    lead: 'Three services, one team. You can book them separately, but you get the best result when you leave the whole picture and sound of your event to us.',
    quickLinksLabel: 'Services',
    quickLinks: [
      { id: 'live-streaming', label: 'Live streaming' },
      { id: 'event-av', label: 'Event AV' },
      { id: 'video-production', label: 'Video production' },
    ],
    detailsAndPackages: 'Details and packages',
    blocks: [
      {
        id: 'live-streaming',
        label: '01 · Live streaming',
        heading: 'Multi-camera, mixed live. On screen and online.',
        text: 'We mix your event live from several cameras, and can send the same clean picture to screens at the venue or to a stream. Your remote audience sees the same picture as it is seen live in the room.',
        media: '[Photo: vision mixer at a live event,<br>LED wall in the background]',
        features: [
          { title: 'Multi-camera production', text: 'Wide, close-up and moving cameras – even wireless – directed live' },
          { title: 'On-site + stream feed', text: 'One mixed picture, two outputs at once' },
          { title: 'Any platform', text: 'YouTube, Facebook, Vimeo or a private link' },
          { title: 'Graphics', text: 'Titles, logos, name straps' },
        ],
        book: 'Book live streaming',
      },
      {
        id: 'event-av',
        label: '02 · Event AV',
        heading: 'Clear sound, sharp picture, precise projection.',
        text: 'Sound, cameras and projection from one team. We look after the microphones, the slides and the screens, so you can look after your guests.',
        media: '[Photo: mixing desk and stage<br>at a conference]',
        features: [
          { title: 'Sound', text: 'Sound engineer, microphones, mixing, PA system' },
          { title: 'Camera work', text: 'Recording for later editing, if needed.' },
          { title: 'Projection', text: 'Presentations, videos, countdowns, TVs, projectors or even an LED wall' },
          { title: 'Conferences and meetings', text: 'Hybrid meetings, connecting remote participants' },
        ],
        book: 'Book event AV',
      },
      {
        id: 'video-production',
        label: '03 · Video production',
        heading: 'Videos before, during and after your event.',
        text: 'Promo, interview, mood film or aftermovie: we take it from the first idea to the final cut, including short versions for social media.',
        media: '[Still from one of our promo videos]',
        features: [
          { title: 'Promo video', text: 'Teasers, invitations, product videos' },
          { title: 'Interview', text: 'Speakers, leaders, attendees' },
          { title: 'Mood and brand film', text: 'The story of a place, a team, a brand' },
          { title: 'Aftermovie', text: 'Highlights and mood videos for post-event communication and future promotion' },
        ],
        book: 'Book a video',
        note: 'Idea → shoot → edit → delivery',
      },
    ],
    weddings: {
      label: 'Weddings',
      heading: 'Every word of the vows heard. Every guest there, even from afar.',
      text: 'We take care of the sound and the live stream of your wedding day, from the ceremony to the last song of the party, so you can enjoy it without a second thought.',
      media: '[Photo: outdoor ceremony with a discreet<br>speaker and microphone setup]',
      features: [
        { title: 'Ceremony sound', text: 'Outdoor and indoor ceremonies: microphones for the officiant and the vows, music for the entrance' },
        { title: 'Sound for the band', text: 'Sound system and a sound engineer for live bands' },
        { title: 'Sound for the party', text: 'Speeches, toasts and dancing, all night long' },
        { title: 'Ceremony live stream', text: "For family and friends who can't be there in person" },
      ],
      partnerEyebrow: 'Our partner for wedding films',
      partnerName: 'VERONA wedding film studio',
      partnerText: 'We handle the sound and the live stream, VERONA makes the film. One day, two teams that work well together.',
      partnerLink: 'veronafilm.hu →',
      book: 'Plan your wedding sound',
    },
    closing: {
      heading: 'All three, in one hand.',
      text: 'A promo before the event, technology and streaming on the day, an aftermovie afterwards. One team, one contact, one quote.',
    },
  },
};
