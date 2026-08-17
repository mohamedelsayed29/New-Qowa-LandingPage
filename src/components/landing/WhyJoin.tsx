import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Entrance timing borrowed from overflow.sui.io, which runs this section's
 * reveals at 0.4–0.525s on a power-style ease.
 *
 * The reference itself does NOT stagger the cards in — it scrubs columns 2 and
 * 3 upward (`yPercent: -40` / `-100`) as you scroll, and fades a skeleton
 * loader off the text. That parallax is exactly what pushed the columns out of
 * line here, so it is deliberately not reproduced: the cards now sit on a true
 * grid and reveal in sequence instead.
 */
const REVEAL_DURATION = 0.525;
const STAGGER = 0.08;

const REASONS = [
  {
    number: "01",
    color: "var(--brutal-paper)",
    text: "Access certified security experts and AI-assisted testing",
  },
  {
    number: "02",
    color: "var(--brutal-paper)",
    text: "Get a full report with actionable remediation steps",
  },
  {
    number: "03",
    color: "var(--brutal-paper)",
    text: "Work with a team trusted across mobile, web, cloud, and infrastructure",
  },
  {
    number: "04",
    color: "var(--brutal-paper)",
    text: "Receive continuous support and re-testing after fixes",
  },
  {
    number: "05",
    color: "var(--brutal-paper)",
    text: "Put your security posture in front of stakeholders with audit-ready documentation",
  },
] as const;

export function WhyJoin() {
  const prefersReduced = usePrefersReducedMotion();

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 34 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.28 },
          transition: { duration: 0.75, delay, ease: EASE },
        };

  return (
    <section id="why-join" className="sui-why-section">
      <div className="sui-why-inner">
        <motion.h2 {...reveal(0)} className="sui-why-title">
          Why choose Qowa for your
          <br />
          security testing?
        </motion.h2>

        <motion.p {...reveal(0.12)} className="sui-why-copy">
          Qowa delivers AI-enabled offensive security testing across your entire attack
          surface, with expert-led assessments designed to uncover real vulnerabilities
          before attackers do.
        </motion.p>
      </div>

      <div className="sui-reason-stage" aria-label="Why teams choose Qowa">
        {REASONS.map((reason, index) => (
          <motion.article
            key={reason.number}
            className="sui-reason-card"
            style={{ "--reason-color": reason.color } as CSSProperties}
            {...(prefersReduced
              ? {}
              : {
                  initial: { opacity: 0, y: 28 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.3 },
                  transition: {
                    duration: REVEAL_DURATION,
                    delay: index * STAGGER,
                    ease: EASE,
                  },
                })}
          >
            <span className="sui-reason-card__number">{reason.number}</span>
            <p>{reason.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
