/**
 * Pure helpers for smooth inertial scrolling and anchor navigation.
 */

export const NAVBAR_SCROLL_OFFSET = -84;

/**
 * Exponential ease-out curve tuned for calm, subtle deceleration.
 */
export function smoothScrollEaseOut(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped >= 1) return 1;
  return 1 - Math.pow(2, -10 * clamped);
}

/**
 * Extracts a safe in-page element ID from an anchor href, or returns 'top' for top-of-page links.
 */
export function resolveAnchorTargetId(href: string | null | undefined): string | null {
  if (!href) return null;
  const trimmed = href.trim();
  if (!trimmed.startsWith('#')) return null;
  if (trimmed === '#' || trimmed === '#top') return 'top';
  const id = trimmed.slice(1);
  return id.length > 0 ? id : null;
}
