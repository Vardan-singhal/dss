"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, Product } from "@/lib/products";
import { PRECISE_EASE } from "../ui/MotionPrimitives";
import { ProductCard } from "./ProductCard";

type Filters = {
  q: string;
  series: string | null;
  wattage: string;
  fixtureType: string;
  mounting: string;
  pipe: string;
};

const emptyFilters: Filters = { q: "", series: null, wattage: "", fixtureType: "", mounting: "", pipe: "" };

function uniq(values: (string | undefined)[]) {
  return Array.from(new Set(values.filter((v): v is string => Boolean(v)))).sort();
}

function Select({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="pl-3 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-mute">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 rounded-full border border-line bg-white px-4 text-[14px] font-medium text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-cyan/35"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ProductCatalog({ category, products }: { category: Category; products: Product[] }) {
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  const options = useMemo(
    () => ({
      wattage: uniq(products.map((p) => p.wattage)),
      fixtureType: uniq(products.map((p) => p.fixtureType)),
      mounting: uniq(products.map((p) => p.mounting)),
      pipe: uniq(products.map((p) => p.pipeDiameter)),
    }),
    [products],
  );

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return products.filter((p) => {
      if (filters.series && p.series !== filters.series) return false;
      if (filters.wattage && p.wattage !== filters.wattage) return false;
      if (filters.fixtureType && p.fixtureType !== filters.fixtureType) return false;
      if (filters.mounting && p.mounting !== filters.mounting) return false;
      if (filters.pipe && p.pipeDiameter !== filters.pipe) return false;
      if (q) {
        const haystack = `${p.title} ${p.model} ${p.seriesLabel} ${p.fixtureType} ${p.summary}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [products, filters]);

  const hasAdvanced =
    options.wattage.length > 0 ||
    options.mounting.length > 0 ||
    options.pipe.length > 0 ||
    options.fixtureType.length > 1;
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(emptyFilters);

  return (
    <div id="catalogue" className="scroll-mt-28">
      {/* Floating sculpted capsule filter console */}
      <div className="rounded-[34px] border border-ocean/15 bg-mist/85 p-5 shadow-[0_24px_54px_-34px_rgba(16,8,120,0.3)] backdrop-blur-md lg:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <label htmlFor="product-search" className="sr-only">
              Search models or series
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-royal"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="search"
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              placeholder="Search by model number or series..."
              className="h-12 w-full rounded-full border border-line bg-white pl-11 pr-5 text-[14.5px] text-navy placeholder:text-mute/80 focus:border-royal focus:outline-none focus:ring-2 focus:ring-cyan/35"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-sans text-[11.5px] font-semibold uppercase tracking-[0.14em] text-navy"
            >
              <SlidersHorizontal className="size-3.5 text-ocean" aria-hidden="true" />
              {filtered.length} of {products.length} listings
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={() => setFilters(emptyFilters)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-navy px-4 text-[13px] font-semibold text-white transition-colors hover:bg-royal"
              >
                <X className="size-3.5 text-cyan" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Sliding active-pill series bar */}
        <div className="mt-5">
          <p className="pl-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-mute">Product series</p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            <li className="relative">
              <button
                type="button"
                aria-pressed={filters.series === null}
                onClick={() => setFilters((f) => ({ ...f, series: null }))}
                className={`relative z-10 h-10 rounded-full px-5 text-[13.5px] font-semibold transition-colors ${
                  filters.series === null ? "text-white" : "bg-white text-navy hover:text-royal"
                }`}
              >
                {filters.series === null && (
                  <motion.span
                    layoutId={`series-pill-${category.slug}`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-brand shadow-[0_10px_24px_-10px_rgba(3,69,184,0.75)]"
                  />
                )}
                All series
              </button>
            </li>
            {category.series.map((s) => {
              const selected = filters.series === s.id;
              return (
                <li key={s.id} className="relative">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFilters((f) => ({ ...f, series: selected ? null : s.id }))}
                    className={`relative z-10 h-10 rounded-full px-5 text-[13.5px] font-semibold transition-colors ${
                      selected ? "text-white" : "bg-white text-navy hover:text-royal"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`series-pill-${category.slug}`}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-brand shadow-[0_10px_24px_-10px_rgba(3,69,184,0.75)]"
                      />
                    )}
                    {s.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {hasAdvanced && (
          <div className="mt-5 grid grid-cols-2 gap-3.5 border-t border-line/80 pt-5 lg:grid-cols-4">
            {options.wattage.length > 0 && (
              <Select
                id="f-wattage"
                label="Suitable wattage"
                value={filters.wattage}
                options={options.wattage}
                onChange={(v) => setFilters((f) => ({ ...f, wattage: v }))}
              />
            )}
            {options.fixtureType.length > 1 && (
              <Select
                id="f-type"
                label="Fixture type"
                value={filters.fixtureType}
                options={options.fixtureType}
                onChange={(v) => setFilters((f) => ({ ...f, fixtureType: v }))}
              />
            )}
            {options.mounting.length > 0 && (
              <Select
                id="f-mounting"
                label="Mounting"
                value={filters.mounting}
                options={options.mounting}
                onChange={(v) => setFilters((f) => ({ ...f, mounting: v }))}
              />
            )}
            {options.pipe.length > 0 && (
              <Select
                id="f-pipe"
                label="Pipe inner diameter"
                value={filters.pipe}
                options={options.pipe}
                onChange={(v) => setFilters((f) => ({ ...f, pipe: v }))}
              />
            )}
          </div>
        )}
      </div>

      {filtered.length > 0 ? (
        <motion.div layout className="section-content grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => (
              <motion.div
                key={product.slug}
                layout
                initial={{ opacity: 0, y: 26, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.48, delay: Math.min(index * 0.05, 0.25), ease: PRECISE_EASE }}
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="shape-leaf-md mt-14 bg-mist/80 p-12 text-center">
          <p className="font-display text-2xl font-bold text-navy">No listings match these filters.</p>
          <p className="mx-auto mt-3 max-w-md text-body">
            Reset the active filters or send us your requirement directly for guidance on the closest catalogue model.
          </p>
          <button
            type="button"
            onClick={() => setFilters(emptyFilters)}
            className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal"
          >
            Show all listings
          </button>
        </div>
      )}
    </div>
  );
}
