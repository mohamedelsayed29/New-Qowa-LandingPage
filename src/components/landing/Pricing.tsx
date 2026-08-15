import { Check } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { PLANS } from "@/data/landing";
import { cn, scrollToSection } from "@/lib/utils";

export function Pricing() {
  return (
    <Section id="pricing" divider className="bg-white/[0.015]">
      <SectionHeading
        align="center"
        eyebrow="Pricing"
        title="Scoped to your attack surface, not to a seat count."
        description="Every plan includes continuous discovery, validated findings, and automatic retesting. Talk to us and we will size it against what you actually expose."
      />

      <StaggerGroup as="ul" className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <StaggerItem as="li" key={plan.name} className="h-full">
            <div
              className={cn(
                "relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-500 sm:p-7",
                plan.featured
                  ? "border-brand/40 bg-card shadow-glow"
                  : "border-border bg-card/50 hover:-translate-y-1 hover:border-white/20 hover:bg-card",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
                  Most popular
                </span>
              )}

              <h3 className="text-lg font-bold tracking-tight text-foreground">{plan.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {plan.description}
              </p>

              <p className="mt-6 text-4xl font-black tracking-tight text-foreground">
                {plan.price}
                {plan.cadence && (
                  <span className="ml-1 text-sm font-medium text-muted-foreground">
                    {plan.cadence}
                  </span>
                )}
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.featured ? "primary" : "secondary"}
                className="mt-7 w-full"
                onClick={() => scrollToSection("cta")}
              >
                {plan.cta}
              </Button>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <Reveal delay={0.1}>
        <p className="mt-8 text-center text-xs text-muted-foreground/70">
          Placeholder commercial terms — confirm final pricing before publishing.
        </p>
      </Reveal>
    </Section>
  );
}
