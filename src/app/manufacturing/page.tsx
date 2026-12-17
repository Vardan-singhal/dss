import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FooterCallToAction } from "@/components/ui/FooterCallToAction";
import { PageBanner } from "@/components/ui/PageBanner";
import { manufacturingProcesses } from "@/lib/manufacturing";

export const metadata: Metadata = {
  title: "Manufacturing Capabilities | Die Casting, CNC & Finishing",
  description:
    "Explore DSS in-house manufacturing in Rai, Sonipat, from pressure die casting and CNC machining to finishing, inspection and packaging.",
  alternates: { canonical: "/manufacturing" },
};

export default function ManufacturingPage() {
  return (
    <>
      <PageBanner
        src="/banners/manufacturing.webp"
        leading="Manufacturing"
        description="Advanced manufacturing of LED fixtures and die-casting components"
      />

      <section
        aria-labelledby="manufacturing-title"
        className="bg-[radial-gradient(ellipse_at_85%_8%,#e0f0ff,transparent_55%),linear-gradient(180deg,#f8fbff,#fff_74%)]"
      >
        <div className="container-dss pb-11 pt-6 lg:pb-16 lg:pt-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Manufacturing" }]} />
          <div className="mt-7 lg:mt-9">
            <p className="eyebrow">In-house capabilities</p>
            <h2 id="manufacturing-title" className="mt-3 text-h2 text-navy">
              From die casting <span className="text-brand">to dispatch</span>
            </h2>
            <p className="mt-4 max-w-[66ch] text-lead text-body">
              Explore the twelve manufacturing processes that support LED fixtures and pressure die-cast components at
              our Rai, Sonipat facility.
            </p>
          </div>
          <nav aria-label="Manufacturing processes" className="section-content rounded-[24px] border border-line bg-mist/75 p-3 sm:p-4">
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {manufacturingProcesses.map(({ id, name, Icon }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="group flex h-full min-h-11 items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2 text-sm font-semibold text-navy transition-colors hover:border-ocean hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                  >
                    <Icon className="size-4 shrink-0 text-royal" aria-hidden="true" />
                    <span>{name}</span>
                    <ArrowDownRight className="ml-auto size-3.5 shrink-0 text-royal transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="section-content grid gap-5 lg:gap-7">
            {manufacturingProcesses.map(({ id, name, Icon, tag, description, image, imageAlt, detailImage, caption }, index) => {
              const imageOnRight = index % 2 === 1;

              return (
                <article
                  key={id}
                  id={id}
                  aria-labelledby={`${id}-title`}
                  className="grid overflow-hidden rounded-[26px] border border-line bg-white shadow-[0_20px_42px_-34px_rgba(3,69,184,0.48)] sm:rounded-[34px] md:grid-cols-2"
                >
                  <figure className={`relative aspect-[1.95] overflow-hidden bg-haze md:aspect-auto md:min-h-[clamp(14rem,21vw,20rem)] ${imageOnRight ? "md:col-start-2 md:row-start-1" : ""}`}>
                    <Image
                      src={detailImage ?? image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 768px) min(720px, 46vw), 94vw"
                      className="object-cover"
                    />
                    {caption && (
                      <figcaption className="absolute bottom-2 left-2 rounded-full bg-deep/85 px-3 py-1 text-xs text-white sm:bottom-4 sm:left-4">
                        {caption}
                      </figcaption>
                    )}
                  </figure>
                  <div className={`flex flex-col justify-center bg-linear-to-br from-white to-mist/70 p-5 sm:p-7 lg:px-10 ${imageOnRight ? "md:col-start-1 md:row-start-1" : ""}`}>
                    <p className="eyebrow flex items-center gap-2.5">
                      <Icon className="size-5 shrink-0" aria-hidden="true" />
                      {tag}
                    </p>
                    <h3 id={`${id}-title`} className="mt-3 text-[clamp(1.45rem,2.6vw,2.7rem)] leading-tight font-extrabold tracking-tight text-navy">
                      {name}
                    </h3>
                    <p className="mt-3 max-w-[52ch] text-lead leading-relaxed text-body">{description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FooterCallToAction
        id="manufacturing-enquiry"
        title={<>Discuss your <span className="text-brand">manufacturing requirements</span></>}
        description="Share your fixture or component requirements so DSS can confirm the processes and capacity for your project."
      >
        <ButtonLink href="/contact#business-enquiry" arrow>Request a Quote</ButtonLink>
        <ButtonLink href="/quality" variant="secondary">Certifications</ButtonLink>
      </FooterCallToAction>
    </>
  );
}
