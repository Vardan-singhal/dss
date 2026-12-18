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
  gallery?: { src: string; alt: string }[];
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
    image: "/products/LED%20Street%20Light/1.webp",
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
    image: "/products/Solar%20Street%20Light/ssl501.webp",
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
    image: "/products/LED%20Flood%20Lights/2.webp",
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
    image: "/products/Highbay%20Lights/1.webp",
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
    image: "/products/COB%20lights/1.webp",
    imageAlt: "DSS LED COB track light fixture with fine heat-dissipation fins",
    cutout: "/images/portfolio/cob-track.webp",
    series: [{ id: "cob-track-fixtures", label: "COB / Track Light Fixtures" }],
  },
];

const standardStreet = (code: number, variant: "clamp" | "frame", wattage: string): Product => {
  const isFrame = variant === "frame";
  const model = `DSS/SL-${code}${isFrame ? "F" : ""}`;
  const slug = `dss-sl-${code}${isFrame ? "f" : ""}`;
  const fixtureType = isFrame ? "Metal Frame" : "Full Glass with Clamp";
  const image = isFrame ? "/products/LED%20Street%20Light/1.webp" : "/products/LED%20Street%20Light/2.webp";

  return {
    slug,
    model,
    category: "led-street-lights",
    series: "standard-street",
    seriesLabel: "Standard Street Light Fixtures",
    kind: "model",
    title: model,
    summary: `${model} LED street light fixture (${fixtureType}) suited for ${wattage} configurations with an ID 61 mm pole-mount pipe.`,
    image,
    imageAlt: `${model} ${fixtureType.toLowerCase()} LED street light fixture by DSS`,
    ...(isFrame
      ? {
          gallery: [
            { src: image, alt: `${model} metal frame LED street light fixture front view by DSS` },
            {
              src: "/products/LED%20Street%20Light/3.webp",
              alt: `${model} metal frame LED street light fixture rear heatsink and angled view by DSS`,
            },
          ],
        }
      : {}),
    fixtureType,
    wattage,
    pipeDiameter: "ID 61 mm",
  };
};

const streetClampModel = (
  code: string,
  wattage: string,
  pipeDiameter: string,
  image: string,
): Product => {
  const model = `DSS/SL-${code}`;
  return {
    slug: `dss-sl-${code.toLowerCase()}`,
    model,
    category: "led-street-lights",
    series: "standard-street",
    seriesLabel: "Standard Street Light Fixtures",
    kind: "model",
    title: model,
    summary: `${model} LED street light fixture (Full Glass with Clamp) suited for ${wattage} configurations with an ${pipeDiameter} pole-mount pipe.`,
    image,
    imageAlt: `${model} full glass with clamp LED street light fixture by DSS`,
    fixtureType: "Full Glass with Clamp",
    wattage,
    pipeDiameter,
  };
};

const ecoStreetModel = (
  code: number,
  fixtureType: string,
  wattage: string,
): Product => {
  const model = `DSS/SLE-${code}`;
  return {
    slug: `dss-sle-${code}`,
    model,
    category: "led-street-lights",
    series: "eco-street",
    seriesLabel: "ECO Street Light Fixtures",
    kind: "model",
    title: model,
    summary: `${model} ECO LED street light fixture (${fixtureType}) suited for ${wattage} configurations with a Min. ID 35 mm pole-mount pipe.`,
    image: `/products/LED%20Street%20Light/SLE${code}.webp`,
    imageAlt: `${model} ${fixtureType} LED street light fixture by DSS`,
    fixtureType,
    wattage,
    pipeDiameter: "Min. ID 35 mm",
  };
};

const dobStreetModel = (
  code: number,
  fixtureType: string,
  wattage: string,
  imageBase: "6" | "7",
): Product => {
  const model = `DSS/SLD-${code}`;
  const image = `/products/LED%20Street%20Light/${imageBase}.webp`;
  const backImage = `/products/LED%20Street%20Light/${imageBase}-back.webp`;
  return {
    slug: `dss-sld-${code}`,
    model,
    category: "led-street-lights",
    series: "dob-street",
    seriesLabel: "DOB Street Light Fixtures",
    kind: "model",
    title: model,
    summary: `${model} DOB LED street light fixture (${fixtureType}) suited for ${wattage} configurations with a Min. ID 30 mm pole-mount pipe.`,
    image,
    imageAlt: `${model} ${fixtureType} LED street light fixture front view by DSS`,
    gallery: [
      { src: image, alt: `${model} ${fixtureType} LED street light fixture front view by DSS` },
      { src: backImage, alt: `${model} ${fixtureType} LED street light fixture rear heatsink view by DSS` },
    ],
    fixtureType,
    wattage,
    pipeDiameter: "Min. ID 30 mm",
  };
};

