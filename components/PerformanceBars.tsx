"use client";

import { useEffect, useRef, useState } from "react";

export type StatRow = { period: string; fund: number; category: number };

type PerformanceBarsProps = {
  rows: StatRow[];
  maxValue: number;
};

export default function PerformanceBars({ rows, maxValue }: PerformanceBarsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-8">
      {rows.map((row, index) => {
        const fundPct = (row.fund / maxValue) * 100;
        const categoryPct = (row.category / maxValue) * 100;
        const delay = `${index * 140}ms`;

        return (
          <div key={row.period}>
            <div className="mb-2.5 flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-navy">{row.period}</span>
              <span className="font-display text-xl tabular-nums text-navy sm:text-2xl">
                {row.fund.toFixed(1)}%
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-line/60">
                <div
                  className="bar-fill absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold to-gold-soft"
                  style={
                    {
                      width: `${fundPct}%`,
                      "--bar-scale": inView ? 1 : 0,
                      "--bar-delay": delay,
                    } as React.CSSProperties
                  }
                />
              </div>
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-line/40">
                <div
                  className="bar-fill absolute inset-y-0 left-0 rounded-full bg-navy-soft/45"
                  style={
                    {
                      width: `${categoryPct}%`,
                      "--bar-scale": inView ? 1 : 0,
                      "--bar-delay": delay,
                    } as React.CSSProperties
                  }
                />
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-[11px] text-ink-muted">
              <span>Category average, illustrative</span>
              <span className="tabular-nums">{row.category.toFixed(1)}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
