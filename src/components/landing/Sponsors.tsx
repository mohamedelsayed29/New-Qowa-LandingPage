import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Brand marks are already drawn for a dark surface (green, teal and purple on
 * transparent), so they are shown as supplied — no white-out filter, which
 * would flatten them into identical silhouettes and lose the brand colour.
 *
 * `href` is optional: without one the card renders as a plain element rather
 * than a dead link, and the ↗ affordance is omitted.
 */
const BRANDS = [
  {
    name: "Alyi AI",
    logo: "/brands/alyi-ai.png",
    logoClass: "sui-sponsor-logo--alyi",
    accent: "#a5c93c",
    href: undefined as string | undefined,
  },
  {
    name: "Success Tools",
    logo: "/brands/success-tools.webp",
    logoClass: "sui-sponsor-logo--success",
    accent: "#4bbf9a",
    href: undefined as string | undefined,
  },
  {
    name: "Nawaqis",
    logo: "/brands/nawaqis.svg",
    logoClass: "sui-sponsor-logo--nawaqis",
    accent: "#563d96",
    href: undefined as string | undefined,
  },
] as const;

export function Sponsors() {
  const prefersReduced = usePrefersReducedMotion();

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 34 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.72, delay, ease: EASE },
        };

  return (
    <section id="sponsors" className="sui-sponsors-section" aria-labelledby="sponsors-heading">
      <div className="sui-sponsors-inner">
        <motion.h2 {...reveal(0)} id="sponsors-heading" className="sui-sponsors-heading">
          Trusted by
        </motion.h2>

        <div className="sui-sponsors-grid" aria-label="Partner brands">
          {BRANDS.map((brand, index) => {
            const content = (
              <>
                <span className="sui-sponsor-card__label">
                  {brand.name}
                  {brand.href && <span> [↗]</span>}
                </span>
                <img
                  src={brand.logo}
                  alt={brand.name}
                  loading="lazy"
                  className={`sui-sponsor-logo ${brand.logoClass}`}
                />
              </>
            );

            const style = { "--sponsor-accent": brand.accent } as CSSProperties;

            return brand.href ? (
              <motion.a
                key={brand.name}
                {...reveal(0.08 + index * 0.06)}
                href={brand.href}
                target="_blank"
                rel="noreferrer"
                className="sui-sponsor-card"
                style={style}
              >
                {content}
              </motion.a>
            ) : (
              <motion.div
                key={brand.name}
                {...reveal(0.08 + index * 0.06)}
                className="sui-sponsor-card"
                style={style}
              >
                {content}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
