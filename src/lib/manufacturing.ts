import { Cog, Cpu, Drill, Droplet, Factory, FlaskConical, Layers, Package, Settings, ShieldCheck, SprayCan, Wrench, type LucideIcon } from "lucide-react";

type ManufacturingProcess = {
  id: string;
  name: string;
  Icon: LucideIcon;
  tag: string;
  description: string;
  image: string;
  imageAlt: string;
  detailImage?: string;
  caption?: string;
};

const processes = {
  dieCasting: {
    id: "die-casting",
    name: "Pressure Die Casting",
    Icon: Factory,
    tag: "Forming",
    description:
      "Pressure die casting of ADC-12 aluminium components, forming the structural housings and thermal fin geometry of DSS LED fixtures.",
    image: "/new%20images/pressure-die-casting-machine.webp",
    imageAlt: "Pressure die-casting machines at the DSS facility",
  },
  machining: {
    id: "machining",
    name: "VMC & CNC Machining",
    Icon: Cpu,
    tag: "Precision",
    description:
      "Vertical machining centre and CNC operations engineered for accurate seating faces, tolerances and repeatable fixture interfaces.",
    image: "/new%20images/VMC.webp",
    imageAlt: "Operator working with VMC equipment",
  },
  toolRoom: {
    id: "tool-room",
    name: "Tool Room",
    Icon: Wrench,
    tag: "Tooling",
    description:
      "In-house tool room supporting die upkeep, holding fixtures and dedicated machining tooling across production runs.",
    image: "/new%20images/Tool-room.webp",
    imageAlt: "Machinery in the DSS tool room",
  },
  powerPress: {
    id: "power-press",
    name: "Power Press",
    Icon: Layers,
    tag: "Forming",
    description:
      "Dedicated power press infrastructure for pressed, blanked and formed brackets and ancillary sheet-metal parts.",
    image: "/new%20images/Power-press.webp",
    imageAlt: "Power presses in the DSS facility",
  },
  drillingAndTapping: {
    id: "drilling-and-tapping",
    name: "Drilling & Tapping",
    Icon: Drill,
    tag: "Machining",
    description:
      "Repeatable drilling and tapping operations preparing housings for stainless-steel fasteners, mounting clamps and cable glands.",
    image: "/new%20images/Drilling-tapping.webp",
    imageAlt: "Machinery and operators in the drilling section",
  },
  lancer: {
    id: "lancer",
    name: "Lancer",
    Icon: Cog,
    tag: "Machining",
    description:
      "Dedicated Lancer drilling and tapping setup engineered for high-repeatability multi-hole operations on die-cast fixture housings.",
    image: "/new%20images/lancer.webp",
    imageAlt: "Lancer drilling and tapping setup at the DSS facility",
  },
  specialPurposeMachines: {
    id: "special-purpose-machines",
    name: "Special Purpose Machines",
    Icon: Settings,
    tag: "Automation",
    description:
      "Special purpose machines (SPM) tailored around dedicated repetitive operations for fixture-component consistency.",
    image: "/new%20images/special-purpose-machine.webp",
    imageAlt: "Special-purpose machines in the DSS workshop",
  },
  researchAndDevelopment: {
    id: "research-and-development",
    name: "Research & Development",
    Icon: FlaskConical,
    tag: "Engineering",
    description:
      "In-house research and development focused on practical fixture architectures, die design and housing refinements.",
    image: "/new%20images/research-development.webp",
    imageAlt: "Research and development in the DSS engineering facility",
  },
  preTreatment: {
    id: "pre-treatment",
    name: "Pre-treatment",
    Icon: Droplet,
    tag: "Surface",
    description:
      "Multi-stage surface preparation processes conditioning die-cast aluminium parts prior to protective coating application.",
    image: "/new%20images/pre-treatment.webp",
    imageAlt: "Components on the finishing line",
    caption: "Finishing line",
  },
  powderCoating: {
    id: "finishing",
    name: "Powder Coating",
    Icon: SprayCan,
    tag: "Surface",
    description:
      "Controlled powder-coated surface finishing delivering consistent colour depth and protective coverage for outdoor luminaires.",
    image: "/new%20images/powder-coating.webp",
    imageAlt: "Components suspended from the powder-coating line",
  },
  productInspection: {
    id: "engineering",
    name: "Product Inspection",
    Icon: ShieldCheck,
    tag: "Verification",
    description:
      "Structured component and finished-fixture inspection checking dimensional accuracy, finish and build readiness.",
    image: "/new%20images/Product-inspection.webp",
    imageAlt: "Product inspection at the DSS facility",
  },
  packaging: {
    id: "packaging",
    name: "Packaging",
    Icon: Package,
    tag: "Dispatch",
    description:
      "After final inspection, fixtures and die-cast components are packed to protect their surfaces and assemblies during storage and transport.",
    image: "/new%20images/Packaging.webp",
    imageAlt: "Packaging of DSS LED fixtures and die-cast components",
  },
} satisfies Record<string, ManufacturingProcess>;

export const manufacturingProcesses: ManufacturingProcess[] = Object.values(processes);

export const manufacturingShowcase = [
  processes.dieCasting,
  processes.machining,
  processes.toolRoom,
  processes.powderCoating,
  processes.powerPress,
  processes.drillingAndTapping,
  processes.lancer,
  processes.specialPurposeMachines,
  processes.preTreatment,
  processes.researchAndDevelopment,
  processes.productInspection,
];
