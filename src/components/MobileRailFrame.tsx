import type { ReactNode } from 'react';

interface MobileRailFrameProps {
  children: ReactNode;
  className?: string;
  topCrosshairs?: boolean;
}

export function MobileRailFrame({
  children,
  className = '',
  topCrosshairs = true,
}: MobileRailFrameProps) {
  return (
    <div
      className={`relative mx-3 max-w-[1240px] border-x border-dashed border-[#0E0E0F]/15 dark:border-[#EDEDEA]/15 px-4 md:mx-auto md:px-8 ${className}`}
    >
      {topCrosshairs && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-[7px] -left-[4.5px] z-20 font-mono text-[11px] leading-none text-[#0E0E0F]/35 dark:text-[#EDEDEA]/35"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-[7px] -right-[4.5px] z-20 font-mono text-[11px] leading-none text-[#0E0E0F]/35 dark:text-[#EDEDEA]/35"
          >
            +
          </span>
        </>
      )}
      {children}
    </div>
  );
}
