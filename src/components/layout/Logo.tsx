import Image from "next/image";
import { company } from "@/lib/site";

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={`relative top-[4px] inline-flex flex-col items-start leading-none ${className}`}>
      <Image
        src={company.logo}
        alt="DSS — Darshan Singh Auto Pvt. Ltd."
        width={company.logoWidth}
        height={company.logoHeight}
        sizes={tone === "light" ? "192px" : "(min-width: 640px) 144px, 128px"}
        preload={tone === "dark"}
        className={tone === "light" ? "h-auto w-48 object-contain" : "h-auto w-32 object-contain sm:w-36"}
      />
    </span>
  );
}
