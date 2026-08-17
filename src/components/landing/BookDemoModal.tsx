import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useBookDemo } from "./bookDemoStore";
import { BookDemoForm } from "./BookDemo";

const EASE = [0.16, 1, 0.3, 1] as const;

export function BookDemoModal() {
  const { isOpen, close } = useBookDemo();
  const prefersReduced = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  /* Escape closes, from anywhere — including while a field has focus. */
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  /*
   * Scroll lock.
   *
   * On <html>, not <body>: this page scroll-snaps on the document element, so
   * that is the scroll container, and locking the body alone would leave the
   * page scrolling behind the dialog. The scrollbar's width is handed back as
   * padding so the layout underneath does not jump sideways as it disappears.
   */
  useEffect(() => {
    if (!isOpen) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPadding = root.style.paddingRight;
    const scrollbar = window.innerWidth - root.clientWidth;

    root.style.overflow = "hidden";
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;

    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPadding;
    };
  }, [isOpen]);

  /* Move focus in on open and hand it back to whatever opened the dialog. */
  useEffect(() => {
    if (!isOpen) {
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
      return;
    }

    returnFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
  }, [isOpen]);

  /*
   * Keep Tab inside the dialog. Without this the focus ring walks off into the
   * page behind the backdrop, which is both confusing and unreachable by mouse.
   */
  const onKeyDownTrap = (event: React.KeyboardEvent) => {
    if (event.key !== "Tab" || !dialogRef.current) return;

    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const motionProps = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, scale: 0.95, y: 12 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.95, y: 12 },
        transition: { duration: 0.28, ease: EASE },
      };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="sui-modal-backdrop"
          initial={prefersReduced ? undefined : { opacity: 0 }}
          animate={prefersReduced ? undefined : { opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE }}
          /*
           * Closing on the backdrop is bound to the click target rather than to
           * the overlay generally: a click that starts inside the form and
           * drags out — selecting text in the textarea, say — still lands its
           * click on the overlay, and would otherwise throw the form away
           * mid-sentence.
           */
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-demo-modal-title"
            className="sui-modal"
            onKeyDown={onKeyDownTrap}
            {...motionProps}
          >
            <div className="sui-modal__bar">
              <h2 id="book-demo-modal-title" className="sui-modal__title">
                Book a Demo
              </h2>
              <button
                ref={closeRef}
                type="button"
                className="sui-modal__close"
                aria-label="Close"
                onClick={close}
              >
                <X strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>

            <div className="sui-modal__body">
              <BookDemoForm onDone={close} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
