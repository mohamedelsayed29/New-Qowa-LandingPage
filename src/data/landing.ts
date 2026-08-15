import {
  Activity,
  Bug,
  Cloud,
  FileText,
  GitBranch,
  Github,
  Globe,
  Layers,
  MessageSquare,
  Radar,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Server,
  Ticket,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import type { Severity } from "@/components/ui/SeverityBadge";

/* ------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* ------------------------------------------------------------------------- */

export interface NavItem {
  label: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Platform", id: "platform" },
  { label: "Features", id: "features" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Security", id: "findings" },
  { label: "Pricing", id: "pricing" },
  { label: "FAQ", id: "faq" },
];

/* ------------------------------------------------------------------------- */
/* Statistics                                                                 */
/* ------------------------------------------------------------------------- */

export interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  hint: string;
}

/**
 * PLACEHOLDER DATA — these are illustrative figures, not audited production
 * metrics. Replace with real numbers from the Qowa platform before launch.
 */
export const STATS: Stat[] = [
  { value: 10, suffix: "K+", label: "Assets Tested", hint: "Placeholder metric" },
  { value: 50, suffix: "K+", label: "Findings Discovered", hint: "Placeholder metric" },
  { value: 99.9, suffix: "%", decimals: 1, label: "Platform Uptime", hint: "Placeholder metric" },
  { value: 24, suffix: "/7", label: "Continuous Security", hint: "Always-on testing" },
];

/* ------------------------------------------------------------------------- */
/* Platform capabilities                                                      */
/* ------------------------------------------------------------------------- */

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const FEATURES: Feature[] = [
  {
    icon: Radar,
    title: "Continuous Pentesting",
    description:
      "Automatically discover and test your attack surface on a continuous schedule, not once a year.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Security",
    description:
      "AI-assisted analysis chains weak signals into real attack paths and separates noise from exploitable risk.",
  },
  {
    icon: Globe,
    title: "Attack Surface Management",
    description:
      "Discover and monitor domains, subdomains, IP ranges, and applications as your infrastructure changes.",
  },
  {
    icon: ShieldCheck,
    title: "Vulnerability Validation",
    description:
      "Every finding ships with reproducible evidence, so your team never chases an unverified alert.",
  },
  {
    icon: RefreshCw,
    title: "Retesting",
    description:
      "Re-run the original proof automatically after a fix lands and confirm the vulnerability is actually closed.",
  },
  {
    icon: FileText,
    title: "Reporting",
    description:
      "Generate professional security reports with evidence, severity rationale, and remediation guidance.",
  },
];

/* ------------------------------------------------------------------------- */
/* How it works                                                               */
/* ------------------------------------------------------------------------- */

export interface Step {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Map your organization's external attack surface — domains, subdomains, hosts, APIs, and mobile apps.",
    icon: Radar,
  },
  {
    number: "02",
    title: "Scan",
    description:
      "Run automated security assessments across every discovered asset, continuously and on demand.",
    icon: Activity,
  },
  {
    number: "03",
    title: "Validate",
    description:
      "Confirm exploitability and capture reproducible evidence before a finding ever reaches your queue.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Remediate",
    description:
      "Hand developers actionable guidance in the tools they already use, with the exact steps to fix.",
    icon: GitBranch,
  },
  {
    number: "05",
    title: "Retest",
    description:
      "Automatically verify the fix, close the loop, and keep a permanent audit trail of what changed.",
    icon: RefreshCw,
  },
];

/* ------------------------------------------------------------------------- */
/* Findings                                                                   */
/* ------------------------------------------------------------------------- */

export interface Finding {
  id: string;
  title: string;
  severity: Severity;
  asset: string;
  detected: string;
  status: "Open" | "In Progress" | "Retesting" | "Resolved";
  remediation: string;
}

/**
 * PLACEHOLDER DATA — fictional findings against example.com-style assets,
 * used purely to illustrate the product UI. No customer data.
 */
export const FINDINGS: Finding[] = [
  {
    id: "QW-4821",
    title: "SQL injection in reporting export parameter",
    severity: "critical",
    asset: "api.acme-demo.example",
    detected: "12 Aug 2026",
    status: "In Progress",
    remediation: "Parameterize query · Patch available",
  },
  {
    id: "QW-4790",
    title: "Broken access control on tenant admin endpoint",
    severity: "high",
    asset: "app.acme-demo.example",
    detected: "09 Aug 2026",
    status: "Retesting",
    remediation: "Enforce server-side role check",
  },
  {
    id: "QW-4763",
    title: "Stored XSS in support ticket attachments",
    severity: "medium",
    asset: "support.acme-demo.example",
    detected: "05 Aug 2026",
    status: "Open",
    remediation: "Sanitize rendered HTML output",
  },
  {
    id: "QW-4711",
    title: "Missing HSTS header on legacy subdomain",
    severity: "low",
    asset: "legacy.acme-demo.example",
    detected: "01 Aug 2026",
    status: "Resolved",
    remediation: "Verified fixed on retest",
  },
];

/* ------------------------------------------------------------------------- */
/* Attack surface                                                             */
/* ------------------------------------------------------------------------- */

export interface AssetStat {
  label: string;
  value: number;
  icon: LucideIcon;
  delta: string;
}

