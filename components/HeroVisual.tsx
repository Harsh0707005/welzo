/**
 * Bespoke, asset-free hero illustration: a "ledger card" with an illustrative
 * growth curve for the strategy vs. category average. Animations are CSS-only
 * and fully disabled under prefers-reduced-motion (see globals.css).
 */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
      {/* soft gold halo */}
      <div className="gold-glow pointer-events-none absolute -inset-16 -z-10 rounded-full" />

      <div className="card float-slow relative overflow-hidden p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="eyebrow text-gold">Flagship strategy · Illustrative</div>
            <div className="mt-2 font-display text-[2.6rem] leading-none text-navy sm:text-5xl">
              18.4<span className="text-2xl align-top text-gold sm:text-3xl">%</span>
            </div>
            <div className="mt-1.5 text-xs text-ink-muted">Illustrative annualized return</div>
          </div>
          <div className="shrink-0 whitespace-nowrap rounded-sm border border-line bg-cream px-3 py-2 text-right">
            <div className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">AUM</div>
            <div className="mt-0.5 font-display text-lg leading-none text-navy">₹1 Cr</div>
          </div>
        </div>

        <svg
          viewBox="0 0 520 260"
          className="mt-6 h-auto w-full"
          role="img"
          aria-label="Illustrative growth curve: strategy versus category average"
        >
          <defs>
            <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cfae6c" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#cfae6c" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a9832f" />
              <stop offset="100%" stopColor="#cfae6c" />
            </linearGradient>
          </defs>

          {/* grid */}
          {[40, 90, 140, 190, 240].map((y) => (
            <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="#e4dfcf" strokeWidth="1" />
          ))}

          {/* category average (muted, dashed) */}
          <path
            d="M0 226 C 70 222, 120 214, 180 204 S 300 178, 360 166 S 470 142, 520 134"
            fill="none"
            stroke="#1f3b4d"
            strokeOpacity="0.38"
            strokeWidth="1.6"
            className="draw-path-slow"
          />

          {/* strategy area + line */}
          <path
            d="M0 230 C 60 224, 110 212, 160 196 S 240 150, 300 126 S 400 82, 450 60 S 500 34, 520 26 L 520 260 L 0 260 Z"
            fill="url(#hero-area)"
            className="fade-late"
          />
          <path
            d="M0 230 C 60 224, 110 212, 160 196 S 240 150, 300 126 S 400 82, 450 60 S 500 34, 520 26"
            fill="none"
            stroke="url(#hero-line)"
            strokeWidth="3"
            strokeLinecap="round"
            className="draw-path"
          />

          {/* terminal marker */}
          <g className="fade-later">
            <circle cx="520" cy="26" r="12" fill="#a9832f" opacity="0.25" className="pulse-ring" />
            <circle cx="520" cy="26" r="5" fill="#a9832f" stroke="#fffdf8" strokeWidth="2.5" />
          </g>

          {/* axis labels */}
          {["FY21", "FY22", "FY23", "FY24", "FY25"].map((label, i) => (
            <text
              key={label}
              x={i * 118 + 6}
              y="256"
              fontSize="10"
              fill="#56636b"
              fontFamily="var(--font-body), system-ui, sans-serif"
              letterSpacing="0.08em"
            >
              {label}
            </text>
          ))}
        </svg>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-[11px] text-ink-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-gold" /> My Second Pay (illustrative)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-[2px] w-3 rounded-full bg-navy-soft/45" /> Category average (illustrative)
          </span>
        </div>
      </div>

      {/* floating chips */}
      <div className="card float-slower absolute -left-3 top-[42%] hidden items-center gap-3 px-4 py-3 sm:flex lg:-left-10">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-cream">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 10L6 6L8.5 8.5L12 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>
          <span className="block text-[10px] uppercase tracking-[0.16em] text-ink-muted">Category rank</span>
          <span className="block font-display text-base leading-tight text-navy">Top 1% · illustrative</span>
        </span>
      </div>

      <div className="card float-slow absolute -bottom-9 right-2 hidden items-center gap-3 px-4 py-3 sm:flex lg:-right-8">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-pale text-gold">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M7 1.5L12 3.5V7C12 9.8 9.9 12 7 12.8C4.1 12 2 9.8 2 7V3.5L7 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M5 7L6.5 8.5L9.2 5.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>
          <span className="block text-[10px] uppercase tracking-[0.16em] text-ink-muted">Risk controls</span>
          <span className="block font-display text-base leading-tight text-navy">Defined exposure limits</span>
        </span>
      </div>
    </div>
  );
}
