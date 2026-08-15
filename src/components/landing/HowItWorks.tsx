import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { FileText, RefreshCw, ShieldCheck, Swords, Target, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

/** How long each step stays highlighted before the cycle advances. */
const CYCLE_MS = 2600;

type Step = {
  number: string;
  title: string;
  text: string;
  icon: LucideIcon;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Target",
    text: "Enter your domain. AI agents scope your full attack surface and enumerate all endpoints in seconds.",
    icon: Target,
  },
  {
    number: "02",
    title: "Attack",
    text: "100+ real exploits launched. SQL injection, XSS, auth bypass, RCE, IDOR, privilege escalation, and more.",
    icon: Swords,
  },
  {
    number: "03",
    title: "Validate",
    text: "Every finding confirmed with proof-of-concept exploit evidence. Zero false positives. Only real, reproducible findings.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Report",
    text: "Comprehensive report with risk scores, PoC evidence, severity ratings, and prioritized remediation.",
    icon: FileText,
  },
  {
    number: "05",
    title: "Fix",
    text: "Apply production-ready code fixes delivered alongside every finding. No guesswork, just working code.",
    icon: Wrench,
  },
  {
    number: "06",
    title: "Verify",
    text: "Qowa re-tests every applied fix to confirm the finding is fully closed. Closed-loop security assurance.",
    icon: RefreshCw,
  },
];

export function HowItWorks() {
  const prefersReduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  /*
   * Auto-advance through the steps. Pauses while a card is hovered so the
   * cycle never fights the pointer, and clears the timer on unmount / whenever
   * the pause flag flips so no stray interval survives.
   */
  useEffect(() => {
    if (paused || prefersReduced) return;

    const id = setInterval(() => {
      setActive((current) => (current + 1) % STEPS.length);
    }, CYCLE_MS);

    return () => clearInterval(id);
  }, [paused, prefersReduced]);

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
    <section id="how-it-works" className="sui-how-section" aria-labelledby="how-heading">
      <div className="sui-how-inner">
        <motion.h2 {...reveal(0)} id="how-heading" className="sui-how-title">
          <span>Simple for You.</span>{" "}
          <span className="sui-how-title__accent">Powerful Under the Hood.</span>
        </motion.h2>

        {/* Mirrors the active card; decorative, so it is hidden from the a11y tree. */}
        <motion.div {...reveal(0.08)} className="sui-how-progress" aria-hidden="true">
          {STEPS.map((step, index) => (
            <span key={step.number} data-on={index <= active || undefined} />
          ))}
        </motion.div>

        <div className="sui-how-grid">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === active;

            return (
              <motion.article
                key={step.number}
                {...reveal(0.12 + index * 0.07)}
                className="sui-how-card"
                data-active={isActive || undefined}
                style={{ "--step-index": index } as CSSProperties}
                onMouseEnter={() => {
                  setPaused(true);
                  setActive(index);
                }}
                onMouseLeave={() => setPaused(false)}
              >
                <span className="sui-how-card__icon" aria-hidden="true">
                  <Icon strokeWidth={1.75} />
                </span>

                <span className="sui-how-card__step">Step {step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
