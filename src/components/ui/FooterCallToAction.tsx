import type { ReactNode } from "react";

export function FooterCallToAction({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-footer-enquiry
      aria-labelledby={`${id}-title`}
      className="bg-[radial-gradient(ellipse_at_86%_55%,#d8efff,transparent_62%),linear-gradient(180deg,#f8fbff,#e4f1ff)] pt-[clamp(2rem,4vw,4rem)] pb-[calc(var(--footer-wave-height)+clamp(0.75rem,1.4vw,1.5rem))]"
    >
      <div className="container-dss grid items-center gap-5 lg:grid-cols-[1fr_auto] lg:gap-8">
        <div>
          <h2 id={`${id}-title`} className="text-[clamp(1.65rem,2.7vw,2.8rem)] font-extrabold leading-tight tracking-tight text-navy">
            {title}
          </h2>
          <p className="mt-2 max-w-[60ch] text-lead text-body">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}
