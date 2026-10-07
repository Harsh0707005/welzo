import type { ReactNode } from "react";

type NumberFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  step?: number | string;
  min?: number;
};

export function NumberField({ id, label, value, onChange, step = "any", min = 0 }: NumberFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field field-num"
      />
    </div>
  );
}

type RangeFieldProps = {
  id: string;
  label: string;
  display: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
};

export function RangeField({ id, label, display, hint, value, min, max, step, onChange }: RangeFieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="label">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm font-bold text-brand-ink">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-3"
      />
      <p className="mt-1 text-[13px] text-muted">{hint}</p>
    </div>
  );
}

export function InputPanel({ children }: { children: ReactNode }) {
  return <div className="card space-y-5 self-start p-6">{children}</div>;
}

type StatProps = {
  label: ReactNode;
  value: string;
  note?: ReactNode;
  tone?: "hero" | "loss" | "plain";
  valueClassName?: string;
};

export function Stat({ label, value, note, tone = "plain", valueClassName = "" }: StatProps) {
  const box =
    tone === "hero"
      ? "on-dark bg-forest text-white border-forest"
      : tone === "loss"
        ? "bg-loss text-white border-loss"
        : "bg-white text-ink border-line";
  const sub = tone === "plain" ? "text-muted" : "text-white/80";
  return (
    <div className={`rounded-[18px] border p-4 ${box}`}>
      <p className={`text-[13px] font-semibold ${tone === "plain" ? "text-muted" : "text-white/85"}`}>{label}</p>
      <p
        className={`mt-2 font-mono text-[1.4rem] font-bold leading-tight tabular-nums ${tone === "hero" ? "text-lime" : ""} ${valueClassName}`}
      >
        {value}
      </p>
      {note && <p className={`mt-1.5 text-xs leading-snug ${sub}`}>{note}</p>}
    </div>
  );
}

export function Note({ tone, children }: { tone: "ok" | "warn"; children: ReactNode }) {
  return (
    <p
      aria-live="polite"
      className={`rounded-2xl px-5 py-4 text-[15px] font-semibold ${
        tone === "ok" ? "bg-brand-soft text-brand-ink" : "bg-lime-soft text-lime-ink"
      }`}
    >
      {children}
    </p>
  );
}

type ToolSectionProps = {
  id: string;
  kicker: string;
  title: ReactNode;
  lede: ReactNode;
  children: ReactNode;
};

export function ToolSection({ id, kicker, title, lede, children }: ToolSectionProps) {
  return (
    <section id={id} className="scroll-mt-28 border-b border-line py-16 last:border-b-0 sm:py-20">
      <p className="eyebrow">{kicker}</p>
      <h2 className="h-section mt-4 max-w-2xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-lg text-muted">{lede}</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.4fr)]">{children}</div>
    </section>
  );
}
