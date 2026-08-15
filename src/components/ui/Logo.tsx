import { useId } from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Hides the wordmark, leaving only the Q mark (used on small screens). */
  markOnly?: boolean;
}

/**
 * Qowa lockup, inlined from the supplied asset.
 *
 * Inlined rather than an <img> so the gradients can run on currentColor: the
 * hero top bar swaps between a light and a dark surface as you scroll, and the
 * shipped file is fixed dark ink that would disappear against the dark state.
 * The "AI Enabled Security" tagline in the source is dropped — at top-bar size
 * it renders about three pixels tall.
 */
export function Logo({ className, markOnly = false }: LogoProps) {
  // Gradient ids must be unique per instance: the stops resolve currentColor
  // against whichever element defines them, so a shared id would make a second
  // <Logo /> silently borrow the first one's colour.
  const uid = useId();

  return (
    <span className={cn("inline-flex items-center", className)}>
      <svg
        viewBox={markOnly ? "0 0 89 104" : "0 0 312 104"}
        className="h-7 w-auto"
        fill="none"
        role="img"
        aria-label="Qowa"
      >
        <path d="M45.27 88.34H44.17C19.75 88.34 0 68.58 0 44.17C0 19.76 19.76 0 44.17 0C68.58 0 88.34 19.63 88.34 44.17C88.34 61.1 78.77 75.83 64.78 83.31L81.1 103.43H58.03L45.27 88.34ZM67.23 44.17C67.23 30.67 57.54 20.86 44.16 20.86C30.78 20.86 21.09 30.68 21.09 44.17C21.09 57.66 30.78 67.48 44.16 67.48C57.54 67.48 67.23 57.54 67.23 44.17Z" fill={`url(#${uid}-0)`} />
        {!markOnly && (
          <path d="M93.2402 57.54C93.2402 40.48 106.98 26.99 124.9 26.99C142.82 26.99 156.68 40.49 156.68 57.54C156.68 74.59 142.94 88.34 124.9 88.34C106.86 88.34 93.2402 74.72 93.2402 57.54ZM136.07 57.67C136.07 49.57 130.92 45.28 124.9 45.28C118.88 45.28 113.86 49.58 113.86 57.67C113.86 65.76 119.01 70.06 124.9 70.06C130.79 70.06 136.07 65.64 136.07 57.67Z" fill={`url(#${uid}-1)`} />
        )}
        {!markOnly && (
          <path d="M155.82 28.22H174.1L185.14 62.7H185.51L192.75 28.22H213.12L219.38 63.07H219.87L230.67 28.22H248.95L229.32 87.12H209.93L202.57 52.39H202.2L194.96 87.12H175.57L155.81 28.22H155.82Z" fill={`url(#${uid}-2)`} />
        )}
        {!markOnly && (
          <path d="M248.71 57.54C248.71 39.99 256.93 26.99 271.78 26.99C281.47 26.99 289.08 32.76 291.29 45.76H291.54V28.21H311.91V87.11H291.54V70.67H291.17C289.08 82.2 282.83 88.34 272.52 88.34C258.41 88.34 248.71 76.93 248.71 57.54ZM280.36 70.06C285.76 70.06 291.4 66.62 291.53 58.89V55.21C291.28 48.34 286.13 44.66 280.73 44.66C274.47 44.66 269.32 49.69 269.32 57.91C269.32 65.64 274.35 70.06 280.36 70.06Z" fill={`url(#${uid}-3)`} />
        )}
        <defs>
          <linearGradient
            id={`${uid}-0`}
            x1="-0.01"
            y1="-72.01"
            x2="88.34"
            y2="-72.01"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" />
            <stop offset="0.79" stopColor="currentColor" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient
            id={`${uid}-1`}
            x1="93.2402"
            y1="57.67"
            x2="156.68"
            y2="57.67"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" />
            <stop offset="0.79" stopColor="currentColor" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient
            id={`${uid}-2`}
            x1="155.82"
            y1="57.67"
            x2="248.96"
            y2="57.67"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" />
            <stop offset="0.79" stopColor="currentColor" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient
            id={`${uid}-3`}
            x1="248.71"
            y1="57.67"
            x2="311.9"
            y2="57.67"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" />
            <stop offset="0.79" stopColor="currentColor" stopOpacity="0.82" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}
