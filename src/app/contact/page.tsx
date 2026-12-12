import type { Metadata } from "next";
import { Download, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitLinesReveal } from "@/components/ui/MotionPrimitives";
import { categories, getProduct } from "@/lib/products";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact DSS | Request a Quote & Product Enquiry",
  description:
    "Contact Darshan Singh Auto Pvt. Ltd. in Rai, Sonipat for LED fixture quotations, product enquiries and manufacturing requirements.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; model?: string }>;
}) {
  const { category, model } = await searchParams;
  const validCategory = categories.some((c) => c.slug === category) ? category : undefined;
  const validModel =
    validCategory && model && getProduct(validCategory, model) ? model : model && validCategory ? model : undefined;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`;

  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-8 lg:pb-12 lg:pt-12">
        <div
          aria-hidden="true"
          className="bg-technical-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_55%_30%,black_20%,transparent_88%)]"
        />
        <div className="container-dss">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
          <div className="section-heading-row mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <SectionHeader
              as="h1"
              eyebrow="Contact DSS"
              title={
                <SplitLinesReveal
                  immediate
                  lines={[
                    "Let’s Build Better",
                    <span key="lit" className="text-brand">
                      Lighting Solutions.
                    </span>,
                  ]}
                />
              }
            />
            <div className="flex flex-wrap gap-2.5 lg:pb-2">
              <a
                href="#business-enquiry"
                className="rounded-full bg-navy px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-royal"
              >
                Business Enquiry
              </a>
              <a
                href="#product-enquiry"
                className="rounded-full border border-navy/25 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-navy transition-colors hover:border-navy hover:bg-mist"
              >
                Product Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-dss grid gap-8 pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-16">
        <aside className="space-y-6 lg:col-span-5">
          <Reveal className="shape-leaf-md border border-line/85 bg-mist/80 p-7 sm:p-8">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand text-white">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-[22px] font-bold text-navy">Company address</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body">
              {company.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="flex items-center gap-5 rounded-full border border-line/85 bg-mist/80 p-4 pr-7">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-navy text-cyan">
              <Phone className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">Direct phone</h2>
              <a
                href={company.phone.href}
                className="mt-0.5 block font-display text-[20px] font-bold text-navy transition-colors hover:text-royal"
              >
                {company.phone.display}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="shape-leaf-flip relative aspect-[4/3.1] overflow-hidden border border-line shadow-[0_28px_60px_-38px_rgba(16,8,120,0.34)]">
              <iframe
                title="Map showing the DSS location in HSIIDC Industrial Estate, Rai, Sonipat"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </Reveal>

          <Reveal delay={0.2} className="shape-leaf-md bg-brand p-8 text-white">
            <span className="inline-flex rounded-full border border-white/25 bg-white/12 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em]">
              PDF Summary
            </span>
            <h2 className="mt-4 font-display text-[24px] font-bold !text-white">Product catalogue</h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/85">
              Download the DSS overview reference listing all five LED fixture families and in-house capabilities.
            </p>
            <a
              href={company.catalogueHref}
              download
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-[14px] font-bold text-navy transition-all hover:bg-navy hover:text-white"
            >
              <span>Download Catalogue</span>
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-navy text-cyan group-hover:bg-cyan group-hover:text-navy">
                <Download className="size-4" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </aside>

        <div className="space-y-6 lg:col-span-7">
          <Reveal>
            <EnquiryForm
              id="business-enquiry"
              enquiryType="business"
              title="Business enquiry"
              description="For OEM, distributor and project requirements. Your enquiry is recorded securely for review by the DSS team."
              shape="leaf"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <EnquiryForm
              id="product-enquiry"
              enquiryType="product"
              title="Product enquiry"
              description="Select a fixture category and optional model number. Include expected quantity so our team can respond accurately."
              defaultCategory={validCategory ?? ""}
              defaultModel={validModel ?? ""}
              shape="flip"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
