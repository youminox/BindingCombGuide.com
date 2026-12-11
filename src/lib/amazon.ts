export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  clusterType: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceRange?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas / Global EN (US): amazon.com with tag=charlielingan-20
 * - Spain & Europe (ES): amazon.es with tag=charlielingan-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor is browsing from Spain/Europe or USA/Americas
 * based on browser timezone and language locale (matching viniloretro.com logic).
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }

    return "US";
  } catch {
    return "US";
  }
}

export const BINDING_CATALOG: Record<string, AmazonProductRecommendation> = {
  HEAVY_DUTY_COMB_MACHINE: {
    id: "heavy-duty-comb-machine",
    badge: "Top Office & Print-Shop Pick",
    title: "21-Hole Metal Comb Binding Machine with Adjustable Margin Depth & Disengageable Dies",
    subtitle:
      "Punches 20–25 sheets of 20 lb bond cleanly per pull and binds manuals up to 450 sheets (2-inch oval comb) with an all-metal cast base.",
    features: [
      "Adjustable 2.5 mm, 4.5 mm, and 6.5 mm backgauge margin depth prevents edge tear-out",
      "Full-width disengageable punch pins handle US Letter (19-ring), A4 (21-ring), and Half-Letter",
      "Dual-handle leverage separates punching and comb-opening for 50–100 book batch speed",
    ],
    clusterType: "plastic-comb-binding-machines",
    queryUS: "heavy duty metal comb binding machine 21 hole adjustable margin disengageable pins",
    queryES: "encuadernadora canutillo plastico metalica profesional margen regulable",
    ctaLabel: "Compare Heavy-Duty Comb Binders on Amazon",
    priceRange: "$119–$269",
  },
  PLASTIC_COMB_ASSORTMENT_100PK: {
    id: "plastic-comb-assortment-100pk",
    badge: "Best Recurring Consumable Pack",
    title: "19-Ring Plastic Binding Combs (100-Pack Box — 3/8\", 1/2\", 5/8\", 3/4\" & 1\" Sizes)",
    subtitle:
      "Rigid PVC 19-ring spines cut for 11-inch US Letter documents with smooth curl-back prongs that keep pages gliding freely.",
    features: [
      "Compatible with GBC CombBind, Fellowes Star/Pulsar, TruBind, and Rayson 19-ring openers",
      "High-memory PVC holds circular shape without warping across repeated page flips",
      "Bulk 100-pack carton cuts per-manual spine cost to $0.08–$0.22 per bound book",
    ],
    clusterType: "plastic-binding-combs-spines",
    queryUS: "19 ring plastic binding combs 100 pack GBC Fellowes compatible",
    queryES: "canutillos encuadernacion plastico 21 anillas caja 100 unidades",
    ctaLabel: "Check 100-Pack Binding Combs on Amazon",
    priceRange: "$12–$29",
  },
  CLEAR_LEATHERGRAIN_COVER_PACK: {
    id: "clear-leathergrain-cover-pack",
    badge: "Clean Proposal Presentation",
    title: "10-Mil Clear PVC Front Covers + 80 lb Leathergrain Back Covers (100-Set Combo)",
    subtitle:
      "Scratch-resistant optical front sheets paired with crisp textured black and navy report backs sized for clean 8.5×11 inch punch registration.",
    features: [
      "10-mil (0.25 mm) crystal clear PVC protects title pages without curling under office heat",
      "Unpunched square-corner sheets work cleanly on comb, Wire-O, and 4:1 spiral machines",
      "100-set combo pack drops finished front-and-back cover cost below $0.35 per copy",
    ],
    clusterType: "binding-covers-clear-leathergrain",
    queryUS: "10 mil clear binding covers and leathergrain back covers 100 pack 8.5x11",
    queryES: "portadas transparentes encuadernar pvc y tapas simil piel carton 100 unidades",
    ctaLabel: "View Clear & Leathergrain Covers on Amazon",
    priceRange: "$24–$42",
  },
  DIGITAL_SPINE_CALIPER_GAUGE: {
    id: "digital-spine-caliper-gauge",
    badge: "Zero-Mis-Size Tool",
    title: "Stainless Digital Thickness Caliper & Document Comb Sizing Gauge",
    subtitle:
      "Measure finished stacks with covers and Mylar tabs included in millimeters or fractional inches before opening a single box of combs.",
    features: [
      "Instant mm / inch / fraction readout verifies exact stack thickness plus +3 mm turn clearance",
      "Eliminates guessing on mixed-weight 24 lb, 28 lb, and 65 lb cover training packets",
      "Includes protective hard case for print-room counters and classroom prep benches",
    ],
    clusterType: "spine-sizing-page-turn-math",
    queryUS: "digital caliper millimeter inch fraction paper thickness gauge stainless",
    queryES: "calibre pie de rey digital milimetros pulgadas medidor grosor papel",
    ctaLabel: "Check Digital Spine Calipers on Amazon",
    priceRange: "$18–$35",
  },
  BATCH_100_BOOK_STARTER_BUNDLE: {
    id: "batch-100-book-starter-bundle",
    badge: "Best 50–100 Copy Run Value",
    title: "Office Comb Binding Machine + 100 Combs & 100 Clear/Black Cover Starter Kit",
    subtitle:
      "All-in-one batch production kit engineered for offices and teachers binding 25, 50, or 100 manuals in-house for under $0.60 per copy.",
    features: [
      "Includes desktop metal punch-and-bind unit plus starter 3/8\" and 1/2\" 19-ring combs",
      "Pays for itself within your very first 50-copy batch versus $5.25 retail copy-shop binding",
      "Compact desk footprint with pull-out confetti waste drawer and side edge guide",
    ],
    clusterType: "batch-binding-cost-print-shop",
    queryUS: "comb binding machine starter kit with 100 combs and binding covers",
    queryES: "kit encuadernadora canutillo plastico con espirales y portadas",
    ctaLabel: "Browse Machine + Supply Bundles on Amazon",
    priceRange: "$68–$149",
  },
  WIRE_O_TWIN_LOOP_BINDER: {
    id: "wire-o-twin-loop-binder",
    badge: "Executive Proposal Finish",
    title: "3:1 Pitch Twin-Loop Wire-O Binding Machine with Integrated Precision Wire Closer",
    subtitle:
      "Delivers clean 360-degree lay-flat metal twin-loop binding for architectural proposals, board decks, and upscale client handbooks.",
    features: [
      "Square or round 3:1 pitch holes (3 holes per inch) with calibrated micrometer wire closer",
      "Handles 1/4\" to 9/16\" double-loop metal spines (up to 120 sheets of 20 lb paper)",
      "Heavy cast-steel frame maintains crisp hole alignment across 100-copy corporate runs",
    ],
    clusterType: "wire-o-twin-loop-binding",
    queryUS: "3:1 pitch wire binding machine twin loop metal closer heavy duty",
    queryES: "encuadernadora wire-o doble anilla metalica paso 3:1 profesional",
    ctaLabel: "Compare Wire-O Machines on Amazon",
    priceRange: "$129–$285",
  },
  SPIRAL_COIL_ELECTRIC_BINDER: {
    id: "spiral-coil-electric-binder",
    badge: "Best 360° Workbook System",
    title: "4:1 Pitch Spiral Coil Binding Machine with Electric Roller Inserter & Crimper Pliers",
    subtitle:
      "Spins flexible PVC spiral coils through 44-hole Letter workbooks in seconds and crimps both ends cleanly for crush-proof mailability.",
    features: [
      "Built-in motorized friction roller slashes 50-copy coil insertion time by over 60%",
      "Includes hardened steel coil cut-and-crimp pliers for snag-free finished tips",
      "Supports 6 mm to 50 mm 4:1 coils (up to 440 sheets) with 360-degree fold-back",
    ],
    clusterType: "spiral-coil-binding-systems",
    queryUS: "4:1 spiral coil binding machine electric roller inserter crimper pliers",
    queryES: "encuadernadora espiral metalica paso 4:1 rodillo electrico alicates",
    ctaLabel: "See 4:1 Spiral Coil Binders on Amazon",
    priceRange: "$165–$340",
  },
  MULTI_SYSTEM_3IN1_BINDER: {
    id: "multi-system-3in1-binder",
    badge: "Versatile Print-Shop Station",
    title: "Multi-System Comb, Wire-O & ProClick Editable Spine Binding Workstation",
    subtitle:
      "Switch effortlessly between editable 19-ring combs, zip-open ProClick spines, and twin-loop wire proposals from a single bench footprint.",
    features: [
      "Quick-change alignment stops support editable SOP binders and executive presentations",
      "Compatible with 3:1 ProClick zip spines for instant mid-year page swaps without re-punching",
      "Reinforced steel handle and adjustable side guide keep covers flush with text blocks",
    ],
    clusterType: "thermal-cinch-multi-system-binders",
    queryUS: "ProClick binding machine editable spines thermal binder multi binding system",
    queryES: "encuadernadora termica y espiral multifuncion oficina profesional",
    ctaLabel: "Explore Multi-System Binders on Amazon",
    priceRange: "$95–$299",
  },
  TEACHER_CLASSROOM_WORKBOOK_KIT: {
    id: "teacher-classroom-workbook-kit",
    badge: "Teacher & Classroom Favorite",
    title: "Classroom Comb Binding Machine + Assorted Color 19-Ring Combs & Frosted Poly Covers",
    subtitle:
      "Color-code student math packets, music folders, and lab workbooks with tear-resistant poly covers and easy-reopen classroom combs.",
    features: [
      "Low-effort lever punches 12–15 sheets per pull for fast prep of 30-student class sets",
      "Assorted red, blue, green, white, and black combs organize subjects and grade levels",
      "Spill-resistant frosted poly covers survive full-semester backpack wear",
    ],
    clusterType: "manuals-proposals-teacher-workbooks",
    queryUS: "teacher comb binding machine colored plastic binding combs poly covers kit",
    queryES: "encuadernadora escolar canutillos colores tapas polipropileno cuadernos",
    ctaLabel: "Shop Classroom Binding Kits on Amazon",
    priceRange: "$55–$125",
  },
  STACK_CUTTER_MYLAR_TABS_KIT: {
    id: "stack-cutter-mylar-tabs-kit",
    badge: "Bindery Finishing Essential",
    title: "Heavy-Duty 12-Inch Guillotine Stack Paper Cutter + Pre-Punched 19-Hole Mylar Tabs",
    subtitle:
      "Square-trim bleed prints cleanly across 400-sheet stacks and index thick training manuals with reinforced 19-hole Mylar tab dividers.",
    features: [
      "Heavy clamp wheel locks stacks tightly so blade cuts square with zero top-sheet drift",
      "Pre-punched 19-hole laminated Mylar tabs drop straight onto plastic comb spines",
      "Includes hardened steel replacement blade support and safety latch lock",
    ],
    clusterType: "paper-punches-trimmers-accessories",
    queryUS: "heavy duty guillotine stack paper cutter 12 inch 19 hole mylar index tabs",
    queryES: "guillotina papel industrial resma 400 hojas separadores mylar encuadernar",
    ctaLabel: "Check Stack Cutters & Tabs on Amazon",
    priceRange: "$45–$169",
  },
};

