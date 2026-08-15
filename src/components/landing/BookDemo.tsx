import { motion } from "framer-motion";
import type { FormEvent } from "react";
import { useId, useState } from "react";
import {
  Building2,
  Calendar,
  Globe,
  Mail,
  MessageSquare,
  Phone,
  User,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The card reveals, then its fields follow one by one. Same easing and roughly
 * the same cadence as the staggered card entrances in the other sections.
 */
const FORM_STAGGER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.18 } },
} as const;

const FIELD_REVEAL = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
} as const;

/** Same dotted arrow the other CTAs on the page use. */
function DottedArrow() {
  return (
    <svg viewBox="0 0 23 24" aria-hidden="true">
      <circle cx="1.5" cy="12.1" r="1.36" fill="currentColor" />
      <circle cx="4.8" cy="12.1" r="1.36" fill="currentColor" />
      <circle cx="8.1" cy="12.1" r="1.36" fill="currentColor" />
      <circle cx="11.35" cy="12.08" r="1.36" fill="currentColor" />
      <circle cx="14.63" cy="12.08" r="1.36" fill="currentColor" />
      <circle cx="17.9" cy="12.08" r="1.36" fill="currentColor" />
      <circle cx="21.2" cy="12.08" r="1.36" fill="currentColor" />
      <circle cx="17.9" cy="15.25" r="1.36" fill="currentColor" />
      <circle cx="14.63" cy="18.49" r="1.36" fill="currentColor" />
      <circle cx="11.35" cy="21.82" r="1.36" fill="currentColor" />
      <circle cx="17.9" cy="8.9" r="1.36" fill="currentColor" />
      <circle cx="14.63" cy="5.66" r="1.36" fill="currentColor" />
      <circle cx="11.35" cy="2.33" r="1.36" fill="currentColor" />
    </svg>
  );
}

const DIAL_CODES = [
  { code: "+966", label: "SA" },
  { code: "+971", label: "AE" },
  { code: "+973", label: "BH" },
  { code: "+974", label: "QA" },
  { code: "+965", label: "KW" },
  { code: "+968", label: "OM" },
  { code: "+20", label: "EG" },
  { code: "+1", label: "US" },
  { code: "+44", label: "UK" },
] as const;

type DemoForm = {
  name: string;
  email: string;
  company: string;
  website: string;
  dialCode: string;
  phone: string;
  message: string;
};

const EMPTY_FORM: DemoForm = {
  name: "",
  email: "",
  company: "",
  website: "",
  dialCode: "+966",
  phone: "",
  message: "",
};

