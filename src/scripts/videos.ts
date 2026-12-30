/*
  Silent looping videos (Home opening, References featured project).
  Visitors who ask their device for less motion get a still frame instead.
*/
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((v) => {
    v.removeAttribute('autoplay');
    v.pause();
    // the clip starts from black, so show a frame a few seconds in
    v.addEventListener('loadedmetadata', () => (v.currentTime = Math.min(4, v.duration / 2)), { once: true });
    if (v.readyState >= 1) v.currentTime = Math.min(4, v.duration / 2);
  });
}
