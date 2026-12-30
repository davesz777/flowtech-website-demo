/*
  Real photos, videos and logos go here as they arrive.
  Put the files in public/media/ and fill in the paths below.
  While a value is null, the [bracketed] placeholder from the design is shown.
*/

/** Home hero showreel: muted, looping. The poster is shown while the video loads. */
export const showreel: { video: string | null; videoSmall: string | null; poster: string | null } = {
  video: '/media/video/showreel-1080.mp4', // full HD, for computers
  videoSmall: '/media/video/showreel-720.mp4', // lighter version for phones (and the References card)
  poster: '/media/video/showreel-poster.jpg', // first frame, shown while the video loads
};

/**
 * "Trusted by" client logos (white/light versions work best on the dark background).
 * Add as many as you like; the 4 scrolling slots cycle through them.
 * Example: { name: 'Hagyományok Háza', src: '/media/clients/hagyomanyok-haza.svg' }
 */
export const clientLogos: { name: string; src: string }[] = [
  { name: 'Bethesda Gyermekkórház', src: '/media/clients/bethesda.jpg' },
  { name: 'Molnár Levente', src: '/media/clients/molnar-levente.jpg' },
  { name: 'SobriBoogie', src: '/media/clients/sobriboogie.jpg' },
  { name: '3in1', src: '/media/clients/3in1.jpg' },
  { name: 'Regnum Marianum', src: '/media/clients/regnum.png' },
  { name: 'Fóti Római Katolikus Egyházközség', src: '/media/clients/fot-romkat.png' },
];

/**
 * Photos for the Services page (and later About/References).
 * null = show the [bracketed] placeholder. Example: '/media/services/live.jpg'
 */
export const photos: Record<string, string | null> = {
  servicesHero: '/media/services/hero.jpg', // crew, cameras and LED wall at a real event
  servicesLive: '/media/services/live-streaming.jpg', // vision mixer at a live event, LED wall behind
  servicesEventAv: '/media/services/event-av.jpg', // mixing desk and stage at a conference
  servicesVideo: null, // still from one of our promo videos
  servicesWeddings: '/media/services/wedding.jpg', // outdoor ceremony with discreet sound setup
  aboutTeam: '/media/about/team.jpg', // team photo at a real event
};
