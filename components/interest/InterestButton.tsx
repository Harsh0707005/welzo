"use client";

import type { ReactNode } from "react";
import { useInterest } from "./InterestProvider";

type InterestButtonProps = {
  children: ReactNode;
  className?: string;
};

export default function InterestButton({ children, className = "" }: InterestButtonProps) {
  const { open } = useInterest();

  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
