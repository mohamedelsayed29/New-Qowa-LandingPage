import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

interface Options {
  /** Final value to count to. */
  to: number;
  /** Duration in ms. */
  duration?: number;
  /** Decimal places to keep (e.g. 1 for 99.9). */
  decimals?: number;
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Counts from 0 to `to` the first time the returned ref enters the viewport.
 * Returns the value already rounded to `decimals`.
 */
export function useCountUp<T extends HTMLElement>({ to, duration = 1600, decimals = 0 }: Options) {
  const ref = useRef<T>(null);
  const [value, setValue] = useState(0);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReduced) {
      setValue(to);
      return;
    }

    let frame = 0;
    let start = 0;

    const step = (now: number) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / duration, 1);
      setValue(to * easeOutExpo(progress));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [to, duration, prefersReduced]);

  const factor = 10 ** decimals;
  return { ref, value: Math.round(value * factor) / factor };
}
