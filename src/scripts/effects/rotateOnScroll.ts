import { onScroll, scrollProgress } from "../scroll";

/**
 * Rotates an element while it scrolls through the viewport.
 * data-scroll-rotate="<degrees over the full scroll>", e.g. "120".
 */
export function initRotateOnScroll(selector = "[data-scroll-rotate]") {
  const items = [...document.querySelectorAll<HTMLElement>(selector)];
  if (!items.length) return;

  onScroll(() => {
    for (const item of items) {
      const progress = scrollProgress(item);
      if (progress === null) continue;
      const degrees = Number(item.dataset.scrollRotate) || 0;
      item.style.rotate = `${progress * degrees}deg`;
    }
  });
}
