import { motion } from "framer-motion";
import type { FormEvent } from "react";
import { useEffect, useId, useState } from "react";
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
 *
 * These now play on mount rather than on scroll: inside a modal the form is
 * already in view the moment it exists, so a whileInView trigger would either
 * fire instantly anyway or, if the observer settled late, leave the fields
 * invisible.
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

/**
 * The form body on its own — no section wrapper, no heading block.
 *
 * It is rendered inside <BookDemoModal>. Kept as its own export so the markup
 * and the submit logic have one home regardless of how they are presented.
 */
export function BookDemoForm({ onDone }: { onDone?: () => void }) {
  const prefersReduced = usePrefersReducedMotion();
  const uid = useId();
  const [form, setForm] = useState<DemoForm>(EMPTY_FORM);
  const [wantsDemo, setWantsDemo] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof DemoForm) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  /*
   * The confirmation is shown first and the dialog closes a beat later, rather
   * than closing on submit. Closing immediately gives no feedback at all — the
   * form simply vanishes, which reads as a dropped submission rather than a
   * successful one.
   */
  useEffect(() => {
    if (!submitted || !onDone) return;
    const timer = window.setTimeout(onDone, 1600);
    return () => window.clearTimeout(timer);
  }, [submitted, onDone]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // No backend wired up yet — this is where the POST will go.
    console.log("[Book a Demo] submission", { ...form, wantsDemo });
    setSubmitted(true);
  };

  return (
    <div className="sui-demo-card">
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
          : { variants: FORM_STAGGER, initial: "hidden", animate: "show" })}
      >
        <motion.div
          className="sui-demo-field"
          variants={prefersReduced ? undefined : FIELD_REVEAL}
        >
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

        <motion.div
          className="sui-demo-field"
          variants={prefersReduced ? undefined : FIELD_REVEAL}
        >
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

        <motion.div
          className="sui-demo-field"
          variants={prefersReduced ? undefined : FIELD_REVEAL}
        >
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

        <motion.div
          className="sui-demo-field"
          variants={prefersReduced ? undefined : FIELD_REVEAL}
        >
          <label htmlFor={`${uid}-website`}>
            <Globe strokeWidth={1.75} aria-hidden="true" />
            Company Website{" "}
            <span className="sui-demo-optional">(optional)</span>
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

        <motion.div
          className="sui-demo-field sui-demo-field--full"
          variants={prefersReduced ? undefined : FIELD_REVEAL}
        >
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

        <motion.div
          className="sui-demo-field sui-demo-field--full"
          variants={prefersReduced ? undefined : FIELD_REVEAL}
        >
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

        <motion.div
          className="sui-demo-actions"
          variants={prefersReduced ? undefined : FIELD_REVEAL}
        >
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
    </div>
  );
}
