export const NAVBAR_MINIMIZE_SCROLL_Y = 64;

export function shouldMinimizeNavbar(
  scrollY: number,
  threshold: number = NAVBAR_MINIMIZE_SCROLL_Y,
): boolean {
  if (!Number.isFinite(scrollY) || scrollY <= 0) {
    return false;
  }
  return scrollY >= threshold;
}

export function computeScrollPercent(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (!Number.isFinite(scrollY) || !Number.isFinite(maxScroll) || maxScroll <= 0) {
    return 0;
  }
  const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
  return Math.round(ratio * 100);
}
