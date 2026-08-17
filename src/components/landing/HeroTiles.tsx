import type { CSSProperties } from "react";
import { em, type HeroTileDef } from "./heroTileLayout";

/**
 * One brutalist tile: flat fill, thick ink border, hard offset shadow, and a
 * resting tilt.
 *
 * The three motion channels are kept on separate CSS properties so none of them
 * cancels another out:
 *   transform -> pointer parallax, eased per-frame in Hero.tsx (no transition)
 *   translate -> the idle float keyframes
 *   rotate    -> the resting tilt, which the float never touches
 *   scale     -> hover, the only channel that wants a CSS transition
 * Writing the tilt into `transform` alongside the parallax is what would make
 * the float flatten the tilt; on its own property it simply holds.
 */
export function HeroTile({ def, index }: { def: HeroTileDef; index: number }) {
  const Icon = def.icon;

  return (
    <div
      className={`sui-tile${def.accent ? " sui-tile--accent" : ""}`}
      data-depth={def.depth}
      style={
        {
          "--tile-x": em(def.x),
          "--tile-y": em(def.y),
          "--tile-size": em(def.size),
          "--tile-rotate": `${def.rotate}deg`,
          "--float-distance": em(def.float.distance),
          "--float-duration": `${def.float.duration}s`,
          "--float-delay": `${def.float.delay}s`,
          "--enter-delay": `${0.18 + index * 0.07}s`,
        } as CSSProperties
      }
    >
      <Icon className="sui-tile__icon" aria-hidden="true" strokeWidth={2.25} />
    </div>
  );
}
