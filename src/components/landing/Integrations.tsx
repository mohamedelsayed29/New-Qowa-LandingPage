import { Section, SectionHeading } from "@/components/ui/Section";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { INTEGRATIONS } from "@/data/landing";

export function Integrations() {
  return (
    <Section id="integrations" divider>
      <SectionHeading
        align="center"
        eyebrow="Integrations"
        title="Fits the workflow your team already has."
        description="Findings land where your engineers work. No new console to babysit, no context lost between security and delivery."
      />

      <StaggerGroup as="ul" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INTEGRATIONS.map(({ name, description, icon: Icon }) => (
          <StaggerItem as="li" key={name}>
            <div className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-card/50 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-card">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-white/[0.04] text-muted-foreground transition-all duration-500 group-hover:border-brand/40 group-hover:bg-brand/10 group-hover:text-brand">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold tracking-tight text-foreground">{name}</h3>
                <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{description}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
