import { Box, Layers, Settings } from "lucide-react";

export const insightTopics = [
  {
    slug: "adc-12-die-casting-thermal-management",
    category: "Manufacturing",
    Icon: Settings,
    tag: "Sample Article",
    title: "Why ADC-12 Pressure Die Casting Matters for LED Thermal Life",
    excerpt:
      "How finned aluminium housing geometry and controlled die-casting tolerances support heat dissipation in outdoor luminaires.",
    image: "/new%20images/pressure-die-casting-machine.webp",
    imageAlt: "Pressure die-casting machinery for LED housings",
    href: "/manufacturing#die-casting",
    linkLabel: "Explore die casting",
  },
  {
    slug: "ip66-sealing-street-flood-fixtures",
    category: "Engineering",
    Icon: Layers,
    tag: "Sample Article",
    title: "Designing Sealed Enclosures for Roadway & Flood Light Fixtures",
    excerpt:
      "A closer look at gasket seating, stainless hardware, and cable gland construction for demanding outdoor environments.",
    image: "/products/LED%20Flood%20Lights/2.webp",
    imageAlt: "DSS LED flood light fixture housing and lens",
    href: "/products/led-flood-lights",
    linkLabel: "View flood lights",
  },
  {
    slug: "solar-street-lighting-public-corridors",
    category: "Applications",
    Icon: Box,
    tag: "Sample Article",
    title: "Selecting Solar Street Light Configurations for Off-Grid Routes",
    excerpt:
      "Key sizing considerations across lamp heads, battery housings, and pole mounting for municipal and civic pathways.",
    image: "/products/Solar%20Street%20Light/ssl501.webp",
    imageAlt: "DSS solar street light fixture",
    href: "/products/solar-street-lights",
    linkLabel: "View solar series",
  },
] as const;
