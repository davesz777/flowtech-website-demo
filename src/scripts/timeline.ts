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
const STEP_EVERY_MS = 650; // calm scrolling: at most one step per this time
const FASTEST_STEP_MS = 90; // fast swipes: steps can follow each other this quickly
const WHEEL_THRESHOLD = 40; // px of wheel/touch movement that counts as one step
const SPEED_WINDOW_MS = 200; // how far back we look to measure scroll speed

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
  let stepGap = STEP_EVERY_MS; // time between steps, shorter when scrolling fast

  // recent scroll movement, to measure how fast the visitor is scrolling (px per ms)
  const recent: { t: number; dy: number }[] = [];
  const speed = (now: number) => {
    while (recent.length && now - recent[0].t > SPEED_WINDOW_MS) recent.shift();
    return recent.reduce((sum, r) => sum + Math.abs(r.dy), 0) / SPEED_WINDOW_MS;
  };
  // calm scroll (≈ 1 px/ms or less) → 650ms per step; the faster, the quicker (down to 90ms)
  const gapFor = (v: number) =>
    Math.round(Math.min(STEP_EVERY_MS, Math.max(FASTEST_STEP_MS, STEP_EVERY_MS / (1 + Math.max(0, v - 1) * 1.5))));

  const markActive = (i: number) => steps.forEach((el, n) => el.classList.toggle('active', n === i));

  const goTo = (i: number, instant = false) => {
    if (i === current) return;
    current = i;
    const s = steps[i];
    const glide = Math.min(GLIDE_MS, stepGap);
    if (!instant) dot.style.transitionDuration = `${glide}ms`;
    dot.style.transform = phone.matches ? `translateY(${s.offsetTop}px)` : `translateX(${s.offsetLeft}px)`;
    // the label/number turns red when the dot has arrived, not before
    clearTimeout(arriveTimer);
    if (instant) markActive(i);
    else arriveTimer = window.setTimeout(() => markActive(i), glide * 0.8);
  };

  /* ---------- where is the timeline? ---------- */
  // distance (px) of the timeline's centre below the middle of the screen
  // (measured from the layout, so fade-in animations moving it slightly don't count)
  const pageTop = (el: HTMLElement) => {
    let y = 0;
    for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
    return y;
  };
  const offsetFromMiddle = () =>
    pageTop(list) + list.offsetHeight / 2 - window.scrollY - window.innerHeight / 2;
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
  // held = the page is stopped with the timeline in the middle of the screen
  let held = false;
  let prevD = offsetFromMiddle();

  // Normally the page is held simply by cancelling the scroll events (the
  // scrollbar stays). But once a trackpad swipe is under way, browsers often
  // won't let the rest of it be cancelled; only then is the page briefly made
  // unscrollable (class on <html>, see global.css), until the swipe has ended.
  // That stops the momentum dead instead of fighting it (no vibration).
  let lockTimer = 0;
  const lockBriefly = () => {
    document.documentElement.classList.add('timeline-hold');
    clearTimeout(lockTimer);
    lockTimer = window.setTimeout(unlock, 160); // 160ms without uncancellable events = swipe over
  };
  const unlock = () => {
    clearTimeout(lockTimer);
    document.documentElement.classList.remove('timeline-hold');
  };

  const hold = () => {
    held = true;
    pending = 0;
    stepGap = STEP_EVERY_MS;
    lastStepAt = performance.now(); // the dot first waits on its point
    parkAtMiddle();
    prevD = 0;
  };
  const release = () => {
    held = false;
    pending = 0;
    prevD = 0;
    unlock();
  };

  /* A scroll gesture (dy > 0 = down). Returns true if it was used to move the dot
     (so the page must not scroll), false to let the page scroll normally. */
  const gesture = (dy: number): boolean => {
    if (phone.matches || dy === 0) return false;
    const now = performance.now();
    if (!held) {
      // about to run into the middle? stop exactly there
      const d = offsetFromMiddle();
      const downInto = dy > 0 && d > 0.5 && d - dy <= 0.5 && current < last;
      const upInto = dy < 0 && d < -0.5 && d - dy >= -0.5 && current > 0;
      if (downInto || upInto) {
        hold();
        return true;
      }
      return false;
    }
    // held: the faster the scrolling, the sooner the next step may follow
    recent.push({ t: now, dy });
    const gap = gapFor(speed(now));
    if (now - lastStepAt < Math.min(stepGap, gap)) {
      pending = 0;
      return true;
    }
    const dir = dy > 0 ? 1 : -1;
    const atEnd = dir > 0 ? current >= last : current <= 0;
    if (atEnd) {
      // last point reached: after a short pause the page may move on
      release();
      return false;
    }
    pending += dy;
    if (Math.abs(pending) < WHEEL_THRESHOLD) return true;
    pending = 0;
    stepGap = gap;
    lastStepAt = now;
    goTo(current + dir);
    return true;
  };

  // Is this wheel event from a trackpad (or Magic Mouse) rather than a classic
  // mouse wheel? Mac browsers report trackpad movement with exact pixel deltas
  // (legacy wheelDeltaY = -3 × deltaY); a mouse wheel moves in coarse notches.
  const isTrackpad = (e: WheelEvent) => {
    const legacy = (e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY;
    if (legacy) return legacy === -3 * e.deltaY;
    return e.deltaMode === 0 && Math.abs(e.deltaY) < 50;
  };

  // mouse wheel & trackpad
  window.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey) return; // pinch-zoom
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      if (gesture(dy)) {
        if (e.cancelable) e.preventDefault();
        else lockBriefly(); // fallback, should rarely happen now
        return;
      }
      // Not used for the dot: the page scrolls on. Trackpad swipes are scrolled
      // by this script rather than by the browser, 1:1 with the fingers. Once the
      // browser has scrolled part of a swipe itself, it won't let us stop the rest
      // when it reaches the timeline (that used to hide the scrollbar / shake).
      // At the very top/bottom of the page the browser keeps the swipe, so its
      // rubber-band bounce still works there.
      const root = document.documentElement;
      const atEdge =
        (dy < 0 && window.scrollY <= 0) ||
        (dy > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 1);
      if (!atEdge && !phone.matches && e.cancelable && isTrackpad(e) && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        e.preventDefault();
        window.scrollBy({ top: dy, behavior: 'instant' });
      }
    },
    { passive: false },
  );

  // keyboard (only when not typing in a field)
  const keySteps: Record<string, number> = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 };
  window.addEventListener('keydown', (e) => {
    let dir = keySteps[e.key];
    if (!dir || e.altKey || e.ctrlKey || e.metaKey) return;
    if ((e.target as HTMLElement).closest?.('input, textarea, select, button, [contenteditable]')) return;
    if (e.key === ' ' && e.shiftKey) dir = -1;
    // a key press counts as a full step
    const dy = dir * Math.max(WHEEL_THRESHOLD, Math.abs(offsetFromMiddle()) + 1);
    if (gesture(dy) && e.cancelable) e.preventDefault();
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
      if (!gesture(dy)) return;
      if (e.cancelable) e.preventDefault();
      else lockBriefly();
    },
    { passive: false },
  );

  /* ---------- every scroll (also smooth-scroll animations, scrollbar, links) ---------- */
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    if (phone.matches) return goTo(phonePick());
    const d = offsetFromMiddle();
    if (held) {
      // a smooth-scroll animation still running? pull the page back to the middle
      if (Math.abs(d) > 0.5) parkAtMiddle();
      return;
    }
    // ran into / past the middle without a gesture we could stop in time
    // (e.g. a fast smooth-scroll): go back to the middle and hold
    const crossedDown = prevD > 0.5 && d <= 0.5 && current < last;
    const crossedUp = prevD < -0.5 && d >= -0.5 && current > 0;
    if (crossedDown || crossedUp) return hold();
    prevD = d;
    // timeline below the middle → first step; above it → last step
    if (d > 0.5) goTo(0);
    else if (d < -0.5) goTo(last);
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
      if (held) parkAtMiddle();
    }),
  );

  // first position without the glide
  dot.style.transition = 'none';
  if (phone.matches) goTo(phonePick(), true);
  else goTo(offsetFromMiddle() < -1 ? last : 0, true);
  requestAnimationFrame(() => requestAnimationFrame(() => (dot.style.transition = '')));
}