export function BookDemo() {
  const prefersReduced = usePrefersReducedMotion();
  const uid = useId();
  const [form, setForm] = useState<DemoForm>(EMPTY_FORM);
  const [wantsDemo, setWantsDemo] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof DemoForm) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // No backend wired up yet — this is where the POST will go.
    console.log("[Book a Demo] submission", { ...form, wantsDemo });
    setSubmitted(true);
  };

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 34 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.72, delay, ease: EASE },
        };

  return (
    <section id="book-demo" className="sui-demo-section" aria-labelledby="book-demo-heading">
      <div className="sui-demo-inner">
        <motion.div {...reveal(0)} className="sui-demo-head">
          <span className="sui-demo-eyebrow">
            <span>#</span>
            <strong>Get in touch</strong>
            <span>{"}"}</span>
          </span>
          <h2 id="book-demo-heading">Book a Demo</h2>
          <p>Have questions? We&apos;d love to hear from you.</p>
        </motion.div>

        <motion.div {...reveal(0.1)} className="sui-demo-card">
          <div className="sui-demo-card__head">
            <span className="sui-demo-card__title">
              <span className="sui-demo-card__icon" aria-hidden="true">
                <Calendar strokeWidth={1.75} />
              </span>
              Book a Demo
            </span>

            <button
              type="button"
              role="switch"
              aria-checked={wantsDemo}
              aria-label="Request a live demo"
              className="sui-demo-switch"
              data-on={wantsDemo || undefined}
              onClick={() => setWantsDemo((on) => !on)}
            >
              <span />
            </button>
          </div>

          <motion.form
            className="sui-demo-form"
            onSubmit={handleSubmit}
            {...(prefersReduced
              ? {}
              : {
                  variants: FORM_STAGGER,
                  initial: "hidden",
                  whileInView: "show",
                  viewport: { once: true, amount: 0.15 },
                })}
          >
            <motion.div className="sui-demo-field" variants={prefersReduced ? undefined : FIELD_REVEAL}>
              <label htmlFor={`${uid}-name`}>
                <User strokeWidth={1.75} aria-hidden="true" />
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                required
                placeholder="Your full name"
                value={form.name}
                onChange={(event) => update("name")(event.target.value)}
              />
            </motion.div>

            <motion.div className="sui-demo-field" variants={prefersReduced ? undefined : FIELD_REVEAL}>
              <label htmlFor={`${uid}-email`}>
                <Mail strokeWidth={1.75} aria-hidden="true" />
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(event) => update("email")(event.target.value)}
              />
            </motion.div>

            <motion.div className="sui-demo-field" variants={prefersReduced ? undefined : FIELD_REVEAL}>
              <label htmlFor={`${uid}-company`}>
                <Building2 strokeWidth={1.75} aria-hidden="true" />
                Company Name <span className="sui-demo-optional">(optional)</span>
              </label>
              <input
                id={`${uid}-company`}
                name="company"
                type="text"
                placeholder="Your company"
                value={form.company}
                onChange={(event) => update("company")(event.target.value)}
              />
            </motion.div>

            <motion.div className="sui-demo-field" variants={prefersReduced ? undefined : FIELD_REVEAL}>
              <label htmlFor={`${uid}-website`}>
                <Globe strokeWidth={1.75} aria-hidden="true" />
                Company Website <span className="sui-demo-optional">(optional)</span>
              </label>
              <input
                id={`${uid}-website`}
                name="website"
                type="url"
                placeholder="https://yourcompany.com"
                value={form.website}
                onChange={(event) => update("website")(event.target.value)}
              />
            </motion.div>

            <motion.div className="sui-demo-field sui-demo-field--full" variants={prefersReduced ? undefined : FIELD_REVEAL}>
              <label htmlFor={`${uid}-phone`}>
                <Phone strokeWidth={1.75} aria-hidden="true" />
                Phone Number <span className="sui-demo-optional">(optional)</span>
              </label>
              <div className="sui-demo-phone">
                <select
                  aria-label="Country dial code"
                  value={form.dialCode}
                  onChange={(event) => update("dialCode")(event.target.value)}
                >
                  {DIAL_CODES.map((entry) => (
                    <option key={entry.code} value={entry.code}>
                      {entry.code} {entry.label}
                    </option>
                  ))}
                </select>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  placeholder="555 000 0000"
                  value={form.phone}
                  onChange={(event) => update("phone")(event.target.value)}
                />
              </div>
            </motion.div>

            <motion.div className="sui-demo-field sui-demo-field--full" variants={prefersReduced ? undefined : FIELD_REVEAL}>
              <label htmlFor={`${uid}-message`}>
                <MessageSquare strokeWidth={1.75} aria-hidden="true" />
                Anything you want us to know?
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={5}
                placeholder="Tell us about your security needs, specific concerns, compliance requirements, target environment, or anything else you'd like us to address..."
                value={form.message}
                onChange={(event) => update("message")(event.target.value)}
              />
            </motion.div>

            <motion.div className="sui-demo-actions" variants={prefersReduced ? undefined : FIELD_REVEAL}>
              <button type="submit" className="sui-demo-submit">
                <span>Send Message</span>
                <span className="sui-demo-submit__icon">
                  <DottedArrow />
                </span>
              </button>

              <p className="sui-demo-status" role="status" aria-live="polite">
                {submitted ? "Thanks — we'll be in touch shortly." : ""}
              </p>
            </motion.div>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
