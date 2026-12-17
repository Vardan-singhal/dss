import Image from "next/image";

export function PageBanner({
  src,
  leading,
  accent,
  description,
}: {
  src: string;
  leading: string;
  accent?: string;
  description: string;
}) {
  return (
    <section aria-labelledby="page-banner-title" className="@container bg-mist">
      <Image
        src={src}
        alt=""
        width={2172}
        height={724}
        sizes="100vw"
        preload
        className="h-[calc(100cqw/1.65_-_100px)] w-full object-fill sm:h-[calc(100cqw/3_-_100px)]"
      />
      <div className="container-dss border-b border-line py-6 sm:sr-only">
        <h1 id="page-banner-title" className={`text-display ${accent ? "text-navy" : "text-brand"}`}>
          {leading}{accent && <> <span className="text-brand">{accent}</span></>}
        </h1>
        <p className="mt-2 max-w-[34ch] text-base leading-relaxed text-body">{description}</p>
      </div>
    </section>
  );
}
