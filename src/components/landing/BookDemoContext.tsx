import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { BookDemoContext } from "./bookDemoStore";

/**
 * The demo form used to be a section, so every CTA pointing at it was just an
 * anchor. Now that it is a modal, three separate places need to open it — the
 * bottom nav, the "Start Testing" CTA and the legacy events row — while the
 * dialog itself lives at the page root.
 *
 * A context rather than prop drilling: the alternative threads the same two
 * callbacks through three unrelated section components that otherwise take no
 * props at all.
 */
export function BookDemoProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return <BookDemoContext.Provider value={value}>{children}</BookDemoContext.Provider>;
}
