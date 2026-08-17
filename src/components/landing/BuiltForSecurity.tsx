import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { CircleCheck, Globe, Swords, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useBookDemo } from "./bookDemoStore";

const EASE = [0.16, 1, 0.3, 1] as const;

type Pillar = {
  number: string;
  label: string;
  title: string;
  text: string;
  icon: LucideIcon;
  color: string;
};

const PILLARS: Pillar[] = [
  {
    number: "01",
    label: "Full coverage",
    title: "Comprehensive App Coverage",
    text: "Tests APIs, web apps, networks, GitHub/GitLab code, and CI/CD pipelines. Cover your full attack surface easily with confidence.",
    icon: Globe,
    color: "var(--brutal-paper)",
  },
  {
    number: "02",
    label: "Real exploits",
    title: "Real-World Attacks",
    text: "Launches actual exploits to validate findings like elite penetration testers. 100+ attack types, not simulations.",
    icon: Swords,
    color: "var(--brutal-paper)",
  },
  {
    number: "03",
    label: "Zero noise",
    title: "Validated Findings Only",
    text: "Every finding includes PoC exploit evidence. Zero false positives. You only see what's real and confirmed exploitable.",
    icon: CircleCheck,
    color: "var(--brutal-paper)",
  },
  {
    number: "04",
    label: "Fix code",
    title: "Production-Ready Fix Code",
    text: "Delivers detailed reports with validated findings and generates production-ready code fixes automatically.",
    icon: Wrench,
    color: "var(--brutal-paper)",
  },
];

/** Same chip device the pricing labels use. */
function PillarLabel({ children }: { children: string }) {
  return (
    <span className="sui-prize-label">
      <span>#</span>
      <strong>{children}</strong>
      <span>{"}"}</span>
    </span>
  );
}

export function BuiltForSecurity() {
  const prefersReduced = usePrefersReducedMotion();
  const bookDemo = useBookDemo();

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 34 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.72, delay, ease: EASE },
        };

  return (
    <section id="built-for-security" className="sui-built-section" aria-labelledby="built-heading">
      <div className="sui-built-inner">
        <motion.div {...reveal(0)} className="sui-built-head">
          <h2 id="built-heading">Built for Real Security</h2>
          <p>
            Qowa doesn&apos;t hypothesize findings. It launches actual exploits. If a hacker
            could find it, Qowa finds it first, shows you exactly how, and delivers specific
            remediation.
          </p>
        </motion.div>

        <div className="sui-built-grid" aria-label="How Qowa tests">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.number}
                {...reveal(0.08 + index * 0.08)}
                className="sui-award-card sui-built-card"
                style={
                  {
                    "--award-color": pillar.color,
                    "--tile-delay": `${index * -1.6}s`,
                  } as CSSProperties
                }
              >
                <PillarLabel>{pillar.label}</PillarLabel>

                <span className="sui-award-card__tile" aria-hidden="true">
                  <Icon strokeWidth={1.75} />
                </span>

                <div>
                  <span className="sui-built-card__number">{pillar.number}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div {...reveal(0.4)} className="sui-built-actions">
          <button type="button" className="sui-built-cta" onClick={bookDemo.open}>
            <span>Start Testing</span>
            <span className="sui-built-cta__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25">
                <path d="M4 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
