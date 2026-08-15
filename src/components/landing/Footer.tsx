import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

const LINKEDIN_URL = "https://www.linkedin.com/company/qowa-ai";

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About & Mission", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Security", href: "#security" },
      { label: "Cookie Policy", href: "#cookies" },
    ],
  },
] as const;

export function Footer() {
  const prefersReduced = usePrefersReducedMotion();
  const year = new Date().getFullYear();

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <footer className="sui-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sui-sr-only">
        Qowa
      </h2>

      <div className="sui-footer__inner">
        <div className="sui-footer__top">
          <motion.div {...reveal(0)} className="sui-footer__brand">
            <Logo className="sui-footer__logo" />
            <p className="sui-footer__tagline">Your Hacker to Ensure You Are Secure</p>

            <a
              className="sui-footer__social"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Qowa on LinkedIn"
            >
              <Linkedin strokeWidth={1.75} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div {...reveal(0.06)} className="sui-footer__col">
            <h3>Our Location</h3>
            <address>
              6667 Othman Bin Affan Branch Rd,
              <br />
              Al Izdihar District,
              <br />
              Riyadh, Saudi Arabia
            </address>
          </motion.div>

          {COLUMNS.map((column, index) => (
            <motion.div key={column.title} {...reveal(0.12 + index * 0.06)} className="sui-footer__col">
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="sui-footer__bottom">
          <p>&copy; {year} Qowa AI. All rights reserved.</p>
          <a href="https://qowa.ai" target="_blank" rel="noreferrer">
            qowa.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
