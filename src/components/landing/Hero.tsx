import { motion } from "framer-motion";
import type { CSSProperties, PointerEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Logo } from "@/components/ui/Logo";
import { useBookDemo } from "./bookDemoStore";
import { HeroTile } from "./HeroTiles";
import { HERO_TILES } from "./heroTileLayout";

const EASE = [0.16, 1, 0.3, 1] as const;

/*
 * Pointer parallax budget.
 *
 * The reference keeps its hero tiles completely static — probing the live page
 * returns `transform: none`, no hover rules and no reaction to mousemove — so
 * this stays deliberately tiny: a hint of depth, not a drift. The old version
 * also tilted the whole board with rotateX/rotateY under a 1200px perspective,
 * which is what made the tiles sweep across the stage.
 */
const MAX_BOARD_SHIFT = 3;
const MAX_TILE_SHIFT = 8;
/** Per-frame approach rate toward the pointer; this is the easing. */
const DAMPING = 0.12;
/** Below this the motion is invisible, so the loop parks itself. */
const SETTLE_EPSILON = 0.0004;

const NAV_ITEMS = [
  { label: "Overview", id: "overview", accent: "var(--brutal-ink)" },
  { label: "Why join us?", id: "why-join", accent: "var(--brutal-ink)" },
  { label: "What We Test", id: "tracks", accent: "var(--brutal-ink)" },
  { label: "Pricing", id: "pricing", accent: "var(--brutal-ink)" },
] as const;

function DottedArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 23 24" aria-hidden="true">
      <circle cx="1.5" cy="12.1" r="1.36" fill="currentColor" />
      <circle cx="4.8" cy="12.1" r="1.36" fill="currentColor" />
      <circle cx="8.1" cy="12.1" r="1.36" fill="currentColor" />
      <circle cx="11.35" cy="12.08" r="1.36" fill="currentColor" />
      <circle cx="14.63" cy="12.08" r="1.36" fill="currentColor" />
      <circle cx="17.9" cy="12.08" r="1.36" fill="currentColor" />
      <circle cx="21.2" cy="12.08" r="1.36" fill="currentColor" />
      <circle cx="17.9" cy="15.25" r="1.36" fill="currentColor" />
      <circle cx="14.63" cy="18.49" r="1.36" fill="currentColor" />
      <circle cx="11.35" cy="21.82" r="1.36" fill="currentColor" />
      <circle cx="17.9" cy="8.9" r="1.36" fill="currentColor" />
      <circle cx="14.63" cy="5.66" r="1.36" fill="currentColor" />
      <circle cx="11.35" cy="2.33" r="1.36" fill="currentColor" />
    </svg>
  );
}