const slSeriesModel = (code: number, fixtureType: string, wattage: string): Product => {
  const model = `DSS/SL-${code}`;
  const image = `/products/LED%20Street%20Light/SL${code}.webp`;
  const backImage = `/products/LED%20Street%20Light/SL${code}-back.webp`;
  return {
    slug: `dss-sl-${code}`,
    model,
    category: "led-street-lights",
    series: "sl-511-514",
    seriesLabel: "SL-511 to SL-514 Series",
    kind: "model",
    title: model,
    summary: `${model} LED street light fixture (${fixtureType}) suited for ${wattage} configurations with an ID 42 mm pole-mount pipe.`,
    image,
    imageAlt: `${model} ${fixtureType} LED street light fixture front view by DSS`,
    gallery: [
      { src: image, alt: `${model} ${fixtureType} LED street light fixture front view by DSS` },
      { src: backImage, alt: `${model} ${fixtureType} LED street light fixture rear heatsink view by DSS` },
    ],
    fixtureType,
    wattage,
    pipeDiameter: "ID 42 mm",
  };
};

const solarStreetModel = (
  code: number,
  fixtureType: string,
  wattage: string,
  pipeDiameter: string,
  batterySize: string,
  { hasBackImage = false, imageBase = `ssl${code}` }: { hasBackImage?: boolean; imageBase?: string } = {},
): Product => {
  const model = `DSS/SSL-${code}`;
  const image = `/products/Solar%20Street%20Light/${imageBase}.webp`;
  const backImage = `/products/Solar%20Street%20Light/${imageBase}-back.webp`;
  return {
    slug: `dss-ssl-${code}`,
    model,
    category: "solar-street-lights",
    series: "ssl-series",
    seriesLabel: "SSL Series",
    kind: "model",
    title: model,
    summary: `${model} solar LED street light fixture (${fixtureType}) suited for ${wattage} configurations with an ${pipeDiameter} pole-mount pipe and ${batterySize} battery housing.`,
    image,
    imageAlt: `${model} ${fixtureType.toLowerCase()} solar street light fixture by DSS`,
    ...(hasBackImage
      ? {
          gallery: [
            { src: image, alt: `${model} ${fixtureType.toLowerCase()} solar street light fixture front view by DSS` },
            { src: backImage, alt: `${model} ${fixtureType.toLowerCase()} solar street light fixture rear view by DSS` },
          ],
        }
      : {}),
    fixtureType,
    wattage,
    pipeDiameter,
    batterySize,
  };
};

const cobLightModel = (
  slug: string,
  title: string,
  mounting: string,
  image: string,
): Product => ({
  slug,
  model: "DSS/C-50",
  category: "cob-track-lights",
  series: "cob-track-fixtures",
  seriesLabel: "COB / Track Light Fixtures",
  kind: "model",
  title,
  summary: `DSS/C-50 COB light fixture (PC Glass with Reflector) suited for 50 Watt configurations with ${mounting.toLowerCase()} MS cradle mounting.`,
  image,
  imageAlt: `DSS/C-50 ${mounting.toLowerCase()} COB light fixture by DSS`,
  fixtureType: "PC Glass with Reflector",
  wattage: "50 Watt",
  mounting,
  clampConfiguration: mounting,
});

const highbayModel = (slug: string, title: string, fixtureType: string): Product => ({
  slug,
  model: "DSS/HB-100",
  category: "highbay-lights",
  series: "highbay-fixtures",
  seriesLabel: "Highbay Light Fixtures",
  kind: "model",
  title,
  summary: `DSS/HB-100 industrial highbay light fixture (${fixtureType}) suited for 100 Watt configurations with a 180 degree rotating clamp MS cradle.`,
  image: "/products/Highbay%20Lights/1.webp",
  imageAlt: `DSS/HB-100 ${fixtureType.toLowerCase()} highbay light fixture by DSS`,
  fixtureType,
  wattage: "100 Watt",
  mounting: "180 Degree Rotating Clamp",
  clampConfiguration: "180 Degree Rotating Clamp",
});

