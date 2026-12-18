import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { SplitLinesReveal } from "@/components/ui/MotionPrimitives";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGallery } from "@/components/products/ProductGallery";
import {
  categoryHref,
  enquiryHref,
  getCategory,
  getProduct,
  getProductsByCategory,
  productHref,
  products,
} from "@/lib/products";
import { company, siteUrl } from "@/lib/site";

type Params = { params: Promise<{ category: string; model: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, model: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category: categorySlug, model } = await params;
  const product = getProduct(categorySlug, model);
  if (!product) return {};
  return {
    title: `${product.title} | ${getCategory(categorySlug)?.name ?? "Products"}`,
    description: product.summary.slice(0, 155),
    alternates: { canonical: productHref(product) },
    openGraph: { title: `${product.title} | DSS`, description: product.summary.slice(0, 155), images: [product.image] },
  };
}

export default async function ProductDetailPage({ params }: Params) {
  const { category: categorySlug, model } = await params;
  const product = getProduct(categorySlug, model);
  const category = getCategory(categorySlug);
  if (!product || !category) notFound();

  const facts = [
    { label: "Model number", value: product.model },
    { label: "Product category", value: category.name },
    { label: "Series", value: product.seriesLabel },
    { label: "Fixture type", value: product.fixtureType },
    { label: "Suitable wattage", value: product.wattage },
    { label: "Mounting clamp configuration", value: product.clampConfiguration },
    { label: "Pipe inner diameter", value: product.pipeDiameter },
    { label: "Battery size", value: product.batterySize },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  const related = getProductsByCategory(category.slug).filter((p) => p.slug !== product.slug).slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    model: product.model,
    description: product.summary,
    image: `${siteUrl}${product.image}`,
    category: category.name,
    brand: { "@type": "Brand", name: company.shortName },
    manufacturer: { "@type": "Organization", name: company.legalName },
  };

  return (
    <>
      <section className="container-dss pb-8 pt-8 lg:pb-12 lg:pt-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: category.name, href: categoryHref(category.slug) },
            { label: product.title },
          ]}
        />

        <div className="mt-6 grid items-start gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="scale" className="lg:col-span-7">
            <ProductGallery images={product.gallery ?? [{ src: product.image, alt: product.imageAlt }]} />
            <p className="mt-4 pl-2 text-[12.5px] text-mute">
              Additional front, rear and side views will be published directly from the official DSS catalogue where
              available.
            </p>
          </Reveal>

          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-ocean/20 bg-mist px-4 py-1.5 eyebrow">
              <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
              {category.name}
            </span>
            <h1 className="mt-5 text-h2">
              <SplitLinesReveal immediate lines={[product.title]} />
            </h1>
            <Reveal delay={0.15}>
              <p className="mt-5 text-lead">{product.summary}</p>
            </Reveal>

            <Reveal delay={0.25}>
              <dl className="mt-8 flex flex-col gap-2.5">
                {facts.map((fact, idx) => (
                  <div
                    key={fact.label}
                    className={`flex items-center justify-between gap-4 rounded-full px-5 py-3 text-[14.5px] ${
                      idx % 2 === 0 ? "bg-mist/90" : "border border-line/80 bg-white"
                    }`}
                  >
                    <dt className="text-mute">{fact.label}</dt>
                    <dd className="text-right font-sans text-[13.5px] font-semibold tabular-nums text-navy">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.35} className="mt-6 flex flex-wrap gap-3.5">
              <ButtonLink href={enquiryHref(category.slug, product.model)} variant="gradient" arrow>
                Send Product Enquiry
              </ButtonLink>
              <ButtonLink href={company.catalogueHref} variant="secondary" download>
                <Download className="size-4" aria-hidden="true" />
                Download Catalogue
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="specs-title" className="container-dss section-space">
        <Reveal>
          <div className="shape-leaf-md border border-ocean/15 bg-mist/75 p-7 sm:p-10 lg:p-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 eyebrow">
                  Technical specifications
                </span>
                <h2 id="specs-title" className="mt-4 text-h3">
                  Catalogue data for {product.title}
                </h2>
                <p className="mt-3 text-[clamp(14px,1.02vw,16px)] leading-[1.45] text-body">
                  Only catalogue-verified fields are displayed. Unavailable fields are omitted rather than estimated.
                </p>
              </div>
              <div className="lg:col-span-8">
                <table className="-mt-2.5 w-full border-separate border-spacing-y-2.5 text-left text-[15px]">
                  <caption className="sr-only">Technical specifications for {product.title}</caption>
                  <tbody>
                    {facts.map((fact) => (
                      <tr key={fact.label} className="bg-white shadow-[0_10px_24px_-20px_rgba(16,8,120,0.45)]">
                        <th scope="row" className="w-1/2 rounded-l-full py-4 pl-6 pr-4 font-medium text-navy">
                          {fact.label}
                        </th>
                        <td className="rounded-r-full py-4 pl-4 pr-6 font-sans text-[14px] font-medium tabular-nums text-body">
                          {fact.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section-inset px-2 py-6 sm:px-4 lg:px-6 lg:py-8">
          <div className="rounded-[44px] bg-mist section-space lg:rounded-[76px]">
            <div className="container-dss">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <h2 id="related-title" className="text-h2">
                  Related products
                </h2>
                <ButtonLink href={categoryHref(category.slug)} variant="secondary" arrow size="sm">
                  All {category.name}
                </ButtonLink>
              </div>
              <div className="section-content grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item, idx) => (
                  <Reveal key={item.slug} delay={idx * 0.1}>
                    <ProductCard product={item} index={idx} notchFill="#f2f6fc" />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <JsonLd data={productSchema} />
    </>
  );
}
