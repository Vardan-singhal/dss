import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const pill =
    tone === "dark"
      ? "border-white/15 bg-white/[0.07] text-white/70"
      : "border-line bg-mist/90 text-mute";
  const linkClass = tone === "dark" ? "text-white/65 hover:text-cyan" : "text-mute hover:text-royal";
  const currentClass = tone === "dark" ? "font-medium text-white" : "font-medium text-navy";

  return (
    <nav aria-label="Breadcrumb" className="inline-block max-w-full">
      <ol className={`inline-flex flex-wrap items-center gap-1.5 rounded-full border px-4 py-1.5 text-[13px] ${pill}`}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link href={item.href} className={`transition-colors ${linkClass}`}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={currentClass}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRight className="size-3.5 text-ocean/70" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
