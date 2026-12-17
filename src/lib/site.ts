// Central company configuration. Verify every contact detail against the DSS catalogue before launch.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const company = {
  legalName: "Darshan Singh Auto Pvt. Ltd.",
  shortName: "DSS",
  logo: "/logo/transparent.png",
  description:
    "Darshan Singh Auto Pvt. Ltd. (DSS), based in Rai, Sonipat, specialises in LED lighting fixtures and pressure die-casting components, with integrated in-house manufacturing from die casting and machining to finishing and inspection.",
  address: {
    lines: ["1797, HSIIDC Industrial Estate", "Sector-38, Rai", "Sonipat, Haryana 131029", "India"],
    streetAddress: "1797, HSIIDC Industrial Estate, Sector-38, Rai",
    locality: "Sonipat",
    region: "Haryana",
    postalCode: "131029",
    country: "IN",
  },
  // Phone number taken from the company's public directory listing; confirm against the catalogue.
  phone: { display: "+91-7011019150", href: "tel:+917011019150" },
  officePhones: [
    { display: "0130-4012964", href: "tel:+911304012964" },
    { display: "9810523229", href: "tel:+919810523229" },
    { display: "8168031474", href: "tel:+918168031474" },
  ],
  email: "dsapl1797@gmail.com",
  mapQuery: "DARSHAN SINGH AUTO PVT LTD, HSIIDC, I.E, RAI, 1797, 1797, Sector 38, Sonipat, Haryana 131029",
  catalogueHref: "/downloads/DSS-Product-Catalogue.pdf",
  certifications: ["ISO 9001:2015", "IP66", "CE"],
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products", mega: true },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Certifications", href: "/quality" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const footerNav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Manufacturing", href: "/manufacturing" },
    { label: "Quality & Certifications", href: "/quality" },
    { label: "Contact Us", href: "/contact" },
  ],
  manufacturing: [
    { label: "Pressure Die Casting", href: "/manufacturing#die-casting" },
    { label: "VMC & CNC Machining", href: "/manufacturing#machining" },
    { label: "Powder Coating", href: "/manufacturing#finishing" },
    { label: "Product Inspection", href: "/manufacturing#engineering" },
  ],
};