/** PLACEHOLDER DATA — illustrative asset inventory for a demo organization. */
export const ASSET_STATS: AssetStat[] = [
  { label: "Total Assets", value: 1284, icon: Layers, delta: "+38 this week" },
  { label: "Domains", value: 436, icon: Globe, delta: "+6 this week" },
  { label: "IP Addresses", value: 721, icon: Server, delta: "+21 this week" },
  { label: "Mobile Apps", value: 127, icon: Smartphone, delta: "+3 this week" },
];

export const ASSET_BREAKDOWN = [
  { label: "Subdomains", value: 862, share: 0.67 },
  { label: "Web applications", value: 214, share: 0.42 },
  { label: "APIs & endpoints", value: 158, share: 0.31 },
  { label: "Cloud resources", value: 96, share: 0.19 },
];

/* ------------------------------------------------------------------------- */
/* Integrations                                                               */
/* ------------------------------------------------------------------------- */

export interface Integration {
  name: string;
  description: string;
  icon: LucideIcon;
}

export const INTEGRATIONS: Integration[] = [
  { name: "GitHub", description: "Open issues and link fixes to findings", icon: Github },
  { name: "Slack", description: "Real-time alerts in the channels you watch", icon: MessageSquare },
  { name: "Jira", description: "Sync findings into your existing backlog", icon: Ticket },
  { name: "CI/CD", description: "Gate releases on validated security checks", icon: GitBranch },
  { name: "Cloud", description: "Discover assets across your cloud accounts", icon: Cloud },
  { name: "Webhooks", description: "Stream events into any internal system", icon: Webhook },
];

/* ------------------------------------------------------------------------- */
/* Pricing                                                                    */
/* ------------------------------------------------------------------------- */

export interface Plan {
  name: string;
  price: string;
  cadence?: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

/** PLACEHOLDER PRICING — confirm commercial terms before publishing. */
export const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "Custom",
    description: "For teams securing a single product and its public attack surface.",
    features: [
      "Continuous attack surface discovery",
      "Automated pentests on core assets",
      "Validated findings with evidence",
      "Email and Slack alerts",
    ],
    cta: "Start Pentest",
  },
  {
    name: "Growth",
    price: "Custom",
    description: "For security teams running continuous testing across many services.",
    features: [
      "Everything in Starter",
      "Unlimited scheduled retesting",
      "Jira, GitHub, and CI/CD integrations",
      "Exportable executive and technical reports",
      "Priority triage support",
    ],
    cta: "Start Pentest",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with compliance, scale, and custom-scope requirements.",
    features: [
      "Everything in Growth",
      "Custom scoping and testing windows",
      "SSO, SCIM, and audit logging",
      "Dedicated security engineer",
      "SLA-backed response times",
    ],
    cta: "Talk to Security Expert",
  },
];

/* ------------------------------------------------------------------------- */
/* FAQ                                                                        */
/* ------------------------------------------------------------------------- */

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Qowa?",
    answer:
      "Qowa is a continuous offensive security platform. It maps your attack surface, runs automated penetration tests against it, validates which vulnerabilities are genuinely exploitable, and verifies that fixes actually hold — all on an ongoing basis rather than once per audit cycle.",
  },
  {
    question: "What can Qowa test?",
    answer:
      "Web applications, APIs, external network infrastructure, cloud-facing services, and mobile applications. Anything Qowa discovers as part of your attack surface can be brought into scope for testing.",
  },
  {
    question: "How does automated pentesting work?",
    answer:
      "Qowa combines attack-surface discovery with an automated testing engine and AI-assisted analysis. It enumerates assets, probes them the way an attacker would, chains findings into realistic attack paths, and attempts safe exploitation to confirm impact before reporting.",
  },
  {
    question: "What is Attack Surface Management?",
    answer:
      "ASM is the continuous discovery and monitoring of everything your organization exposes to the internet — domains, subdomains, IP ranges, applications, and mobile apps. Because infrastructure changes constantly, Qowa re-runs discovery so newly exposed assets are tested rather than forgotten.",
  },
  {
    question: "How does retesting work?",
    answer:
      "When you mark a finding as fixed, Qowa re-runs the original validation steps against the affected asset. If the proof no longer reproduces, the finding is closed with a timestamped record. If it still reproduces, it reopens automatically.",
  },
  {
    question: "How are findings validated?",
    answer:
      "Every finding carries reproducible evidence: the request and response, the reproduction steps, and the observed impact. Findings that cannot be validated are not promoted into your queue, which keeps false positives out of your team's workflow.",
  },
  {
    question: "Can Qowa integrate with our development workflow?",
    answer:
      "Yes. Qowa pushes findings into GitHub and Jira, notifies Slack, exposes webhooks for internal systems, and can be wired into CI/CD so security checks run alongside your existing pipelines.",
  },
  {
    question: "Does Qowa generate security reports?",
    answer:
      "Yes. Qowa produces professional reports for both technical and executive audiences, including severity rationale, supporting evidence, remediation guidance, and retest history suitable for compliance and customer security reviews.",
  },
];

/* ------------------------------------------------------------------------- */
/* Footer                                                                     */
/* ------------------------------------------------------------------------- */

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "#platform" },
      { label: "Pentesting", href: "#features" },
      { label: "ASM", href: "#attack-surface" },
      { label: "Findings", href: "#findings" },
      { label: "Reports", href: "#features" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Security", href: "#findings" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Contact", href: "#cta" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export const TRUST_MARKERS = [
  { label: "Evidence-backed findings", icon: ShieldCheck },
  { label: "No unverified noise", icon: Bug },
  { label: "Continuous coverage", icon: Activity },
];
