import type { ReactNode } from "react";

/** Editorial curved-pill eyebrow crest + confident heading + supporting narrative. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  as = "h2",
  id,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}) {
  const isDark = tone === "dark";
  const Heading = as;
  return (
    <div className={`min-w-0 ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <span
          className={`flex w-fit max-w-full items-center gap-2.5 rounded-full border px-4 py-1.5 eyebrow ${align === "center" ? "mx-auto" : ""} ${
            isDark
              ? "border-cyan/30 bg-white/[0.06] !text-cyan backdrop-blur-sm"
              : "border-ocean/20 bg-mist text-royal"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-1.5 shrink-0 rounded-full ${isDark ? "bg-cyan" : "bg-gradient-to-tr from-royal to-cyan"}`}
          />
          {eyebrow}
        </span>
      )}
      <Heading id={id} className={`${eyebrow ? "mt-4" : ""} ${isDark ? "!text-white" : ""}`}>
        {title}
      </Heading>
      {description && (
        <div
          className={`mt-4 max-w-[56ch] text-lead ${isDark ? "text-white/75" : ""} ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </div>
      )}
    </div>
  );
}
