import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CredibilityStrip } from "@/components/home/CredibilityStrip";
import { AboutIntro } from "@/components/home/AboutIntro";
import { AboutWhoWeAre } from "@/components/home/AboutWhoWeAre";
import { ClienteleSection } from "@/components/home/ClienteleSection";
import { PortfolioBento } from "@/components/home/PortfolioBento";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { IndustryShowcase } from "@/components/home/IndustryShowcase";
import { ManufacturingShowcase } from "@/components/home/ManufacturingShowcase";
import { EngineeringCallouts } from "@/components/home/EngineeringCallouts";
import { VisionMissionSection } from "@/components/home/VisionMissionSection";
import { BlogSection } from "@/components/home/BlogSection";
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
      <AboutIntro />
      <AboutWhoWeAre />
      <ClienteleSection />
      <PortfolioBento />
      <FeaturedProducts />
      <IndustryShowcase />
      <ManufacturingShowcase />
      <EngineeringCallouts />
      <VisionMissionSection />
      <BlogSection />
      <CertificationStrip />
      <FinalCta />
    </>
  );
}
