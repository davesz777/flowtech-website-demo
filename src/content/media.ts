/*
  Real photos, videos and logos go here as they arrive.
  Put the files in public/media/ and fill in the paths below.
  While a value is null, the [bracketed] placeholder from the design is shown.
*/

/** Home hero showreel: muted, looping. The poster is shown while the video loads. */
export const showreel: { video: string | null; poster: string | null } = {
  video: null, // e.g. '/media/showreel.mp4'
  poster: null, // e.g. '/media/showreel-poster.jpg'
};

/**
 * "Trusted by" client logos (white/light versions work best on the dark background).
 * Add as many as you like; the 4 scrolling slots cycle through them.
 * Example: { name: 'Hagyományok Háza', src: '/media/clients/hagyomanyok-haza.svg' }
 */
export const clientLogos: { name: string; src: string }[] = [];
