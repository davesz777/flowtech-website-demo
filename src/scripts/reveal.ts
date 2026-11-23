/*
  Soft fade-up on scroll (BRAND.md §7): content blocks below the first screen
  fade in once as they come into view. Blocks entering together are staggered a little.

  What animates: the direct children of every .container inside <main>
  (headings, intros, grids, cards rows…), plus anything marked data-reveal.
  Add data-no-reveal to an element to opt it out.

  Skipped completely for visitors who prefer reduced motion, and
  without JavaScript everything is simply visible.
*/
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && 'IntersectionObserver' in window) {
  const candidates = document.querySelectorAll<HTMLElement>(
    'main .container > *:not([data-no-reveal]):not(script), main [data-reveal]',
  );
  const fold = window.innerHeight;

  const observer = new IntersectionObserver(
    (entries) => {
      let batch = 0;
      entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((entry) => {
          const el = entry.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(batch, 4) * 140}ms`;
          batch++;
          el.classList.add('is-visible');
          observer.unobserve(el);
          // afterwards remove the classes so the element's own hover transitions work normally
          const done = (ev: TransitionEvent) => {
            if (ev.target !== el) return; // ignore transitions of elements inside
            el.style.transitionDelay = '';
            el.classList.remove('reveal', 'is-visible');
            el.removeEventListener('transitionend', done);
          };
          el.addEventListener('transitionend', done);
        });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  );

  candidates.forEach((el) => {
    // the top section has its own opening animation (global.css), and anything
    // already on screen when the page opens is left alone (no blink)
    if (el.closest('main > section:first-of-type')) return;
    if (el.getBoundingClientRect().top < fold) return;
    el.classList.add('reveal');
    observer.observe(el);
  });

  // keyboard users tabbing ahead: show the block at once
  document.addEventListener('focusin', (e) => {
    const block = (e.target as HTMLElement).closest?.('.reveal:not(.is-visible)');
    if (block) block.classList.add('is-visible');
  });
}