const gmFloodModel = (code: number, wattage: string, imageNum: "1" | "2" | "3"): Product => {
  const model = `DSS/FL-GM${code}`;
  return {
    slug: `dss-fl-gm${code}`,
    model,
    category: "led-flood-lights",
    series: "gm-series",
    seriesLabel: "GM Series",
    kind: "model",
    title: model,
    summary: `${model} GM series LED flood light fixture (Metal Frame with Reflector) suited for ${wattage} configurations.`,
    image: `/products/LED%20Flood%20Lights/${imageNum}.webp`,
    imageAlt: `${model} metal frame with reflector LED flood light fixture by DSS`,
    fixtureType: "Metal Frame with Reflector",
    wattage,
  };
};

const lockingFloodModel = (code: string, wattage: string, imageNum: "4" | "5"): Product => {
  const model = `DSS/FL-${code}`;
  return {
    slug: `dss-fl-${code.toLowerCase().replace("/", "-")}`,
    model,
    category: "led-flood-lights",
    series: "locking-series",
    seriesLabel: "Locking Series",
    kind: "model",
    title: model,
    summary: `${model} Locking series LED flood light fixture (PC Lens with Reflector) suited for ${wattage} configurations with a 180 degree rotating clamp MS cradle.`,
    image: `/products/LED%20Flood%20Lights/${imageNum}.webp`,
    imageAlt: `${model} locking series LED flood light fixture by DSS`,
    fixtureType: "PC Lens with Reflector",
    wattage,
    mounting: "180 Degree Rotating Clamp",
    clampConfiguration: "180 Degree Rotating Clamp",
  };
};

const diamondFloodModel = (code: number, imageNum: "6" | "7"): Product => {
  const model = `DSS/FLL-D${code}`;
  const wattage = `${code} Watt`;
  return {
    slug: `dss-fll-d${code}`,
    model,
    category: "led-flood-lights",
    series: "diamond-series",
    seriesLabel: "Diamond Series",
    kind: "model",
    title: model,
    summary: `${model} Diamond series LED flood light fixture (PC Lens with Reflector) suited for ${wattage} configurations with a 180 degree rotating clamp MS cradle.`,
    image: `/products/LED%20Flood%20Lights/${imageNum}.webp`,
    imageAlt: `${model} diamond series LED flood light fixture by DSS`,
    fixtureType: "PC Lens with Reflector",
    wattage,
    mounting: "180 Degree Rotating Clamp",
    clampConfiguration: "180 Degree Rotating Clamp",
  };
};

const miamiFloodModel = (code: number, imageNum: "8" | "9"): Product => {
  const model = `DSS/FL-M${code}`;
  const wattage = `${code} Watt`;
  return {
    slug: `dss-fl-m${code}`,
    model,
    category: "led-flood-lights",
    series: "miami-series",
    seriesLabel: "Miami Series",
    kind: "model",
    title: model,
    summary: `${model} Miami series LED flood light fixture (PC Lens with Reflector) suited for ${wattage} configurations with a 180 degree rotating clamp MS cradle.`,
    image: `/products/LED%20Flood%20Lights/${imageNum}.webp`,
    imageAlt: `${model} miami series LED flood light fixture by DSS`,
    fixtureType: "PC Lens with Reflector",
    wattage,
    mounting: "180 Degree Rotating Clamp",
    clampConfiguration: "180 Degree Rotating Clamp",
  };
};

const starFloodModel = (code: number): Product => {
  const model = `DSS/FL-S${code}`;
  const wattage = `${code} Watt`;
  return {
    slug: `dss-fl-s${code}`,
    model,
    category: "led-flood-lights",
    series: "star-series",
    seriesLabel: "Star Series",
    kind: "model",
    title: model,
    summary: `${model} Star series LED flood light fixture (PC Lens) suited for ${wattage} configurations with a 180 degree rotating clamp MS cradle.`,
    image: "/products/LED%20Flood%20Lights/10.webp",
    imageAlt: `${model} star series LED flood light fixture by DSS`,
    fixtureType: "PC Lens",
    wattage,
    mounting: "180 Degree Rotating Clamp",
    clampConfiguration: "180 Degree Rotating Clamp",
  };
};

