import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { NotchCorner } from "@/components/ui/NotchCorner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitLinesReveal } from "@/components/ui/MotionPrimitives";
import { categories, categoryHref, getProductsByCategory, searchProducts } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata: Metadata = {
  title: "Product Portfolio | LED, Solar, Flood, Highbay & COB Fixtures",
  description:
    "Explore DSS LED street, solar street, flood, highbay and COB/track light fixture categories, manufactured by Darshan Singh Auto Pvt. Ltd. in Sonipat, India.",
  alternates: { canonical: "/products" },
};

const shapes = [
  "rounded-tl-[88px] rounded-tr-[28px] rounded-bl-[56px] rounded-br-none",
  "rounded-tl-[28px] rounded-tr-[96px] rounded-bl-[88px] rounded-br-none",
  "rounded-tl-[108px] rounded-tr-[28px] rounded-bl-[32px] rounded-br-none",
  "rounded-tl-[120px] rounded-tr-[120px] rounded-bl-[36px] rounded-br-none",
  "rounded-tl-[36px] rounded-tr-[88px] rounded-bl-[72px] rounded-br-none",
];

export default async function ProductsPage({ searchParams }: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = (typeof params.q === "string" ? params.q : "").trim().slice(0, 120);
  if (query) {
    const results = searchProducts(query);
    return (
      <section className="container-dss section-space">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Search" }]} />
        <h1 className="mt-6 text-h2 lg:mt-8">Search results for &ldquo;{query}&rdquo;</h1>
        <p className="mt-4 text-body">{results.length} {results.length === 1 ? "product found" : "products found"}.</p>
        {results.length > 0 ? (
          <div className="section-content grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl bg-mist p-6 text-body">Try a category such as street, solar or flood, or a model number such as SL-511.</p>
        )}
        <Link href="/products" className="mt-10 inline-flex rounded-full bg-brand px-6 py-3 font-semibold text-white">Browse all products</Link>
      </section>
    );
  }
  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-8 lg:pb-12 lg:pt-12">
        <div
          aria-hidden="true"
          className="bg-technical-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_30%,black_20%,transparent_88%)]"
        />
        <div className="container-dss">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
          <div className="mt-6 max-w-4xl lg:mt-8">
            <SectionHeader
              as="h1"
              eyebrow="Our product portfolio"
              title={
                <SplitLinesReveal
                  immediate
                  lines={[
                    "LED lighting fixtures for",
                    <span key="infra" className="text-brand">
                      industrial & infrastructure use.
                    </span>,
                  ]}
                />
              }
              description="Five precision fixture families organised by catalogue series. Select any category to search models, review available specifications, and send a B2B enquiry."
            />
          </div>
        </div>
      </section>

      <section className="container-dss pb-10 lg:pb-16">
        <ul className="flex flex-col gap-8 lg:gap-10">
          {categories.map((category, index) => {
            const reverse = index % 2 === 1;
            const count = getProductsByCategory(category.slug).length;
            return (
              <li key={category.slug}>
                <Reveal variant={reverse ? "right" : "left"}>
                  <Link
                    href={categoryHref(category.slug)}
                    className="group grid items-center gap-8 rounded-[44px] border border-line/80 bg-white p-5 transition-all duration-700 hover:border-cyan/45 hover:shadow-[0_42px_84px_-44px_rgba(3,69,184,0.38)] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
                  >
                    <div className={`relative lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                      <div className={`bg-surface-lens aspect-[16/11] overflow-hidden ${shapes[index]}`}>
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="blend-fixture h-full w-full object-contain p-8 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.06] lg:p-12"
                        />
                      </div>
                      <NotchCorner corner="bottom-right" fill="#ffffff" fillet={24}>
                        <span className="inline-flex size-14 items-center justify-center rounded-full bg-navy text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-brand">
                          <ArrowUpRight className="size-5 text-cyan group-hover:text-white" aria-hidden="true" />
                        </span>
                      </NotchCorner>
                    </div>

                    <div className={`px-2 lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                      <span className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
                        {String(index + 1).padStart(2, "0")} · {count} LISTINGS
                      </span>
                      <h2 className="mt-5 text-h2 transition-colors duration-300 group-hover:text-royal">
                        {category.name}
                      </h2>
                      <p className="mt-4 max-w-[48ch] text-lead">{category.intro}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {category.series.map((s) => (
                          <span
                            key={s.id}
                            className="rounded-full border border-line bg-mist/65 px-3.5 py-1.5 text-[12.5px] font-medium text-navy"
                          >
                            {s.label}
                          </span>
                        ))}
                      </div>
                      <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-mist px-5 py-2.5 font-display text-[14px] font-bold text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
                        Explore {category.name}
                        <ArrowUpRight className="size-4 text-cyan" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
