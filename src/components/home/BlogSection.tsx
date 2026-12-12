"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { SplitLinesReveal, StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";
import { SectionHeader } from "../ui/SectionHeader";

const samplePosts = [
  {
    slug: "adc-12-die-casting-thermal-management",
    category: "Manufacturing",
    tag: "Sample Article",
    title: "Why ADC-12 Pressure Die Casting Matters for LED Thermal Life",
    excerpt:
      "How finned aluminium housing geometry and controlled die-casting tolerances support heat dissipation in outdoor luminaires.",
    image: "/images/diecast.jpg",
    imageAlt: "Pressure die-casting machinery for LED housings",
    href: "/manufacturing#die-casting",
    linkLabel: "Explore die casting",
  },
  {
    slug: "ip66-sealing-street-flood-fixtures",
    category: "Engineering",
    tag: "Sample Article",
    title: "Designing Sealed Enclosures for Roadway & Flood Light Fixtures",
    excerpt:
      "A closer look at gasket seating, stainless hardware, and cable gland construction for demanding outdoor environments.",
    image: "/images/flood-light.jpg",
    imageAlt: "DSS LED flood light fixture housing and lens",
    href: "/products/led-flood-lights",
    linkLabel: "View flood lights",
  },
  {
    slug: "solar-street-lighting-public-corridors",
    category: "Applications",
    tag: "Sample Article",
    title: "Selecting Solar Street Light Configurations for Off-Grid Routes",
    excerpt:
      "Key sizing considerations across lamp heads, battery housings, and pole mounting for municipal and civic pathways.",
    image: "/images/solar-street-light.jpg",
    imageAlt: "DSS solar street light fixture",
    href: "/products/solar-street-lights",
    linkLabel: "View solar series",
  },
];

export function BlogSection() {
  return (
    <section id="blogs" aria-labelledby="blogs-title" className="bg-white section-space">
      <div className="container-dss">
        <div className="section-heading-row flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionHeader
            eyebrow="Insights & blogs"
            title={
              <span id="blogs-title">
                <SplitLinesReveal
                  lines={[
                    "Engineering Notes &",
                    <span key="articles" className="text-brand">
                      Industry Blogs.
                    </span>,
                  ]}
                />
              </span>
            }
            description="Sample article cards prepared for technical lighting guides, manufacturing insights, and product updates."
          />
        </div>

        <StaggerArc className="section-content grid gap-7 md:grid-cols-3" stagger={0.1}>
          {samplePosts.map((post) => (
            <StaggerArcItem key={post.slug} y={32}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-line/85 bg-mist/60 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-cyan/45 hover:bg-white hover:shadow-[0_28px_58px_-32px_rgba(3,69,184,0.35)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-lens">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 font-sans text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy backdrop-blur-sm">
                    <BookOpen className="size-3 text-royal" aria-hidden="true" />
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="w-fit rounded-full bg-white px-3 py-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.12em] text-mute">
                    {post.tag}
                  </span>
                  <h3 className="mt-3.5 text-product text-navy transition-colors duration-300 group-hover:text-royal">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-[clamp(13.5px,0.98vw,15.5px)] leading-[1.45] text-body">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={post.href}
                      className="inline-flex items-center gap-1.5 font-sans text-[13px] font-bold text-navy transition-colors hover:text-royal"
                    >
                      {post.linkLabel}
                      <ArrowUpRight className="size-4 text-ocean transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerArcItem>
          ))}
        </StaggerArc>

        <p className="mt-6 text-[12.5px] text-mute">
          Sample blog layout shown; full technical articles can be added and linked once editorial copy is ready.
        </p>
      </div>
    </section>
  );
}

