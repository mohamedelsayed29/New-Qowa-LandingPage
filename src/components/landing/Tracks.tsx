import { motion, useScroll, useTransform } from "framer-motion";
import type { CSSProperties } from "react";
import { useRef } from "react";
import { Cloud, FileCode, Globe, Network, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Scroll-linked column drift, measured on overflow.sui.io: the card grid runs a
 * scrubbed tween per column (`yPercent: -20` and `-40`, `ease: none`, from
 * `top bottom` to `bottom top`), which is what staggers the cards vertically as
 * you scroll.
 */
const COLUMN_DRIFT = [-20, -40];

const SERVICES = [
  {
    label: "Core Service",
    title: "Mobile Security Testing",
    text: "Android & iOS application security assessments covering runtime, storage, and API attack surfaces.",
    icon: Smartphone,
    color: "#ffd731",
    variant: "yellow",
  },
  {
    label: "Core Service",
    title: "Infrastructure Pentesting",
    text: "Internal & external network security validation across hosts, services, and segmentation boundaries.",
    icon: Network,
    color: "#55db9c",
    variant: "green",
  },
  {
    label: "Specialized Service",
    title: "Cloud Security",
    text: "AWS, Azure, and GCP cloud configuration and attack surface review across identity, data, and workloads.",
    icon: Cloud,
    color: "#00bfff",
    variant: "blue",
  },
  {
    label: "Core Service",
    title: "Web Application Security",
    text: "Modern web app vulnerability assessments — SPAs, APIs, and authentication flows, mapped to real exploit paths.",
    icon: Globe,
    color: "#7a69fa",
    variant: "purple",
  },
  {
    label: "Specialized Service",
    title: "Secure Code Review",
    text: "Manual and AI-assisted source code security review across full application stacks, from dependencies to business logic.",
    icon: FileCode,
    color: "#ff7a00",
    variant: "orange",
  },
] as const;

type Service = {
  label: string;
  title: string;
  text: string;
  icon: LucideIcon;
  color: string;
  variant: string;
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const prefersReduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const Icon = service.icon;

  const { scrollYProgress } = useScroll({
    target: ref,
    // "top bottom" -> "bottom top", the span the reference scrubs over.
    offset: ["start end", "end start"],
  });
  const drift = COLUMN_DRIFT[index % COLUMN_DRIFT.length];
  const yPercent = useTransform(scrollYProgress, [0, 1], [0, drift]);

  const entrance = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.72, delay: 0.08 + index * 0.09, ease: EASE },
      };

  return (
    <motion.div
      ref={ref}
      {...entrance}
      className={`sui-track-card sui-track-card--${service.variant}`}
      style={
        {
          "--track-color": service.color,
          ...(prefersReduced ? {} : { translateY: yPercent }),
        } as CSSProperties
      }
    >
      <span className="sui-track-card__flag">{service.label}</span>

      <div className="sui-track-card__top">
        <div className="sui-track-card__title">
          <span className="sui-track-card__icon">
            <Icon strokeWidth={2} aria-hidden="true" />
          </span>
          <h3>{service.title}</h3>
        </div>
      </div>

      <div className="sui-track-card__visual" aria-hidden="true">
        <Icon className="sui-track-card__art" strokeWidth={1.25} />
      </div>

      <div className="sui-track-card__body">
        <p>{service.text}</p>
      </div>
    </motion.div>
  );
}

export function Tracks() {
  const prefersReduced = usePrefersReducedMotion();

  /**
   * The reference animates the heading a word at a time — slide up plus fade,
   * `stagger: 0.05`, fired once as it enters.
   */
  const words = "What We Test".split(" ");

  return (
    <section id="tracks" className="sui-tracks-section" aria-labelledby="tracks-heading">
      <div className="sui-tracks-inner">
        <div className="sui-tracks-title-row">
          <h2 id="tracks-heading">
            {words.map((word, index) => (
              <motion.span
                key={word}
                className="sui-tracks-word"
                {...(prefersReduced
                  ? {}
                  : {
                      initial: { opacity: 0, y: 28 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, amount: 0.3 },
                      transition: { duration: 0.525, delay: index * 0.05, ease: EASE },
                    })}
              >
                {word}
              </motion.span>
            ))}
          </h2>
        </div>

        <div className="sui-tracks-grid" aria-label="Security testing services">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
