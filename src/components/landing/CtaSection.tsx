import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function CtaSection() {
  return (
    <section id="cta" className="relative overflow-hidden py-24 sm:py-32">
      {/* Background: grid, brand wash, and a horizon glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hairline absolute inset-x-0 top-0 h-px" />
        <div className="bg-tech-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[820px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[140px] motion-safe:animate-float" />
      </div>

      <div className="container">
        <Reveal scale className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-display-md font-black text-foreground">
            Know Your Attack Surface.
            <br className="hidden sm:block" /> <span className="text-gradient">Know Your Risk.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Qowa continuously discovers what your organization exposes, proves which weaknesses are
            genuinely exploitable, and verifies that every fix holds. Start with a scoped pentest and
            see your real risk — not a list of maybes.
          </p>

          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button size="lg">
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="secondary">
              Talk to Security Expert
            </Button>
          </div>

          <p className="mt-6 text-xs text-muted-foreground/70">
            No agents to install · Evidence-backed findings · Retesting included
          </p>
        </Reveal>
      </div>
    </section>
  );
}
