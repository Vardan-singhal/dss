import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CredibilityStrip } from "@/components/home/CredibilityStrip";
import { PortfolioBento } from "@/components/home/PortfolioBento";
import { AboutIntro } from "@/components/home/AboutIntro";
import { ManufacturingShowcase } from "@/components/home/ManufacturingShowcase";
import { EngineeringCallouts } from "@/components/home/EngineeringCallouts";
import { IndustryShowcase } from "@/components/home/IndustryShowcase";
import { CertificationStrip } from "@/components/home/CertificationStrip";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "LED Lighting Fixtures & Pressure Die-Casting Manufacturer in Sonipat, India",
  description:
    "DSS (Darshan Singh Auto Pvt. Ltd.) manufactures LED street, solar street, flood, highbay and COB/track light fixtures and pressure die-casting components in Rai, Sonipat.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <PortfolioBento />
      <AboutIntro />
      <ManufacturingShowcase />
      <EngineeringCallouts />
      <IndustryShowcase />
      <CertificationStrip />
      <FinalCta />
    </>
  );
}
