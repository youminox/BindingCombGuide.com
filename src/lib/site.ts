export const SITE_NAME = "BindingCombGuide";
export const SITE_DOMAIN = "BindingCombGuide.com";
export const SITE_URL = "https://bindingcombguide.com";
export const SITE_TAGLINE =
  "Binding Comb Size Calculator, Finished Spine Math & Batch Cost Planner";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const INFO_PER_HUB_PAGE = 45;
export const MAX_PROJECT_IMAGES = 20;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "plastic-comb-binding-machines",
    name: "Manual & Electric Plastic Comb Binding Machines",
    shortName: "Comb Machines",
    eyebrow: "19-Ring Letter · 21-Ring A4 · Heavy-Duty Punch",
    description:
      "Compare desktop, classroom, and commercial-duty plastic comb binding machines by sheet punch capacity, disengageable dies, adjustable margin depth, and electric foot-pedal speed.",
    transactionalTarget: 120,
    informationalTarget: 160,
    imageTarget: 2,
  },
  {
    id: "plastic-binding-combs-spines",
    name: "Plastic Binding Combs, Diameters & Ring Specs",
    shortName: "Binding Combs",
    eyebrow: "1/4\" to 2\" Oval · GBC, Fellowes & TruBind",
    description:
      "Exact 19-ring US Letter, 21-ring A4, 15-ring Half-Letter, and 24-ring Legal plastic comb spines sized from 6 mm to 51 mm oval capacities in 25-pack and 100-pack office cartons.",
    transactionalTarget: 120,
    informationalTarget: 210,
    imageTarget: 2,
  },
  {
    id: "binding-covers-clear-leathergrain",
    name: "Clear Front Covers & Leathergrain / Poly Backs",
    shortName: "Covers & Backs",
    eyebrow: "7–15 Mil Clear PVC · 80 lb Grain & Pressboard",
    description:
      "Match crystal-clear 7 mil, 10 mil, and 15 mil PVC/PET presentation fronts with 80 lb leathergrain, linen, frosted poly, and rigid 25 mil pressboard backs without jamming punch dies.",
    transactionalTarget: 110,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "spine-sizing-page-turn-math",
    name: "Spine Thickness Measurement & Page-Turn Clearance Math",
    shortName: "Spine & Turn Math",
    eyebrow: "+3 mm Clearance · Backgauge Depth · Caliper Tables",
    description:
      "Measure finished document stacks including front and back covers across 20 lb to 110 lb paper weights, calibrate punch margin depth, and eliminate stiff, catching pages.",
    transactionalTarget: 75,
    informationalTarget: 210,
    imageTarget: 2,
  },
  {
    id: "batch-binding-cost-print-shop",
    name: "Batch Binding Costs (25, 50 & 100 Runs) & Supply Bundles",
    shortName: "Batch Cost & ROI",
    eyebrow: "25 / 50 / 100 Copy Economics · Machine + Supply Kits",
    description:
      "Calculate exact per-book supply costs for 25, 50, 100, and 500-copy manual or proposal runs, compare in-house binding vs retail copy shops, and bundle machines with bulk consumables.",
    transactionalTarget: 90,
    informationalTarget: 175,
    imageTarget: 2,
  },
  {
    id: "wire-o-twin-loop-binding",
    name: "Wire-O Twin-Loop Binding Machines & 3:1 / 2:1 Spines",
    shortName: "Wire-O Twin-Loop",
    eyebrow: "3:1 & 2:1 Pitch · Metal Double-Loop Proposals",
    description:
      "Side-by-side comparisons of 3:1 and 2:1 pitch twin-loop wire punches, wire closers, metal spines from 1/4\" to 1-1/4\", and when executive proposals justify Wire-O over plastic combs.",
    transactionalTarget: 105,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "spiral-coil-binding-systems",
    name: "4:1 Spiral Coil Binding Machines, Rollers & Coils",
    shortName: "4:1 Spiral Coils",
    eyebrow: "360° Lay-Flat · Electric Inserters & Crimpers",
    description:
      "Evaluate 4:1 pitch plastic spiral coil binders, motorized roller inserters, cut-and-crimp pliers, and crush-resistant coils built for durable 360-degree lay-flat workbooks and cookbooks.",
    transactionalTarget: 100,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "thermal-cinch-multi-system-binders",
    name: "3-in-1 Multi-Binders, Editable Zip Spines & Thermal Systems",
    shortName: "Multi & Thermal",
    eyebrow: "Comb + Wire + Coil · ProClick & Thermal Covers",
    description:
      "Compare modular 3-in-1 binding workstations, re-editable zip-tool ProClick spines for living SOP binders, and glue-activated thermal machines for book-style corporate reports.",
    transactionalTarget: 95,
    informationalTarget: 110,
    imageTarget: 2,
  },
  {
    id: "manuals-proposals-teacher-workbooks",
    name: "Manuals, Client Proposals & Teacher Workbook Setups",
    shortName: "By Document Type",
    eyebrow: "SOP Manuals · RFP Bids · Classroom Workbooks",
    description:
      "Application-specific equipment and consumable blueprints for training manuals, architectural proposals, teacher curriculum packets, homeschool notebooks, legal briefs, and sheet music.",
    transactionalTarget: 95,
    informationalTarget: 110,
    imageTarget: 2,
  },
  {
    id: "paper-punches-trimmers-accessories",
    name: "Stack Paper Cutters, Mylar Tabs & Punch Maintenance",
    shortName: "Cutters & Tabs",
    eyebrow: "Guillotine Cutters · 19-Hole Tabs · Die Care",
    description:
      "Heavy-duty stack trimmers, pre-punched 19-hole Mylar index tab dividers, corner rounders, chip-tray upkeep, punch pin lubrication, and troubleshooting torn holes or jammed dies.",
    transactionalTarget: 90,
    informationalTarget: 105,
    imageTarget: 2,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
