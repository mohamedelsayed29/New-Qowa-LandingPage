import { createContext, useContext } from "react";

/**
 * Context and hook live apart from the provider component.
 *
 * A file that exports both a component and a plain function breaks React Fast
 * Refresh — the whole module remounts on edit, which in this case would close
 * the dialog every time you touched the provider.
 */
export type BookDemoValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

export const BookDemoContext = createContext<BookDemoValue | null>(null);

export function useBookDemo() {
  const value = useContext(BookDemoContext);
  if (!value) throw new Error("useBookDemo must be used inside <BookDemoProvider>");
  return value;
}
