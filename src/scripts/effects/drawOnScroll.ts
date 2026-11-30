import { onScroll, scrollProgress } from "../scroll";

/**
 * Draws SVG strokes as they scroll through the viewport.
 * Put data-draw-on-scroll on any <path> (or other SVG geometry).
 */
export function initDrawOnScroll(selector = "[data-draw-on-scroll]") {
  const paths = [...document.querySelectorAll<SVGGeometryElement>(selector)];
  if (!paths.length) return;

  const lengths = new Map<SVGGeometryElement, number>();

  for (const path of paths) {
    const length = path.getTotalLength();
    lengths.set(path, length);
    // start fully hidden
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
  }

  onScroll(() => {
    for (const path of paths) {
      const progress = scrollProgress(path, { startInset: 0.08, endInset: 0.24 });
      if (progress === null) continue;
      const length = lengths.get(path)!;
      path.style.strokeDashoffset = `${length - length * progress}`;
    }
  });
}
