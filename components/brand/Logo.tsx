/*
 * "The Tenth" — ten dots stacked 4-3-2-1. The nine below fade as they sink
 * (9 in 10 traders lose); the tenth becomes a rising leaf (the 1 who does it
 * differently, and growth). The stack also reads as an upward arrow.
 */

export const MARK_ROWS: Array<[number, number[], number]> = [
  [85, [20, 40, 60, 80], 0.42],
  [65, [30, 50, 70], 0.68],
  [45, [40, 60], 1],
];

export const LEAF_PATH = "M50 33.5 C49 22 55.5 13.5 69 10.5 C70.5 23.5 63 32 50 33.5 Z";

type MarkProps = {
  size?: number;
  /** "tile" sits in a forest rounded square; "light"/"dark" are tile-less for those backgrounds. */
  variant?: "tile" | "light" | "dark";
  animated?: boolean;
  className?: string;
};

export function LogoMark({ size = 40, variant = "tile", animated = false, className = "" }: MarkProps) {
  const onLight = variant === "light";
  const dot = onLight ? "#0b6b4d" : "#34c98a";
  const leaf = onLight ? "#13a06f" : "#c8f25a";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {variant === "tile" && <rect width="100" height="100" rx="24" fill="#063b2d" />}
      {MARK_ROWS.map(([cy, xs, opacity]) =>
        xs.map((cx) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="7.2"
            fill={dot}
            opacity={onLight ? Math.max(0.32, opacity - 0.1) : opacity}
          />
        ))
      )}
      <path d={LEAF_PATH} fill={leaf} className={animated ? "leaf-rise" : undefined} />
    </svg>
  );
}

type LogoProps = {
  tone?: "dark" | "light";
  markSize?: number;
  className?: string;
};

/** Full lockup. `tone` is the background it sits on. */
export default function Logo({ tone = "dark", markSize = 36, className = "" }: LogoProps) {
  const onDark = tone === "dark";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark
        size={markSize}
        className={onDark ? "rounded-[9px] ring-1 ring-white/10" : ""}
      />
      <span
        className={`font-display whitespace-nowrap text-[1.2rem] font-extrabold leading-none sm:text-[1.3rem] ${
          onDark ? "text-white" : "text-ink"
        }`}
      >
        My Second <span className={onDark ? "text-lime" : "text-brand"}>Pay</span>
      </span>
    </span>
  );
}
