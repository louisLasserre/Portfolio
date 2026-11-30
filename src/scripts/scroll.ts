/**
 * One shared scroll loop for every scroll-driven effect on the page.
 * Effects register a callback; it runs at most once per animation frame,
 * on scroll and on resize.
 */

type ScrollEffect = () => void;

const effects = new Set<ScrollEffect>();
let ticking = false;
let listening = false;

function run() {
  ticking = false;
  effects.forEach((effect) => effect());
}

function requestRun() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(run);
}

/** Registers an effect and runs it once right away. Returns an unsubscribe. */
export function onScroll(effect: ScrollEffect): () => void {
  effects.add(effect);

  if (!listening) {
    listening = true;
    window.addEventListener("scroll", requestRun, { passive: true });
    window.addEventListener("resize", requestRun);
    reducedMotion.addEventListener("change", requestRun);
  }

  requestRun();
  return () => effects.delete(effect);
}

export const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

export interface ProgressOptions {
  /** fraction of the viewport, from the bottom, before progress starts */
  startInset?: number;
  /** fraction of the viewport, from the top, where progress ends */
  endInset?: number;
}

/**
 * How far an element has travelled through the viewport, from 0 (just
 * entering at the bottom) to 1 (leaving at the top). Returns null while
 * the element is outside that window.
 */
export function scrollProgress(
  element: Element,
  { startInset = 0, endInset = 0 }: ProgressOptions = {}
): number | null {
  const { top, bottom } = element.getBoundingClientRect();
  const viewport = window.innerHeight;

  const start = top - viewport * (1 - startInset);
  const end = bottom - viewport * endInset;
  if (start >= 0 || end <= 0) return null;

  const distance = viewport * (1 - startInset - endInset) + (bottom - top);
  return (viewport * (1 - startInset) - top) / distance;
}
