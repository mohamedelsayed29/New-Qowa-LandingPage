import { CalendarDays, CheckCircle2, FileSearch, Server, Wrench } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { FINDINGS } from "@/data/landing";
import { cn } from "@/lib/utils";

const statusStyle: Record<string, string> = {
  Open: "border-border text-muted-foreground",
  "In Progress": "border-severity-medium/40 text-severity-medium",
  Retesting: "border-brand/40 text-brand",
  Resolved: "border-severity-low/40 text-severity-low",
};

export function Findings() {
  return (
    <Section id="findings" divider>
      <SectionHeading
        eyebrow="Findings"
        title="Every finding arrives proven, scoped, and ready to fix."
        description="Qowa reports what it can demonstrate. Each finding carries the affected asset, the evidence, the severity rationale, and the remediation path — so triage starts with facts instead of a maybe."
      />

      <StaggerGroup as="ul" className="mt-14 grid gap-4 lg:grid-cols-2">
        {FINDINGS.map((finding) => (
          <StaggerItem as="li" key={finding.id}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-card">
              <div className="flex flex-wrap items-center gap-3">
                <SeverityBadge severity={finding.severity} />
                <span className="font-mono text-[11px] text-muted-foreground">{finding.id}</span>
                <span
                  className={cn(
                    "ml-auto rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]",
                    statusStyle[finding.status],
                  )}
                >
                  {finding.status}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-foreground">
                {finding.title}
              </h3>

              <dl className="mt-5 grid gap-3 border-t border-border pt-5 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Server className="h-4 w-4 shrink-0 text-muted-foreground/70" aria-hidden="true" />
                  <dt className="sr-only">Affected asset</dt>
                  <dd className="truncate font-mono text-xs text-muted-foreground">
                    {finding.asset}
                  </dd>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarDays
                    className="h-4 w-4 shrink-0 text-muted-foreground/70"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">Detected</dt>
                  <dd className="text-xs text-muted-foreground">Detected {finding.detected}</dd>
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  {finding.status === "Resolved" ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-severity-low"
                      aria-hidden="true"
                    />
                  ) : (
                    <Wrench className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  )}
                  <dt className="sr-only">Remediation</dt>
                  <dd className="text-xs text-muted-foreground">{finding.remediation}</dd>
                </div>
              </dl>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <Reveal delay={0.1} className="mt-8 flex items-center justify-center gap-2 text-center">
        <FileSearch className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">
          Sample findings against fictional assets. Qowa never exposes customer data on this page.
        </p>
      </Reveal>
    </Section>
  );
}
