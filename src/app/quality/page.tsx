import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, ClipboardCheck, Droplets, Globe2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FooterCallToAction } from "@/components/ui/FooterCallToAction";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Certifications | ISO 9001:2015, IP66 & CE",
  description:
    "Learn about the quality management standard, protection rating and conformity marking referenced by DSS, and request documentation for your fixture.",
  alternates: { canonical: "/quality" },
};

const certifications = [
  {
    icon: BadgeCheck,
    name: "ISO 9001:2015",
    scope: "Quality management system",
    description: "This is the quality management standard referenced for DSS operations. Ask DSS to confirm the scope and provide current documentation.",
  },
  {
    icon: Droplets,
    name: "IP66",
    scope: "Ingress protection rating",
    description: "The catalogue references IP66 for LED lighting fixtures. Request confirmation for your chosen model and configuration.",
  },
  {
    icon: Globe2,
    name: "CE",
    scope: "Conformity marking",
    description: "CE marking applies to relevant fixture models. Request the documentation for the product you are specifying.",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageBanner
        src="/banners/certifications.webp"
        leading="Certifications"
        description="Quality standards, product ratings and conformity documentation"
      />

      <section aria-labelledby="certs-title" className="bg-[radial-gradient(ellipse_at_88%_10%,#deefff,transparent_60%),linear-gradient(180deg,#f8fbff,#fff)]">
        <div className="container-dss pb-11 pt-6 lg:pb-16 lg:pt-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Certifications" }]} />
          <div className="mt-7 max-w-3xl lg:mt-9">
            <p className="eyebrow">Quality documentation</p>
            <h2 id="certs-title" className="mt-3 text-h2 text-navy">
              Standards <span className="text-brand">and product marks</span>
            </h2>
            <p className="mt-4 text-lead text-body">
              Review the references for DSS operations and fixtures. Ask our team to confirm the scope and documentation
              for the product you need.
            </p>
          </div>

          <ul aria-label="Referenced standards and markings" className="section-content grid gap-4 md:grid-cols-3 lg:gap-5">
            {certifications.map(({ icon: Icon, name, scope, description }) => (
              <li key={name} className="relative isolate overflow-hidden rounded-[26px] border border-line bg-white p-5 sm:p-6 lg:p-7">
                <div aria-hidden="true" className="absolute -right-10 -top-10 -z-10 size-44 rounded-full bg-[radial-gradient(circle,#daeefe,transparent_69%)]" />
                <span className="bg-brand inline-flex size-12 items-center justify-center rounded-2xl text-white">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-h3 text-navy">{name}</h3>
                <p className="mt-1 text-sm font-bold text-royal">{scope}</p>
                <p className="mt-3 leading-relaxed text-body">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="inspection-title" className="bg-[linear-gradient(116deg,#03284f,#064877)] text-white">
        <div className="container-dss section-space grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="max-w-xl">
            <span className="inline-flex size-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#6de8ff]">
              <ClipboardCheck className="size-6" aria-hidden="true" />
            </span>
            <h2 id="inspection-title" className="mt-4 text-h2 text-white">
              In-house <span className="text-[#6de8ff]">product inspection</span>
            </h2>
            <p className="mt-4 text-lead text-[#e4f3ff]">
              The DSS team reviews components and finished fixtures for dimensional fit and surface finish against
              order requirements before packaging.
            </p>
            <ButtonLink href="/manufacturing#engineering" variant="outline-light" arrow className="mt-5">
              Explore Product Inspection
            </ButtonLink>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[26px] border border-white/20 bg-navy sm:rounded-[34px]">
            <Image
              src="/new%20images/Product-inspection.webp"
              alt="Equipment in the DSS inspection workshop"
              fill
              sizes="(min-width: 1024px) 46vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <FooterCallToAction
        id="certifications-enquiry"
        title={<>Request <span className="text-brand">certification documents</span></>}
        description="Include your fixture model and configuration so the DSS team can confirm which markings and documents apply."
      >
        <ButtonLink href="/contact#business-enquiry" arrow>Request Documents</ButtonLink>
        <ButtonLink href="/products" variant="secondary">Browse Products</ButtonLink>
      </FooterCallToAction>
    </>
  );
}
