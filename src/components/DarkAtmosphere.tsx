import { useEffect, useRef } from 'react';

/**
 * Dark-theme backdrop: pitch black with a faint neutral lift at the top, a
 * barely visible grid that fades out, film grain and a vignette, all on one
 * fixed layer behind the page. With a mouse, a subtle spotlight brightens the
 * grid around the cursor. Renders nothing in light mode.
 */
export function DarkAtmosphere({ enabled }: { enabled: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.setProperty('--spot', '1');
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    const onLeave = () => el.style.setProperty('--spot', '0');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} aria-hidden="true" className="atmo">
      <div className="atmo-bloom" />
      <div className="atmo-grid" />
      <div className="atmo-spot" />
      <div className="atmo-vignette" />
      <div className="atmo-grain" />
    </div>
  );
}
