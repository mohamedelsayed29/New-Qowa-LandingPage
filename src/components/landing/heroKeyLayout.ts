import type { KEY_LETTERS } from "./heroKeyArt";

/**
 * The artboard is a fixed 648 x 880 design space (the same one the reference
 * hero is drawn in). Every coordinate below is in that space, and the whole
 * stage is scaled to whatever room the hero column has — so the composition
 * keeps its exact spacing at any viewport instead of drifting into overlap.
 *
 * 1em on the artboard == 16 design px, so `x: 256` lands at `16em`.
 */
export const STAGE = { width: 648, height: 880, unit: 16 } as const;

/** Design px -> artboard em. */
export const em = (value: number) => `${value / STAGE.unit}em`;

/**
 * Tile size is fixed at 200x200 design px. The tilt of each tile is baked into
 * its SVG geometry, so the boxes stay axis-aligned and the gaps below are the
 * real gaps you see — that is what keeps the tiles from cutting into each other.
 */
export const KEY_SIZE = 200;

export type HeroKeyDef = {
  /** Matches the ids in heroKeyArt.ts. */
  id: keyof typeof KEY_LETTERS;
  letter: string;
  /** Top-left of the 200x200 tile box, in design px. */
  x: number;
  y: number;
  /** Parallax weight for the pointer-follow effect. */
  depth: number;
  /** Continuous float: travel in design px, tilt in deg, seconds. */
  float: { distance: number; tilt: number; duration: number; delay: number };
};

export const HERO_KEYS: HeroKeyDef[] = [
  // OVER — upper row, stepping down to the right.
  { id: "o-1", letter: "O", x: -20, y: 200, depth: 0.95, float: { distance: 12, tilt: 1.2, duration: 6.2, delay: -0.4 } },
  { id: "v", letter: "V", x: 80, y: 320, depth: 1.18, float: { distance: 9, tilt: -0.9, duration: 5.4, delay: -1.3 } },
  { id: "e", letter: "E", x: 256, y: 304, depth: 1.3, float: { distance: 14, tilt: 1.4, duration: 6.8, delay: -2.1 } },
  { id: "r", letter: "R", x: 432, y: 272, depth: 1.42, float: { distance: 10, tilt: -1.1, duration: 5.9, delay: -3.4 } },
  // FLOW — lower row.
  { id: "f", letter: "F", x: -40, y: 512, depth: 0.78, float: { distance: 11, tilt: 0.8, duration: 7.1, delay: -0.9 } },
  { id: "l", letter: "L", x: 128, y: 496, depth: 1.05, float: { distance: 13, tilt: -1.3, duration: 6, delay: -2.7 } },
  { id: "o-2", letter: "O", x: 304, y: 472, depth: 1.22, float: { distance: 9, tilt: 1, duration: 5.6, delay: -4.1 } },
  { id: "w", letter: "W", x: 416, y: 576, depth: 0.88, float: { distance: 12, tilt: -0.7, duration: 6.6, delay: -1.9 } },
];
