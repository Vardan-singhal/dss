"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink, buttonClass } from "@/components/ui/ButtonLink";
import { categories, getCategory, getProductsByCategory, searchProducts, type Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { ProductEnquiryDialog } from "./ProductEnquiryDialog";
import styles from "./ProductPortfolio.module.css";

export function ProductPortfolio() {
  const searchParams = useSearchParams();
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);
  const query = (searchParams.get("q") ?? "").trim().slice(0, 120);
  const category = getCategory(searchParams.get("category") ?? "") ?? categories[0];
  const listings = query ? searchProducts(query) : getProductsByCategory(category.slug);
  const breadcrumbs = query
    ? [{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Search" }]
    : [{ label: "Home", href: "/" }, { label: "Products" }];

  return (
    <section id="product-listings" aria-labelledby="product-listings-title" className={styles.portfolio}>
      <div className="container-dss">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,26rem)] lg:items-end lg:gap-10">
          <div>
            <h2 id="product-listings-title" className="text-h2 text-navy">
              Explore our <span className="text-brand">LED fixture range</span>
            </h2>
            <p className="mt-3 max-w-[60ch] text-lead text-body">
              Select a fixture category to browse its products and open an enquiry form for any listing.
            </p>
          </div>
          <form
            action="/products#selected-fixtures"
            method="get"
            role="search"
            aria-label="Fixture catalogue"
            className="rounded-[24px] border border-line bg-white/90 p-3.5 shadow-[0_15px_35px_-30px_rgba(3,69,184,0.7)] sm:p-4"
          >
            <label htmlFor="catalogue-search" className="block ps-1 font-display text-[15px] font-extrabold text-navy">
              Find a fixture
            </label>
            <div className="mt-2 flex min-w-0 items-center gap-1 rounded-full border border-line bg-mist p-1 focus-within:border-royal focus-within:ring-2 focus-within:ring-ocean/20">
              <input
                key={query}
                id="catalogue-search"
                name="q"
                type="search"
                maxLength={120}
                defaultValue={query}
                placeholder="Model or fixture type"
                className="min-w-0 flex-1 bg-transparent ps-2.5 text-sm text-navy outline-none placeholder:text-mute sm:ps-3.5"
              />
              <button
                type="submit"
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-royal px-3 text-sm font-bold text-white transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
              >
                <Search className="size-4" aria-hidden="true" />
                Search
              </button>
            </div>
          </form>
        </div>

        <div className="section-content grid grid-cols-1 items-start gap-5 md:grid-cols-[clamp(12rem,23vw,18rem)_minmax(0,1fr)] lg:gap-7">
          <nav
            aria-labelledby="fixture-categories-title"
            className="rounded-[24px] border border-line bg-white p-3.5 md:sticky md:top-[88px] lg:p-4"
          >
            <h3 id="fixture-categories-title" className="px-2 pb-2 font-display text-base font-extrabold text-navy">
              Fixture categories
            </h3>
            <ul className="grid gap-1.5">
              {categories.map((item) => {
                const selected = !query && item.slug === category.slug;

                return (
                  <li key={item.slug}>
                    <Link
                      href={`/products?category=${item.slug}`}
                      scroll={false}
                      aria-current={selected ? "true" : undefined}
                      className={`flex min-h-11 items-center justify-between gap-2 rounded-2xl px-3 py-2.5 text-sm font-semibold leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal ${
                        selected ? "bg-royal text-white" : "bg-mist/65 text-navy hover:bg-haze"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <section id="selected-fixtures" aria-labelledby="selected-fixtures-title" className="min-w-0">
            <div className="rounded-[24px] border border-line bg-white/90 px-4 py-4 sm:px-5" aria-live="polite">
              <h2 id="selected-fixtures-title" className="text-h3 text-navy [overflow-wrap:anywhere]">
                {query ? <>Search results for &ldquo;{query}&rdquo;</> : category.name}
              </h2>
              <p className="mt-1.5 text-sm text-body">
                {listings.length} {listings.length === 1 ? "product" : "products"}{query ? " found." : ""}
              </p>
            </div>

            {listings.length ? (
              <ul aria-label="Products" className="mt-4 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                {listings.map((product, index) => (
                  <li key={product.slug} className="min-w-0 rounded-[24px] border border-line bg-white p-3 sm:p-4">
                    <ProductCard
                      product={product}
                      index={index}
                      enquiryAction={
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          aria-label={`Enquire about ${product.title}`}
                          onClick={() => setEnquiryProduct(product)}
                          className={buttonClass({ size: "sm", className: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal" })}
                        >
                          Enquire Now
                        </button>
                      }
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 rounded-[24px] border border-line bg-white p-5 text-body sm:p-6">
                Try a category such as street, solar or flood, or a model number such as SL-511.
              </p>
            )}
            {query && (
              <ButtonLink href="/products#selected-fixtures" variant="secondary" className="mt-5">
                Browse all products
              </ButtonLink>
            )}
          </section>
        </div>
      </div>

      {enquiryProduct && <ProductEnquiryDialog product={enquiryProduct} onClose={() => setEnquiryProduct(null)} />}
    </section>
  );
}
