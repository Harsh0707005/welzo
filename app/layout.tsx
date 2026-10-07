import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree, JetBrains_Mono } from "next/font/google";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

const TITLE = "My Second Pay | Free risk-management education for Indian traders";
const DESCRIPTION =
  "9 out of 10 F&O traders lose money. My Second Pay teaches the risk rules most people skip — stop-losses, position sizing and knowing when not to trade. Free tools, free community, and your money never leaves your account.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mysecondpay.com"),
  title: { default: TITLE, template: "%s | My Second Pay" },
  description: DESCRIPTION,
  applicationName: "My Second Pay",
  keywords: [
    "My Second Pay",
    "risk management",
    "F&O",
    "position size calculator",
    "SIP planner",
    "stock checklist",
    "investor education",
    "India",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "My Second Pay",
    url: "https://mysecondpay.com",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#052e23",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:font-semibold focus:text-forest"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
