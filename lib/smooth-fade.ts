/** Ken Perlin's smootherstep — ease without accelerating/decelerating harshly at ends. */
export function smootherstep(t: number): number {
  const x = Math.min(Math.max(t, 0), 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

/** Extra scroll distance per slide ( >1 = slower, gentler crossfade). */
export const ARTWORK_SCROLL_RANGE = 1.35;

export function fadeOpacitiesForScroll(
  scrollTop: number,
  slideHeight: number,
  slideCount: number,
): number[] {
  if (slideCount <= 1) return [1];

  const step = slideHeight * ARTWORK_SCROLL_RANGE;
  const raw = scrollTop / step;
  const base = Math.min(Math.floor(raw), slideCount - 1);
  const frac = smootherstep(raw - base);
  const next = Math.min(base + 1, slideCount - 1);

  return Array.from({ length: slideCount }, (_, index) => {
    if (index === base) return 1 - frac;
    if (index === next && next !== base) return frac;
    return 0;
  });
}