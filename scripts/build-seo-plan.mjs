#!/usr/bin/env node
/**
 * Deterministic 2,500-URL Semantic SEO Plan Builder for BindingCombGuide.com
 * - Exact counts: 1,000 transactional + 1,500 informational = 2,500 URLs
 * - Strict image cap: EXACTLY 20 flagship transactional articles (2 per cluster) have requiresImage: true
 * - Remaining 980 transactional + 1,500 informational have requiresImage: false & uniqueVisualBrief: null
 * - Zero duplicate slugs/keywords/titles/metaDescriptions, zero SERP token-bag overlap, 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const PLAN_PATH = path.join(DATA_DIR, "seo-plan.json");
fs.mkdirSync(DATA_DIR, { recursive: true });

// 20 Flagship Transactional Articles (2 per cluster) — ONLY items with requiresImage: true
const FLAGSHIP_IMAGE_ITEMS = [
  // Cluster 1: plastic-comb-binding-machines
  {
    cluster: "plastic-comb-binding-machines",
    slug: "best-heavy-duty-comb-binding-machines-small-print-shops",
    primaryKeyword: "best heavy duty comb binding machines for small print shops",
    title: "Best Heavy-Duty Comb Binding Machines for Small Print Shops",
    metaDescription: "Compare cast-metal 21-hole comb binding machines rated for 20 to 25 sheet punch capacity, disengageable dies, and daily print-shop manual runs.",
    amazonProductFocus: "Heavy-Duty All-Metal 21-Hole Plastic Comb Binding Machines",
    uniqueVisualBrief: "Heavy cast-metal dual-handle manual comb binding machine resting on a bright boutique print-shop workbench beside freshly punched white manual stacks",
    secondaryKeywords: ["heavy duty metal comb binder", "25 sheet punch comb binding machine", "print shop manual comb binder", "disengageable die comb punch"],
  },
  {
    cluster: "plastic-comb-binding-machines",
    slug: "best-electric-comb-binding-machines-high-volume-offices",
    primaryKeyword: "best electric comb binding machines for high volume offices",
    title: "Best Electric Comb Binding Machines for High-Volume Offices",
    metaDescription: "Review foot-pedal and push-button electric comb punches built to bind 50 to 500 office reports weekly without wrist fatigue or die jams.",
    amazonProductFocus: "Electric Foot-Pedal Plastic Comb Punch & Binding Machines",
    uniqueVisualBrief: "Modern electric plastic comb binding machine with stainless punch throat and foot pedal on a sleek corporate copy-room counter beside neat proposals",
    secondaryKeywords: ["electric comb binding machine foot pedal", "high volume office comb punch", "motorized 19 ring binder", "commercial electric comb binder"],
  },
  // Cluster 2: plastic-binding-combs-spines
  {
    cluster: "plastic-binding-combs-spines",
    slug: "best-19-ring-plastic-binding-comb-assortment-packs",
    primaryKeyword: "best 19 ring plastic binding comb assortment packs",
    title: "Best 19-Ring Plastic Binding Comb Assortment Packs for Offices",
    metaDescription: "Compare bulk 100-pack and multi-diameter 19-ring plastic binding comb assortments in black, navy, and white for US Letter reports and manuals.",
    amazonProductFocus: "19-Ring US Letter Plastic Binding Comb 100-Pack Assortments",
    uniqueVisualBrief: "Neatly organized office storage trays displaying black, navy blue, and crisp white 19-ring plastic binding combs arranged from slim 3/8-inch to 1-inch diameters",
    secondaryKeywords: ["19 ring binding comb assortment", "bulk 100 pack plastic combs", "gbc fellowes compatible 19 ring spines", "office letter binding combs"],
  },
  {
    cluster: "plastic-binding-combs-spines",
    slug: "best-large-diameter-oval-binding-combs-thick-manuals",
    primaryKeyword: "best large diameter oval binding combs for thick manuals",
    title: "Best Large-Diameter Oval Binding Combs for Thick Manuals",
    metaDescription: "Evaluate 1-1/2 inch, 1-3/4 inch, and 2 inch rigid oval plastic combs engineered to hold 300 to 450 sheet operations manuals without bowing.",
    amazonProductFocus: "1.5-Inch to 2-Inch Heavy Oval Plastic Binding Combs",
    uniqueVisualBrief: "Thick 400-page industrial operations manuals bound with sturdy black 2-inch oval plastic combs stacked neatly on a bright birch drafting table",
    secondaryKeywords: ["2 inch oval binding combs", "1.5 inch plastic comb spines", "450 sheet comb binding spines", "thick manual oval combs"],
  },
  // Cluster 3: binding-covers-clear-leathergrain
  {
    cluster: "binding-covers-clear-leathergrain",
    slug: "best-10-mil-clear-pvc-front-binding-covers",
    primaryKeyword: "best 10 mil clear pvc front binding covers",
    title: "Best 10-Mil Clear PVC Front Binding Covers for Proposals",
    metaDescription: "Compare optical clarity, scratch resistance, and curl-free flatness across 10-mil crystal-clear PVC and PET front covers in 100-pack boxes.",
    amazonProductFocus: "10-Mil Crystal Clear PVC Front Binding Presentation Covers",
    uniqueVisualBrief: "Fanned stack of crystal-clear glossy 10-mil PVC presentation front covers resting over clean architectural color charts on a sunlit studio desk",
    secondaryKeywords: ["10 mil clear binding covers 100 pack", "pvc vs pet transparent report covers", "scratch resistant front binding sheets", "unpunched clear letter binding covers"],
  },
  {
    cluster: "binding-covers-clear-leathergrain",
    slug: "best-leathergrain-and-linen-back-binding-covers",
    primaryKeyword: "best leathergrain and linen back binding covers",
    title: "Best Leathergrain & Linen Back Binding Covers for Reports",
    metaDescription: "Review rigid 80 lb leathergrain, woven linen, and heavy poly back covers that keep comb-bound proposals flat and protected in briefcases.",
    amazonProductFocus: "80 lb Leathergrain & Linen Textured Binding Back Covers",
    uniqueVisualBrief: "Fanned array of textured black, navy, charcoal, and burgundy leathergrain and woven linen report back covers arranged symmetrically on a warm oak tabletop",
    secondaryKeywords: ["leathergrain binding back covers 100 pack", "linen texture report backs", "80 lb cardstock binding covers", "rigid back covers for proposals"],
  },
  // Cluster 4: spine-sizing-page-turn-math
  {
    cluster: "spine-sizing-page-turn-math",
    slug: "best-document-thickness-calipers-and-comb-sizing-gauges",
    primaryKeyword: "best document thickness calipers and comb sizing gauges",
    title: "Best Document Thickness Calipers & Comb Sizing Gauges",
    metaDescription: "Compare stainless digital calipers and slotted print-room thickness gauges that measure finished stacks with covers included in seconds.",
    amazonProductFocus: "Stainless Digital Calipers & Document Spine Sizing Gauges",
    uniqueVisualBrief: "Stainless steel digital thickness caliper measuring the exact spine stack of a white paper manual with clear front and dark back cover on a cutting mat",
    secondaryKeywords: ["digital paper thickness caliper", "binding comb size measuring gauge", "finished document spine thickness tool", "mm to inch comb sizing ruler"],
  },
  {
    cluster: "spine-sizing-page-turn-math",
    slug: "best-adjustable-margin-comb-binders-thick-spines",
    primaryKeyword: "best adjustable margin comb binders for thick spines",
    title: "Best Adjustable-Margin Comb Binders for Smooth Page Turning",
    metaDescription: "Top comb machines with 2.5 mm to 6.0 mm adjustable backgauge depth controls that prevent torn holes on thick manuals and stiff turning on slim packets.",
    amazonProductFocus: "Adjustable Backgauge Margin Depth Comb Binding Machines",
    uniqueVisualBrief: "Close-up workshop perspective of a metal binding punch backgauge knob and cleanly punched rectangular 19-hole sheet stack ready for comb loading",
    secondaryKeywords: ["adjustable margin depth comb binder", "backgauge punch control binding machine", "prevent stiff comb bound pages", "deep margin comb punch for thick books"],
  },
  // Cluster 5: batch-binding-cost-print-shop
  {
    cluster: "batch-binding-cost-print-shop",
    slug: "best-100-book-comb-binding-machine-and-supply-bundles",
    primaryKeyword: "best 100 book comb binding machine and supply bundles",
    title: "Best 100-Book Comb Binding Machine & Supply Bundles",
    metaDescription: "Compare turnkey office binding machine bundles paired with 100-pack combs and covers that drop per-book costs below $0.60 on 100-copy runs.",
    amazonProductFocus: "Comb Binding Machine + 100-Pack Comb & Cover Starter Bundles",
    uniqueVisualBrief: "Complete print-room batch setup showing a metal comb binder flanked by neatly stacked boxes of 100 combs, clear cover packs, and finished bound proposals",
    secondaryKeywords: ["comb binding machine starter bundle", "100 book binding supply kit", "office batch binding machine combo", "bulk comb and cover starter pack"],
  },
  {
    cluster: "batch-binding-cost-print-shop",
    slug: "best-bulk-comb-and-cover-kits-50-copy-training-runs",
    primaryKeyword: "best bulk comb and cover kits for 50 copy training runs",
    title: "Best Bulk Comb & Cover Kits for 50-Copy Training Manual Runs",
    metaDescription: "Value-tested 50-copy and 100-copy bulk comb, clear PVC front, and leathergrain back bundles engineered for corporate workshops and seminars.",
    amazonProductFocus: "Bulk 50-Copy & 100-Copy Comb and Cover Consumable Kits",
    uniqueVisualBrief: "Production table holding neat rows of fifty uniformly comb-bound corporate training manuals with crystal clear fronts and charcoal backs ready for dispatch",
    secondaryKeywords: ["50 copy training manual binding supplies", "bulk comb and cover combo pack", "seminar workbook binding consumables", "cost effective bulk report binding"],
  },
  // Cluster 6: wire-o-twin-loop-binding
  {
    cluster: "wire-o-twin-loop-binding",
    slug: "best-3-to-1-pitch-wire-o-binding-machines-client-proposals",
    primaryKeyword: "best 3 to 1 pitch wire o binding machines for client proposals",
    title: "Best 3:1 Pitch Wire-O Binding Machines for Client Proposals",
    metaDescription: "Compare 3:1 twin-loop metal wire punches and integrated closers built for 360-degree lay-flat executive proposals, portfolios, and board decks.",
    amazonProductFocus: "3:1 Pitch Twin-Loop Wire-O Punch & Closer Machines",
    uniqueVisualBrief: "Precision twin-loop metal wire binding machine beside an open 360-degree lay-flat architectural client proposal bound with matte black double-loop wire",
    secondaryKeywords: ["3:1 pitch wire binding machine", "twin loop wire-o binder for proposals", "metal double loop closer punch", "wire-o vs plastic comb binder"],
  },
  {
    cluster: "wire-o-twin-loop-binding",
    slug: "best-twin-loop-wire-binding-spines-executive-reports",
    primaryKeyword: "best twin loop wire binding spines for executive reports",
    title: "Best Twin-Loop Wire Binding Spines for Executive Reports",
    metaDescription: "Review 3:1 and 2:1 pitch double-loop steel binding wires in black, silver, and brass across 1/4-inch to 1-1/4-inch spine capacities.",
    amazonProductFocus: "3:1 & 2:1 Pitch Metal Twin-Loop Wire-O Binding Spines",
    uniqueVisualBrief: "Metallic silver, matte black, and brushed bronze twin-loop wire binding spines arranged cleanly on a slate studio table beside crisp cotton presentation sheets",
    secondaryKeywords: ["twin loop binding wire 100 pack", "3:1 vs 2:1 double loop wire spines", "executive metal wire binding combs", "32 loop letter wire-o spines"],
  },
  // Cluster 7: spiral-coil-binding-systems
  {
    cluster: "spiral-coil-binding-systems",
    slug: "best-electric-roller-spiral-coil-binding-machines",
    primaryKeyword: "best electric roller spiral coil binding machines",
    title: "Best Electric-Roller 4:1 Spiral Coil Binding Machines",
    metaDescription: "Hands-on comparison of 4:1 pitch spiral coil punches with motorized friction rollers that speed up 50 to 200 workbook binding runs.",
    amazonProductFocus: "4:1 Pitch Spiral Coil Binding Machines with Electric Inserter",
    uniqueVisualBrief: "Commercial 4:1 spiral coil binding machine with built-in spinning roller inserter and hardened steel coil crimping pliers on a bright print-shop bench",
    secondaryKeywords: ["electric coil inserter binding machine", "4:1 pitch spiral coil binder", "motorized roller spiral punch", "coil crimper pliers binding kit"],
  },
  {
    cluster: "spiral-coil-binding-systems",
    slug: "best-4-to-1-plastic-spiral-binding-coils-workbooks",
    primaryKeyword: "best 4 to 1 plastic spiral binding coils for workbooks",
    title: "Best 4:1 Plastic Spiral Binding Coils for Flat-Lay Workbooks",
    metaDescription: "Compare crush-resistant 4:1 pitch PVC spiral coils from 6 mm to 50 mm built for 360-degree fold-back classroom workbooks and cookbooks.",
    amazonProductFocus: "4:1 Pitch 12-Inch Plastic Spiral Binding Coils 100-Pack",
    uniqueVisualBrief: "Colorful and matte black 4:1 plastic spiral coils lined cleanly beside a flat-opening spiral workbook resting open 360 degrees on a light maple desk",
    secondaryKeywords: ["4:1 pitch plastic spiral coils 100 pack", "crush resistant workbook coils", "12 inch letter spiral binding coils", "colored spiral coils for classrooms"],
  },
  // Cluster 8: thermal-cinch-multi-system-binders
  {
    cluster: "thermal-cinch-multi-system-binders",
    slug: "best-3-in-1-comb-wire-and-coil-multi-binding-machines",
    primaryKeyword: "best 3 in 1 comb wire and coil multi binding machines",
    title: "Best 3-in-1 Comb, Wire-O & Coil Multi-Binding Machines",
    metaDescription: "Evaluate versatile multi-system binding machines and modular punch stations designed for print rooms switching between comb, wire, and coil jobs.",
    amazonProductFocus: "Multi-System Modular Comb, Wire-O & Coil Binding Machines",
    uniqueVisualBrief: "Modular commercial multi-system binding workstation flanked by three finished sample books showing plastic comb, twin-loop wire, and spiral coil spines",
    secondaryKeywords: ["3 in 1 comb wire coil binder", "multi system office binding machine", "interchangeable die punch binder", "versatile small print shop binder"],
  },
  {
    cluster: "thermal-cinch-multi-system-binders",
    slug: "best-zip-editable-spines-and-proclick-compatible-binders",
    primaryKeyword: "best zip editable spines and proclick compatible binders",
    title: "Best Zip-Editable Spines & ProClick-Compatible Binders",
    metaDescription: "Compare 3:1 pitch zip-open editable binding spines and compatible desktop punches that let teams swap updated manual pages in seconds.",
    amazonProductFocus: "ProClick-Compatible 3:1 Editable Zip Binding Spines & Punches",
    uniqueVisualBrief: "Close editorial view of a sleek black 3:1 editable zip spine opened neatly with a zipper tool to insert fresh presentation pages on a clean glass desk",
    secondaryKeywords: ["proclick compatible editable spines", "zip open binding combs 3:1 pitch", "reopenable manual binding spines", "editable presentation binding machine"],
  },
  // Cluster 9: manuals-proposals-teacher-workbooks
  {
    cluster: "manuals-proposals-teacher-workbooks",
    slug: "best-comb-binding-machines-for-teachers-and-classrooms",
    primaryKeyword: "best comb binding machines for teachers and classrooms",
    title: "Best Comb Binding Machines for Teachers & Classrooms",
    metaDescription: "Compare lightweight, jam-resistant comb binders and color-coded comb packs tailored for 30-student classroom packets, phonics books, and homeschooling.",
    amazonProductFocus: "Teacher & Classroom Comb Binding Machines + Colored Comb Kits",
    uniqueVisualBrief: "Sunlit classroom prep table featuring a compact comb binding machine beside neatly bound student workbooks with bright frosted poly covers and color-coded spines",
    secondaryKeywords: ["best binding machine for teachers", "classroom workbook comb binder", "homeschool curriculum binding machine", "easy pull comb punch for schools"],
  },
  {
    cluster: "manuals-proposals-teacher-workbooks",
    slug: "best-legal-size-and-landscape-comb-binding-machines",
    primaryKeyword: "best legal size and landscape comb binding machines",
    title: "Best Legal-Size & Landscape Comb Binding Machines",
    metaDescription: "Review open-throat comb binders with disengageable dies built for 14-inch Legal exhibits, 11x17 tabloid blueprints, and wide landscape proposals.",
    amazonProductFocus: "Open-Throat Legal & Landscape Comb Binding Machines",
    uniqueVisualBrief: "Open-throat metal comb binding machine punching wide landscape architectural proposal sheets with crisp edge registration on an engineering studio counter",
    secondaryKeywords: ["open throat legal size comb binder", "landscape 11x17 binding machine", "24 ring legal comb punch", "architectural proposal comb binder"],
  },
  // Cluster 10: paper-punches-trimmers-accessories
  {
    cluster: "paper-punches-trimmers-accessories",
    slug: "best-heavy-duty-stack-paper-cutters-print-bindery",
    primaryKeyword: "best heavy duty stack paper cutters for print bindery",
    title: "Best Heavy-Duty Stack Paper Cutters for Print Bindery",
    metaDescription: "Compare 400-sheet manual guillotine stack cutters with precision backstops and clamping wheels for square-trimming full-bleed manuals before punching.",
    amazonProductFocus: "Heavy-Duty 12-Inch & 17-Inch Guillotine Stack Paper Cutters",
    uniqueVisualBrief: "Heavy steel guillotine stack paper cutter with precision clamping wheel trimming a thick stack of freshly printed white booklet sheets on a clean bindery table",
    secondaryKeywords: ["heavy duty 400 sheet stack cutter", "guillotine paper trimmer for manuals", "bindery square cut paper trimmer", "full bleed booklet paper cutter"],
  },
  {
    cluster: "paper-punches-trimmers-accessories",
    slug: "best-pre-punched-19-hole-mylar-index-tab-dividers",
    primaryKeyword: "best pre punched 19 hole mylar index tab dividers",
    title: "Best Pre-Punched 19-Hole Mylar Index Tab Dividers",
    metaDescription: "Review laminated Mylar 5-tab, 8-tab, and 10-tab divider sets pre-punched for 19-ring plastic combs so thick training manuals stay organized.",
    amazonProductFocus: "Pre-Punched 19-Hole Reinforced Mylar Index Tab Dividers",
    uniqueVisualBrief: "Open comb-bound training manual displaying crisp multi-colored laminated Mylar index tab dividers aligned cleanly along the right edge on an office conference table",
    secondaryKeywords: ["19 hole pre punched index tabs", "mylar tab dividers for comb binding", "training manual section dividers", "5 tab 8 tab comb bound dividers"],
  },
];

// Helpers for clean deterministic generation without SERP overlap
function slugify(str) {
  return str
    .toLowerCase()
    .replace(/["']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeBag(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !["a", "an", "the", "for", "of", "to", "in", "on", "with", "and", "or"].includes(w))
    .sort()
    .join("|");
}

function clampMeta(text) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 155) return clean;
  return clean.slice(0, 152).replace(/\s+\S*$/, "") + ".";
}

function clampTitle(text) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 78) return clean;
  return clean.slice(0, 75).replace(/\s+\S*$/, "");
}

const usedSlugs = new Set();
const usedKws = new Set();
const usedBags = new Set();
const usedTitles = new Set();
const usedDescs = new Set();

const plan = [];

function addItem(raw) {
  const slug = slugify(raw.slug);
  const kw = raw.primaryKeyword.toLowerCase().replace(/\s+/g, " ").trim();
  const bag = `${raw.type}::${normalizeBag(kw)}`;
  const title = clampTitle(raw.title);
  const metaDescription = clampMeta(raw.metaDescription);

  if (usedSlugs.has(slug) || usedKws.has(kw) || usedBags.has(bag) || usedTitles.has(title) || usedDescs.has(metaDescription)) {
    return false;
  }
  usedSlugs.add(slug);
  usedKws.add(kw);
  usedBags.add(bag);
  usedTitles.add(title);
  usedDescs.add(metaDescription);

  plan.push({
    id: `bcg-${String(plan.length + 1).padStart(4, "0")}`,
    type: raw.type,
    cluster: raw.cluster,
    slug,
    primaryKeyword: kw,
    secondaryKeywords: raw.secondaryKeywords,
    searchIntentSummary: raw.searchIntentSummary,
    title,
    metaDescription,
    relatedClusterSlugs: [],
    amazonProductFocus: raw.amazonProductFocus,
    minWords: raw.type === "transactional" ? 1100 : 850,
    targetWords: raw.type === "transactional" ? "1200-1800" : "900-1300",
    requiresImage: Boolean(raw.requiresImage),
    uniqueVisualBrief: raw.requiresImage ? raw.uniqueVisualBrief : null,
    status: "pending",
  });
  return true;
}

// 1. Seed the EXACT 20 flagship transactional items with requiresImage: true
for (const f of FLAGSHIP_IMAGE_ITEMS) {
  const ok = addItem({
    ...f,
    type: "transactional",
    searchIntentSummary: `Commercial buyer comparison and specification review for ${f.primaryKeyword}.`,
    requiresImage: true,
  });
  if (!ok) throw new Error(`Failed to add flagship item: ${f.slug}`);
}

const TARGETS = {
  "plastic-comb-binding-machines": { trans: 120, info: 160 },
  "plastic-binding-combs-spines": { trans: 120, info: 210 },
  "binding-covers-clear-leathergrain": { trans: 110, info: 150 },
  "spine-sizing-page-turn-math": { trans: 75, info: 210 },
  "batch-binding-cost-print-shop": { trans: 90, info: 175 },
  "wire-o-twin-loop-binding": { trans: 105, info: 135 },
  "spiral-coil-binding-systems": { trans: 100, info: 135 },
  "thermal-cinch-multi-system-binders": { trans: 95, info: 110 },
  "manuals-proposals-teacher-workbooks": { trans: 95, info: 110 },
  "paper-punches-trimmers-accessories": { trans: 90, info: 105 },
};

function countCluster(cluster, type) {
  return plan.filter((i) => i.cluster === cluster && i.type === type).length;
}

function fillFromCandidates(cluster, type, candidates) {
  const goal = TARGETS[cluster][type === "transactional" ? "trans" : "info"];
  for (const c of candidates) {
    if (countCluster(cluster, type) >= goal) break;
    addItem({
      ...c,
      cluster,
      type,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
  const actual = countCluster(cluster, type);
  if (actual !== goal) {
    throw new Error(`Cluster ${cluster} (${type}) reached ${actual}, expected ${goal}`);
  }
}

// ---------- TRANSACTIONAL CANDIDATE GENERATORS (980 remaining, requiresImage: false) ----------

// Cluster 1: plastic-comb-binding-machines (need 118 more)
{
  const c1 = [];
  const duties = [
    ["10-sheet light office", "10-sheet desktop", "light daily reports"],
    ["12-sheet home office", "12-sheet manual", "freelance consultants"],
    ["15-sheet small team", "15-sheet lever", "accounting offices"],
    ["18-sheet mid-volume", "18-sheet steel", "training departments"],
    ["20-sheet commercial", "20-sheet heavy duty", "copy centers"],
    ["22-sheet high-output", "22-sheet cast iron", "school districts"],
    ["25-sheet production", "25-sheet bindery", "regional print shops"],
    ["30-sheet electric", "30-sheet motorized", "corporate reprographics"],
  ];
  const budgets = [
    ["under-75", "under $75", "budget entry tier"],
    ["under-125", "under $125", "value office tier"],
    ["under-200", "under $200", "mid-range metal tier"],
    ["under-350", "under $350", "commercial duty tier"],
    ["under-600", "under $600", "electric production tier"],
  ];
  const environments = [
    ["accounting-firms", "Accounting Firms", "tax return packets"],
    ["law-offices", "Law Offices", "litigation exhibits"],
    ["real-estate-brokerages", "Real Estate Brokerages", "listing presentations"],
    ["church-offices", "Church Offices", "choir books and bulletins"],
    ["medical-clinics", "Medical Clinics", "compliance SOP manuals"],
    ["engineering-firms", "Engineering Firms", "field inspection binders"],
    ["nonprofit-teams", "Nonprofit Teams", "grant proposals"],
    ["university-departments", "University Departments", "course syllabus packets"],
    ["architecture-studios", "Architecture Studios", "project submittals"],
    ["construction-contractors", "Construction Contractors", "safety OSHA manuals"],
    ["hr-onboarding-teams", "HR Onboarding Teams", "employee handbooks"],
    ["franchises", "Franchise Operators", "operations playbooks"],
  ];
  const machineModels = [
    ["gbc-combbind-c110", "GBC CombBind C110"],
    ["gbc-combbind-c200", "GBC CombBind C200"],
    ["gbc-combbind-c210e", "GBC CombBind C210E"],
    ["gbc-combbind-c366", "GBC CombBind C366"],
    ["fellowes-star-150", "Fellowes Star+ 150"],
    ["fellowes-pulsar-300", "Fellowes Pulsar+ 300"],
    ["fellowes-pulsar-e-300", "Fellowes Pulsar-E 300"],
    ["fellowes-quasar-500", "Fellowes Quasar+ 500"],
    ["fellowes-galaxy-500", "Fellowes Galaxy 500"],
    ["fellowes-galaxy-e-500", "Fellowes Galaxy-E 500"],
    ["trubind-tb-s20a", "TruBind TB-S20A"],
    ["trubind-tb-s25a", "TruBind TB-S25A"],
    ["rayson-sd-1201", "Rayson SD-1201"],
    ["rayson-sd-1501a21", "Rayson SD-1501A21"],
    ["akiles-combmac-ex", "Akiles CombMac-EX"],
    ["akiles-combmac-24e", "Akiles CombMac-24E"],
  ];

  // Duty x Budget combos
  for (const [dSlug, dLabel, dUse] of duties) {
    for (const [bSlug, bLabel, bDesc] of budgets) {
      c1.push({
        slug: `best-${dSlug}-comb-binding-machines-${bSlug}`,
        primaryKeyword: `best ${dLabel} comb binding machines ${bLabel}`,
        title: `Best ${dLabel} Comb Binding Machines ${bLabel}`,
        metaDescription: `Compare ${dLabel} plastic comb binding machines ${bLabel} for ${dUse}, verifying punch die steel, margin stops, and spine capacity.`,
        searchIntentSummary: `Commercial comparison of ${dLabel} comb binding machines priced ${bLabel}.`,
        amazonProductFocus: `${dLabel} comb binding machine ${bLabel}`,
        secondaryKeywords: [`${dLabel} comb binder`, `comb binder ${bLabel}`, `${bDesc} comb punch`, `19 ring comb machine ${bLabel}`],
      });
    }
  }
  // Environment specific
  for (const [eSlug, eName, eDoc] of environments) {
    c1.push({
      slug: `best-comb-binding-machines-for-${eSlug}`,
      primaryKeyword: `best comb binding machines for ${eName.toLowerCase()}`,
      title: `Best Comb Binding Machines for ${eName}`,
      metaDescription: `Top manual and electric plastic comb binders suited for ${eName.toLowerCase()} producing ${eDoc}, comparing punch speed and bulk comb compatibility.`,
      searchIntentSummary: `Buyer guide for comb binding machines tailored to ${eName.toLowerCase()}.`,
      amazonProductFocus: `Plastic comb binding machine for ${eName}`,
      secondaryKeywords: [`${eName.toLowerCase()} comb binder`, `binding ${eDoc}`, `office comb punch machine`, `19 ring binder for ${eName.toLowerCase()}`],
    });
  }
  // Direct Model Reviews
  for (const [mSlug, mName] of machineModels) {
    c1.push({
      slug: `${mSlug}-comb-binding-machine-review`,
      primaryKeyword: `${mName.toLowerCase()} comb binding machine review`,
      title: `${mName} Comb Binding Machine Review & Real Specs`,
      metaDescription: `Independent review of the ${mName} covering true 20 lb and 24 lb punch capacity, comb opener alignment, margin depth, and long-term durability.`,
      searchIntentSummary: `Product review and hands-on spec evaluation of the ${mName}.`,
      amazonProductFocus: `${mName} comb binding machine`,
      secondaryKeywords: [`${mName.toLowerCase()} specs`, `${mName.toLowerCase()} sheet capacity`, `${mName.toLowerCase()} pros and cons`, `is ${mName.toLowerCase()} worth it`],
    });
  }
  // Direct Head-to-Head Comparisons
  for (let i = 0; i < machineModels.length; i++) {
    for (let j = i + 1; j < machineModels.length; j++) {
      const [s1, n1] = machineModels[i];
      const [s2, n2] = machineModels[j];
      c1.push({
        slug: `${s1}-vs-${s2}-comb-binder-comparison`,
        primaryKeyword: `${n1.toLowerCase()} vs ${n2.toLowerCase()} comb binder`,
        title: `${n1} vs ${n2}: Which Comb Binder Wins?`,
        metaDescription: `Head-to-head comparison of ${n1} vs ${n2} comparing real punch thickness, disengageable pins, backgauge controls, and batch binding speed.`,
        searchIntentSummary: `Direct model comparison between ${n1} and ${n2}.`,
        amazonProductFocus: `${n1} vs ${n2} comb binding machine`,
        secondaryKeywords: [`${n1.toLowerCase()} vs ${n2.toLowerCase()}`, `compare ${n1.toLowerCase()} and ${n2.toLowerCase()}`, `comb machine showdown`, `which comb binder is better`],
      });
    }
  }
  fillFromCandidates("plastic-comb-binding-machines", "transactional", c1);
}

// Cluster 2: plastic-binding-combs-spines (need 118 more)
{
  const c2 = [];
  const diameters = [
    ["quarter-inch-6mm", '1/4" (6 mm)', "20 sheets"],
    ["5-16-inch-8mm", '5/16" (8 mm)', "40 sheets"],
    ["3-8-inch-10mm", '3/8" (10 mm)', "55 sheets"],
    ["1-2-inch-12mm", '1/2" (12 mm)', "90 sheets"],
    ["9-16-inch-14mm", '9/16" (14 mm)', "105 sheets"],
    ["5-8-inch-16mm", '5/8" (16 mm)', "125 sheets"],
    ["3-4-inch-19mm", '3/4" (19 mm)', "150 sheets"],
    ["7-8-inch-22mm", '7/8" (22 mm)', "180 sheets"],
    ["1-inch-25mm", '1" (25 mm)', "210 sheets"],
    ["1-1-8-inch-28mm", '1-1/8" (28 mm)', "240 sheets"],
    ["1-1-4-inch-32mm", '1-1/4" (32 mm)', "275 sheets"],
    ["1-1-2-inch-38mm", '1-1/2" (38 mm)', "340 sheets"],
    ["1-3-4-inch-45mm", '1-3/4" (45 mm)', "400 sheets"],
    ["2-inch-51mm", '2" (51 mm)', "450 sheets"],
  ];
  const variants = [
    ["black-100-pack", "Black 100-Pack", "19-ring US Letter"],
    ["white-100-pack", "White 100-Pack", "19-ring clean presentation"],
    ["navy-blue-100-pack", "Navy Blue 100-Pack", "executive corporate reports"],
    ["assorted-colors-pack", "Assorted Colors", "color-coded classrooms"],
    ["21-ring-a4-pack", "21-Ring A4 Pack", "ISO A4 metric documents"],
    ["15-ring-half-letter", "15-Ring Half-Letter", "digest 5.5x8.5 booklets"],
    ["24-ring-legal-14-inch", "24-Ring Legal 14-Inch", "legal exhibits and spreadsheets"],
    ["25-pack-small-office", "25-Pack Small Office", "short-run quarterly proposals"],
    ["gbc-combbind-review", "GBC CombBind Series", "OEM rigid PVC spines"],
    ["fellowes-plastic-combs", "Fellowes Plastic Combs", "consistent prong curl memory"],
  ];
  for (const [dSlug, dName, cap] of diameters) {
    for (const [vSlug, vName, vNote] of variants) {
      c2.push({
        slug: `best-${dSlug}-plastic-binding-combs-${vSlug}`,
        primaryKeyword: `best ${dName.toLowerCase()} plastic binding combs ${vName.toLowerCase()}`,
        title: `Best ${dName} Plastic Binding Combs (${vName})`,
        metaDescription: `Compare ${dName} plastic binding combs (${vName}) rated for up to ${cap} plus covers, checking ${vNote} fit and bulk per-spine cost.`,
        searchIntentSummary: `Commercial buyer guide for ${dName} plastic binding combs in ${vName}.`,
        amazonProductFocus: `${dName} plastic binding combs ${vName}`,
        secondaryKeywords: [`${dName.toLowerCase()} binding spines`, `${vName.toLowerCase()} plastic combs`, `combs for ${cap}`, `pvc comb spine pack`],
      });
    }
  }
  fillFromCandidates("plastic-binding-combs-spines", "transactional", c2);
}

// Cluster 3: binding-covers-clear-leathergrain (need 108 more)
{
  const c3 = [];
  const coverTypes = [
    ["5-mil-clear-pvc", "5-Mil Clear PVC", "economy handouts"],
    ["7-mil-clear-pvc", "7-Mil Clear PVC", "daily office reports"],
    ["10-mil-clear-pet", "10-Mil Clear PET", "archival scratch-free fronts"],
    ["12-mil-heavy-clear", "12-Mil Heavy Clear", "frequently handled manuals"],
    ["15-mil-frosted-poly", "15-Mil Frosted Poly", "glare-free classroom covers"],
    ["16-mil-sand-poly", "16-Mil Sand-Texture Poly", "spill-proof field workbooks"],
    ["20-mil-rigid-poly", "20-Mil Rigid Poly", "heavy shop manuals"],
    ["80-lb-leathergrain-black", "80 lb Black Leathergrain", "classic executive backs"],
    ["80-lb-leathergrain-navy", "80 lb Navy Leathergrain", "financial and legal decks"],
    ["80-lb-linen-weave", "80 lb Linen Weave", "tactile consulting proposals"],
    ["100-lb-regency-grain", "100 lb Regency Leather", "heavy-duty back support"],
    ["25-mil-pressboard", "25-Mil Rigid Pressboard", "thick 2-inch binder backs"],
    ["window-cutout-presentation", "Die-Cut Window Covers", "framed title-page reports"],
    ["recycled-kraft-chipboard", "Recycled Kraft Chipboard", "eco-friendly studio portfolios"],
  ];
  const formats = [
    ["letter-8-5x11-100-pack", "Letter 8.5x11 (100-Pack)", "unpunched standard US Letter"],
    ["oversize-8-75x11-25-tab", "Oversize 8.75x11.25 Tab", "index-tab overhang clearance"],
    ["a4-metric-210x297mm", "A4 Metric (210x297 mm)", "ISO A4 21-ring documents"],
    ["legal-8-5x14-covers", "Legal 8.5x14 Size", "long-edge legal contracts"],
    ["11x17-tabloid-landscape", "11x17 Tabloid Size", "wide architectural sheets"],
    ["round-corner-finish", "Rounded-Corner Finish", "snag-free backpack durability"],
    ["pre-punched-19-hole", "Pre-Punched 19-Hole", "instant zero-punch assembly"],
    ["combo-front-and-back-set", "Front + Back Combo Set", "matched 50 and 100 book kits"],
  ];
  for (const [tSlug, tName, tUse] of coverTypes) {
    for (const [fSlug, fName, fNote] of formats) {
      c3.push({
        slug: `best-${tSlug}-binding-covers-${fSlug}`,
        primaryKeyword: `best ${tName.toLowerCase()} binding covers ${fName.toLowerCase()}`,
        title: `Best ${tName} Binding Covers — ${fName}`,
        metaDescription: `Compare ${tName} binding covers in ${fName} for ${tUse}, evaluating punch die cleanliness, curl resistance, and ${fNote} pricing.`,
        searchIntentSummary: `Commercial buyer guide comparing ${tName} covers in ${fName}.`,
        amazonProductFocus: `${tName} binding covers ${fName}`,
        secondaryKeywords: [`${tName.toLowerCase()} report covers`, `${fName.toLowerCase()} binding covers`, `cover pack for ${tUse}`, `office presentation covers`],
      });
    }
  }
  fillFromCandidates("binding-covers-clear-leathergrain", "transactional", c3);
}

// Cluster 4: spine-sizing-page-turn-math (need 73 more)
{
  const c4 = [];
  const specs = [
    ["20-lb-copy-paper", "20 lb Copy Paper"],
    ["24-lb-laser-paper", "24 lb Laser Paper"],
    ["28-lb-presentation-paper", "28 lb Presentation Paper"],
    ["32-lb-heavy-duplex", "32 lb Heavy Duplex Paper"],
    ["65-lb-cardstock", "65 lb Cover Cardstock"],
    ["80-lb-gloss-brochure", "80 lb Gloss Text"],
    ["100-lb-matte-text", "100 lb Matte Text"],
    ["mixed-paper-and-mylar-tabs", "Mixed Paper & Mylar Tabs"],
    ["laminated-5-mil-sheets", "5-Mil Laminated Sheets"],
    ["photo-paper-manuals", "Double-Sided Photo Paper"],
  ];
  const ranges = [
    ["25-to-50-sheets", "25–50 Sheet Stacks", "slim 5/16\"–3/8\" combs"],
    ["50-to-100-sheets", "50–100 Sheet Stacks", "mid 1/2\"–5/8\" combs"],
    ["100-to-175-sheets", "100–175 Sheet Stacks", "3/4\"–1\" combs"],
    ["175-to-275-sheets", "175–275 Sheet Stacks", "1-1/8\"–1-1/2\" combs"],
    ["275-to-425-sheets", "275–425 Sheet Stacks", "1-3/4\"–2\" oval combs"],
    ["caliper-and-comb-bundle", "Caliper + Multi-Comb Kits", "exact turn-ease matching"],
    ["deep-margin-binders", "Deep-Margin Comb Binders", "4.5 mm to 6.0 mm backgauge"],
    ["gbc-and-fellowes-spec-kits", "GBC & Fellowes Spec Kits", "verified manufacturer tolerance"],
  ];
  for (const [sSlug, sName] of specs) {
    for (const [rSlug, rName, rNote] of ranges) {
      c4.push({
        slug: `best-binding-combs-and-gauges-${sSlug}-${rSlug}`,
        primaryKeyword: `best binding combs for ${sName.toLowerCase()} ${rName.toLowerCase()}`,
        title: `Best Binding Combs for ${sName} (${rName})`,
        metaDescription: `Verified comb diameters and sizing kits for ${sName} in ${rName}, engineered with +3 mm clearance (${rNote}) so pages turn cleanly.`,
        searchIntentSummary: `Commercial recommendation of comb sizes and gauges for ${sName} ${rName}.`,
        amazonProductFocus: `Binding combs for ${sName} ${rName}`,
        secondaryKeywords: [`${sName.toLowerCase()} comb diameter`, `binding ${rName.toLowerCase()}`, `smooth page turn comb size`, `comb kit with covers`],
      });
    }
  }
  fillFromCandidates("spine-sizing-page-turn-math", "transactional", c4);
}

// Cluster 5: batch-binding-cost-print-shop (need 88 more)
{
  const c5 = [];
  const batchSizes = [
    ["25-copy", "25-Copy Batch"],
    ["50-copy", "50-Copy Batch"],
    ["100-copy", "100-Copy Batch"],
    ["150-copy", "150-Copy Batch"],
    ["250-copy", "250-Copy Batch"],
    ["500-copy", "500-Copy Batch"],
  ];
  const docApps = [
    ["employee-handbooks", "Employee Handbooks", "1/2\"–5/8\" combs + clear fronts"],
    ["safety-training-manuals", "Safety Training Manuals", "3/4\"–1\" combs + poly backs"],
    ["sales-rfp-proposals", "Sales RFP Proposals", "3/8\" combs + leathergrain backs"],
    ["conference-workbooks", "Conference Workbooks", "1/2\" combs + 10 mil PVC covers"],
    ["classroom-math-packets", "Classroom Math Packets", "5/8\" colored combs + frosted covers"],
    ["onboarding-playbooks", "Onboarding Playbooks", "3/4\" combs + 5-tab Mylar dividers"],
    ["quarterly-board-books", "Quarterly Board Books", "1/2\" navy combs + linen backs"],
    ["technical-service-guides", "Technical Service Guides", "1-1/4\" combs + pressboard backs"],
    ["real-estate-cmas", "Real Estate CMAs", "5/16\" combs + clear glossy fronts"],
    ["church-study-guides", "Church Study Guides", "1/2\" white combs + cardstock backs"],
    ["university-lab-manuals", "University Lab Manuals", "7/8\" combs + waterproof poly covers"],
    ["franchise-sop-binders", "Franchise SOP Binders", "1-1/2\" oval combs + 10-tab sets"],
    ["audit-financial-reports", "Audit Financial Reports", "3/8\" black combs + window covers"],
    ["workshop-participant-kits", "Workshop Participant Kits", "5/8\" combs + clear/grain combo packs"],
    ["print-shop-client-runs", "Print-Shop Client Runs", "bulk cartons + electric punch"],
  ];
  for (const [bSlug, bName] of batchSizes) {
    for (const [aSlug, aName, aNote] of docApps) {
      c5.push({
        slug: `best-${bSlug}-binding-supply-bundles-${aSlug}`,
        primaryKeyword: `best ${bName.toLowerCase()} binding supply bundles for ${aName.toLowerCase()}`,
        title: `Best ${bName} Binding Supply Kits for ${aName}`,
        metaDescription: `Compare bulk ${bName.toLowerCase()} machine and consumable bundles for ${aName.toLowerCase()} (${aNote}) with exact per-book unit costs.`,
        searchIntentSummary: `Commercial comparison of ${bName} binding bundles for ${aName}.`,
        amazonProductFocus: `${bName} binding supply kit for ${aName}`,
        secondaryKeywords: [`${bName.toLowerCase()} comb binding kit`, `cost to bind ${bName.toLowerCase()}`, `${aName.toLowerCase()} bulk supplies`, `in-house binding bundle`],
      });
    }
  }
  fillFromCandidates("batch-binding-cost-print-shop", "transactional", c5);
}

// Cluster 6: wire-o-twin-loop-binding (need 103 more)
{
  const c6 = [];
  const pitches = [
    ["3-to-1-pitch-square-hole", "3:1 Pitch Square-Hole"],
    ["3-to-1-pitch-round-hole", "3:1 Pitch Round-Hole"],
    ["2-to-1-pitch-heavy-duty", "2:1 Pitch Heavy-Duty"],
    ["dual-3-1-and-2-1-combo", "Dual 3:1 & 2:1 Pitch"],
    ["electric-wire-o-punch", "Electric Wire-O Punch"],
    ["manual-desktop-wire-closer", "Manual Wire Closer"],
    ["calendar-thumb-cut-wire", "Calendar Thumb-Cut Wire"],
  ];
  const wireUses = [
    ["quarter-inch-wire-spines", '1/4" Wire Spines', "25-sheet sleek decks"],
    ["3-8-inch-wire-spines", '3/8" Wire Spines', "60-sheet client proposals"],
    ["1-2-inch-wire-spines", '1/2" Wire Spines', "100-sheet executive books"],
    ["9-16-inch-wire-spines", '9/16" Wire Spines', "120-sheet max 3:1 books"],
    ["5-8-inch-2-1-wire-spines", '5/8" (2:1) Wire Spines', "135-sheet thick manuals"],
    ["3-4-inch-2-1-wire-spines", '3/4" (2:1) Wire Spines', "165-sheet technical decks"],
    ["1-inch-2-1-wire-spines", '1" (2:1) Wire Spines', "220-sheet catalogs"],
    ["1-1-4-inch-2-1-wire-spines", '1-1/4" (2:1) Wire Spines', "260-sheet heavy books"],
    ["silver-chrome-wire-packs", "Silver Wire 100-Packs", "modern minimalist reports"],
    ["matte-black-wire-packs", "Matte Black Wire Packs", "executive board decks"],
    ["white-enamel-wire-packs", "White Enamel Wire Packs", "design lookbooks"],
    ["bronze-gold-wire-packs", "Bronze & Gold Wire Packs", "boutique planners"],
    ["architecture-portfolios", "Architecture Portfolios", "lay-flat visual spreads"],
    ["wall-calendars-and-hangers", "Wall Calendars & Hangers", "half-moon punch hanger loops"],
    ["small-print-shop-bindery", "Small Print Shops", "high-margin client work"],
  ];
  for (const [pSlug, pName] of pitches) {
    for (const [wSlug, wName, wNote] of wireUses) {
      c6.push({
        slug: `best-${pSlug}-wire-o-${wSlug}`,
        primaryKeyword: `best ${pName.toLowerCase()} wire o for ${wName.toLowerCase()}`,
        title: `Best ${pName} Wire-O — ${wName}`,
        metaDescription: `Compare ${pName} Wire-O machines and twin-loop spines for ${wName.toLowerCase()} (${wNote}), checking closer calibration and 360-degree turn quality.`,
        searchIntentSummary: `Commercial comparison of ${pName} Wire-O systems for ${wName}.`,
        amazonProductFocus: `${pName} Wire-O ${wName}`,
        secondaryKeywords: [`${pName.toLowerCase()} wire binder`, `twin loop ${wName.toLowerCase()}`, `double loop metal binding`, `wire-o closer comparison`],
      });
    }
  }
  fillFromCandidates("wire-o-twin-loop-binding", "transactional", c6);
}

// Cluster 7: spiral-coil-binding-systems (need 98 more)
{
  const c7 = [];
  const coilCats = [
    ["manual-4-1-coil-punch", "Manual 4:1 Coil Binders"],
    ["electric-punch-coil-machine", "Electric 4:1 Coil Machines"],
    ["standalone-coil-inserter", "Standalone Electric Coil Rollers"],
    ["coil-crimper-pliers", "Coil Cut & Crimp Pliers"],
    ["6mm-to-12mm-slim-coils", "6 mm–12 mm Slim 4:1 Coils"],
    ["14mm-to-22mm-mid-coils", "14 mm–22 mm Mid 4:1 Coils"],
    ["25mm-to-38mm-thick-coils", "25 mm–38 mm Thick 4:1 Coils"],
    ["45mm-to-50mm-jumbo-coils", "45 mm–50 mm Jumbo Coils"],
    ["5-to-1-pitch-tight-coils", "5:1 Pitch Fine Spiral Coils"],
    ["oval-hole-4-1-coil-punches", "Oval-Hole 4:1 Coil Punches"],
  ];
  const coilApps = [
    ["cookbooks-and-recipes", "Cookbooks & Recipes"],
    ["student-workbooks", "Student Workbooks"],
    ["music-and-piano-books", "Sheet Music & Piano Books"],
    ["flight-and-pilot-manuals", "Aviation & Field Manuals"],
    ["custom-planners-and-journals", "Custom Planners & Journals"],
    ["mailable-catalogs", "Mailable Crush-Proof Catalogs"],
    ["under-200-small-office", "Small Offices Under $200"],
    ["high-volume-copy-shops", "High-Volume Copy Shops"],
    ["heavy-28lb-color-books", "Heavy 28 lb Color Books"],
    ["a4-and-letter-convertible", "Letter & A4 Convertible Runs"],
  ];
  for (const [cSlug, cName] of coilCats) {
    for (const [aSlug, aName] of coilApps) {
      c7.push({
        slug: `best-${cSlug}-for-${aSlug}`,
        primaryKeyword: `best ${cName.toLowerCase()} for ${aName.toLowerCase()}`,
        title: `Best ${cName} for ${aName}`,
        metaDescription: `Compare ${cName.toLowerCase()} tailored for ${aName.toLowerCase()}, verifying 4:1 hole pitch alignment, roller spin speed, and clean crimped tips.`,
        searchIntentSummary: `Commercial review of ${cName} suited for ${aName}.`,
        amazonProductFocus: `${cName} for ${aName}`,
        secondaryKeywords: [`${cName.toLowerCase()}`, `spiral binding for ${aName.toLowerCase()}`, `4:1 coil pitch specs`, `360 lay flat coil binding`],
      });
    }
  }
  fillFromCandidates("spiral-coil-binding-systems", "transactional", c7);
}

// Cluster 8: thermal-cinch-multi-system-binders (need 93 more)
{
  const c8 = [];
  const multiTypes = [
    ["thermal-binding-machines", "Thermal Binding Machines"],
    ["hardcover-thermal-covers", "Hardcover Thermal Covers"],
    ["softcover-clear-thermal-covers", "Clear-Front Thermal Covers"],
    ["proclick-p50-p110-binders", "ProClick Editable Binders"],
    ["zip-tool-3-1-editable-spines", "Zip-Open Editable Spines"],
    ["comb-and-wire-combo-machines", "Comb + Wire-O 2-in-1 Machines"],
    ["wire-and-coil-combo-machines", "Wire-O + Coil 2-in-1 Machines"],
    ["modular-interchangeable-die", "Interchangeable-Die Punches"],
    ["cinch-book-binding-tools", "Desktop Cinch Book Binders"],
    ["velobind-strip-binders", "Secure Strip & VeloBind Systems"],
  ];
  const multiContexts = [
    ["thesis-and-dissertations", "Theses & Dissertations"],
    ["legal-contracts-and-deeds", "Legal Contracts & Deeds"],
    ["living-sop-manuals", "Frequently Updated SOP Manuals"],
    ["financial-audit-books", "Financial Audit Books"],
    ["executive-board-presentations", "Executive Board Presentations"],
    ["boutique-print-studios", "Boutique Print Studios"],
    ["real-estate-luxury-portfolios", "Luxury Real Estate Portfolios"],
    ["teacher-lesson-planners", "Teacher Lesson Planners"],
    ["small-office-under-250", "Small Offices Under $250"],
    ["high-capacity-300-sheet-books", "Thick 300-Sheet Books"],
  ];
  for (const [mSlug, mName] of multiTypes) {
    for (const [xSlug, xName] of multiContexts) {
      c8.push({
        slug: `best-${mSlug}-for-${xSlug}`,
        primaryKeyword: `best ${mName.toLowerCase()} for ${xName.toLowerCase()}`,
        title: `Best ${mName} for ${xName}`,
        metaDescription: `Compare ${mName.toLowerCase()} built for ${xName.toLowerCase()}, evaluating spine security, re-editability, warm-up times, and cover economics.`,
        searchIntentSummary: `Commercial buyer guide for ${mName} applied to ${xName}.`,
        amazonProductFocus: `${mName} for ${xName}`,
        secondaryKeywords: [`${mName.toLowerCase()}`, `binding ${xName.toLowerCase()}`, `multi system binding guide`, `editable vs thermal binding`],
      });
    }
  }
  fillFromCandidates("thermal-cinch-multi-system-binders", "transactional", c8);
}

// Cluster 9: manuals-proposals-teacher-workbooks (need 93 more)
{
  const c9 = [];
  const docTypes = [
    ["osha-safety-manuals", "OSHA Safety Manuals"],
    ["employee-onboarding-handbooks", "Employee Onboarding Handbooks"],
    ["construction-bid-proposals", "Construction Bid Proposals"],
    ["consulting-rfp-deliverables", "Consulting RFP Deliverables"],
    ["elementary-phonics-workbooks", "Elementary Phonics Workbooks"],
    ["high-school-lab-manuals", "High School Lab Manuals"],
    ["homeschool-unit-notebooks", "Homeschool Unit Notebooks"],
    ["restaurant-training-guides", "Restaurant Training Guides"],
    ["choir-and-church-songbooks", "Choir & Church Songbooks"],
    ["piano-and-guitar-sheet-music", "Piano & Guitar Sheet Music"],
    ["family-and-bakery-cookbooks", "Family & Bakery Cookbooks"],
    ["medical-clinic-sop-binders", "Medical Clinic SOP Binders"],
    ["legal-trial-exhibit-books", "Legal Trial Exhibit Books"],
    ["product-instruction-manuals", "Product Instruction Manuals"],
    ["membership-directories", "Membership Directories"],
    ["software-training-workbooks", "Software Training Workbooks"],
  ];
  const kitStyles = [
    ["plastic-comb-kits", "Plastic Comb Kits", "lay-flat editable spines"],
    ["wire-o-executive-kits", "Wire-O Executive Kits", "360-degree twin-loop finish"],
    ["spiral-coil-durability-kits", "4:1 Spiral Coil Kits", "crush-proof daily flipping"],
    ["waterproof-poly-cover-sets", "Waterproof Poly Cover Sets", "spill-resistant heavy use"],
    ["thick-200-sheet-binders", "Thick 200-Sheet Setups", "1-inch to 1-1/4-inch spines"],
    ["budget-classroom-packs", "Budget Bulk Packs", "under $0.55 per bound copy"],
  ];
  for (const [dSlug, dName] of docTypes) {
    for (const [kSlug, kName, kNote] of kitStyles) {
      c9.push({
        slug: `best-${kSlug}-for-${dSlug}`,
        primaryKeyword: `best ${kName.toLowerCase()} for ${dName.toLowerCase()}`,
        title: `Best ${kName} for ${dName}`,
        metaDescription: `Recommended binding machines, spine diameters, and covers in ${kName.toLowerCase()} for ${dName.toLowerCase()} (${kNote}).`,
        searchIntentSummary: `Application-specific buyer guide pairing ${kName} with ${dName}.`,
        amazonProductFocus: `${kName} for ${dName}`,
        secondaryKeywords: [`binding ${dName.toLowerCase()}`, `${kName.toLowerCase()}`, `best spine for ${dName.toLowerCase()}`, `manual binding supplies`],
      });
    }
  }
  fillFromCandidates("manuals-proposals-teacher-workbooks", "transactional", c9);
}

// Cluster 10: paper-punches-trimmers-accessories (need 88 more)
{
  const c10 = [];
  const accTools = [
    ["rotary-paper-trimmers", "Rotary Paper Trimmers"],
    ["guillotine-board-cutters", "Guillotine Board Cutters"],
    ["corner-rounder-punches", "Heavy-Duty Corner Rounders"],
    ["desktop-3-hole-punches", "Heavy-Duty 3-Hole Punches"],
    ["19-hole-mylar-index-tabs", "19-Hole Mylar Index Tabs"],
    ["21-hole-a4-tab-dividers", "21-Hole A4 Tab Dividers"],
    ["wax-lubricant-punch-sheets", "Die Lubricant & Cleaning Sheets"],
    ["comb-spine-storage-racks", "Binding Comb Storage Racks"],
    ["paper-jogger-aligners", "Desktop Paper Jogger Aligners"],
    ["electric-staple-and-booklet-makers", "Saddle-Stitch Booklet Makers"],
    ["heavy-cardstock-creasers", "Manual Cover Scoring & Creasers"],
    ["replacement-cutting-sticks", "Guillotine Cutting Sticks & Blades"],
  ];
  const accTiers = [
    ["small-office-desks", "Small Office Desks"],
    ["teacher-prep-rooms", "Teacher Prep Rooms"],
    ["boutique-print-shops", "Boutique Print Shops"],
    ["thick-10-mil-pvc-covers", "Thick 10-Mil PVC Covers"],
    ["heavy-110-lb-cardstock", "Heavy 110 lb Cardstock"],
    ["high-volume-100-book-runs", "High-Volume 100-Book Runs"],
    ["11x17-wide-format-sheets", "11x17 Wide-Format Sheets"],
    ["budget-under-60", "Budget Setups Under $60"],
  ];
  for (const [tSlug, tName] of accTools) {
    for (const [aSlug, aName] of accTiers) {
      c10.push({
        slug: `best-${tSlug}-for-${aSlug}`,
        primaryKeyword: `best ${tName.toLowerCase()} for ${aName.toLowerCase()}`,
        title: `Best ${tName} for ${aName}`,
        metaDescription: `Compare ${tName.toLowerCase()} engineered for ${aName.toLowerCase()}, verifying cut squareness, die longevity, and bindery workflow speed.`,
        searchIntentSummary: `Commercial comparison of ${tName} tailored for ${aName}.`,
        amazonProductFocus: `${tName} for ${aName}`,
        secondaryKeywords: [`${tName.toLowerCase()}`, `bindery finishing for ${aName.toLowerCase()}`, `document prep tools`, `binding accessories`],
      });
    }
  }
  fillFromCandidates("paper-punches-trimmers-accessories", "transactional", c10);
}

// ---------- INFORMATIONAL CANDIDATE GENERATORS (1,500 items, 0 images, zero "best" in titles) ----------

// Cluster 1 Info: plastic-comb-binding-machines (160)
{
  const i1 = [];
  const topics = [
    ["how-to-use-a-comb-binding-machine", "How to Use a Plastic Comb Binding Machine Step by Step"],
    ["how-to-disengage-punch-pins", "How to Disengage Punch Pins for Custom Paper Sizes"],
    ["how-to-set-comb-binding-side-guide", "How to Calibrate the Side Edge Guide on Comb Binders"],
    ["how-to-punch-clear-pvc-covers-without-jamming", "How to Punch Clear PVC Binding Covers Without Jamming Dies"],
    ["manual-vs-electric-comb-binding-speed", "Manual vs Electric Comb Binding: Real Books-Per-Hour Math"],
    ["how-many-sheets-punch-at-once", "Why Punching Below Rated Sheet Capacity Extends Die Life"],
    ["how-to-clear-jammed-comb-punch-dies", "How to Safely Clear Jammed Paper From Comb Punch Dies"],
    ["how-to-empty-confetti-chip-tray", "How an Overfilled Chip Tray Causes Punch Die Jams"],
    ["vertical-vs-horizontal-paper-loading", "Vertical vs Horizontal Throat Loading on Comb Binders"],
    ["dual-handle-vs-single-handle-binders", "Dual-Handle vs Single-Handle Comb Binders"],
    ["comb-opener-finger-alignment-check", "How to Check Comb Opener Finger Alignment"],
    ["open-throat-two-step-punching-method", "How to Two-Step Punch Oversized Sheets"],
    ["desktop-vs-heavy-duty-punch-leverage", "Desktop vs Heavy-Duty Punch Lever Geometry"],
  ];
  const modifiers = [
    ["us-letter-19-ring", "US Letter (19-Ring)"],
    ["iso-a4-21-ring", "ISO A4 (21-Ring)"],
    ["half-letter-15-ring", "Half-Letter (15-Ring)"],
    ["legal-14-inch-24-ring", "Legal 14-Inch (24-Ring)"],
    ["20-lb-standard-copy", "20 lb Copy Paper"],
    ["24-lb-laser-proposals", "24 lb Laser Proposals"],
    ["28-lb-color-manuals", "28 lb Color Manuals"],
    ["65-lb-cardstock-packets", "65 lb Cardstock"],
    ["10-mil-pvc-fronts", "10-Mil PVC Covers"],
    ["80-lb-leathergrain-backs", "80 lb Leathergrain Backs"],
    ["gbc-combbind-series", "GBC CombBind Machines"],
    ["fellowes-star-pulsar-quasar", "Fellowes Star, Pulsar & Quasar"],
    ["trubind-and-rayson-units", "TruBind & Rayson Units"],
    ["classroom-teacher-prep", "Classroom Teacher Prep"],
    ["small-office-reprographics", "Small Office Copy Rooms"],
    ["commercial-print-shop", "Commercial Print Shops"],
  ];
  for (const [tSlug, tTitle] of topics) {
    for (const [mSlug, mName] of modifiers) {
      i1.push({
        slug: `${tSlug}-${mSlug}`,
        primaryKeyword: `${tSlug.replace(/-/g, " ")} ${mName.toLowerCase()}`,
        title: `${tTitle} (${mName})`,
        metaDescription: `Technical guide explaining ${tTitle.toLowerCase()} specifically for ${mName}, preventing mis-punched holes, die jams, and crooked edges.`,
        searchIntentSummary: `Step-by-step operational guide for ${tTitle} with ${mName}.`,
        amazonProductFocus: `Comb binding machine setup for ${mName}`,
        secondaryKeywords: [`${mName.toLowerCase()} comb punching`, `comb machine calibration`, `prevent punch die jams`, `office binding workflow`],
      });
    }
  }
  fillFromCandidates("plastic-comb-binding-machines", "informational", i1);
}

// Cluster 2 Info: plastic-binding-combs-spines (210)
{
  const i2 = [];
  const sheetCounts = [
    15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 75, 80, 85, 90, 100, 110, 120, 130, 140, 150,
    160, 175, 190, 200, 225, 250, 275, 300, 350, 400,
  ];
  const stocks = [
    ["20-lb-paper-with-covers", "20 lb Paper + Covers"],
    ["24-lb-paper-with-covers", "24 lb Laser Paper + Covers"],
    ["28-lb-presentation-paper", "28 lb Presentation Paper"],
    ["32-lb-heavy-paper", "32 lb Heavy Duplex Paper"],
    ["65-lb-cardstock-sheets", "65 lb Cardstock Sheets"],
    ["gbc-vs-fellowes-chart", "GBC vs Fellowes Spec"],
    ["a4-21-ring-metric-mm", "A4 21-Ring Metric (mm)"],
  ];
  for (const sh of sheetCounts) {
    for (const [sSlug, sName] of stocks) {
      i2.push({
        slug: `what-size-binding-comb-for-${sh}-sheets-${sSlug}`,
        primaryKeyword: `what size binding comb for ${sh} sheets ${sName.toLowerCase()}`,
        title: `What Size Binding Comb Fits ${sh} Sheets (${sName})?`,
        metaDescription: `Exact binding comb diameter in inches and millimeters for ${sh} sheets of ${sName}, including cover caliper and +3 mm turn clearance.`,
        searchIntentSummary: `Exact comb diameter sizing lookup for ${sh} sheets of ${sName}.`,
        amazonProductFocus: `Plastic binding comb for ${sh} sheets ${sName}`,
        secondaryKeywords: [`${sh} sheet binding comb size`, `comb diameter for ${sh} pages`, `${sName.toLowerCase()} spine mm`, `19 ring comb capacity`],
      });
    }
  }
  fillFromCandidates("plastic-binding-combs-spines", "informational", i2);
}

// Cluster 3 Info: binding-covers-clear-leathergrain (150)
{
  const i3 = [];
  const coverTopics = [
    ["clear-pvc-vs-pet-binding-covers", "Clear PVC vs PET Binding Covers: Clarity & Heat Resistance"],
    ["5-mil-vs-7-mil-vs-10-mil-clear-covers", "5 Mil vs 7 Mil vs 10 Mil Clear Binding Cover Thickness"],
    ["leathergrain-vs-linen-vs-poly-back-covers", "Leathergrain vs Linen vs Poly Back Covers Compared"],
    ["how-much-thickness-do-covers-add-to-spine", "How Much Thickness Clear & Back Covers Add to Your Spine"],
    ["how-to-prevent-clear-covers-from-curling", "How to Prevent Clear PVC Front Covers From Curling"],
    ["oversize-vs-flush-cut-binding-covers", "Oversize 8.75x11.25 vs Standard 8.5x11 Covers for Tabs"],
    ["square-corner-vs-rounded-corner-covers", "Square vs Rounded-Corner Covers: Durability & Punching"],
    ["how-to-punch-thick-15-mil-poly-covers", "How to Punch 15-Mil and 20-Mil Poly Covers Cleanly"],
    ["anti-static-clear-cover-handling", "How to Stop Clear Binding Covers From Sticking Together"],
    ["how-to-align-window-cutout-title-pages", "How to Format Title Pages for Window Covers"],
    ["clear-matte-vs-gloss-front-cover-glare", "Matte vs Gloss Clear Front Covers Under Office Lighting"],
    ["storing-pvc-and-poly-covers-flat", "How to Store PVC & Poly Binding Covers Flat"],
  ];
  const coverContexts = [
    ["client-proposals", "Client Proposals"],
    ["training-manuals", "Training Manuals"],
    ["teacher-workbooks", "Teacher Workbooks"],
    ["financial-reports", "Financial Reports"],
    ["outdoor-field-guides", "Outdoor Field Guides"],
    ["thick-200-sheet-binders", "Thick 200-Sheet Binders"],
    ["slim-30-sheet-handouts", "Slim 30-Sheet Handouts"],
    ["hot-climate-shipping", "Warm-Climate Shipping"],
    ["laser-printed-title-sheets", "Laser-Printed Title Sheets"],
    ["inkjet-color-title-pages", "Inkjet Color Title Pages"],
    ["19-ring-comb-binding", "19-Ring Comb Binding"],
    ["21-ring-a4-documents", "21-Ring A4 Documents"],
    ["3-to-1-wire-o-books", "3:1 Wire-O Books"],
    ["4-to-1-spiral-coils", "4:1 Spiral Coils"],
    ["50-copy-office-batches", "50-Copy Office Batches"],
  ];
  for (const [tSlug, tTitle] of coverTopics) {
    for (const [cSlug, cName] of coverContexts) {
      i3.push({
        slug: `${tSlug}-for-${cSlug}`,
        primaryKeyword: `${tSlug.replace(/-/g, " ")} for ${cName.toLowerCase()}`,
        title: `${tTitle} — ${cName}`,
        metaDescription: `Technical cover guide covering ${tTitle.toLowerCase()} for ${cName.toLowerCase()}, including exact mil-to-mm caliper math and punch tips.`,
        searchIntentSummary: `Educational guide on ${tTitle} specifically for ${cName}.`,
        amazonProductFocus: `Binding covers for ${cName}`,
        secondaryKeywords: [`${cName.toLowerCase()} binding covers`, `mil to mm cover thickness`, `clear front cover specs`, `report back cover caliper`],
      });
    }
  }
  fillFromCandidates("binding-covers-clear-leathergrain", "informational", i3);
}

// Cluster 4 Info: spine-sizing-page-turn-math (210)
{
  const i4 = [];
  const mathTopics = [
    ["how-to-measure-finished-document-spine-thickness", "How to Measure Finished Document Spine Thickness Accurately"],
    ["why-bound-pages-are-hard-to-turn", "Why Comb-Bound Pages Are Hard to Turn & How to Fix Them"],
    ["how-to-set-backgauge-punch-margin-depth", "How to Set Backgauge Punch Margin Depth by Comb Size"],
    ["the-3mm-page-turn-clearance-rule", "The +3 mm (+1/8 Inch) Comb Clearance Rule Explained"],
    ["sheets-vs-pages-binding-comb-mistake", "Sheets vs Printed Pages: Avoiding the 2x Comb Sizing Error"],
    ["how-paper-weight-changes-spine-thickness", "How Paper Weight (20 lb to 65 lb) Changes Spine Thickness"],
    ["round-vs-oval-plastic-comb-turning-geometry", "Round vs Oval Binding Combs: Page-Turn Geometry Over 1 Inch"],
    ["how-index-tab-dividers-affect-comb-size", "How Mylar Index Tab Dividers Affect Finished Comb Sizing"],
    ["why-pages-pop-off-plastic-binding-combs", "Why Outer Pages Pop Off Plastic Combs & Margin Fixes"],
    ["how-duplex-printing-ink-coverage-affects-stack", "How Heavy Toner & Ink Coverage Swells Document Stacks"],
    ["converting-mm-spine-thickness-to-inch-combs", "Converting Millimeter Stack Measurements to Inch Comb Sizes"],
    ["adjusting-margin-depth-to-prevent-hole-tearing", "Adjusting Punch Margin Depth to Prevent Sheet Tear-Out"],
    ["how-humidity-and-paper-grain-affect-binding", "How Paper Grain Direction & Humidity Affect Page Turning"],
    ["comparing-gbc-fellowes-trubind-sheet-ratings", "Why GBC, Fellowes & TruBind Comb Charts Differ by 10–15%"],
  ];
  const mathContexts = [
    ["slim-6mm-to-10mm-spines", "Slim 1/4\"–3/8\" Spines"],
    ["mid-12mm-to-19mm-spines", "Mid 1/2\"–3/4\" Spines"],
    ["thick-22mm-to-32mm-spines", "Thick 7/8\"–1-1/4\" Spines"],
    ["oval-38mm-to-51mm-manuals", "Oval 1-1/2\"–2\" Manuals"],
    ["20-lb-and-24-lb-office-bond", "20 lb & 24 lb Office Bond"],
    ["28-lb-and-32-lb-color-laser", "28 lb & 32 lb Color Laser"],
    ["65-lb-and-80-lb-cardstock", "65 lb & 80 lb Cardstock"],
    ["10-mil-clear-and-grain-covers", "10-Mil Clear + Grain Covers"],
    ["15-mil-poly-front-and-back", "15-Mil Heavy Poly Covers"],
    ["25-mil-pressboard-backs", "25-Mil Pressboard Backs"],
    ["5-tab-and-10-tab-manuals", "5-Tab & 10-Tab Manuals"],
    ["laminated-classroom-cards", "Laminated Classroom Sheets"],
    ["double-sided-training-books", "Double-Sided Training Books"],
    ["landscape-11-inch-spines", "Landscape 8.5\" & 11\" Spines"],
    ["a4-297mm-metric-manuals", "A4 297 mm Metric Manuals"],
  ];
  for (const [tSlug, tTitle] of mathTopics) {
    for (const [cSlug, cName] of mathContexts) {
      i4.push({
        slug: `${tSlug}-${cSlug}`,
        primaryKeyword: `${tSlug.replace(/-/g, " ")} ${cName.toLowerCase()}`,
        title: `${tTitle} (${cName})`,
        metaDescription: `Engineering breakdown of ${tTitle.toLowerCase()} for ${cName}, with real millimeter caliper tables and margin depth rules.`,
        searchIntentSummary: `Technical measurement and troubleshooting guide on ${tTitle} for ${cName}.`,
        amazonProductFocus: `Spine caliper and combs for ${cName}`,
        secondaryKeywords: [`${cName.toLowerCase()} spine math`, `comb clearance formula`, `backgauge margin depth`, `smooth page turning`],
      });
    }
  }
  fillFromCandidates("spine-sizing-page-turn-math", "informational", i4);
}

// Cluster 5 Info: batch-binding-cost-print-shop (175)
{
  const i5 = [];
  const batchCounts = [25, 50, 75, 100, 150, 200, 250, 300, 400, 500];
  const costAngles = [
    ["in-house-comb-binding-cost-breakdown", "In-House Comb Binding Cost Breakdown"],
    ["in-house-vs-fedex-staples-copy-shop-cost", "In-House vs Retail Copy-Shop Binding Cost"],
    ["machine-payback-and-roi-breakeven", "Binding Machine Payback & ROI Break-Even Math"],
    ["25-pack-vs-100-pack-comb-unit-economics", "25-Pack vs 100-Pack Comb Unit Economics"],
    ["manual-vs-electric-labor-time-estimate", "Manual vs Electric Punch Labor Time Estimate"],
    ["clear-front-and-leathergrain-cover-budget", "Clear Front & Leathergrain Cover Budget"],
    ["wire-o-vs-comb-vs-coil-batch-cost", "Wire-O vs Plastic Comb vs Coil Batch Cost"],
    ["leftover-supply-inventory-planning", "Spare Comb & Cover Inventory Planning"],
    ["print-shop-pricing-and-margin-guide", "Small Print-Shop Client Pricing & Margin"],
    ["slim-3-8-inch-proposal-run-cost", "Slim 3/8\" Proposal Run Cost"],
    ["mid-5-8-inch-training-manual-cost", "Mid 5/8\" Training Manual Run Cost"],
    ["thick-1-inch-workbook-batch-cost", "Thick 1\" Workbook Batch Cost"],
    ["heavy-1-1-2-inch-sop-binder-cost", "Heavy 1-1/2\" SOP Manual Cost"],
    ["classroom-teacher-semester-budget", "Classroom Teacher Semester Binding Budget"],
    ["mylar-tab-divider-batch-cost-impact", "Adding Mylar Index Tabs: Batch Cost Impact"],
    ["annual-office-binding-budget-forecast", "Annual Office Reprographics Binding Budget"],
    ["outsourcing-vs-diy-bindery-checklist", "Outsourcing vs In-House Bindery Cost Checklist"],
    ["rush-deadline-bindery-workflow-plan", "Same-Day Rush Batch Binding Workflow Plan"],
  ];
  for (const qty of batchCounts) {
    for (const [aSlug, aTitle] of costAngles) {
      i5.push({
        slug: `${aSlug}-for-${qty}-copies`,
        primaryKeyword: `${aSlug.replace(/-/g, " ")} for ${qty} copies`,
        title: `${aTitle} for ${qty} Copies`,
        metaDescription: `Exact consumable cost, box counts, labor minutes, and savings for binding ${qty} copies in-house: ${aTitle.toLowerCase()}.`,
        searchIntentSummary: `Cost calculation and production planning guide for binding ${qty} copies.`,
        amazonProductFocus: `Bulk binding combs and covers for ${qty} copies`,
        secondaryKeywords: [`cost to bind ${qty} books`, `${qty} copy binding budget`, `per book binding supply cost`, `in-house vs copy shop ${qty} copies`],
      });
    }
  }
  fillFromCandidates("batch-binding-cost-print-shop", "informational", i5);
}

// Cluster 6 Info: wire-o-twin-loop-binding (135)
{
  const i6 = [];
  const wireTopics = [
    ["3-to-1-vs-2-to-1-pitch-wire-o-explained", "3:1 vs 2:1 Pitch Wire-O Binding Explained"],
    ["plastic-comb-vs-wire-o-binding-comparison", "Plastic Comb vs Wire-O Twin-Loop Binding Compared"],
    ["how-to-close-wire-o-spines-evenly", "How to Calibrate a Wire-O Closer Without Crushing Loops"],
    ["how-to-hide-the-wire-o-seam-inside-back-cover", "How to Hide the Wire-O Seam Inside the Back Cover"],
    ["wire-o-size-chart-by-sheet-count-and-mm", "Wire-O Diameter Chart by Sheet Count & Millimeters"],
    ["square-hole-vs-round-hole-wire-o-punches", "Square-Hole vs Round-Hole Wire-O Punch Patterns"],
    ["can-you-edit-or-reopen-wire-o-bound-books", "Can You Reopen or Swap Pages in a Wire-O Book?"],
    ["wire-o-crushing-during-mailing-prevention", "How to Ship Wire-O Proposals Without Crushing Spines"],
    ["how-to-cut-wire-o-spines-for-half-letter", "How to Cut Wire-O Spines for Half-Letter"],
    ["wire-o-margin-depth-calibration", "Wire-O Punch Margin Depth Calibration"],
    ["preventing-wire-o-spine-twisting", "How to Prevent Wire-O Spine Twisting"],
  ];
  const wireContexts = [
    ["executive-client-proposals", "Executive Client Proposals"],
    ["architectural-portfolios", "Architectural Portfolios"],
    ["20-lb-office-reports", "20 lb Office Reports"],
    ["24-lb-presentation-decks", "24 lb Presentation Decks"],
    ["28-lb-color-brochures", "28 lb Color Brochures"],
    ["thick-150-sheet-manuals", "Thick 150-Sheet Manuals"],
    ["slim-40-sheet-decks", "Slim 40-Sheet Decks"],
    ["wall-calendars", "Wall Calendars"],
    ["hardcover-notebooks", "Hardcover Notebooks"],
    ["10-mil-clear-fronts", "10-Mil Clear Fronts"],
    ["80-lb-leathergrain-backs", "80 lb Leathergrain Backs"],
    ["us-letter-32-loop", "US Letter (32-Loop / 21-Loop)"],
    ["iso-a4-34-loop", "ISO A4 (34-Loop / 23-Loop)"],
    ["50-copy-corporate-batches", "50-Copy Corporate Batches"],
    ["small-print-shops", "Small Print Shops"],
  ];
  for (const [tSlug, tTitle] of wireTopics) {
    for (const [cSlug, cName] of wireContexts) {
      i6.push({
        slug: `${tSlug}-${cSlug}`,
        primaryKeyword: `${tSlug.replace(/-/g, " ")} ${cName.toLowerCase()}`,
        title: `${tTitle} (${cName})`,
        metaDescription: `Technical twin-loop Wire-O guide covering ${tTitle.toLowerCase()} for ${cName}, including exact pitch tolerances and closer settings.`,
        searchIntentSummary: `Technical Wire-O guide for ${tTitle} with ${cName}.`,
        amazonProductFocus: `Wire-O binding machine and spines for ${cName}`,
        secondaryKeywords: [`${cName.toLowerCase()} wire-o specs`, `twin loop pitch guide`, `wire closer calibration`, `metal double loop binding`],
      });
    }
  }
  fillFromCandidates("wire-o-twin-loop-binding", "informational", i6);
}

// Cluster 7 Info: spiral-coil-binding-systems (135)
{
  const i7 = [];
  const coilTopics = [
    ["4-to-1-pitch-spiral-coil-size-chart", "4:1 Pitch Spiral Coil Size Chart (6 mm to 50 mm)"],
    ["plastic-comb-vs-spiral-coil-binding", "Plastic Comb vs 4:1 Spiral Coil Binding Compared"],
    ["how-to-crimp-spiral-coil-ends-cleanly", "How to Cut & Crimp Spiral Coil Ends So Coils Stay Locked"],
    ["how-to-use-an-electric-coil-inserter-roller", "How to Spin Coils Faster With an Electric Roller Inserter"],
    ["why-spiral-coils-bind-on-thick-books", "Why Spiral Coils Snag During Insertion & Oval-Hole Fixes"],
    ["4-to-1-vs-5-to-1-spiral-coil-pitch", "4:1 Pitch (44 Holes) vs 5:1 Pitch Spiral Coils Explained"],
    ["how-to-measure-book-thickness-for-spiral-coils", "How to Measure Book Thickness + 3 mm for Spiral Coils"],
    ["how-to-add-or-replace-pages-in-spiral-books", "How to Unspin & Replace Pages in a Spiral-Bound Book"],
    ["shipping-and-mailing-spiral-bound-manuals", "Shipping Spiral-Bound Manuals Safely"],
    ["choosing-spiral-coil-filament-thickness", "Spiral Coil Filament Thickness (0.060\" to 0.130\")"],
    ["clearing-jammed-spiral-coil-rollers", "How to Clean & Maintain Spiral Coil Friction Rollers"],
  ];
  const coilContexts = [
    ["cookbooks-and-kitchen-manuals", "Cookbooks & Kitchen Guides"],
    ["classroom-student-workbooks", "Classroom Workbooks"],
    ["sheet-music-and-songbooks", "Sheet Music & Songbooks"],
    ["field-service-handbooks", "Field Service Handbooks"],
    ["20-lb-copy-stacks", "20 lb Copy Stacks"],
    ["24-lb-and-28-lb-duplex-books", "24 lb & 28 lb Duplex Books"],
    ["65-lb-cardstock-planners", "65 lb Cardstock Planners"],
    ["15-mil-poly-covers", "15-Mil Frosted Poly Covers"],
    ["slim-50-sheet-notebooks", "Slim 50-Sheet Notebooks"],
    ["thick-250-sheet-manuals", "Thick 250-Sheet Manuals"],
    ["jumbo-400-sheet-catalogs", "Jumbo 400-Sheet Catalogs"],
    ["half-letter-digest-books", "Half-Letter Digest Books"],
    ["us-letter-44-hole-specs", "US Letter 44-Hole Specs"],
    ["50-copy-workshop-runs", "50-Copy Workshop Runs"],
    ["manual-hand-twisting-setup", "Manual Hand-Spinning Setup"],
  ];
  for (const [tSlug, tTitle] of coilTopics) {
    for (const [cSlug, cName] of coilContexts) {
      i7.push({
        slug: `${tSlug}-${cSlug}`,
        primaryKeyword: `${tSlug.replace(/-/g, " ")} ${cName.toLowerCase()}`,
        title: `${tTitle} (${cName})`,
        metaDescription: `Practical 4:1 spiral coil guide explaining ${tTitle.toLowerCase()} for ${cName}, including exact coil diameter math and crimping angles.`,
        searchIntentSummary: `Educational 4:1 spiral coil guide on ${tTitle} for ${cName}.`,
        amazonProductFocus: `4:1 spiral binding coils and inserters for ${cName}`,
        secondaryKeywords: [`${cName.toLowerCase()} spiral coil`, `4:1 coil sizing chart`, `coil crimper technique`, `lay flat 360 binding`],
      });
    }
  }
  fillFromCandidates("spiral-coil-binding-systems", "informational", i7);
}

// Cluster 8 Info: thermal-cinch-multi-system-binders (110)
{
  const i8 = [];
  const multiTopics = [
    ["thermal-binding-vs-plastic-comb-binding", "Thermal Binding vs Plastic Comb Binding Compared"],
    ["proclick-editable-spines-vs-plastic-combs", "ProClick Zip-Editable Spines vs 19-Ring Plastic Combs"],
    ["how-thermal-glue-spine-cooling-works", "How Thermal Binding Glue Strips Cure Without Loose Pages"],
    ["when-a-3-in-1-multi-binder-saves-money", "When a 3-in-1 Multi-System Binder Pays Off Over Single Units"],
    ["thermal-spine-sizing-chart-1-5mm-to-50mm", "Thermal Cover Spine Sizing Chart (1.5 mm to 50 mm)"],
    ["velobind-vs-comb-binding-for-legal-files", "VeloBind Hot-Knife Strips vs Plastic Combs for Legal Files"],
    ["how-to-rebind-or-swap-pages-in-thermal-books", "Can You Reheat & Swap Pages in a Thermal-Bound Report?"],
    ["interchangeable-die-maintenance-guide", "How to Swap & Store Interchangeable Punch Dies Safely"],
    ["proclick-3-to-1-hole-compatibility-guide", "ProClick 3:1 Pitch Compatibility With Wire-O Punches"],
    ["choosing-between-comb-wire-coil-and-thermal", "Comb vs Wire-O vs Coil vs Thermal Matrix"],
    ["warm-up-and-cooling-rack-timing", "Thermal Binder Warm-Up & Cooling Rack Timing"],
    ["editable-zip-spine-reopening-cycles", "How Many Reopen Cycles Zip Spines Handle"],
  ];
  const multiContexts = [
    ["corporate-board-reports", "Corporate Board Reports"],
    ["living-sop-manuals", "Frequently Updated SOP Manuals"],
    ["university-theses", "University Theses & Capstones"],
    ["legal-briefs-and-deeds", "Legal Briefs & Contracts"],
    ["small-print-shop-services", "Small Print-Shop Services"],
    ["accounting-year-end-books", "Accounting Year-End Books"],
    ["20-to-60-sheet-proposals", "20–60 Sheet Proposals"],
    ["100-to-250-sheet-manuals", "100–250 Sheet Manuals"],
    ["heavy-28lb-gloss-stock", "Heavy 28 lb Gloss Stock"],
    ["teacher-curriculum-binders", "Teacher Curriculum Binders"],
    ["in-house-50-copy-runs", "In-House 50-Copy Runs"],
  ];
  for (const [tSlug, tTitle] of multiTopics) {
    for (const [cSlug, cName] of multiContexts) {
      i8.push({
        slug: `${tSlug}-${cSlug}`,
        primaryKeyword: `${tSlug.replace(/-/g, " ")} ${cName.toLowerCase()}`,
        title: `${tTitle} (${cName})`,
        metaDescription: `Clear technical comparison of ${tTitle.toLowerCase()} for ${cName}, detailing spine durability, editability, and per-book cost.`,
        searchIntentSummary: `Educational multi-system and thermal binding guide for ${cName}.`,
        amazonProductFocus: `Thermal and editable binding systems for ${cName}`,
        secondaryKeywords: [`${cName.toLowerCase()} binding method`, `thermal vs comb specs`, `proclick spine compatibility`, `multi system binder guide`],
      });
    }
  }
  fillFromCandidates("thermal-cinch-multi-system-binders", "informational", i8);
}

// Cluster 9 Info: manuals-proposals-teacher-workbooks (110)
{
  const i9 = [];
  const docTopics = [
    ["how-to-bind-training-manuals-in-house", "How to Format, Punch & Bind Training Manuals In-House"],
    ["how-to-bind-winning-client-proposals", "How to Bind Executive Client Proposals That Lay Flat"],
    ["how-to-bind-classroom-student-workbooks", "How to Bind Durable Classroom Student Workbooks"],
    ["how-to-set-inner-gutter-margins-for-binding", "How to Set Word & PDF Gutter Margins for Comb Binding"],
    ["how-to-bind-landscape-spreadsheets-and-charts", "How to Punch & Bind Landscape Spreadsheets & Charts"],
    ["how-to-bind-recipes-and-kitchen-cookbooks", "How to Bind Splash-Resistant Kitchen Cookbooks"],
    ["how-to-bind-piano-and-choir-sheet-music", "How to Bind Sheet Music So Pages Never Flip Shut"],
    ["how-to-bind-legal-exhibits-with-tabs", "How to Bind Indexed Legal Exhibits With Mylar Tabs"],
    ["how-to-bind-half-letter-booklets-and-guides", "How to Trim & Bind Half-Letter 5.5x8.5 Field Booklets"],
    ["how-to-bind-homeschool-curriculum-packets", "How to Organize & Bind Homeschool Packets"],
    ["how-to-bind-annual-financial-statements", "How to Bind Annual Financial Statements"],
    ["how-to-bind-workshop-handout-booklets", "How to Bind Workshop Handout Booklets"],
  ];
  const docAngles = [
    ["19-ring-plastic-combs", "Using 19-Ring Plastic Combs"],
    ["3-to-1-wire-o-spines", "Using 3:1 Wire-O Spines"],
    ["4-to-1-spiral-coils", "Using 4:1 Spiral Coils"],
    ["0-5-inch-vs-0-75-inch-gutter", "0.5\" vs 0.75\" Gutter Math"],
    ["duplex-double-sided-printing", "Duplex Double-Sided Layouts"],
    ["clear-front-and-poly-backs", "Clear Front & Poly Backs"],
    ["5-tab-and-10-tab-dividers", "With 5-Tab & 10-Tab Dividers"],
    ["25-copy-team-runs", "For 25-Copy Team Runs"],
    ["50-copy-workshop-runs", "For 50-Copy Workshop Runs"],
    ["100-copy-department-runs", "For 100-Copy Department Runs"],
    ["thick-200-sheet-volumes", "For Thick 200-Sheet Volumes"],
  ];
  for (const [tSlug, tTitle] of docTopics) {
    for (const [aSlug, aName] of docAngles) {
      i9.push({
        slug: `${tSlug}-${aSlug}`,
        primaryKeyword: `${tSlug.replace(/-/g, " ")} ${aName.toLowerCase()}`,
        title: `${tTitle} — ${aName}`,
        metaDescription: `Step-by-step blueprint for ${tTitle.toLowerCase()} (${aName.toLowerCase()}), covering gutter margins, cover caliper, and smooth page turning.`,
        searchIntentSummary: `Document-specific binding workflow guide for ${tTitle} (${aName}).`,
        amazonProductFocus: `Binding supplies for ${tTitle}`,
        secondaryKeywords: [`${aName.toLowerCase()} binding`, `document gutter margin`, `bindery layout prep`, `office workbook binding`],
      });
    }
  }
  fillFromCandidates("manuals-proposals-teacher-workbooks", "informational", i9);
}

// Cluster 10 Info: paper-punches-trimmers-accessories (105)
{
  const i10 = [];
  const maintTopics = [
    ["how-to-lubricate-binding-machine-punch-dies", "How to Lubricate Binding Machine Punch Dies With Wax Paper"],
    ["how-to-fix-ragged-or-torn-punched-holes", "How to Fix Ragged, Half-Cut, or Torn Punched Holes"],
    ["how-to-trim-full-bleed-manuals-square", "How to Square-Trim Full-Bleed Manuals on a Stack Cutter"],
    ["how-to-round-cover-corners-for-durability", "How to Round PVC & Poly Cover Corners Cleanly"],
    ["how-to-punch-and-align-mylar-index-tabs", "How to Align 9x11 Mylar Index Tabs Inside Bound Manuals"],
    ["how-to-unstick-a-jammed-punch-handle", "How to Release a Stuck Binding Machine Punch Lever Safely"],
    ["how-to-jog-and-square-paper-stacks", "How to Jog Paper Stacks for Straight Holes"],
    ["how-to-replace-guillotine-cutting-sticks", "How to Rotate & Replace Guillotine Cutting Sticks"],
    ["how-to-store-binding-combs-by-size", "How to Organize Binding Combs by Millimeter Size"],
  ];
  const maintContexts = [
    ["20-lb-bond-stacks", "20 lb Bond Stacks"],
    ["24-lb-laser-reports", "24 lb Laser Reports"],
    ["28-lb-coated-gloss-sheets", "28 lb Coated Gloss Sheets"],
    ["65-lb-and-80-lb-cardstock", "65 lb & 80 lb Cardstock"],
    ["7-mil-and-10-mil-pvc-covers", "7-Mil & 10-Mil PVC Covers"],
    ["15-mil-frosted-poly-covers", "15-Mil Frosted Poly Covers"],
    ["laminated-pouch-sheets", "Laminated Pouch Sheets"],
    ["heavy-duty-19-hole-binders", "Heavy-Duty 19-Hole Binders"],
    ["21-hole-a4-comb-punches", "21-Hole A4 Comb Punches"],
    ["3-to-1-wire-o-dies", "3:1 Wire-O Punch Dies"],
    ["4-to-1-spiral-coil-dies", "4:1 Spiral Coil Dies"],
    ["12-inch-guillotine-cutters", "12-Inch Guillotine Cutters"],
    ["high-volume-100-book-runs", "High-Volume 100-Book Runs"],
    ["classroom-shared-machines", "Shared Classroom Machines"],
    ["preventive-monthly-upkeep", "Monthly Bindery Maintenance"],
  ];
  for (const [tSlug, tTitle] of maintTopics) {
    for (const [cSlug, cName] of maintContexts) {
      i10.push({
        slug: `${tSlug}-${cSlug}`,
        primaryKeyword: `${tSlug.replace(/-/g, " ")} ${cName.toLowerCase()}`,
        title: `${tTitle} (${cName})`,
        metaDescription: `Bindery maintenance and finishing tutorial explaining ${tTitle.toLowerCase()} for ${cName} to extend punch life and sharpen finished edges.`,
        searchIntentSummary: `Troubleshooting and bindery maintenance guide for ${tTitle} with ${cName}.`,
        amazonProductFocus: `Bindery maintenance and trimming tools for ${cName}`,
        secondaryKeywords: [`${cName.toLowerCase()} punch care`, `binding die maintenance`, `clean bindery trimming`, `fix ragged punched holes`],
      });
    }
  }
  fillFromCandidates("paper-punches-trimmers-accessories", "informational", i10);
}

// Wire reciprocal cluster links so 0 orphan pages exist (every page gets >= 2 inbound links + hub link)
const byCluster = new Map();
for (const item of plan) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, []);
  byCluster.get(item.cluster).push(item);
}

for (const [, items] of byCluster.entries()) {
  const trans = items.filter((i) => i.type === "transactional");
  const info = items.filter((i) => i.type === "informational");

  // Ring link within all items in cluster + cross-link info -> trans & trans -> info
  for (let idx = 0; idx < items.length; idx++) {
    const cur = items[idx];
    const next1 = items[(idx + 1) % items.length].slug;
    const next2 = items[(idx + 2) % items.length].slug;
    const crossPool = cur.type === "informational" ? trans : info;
    const cross1 = crossPool[idx % crossPool.length].slug;
    const cross2 = crossPool[(idx + 3) % crossPool.length].slug;
    const set = new Set([next1, next2, cross1, cross2].filter((s) => s !== cur.slug));
    cur.relatedClusterSlugs = Array.from(set).slice(0, 4);
  }
}

// Write compact 1-line-per-object JSON array to save tokens
const lines = [
  "[",
  ...plan.map((item, idx) => `  ${JSON.stringify(item)}${idx < plan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

const totalTrans = plan.filter((i) => i.type === "transactional").length;
const totalInfo = plan.filter((i) => i.type === "informational").length;
const totalImg = plan.filter((i) => i.requiresImage === true).length;

console.log(
  `Built data/seo-plan.json: ${plan.length} total URLs (${totalTrans} transactional, ${totalInfo} informational, ${totalImg} requiresImage:true).`
);
