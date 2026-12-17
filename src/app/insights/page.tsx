import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { insightTopics } from "@/lib/insights";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FooterCallToAction } from "@/components/ui/FooterCallToAction";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Knowledge & Insights",
  description: "Explore DSS insights on LED fixture manufacturing, enclosure design and solar street lighting.",
  alternates: { canonical: "/insights" },
};

const notes = {
  "adc-12-die-casting-thermal-management":
    "When comparing fixture housings, review the fin geometry alongside the mounting arrangement and finished housing dimensions. The casting, machining and inspection stages all contribute to the fit of the assembled fixture.",
  "ip66-sealing-street-flood-fixtures":
    "Review the gasket seating surfaces, cable entry and mounting layout together when specifying an outdoor enclosure. Ask DSS to confirm the protection marking for the exact model and configuration you are considering.",
  "solar-street-lighting-public-corridors":
    "When planning an off-grid lighting project, record the pole and mounting arrangement, the intended operating schedule and the available space for the battery and panel. Check those details against the model you are reviewing.",
} satisfies Record<(typeof insightTopics)[number]["slug"], string>;

export default function InsightsPage() {
  return (
    <>
      <PageBanner
        src="/banners/insights.webp"
        leading="Insights"
        description="Manufacturing, fixture design and LED lighting applications"
      />

      <section id="blogs" aria-labelledby="blogs-title" className="bg-[radial-gradient(ellipse_at_86%_12%,#deefff,transparent_58%),linear-gradient(180deg,#f8fbff,#fff_84%)]">
        <div className="container-dss pb-11 pt-6 lg:pb-16 lg:pt-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
          <div className="mt-7 max-w-3xl lg:mt-9">
            <p className="eyebrow">Technical topics</p>
            <h2 id="blogs-title" className="mt-3 text-h2 text-navy">
              Inside <span className="text-brand">LED fixture design</span>
            </h2>
            <p className="mt-4 text-lead text-body">
              Explore how fixture housings are made, what to review in an outdoor enclosure and which details to
              consider for off-grid solar lighting.
            </p>
          </div>
          <ul aria-label="Insights" className="section-content grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {insightTopics.map(({ slug, category, Icon, title, excerpt, image, imageAlt, href, linkLabel }) => (
              <li key={slug} className="min-w-0">
                <article className="flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-white shadow-[0_20px_42px_-34px_rgba(3,69,184,0.45)] sm:rounded-[34px]">
                  <div className="relative isolate aspect-[1.85] bg-[radial-gradient(ellipse_at_62%_65%,#c3e2fc,transparent_72%),linear-gradient(135deg,#eef7ff,#dbeefe)]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 94vw"
                      className={category === "Manufacturing" ? "object-cover" : "object-contain p-5"}
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white bg-white/95 px-3 py-1.5 text-xs font-bold text-royal sm:bottom-4 sm:left-4">
                      <Icon className="size-4" aria-hidden="true" />
                      {category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-h3 text-navy">{title}</h3>
                    <p className="mt-3 leading-relaxed text-body">{excerpt}</p>
                    <details className="group mt-4 rounded-2xl bg-mist px-3.5 py-2.5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-semibold text-royal [&::-webkit-details-marker]:hidden">
                        What to consider
                        <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="mt-2 leading-relaxed text-body">{notes[slug]}</p>
                    </details>
                    <ButtonLink href={href} variant="ghost" size="sm" className="mt-auto w-fit !px-0 pt-1 hover:!bg-transparent">
                      {linkLabel}
                      <ArrowUpRight className="ml-1.5 inline size-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FooterCallToAction
        id="insights-enquiry"
        title={<>Apply these insights <span className="text-brand">to your project</span></>}
        description="Browse the fixture range or talk to DSS about product specifications and manufacturing requirements."
      >
        <ButtonLink href="/products" arrow>Explore Products</ButtonLink>
        <ButtonLink href="/contact#product-enquiry" variant="secondary">Product Enquiry</ButtonLink>
      </FooterCallToAction>
    </>
  );
}
