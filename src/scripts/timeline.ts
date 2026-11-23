/*
  "Magnet" timeline dot (BRAND.md §7), used on Home (before · during · after)
  and About (how we work with you).

  The red dot always sits on one of the step points, never between them, and
  glides to the next point with a soft ease-out. The step's label/number turns
  red only when the dot has arrived.

  Desktop: the section is wrapped in <div class="pin-wrap">. When it reaches the
  top of the screen it stays pinned (fills the screen) while your scrolling moves
  the dot from step to step; after the last step the page scrolls on normally.
  If the screen is too short for the section, it is not pinned and the dot simply
  follows the scroll position.

  Phones (≤ 860px): the line is vertical and taller than the screen, so nothing is
  pinned; the dot snaps to each step as it reaches 60% of the screen height.

  Without JavaScript or with reduced motion nothing happens: the page keeps its
  static design.
*/
const STEP_SCROLL = 0.35; // scrolling needed per step, as a share of the screen height
const HOLD = 0.5; // extra scroll (in steps) on the last point before the page moves on
const GLIDE_MS = 600; // keep in sync with .travel-dot in global.css

export function initTimeline(list: HTMLElement, dot: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const steps = [...list.querySelectorAll<HTMLElement>(':scope > li')];
  if (steps.length < 2) return;

  const section = list.closest('section');
  const wrap = section?.parentElement?.classList.contains('pin-wrap') ? section.parentElement : null;
  const phone = window.matchMedia('(max-width: 860px)');

  list.append(dot); // the dot lives on the line itself
  list.classList.add('timeline-moving');

  let pinned = false;
  let current = -1;
  let ticking = false;
  let arriveTimer = 0;

  const headerHeight = () => document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
  const clamp = (i: number) => Math.min(Math.max(i, 0), steps.length - 1);

  /* Decide whether to pin, and make the wrapper tall enough to scroll through the steps. */
  const setupPin = () => {
    if (!wrap || !section) return;
    wrap.classList.remove('is-pinned');
    wrap.style.height = '';
    const room = window.innerHeight - headerHeight();
    pinned = !phone.matches && section.offsetHeight <= room;
    if (pinned) {
      const extra = (steps.length - 1 + HOLD) * STEP_SCROLL * window.innerHeight;
      wrap.classList.add('is-pinned');
      wrap.style.height = `${room + extra}px`;
    }
  };

  const pick = (): number => {
    const vh = window.innerHeight;
    if (pinned && wrap) {
      // how far we have scrolled since the section got pinned
      const scrolled = headerHeight() - wrap.getBoundingClientRect().top;
      return clamp(Math.floor(scrolled / (STEP_SCROLL * vh)));
    }
    const top = list.getBoundingClientRect().top;
    if (phone.matches) {
      let i = 0;
      steps.forEach((s, n) => {
        if (top + s.offsetTop <= vh * 0.6) i = n;
      });
      return i;
    }
    // not pinned (short screen): move on as the line rises from 60% to 30% of the screen
    return clamp(Math.floor((vh * 0.6 - top) / ((vh * 0.3) / (steps.length - 1))));
  };

  const markActive = (i: number) => steps.forEach((el, n) => el.classList.toggle('active', n === i));

  const place = (force = false, instant = false) => {
    ticking = false;
    const i = pick();
    if (i === current && !force) return;
    current = i;
    const s = steps[i];
    dot.style.transform = phone.matches ? `translateY(${s.offsetTop}px)` : `translateX(${s.offsetLeft}px)`;
    // the label/number turns red when the dot has arrived, not before
    clearTimeout(arriveTimer);
    if (instant) markActive(i);
    else arriveTimer = window.setTimeout(() => markActive(i), GLIDE_MS * 0.8);
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => place());
    }
  };

  const onResize = () => {
    setupPin();
    place(true, true);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => requestAnimationFrame(onResize));
  phone.addEventListener('change', onResize);

  // first position without the glide
  setupPin();
  dot.style.transition = 'none';
  place(true, true);
  requestAnimationFrame(() => requestAnimationFrame(() => (dot.style.transition = '')));
}
