import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { Radar, ShieldCheck, Target } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

const PRICING_PLANS = [
  {
    name: "Starter",
    audience: "Single product",
    price: "Custom",
    color: "var(--brutal-paper-deep)",
    icon: Target,
    description: "For teams that want autonomous pentesting on one focused attack surface.",
    features: [
      "Public attack surface discovery",
      "Automated exploit validation",
      "Evidence-backed findings",
      "Fix guidance and retesting",
    ],
    cta: "Start Now",
    featured: false,
  },
  {
    name: "Growth",
    audience: "Continuous security",
    price: "Custom",
    color: "var(--brutal-lime)",
    icon: Radar,
    description: "For teams running recurring tests across multiple apps, APIs, and releases.",
    features: [
      "Everything in Starter",
      "Scheduled continuous testing",
      "GitHub, Jira, and Slack workflows",
      "Executive and technical reports",
      "Priority triage support",
    ],
    cta: "Start Now",
    featured: true,
  },
  {
    name: "Enterprise",
    audience: "Scale + compliance",
    price: "Custom",
    color: "var(--brutal-paper-deep)",
    icon: ShieldCheck,
    description: "For organizations with complex scopes, compliance needs, and custom workflows.",
    features: [
      "Everything in Growth",
      "Custom scoping and testing windows",
      "SSO, SCIM, and audit logging",
      "Dedicated security engineer",
      "SLA-backed response times",
    ],
    cta: "Talk to Sales",
    featured: false,
  },
] as const;

function PricingLabel({ children }: { children: string }) {
  return (
    <span className="sui-prize-label">
      <span>#</span>
      <strong>{children}</strong>
      <span>{"}"}</span>
    </span>
  );
}

export function Prizes() {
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
    <section id="pricing" className="sui-prizes-section" aria-labelledby="pricing-heading">
      <div className="sui-prizes-inner">
        <motion.div {...reveal(0)} className="sui-prizes-title">
          <h2 id="pricing-heading">Pricing</h2>
          <div>
            <h3>Plans for autonomous pentesting</h3>
            <p>Scoped to your attack surface, testing cadence, and required security workflows.</p>
          </div>
        </motion.div>

        <div className="sui-pricing-plans" aria-label="Qowa pricing plans">
          {PRICING_PLANS.map((plan, index) => {
            const PlanIcon = plan.icon;

            return (
              <motion.article
                key={plan.name}
                {...reveal(0.08 + index * 0.05)}
                className={`sui-pricing-card${plan.featured ? " sui-pricing-card--featured" : ""}`}
                style={
                  {
                    "--prize-color": plan.color,
                    "--tile-delay": `${index * -1.4}s`,
                  } as CSSProperties
                }
              >
                <div className="sui-pricing-card__top">
                  <PricingLabel>{plan.audience}</PricingLabel>
                  {plan.featured && <span className="sui-pricing-card__badge">Most popular</span>}
                  <span className="sui-pricing-card__tile" aria-hidden="true">
                    <PlanIcon strokeWidth={1.75} />
                  </span>
                  <h3>{plan.name}</h3>
                  <p>{plan.description}</p>
                </div>

                <div className="sui-pricing-card__price">
                  <span>{plan.price}</span>
                  <small>pricing</small>
                </div>

                <ul className="sui-pricing-card__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <a
                  href="https://app.qowa.ai/login"
                  target="_blank"
                  rel="noreferrer"
                  className="sui-pricing-card__cta"
                >
                  {plan.cta}
                </a>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
