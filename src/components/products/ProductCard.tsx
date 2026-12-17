import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { enquiryHref, productHref, type Product } from "@/lib/products";
import { ButtonLink } from "../ui/ButtonLink";
import { NotchCorner } from "../ui/NotchCorner";

const podShapes = [
  "rounded-tl-[64px] rounded-tr-[22px] rounded-bl-[44px] rounded-br-none",
  "rounded-tl-[96px] rounded-tr-[96px] rounded-bl-[28px] rounded-br-none",
  "rounded-tl-[26px] rounded-tr-[72px] rounded-bl-[68px] rounded-br-none",
] as const;

export function ProductCard({
  product,
  index = 0,
  notchFill = "#ffffff",
  enquiryAction,
}: {
  product: Product;
  index?: number;
  notchFill?: string;
  enquiryAction?: ReactNode;
}) {
  const href = productHref(product);
  const shape = podShapes[index % podShapes.length];

  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className={`bg-surface-lens relative block aspect-[4/3.35] overflow-hidden transition-shadow duration-700 group-hover:shadow-[0_32px_62px_-36px_rgba(3,69,184,0.48)] ${shape}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            style={{
              backgroundImage:
                "radial-gradient(circle 220px at 52% 42%, rgba(0,185,237,0.22), transparent 72%)",
            }}
          />
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            className="blend-fixture h-full w-full object-contain p-8 transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.07]"
          />
        </Link>

        <NotchCorner corner="bottom-right" fill={notchFill} fillet={22} className="rounded-tl-[26px] pl-2.5 pt-2.5">
          <Link
            href={href}
            aria-label={`View ${product.title} details`}
            className="inline-flex size-11 items-center justify-center rounded-full bg-navy text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 group-hover:bg-brand"
          >
            <ArrowUpRight className="size-4 text-cyan transition-colors group-hover:text-white" aria-hidden="true" />
          </Link>
        </NotchCorner>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mist px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-royal">
          {product.seriesLabel}
        </span>

        <h3 className="mt-3 text-product">
          <Link href={href} className="transition-colors hover:text-royal">
            {product.title}
          </Link>
        </h3>

        <dl className="mt-4 flex flex-col gap-1.5 text-[13.5px]">
          <div className="flex items-center justify-between gap-3 rounded-full bg-mist/70 px-4 py-1.5">
            <dt className="text-mute">Model</dt>
            <dd className="font-sans text-[13px] font-semibold tabular-nums text-navy">{product.model}</dd>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-full bg-mist/45 px-4 py-1.5">
            <dt className="text-mute">Suitable wattage</dt>
            <dd className="font-medium text-navy">{product.wattage ?? "On request"}</dd>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-full bg-mist/70 px-4 py-1.5">
            <dt className="text-mute">Fixture type</dt>
            <dd className="truncate font-medium text-navy">{product.fixtureType}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <ButtonLink href={href} variant="secondary" size="sm">
            View Details
          </ButtonLink>
          {enquiryAction ?? (
            <ButtonLink href={enquiryHref(product.category, product.model)} variant="ghost" size="sm" arrow>
              Enquire Now
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  );
}
