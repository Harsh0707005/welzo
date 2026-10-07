import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { NAV } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="bg-forest text-on-dark-muted">
      <div className="wrap py-14">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <div>
            <Logo />
            <p className="mt-3 text-sm">Pune · Mumbai · Surat · Registered office: to be added</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
            <Link href="/#join" className="font-semibold text-lime hover:text-white">
              Join free
            </Link>
          </nav>
        </div>
        <div className="mt-8 space-y-4 text-[13px] leading-relaxed">
          <p>
            My Second Pay provides investor education only. We are not registered with SEBI as a Research Analyst
            or Investment Adviser and do not provide investment advice or recommendations on specific securities.
            Nothing on this website is an offer, solicitation or recommendation to buy or sell any security.
          </p>
          <p>
            Statistics quoted are from SEBI studies on individual traders (equity derivatives, FY25; intraday equity
            cash, FY23). Investments in securities markets are subject to market risks. Read all related documents
            carefully before investing.
          </p>
          <p>© {new Date().getFullYear()} My Second Pay</p>
        </div>
      </div>
    </footer>
  );
}
