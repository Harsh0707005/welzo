import Logo from "./Logo";

const LINKS = [
  { href: "#performance", label: "Performance" },
  { href: "#approach", label: "Approach" },
  { href: "#investors", label: "Investors" },
  { href: "#faq", label: "Questions" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-cream pb-10 pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              Research-led private fund management for Indian investors, with
              ₹1 crore in assets under management.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-ink-muted">
              123 Placeholder Marg, Bandra Kurla Complex, Mumbai, Maharashtra
              400051. This website is a template and does not represent an
              actual SEBI-registered entity.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-ink">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-underline transition-colors hover:text-navy">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow text-ink">Contact</p>
            <p className="mt-4 text-sm text-ink-muted">
              <a href="mailto:hello@mysecondpay.com" className="link-underline transition-colors hover:text-navy">
                hello@mysecondpay.com
              </a>
            </p>
            <p className="mt-2 text-sm text-ink-muted">+91 00000 00000 (placeholder)</p>
            <p className="mt-2 text-sm text-ink-muted">Mumbai, India</p>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-8">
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
          <div className="mt-6 flex flex-col gap-2 text-[11px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} My Second Pay. All rights reserved. Placeholder entity for
              template purposes only.
            </p>
            <a href="#top" className="link-underline self-start transition-colors hover:text-navy sm:self-auto">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
