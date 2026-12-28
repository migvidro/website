import type { Hill } from '../lib/contours';

// The map is drawn on a 640 by 900 grid, then stretched to fit the page.
export const mapSize = { width: 640, height: 900 };

export const hills: Hill[] = [
  { x: 450, y: 190, radiusX: 200, radiusY: 210, height: 1.15 },
  { x: 150, y: 560, radiusX: 180, radiusY: 170, height: 0.65 },
  { x: 600, y: 760, radiusX: 170, radiusY: 160, height: 0.5 },
  { x: 50, y: 90, radiusX: 130, radiusY: 140, height: 0.42 },
  { x: 260, y: 900, radiusX: 160, radiusY: 110, height: 0.35 },
];

/** Where each job sits on the map. The keys are the job ids from jobs.ts. */
export const stops: Record<string, { x: number; y: number }> = {
  syngenta: { x: 390, y: 320 },
  stars: { x: 285, y: 560 },
  teknisa: { x: 140, y: 640 },
  'teknisa-intern': { x: 90, y: 800 },
};

// SVG paths: M moves to a point, C draws a curve, S continues it smoothly.
/** The trail walked so far, passing through every stop. */
export const trailPath =
  'M90 800C170 770 70 690 140 640S270 660 285 560S220 450 310 420S410 420 390 320';
/** The way ahead, from the current job to the summit. Drawn as dots. */
export const nextPath = 'M390 320C380 260 440 260 450 190';
