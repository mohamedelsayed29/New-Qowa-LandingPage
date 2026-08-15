import { motion } from "framer-motion";
import type { MouseEvent } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { EventsGrid } from "./EventsGrid";

const EASE = [0.16, 1, 0.3, 1] as const;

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

/** Both CTAs point at sections further up this same page. */
const ACTIONS = [
  { label: "Book a Demo", target: "book-demo" },
  { label: "Explore Our Services", target: "tracks" },
] as const;

export function EventsLegacy() {
  const prefersReduced = usePrefersReducedMotion();

  /**
   * Same behaviour as the bottom nav: intercept the anchor so the jump is
   * smooth, but leave the href in place so the link still works without JS and
   * shows a real target on hover.
   */
  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.76, delay, ease: EASE },
        };

  return (
    <section id="events" className="sui-events-section" aria-labelledby="events-heading">
      <div className="sui-events-bg" aria-hidden="true">
        <EventsGrid />
      </div>

      <div className="sui-events-content">
        <motion.h2 {...reveal(0)} id="events-heading">
          Trusted offensive security,
          <br />
          engagement after engagement
        </motion.h2>
        <motion.p {...reveal(0.1)}>
          Qowa combines certified security experts with AI-assisted testing to uncover
          real vulnerabilities across mobile, web, cloud, and infrastructure — before
          attackers do.
        </motion.p>

        <motion.div {...reveal(0.18)} className="sui-events-actions">
          {ACTIONS.map((action) => (
            <a
              key={action.target}
              href={`#${action.target}`}
              className="sui-events-button"
              onClick={(event) => scrollToSection(event, action.target)}
            >
              <span>{action.label}</span>
              <span className="sui-events-button__icon">
                <DottedArrow />
              </span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
