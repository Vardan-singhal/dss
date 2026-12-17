// Centralised product data. Add new categories, series and models here.
// Only catalogue-supported information should be entered. Leave optional fields undefined
// when the catalogue does not provide them; the UI omits empty values instead of inventing data.

export type CategorySlug =
  | "led-street-lights"
  | "solar-street-lights"
  | "led-flood-lights"
  | "highbay-lights"
  | "cob-track-lights";

export type SeriesGroup = { id: string; label: string };

export type Category = {
  slug: CategorySlug;
  name: string;
  tagline: string;
  intro: string;
  image: string;
  imageAlt: string;
  cutout: string;
  series: SeriesGroup[];
};

export type Product = {
  slug: string;
  model: string;
  category: CategorySlug;
  series: string;
  seriesLabel: string;
  kind: "model" | "series";
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  fixtureType: string;
  wattage?: string;
  mounting?: string;
  pipeDiameter?: string;
  batterySize?: string;
  clampConfiguration?: string;
};

export const categories: Category[] = [
  {
    slug: "led-street-lights",
    name: "LED Street Light Fixtures",
    tagline: "Die-cast LED fixtures for roads, arterial routes and public areas.",
    intro:
      "DSS LED street light fixtures cover standard, ECO and DOB configurations, together with the SL-511 to SL-514 series. Each family is built on precision die-cast aluminium housings for outdoor road and public lighting.",
    image: "/images/hero-street-light.webp",
    imageAlt: "DSS LED street light fixture with die-cast aluminium housing and heat-dissipation fins",
    cutout: "/images/portfolio/hero-street-light.webp",
    series: [
      { id: "standard-street", label: "Standard Street Light Fixtures" },
      { id: "eco-street", label: "ECO Street Light Fixtures" },
      { id: "dob-street", label: "DOB Street Light Fixtures" },
      { id: "sl-511-514", label: "SL-511 to SL-514 Series" },
    ],
  },
  {
    slug: "solar-street-lights",
    name: "Solar Street Light Fixtures",
    tagline: "Solar-powered LED street lights for road and area lighting without a mains supply.",
    intro:
      "DSS solar street light fixtures combine LED lamp heads with solar panel and battery configurations for road and public-area lighting. Battery size and mounting details are provided per model.",
    image: "/images/solar-street-light.webp",
    imageAlt: "DSS solar LED street light fixture with integrated panel and battery housing",
    cutout: "/images/portfolio/solar-street-light.webp",
    series: [{ id: "ssl-series", label: "SSL Series" }],
  },
  {
    slug: "led-flood-lights",
    name: "LED Flood Light Fixtures",
    tagline: "Seven flood light series for sports, industrial and architectural areas.",
    intro:
      "DSS LED flood light fixtures span the GM, Locking, Diamond, Miami, Star, DOB Linear and DOB Hybrid series. Each series offers a different housing and mounting approach for area and façade illumination.",
    image: "/images/flood-light.webp",
    imageAlt: "DSS LED flood light fixture with die-cast housing, heat-dissipation fins and toughened lens",
    cutout: "/images/portfolio/flood-light.webp",
    series: [
      { id: "gm-series", label: "GM Series" },
      { id: "locking-series", label: "Locking Series" },
      { id: "diamond-series", label: "Diamond Series" },
      { id: "miami-series", label: "Miami Series" },
      { id: "star-series", label: "Star Series" },
      { id: "dob-linear-series", label: "DOB Linear Series" },
      { id: "dob-hybrid-series", label: "DOB Hybrid Series" },
    ],
  },
  {
    slug: "highbay-lights",
    name: "Highbay Light Fixtures",
    tagline: "Industrial high bay fixtures for warehouses, plants and large halls.",
    intro:
      "DSS highbay light fixtures are designed for warehouses, production halls and large indoor industrial spaces. The catalogue lists several highbay variants, each with its own configuration.",
    image: "/images/highbay.webp",
    imageAlt: "DSS LED highbay light fixture with die-cast aluminium body and cooling fins",
    cutout: "/images/portfolio/highbay.webp",
    series: [{ id: "highbay-fixtures", label: "Highbay Light Fixtures" }],
  },
  {
    slug: "cob-track-lights",
    name: "COB/Track Light Fixtures",
    tagline: "Slim COB and track fixtures for commercial and architectural lighting.",
    intro:
      "DSS COB and track light fixtures provide slim, directional LED illumination for commercial interiors and architectural accent lighting. Catalogue variants are listed by configuration.",
    image: "/images/cob-track.webp",
    imageAlt: "DSS LED COB track light fixture with fine heat-dissipation fins",
    cutout: "/images/portfolio/cob-track.webp",
    series: [{ id: "cob-track-fixtures", label: "COB / Track Light Fixtures" }],
  },
];

