import { useEffect, useRef } from 'react';

/**
 * Pixel-square cursor trail for the light theme.
 * Squares snap to a small lattice, then fade out. Draws on one fixed canvas
 * that ignores pointer events, and only animates while squares are alive.
 */

// Swap these to retune the trail (e.g. to a periwinkle palette).
const TRAIL_COLORS = ['#E82C20', '#F08A80', '#F6B8B1', '#C9C7C0'];
const CELL = 8; // lattice size in CSS px; squares snap to it
const SPAWN_DISTANCE = 18; // px the cursor must travel before a new square
const LIFETIME_MS = 750;
const MAX_SQUARES = 48;

interface Square {
  x: number;
  y: number;
  size: number;
  color: string;
  born: number;
}

interface PixelCursorTrailProps {
  enabled: boolean;
}

export function PixelCursorTrail({ enabled }: PixelCursorTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const squares: Square[] = [];
    let frame = 0;
    let lastX = Number.NaN;
    let lastY = Number.NaN;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const snap = (value: number) => Math.round(value / CELL) * CELL;

    const spawn = (x: number, y: number, now: number) => {
      // One square near the cursor, sometimes a second scattered one cell further.
      const count = Math.random() < 0.35 ? 2 : 1;
      for (let i = 0; i < count; i += 1) {
        const spread = i === 0 ? 1 : 3;
        const offsetX = (Math.floor(Math.random() * (spread * 2 + 1)) - spread) * CELL;
        const offsetY = (Math.floor(Math.random() * (spread * 2 + 1)) - spread) * CELL;
        squares.push({
          x: snap(x) + offsetX + CELL,
          y: snap(y) + offsetY + CELL,
          size: Math.random() < 0.3 ? CELL * 1.5 : CELL,
          color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
          born: now,
        });
      }
      if (squares.length > MAX_SQUARES) squares.splice(0, squares.length - MAX_SQUARES);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = squares.length - 1; i >= 0; i -= 1) {
        const sq = squares[i];
        const age = (now - sq.born) / LIFETIME_MS;
        if (age >= 1) {
          squares.splice(i, 1);
          continue;
        }
        // Hold briefly, then fade in stepped increments for a pixel feel.
        const fade = age < 0.35 ? 1 : 1 - (age - 0.35) / 0.65;
        ctx.globalAlpha = Math.round(fade * 4) / 4 * 0.85;
        ctx.fillStyle = sq.color;
        ctx.fillRect(sq.x, sq.y, sq.size, sq.size);
      }
      ctx.globalAlpha = 1;
      frame = squares.length > 0 ? window.requestAnimationFrame(draw) : 0;
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const { clientX: x, clientY: y } = event;
      if (Number.isNaN(lastX) || Math.hypot(x - lastX, y - lastY) >= SPAWN_DISTANCE) {
        lastX = x;
        lastY = y;
        spawn(x, y, performance.now());
        if (!frame) frame = window.requestAnimationFrame(draw);
      }
    };

    const handleLeave = () => {
      lastX = Number.NaN;
      lastY = Number.NaN;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      if (frame) window.cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45]"
    />
  );
}
