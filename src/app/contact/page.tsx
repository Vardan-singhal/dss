import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FooterCallToAction } from "@/components/ui/FooterCallToAction";
import { PageBanner } from "@/components/ui/PageBanner";
import { ContactEnquiryForms } from "@/components/forms/ContactEnquiryForms";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact DSS | Request a Quote & Product Enquiry",
  description:
    "Contact Darshan Singh Auto Pvt. Ltd. in Rai, Sonipat for LED fixture quotations, product enquiries and manufacturing requirements.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(company.mapQuery);
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <>
      <PageBanner
        src="/banners/contact.webp"
        leading="Contact"
        accent="Us"
        description="Connect with DSS for products, partnerships and support"
      />

      <section aria-labelledby="contact-title" className="bg-[radial-gradient(ellipse_at_89%_6%,#deefff,transparent_55%),linear-gradient(180deg,#f8fbff,#fff_75%)]">
        <div className="container-dss pb-11 pt-6 lg:pb-16 lg:pt-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
          <div className="mt-7 lg:mt-9">
            <h2 id="contact-title" className="text-h2 text-navy">
              Get in touch <span className="text-brand">with DSS</span>
            </h2>
            <p className="mt-4 max-w-[60ch] text-lead text-body">
              Call our Rai, Sonipat office to discuss a fixture, an OEM partnership or a die-casting requirement.
            </p>
          </div>

          <div className="section-content grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-7">
            <aside aria-labelledby="contact-details-title" className="min-w-0 overflow-hidden rounded-[26px] border border-line bg-white shadow-[0_20px_42px_-34px_rgba(3,69,184,0.48)] sm:rounded-[34px] lg:sticky lg:top-[88px]">
              <div className="bg-[linear-gradient(118deg,#03284f,#064877)] p-5 text-white sm:p-7">
                <h3 id="contact-details-title" className="text-h3 text-white">Head office &amp; works</h3>
                <div className="mt-5 flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#6de8ff]" aria-hidden="true" />
                  <div>
                    <p className="font-display font-bold text-white">{company.legalName}</p>
                    <address className="mt-1 leading-relaxed not-italic text-[#e4f3ff]">
                      {company.address.lines.map((line) => <span key={line} className="block">{line}</span>)}
                    </address>
                  </div>
                </div>
                <div className="mt-5 flex items-start gap-3 border-t border-white/20 pt-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-[#6de8ff]" aria-hidden="true" />
                  <a href={company.phone.href} className="font-display font-bold text-white underline-offset-4 hover:underline">
                    {company.phone.display}
                  </a>
                </div>
              </div>
              <div className="relative aspect-[4/3] min-h-52 bg-haze">
                <iframe
                  title="Map showing the DSS location in HSIIDC Industrial Estate, Rai, Sonipat"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="p-4 sm:px-6">
                <a href={directions} className="inline-flex items-center gap-2 font-display text-sm font-bold text-royal underline-offset-4 hover:underline">
                  Get Directions <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </aside>

            <ContactEnquiryForms />
          </div>
        </div>
      </section>

      <FooterCallToAction
        id="contact-catalogue"
        title={<>Explore the <span className="text-brand">DSS catalogue</span></>}
        description="Find the LED fixture families, series and manufacturing capabilities in the DSS product catalogue."
      >
        <ButtonLink href={company.catalogueHref} download arrow>Download Catalogue</ButtonLink>
        <ButtonLink href="/products" variant="secondary">Browse Products</ButtonLink>
      </FooterCallToAction>
    </>
  );
}
