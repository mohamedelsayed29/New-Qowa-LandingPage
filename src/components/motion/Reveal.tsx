import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Direction = "up" | "down" | "left" | "right" | "none";

const OFFSET: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 28, y: 0 },
  right: { x: -28, y: 0 },
  none: { x: 0, y: 0 },
};

const EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Direction the element travels from. */
  from?: Direction;
  delay?: number;
  duration?: number;
  /** Adds a slight scale-in on top of the translation. */
  scale?: boolean;
  as?: "div" | "section" | "li" | "span" | "header" | "article";
}

/**
 * Fades content in the first time it scrolls into view.
 * Renders statically (no transform, fully visible) under prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  from = "up",
  delay = 0,
  duration = 0.7,
  scale = false,
  as = "div",
}: RevealProps) {
  const prefersReduced = usePrefersReducedMotion();
  const Tag = motion[as];

  if (prefersReduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  const { x, y } = OFFSET[from];

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, x, y, scale: scale ? 0.96 : 1 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

interface StaggerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}

/** Parent for `StaggerItem` children — animates them in sequence. */
export function StaggerGroup({ children, className, as = "div" }: StaggerProps) {
  const prefersReduced = usePrefersReducedMotion();
  const Tag = motion[as];

  if (prefersReduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Tag>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}

/** A single child of `StaggerGroup`. */
export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const prefersReduced = usePrefersReducedMotion();
  const Tag = motion[as];

  if (prefersReduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag className={className} variants={itemVariants}>
      {children}
    </Tag>
  );
}