const seriesEntry = (
  category: CategorySlug,
  slug: string,
  label: string,
  fixtureType: string,
  image: string,
  imageAlt: string,
): Product => ({
  slug,
  model: label,
  category,
  series: slug,
  seriesLabel: label,
  kind: "series",
  title: label,
  summary: `${label} from the DSS LED lighting range. Model-level suitable wattage, fixture configuration, mounting and pipe-diameter data are available on request and will be published from the DSS product catalogue.`,
  image,
  imageAlt,
  fixtureType,
});

const sl = (n: number): Product => ({
  slug: `sl-${n}`,
  model: `SL-${n}`,
  category: "led-street-lights",
  series: "sl-511-514",
  seriesLabel: "SL-511 to SL-514 Series",
  kind: "model",
  title: `SL-${n}`,
  summary:
    "LED street light fixture from the SL-511 to SL-514 series. Suitable wattage, mounting clamp configuration and pipe inner diameter are available on request from the DSS product catalogue.",
  image: `/images/sl-${n}.webp`,
  imageAlt: `SL-${n} LED street light fixture by DSS`,
  fixtureType: "LED street light fixture",
});

export const products: Product[] = [
  seriesEntry("led-street-lights", "standard-street", "Standard Street Light Fixtures", "LED street light fixture", "/images/standard-street.webp", "DSS standard LED street light fixture"),
  seriesEntry("led-street-lights", "eco-street", "ECO Street Light Fixtures", "LED street light fixture", "/images/eco-street.webp", "DSS ECO LED street light fixture"),
  seriesEntry("led-street-lights", "dob-street", "DOB Street Light Fixtures", "LED street light fixture", "/images/dob-street.webp", "DSS DOB LED street light fixture"),
  sl(511),
  sl(512),
  sl(513),
  sl(514),
  seriesEntry("solar-street-lights", "ssl-series", "SSL Series", "Solar street light fixture", "/images/solar-street-light.webp", "DSS SSL series solar street light fixture"),
  seriesEntry("led-flood-lights", "gm-series", "GM Series", "LED flood light fixture", "/images/gm-series.webp", "DSS GM series LED flood light fixture"),
  seriesEntry("led-flood-lights", "locking-series", "Locking Series", "LED flood light fixture", "/images/locking-series.webp", "DSS Locking series LED flood light fixture"),
  seriesEntry("led-flood-lights", "diamond-series", "Diamond Series", "LED flood light fixture", "/images/diamond-series.webp", "DSS Diamond series LED flood light fixture"),
  seriesEntry("led-flood-lights", "miami-series", "Miami Series", "LED flood light fixture", "/images/miami-series.webp", "DSS Miami series LED flood light fixture"),
  seriesEntry("led-flood-lights", "star-series", "Star Series", "LED flood light fixture", "/images/star-series.webp", "DSS Star series LED flood light fixture"),
  seriesEntry("led-flood-lights", "dob-linear-series", "DOB Linear Series", "LED flood light fixture", "/images/dob-linear-series.webp", "DSS DOB Linear series LED flood light fixture"),
  seriesEntry("led-flood-lights", "dob-hybrid-series", "DOB Hybrid Series", "LED flood light fixture", "/images/dob-hybrid-series.webp", "DSS DOB Hybrid series LED flood light fixture"),
  seriesEntry("highbay-lights", "highbay-fixtures", "Highbay Light Fixtures", "Highbay light fixture", "/images/highbay.webp", "DSS LED highbay light fixture"),
  seriesEntry("cob-track-lights", "cob-track-fixtures", "COB / Track Light Fixtures", "COB / track light fixture", "/images/cob-track.webp", "DSS LED COB track light fixture"),
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export function searchProducts(query: string): Product[] {
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const terms = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  if (terms.length === 0) return [];
  const exact = products.filter((product) =>
    [product.model, product.title, product.slug].some((value) => normalize(value) === normalize(query)),
  );
  if (exact.length > 0) return exact;
  return products.filter((product) => {
    const category = getCategory(product.category);
    const searchable = normalize([
      product.title, product.model, product.seriesLabel, product.fixtureType,
      product.wattage, product.mounting, product.pipeDiameter, category?.name,
    ].filter(Boolean).join(" "));
    return terms.every((term) => searchable.includes(term));
  });
}

export const getProductsByCategory = (slug: string) => products.filter((p) => p.category === slug);

export const getProduct = (category: string, slug: string) =>
  products.find((p) => p.category === category && p.slug === slug);

export const categoryHref = (slug: string) => `/products/${slug}`;

export const productHref = (p: Pick<Product, "category" | "slug">) => `/products/${p.category}/${p.slug}`;

export const enquiryHref = (category?: string, model?: string) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (model) params.set("model", model);
  const query = params.toString();
  return `/contact${query ? `?${query}` : ""}#product-enquiry`;
};
