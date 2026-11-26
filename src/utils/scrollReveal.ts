export interface ScrollRevealInput {
  isIntersecting: boolean;
  boundingTop: number;
  prefersReducedMotion?: boolean;
}

/**
 * Determines whether a scroll-triggered element should be in its revealed state.
 * - Reveals when entering the intersection zone (`isIntersecting`).
 * - Remains revealed if scrolled past above the viewport (`boundingTop < 0`).
 * - Reverses back to hidden when scrolled back up above the element (`boundingTop >= 0`).
 */
export function evaluateScrollReveal({
  isIntersecting,
  boundingTop,
  prefersReducedMotion = false,
}: ScrollRevealInput): boolean {
  if (prefersReducedMotion) {
    return true;
  }
  if (isIntersecting) {
    return true;
  }
  return boundingTop < 0;
}

export interface ScrollProgressInput {
  boundingTop: number;
  viewportHeight: number;
  startRatio?: number;
  endRatio?: number;
  prefersReducedMotion?: boolean;
}

/**
 * Computes normalized 0..1 scroll progress as an element enters from the bottom
 * of the viewport and settles into view. Reverses continuously from 1..0 when
 * scrolling back up.
 */
export function computeScrollProgress({
  boundingTop,
  viewportHeight,
  startRatio = 0.98,
  endRatio = 0.6,
  prefersReducedMotion = false,
}: ScrollProgressInput): number {
  if (prefersReducedMotion || viewportHeight <= 0) {
    return 1;
  }
  const startY = viewportHeight * startRatio;
  const endY = viewportHeight * endRatio;
  const span = startY - endY;
  if (span <= 0) {
    return boundingTop <= endY ? 1 : 0;
  }
  const raw = (startY - boundingTop) / span;
  return Math.max(0, Math.min(1, raw));
}

/**
 * Maps overall 0..1 scroll progress onto a staggered sub-window [start, end]
 * with smooth cubic ease-out shaping.
 */
export function sliceScrollProgress(
  progress: number,
  start = 0,
  end = 1
): number {
  if (end <= start) {
    return progress >= end ? 1 : 0;
  }
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return 1 - Math.pow(1 - t, 3);
}
