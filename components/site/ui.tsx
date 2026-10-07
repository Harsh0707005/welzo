import Link from "next/link";
import type { ReactNode } from "react";

/** Faint dot field + emerald glow used behind every dark hero. */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(52_201_138/0.28),transparent_65%)]" />
      <div className="absolute -bottom-56 -left-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgb(200_242_90/0.10),transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1.2px,transparent_1.2px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    </div>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, lede, children }: PageHeroProps) {
  return (
    <section className="on-dark relative overflow-hidden bg-forest text-white">
      <HeroBackdrop />
      <div className="wrap relative pb-20 pt-14 sm:pb-24 sm:pt-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.5rem,6.6vw,4.6rem)] font-extrabold leading-[1.02]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-dark-muted">{lede}</p>
        {children}
      </div>
    </section>
  );
}

type SectionHeadProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
};

export function SectionHead({ eyebrow, title, lede, className = "" }: SectionHeadProps) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-section mt-4 max-w-3xl">{title}</h2>
      {lede && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted on-dark:text-on-dark-muted">{lede}</p>}
    </div>
  );
}

type CtaPanelProps = {
  eyebrow: string;
  title: ReactNode;
  body: ReactNode;
};

export function CtaPanel({ eyebrow, title, body }: CtaPanelProps) {
  return (
    <section className="wrap py-16 sm:py-20">
      <div className="on-dark relative grid gap-8 overflow-hidden rounded-[28px] bg-brand p-8 text-white sm:p-12 md:grid-cols-2 md:items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(200_242_90/0.35),transparent_65%)]"
        />
        <div className="relative">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h-section mt-4">{title}</h2>
        </div>
        <div className="relative">
          <p className="text-lg leading-relaxed text-white/90">{body}</p>
          <Link href="/#join" className="btn btn-lime mt-6">
            Join free <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
