import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductPortfolio } from "@/components/products/ProductPortfolio";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FooterCallToAction } from "@/components/ui/FooterCallToAction";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Product Portfolio | LED, Solar, Flood, Highbay & COB Fixtures",
  description:
    "Explore DSS LED street, solar street, flood, highbay and COB/track light fixture categories, manufactured by Darshan Singh Auto Pvt. Ltd. in Sonipat, India.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        src="/banners/our-products.webp"
        leading="Our"
        accent="Products"
        description="A complete range of LED fixtures"
      />
      <Suspense fallback={<p className="container-dss section-space">Loading products…</p>}>
        <ProductPortfolio />
      </Suspense>
      <FooterCallToAction
        id="products-enquiry"
        title={<>Find the right fixture <span className="text-brand">for your project</span></>}
        description="Share your application, model requirements or quantities with the DSS team for specifications and a quote."
      >
        <ButtonLink href="/contact#business-enquiry" arrow>
          Request a Quote
        </ButtonLink>
        <ButtonLink href="/quality" variant="secondary">
          Certifications
        </ButtonLink>
      </FooterCallToAction>
    </>
  );
}
