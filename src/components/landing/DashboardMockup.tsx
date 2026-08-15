import {
  Bell,
  Boxes,
  FileText,
  LayoutDashboard,
  Radar,
  Search,
  Settings,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

const SIDEBAR = [LayoutDashboard, Radar, ShieldAlert, Boxes, FileText, Settings];

const KPIS = [
  { label: "Open findings", value: "38", tone: "text-foreground", delta: "-12 this week" },
  { label: "Critical", value: "3", tone: "text-severity-critical", delta: "2 in retest" },
  { label: "Assets monitored", value: "1,284", tone: "text-foreground", delta: "+38 new" },
  { label: "Risk score", value: "72", tone: "text-brand", delta: "improving" },
];

const TREND = [38, 52, 44, 61, 49, 72, 58, 80, 66, 91, 74, 84];

const SEVERITY_MIX = [
  { label: "Critical", share: 8, className: "bg-severity-critical" },
  { label: "High", share: 21, className: "bg-severity-high" },
  { label: "Medium", share: 37, className: "bg-severity-medium" },
  { label: "Low", share: 34, className: "bg-severity-low" },
];

const ROWS = [
  { id: "QW-4821", title: "SQL injection · reporting export", dot: "bg-severity-critical", status: "In progress" },
  { id: "QW-4790", title: "Broken access control · tenant admin", dot: "bg-severity-high", status: "Retesting" },
  { id: "QW-4763", title: "Stored XSS · ticket attachments", dot: "bg-severity-medium", status: "Open" },
];

/**
 * Static, hand-built mock of the Qowa product surface.
 * Exposed to assistive tech as a single labelled image so screen readers get a
 * meaningful summary instead of dozens of decorative fragments.
 */
export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Qowa dashboard showing open findings, severity distribution, monitored assets, and recent validated vulnerabilities"
      className={cn(
        "surface overflow-hidden shadow-lift",
        className,
      )}
    >
      <div aria-hidden="true" className="flex">
        {/* Sidebar */}
        <div className="hidden w-14 shrink-0 flex-col items-center gap-1 border-r border-border bg-white/[0.02] py-4 sm:flex">
          <div className="mb-3 h-6 w-6 rounded-md bg-gradient-to-b from-white to-brand" />
          {SIDEBAR.map((Icon, index) => (
            <span
              key={index}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg",
                index === 0 ? "bg-white/[0.08] text-foreground" : "text-muted-foreground/60",
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          {/* Top bar */}
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-white/[0.02] px-3 py-1.5">
              <Search className="h-3.5 w-3.5 text-muted-foreground/70" />
              <span className="truncate text-[11px] text-muted-foreground/70">
                Search assets, findings, scans…
              </span>
            </div>
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground">
              <Bell className="h-3.5 w-3.5" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-severity-critical" />
            </span>
            <span className="h-7 w-7 rounded-full bg-gradient-to-br from-brand/70 to-brand-deep/70" />
          </div>

          <div className="space-y-4 p-4">
            {/* KPI tiles */}
            <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {KPIS.map((kpi) => (
                <div key={kpi.label} className="rounded-xl border border-border bg-white/[0.02] p-3">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground/70">
                    {kpi.label}
                  </p>
                  <p className={cn("mt-1.5 text-xl font-bold tabular-nums", kpi.tone)}>
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground/60">{kpi.delta}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-2.5 lg:grid-cols-[1.4fr_1fr]">
              {/* Trend chart */}
              <div className="rounded-xl border border-border bg-white/[0.02] p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-medium text-foreground">Findings validated</p>
                  <p className="text-[10px] text-muted-foreground/60">Last 12 scans</p>
                </div>
                <div className="mt-3 flex h-24 items-end gap-1.5">
                  {TREND.map((height, index) => (
                    <span
                      key={index}
                      style={{ height: `${height}%` }}
                      className={cn(
                        "flex-1 rounded-sm",
                        index === TREND.length - 2
                          ? "bg-brand"
                          : "bg-white/[0.14]",
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Severity mix */}
              <div className="rounded-xl border border-border bg-white/[0.02] p-3">
                <p className="text-[11px] font-medium text-foreground">Severity distribution</p>
                <div className="mt-3 space-y-2.5">
                  {SEVERITY_MIX.map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground/70">
                        <span>{row.label}</span>
                        <span className="tabular-nums">{row.share}%</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <span
                          className={cn("block h-full rounded-full", row.className)}
                          style={{ width: `${row.share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Findings table */}
            <div className="rounded-xl border border-border bg-white/[0.02]">
              <div className="flex items-center justify-between border-b border-border px-3 py-2">
                <p className="text-[11px] font-medium text-foreground">Recent findings</p>
                <p className="text-[10px] text-muted-foreground/60">Evidence attached</p>
              </div>
              <div className="divide-y divide-border">
                {ROWS.map((row) => (
                  <div key={row.id} className="flex items-center gap-3 px-3 py-2.5">
                    <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", row.dot)} />
                    <span className="shrink-0 font-mono text-[10px] text-muted-foreground/70">
                      {row.id}
                    </span>
                    <span className="truncate text-[11px] text-foreground">{row.title}</span>
                    <span className="ml-auto shrink-0 rounded-full border border-border px-2 py-0.5 text-[9px] uppercase tracking-wider text-muted-foreground/70">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
