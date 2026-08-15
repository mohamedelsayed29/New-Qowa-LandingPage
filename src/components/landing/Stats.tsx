import { STATS, type Stat } from "@/data/landing";
import { useCountUp } from "@/hooks/useCountUp";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";

function StatCard({ stat }: { stat: Stat }) {
  const { ref, value } = useCountUp<HTMLDivElement>({
    to: stat.value,
    decimals: stat.decimals ?? 0,
  });

  const display = value.toLocaleString("en-US", {
    minimumFractionDigits: stat.decimals ?? 0,
    maximumFractionDigits: stat.decimals ?? 0,
  });

  return (
    <div
      ref={ref}
      className="group relative flex flex-col gap-2 px-2 py-8 text-center sm:px-6 sm:text-left"
    >
      <div className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">
        {stat.prefix}
        {display}
        <span className="text-brand">{stat.suffix}</span>
      </div>
      <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section aria-label="Qowa by the numbers" className="relative border-y border-border">
      <div className="bg-tech-dots absolute inset-0 -z-10 opacity-30" aria-hidden="true" />
      <div className="container">
        <StaggerGroup className="grid grid-cols-2 divide-border sm:divide-x lg:grid-cols-4">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <StatCard stat={stat} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
