import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const TITLE = "My Second Pay | Disciplined Capital, Compounded with Conviction";
const DESCRIPTION =
  "My Second Pay is a research-led private fund manager for Indian investors, with ₹1 crore in assets under management and institutional-grade risk controls. Illustrative performance shown — past performance is not indicative of future results.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mysecondpay.com"),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "My Second Pay",
  keywords: ["My Second Pay", "fund management", "India", "private fund", "AUM", "investing"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "My Second Pay",
    url: "https://mysecondpay.com",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf7f0",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-full flex flex-col bg-cream text-ink antialiased">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.bar-fill{transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
