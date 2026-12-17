import { useEffect, useRef } from 'react';

/**
 * Light-mode pixel landscape above the footer: two layers of Sahyadri-style
 * hills with small trees, on a strip of speckled earth. Drawn at one canvas
 * pixel per 6px cell and scaled up with pixelated sampling; redrawn only when
 * the width changes.
 */

const CELL = 6;
const ROWS = 18; // 108px

type RGB = [number, number, number];

const hex = (c: string): RGB => {
  const n = Number.parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const FAR_HILL = hex('#C9CBDD');
const FAR_HILL_SHADE = hex('#B7BAD2');
const NEAR_HILL = hex('#9DB29A');
const NEAR_HILL_SHADE = hex('#86A083');
const TREE = hex('#5F7F5E');
const TRUNK = hex('#6B5A4A');
const EARTH = hex('#77706A');
const EARTH_SPECK = hex('#5E5853');
const FLOWER_RED = hex('#E82C20');
const FLOWER_LIGHT = hex('#F6F2E4');

// 4x4 Bayer matrix (0..1) for ordered dithering of the hill edges.
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((row) => row.map((v) => (v + 0.5) / 16));
const bayer = (x: number, y: number) => BAYER[y & 3][x & 3];

// Seeded PRNG so the landscape is identical on every render.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth 1D value noise for the ridge lines.
function valueNoise1D(seed: number, scale: number) {
  const rand = mulberry32(seed);
  const lattice = Array.from({ length: 512 }, () => rand());
  return (x: number) => {
    const p = x / scale;
    const i = Math.floor(p);
    const f = p - i;
    const a = lattice[((i % 512) + 512) % 512];
    const b = lattice[(((i + 1) % 512) + 512) % 512];
    return a + (b - a) * f * f * (3 - 2 * f);
  };
}

function drawGround(ctx: CanvasRenderingContext2D, cols: number) {
  const image = ctx.createImageData(cols, ROWS);
  const data = image.data;
  const put = (x: number, y: number, color: RGB) => {
    if (x < 0 || y < 0 || x >= cols || y >= ROWS) return;
    const i = (y * cols + x) * 4;
    data[i] = color[0];
    data[i + 1] = color[1];
    data[i + 2] = color[2];
    data[i + 3] = 255;
  };

  const far = valueNoise1D(21, 22);
  const farDetail = valueNoise1D(5, 7);
  const near = valueNoise1D(42, 14);
  const rand = mulberry32(99);
  const groundTop = ROWS - 3;

  for (let x = 0; x < cols; x += 1) {
    const farTop = Math.round(3 + (1 - far(x)) * 6 + (farDetail(x) - 0.5) * 2);
    for (let y = farTop; y < groundTop; y += 1) {
      if (y === farTop && bayer(x, y) > 0.5) continue;
      put(x, y, (x + y) % 7 === 0 ? FAR_HILL_SHADE : FAR_HILL);
    }

    const nearTop = Math.round(8 + (1 - near(x)) * 5);
    for (let y = nearTop; y < groundTop; y += 1) {
      if (y === nearTop && bayer(x + 1, y) > 0.6) continue;
      put(x, y, y > nearTop + 2 && bayer(x, y) < 0.3 ? NEAR_HILL_SHADE : NEAR_HILL);
    }

    for (let y = groundTop; y < ROWS; y += 1) {
      put(x, y, rand() < 0.16 ? EARTH_SPECK : EARTH);
    }
  }

  for (let x = 4; x < cols - 4; x += 9 + Math.floor(rand() * 16)) {
    const base = Math.round(8 + (1 - near(x)) * 5) + 1;
    put(x, base - 1, TRUNK);
    put(x, base - 2, TRUNK);
    for (let dy = -5; dy <= -3; dy += 1) {
      const half = dy === -5 ? 0 : 1;
      for (let dx = -half; dx <= half; dx += 1) put(x + dx, base + dy, TREE);
    }
  }

  for (let x = 2; x < cols; x += 5 + Math.floor(rand() * 9)) {
    put(x, groundTop - 1, rand() < 0.4 ? FLOWER_RED : FLOWER_LIGHT);
  }

  ctx.putImageData(image, 0, 0);
}

export function PixelGround() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const parent = canvas?.parentElement;
    if (!canvas || !ctx || !parent) return;

    let lastCols = 0;
    let frame = 0;

    const render = () => {
      frame = 0;
      const cols = Math.ceil(parent.clientWidth / CELL);
      if (cols === lastCols) return;
      lastCols = cols;
      canvas.width = cols;
      canvas.height = ROWS;
      canvas.style.width = `${cols * CELL}px`;
      canvas.style.height = `${ROWS * CELL}px`;
      drawGround(ctx, cols);
    };

    render();
    const observer = new ResizeObserver(() => {
      if (!frame) frame = window.requestAnimationFrame(render);
    });
    observer.observe(parent);
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="relative h-[108px] overflow-hidden pointer-events-none select-none">
      <canvas ref={canvasRef} className="absolute left-0 bottom-0" style={{ imageRendering: 'pixelated' }} />
    </div>
  );
}
