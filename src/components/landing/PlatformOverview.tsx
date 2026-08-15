import { Activity, ShieldCheck, TrendingDown } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { DashboardMockup } from "./DashboardMockup";

const FLOATING = [
  {
    icon: ShieldCheck,
    title: "3 findings validated",
    caption: "Reproducible evidence captured",
    className: "-left-4 top-20 lg:-left-10",
    accent: "text-brand",
  },
  {
    icon: TrendingDown,
    title: "Risk score −18%",
    caption: "Since last remediation cycle",
    className: "-right-4 bottom-24 lg:-right-8",
    accent: "text-severity-low",
  },
];

export function PlatformOverview() {
  return (
    <Section id="platform" divider className="overflow-hidden">
      <SectionHeading
        align="center"
        eyebrow="The platform"
        title="One platform for your entire offensive security program."
        description="Qowa connects attack surface discovery, automated penetration testing, evidence-backed validation, and retesting into a single continuous loop — so security posture is something you can see, not something you assume."
      />

      <div className="relative mt-16 sm:mt-20">
        {/* Ambient glow behind the product shot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 -top-10 -z-10 h-64 rounded-full bg-brand/15 blur-[100px]"
        />

        <Reveal scale duration={0.9} className="relative mx-auto max-w-5xl">
          <DashboardMockup />

          {FLOATING.map((card) => (
            <div
              key={card.title}
              aria-hidden="true"
              className={`surface absolute hidden w-56 p-3.5 shadow-lift motion-safe:animate-float xl:block ${card.className}`}
              style={{ animationDelay: card.title.length % 2 === 0 ? "0s" : "1.5s" }}
            >
              <div className="flex items-start gap-2.5">
                <card.icon className={`mt-0.5 h-4 w-4 shrink-0 ${card.accent}`} />
                <div>
                  <p className="text-xs font-semibold text-foreground">{card.title}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                    {card.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center">
          <Activity className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">
            Illustrative product view — data shown is sample data, not customer data.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
