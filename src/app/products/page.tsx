import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductPortfolio } from "@/components/products/ProductPortfolio";

export const metadata: Metadata = {
  title: "Product Portfolio | LED, Solar, Flood, Highbay & COB Fixtures",
  description:
    "Explore DSS LED street, solar street, flood, highbay and COB/track light fixture categories, manufactured by Darshan Singh Auto Pvt. Ltd. in Sonipat, India.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<p className="container-dss section-space">Loading products...</p>}>
      <ProductPortfolio />
    </Suspense>
  );
}
