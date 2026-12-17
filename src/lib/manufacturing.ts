import { Cpu, Drill, Droplet, Factory, FlaskConical, Layers, Package, Settings, ShieldCheck, SprayCan, Wrench, type LucideIcon } from "lucide-react";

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
    image: "/images/diecast.jpg",
    imageAlt: "Pressure die-casting machines at the DSS facility",
  },
  machining: {
    id: "machining",
    name: "VMC & CNC Machining",
    Icon: Cpu,
    tag: "Precision",
    description:
      "Vertical machining centre and CNC operations engineered for accurate seating faces, tolerances and repeatable fixture interfaces.",
    image: "/images/cnc.jpg",
    imageAlt: "Operator working with VMC equipment",
  },
  toolRoom: {
    id: "tool-room",
    name: "Tool Room",
    Icon: Wrench,
    tag: "Tooling",
    description:
      "In-house tool room supporting die upkeep, holding fixtures and dedicated machining tooling across production runs.",
    image: "/images/cnc.jpg",
    imageAlt: "Machinery in the DSS tool room",
    detailImage: "/images/inspection.jpg",
  },
  powerPress: {
    id: "power-press",
    name: "Power Press",
    Icon: Layers,
    tag: "Forming",
    description:
      "Dedicated power press infrastructure for pressed, blanked and formed brackets and ancillary sheet-metal parts.",
    image: "/images/factory.jpg",
    imageAlt: "Power presses in the DSS facility",
    detailImage: "/images/manufacturing/power-press.jpg",
  },
  drillingAndTapping: {
    id: "drilling-and-tapping",
    name: "Drilling & Tapping",
    Icon: Drill,
    tag: "Machining",
    description:
      "Repeatable drilling and tapping operations preparing housings for stainless-steel fasteners, mounting clamps and cable glands.",
    image: "/images/cnc.jpg",
    imageAlt: "Machinery and operators in the drilling section",
    detailImage: "/images/manufacturing/drilling.jpg",
  },
  specialPurposeMachines: {
    id: "special-purpose-machines",
    name: "Special Purpose Machines",
    Icon: Settings,
    tag: "Automation",
    description:
      "Special purpose machines (SPM) tailored around dedicated repetitive operations for fixture-component consistency.",
    image: "/images/diecast.jpg",
    imageAlt: "Special-purpose machines in the DSS workshop",
    detailImage: "/images/manufacturing/special-purpose-machines.jpg",
  },
  researchAndDevelopment: {
    id: "research-and-development",
    name: "Research & Development",
    Icon: FlaskConical,
    tag: "Engineering",
    description:
      "In-house research and development focused on practical fixture architectures, die design and housing refinements.",
    image: "/images/inspection.jpg",
    imageAlt: "VMC tool machining a component",
    detailImage: "/images/manufacturing/vmc-detail.jpg",
    caption: "VMC machining detail",
  },
  preTreatment: {
    id: "pre-treatment",
    name: "Pre-treatment",
    Icon: Droplet,
    tag: "Surface",
    description:
      "Multi-stage surface preparation processes conditioning die-cast aluminium parts prior to protective coating application.",
    image: "/images/powder-coating.jpg",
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
    image: "/images/powder-coating.jpg",
    imageAlt: "Components suspended from the powder-coating line",
  },
  productInspection: {
    id: "engineering",
    name: "Product Inspection",
    Icon: ShieldCheck,
    tag: "Verification",
    description:
      "Structured component and finished-fixture inspection checking dimensional accuracy, finish and build readiness.",
    image: "/images/inspection.jpg",
    imageAlt: "Workshop equipment in the DSS tool room",
    caption: "DSS tool room",
  },
  packaging: {
    id: "packaging",
    name: "Packaging",
    Icon: Package,
    tag: "Dispatch",
    description:
      "After final inspection, fixtures and die-cast components are packed to protect their surfaces and assemblies during storage and transport.",
    image: "/images/industries/warehouse-aisle.webp",
    imageAlt: "Cartons stored on warehouse racks",
    caption: "Representative storage and dispatch photo",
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
  processes.specialPurposeMachines,
  processes.preTreatment,
  processes.researchAndDevelopment,
  processes.productInspection,
];
