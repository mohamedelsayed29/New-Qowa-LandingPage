import { motion } from "framer-motion";
import { ArrowRight, Radar } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { ASSET_BREAKDOWN, ASSET_STATS, type AssetStat } from "@/data/landing";
import { useCountUp } from "@/hooks/useCountUp";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { formatNumber } from "@/lib/utils";

/** Horizontal share meter that grows from the left when scrolled into view. */
function MeterBar({ share, delay }: { share: number; delay: number }) {
  const prefersReduced = usePrefersReducedMotion();
  const width = `${Math.round(share * 100)}%`;

  return (
    <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
      {prefersReduced ? (
        <span
          className="block h-full rounded-full bg-gradient-to-r from-brand to-brand-deep"
          style={{ width }}
        />
      ) : (
        <motion.span
          className="block h-full rounded-full bg-gradient-to-r from-brand to-brand-deep"
          initial={{ width: 0 }}
          whileInView={{ width }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
    </div>
  );
}

function AssetCard({ stat }: { stat: AssetStat }) {
  const { ref, value } = useCountUp<HTMLDivElement>({ to: stat.value, duration: 1400 });
  const Icon = stat.icon;

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-card sm:p-6"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/[0.04] text-brand transition-colors duration-500 group-hover:border-brand/40 group-hover:bg-brand/10">
          <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/70">
          {stat.delta}
        </span>
      </div>

      <p className="mt-5 text-3xl font-black tabular-nums tracking-tight text-foreground sm:text-4xl">
        {formatNumber(value)}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
    </div>
  );
}

export function AttackSurface() {
  return (
    <Section id="attack-surface" divider className="bg-white/[0.015]">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <SectionHeading
          className="max-w-none"
          eyebrow="Attack Surface Management"
          title="You cannot test what you have not found."
          description="Qowa continuously maps everything your organization exposes to the internet — including the assets nobody remembered to tell security about — and pulls each new discovery straight into the testing queue."
        />

        <StaggerGroup className="grid grid-cols-2 gap-3 sm:gap-4">
          {ASSET_STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <AssetCard stat={stat} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <Reveal delay={0.1} className="mt-12">
        <div className="surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="flex items-center gap-2.5 text-base font-bold tracking-tight text-foreground">
              <Radar className="h-[1.15rem] w-[1.15rem] text-brand" aria-hidden="true" />
              Discovered asset breakdown
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              Feeds directly into continuous testing
              <ArrowRight className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            </span>
          </div>

          <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ASSET_BREAKDOWN.map((row, index) => (
              <li key={row.label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted-foreground">{row.label}</span>
                  <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                    {formatNumber(row.value)}
                  </span>
                </div>
                <MeterBar share={row.share} delay={0.1 + index * 0.08} />
              </li>
            ))}
          </ul>

          <p className="mt-7 text-xs text-muted-foreground/70">
            Placeholder inventory for an example organization — replace with live platform data.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
