import { onScroll, reducedMotion } from "../scroll";

/**
 * Parallax: any element with data-parallax="<speed>" drifts vertically
 * while scrolling (e.g. 0.05 or -0.04). Desktop only, off with reduced motion.
 */
export function initParallax(selector = "[data-parallax]") {
  const items = [...document.querySelectorAll<HTMLElement>(selector)];
  if (!items.length) return;

  const desktop = window.matchMedia("(min-width: 768px)");
  const offsets = new WeakMap<HTMLElement, number>();

  onScroll(() => {
    const enabled = desktop.matches && !reducedMotion.matches;
    const viewportCenter = window.innerHeight / 2;

    for (const item of items) {
      if (!enabled) {
        item.style.transform = "";
        offsets.set(item, 0);
        continue;
      }
      const speed = Number(item.dataset.parallax) || 0;
      const current = offsets.get(item) ?? 0;
      const rect = item.getBoundingClientRect();
      // measure the untransformed position to avoid a feedback loop
      const distance = rect.top - current + rect.height / 2 - viewportCenter;
      const offset = distance * speed;

      offsets.set(item, offset);
      item.style.transform = `translate3d(0, ${offset}px, 0)`;
    }
  });
}
