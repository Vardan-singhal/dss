import type { Metadata } from "next";
import Image from "next/image";
import {
  Check,
  ClipboardCheck,
  Cog,
  Factory,
  MapPin,
  ScanEye,
  Target,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FooterCallToAction } from "@/components/ui/FooterCallToAction";
import { PageBanner } from "@/components/ui/PageBanner";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Darshan Singh Auto Pvt. Ltd.",
  description:
    "Get to know Darshan Singh Auto Pvt. Ltd. (DSS), its values and its in-house LED fixture and pressure die-casting capabilities in Rai, Sonipat.",
  alternates: { canonical: "/about" },
};

const processPhotos = [
  { src: "/new%20images/pressure-die-casting-machine.webp", label: "Pressure die casting" },
  { src: "/new%20images/VMC.webp", label: "CNC machining" },
  { src: "/new%20images/powder-coating.webp", label: "Powder coating" },
  { src: "/new%20images/Product-inspection.webp", label: "Product inspection" },
];

const values = [
  {
    title: "Respect and fairness",
    text: "We treat every employee with respect and fairness and value honesty in our daily work.",
  },
  {
    title: "Learning and growth",
    text: "We support employee well-being and build a workplace where people learn from and understand one another.",
  },
  {
    title: "Ethics and reliability",
    text: "We act honestly and reliably, in accordance with the law and our social responsibilities.",
  },
  {
    title: "Practical problem-solving",
    text: "We work with employees and managers to find root causes, agree on corrective measures and put the necessary support in place.",
  },
  {
    title: "Employee-led innovation",
    text: "We invite suggestions from every employee and put promising ideas into practice to improve how we work.",
  },
];

const capabilities = [
  {
    title: "Casting & tooling",
    icon: Factory,
    items: ["Pressure die casting", "Tool room", "Power press"],
  },
  {
    title: "Machining & development",
    icon: Cog,
    items: [
      "VMC & CNC machines",
      "Lancer drilling & tapping setup",
      "Drilling & tapping special-purpose machines (SPM)",
      "Research & development",
    ],
  },
  {
    title: "Finishing & dispatch",
    icon: ClipboardCheck,
    items: ["Pre-treatment", "Powder coating", "Pre-dispatch inspection (PDI)", "Packaging"],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        src="/banners/about-us.webp"
        leading="About"
        accent="Us"
        description="A leading manufacturer of LED fixtures & die-casting components"
      />

      <section aria-labelledby="profile-title" className="relative isolate">
        <div
          aria-hidden="true"
          className="bg-technical-light pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(110deg,black,transparent_72%)]"
        />
        <div className="container-dss pb-12 pt-6 lg:pb-16 lg:pt-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
          <div className="mt-7 grid items-center gap-7 lg:mt-9 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div>
              <p className="eyebrow">Company profile</p>
              <h2 id="profile-title" className="mt-3 text-h2 text-navy">
                Precision from <span className="text-brand">die to finish</span>
              </h2>
              <div className="mt-5 max-w-[62ch] space-y-4 text-lead leading-relaxed text-body">
                <p>
                  Established in Rai, Sonipat, {company.legalName} (DSS) manufactures LED fixtures and high-pressure die-cast
                  components. We use our technical expertise to develop casting solutions that meet each customer’s requirements.
                </p>
                <p>
                  Our in-house tool room builds and maintains dies. CNC, VMC and other machining operations work alongside surface
                  treatment and powder coating to help us maintain quality while controlling lead times and costs.
                </p>
              </div>
              <p className="mt-6 flex items-center gap-2.5 font-medium text-navy">
                <MapPin className="size-5 shrink-0 text-royal" aria-hidden="true" />
                {company.address.lines[0]}, {company.address.lines[1]}
              </p>
            </div>

            <ul className="grid grid-cols-2 gap-2.5 rounded-[28px] border border-line bg-mist p-2.5 shadow-[0_22px_46px_-32px_rgba(3,69,184,0.5)] sm:gap-3 sm:rounded-[36px] sm:p-3">
              {processPhotos.map(({ src, label }) => (
                <li key={src} className="relative isolate aspect-[1.55] overflow-hidden rounded-[17px] bg-navy sm:rounded-3xl">
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 24vw, 46vw" className="object-cover" />
                  <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-deep/95 via-deep/25 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 px-2.5 pb-2.5 font-display text-xs font-bold leading-tight text-white sm:px-4 sm:pb-4 sm:text-base">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="purpose-title" className="relative isolate overflow-hidden bg-[#03264c] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_34%,#075b96_0%,transparent_68%),linear-gradient(120deg,#03264c,#064778)]"
        />
        <div className="container-dss section-space">
          <h2 id="purpose-title" className="text-h2 text-white">
            Vision, mission <span className="text-[#6de8ff]">and values</span>
          </h2>
          <div className="section-content grid gap-4 lg:grid-cols-[2fr_3fr] lg:gap-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
              <article className="rounded-[26px] border border-white/20 bg-white/8 p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#6de8ff]">
                    <ScanEye className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-h3 text-white">Our vision</h3>
                </div>
                <p className="mt-4 text-[#e4f3ff]">
                  To grow into a complete solution provider for LED fixtures and high-pressure die-cast components.
                </p>
              </article>
              <article className="rounded-[26px] border border-white/20 bg-white/8 p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#6de8ff]">
                    <Target className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-h3 text-white">Our mission</h3>
                </div>
                <p className="mt-4 text-[#e4f3ff]">
                  To achieve industrial excellence by adopting advanced technologies, strengthening quality standards,
                  developing leadership and encouraging innovation and best practices that serve customers and employees.
                </p>
              </article>
            </div>

            <article className="rounded-[26px] border border-white/30 bg-[#edf7ff] p-5 text-body sm:p-7 lg:p-8">
              <h3 className="text-h3 text-navy">Our values</h3>
              <ul className="mt-4 grid gap-3.5">
                {values.map(({ title, text }) => (
                  <li key={title} className="flex items-start gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-royal" aria-hidden="true" />
                    <div>
                      <p className="font-display font-extrabold text-navy">{title}</p>
                      <p className="mt-0.5 leading-snug">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="capabilities-title" className="container-dss section-space">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">Manufacturing setup</p>
            <h2 id="capabilities-title" className="mt-3 text-h2 text-navy">
              Our in-house <span className="text-brand">capabilities</span>
            </h2>
          </div>
          <ButtonLink href="/manufacturing" variant="secondary" arrow>
            Explore Manufacturing
          </ButtonLink>
        </div>
        <div className="section-content grid gap-4 md:grid-cols-3 lg:gap-5">
          {capabilities.map(({ title, icon: Icon, items }) => (
            <article key={title} className="rounded-[26px] border border-line bg-mist/75 p-5 sm:p-6 lg:p-7">
              <span className="bg-brand inline-flex size-11 items-center justify-center rounded-xl text-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-h3 text-navy">{title}</h3>
              <ul className="mt-4 grid gap-2.5">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <FooterCallToAction
        id="about-enquiry"
        title={<>Discuss your requirements <span className="text-brand">with DSS</span></>}
        description="Talk to our team about LED fixtures, die-cast components or your production requirements."
      >
        <ButtonLink href="/contact#business-enquiry" arrow>
          Request a Quote
        </ButtonLink>
        <ButtonLink href="/quality" variant="secondary">
          Certifications
        </ButtonLink>
      </FooterCallToAction>
    </>
  );
}
