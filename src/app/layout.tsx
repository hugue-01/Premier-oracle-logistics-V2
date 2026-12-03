import type { Metadata, Viewport } from "next";
import { Alata, Instrument_Sans, Source_Code_Pro } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingContact } from "@/components/layout/floating-contact";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { site } from "@/lib/site";
import "./globals.css";

// Stitch design system: Alata (display), Instrument Sans (text), Source Code Pro (reference numbers).
const alata = Alata({ variable: "--font-alata", subsets: ["latin"], weight: "400" });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ variable: "--font-source-code", subsets: ["latin"], weight: ["500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.slogan}`,
    template: `%s | ${site.shortName}`,
  },
  description:
    "Kigali-based freight forwarding, air & sea logistics, ground transport, warehousing and customs clearing. Instant quotes, published RWAFFA customs tariffs and shipment tracking.",
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_RW",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B2562",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${alata.variable} ${instrument.variable} ${sourceCode.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy-800 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingContact />
        <CookieConsent />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