const dobLinearFloodModel = (code: number): Product => {
  const model = `DSS/FLD-L${code}`;
  const wattage = `${code} Watt`;
  const image = "/products/LED%20Flood%20Lights/11.webp";
  const backImage = "/products/LED%20Flood%20Lights/12.webp";
  return {
    slug: `dss-fld-l${code}`,
    model,
    category: "led-flood-lights",
    series: "dob-linear-series",
    seriesLabel: "DOB Linear Series",
    kind: "model",
    title: model,
    summary: `${model} DOB Linear series LED flood light fixture (PC Lens with Reflector) suited for ${wattage} configurations with a 270 degree rotating clamp MS cradle.`,
    image,
    imageAlt: `${model} DOB linear flood light fixture front view by DSS`,
    gallery: [
      { src: image, alt: `${model} DOB linear flood light fixture front view by DSS` },
      { src: backImage, alt: `${model} DOB linear flood light fixture rear heatsink view by DSS` },
    ],
    fixtureType: "PC Lens with Reflector",
    wattage,
    mounting: "270 Degree Rotating Clamp",
    clampConfiguration: "270 Degree Rotating Clamp",
  };
};

const dobHybridFloodModel = (code: number, imageNum: "13" | "14"): Product => {
  const model = `DSS/FLD-H${code}`;
  const wattage = `${code} Watt`;
  return {
    slug: `dss-fld-h${code}`,
    model,
    category: "led-flood-lights",
    series: "dob-hybrid-series",
    seriesLabel: "DOB Hybrid Series",
    kind: "model",
    title: model,
    summary: `${model} DOB Hybrid series LED flood light fixture (PC Lens with Reflector) suited for ${wattage} configurations with a 270 degree rotating clamp MS cradle.`,
    image: `/products/LED%20Flood%20Lights/${imageNum}.webp`,
    imageAlt: `${model} DOB hybrid flood light fixture by DSS`,
    fixtureType: "PC Lens with Reflector",
    wattage,
    mounting: "270 Degree Rotating Clamp",
    clampConfiguration: "270 Degree Rotating Clamp",
  };
};

