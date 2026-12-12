import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NotchCorner } from "@/components/ui/NotchCorner";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollExpandShell, SplitLinesReveal } from "@/components/ui/MotionPrimitives";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { categories, categoryHref, enquiryHref, getCategory, getProductsByCategory } from "@/lib/products";

type Params = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: `${category.name}`,
    description: `${category.tagline} DSS manufactures ${category.name.toLowerCase()} in Sonipat, India. Browse series and request a product enquiry.`,
    alternates: { canonical: categoryHref(category.slug) },
    openGraph: { title: `${category.name} | DSS`, description: category.tagline, images: [category.image] },
  };
}

export default async function CategoryPage({ params }: Params) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const items = getProductsByCategory(category.slug);

  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-8 lg:pb-12 lg:pt-12">
        <div
          aria-hidden="true"
          className="bg-technical-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_60%_38%,black_20%,transparent_88%)]"
        />
        <div className="container-dss grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Products", href: "/products" },
                { label: category.name },
              ]}
            />
            <h1 className="mt-8 max-w-[15ch]">
              <SplitLinesReveal immediate lines={[category.name]} />
            </h1>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-[50ch] text-lead">{category.intro}</p>
            </Reveal>
            <Reveal delay={0.3} className="mt-6 flex flex-wrap gap-3.5">
              <ButtonLink href={enquiryHref(category.slug)} variant="gradient" arrow>
                Send a Product Enquiry
              </ButtonLink>
              <ButtonLink href="#catalogue" variant="secondary">
                Browse Series
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal variant="scale" className="relative lg:col-span-6">
            <div className="bg-surface-aura relative aspect-[4/3.1] overflow-hidden rounded-bl-[88px] rounded-br-none rounded-tl-[124px] rounded-tr-[36px] shadow-[0_38px_82px_-44px_rgba(16,8,120,0.34)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ocean/15"
              />
              <img
                src={category.image}
                alt={category.imageAlt}
                fetchPriority="high"
                className="blend-fixture h-full w-full object-contain p-10 lg:p-12"
              />
            </div>
            <NotchCorner corner="bottom-right" fill="#ffffff" fillet={24}>
              <span className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-navy">
                <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
                {items.length} listed
              </span>
            </NotchCorner>
          </Reveal>
        </div>
      </section>

      <section className="container-dss pb-10 lg:pb-16" aria-label={`${category.name} catalogue`}>
        <ProductCatalog category={category} products={items} />
      </section>

      <section className="pb-6">
        <ScrollExpandShell className="container-dss !px-0">
          <div className="bg-navy relative overflow-hidden rounded-[44px] px-8 section-space text-white lg:rounded-[72px] lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(0,185,237,0.28),transparent)]"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-white/[0.06] px-4 py-1.5 eyebrow !text-cyan">
                  Custom B2B Requirement
                </span>
                <p className="mt-5 max-w-2xl font-display text-[clamp(22px,2vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em] !text-white">
                  Need a specific configuration for {category.name.toLowerCase()}? Connect with our team for official
                  catalogue specifications.
                </p>
              </div>
              <ButtonLink href={enquiryHref(category.slug)} variant="light" arrow className="self-start lg:self-auto">
                Send a Product Enquiry
              </ButtonLink>
            </div>
          </div>
        </ScrollExpandShell>
      </section>
    </>
  );
}
