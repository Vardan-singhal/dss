import type { MetadataRoute } from "next";
import { categories, categoryHref, products, productHref } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticPaths = ["/", "/about", "/products", "/manufacturing", "/insights", "/quality", "/contact", "/privacy"];

  return [
    ...staticPaths.map((path) => ({ url: `${siteUrl}${path}`, lastModified })),
    ...categories.map((c) => ({ url: `${siteUrl}${categoryHref(c.slug)}`, lastModified })),
    ...products.map((p) => ({ url: `${siteUrl}${productHref(p)}`, lastModified })),
  ];
}
