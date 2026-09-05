import InterestButton from "./interest/InterestButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-navy font-display text-sm text-cream">
            AB
          </span>
          <span className="truncate font-display text-sm tracking-wide text-navy sm:text-base">
            ABC <span className="text-ink-muted">Fund Management</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-ink-muted md:flex">
          <a href="#performance" className="transition hover:text-navy">
            Performance
          </a>
          <a href="#approach" className="transition hover:text-navy">
            Approach
          </a>
          <a href="#faq" className="transition hover:text-navy">
            Questions
          </a>
        </nav>

        <InterestButton className="shrink-0 whitespace-nowrap rounded-sm border border-navy px-3.5 py-2 text-xs font-medium text-navy transition hover:bg-navy hover:text-cream cursor-pointer sm:px-4 sm:text-sm">
          Show interest
        </InterestButton>
      </div>
    </header>
  );
}
