"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import InterestModal from "./InterestModal";

type InterestContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const InterestContext = createContext<InterestContextValue | null>(null);

export function useInterest() {
  const ctx = useContext(InterestContext);
  if (!ctx) {
    throw new Error("useInterest must be used within InterestProvider");
  }
  return ctx;
}

export default function InterestProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <InterestContext.Provider value={value}>
      {children}
      <InterestModal />
    </InterestContext.Provider>
  );
}
