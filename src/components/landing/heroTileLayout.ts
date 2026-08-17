import { Bug, Code, LockOpen, ShieldCheck, Target, Terminal } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * The artboard is a fixed 648 x 880 design space, and the whole stage is scaled
 * to whatever room the hero column has. Every coordinate below lives in that
 * space, so the composition keeps its exact spacing at any viewport width
 * instead of drifting into overlap — the tiles shrink together as one piece.
 *
 * 1em on the artboard == 16 design px, so `x: 256` lands at `16em`.
 */
export const STAGE = { width: 648, height: 880, unit: 16 } as const;

/** Design px -> artboard em. */
export const em = (value: number) => `${value / STAGE.unit}em`;

export type HeroTileDef = {
  id: string;
  /** Read by screen readers via the stage's own label, not per tile. */
  label: string;
  icon: LucideIcon;
  /** Top-left of the tile box, in design px. */
  x: number;
  y: number;
  /** Tile edge in design px. Varying it keeps the cluster from reading as a grid. */
  size: number;
  /** Resting tilt, deg. Kept inside the -8..+8 the design calls for. */
  rotate: number;
  /** The single lime tile. Exactly one of these should be true. */
  accent?: boolean;
  /** Parallax weight for the pointer-follow effect. */
  depth: number;
  /** Continuous float: travel in design px, cycle seconds, start offset seconds. */
  float: { distance: number; duration: number; delay: number };
};

/**
 * Six tiles, scattered rather than gridded: two loose diagonals that overlap at
 * the edges, echoing the arrangement the keycaps used to sit in. Sizes and
 * rotations alternate direction so no two neighbours lean the same way.
 *
 * Float delays are all different (and negative, so every tile starts part-way
 * through its own cycle) — without that the six would bob in unison and the
 * whole cluster would read as one moving block.
 */
export const HERO_TILES: HeroTileDef[] = [
  {
    id: "bug",
    label: "Vulnerability found",
    icon: Bug,
    x: 45,
    y: 125,
    size: 188,
    rotate: -7,
    depth: 0.95,
    float: { distance: 10, duration: 4.6, delay: -0.4 },
  },
  {
    id: "terminal",
    label: "Exploit run",
    icon: Terminal,
    x: 215,
    y: 55,
    size: 204,
    rotate: 6,
    accent: true,
    depth: 1.35,
    float: { distance: 9, duration: 4.2, delay: -2.3 },
  },
  {
    id: "lock-open",
    label: "Weak point opened",
    icon: LockOpen,
    x: 400,
    y: 235,
    size: 176,
    rotate: -5,
    depth: 1.1,
    float: { distance: 8, duration: 5, delay: -1.1 },
  },
  {
    id: "target",
    label: "Target in scope",
    icon: Target,
    x: 168,
    y: 300,
    size: 196,
    rotate: 8,
    depth: 1.25,
    float: { distance: 10, duration: 4.4, delay: -3.2 },
  },
  {
    id: "shield-check",
    label: "Fix verified",
    icon: ShieldCheck,
    x: 350,
    y: 440,
    size: 190,
    rotate: -6,
    depth: 0.82,
    float: { distance: 9, duration: 4.8, delay: -1.8 },
  },
  {
    id: "code",
    label: "Fix delivered as code",
    icon: Code,
    x: 84,
    y: 460,
    size: 180,
    rotate: 5,
    depth: 1.05,
    float: { distance: 8, duration: 4.5, delay: -2.9 },
  },
];