const CLUSTER_DEFAULT_KEY: Record<string, keyof typeof BINDING_CATALOG> = {
  "plastic-comb-binding-machines": "HEAVY_DUTY_COMB_MACHINE",
  "plastic-binding-combs-spines": "PLASTIC_COMB_ASSORTMENT_100PK",
  "binding-covers-clear-leathergrain": "CLEAR_LEATHERGRAIN_COVER_PACK",
  "spine-sizing-page-turn-math": "DIGITAL_SPINE_CALIPER_GAUGE",
  "batch-binding-cost-print-shop": "BATCH_100_BOOK_STARTER_BUNDLE",
  "wire-o-twin-loop-binding": "WIRE_O_TWIN_LOOP_BINDER",
  "spiral-coil-binding-systems": "SPIRAL_COIL_ELECTRIC_BINDER",
  "thermal-cinch-multi-system-binders": "MULTI_SYSTEM_3IN1_BINDER",
  "manuals-proposals-teacher-workbooks": "TEACHER_CLASSROOM_WORKBOOK_KIT",
  "paper-punches-trimmers-accessories": "STACK_CUTTER_MYLAR_TABS_KIT",
};

export function getContextualProductForCluster(
  cluster: string,
  focus?: string
): AmazonProductRecommendation {
  const key = CLUSTER_DEFAULT_KEY[cluster] || "HEAVY_DUTY_COMB_MACHINE";
  const base = BINDING_CATALOG[key];
  if (!focus) return base;
  return {
    ...base,
    queryUS: `${focus} document binding`,
    queryES: base.queryES,
  };
}
