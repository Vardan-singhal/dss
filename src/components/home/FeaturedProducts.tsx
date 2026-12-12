"use client";

import { products } from "@/lib/products";
import { ProductCard } from "../products/ProductCard";
import { ButtonLink } from "../ui/ButtonLink";
import { SplitLinesReveal, StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";

const featuredSlugs = [
  "sl-511",
  "standard-street",
  "ssl-series",
  "gm-series",
  "highbay-fixtures",
  "cob-track-fixtures",
] as const;

export function FeaturedProducts() {
  const featured = featuredSlugs
    .map((slug) => products.find((item) => item.slug === slug))
    .filter((item): item is (typeof products)[number] => Boolean(item));

  return (
    <section id="featured-products" aria-labelledby="featured-products-title" className="bg-white section-space">
      <div className="container-dss">
        <div className="section-heading-row flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionHeader
            eyebrow="Our products"
            title={
              <span id="featured-products-title">
                <SplitLinesReveal
                  lines={[
                    "Featured Fixtures &",
                    <span key="series" className="text-brand">
                      Catalogue Series.
                    </span>,
                  ]}
                />
              </span>
            }
            description="Selected LED street, solar, flood, highbay, and COB/track configurations manufactured at our Rai facility."
          />
          <Reveal delay={0.18} className="self-start lg:self-auto">
            <ButtonLink href="/products" variant="secondary" arrow>
              Browse Full Catalogue
            </ButtonLink>
          </Reveal>
        </div>

        <StaggerArc className="section-content grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {featured.map((product, index) => (
            <StaggerArcItem key={product.slug} y={32}>
              <ProductCard product={product} index={index} />
            </StaggerArcItem>
          ))}
        </StaggerArc>
      </div>
    </section>
  );
}

