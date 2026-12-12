import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  ScrollExpandShell,
  SculptedAperture,
  SplitLinesReveal,
  StaggerArc,
  StaggerArcItem,
} from "@/components/ui/MotionPrimitives";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Manufacturing Capabilities | Die Casting, CNC & Finishing",
  description:
    "DSS manufacturing capabilities: pressure die casting, VMC & CNC machining, tool room, powder coating, power press, drilling and tapping, SPM, pre-treatment, R&D, inspection and packaging.",
  alternates: { canonical: "/manufacturing" },
};

const allCapabilities = [
  "Pressure Die Casting",
  "VMC & CNC Machining",
  "Tool Room",
  "Powder Coating",
  "Power Press",
  "Drilling & Tapping",
  "Special Purpose Machines (SPM)",
  "Pre-treatment",
  "Research & Development",
  "Product Inspection",
  "Packaging",
];

const groups = [
  {
    id: "die-casting",
    eyebrow: "Forming & casting",
    title: "Pressure die casting, pressing and drilling.",
    text: "Pressure die casting forms the aluminium housings used across DSS fixtures. Power press, drilling and tapping support precision structural and assembly requirements.",
    items: ["Pressure Die Casting", "Power Press", "Drilling & Tapping"],
    image: "/images/diecast.jpg",
    alt: "Pressure die-casting equipment in the DSS manufacturing facility",
    shape: "shape-leaf-lg",
  },
  {
    id: "machining",
    eyebrow: "Machining & tooling",
    title: "VMC, CNC, tool room and special purpose machines.",
    text: "Vertical machining centre and CNC operations are backed by an in-house tool room. Special purpose machines support dedicated repetitive production tasks.",
    items: ["VMC & CNC Machining", "Tool Room", "Special Purpose Machines"],
    image: "/images/cnc.jpg",
    alt: "CNC machining equipment and operator in the DSS manufacturing facility",
    shape: "shape-leaf-flip",
  },
  {
    id: "finishing",
    eyebrow: "Finishing & packaging",
    title: "Pre-treatment, powder coating and packaging.",
    text: "Components undergo pre-treatment prior to powder coating, giving fixture surfaces a consistent protective finish before secure packaging for dispatch.",
    items: ["Pre-treatment", "Powder Coating", "Packaging"],
    image: "/images/powder-coating.jpg",
    alt: "Die-cast aluminium LED fixture housings inside an electrostatic powder coating line",
    shape: "shape-lens-sweep",
  },
  {
    id: "engineering",
    eyebrow: "Engineering & inspection",
    title: "Research, development and product inspection.",
    text: "In-house research and development drives fixture housing engineering, while product inspection checks dimensional fit, finish and readiness against specifications.",
    items: ["Research & Development", "Product Inspection"],
    image: "/images/inspection.jpg",
    alt: "DSS workshop equipment and manufacturing team",
    shape: "shape-arch-soft",
  },
];

export default function ManufacturingPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-8 lg:pb-12 lg:pt-12">
        <div
          aria-hidden="true"
          className="bg-technical-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_55%_30%,black_20%,transparent_88%)]"
        />
        <div className="container-dss">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Manufacturing" }]} />
          <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <SectionHeader
                as="h1"
                eyebrow="Built with precision"
                title={
                  <SplitLinesReveal
                    immediate
                    lines={[
                      "Engineering Beyond",
                      <span key="ord" className="text-brand">
                        the Ordinary.
                      </span>,
                    ]}
                  />
                }
              />
            </div>
            <Reveal delay={0.18} className="lg:col-span-4 lg:pb-2">
              <p className="text-lead">
                Eleven integrated capabilities bringing casting, machining, tooling, finishing, R&amp;D, inspection and
                packaging together in Rai, Sonipat.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Integrated capabilities" className="py-4">
        <ScrollExpandShell className="relative overflow-hidden rounded-[44px] bg-navy section-space text-white lg:rounded-[84px]">
          <div aria-hidden="true" className="bg-technical-dark absolute inset-0 opacity-50" />
          <div className="container-dss relative">
            <SectionHeader tone="dark" eyebrow="Integrated production ecosystem" title="Core facility capabilities" />
            <StaggerArc className="section-content grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" stagger={0.05}>
              {allCapabilities.map((c, i) => (
                <StaggerArcItem key={c} y={24}>
                  <div className="group flex h-full flex-col justify-between rounded-[30px] border border-white/12 bg-white/[0.045] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan/55 hover:bg-white/[0.09]">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-cyan/15 font-sans text-[11px] font-bold tabular-nums text-cyan transition-colors group-hover:bg-brand group-hover:text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-7 font-display text-[clamp(16px,1.15vw,19px)] font-bold leading-snug text-white">{c}</p>
                  </div>
                </StaggerArcItem>
              ))}
            </StaggerArc>
            <p className="mt-8 max-w-2xl text-[13px] text-white/55">
              Presented as an overview of in-house capabilities; specific process sequences and capacities are confirmed
              directly against customer requirements.
            </p>
          </div>
        </ScrollExpandShell>
      </section>

      <div className="divide-y divide-transparent">
        {groups.map((group, index) => {
          const reverse = index % 2 === 1;
          return (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              className="container-dss scroll-mt-28 section-space"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
                  <SculptedAperture
                    className={`aspect-[4/3] bg-navy shadow-[0_42px_84px_-42px_rgba(16,8,120,0.48)] ${group.shape}`}
                  >
                    <img
                      src={group.image}
                      alt={group.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </SculptedAperture>
                </div>
                <Reveal variant={reverse ? "left" : "right"} className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
                  <SectionHeader
                    eyebrow={group.eyebrow}
                    title={<span id={`${group.id}-title`}>{group.title}</span>}
                    description={group.text}
                  />
                  <ul className="mt-8 flex flex-col gap-2.5">
                    {group.items.map((item, i) => (
                      <li
                        key={item}
                        className="flex items-center gap-4 rounded-full bg-mist/85 px-5 py-3.5 font-display text-[clamp(15px,1.1vw,17px)] font-bold text-navy"
                      >
                        <span className="inline-flex size-7 items-center justify-center rounded-full bg-white font-sans text-[11px] font-bold tabular-nums text-royal">
                          0{i + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section className="container-dss pb-8">
        <Reveal className="shape-leaf-md flex flex-col items-start justify-between gap-8 bg-mist/90 p-9 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <p className="max-w-2xl font-display text-[clamp(22px,2vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em] text-navy">
              Discuss a precision die-casting or LED fixture manufacturing requirement.
            </p>
            <p className="mt-3 text-[12.5px] text-mute">
              Representative industrial photography is shown until official facility photographs are supplied.
            </p>
          </div>
          <ButtonLink href="/contact#business-enquiry" variant="gradient" arrow>
            Request a Quote
          </ButtonLink>
        </Reveal>
      </section>
    </>
  );
}
