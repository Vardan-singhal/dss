import type { ReactNode } from "react";

type Corner = "bottom-right" | "bottom-left" | "top-left" | "top-right";

function FilletArc({
  size,
  fill,
  rotate,
  style,
}: {
  size: number;
  fill: string;
  rotate: number;
  style: React.CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 28 28"
      className="pointer-events-none absolute block select-none"
      style={{ ...style, transform: `rotate(${rotate}deg)` }}
    >
      <path d="M28 0V28H0A28 28 0 0 0 28 0Z" fill={fill} />
    </svg>
  );
}

/**
 * Carves a smooth, pixel-exact concave inverted-fillet pocket into the corner of any
 * relative sculpted container so circular arrow orbs and pill badges nest seamlessly inside it.
 * Match `fill` to the exact opaque surface colour behind the parent card.
 */
export function NotchCorner({
  corner = "bottom-right",
  fill = "#ffffff",
  fillet = 26,
  children,
  className = "",
}: {
  corner?: Corner;
  fill?: string;
  fillet?: number;
  children: ReactNode;
  className?: string;
}) {
  const offset = -(fillet - 0.6);

  if (corner === "bottom-right") {
    return (
      <div
        className={`absolute bottom-0 right-0 z-20 rounded-tl-[32px] pl-3 pt-3 ${className}`}
        style={{ backgroundColor: fill }}
      >
        <FilletArc size={fillet} fill={fill} rotate={0} style={{ bottom: 0, left: offset }} />
        <FilletArc size={fillet} fill={fill} rotate={0} style={{ top: offset, right: 0 }} />
        {children}
      </div>
    );
  }

  if (corner === "bottom-left") {
    return (
      <div
        className={`absolute bottom-0 left-0 z-20 rounded-tr-[32px] pr-3.5 pt-3 ${className}`}
        style={{ backgroundColor: fill }}
      >
        <FilletArc size={fillet} fill={fill} rotate={90} style={{ bottom: 0, right: offset }} />
        <FilletArc size={fillet} fill={fill} rotate={90} style={{ top: offset, left: 0 }} />
        {children}
      </div>
    );
  }

  if (corner === "top-left") {
    return (
      <div
        className={`absolute left-0 top-0 z-20 rounded-br-[28px] pb-2.5 pr-3 ${className}`}
        style={{ backgroundColor: fill }}
      >
        <FilletArc size={fillet} fill={fill} rotate={180} style={{ top: 0, right: offset }} />
        <FilletArc size={fillet} fill={fill} rotate={180} style={{ bottom: offset, left: 0 }} />
        {children}
      </div>
    );
  }

  return (
    <div
      className={`absolute right-0 top-0 z-20 rounded-bl-[28px] pb-2.5 pl-3 ${className}`}
      style={{ backgroundColor: fill }}
    >
      <FilletArc size={fillet} fill={fill} rotate={270} style={{ top: 0, left: offset }} />
      <FilletArc size={fillet} fill={fill} rotate={270} style={{ bottom: offset, right: 0 }} />
      {children}
    </div>
  );
}
