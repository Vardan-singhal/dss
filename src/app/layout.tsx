import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, IBM_Plex_Mono, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ScrollProgressRail } from "@/components/ui/MotionPrimitives";
import { JsonLd } from "@/components/ui/JsonLd";
import { company, siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DSS | LED Lighting Fixtures & Pressure Die-Casting Manufacturer, Sonipat",
    template: "%s | DSS",
  },
  description: company.description,
  applicationName: "DSS",
  icons: {
    icon: { url: company.logo, type: "image/png" },
    apple: { url: company.logo, type: "image/png" },
  },
  keywords: [
    "LED lighting fixtures manufacturer",
    "LED street light fixtures",
    "solar street light fixtures",
    "LED flood light fixtures",
    "highbay light fixtures",
    "pressure die-casting components",
    "industrial LED fixture manufacturer",
    "LED fixture manufacturer in India",
  ],
  openGraph: {
    type: "website",
    siteName: "Darshan Singh Auto Pvt. Ltd.",
    locale: "en_IN",
    url: siteUrl,
    title: "DSS | Engineered LED Lighting & Pressure Die-Casting",
    description: company.description,
    images: [{ url: company.logo, width: 1919, height: 820, alt: company.legalName }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#100878",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.shortName,
  legalName: company.legalName,
  logo: new URL(company.logo, siteUrl).href,
  url: siteUrl,
  description: company.description,
  telephone: company.phone.display,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.streetAddress,
    addressLocality: company.address.locality,
    addressRegion: company.address.region,
    postalCode: company.address.postalCode,
    addressCountry: company.address.country,
  },
  knowsAbout: [
    "LED street light fixtures",
    "Solar street light fixtures",
    "LED flood light fixtures",
    "Highbay light fixtures",
    "COB track light fixtures",
    "Pressure die-casting",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="bg-white font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 py-2.5 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgressRail />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  );
}
