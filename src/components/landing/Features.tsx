import { Section, SectionHeading } from "@/components/ui/Section";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { FEATURES } from "@/data/landing";

export function Features() {
  return (
    <Section id="features" divider>
      <SectionHeading
        eyebrow="Capabilities"
        title="Everything an attacker would try — running for you, continuously."
        description="Six capabilities that work as one system. Discovery feeds testing, testing feeds validation, and validation feeds the fix."
      />

      <StaggerGroup
        as="ul"
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <StaggerItem as="li" key={title}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-card">
              {/* Hover glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-brand/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white/[0.04] text-brand transition-colors duration-500 group-hover:border-brand/40 group-hover:bg-brand/10">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>

              <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
