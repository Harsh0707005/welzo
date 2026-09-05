"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Use Indian digit grouping (1,00,00,000). */
  indian?: boolean;
  durationMs?: number;
  className?: string;
};

function groupIndian(integer: string): string {
  if (integer.length <= 3) return integer;
  const last3 = integer.slice(-3);
  const rest = integer.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rest},${last3}`;
}

function format(n: number, decimals: number, indian: boolean): string {
  const fixed = n.toFixed(decimals);
  const [integer, fraction] = fixed.split(".");
  const grouped = indian
    ? groupIndian(integer)
    : integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction ? `${grouped}.${fraction}` : grouped;
}

export default function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  indian = false,
  durationMs = 1800,
  className = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // Server-render the final value so the number is always present in HTML.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(value * eased);
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {format(display, decimals, indian)}
      {suffix}
    </span>
  );
}
