import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "gradient" | "secondary" | "ghost" | "light" | "outline-light";
export type ButtonSize = "md" | "sm";

const base =
  "group/btn relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full whitespace-nowrap font-display font-semibold tracking-[-0.005em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-55";

const sizes: Record<ButtonSize, string> = {
  md: "h-[52px] px-7 text-[15px]",
  sm: "h-10 px-5 text-[14px]",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-royal text-white shadow-[0_14px_30px_-14px_rgba(3,69,184,0.75)] hover:shadow-[0_18px_36px_-14px_rgba(0,185,237,0.75)] before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:bg-brand before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:translate-y-0",
  gradient:
    "bg-brand text-white shadow-[0_16px_34px_-14px_rgba(0,136,212,0.75)] hover:shadow-[0_22px_40px_-14px_rgba(16,8,120,0.65)] before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:bg-navy before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:translate-y-0",
  secondary:
    "border border-navy/25 bg-white text-navy hover:border-navy hover:text-white before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:bg-navy before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:translate-y-0",
  ghost:
    "text-royal hover:text-navy hover:bg-mist/90 px-4",
  light:
    "bg-white text-navy shadow-[0_16px_34px_-16px_rgba(9,4,77,0.55)] hover:text-white before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:bg-navy before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:translate-y-0",
  "outline-light":
    "border border-white/35 bg-white/[0.06] text-white backdrop-blur-sm hover:border-white hover:text-navy before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:bg-white before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:translate-y-0",
};

const orbTone: Record<ButtonVariant, string> = {
  primary: "bg-white/20 text-white group-hover/btn:bg-white group-hover/btn:text-navy",
  gradient: "bg-white/20 text-white group-hover/btn:bg-cyan group-hover/btn:text-navy",
  secondary: "bg-mist text-navy group-hover/btn:bg-cyan group-hover/btn:text-navy",
  ghost: "bg-mist text-royal group-hover/btn:bg-royal group-hover/btn:text-white",
  light: "bg-navy text-white group-hover/btn:bg-cyan group-hover/btn:text-navy",
  "outline-light": "bg-white/15 text-white group-hover/btn:bg-navy group-hover/btn:text-white",
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return [base, sizes[size], variants[variant], className].filter(Boolean).join(" ");
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  download,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  download?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      className={buttonClass({
        variant,
        size,
        className: `${arrow && size === "md" ? "pr-2.5" : arrow && size === "sm" ? "pr-2" : ""} ${className ?? ""}`,
      })}
      download={download}
      onClick={onClick}
    >
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:rotate-45 ${
            size === "md" ? "size-8" : "size-6"
          } ${orbTone[variant]}`}
        >
          <ArrowUpRight className={size === "md" ? "size-4" : "size-3.5"} />
        </span>
      )}
    </Link>
  );
}
