"use client";

import { useState, type MouseEvent } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import { NotchCorner } from "../ui/NotchCorner";

export function ProductGallery({ images }: { images: { src: string; alt: string }[] }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const active = images[index];

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div>
      <div className="relative">
        <div
          className={`bg-surface-aura relative aspect-[4/3.25] overflow-hidden rounded-bl-[84px] rounded-br-none rounded-tl-[124px] rounded-tr-[36px] shadow-[0_38px_80px_-42px_rgba(16,8,120,0.34)] ${
            zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
          }`}
          onMouseMove={onMove}
          onClick={() => setZoomed((z) => !z)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ocean/12"
          />
          <img
            src={active.src}
            alt={active.alt}
            className="blend-fixture h-full w-full object-contain p-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: zoomed ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}
            draggable={false}
          />
        </div>

        <NotchCorner corner="bottom-right" fill="#ffffff" fillet={26}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomed((z) => !z);
            }}
            aria-pressed={zoomed}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-navy px-5 text-[13.5px] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(16,8,120,0.6)] transition-all duration-300 hover:bg-brand"
          >
            {zoomed ? (
              <ZoomOut className="size-4 text-cyan" aria-hidden="true" />
            ) : (
              <ZoomIn className="size-4 text-cyan" aria-hidden="true" />
            )}
            {zoomed ? "Reset zoom" : "Inspect zoom"}
          </button>
        </NotchCorner>
      </div>

      {images.length > 1 && (
        <ul className="mt-5 flex flex-wrap gap-3">
          {images.map((img, i) => (
            <li key={img.src + i}>
              <button
                type="button"
                aria-label={`Show view ${i + 1}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`block size-20 overflow-hidden rounded-[22px] bg-mist transition-all ${
                  i === index ? "opacity-100 ring-2 ring-cyan" : "opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img.src} alt="" className="blend-fixture h-full w-full object-contain p-2.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
