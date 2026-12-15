/**
 * Anonymized concept geometry for the ground-up construction walkthrough.
 *
 * Plan-view rectangles in feet (x0, y0, x1, y1) for one single-storey concept
 * house, and its wall openings. Only shapes and sizes are kept: no address,
 * project or site details, lot lines, orientation, or room and fixture names.
 * It is an illustrative concept, not construction or permit drawings.
 */

export type Rect = [number, number, number, number];

export interface Opening {
  kind: 'door' | 'window';
  /** 'h' runs along x at y = line; 'v' runs along y at x = line. */
  ori: 'h' | 'v';
  line: number;
  from: number;
  to: number;
  /** Sill and head heights above the floor, in feet. */
  sill: number;
  head: number;
}

export const FOOTPRINT = { width: 30, depth: 40 } as const;

export const EXTERIOR_WALLS: Rect[] = [
  [0, 0, 30.0, 0.5],
  [0, 39.5, 30.0, 40.0],
  [0, 0, 0.5, 40.0],
  [29.5, 0, 30.0, 40.0],
];

export const INTERIOR_WALLS: Rect[] = [
  [8.333, 0.5, 8.667, 5.5],
  [14.333, 0.5, 14.667, 5.5],
  [8.5, 5.333, 14.5, 5.667],
  [0.5, 13.833, 11.5, 14.167],
  [15, 13.833, 29.5, 14.167],
  [11.333, 14, 11.667, 35],
  [14.833, 14, 15.167, 39.5],
  [0.5, 24.333, 11.5, 24.667],
  [0.5, 34.833, 15, 35.167],
  [11.5, 31.833, 15, 32.167],
  [15, 20.333, 29.5, 20.667],
  [15, 28.833, 29.5, 29.167],
  [22.833, 14, 23.167, 20.5],
  [0.5, 21.833, 7, 22.167],
  [6.833, 22, 7.167, 24.5],
  [0.5, 32.333, 7, 32.667],
  [6.833, 32.5, 7.167, 35],
  [24, 22.833, 29.5, 23.167],
  [23.833, 20.5, 24.167, 23],
  [24, 31.333, 29.5, 31.667],
  [23.833, 29, 24.167, 31.5],
];

export const OPENINGS: Opening[] = [
  { kind: 'door', ori: 'h', line: 0.25, from: 10.5, to: 13.5, sill: 0, head: 6.667 },
  { kind: 'door', ori: 'h', line: 0.25, from: 9.0, to: 10.5, sill: 0, head: 6.667 },
  { kind: 'door', ori: 'v', line: 29.75, from: 14.9, to: 17.9, sill: 0, head: 6.667 },
  { kind: 'window', ori: 'h', line: 0.25, from: 0.8, to: 5.8, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'v', line: 0.25, from: 6.0, to: 8.5, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'h', line: 0.25, from: 19.5, to: 24.5, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'v', line: 29.75, from: 3.0, to: 5.5, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'v', line: 29.75, from: 8.0, to: 10.5, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'v', line: 0.25, from: 17.5, to: 20.5, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'v', line: 0.25, from: 27.5, to: 30.5, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'v', line: 29.75, from: 24.0, to: 27.0, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'h', line: 39.75, from: 20.0, to: 25.0, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'v', line: 29.75, from: 33.5, to: 36.5, sill: 2.667, head: 6.667 },
  { kind: 'window', ori: 'h', line: 39.75, from: 9.5, to: 12.5, sill: 4.667, head: 6.667 },
];

/** Plate height of the concept walls, in feet. */
export const WALL_HEIGHT = 9;

