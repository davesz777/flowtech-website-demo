/*
  "Magnet" timeline dot (BRAND.md §7), used on Home (before · during · after)
  and About (how we work with you).

  The red dot always sits on one of the step points, never between them, and
  glides to the next point with a soft ease-out. The step's label/number turns
  red only when the dot has arrived.

  Desktop (> 860px): when the timeline reaches the middle of the screen, the page
  stops scrolling. Each scroll gesture (wheel, trackpad, arrow/page keys, touch)
  moves the dot one point further instead. After the last point the page scrolls
  on normally. Scrolling back up does the same in reverse. The section keeps its
  normal size.

  Phones (≤ 860px): the line is vertical and taller than the screen, so the page
  never stops; the dot snaps to each step as it reaches 60% of the screen height.

  Without JavaScript or with reduced motion nothing happens: the page keeps its
  static design.
*/
const GLIDE_MS = 600; // keep in sync with .travel-dot in global.css
const STEP_EVERY_MS = 650; // at most one step per this time (absorbs trackpad momentum)
const HOLD_MS = 700; // after the last step, keep the page still a moment longer
const WHEEL_THRESHOLD = 40; // px of wheel/touch movement that counts as one step

export function initTimeline(list: HTMLElement, dot: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const steps = [...list.querySelectorAll<HTMLElement>(':scope > li')];
  if (steps.length < 2) return;
  const last = steps.length - 1;
  const phone = window.matchMedia('(max-width: 860px)');

  list.append(dot); // the dot lives on the line itself
  list.classList.add('timeline-moving');

  let current = -1;
  let arriveTimer = 0;
  let lastStepAt = 0;
  let pending = 0; // accumulated wheel/touch movement while the page is held

  const markActive = (i: number) => steps.forEach((el, n) => el.classList.toggle('active', n === i));

  const goTo = (i: number, instant = false) => {
    if (i === current) return;
    current = i;
    const s = steps[i];
    dot.style.transform = phone.matches ? `translateY(${s.offsetTop}px)` : `translateX(${s.offsetLeft}px)`;
    // the label/number turns red when the dot has arrived, not before
    clearTimeout(arriveTimer);
    if (instant) markActive(i);
    else arriveTimer = window.setTimeout(() => markActive(i), GLIDE_MS * 0.8);
  };

  /* ---------- where is the timeline? ---------- */
  // distance (px) of the timeline's centre below the middle of the screen
  const offsetFromMiddle = () => {
    const box = list.getBoundingClientRect();
    return box.top + box.height / 2 - window.innerHeight / 2;
  };
  const parkAtMiddle = () => {
    const d = offsetFromMiddle();
    if (Math.abs(d) > 0.5) window.scrollTo({ top: window.scrollY + d, behavior: 'instant' });
  };

  /* ---------- phones: follow the scroll position ---------- */
  const phonePick = () => {
    const top = list.getBoundingClientRect().top;
    let i = 0;
    steps.forEach((s, n) => {
      if (top + s.offsetTop <= window.innerHeight * 0.6) i = n;
    });
    return i;
  };

  /* ---------- desktop: hold the page while the dot travels ---------- */
  // Would this scroll movement (dy > 0 = down) run into / stay at the hold point?
  const shouldHold = (dy: number) => {
    if (phone.matches || dy === 0) return false;
    const d = offsetFromMiddle();
    const now = performance.now();
    if (dy > 0) {
      const crossing = d >= -1 && d - dy <= 1; // reaching or parked at the middle
      if (!crossing) return false;
      return current < last || now - lastStepAt < HOLD_MS;
    }
    const crossing = d <= 1 && d - dy >= -1;
    if (!crossing) return false;
    return current > 0 || now - lastStepAt < HOLD_MS;
  };

  const handleHeld = (dy: number) => {
    const now = performance.now();
    // just arriving: stop the page exactly here, the dot waits on its point
    if (Math.abs(offsetFromMiddle()) > 0.5) {
      parkAtMiddle();
      pending = 0;
      lastStepAt = now;
      return;
    }
    // still gliding (or trackpad momentum): ignore, so one flick = one step
    if (now - lastStepAt < STEP_EVERY_MS) {
      pending = 0;
      return;
    }
    pending += dy;
    if (Math.abs(pending) < WHEEL_THRESHOLD) return;
    const dir = pending > 0 ? 1 : -1;
    pending = 0;
    const next = Math.min(Math.max(current + dir, 0), last);
    if (next !== current) {
      lastStepAt = now;
      goTo(next);
    }
  };

  // mouse wheel & trackpad
  window.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey) return; // pinch-zoom
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      if (!shouldHold(dy)) {
        pending = 0;
        return;
      }
      e.preventDefault();
      handleHeld(dy);
    },
    { passive: false },
  );

  // keyboard (only when not typing in a field)
  const keySteps: Record<string, number> = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 };
  window.addEventListener('keydown', (e) => {
    const dir = keySteps[e.key];
    if (!dir || e.altKey || e.ctrlKey || e.metaKey) return;
    if ((e.target as HTMLElement).closest?.('input, textarea, select, button, [contenteditable]')) return;
    const dy = (e.key === ' ' && e.shiftKey ? -1 : dir) * 60;
    if (!shouldHold(dy)) return;
    e.preventDefault();
    pending = dy > 0 ? WHEEL_THRESHOLD : -WHEEL_THRESHOLD;
    handleHeld(0);
  });

  // touch screens wider than a phone (e.g. tablets in landscape)
  let touchY: number | null = null;
  window.addEventListener('touchstart', (e) => (touchY = e.touches[0].clientY), { passive: true });
  window.addEventListener(
    'touchmove',
    (e) => {
      if (touchY === null) return;
      const y = e.touches[0].clientY;
      const dy = touchY - y;
      touchY = y;
      if (!shouldHold(dy)) return;
      e.preventDefault();
      handleHeld(dy);
    },
    { passive: false },
  );

  /* ---------- plain scrolling (scrollbar, links, phones) ---------- */
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    if (phone.matches) return goTo(phonePick());
    const d = offsetFromMiddle();
    // timeline still below the middle → first step; already above it → last step
    if (d > 1) goTo(0);
    else if (d < -1) goTo(last);
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', () =>
    requestAnimationFrame(() => {
      const keep = current;
      current = -1;
      goTo(Math.max(keep, 0), true);
    }),
  );

  // first position without the glide
  dot.style.transition = 'none';
  if (phone.matches) goTo(phonePick(), true);
  else goTo(offsetFromMiddle() < -1 ? last : 0, true);
  requestAnimationFrame(() => requestAnimationFrame(() => (dot.style.transition = '')));
}
