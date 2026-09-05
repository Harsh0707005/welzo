type LogoProps = {
  tone?: "navy" | "cream";
  className?: string;
  markSize?: number;
};

export default function Logo({ tone = "navy", className = "", markSize = 34 }: LogoProps) {
  const isCream = tone === "cream";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex shrink-0 items-center justify-center rounded-[6px] ${
          isCream ? "bg-cream" : "bg-navy"
        }`}
        style={{ width: markSize, height: markSize }}
        aria-hidden="true"
      >
        <svg
          width={markSize * 0.68}
          height={markSize * 0.68}
          viewBox="0 0 44 44"
          fill="none"
        >
          <path
            d="M6 11 L14 33 L22 17 L30 33 L38 11"
            stroke={isCream ? "#0e2138" : "#cfae6c"}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="22" cy="17" r="2.6" fill={isCream ? "#a9832f" : "#faf7f0"} />
        </svg>
      </span>
      <span
        className={`font-display text-[1.35rem] font-medium leading-none tracking-tight ${
          isCream ? "text-cream" : "text-navy"
        }`}
      >
        Welzo
      </span>
    </span>
  );
}
