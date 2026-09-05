export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-cream py-14">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-navy font-display text-xs text-cream">
                AB
              </span>
              <span className="font-display text-sm tracking-wide text-navy">
                ABC <span className="text-ink-muted">Fund Management</span>
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              123 Placeholder Marg, Bandra Kurla Complex, Mumbai, Maharashtra
              400051. This website is a template and does not represent an
              actual SEBI-registered entity.
            </p>
          </div>

          <div className="text-xs leading-relaxed text-ink-muted">
            <p className="font-medium uppercase tracking-wide text-ink">
              Contact
            </p>
            <p className="mt-3">
              <a
                href="mailto:hello@abc-fundmanagement.example"
                className="transition hover:text-navy"
              >
                hello@abc-fundmanagement.example
              </a>
            </p>
            <p className="mt-1.5">+91 00000 00000 (placeholder)</p>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-8">
          <p className="text-[11px] leading-relaxed text-ink-muted">
            <strong className="font-medium text-ink">Important:</strong> Past
            performance is not indicative of future results. All figures,
            statistics, and comparisons presented on this website are
            illustrative and for demonstration purposes only; they do not
            represent audited results, an actual track record, or a
            guarantee of future performance. This website is a template and
            does not constitute an offer to sell, or a solicitation of an
            offer to buy, any security or investment product, in any
            jurisdiction. Investing involves risk, including the possible
            loss of principal.
          </p>
          <p className="mt-4 text-[11px] text-ink-muted">
            © {year} ABC Fund Management. All rights reserved. Placeholder
            entity for template purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
