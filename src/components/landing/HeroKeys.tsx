import type { CSSProperties } from "react";
import {
  KEY_BASE_LEFT,
  KEY_BASE_RIGHT,
  KEY_LETTERS,
  KEY_STYLE,
  KEY_TOP_FACE,
  KEY_TOP_OUTLINE,
  KEY_VIEWBOX,
} from "./heroKeyArt";
import { em, type HeroKeyDef } from "./heroKeyLayout";

export function HeroKey({ def, index }: { def: HeroKeyDef; index: number }) {
  const { color, gradient } = KEY_STYLE[def.id];

  return (
    <div
      className="sui-key"
      data-depth={def.depth}
      style={
        {
          "--key-x": em(def.x),
          "--key-y": em(def.y),
          "--float-distance": em(def.float.distance),
          "--float-tilt": `${def.float.tilt}deg`,
          "--float-duration": `${def.float.duration}s`,
          "--float-delay": `${def.float.delay}s`,
          "--enter-delay": `${0.16 + index * 0.055}s`,
        } as CSSProperties
      }
    >
      <svg className="sui-key__svg" viewBox={KEY_VIEWBOX} fill="none" aria-hidden="true">
        <path fillRule="evenodd" clipRule="evenodd" fill="black" d={KEY_BASE_LEFT} />
        <path fillRule="evenodd" clipRule="evenodd" fill="black" d={KEY_BASE_RIGHT} />
        <path fillRule="evenodd" clipRule="evenodd" fill={color} d={KEY_TOP_FACE} />
        <path fillRule="evenodd" clipRule="evenodd" fill="black" d={KEY_TOP_OUTLINE} />
        <path fill="black" d={KEY_LETTERS[def.id]} />
      </svg>
      {/* Sits behind the SVG and shows through the open right-hand edge. */}
      <img className="sui-key__gradient" src={`/keys/key-${gradient}-bg.png`} alt="" aria-hidden="true" />
    </div>
  );
}