export const products: Product[] = [
  streetClampModel("15", "15-35 Watt", "ID 50 mm", "/products/LED%20Street%20Light/4.webp"),
  streetClampModel("20L", "30-50 Watt", "ID 52 mm", "/products/LED%20Street%20Light/5.webp"),
  streetClampModel("20H", "30-60 Watt", "ID 55 mm", "/products/LED%20Street%20Light/5.webp"),
  standardStreet(40, "clamp", "60-100 Watt"),
  standardStreet(40, "frame", "60-100 Watt"),
  standardStreet(60, "clamp", "80-120 Watt"),
  standardStreet(60, "frame", "80-120 Watt"),
  standardStreet(150, "clamp", "100-150 Watt"),
  standardStreet(150, "frame", "100-150 Watt"),
  standardStreet(200, "clamp", "150-200 Watt"),
  standardStreet(200, "frame", "150-200 Watt"),
  ecoStreetModel(24, "PC-Lens LED-24", "24 Watt"),
  ecoStreetModel(36, "PC-Lens LED-30/36", "30-36 Watt"),
  ecoStreetModel(50, "PC-Lens LED-50/72", "50-72 Watt"),
  ecoStreetModel(100, "PC-Lens LED-100/120", "100-120 Watt"),
  ecoStreetModel(72, "PC-Lens LED-50/72/100", "50-100 Watt"),
  dobStreetModel(24, "24 LED Lens", "24 Watt", "6"),
  dobStreetModel(36, "36-50 LED Lens", "36-50 Watt", "6"),
  dobStreetModel(50, "50-72 LED Lens", "50-72 Watt", "7"),
  dobStreetModel(100, "100-120 LED Lens", "100-120 Watt", "7"),
  slSeriesModel(511, "P.C Lens with Metal Cover", "24-40 Watt"),
  slSeriesModel(512, "P.C Lens with PC Cover", "30-45 Watt"),
  slSeriesModel(513, "P.C Lens with Metal Cover", "35-50 Watt"),
  slSeriesModel(514, "P.C Lens with Metal Cover", "70-80 Watt"),
  solarStreetModel(501, "Full Glass", "12-18 Watt", "ID 52 mm", "30Ah"),
  solarStreetModel(555, "PC Diffuser", "12-18 Watt", "ID 52 mm", "36Ah", { hasBackImage: true }),
  solarStreetModel(521, "Lens Type with Small Metal Cover", "15-30 Watt", "ID 48 mm", "30Ah", {
    hasBackImage: true,
    imageBase: "ssl",
  }),
  solarStreetModel(522, "Lens Type with Big Metal Cover", "15-30 Watt", "ID 48 mm", "48Ah", {
    hasBackImage: true,
    imageBase: "ssl",
  }),
  solarStreetModel(525, "Lens Type with Back Small PC Cover", "18-30 Watt", "ID 62 mm", "30Ah", {
    hasBackImage: true,
    imageBase: "1",
  }),
  solarStreetModel(526, "Lens Type with Back Big PC Cover", "18-30 Watt", "ID 62 mm", "54Ah", {
    hasBackImage: true,
    imageBase: "1",
  }),
  solarStreetModel(527, "Lens Type with Back M.S. Metal Cover", "18-30 Watt", "ID 62 mm", "30Ah", {
    hasBackImage: true,
    imageBase: "1",
  }),
  solarStreetModel(528, "Lens Type with Back Metal Cover", "80-120 Watt", "ID 62 mm", "30Ah", {
    hasBackImage: true,
    imageBase: "2",
  }),
  solarStreetModel(531, "Lens Type with Back Small PC Cover", "20-50 Watt", "ID 62 mm", "36Ah", {
    hasBackImage: true,
    imageBase: "3",
  }),
  solarStreetModel(532, "Lens Type with Back Big PC Cover", "20-50 Watt", "ID 62 mm", "54Ah", {
    hasBackImage: true,
    imageBase: "3",
  }),
  solarStreetModel(533, "Lens Type with Back M.S. Metal Cover", "20-50 Watt", "ID 62 mm", "30Ah", {
    hasBackImage: true,
    imageBase: "3",
  }),
  solarStreetModel(534, "Half Glass with Back Cover", "20-50 Watt", "ID 62 mm", "30/36/54Ah", {
    imageBase: "4",
  }),
  solarStreetModel(535, "Full Glass", "10-20 Watt", "ID 42 mm", "12Ah", {
    hasBackImage: true,
    imageBase: "535",
  }),
  gmFloodModel(30, "30-50 Watt", "1"),
  gmFloodModel(50, "50-100 Watt", "2"),
  gmFloodModel(100, "100-120 Watt", "2"),
  gmFloodModel(150, "150 Watt", "3"),
  gmFloodModel(200, "200 Watt", "3"),
  lockingFloodModel("L50/200", "50 Watt", "4"),
  lockingFloodModel("L50/400", "50 Watt", "4"),
  lockingFloodModel("L100/300", "100 Watt", "4"),
  lockingFloodModel("L100/350", "100 Watt", "4"),
  lockingFloodModel("L100/400", "100 Watt", "4"),
  lockingFloodModel("L100/500", "100 Watt", "4"),
  lockingFloodModel("L100/600", "100 Watt", "4"),
  lockingFloodModel("L100/850", "100 Watt", "4"),
  lockingFloodModel("L200/600", "200 Watt", "5"),
  lockingFloodModel("L200/750", "200 Watt", "5"),
  lockingFloodModel("L200/900", "200 Watt", "5"),
  lockingFloodModel("L200/1200", "200 Watt", "5"),
  lockingFloodModel("L200/1700", "200 Watt", "5"),
  diamondFloodModel(50, "6"),
  diamondFloodModel(100, "6"),
  diamondFloodModel(200, "7"),
  miamiFloodModel(100, "8"),
  miamiFloodModel(200, "9"),
  starFloodModel(100),
  starFloodModel(200),
  dobLinearFloodModel(50),
  dobLinearFloodModel(100),
  dobHybridFloodModel(50, "13"),
  dobHybridFloodModel(100, "13"),
  dobHybridFloodModel(200, "14"),
  highbayModel("dss-hb-100-pc-lens", "DSS/HB-100 (PC Lens)", "PC Lens"),
  highbayModel("dss-hb-100-metal-frame", "DSS/HB-100 (Glass with Metal Frame)", "Glass with Metal Frame"),
  cobLightModel("dss-c-50-clamp", "DSS/C-50 (Rotating Double Clamp)", "270 Degree Rotating Double Clamp", "/products/COB%20lights/2.webp"),
  cobLightModel("dss-c-50-wall", "DSS/C-50 (Wall Mounted)", "Wall Mounted Fixture", "/products/COB%20lights/1.webp"),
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
