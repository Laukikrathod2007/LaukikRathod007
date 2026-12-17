import { useEffect, useState } from 'react';

/**
 * Fixed left-edge section rail (wide screens only).
 * Each item covers one or more page sections; the item whose sections the
 * reader is currently in gets a dashed, accent-colored marker.
 * Hidden below 1360px, where the page margin is too narrow for it.
 * Labels are always visible from 1536px; between 1360px and 1536px only the
 * dashes show, and a label appears on hover or keyboard focus.
 */

const RAIL_ITEMS = [
  { label: 'Intro', href: '#top', sections: ['top'] },
  { label: 'Journey', href: '#experience', sections: ['experience'] },
  { label: 'Work', href: '#work', sections: ['work'] },
  { label: 'Stack', href: '#stack', sections: ['stack', 'research'] },
  { label: 'Recognition', href: '#milestones', sections: ['highlights', 'milestones', 'communities'] },
  { label: 'Me', href: '#academics', sections: ['academics', 'about'] },
  { label: 'Contact', href: '#contact', sections: ['contact'] },
] as const;

const ACTIVE_OFFSET = 160; // matches the navbar's active-section threshold

export function SectionRail() {
  const [activeLabel, setActiveLabel] = useState<string>(RAIL_ITEMS[0].label);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      let current: string = RAIL_ITEMS[0].label;
      for (const item of RAIL_ITEMS) {
        for (const id of item.sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= ACTIVE_OFFSET) {
            current = item.label;
          }
        }
      }
      // At the very bottom the contact section may never reach the threshold.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActiveLabel(atBottom ? 'Contact' : current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="section-rail hidden min-[1360px]:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 flex-col gap-3.5 font-mono text-[10.5px] uppercase tracking-[0.08em]"
    >
      {RAIL_ITEMS.map((item) => {
        const active = item.label === activeLabel;
        return (
          <a
            key={item.label}
            href={item.href}
            aria-current={active ? 'location' : undefined}
            data-active={active || undefined}
            className="section-rail-item group flex items-center gap-2.5 py-0.5 text-[#737378] dark:text-[#8E8E93] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA] data-[active]:text-[#E82C20] dark:data-[active]:text-[#FF3B2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20]"
          >
            <span aria-hidden="true" className="section-rail-mark shrink-0" />
            <span className="section-rail-label whitespace-nowrap">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
