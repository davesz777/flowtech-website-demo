/*
  "Magnet" timeline dot (BRAND.md §7), used on Home (before · during · after)
  and About (how we work with you).

  The red dot always sits on one of the step points, never between them.
  When the section comes into view it waits on the first step; as you keep
  scrolling it jumps (with a soft snap) to the next step, and so on.
  The step it sits on gets the class "active" (its label/number turns red).

  Desktop: the line is horizontal, so the steps follow the scroll distance.
  Phones (≤ 860px): the line is vertical, so the dot goes to the step that
  has reached the middle of the screen.

  Without JavaScript or with reduced motion nothing happens: the page keeps
  its static design.
*/
export function initTimeline(list: HTMLElement, dot: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const steps = [...list.querySelectorAll<HTMLElement>(':scope > li')];
  if (steps.length < 2) return;

  list.append(dot); // the dot lives on the line itself
  list.classList.add('timeline-moving');
  const phone = window.matchMedia('(max-width: 860px)');
  let current = -1;
  let ticking = false;

  const pick = (): number => {
    const vh = window.innerHeight;
    const top = list.getBoundingClientRect().top;
    if (phone.matches) {
      // the last step whose point has passed 60% of the screen height
      let i = 0;
      steps.forEach((s, n) => {
        if (top + s.offsetTop <= vh * 0.6) i = n;
      });
      return i;
    }
    // desktop: stay on step 1 until the line has risen to 60% of the screen height,
    // then move on step by step; the last step is reached when the line is at 30%
    // (so the whole section is still in view)
    const start = vh * 0.6;
    const every = (vh * 0.3) / (steps.length - 1);
    const i = Math.floor((start - top) / every);
    return Math.min(Math.max(i, 0), steps.length - 1);
  };

  const place = (force = false) => {
    ticking = false;
    const i = pick();
    if (i === current && !force) return;
    current = i;
    const s = steps[i];
    dot.style.transform = phone.matches ? `translateY(${s.offsetTop}px)` : `translateX(${s.offsetLeft}px)`;
    steps.forEach((el, n) => el.classList.toggle('active', n === i));
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => place());
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => requestAnimationFrame(() => place(true)));

  // first position without the snap animation
  dot.style.transition = 'none';
  place(true);
  requestAnimationFrame(() => requestAnimationFrame(() => (dot.style.transition = '')));
}
