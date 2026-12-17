/**
 * Laukik Rathod brand: the folded "LR" monogram plus a wide-tracked wordmark.
 * Flat, single-colour vector drawn in `currentColor`, so it renders ink-black
 * in light mode and paper-white in dark mode. The L's inner fold is the same
 * colour at reduced opacity, which keeps the folded-ribbon depth of the
 * original chrome logo without any gradients.
 */

const MARK_VIEWBOX = '195 160 725 595';

interface BrandMarkProps {
  className?: string;
  /** Accessible name; omit when the mark sits next to visible text. */
  title?: string;
}

export function BrandMark({ className = 'h-6 w-auto', title }: BrandMarkProps) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      fill="currentColor"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {/* L: front face */}
      <path d="M207 323 L385 202 L312 332 L312 604 L535 604 L645 707 L290 707 L207 660 Z" />
      {/* L: folded inner face */}
      <path d="M312 332 L385 202 L385 548 L312 604 Z" opacity="0.42" />
      {/* R: top arm and bowl, cut along the leg */}
      <path d="M457 168 L770 336 C842 375 850 455 786 494 L722 534 L700 548 L614 480 L700 480 C744 479 750 444 712 425 L457 296 Z" />
      {/* R: leg */}
      <path d="M517 553 L597 492 L910 742 L748 742 Z" />
    </svg>
  );
}

interface BrandLockupProps {
  className?: string;
  markClassName?: string;
}

/** Mark | LAUKIK / RATHOD, matching the stacked brand sheet. */
export function BrandLockup({ className = '', markClassName = 'h-7 w-auto' }: BrandLockupProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark className={markClassName} />
      <span aria-hidden="true" className="h-6 w-px bg-current opacity-30" />
      <span className="flex flex-col font-sans text-[9.5px] font-medium uppercase leading-[1.25] tracking-[0.34em]">
        <span>Laukik</span>
        <span>Rathod</span>
      </span>
    </span>
  );
}