export function Hero() {
  const prefersReduced = usePrefersReducedMotion();
  const bookDemo = useBookDemo();
  const artRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>();
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activeNav, setActiveNav] = useState("overview");

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActiveNav(visible.target.id);
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: [0.08, 0.2, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /*
   * Tiles are looked up once, not re-queried every frame. The previous version
   * ran querySelectorAll inside the rAF callback and wrote two custom
   * properties to ~14 nodes on every tick.
   */
  const tilesRef = useRef<{ el: HTMLElement; depth: number }[]>([]);
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const art = artRef.current;
    if (!art) return;

    const nodes = Array.from(art.querySelectorAll<HTMLElement>("[data-depth]"));
    const maxDepth = nodes.reduce((max, node) => Math.max(max, Number(node.dataset.depth ?? 1)), 1);

    tilesRef.current = nodes.map((el) => ({
      el,
      // Normalised so the deepest tile moves MAX_TILE_SHIFT and the rest less.
      depth: Number(el.dataset.depth ?? 1) / maxDepth,
    }));
  }, []);

  /**
   * Eases the stage toward the pointer one frame at a time and parks itself
   * once it arrives. Doing the easing here — rather than with a CSS transition
   * on `transform` — is the fix for the jank: a transition restarts on every
   * mousemove, so the browser was interpolating a 0.28s spring from a new start
   * value 60+ times a second and the tiles lagged behind the cursor.
   */
  const step = () => {
    const art = artRef.current;
    if (!art) return;

    const target = pointerRef.current;
    const current = currentRef.current;
    const dx = target.x - current.x;
    const dy = target.y - current.y;

    if (Math.abs(dx) < SETTLE_EPSILON && Math.abs(dy) < SETTLE_EPSILON) {
      current.x = target.x;
      current.y = target.y;
      frameRef.current = undefined;
      return;
    }

    current.x += dx * DAMPING;
    current.y += dy * DAMPING;

    art.style.setProperty("--mouse-x", `${(current.x * MAX_BOARD_SHIFT * 2).toFixed(2)}px`);
    art.style.setProperty("--mouse-y", `${(current.y * MAX_BOARD_SHIFT * 2).toFixed(2)}px`);

    for (const tile of tilesRef.current) {
      const shift = MAX_TILE_SHIFT * 2 * tile.depth;
      tile.el.style.setProperty("--parallax-x", `${(current.x * shift).toFixed(2)}px`);
      tile.el.style.setProperty("--parallax-y", `${(current.y * shift).toFixed(2)}px`);
    }

    frameRef.current = requestAnimationFrame(step);
  };

  const startLoop = () => {
    if (frameRef.current === undefined) frameRef.current = requestAnimationFrame(step);
  };

  /*
   * Successive moves within a frame just overwrite the target, so the pointer
   * is sampled at most once per frame no matter how fast the mouse travels.
   */
  const handleArtPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !artRef.current) return;

    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    };

    startLoop();
  };

  const resetArtPointer = () => {
    if (prefersReduced) return;
    // Ease back to centre through the same loop rather than snapping.
    pointerRef.current = { x: 0, y: 0 };
    startLoop();
  };

  return (
    <section id="overview" className="sui-page" aria-label="Sui Overflow 2026 hero">
      <motion.header
        initial={prefersReduced ? false : { y: -18, opacity: 0 }}
        animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE }}
        className={`sui-topbar ${activeNav === "overview" ? "" : "sui-topbar--dark"}`}
      >
        <a href="#overview" className="sui-topbar__brand" aria-label="Qowa — back to top">
          <Logo className="sui-topbar__logo" />
        </a>
        <a
          href="https://app.qowa.ai/login"
          target="_blank"
          rel="noreferrer"
          className="sui-topbar__signin"
        >
          Sign in
        </a>
      </motion.header>

      <main className="sui-hero">
        <div className="sui-hero__copy">
          <motion.div {...reveal(0.05)} className="sui-hero__stack">
            <div>
              <h1 className="sui-hero__title">
                Autonomous
                <br />
                <span className="sui-hero__title-line">Finding Pentesting</span>
              </h1>
            </div>

            <div className="sui-hero__pitch">
              <h2>Your Hacker to Ensure You Are Secure</h2>
              <p>
                Orchestrated agents that run real attacks, find findings, and generate fixes
                to secure your apps. Testing like elite pentesters, at machine scale.
              </p>
            </div>
          </motion.div>

          <motion.div {...reveal(0.18)} className="sui-hero__actions">
            <a
              href="https://app.qowa.ai/login"
              target="_blank"
              rel="noreferrer"
              className="sui-button"
            >
              <span>Start Now</span>
              <span className="sui-button__icon">
                <DottedArrow />
              </span>
            </a>
            <p className="sui-hero__signin">
              Already a user?{" "}
              <a href="https://app.qowa.ai/login" target="_blank" rel="noreferrer">
                Sign in
              </a>
            </p>
          </motion.div>
        </div>

        <motion.div
          {...(prefersReduced
            ? {}
            : {
                initial: { opacity: 0, x: 70 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 1, delay: 0.12, ease: EASE },
              })}
          className="sui-hero__art"
          onPointerMove={handleArtPointerMove}
          onPointerLeave={resetArtPointer}
          aria-hidden="true"
        >
          <div className="sui-grid-bg" />
          <div className="sui-artboard" ref={artRef}>
            {HERO_TILES.map((def, index) => (
              <HeroTile key={def.id} def={def} index={index} />
            ))}
          </div>
        </motion.div>
      </main>

      <motion.nav
        initial={prefersReduced ? false : { y: 24, opacity: 0 }}
        animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.5, ease: EASE }}
        className="sui-bottom-nav"
        aria-label="Section navigation"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeNav === item.id ? "is-active" : undefined}
            style={{ "--nav-accent": item.accent } as CSSProperties}
            /*
             * Only the active-state update is ours; the jump itself is left to
             * the browser's native anchor navigation.
             *
             * A scripted smooth scrollIntoView fights the page's mandatory
             * scroll-snap — the snap engine re-targets mid-animation and can
             * land several panels past the one that was clicked. The native
             * anchor path cooperates with snap, and honours both
             * `scroll-behavior: smooth` and the reduced-motion override that
             * turns it off, so nothing is lost by dropping the handler.
             */
            onClick={() => setActiveNav(item.id)}
          >
            <span>{item.label}</span>
            {activeNav === item.id && (
              <motion.span layoutId="sui-nav-active" className="sui-nav-active" />
            )}
          </a>
        ))}
        {/* A button, not an anchor: there is no #book-demo section to link to. */}
        <button type="button" className="sui-bottom-nav__cta" onClick={bookDemo.open}>
          <span>Book Demo</span>
          <DottedArrow />
        </button>
      </motion.nav>
    </section>
  );
}
