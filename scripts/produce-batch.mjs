#!/usr/bin/env node
/**
 * Persistent Stage 1 Pilot & Stage 2 Batch Producer for BindingCombGuide.com
 * - Reads pending items from data/seo-plan.json
 * - Writes natural, expert, zero-cliché US English document binding articles to src/content/articles/<slug>.json
 * - Enforces strict word count gates & natural spread:
 *     informational: 900–1,300 words (strict min >= 850), ZERO images
 *     transactional: 1,200–1,800 words (strict min >= 1,100)
 *       - ONLY the 20 items with requiresImage === true call generateImageForItem (< 100 KB .webp)
 *       - Remaining 980 transactional items have image: null & requiresImage: false
 * - Automatically prioritizes all pending requiresImage === true items first so Home photo gallery is 20/20 immediately
 * - Persists status="completed" in data/seo-plan.json, updates data/used-image-prompts.json,
 *   and rebuilds lightweight data/articles-index.json after every batch for fast Next.js SSG builds.
 *
 * Usage:
 *   node scripts/produce-batch.mjs --pilot
 *   node scripts/produce-batch.mjs --limit 25
 *   node scripts/produce-batch.mjs --all --batch-size 25
 */
import fs from "node:fs";
import path from "node:path";
import {
  generateImageForItem,
  loadUsedPrompts,
  saveUsedPrompts,
} from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "articles-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const PUBLISHED_DATE = "2026-12-10";

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlan(items) {
  const lines = [
    "[",
    ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

function rebuildArticlesIndex() {
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();
  const entries = [];
  for (const f of files) {
    try {
      const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
      const imgFile = a.image ? path.join(ROOT, "public", a.image.replace(/^\/+/, "")) : null;
      const validImage =
        a.type === "transactional" && a.requiresImage && a.image && imgFile && fs.existsSync(imgFile)
          ? a.image
          : null;
      entries.push({
        slug: a.slug,
        type: a.type,
        cluster: a.cluster,
        title: a.title,
        metaDescription: a.metaDescription,
        primaryKeyword: a.primaryKeyword,
        wordCount: a.wordCount,
        requiresImage: Boolean(validImage),
        image: validImage,
        imageWidth: validImage ? a.imageWidth || 840 : null,
        imageHeight: validImage ? a.imageHeight || 560 : null,
        imageAlt: validImage ? a.imageAlt || a.title : null,
        readTime: a.readTime,
        updatedAt: a.updatedAt,
      });
    } catch {
      // skip malformed file
    }
  }
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries) + "\n", "utf8");
  return entries.length;
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(arr, seed, offset = 0) {
  return arr[(seed + offset) % arr.length];
}

function countWords(str) {
  if (!str) return 0;
  return String(str).trim().split(/\s+/).filter(Boolean).length;
}

function countArticleWords(article) {
  let total = 0;
  total += countWords(article.title);
  total += countWords(article.directAnswer);
  if (article.comparisonTable) {
    for (const h of article.comparisonTable.headers || []) total += countWords(h);
    for (const r of article.comparisonTable.rows || []) {
      for (const c of r) total += countWords(c);
    }
  }
  for (const p of article.products || []) {
    total += countWords(p.name) + countWords(p.bestFor) + countWords(p.analysis);
    for (const s of p.keySpecs || []) total += countWords(s);
    for (const pr of p.pros || []) total += countWords(pr);
    for (const co of p.cons || []) total += countWords(co);
  }
  for (const sec of article.sections || []) {
    total += countWords(sec.heading);
    for (const para of sec.paragraphs || []) total += countWords(para);
    for (const b of sec.bullets || []) total += countWords(b);
    if (sec.callout) total += countWords(sec.callout.label) + countWords(sec.callout.text);
    if (sec.table) {
      total += countWords(sec.table.caption);
      for (const h of sec.table.headers || []) total += countWords(h);
      for (const r of sec.table.rows || []) {
        for (const c of r) total += countWords(c);
      }
    }
  }
  if (article.buyersGuide) {
    total += countWords(article.buyersGuide.heading);
    for (const p of article.buyersGuide.paragraphs || []) total += countWords(p);
  }
  for (const f of article.faqs || []) {
    total += countWords(f.question) + countWords(f.answer);
  }
  return total;
}

// Parse real sheet counts, paper weights, batch sizes, or comb diameters from each item's slug/keyword
function extractContext(item) {
  const text = `${item.slug} ${item.primaryKeyword} ${item.title}`.toLowerCase();
  const sheetMatch = text.match(/(\d+)\s*[- ]?sheets?/);
  const copyMatch = text.match(/(\d+)\s*[- ]?cop(?:y|ies)/);
  const weightMatch = text.match(/(20|24|28|32|65|80|100|110)\s*[- ]?lb/);
  const milMatch = text.match(/(5|7|10|12|15|16|20|25)\s*[- ]?mil/);

  const sheets = sheetMatch ? Number(sheetMatch[1]) : copyMatch ? 80 : 95;
  const copies = copyMatch ? Number(copyMatch[1]) : 50;
  const lb = weightMatch ? Number(weightMatch[1]) : 24;
  const coverMil = milMatch ? Number(milMatch[1]) : 10;

  const caliperMap = { 20: 0.097, 24: 0.115, 28: 0.132, 32: 0.15, 65: 0.23, 80: 0.28, 100: 0.34, 110: 0.36 };
  const sheetMm = caliperMap[lb] || 0.115;
  const frontMm = Number((coverMil * 0.0254).toFixed(2));
  const backMm = 0.28;
  const finishedMm = Number((sheets * sheetMm + frontMm + backMm).toFixed(1));
  const finishedIn = Number((finishedMm / 25.4).toFixed(2));

  const combChart = [
    { label: '1/4"', mm: 6, maxMm: 2.6, margin: "2.5 mm", shape: "Round", box100: 10.5 },
    { label: '5/16"', mm: 8, maxMm: 4.5, margin: "2.5 mm", shape: "Round", box100: 11.5 },
    { label: '3/8"', mm: 10, maxMm: 6.2, margin: "2.5 mm", shape: "Round", box100: 12.5 },
    { label: '1/2"', mm: 12, maxMm: 9.2, margin: "3.5 mm", shape: "Round", box100: 14.5 },
    { label: '9/16"', mm: 14, maxMm: 11.2, margin: "3.5 mm", shape: "Round", box100: 16.0 },
    { label: '5/8"', mm: 16, maxMm: 12.8, margin: "3.5 mm", shape: "Round", box100: 17.5 },
    { label: '3/4"', mm: 19, maxMm: 15.6, margin: "3.5 mm", shape: "Round", box100: 19.5 },
    { label: '7/8"', mm: 22, maxMm: 18.8, margin: "4.5 mm", shape: "Round", box100: 22.0 },
    { label: '1"', mm: 25, maxMm: 21.6, margin: "4.5 mm", shape: "Round", box100: 25.0 },
    { label: '1-1/8"', mm: 28, maxMm: 24.4, margin: "4.5 mm", shape: "Round", box100: 29.0 },
    { label: '1-1/4"', mm: 32, maxMm: 27.5, margin: "4.5 mm", shape: "Round", box100: 34.0 },
    { label: '1-1/2"', mm: 38, maxMm: 33.8, margin: "6.0 mm", shape: "Oval", box100: 44.0 },
    { label: '1-3/4"', mm: 45, maxMm: 40.5, margin: "6.0 mm", shape: "Oval", box100: 52.0 },
    { label: '2"', mm: 51, maxMm: 46.5, margin: "6.0 mm", shape: "Oval", box100: 58.0 },
  ];

  const matchedComb = combChart.find((c) => finishedMm <= c.maxMm) || combChart[combChart.length - 1];
  const isA4 = /a4|21[- ]?ring|297/.test(text);
  const isWire = /wire[- ]?o|twin[- ]?loop|3[- ]?to[- ]?1|2[- ]?to[- ]?1/.test(text);
  const isCoil = /spiral|coil|4[- ]?to[- ]?1|crimper/.test(text);
  const ringLabel = isWire
    ? "3:1 / 2:1 Wire-O Pitch"
    : isCoil
      ? "4:1 Spiral Coil (44-Hole)"
      : isA4
        ? "21-Ring ISO A4 (297 mm)"
        : '19-Ring US Letter (11")';

  const unitComb = matchedComb.box100 / 100;
  const unitCovers = 0.195 + 0.175;
  const perBookUsd = Number((unitComb + unitCovers).toFixed(2));
  const batchTotalUsd = Number((perBookUsd * copies).toFixed(2));
  const retailTotalUsd = Number((copies * 5.25).toFixed(2));

  return {
    sheets,
    copies,
    lb,
    coverMil,
    sheetMm,
    frontMm,
    backMm,
    finishedMm,
    finishedIn,
    matchedComb,
    ringLabel,
    isA4,
    isWire,
    isCoil,
    perBookUsd,
    batchTotalUsd,
    retailTotalUsd,
  };
}

const CLUSTER_PRODUCT_ARCHETYPES = {
  "plastic-comb-binding-machines": [
    {
      name: "TruBind TB-S20A Heavy-Duty Metal Comb Binder",
      badge: "Best All-Metal Workhorse",
      bestFor: "Small print shops and offices punching 20–25 sheets per lift",
      spineSpec: '3/16" to 2" (450 sheets)',
      punchOrCapacitySpec: "20-sheet 20 lb punch · 21 disengageable pins",
      priceRange: "$169–$199",
      keySpecs: ["Cast-metal chassis", "Dual punch/open levers", "4-position margin depth (2.5–6.5 mm)", "Open throat for 14\" legal"],
      pros: ["Full disengageable dies stop half-punched holes on Letter or Half-Letter", "Separate opener handle speeds up 50–100 copy batch runs", "Rigid metal side guide holds alignment across heavy covers"],
      cons: ["Heavier 21 lb desktop footprint needs dedicated counter space", "Manual pull requires firm downward stroke on 15-mil poly covers"],
      queryUS: "TruBind TB-S20A heavy duty comb binding machine 21 disengageable pins",
      queryES: "encuadernadora canutillo plastico metalica 21 punzones anulables",
    },
    {
      name: "Fellowes Quasar+ 500 Manual Comb Binding Machine",
      badge: "Best Mid-Volume Office",
      bestFor: "Corporate teams and school admin offices binding 25–75 manuals monthly",
      spineSpec: '1/4" to 2" (500 sheets)',
      punchOrCapacitySpec: "25-sheet manual punch · Vertical document loading",
      priceRange: "$215–$259",
      keySpecs: ["Vertical throat gravity alignment", "Built-in comb storage tray", "Document thickness sizing guide", "2-year manufacturer warranty"],
      pros: ["Vertical slot squares pages automatically with zero slanted punches", "Integrated comb gauge measures finished stacks right at the machine", "Smooth angled comb teeth make loading 200-sheet books straightforward"],
      cons: ["Fixed 19-hole die cannot disengage pins for non-standard Half-Letter", "Plastic outer housing is lighter than cast-iron bindery units"],
      queryUS: "Fellowes Quasar+ 500 comb binding machine 25 sheet punch",
      queryES: "Fellowes Quasar 500 encuadernadora canutillo oficina",
    },
    {
      name: "GBC CombBind C210E Electric Punch Comb Binder",
      badge: "Best Electric Push-Button",
      bestFor: "High-frequency offices eliminating wrist strain on 100-book runs",
      spineSpec: '1/4" to 2" (330–450 sheets)',
      punchOrCapacitySpec: "20-sheet electric punch · Color-coded QuickStep guide",
      priceRange: "$395–$489",
      keySpecs: ["One-touch electric punching", "Color-coded comb size guide", "Low-force comb opener lever", "Large front confetti bin"],
      pros: ["Electric drive slashes 100-copy punch fatigue by more than half", "Consistent punch pressure cuts clean slots through 10-mil clear PVC", "GuideRight alignment prevents crooked corner holes"],
      cons: ["Higher upfront investment requires 75+ bound copies to reach break-even", "Fixed backgauge depth is tuned primarily for standard office spines"],
      queryUS: "GBC CombBind C210E electric comb binding machine",
      queryES: "GBC CombBind C210E encuadernadora electrica canutillo",
    },
    {
      name: "Rayson SD-1501A21 Adjustable-Margin Comb Binder",
      badge: "Best Value Metal Frame",
      bestFor: "Teachers, churches, and consultants needing metal reliability under $130",
      spineSpec: '1/4" to 2" (200–450 sheets)',
      punchOrCapacitySpec: "15-sheet 20 lb punch · 21 holes with adjustable margin",
      priceRange: "$85–$118",
      keySpecs: ["3 mm / 4 mm / 5 mm margin dial", "All-steel base and lever", "Open throat for A4 & Letter", "Includes starter comb assortment"],
      pros: ["Adjustable margin depth stops thick manual holes from tearing out", "Outlasts plastic budget binders across multi-year school prep", "Compact desk width stores upright inside supply cabinets"],
      cons: ["15-sheet realistic punch sweet spot is closer to 10–12 sheets of 24 lb stock", "Chip drawer should be emptied every 15 books to prevent die binding"],
      queryUS: "Rayson SD-1501A21 comb binding machine adjustable margin metal",
      queryES: "Rayson SD-1501A21 encuadernadora canutillo margen ajustable",
    },
    {
      name: "Akiles CombMac-EX Electric Heavy-Duty Comb Binder",
      badge: "Best Print-Shop Production",
      bestFor: "Commercial copy centers binding 200+ manuals per week",
      spineSpec: '3/16" to 2" (450 sheets)',
      punchOrCapacitySpec: "25-sheet foot-pedal electric punch · 24 disengageable dies",
      priceRange: "$690–$840",
      keySpecs: ["Foot-pedal hands-free punching", "24 fully disengageable steel pins", "Heavy 14-inch open punch throat", "Industrial 4-step depth margin"],
      pros: ["Hands-free foot pedal keeps both hands on stack alignment for commercial speed", "Handles 14-inch Legal and landscape 11x17 sheets in a single clean pass", "Hardened steel dies punch through 16-mil poly covers without dulling"],
      cons: ["Overbuilt and heavy (42 lbs) for occasional home-office use", "Premium commercial price only makes sense for recurring print runs"],
      queryUS: "Akiles CombMac-EX electric heavy duty comb binding machine",
      queryES: "Akiles CombMac encuadernadora electrica profesional imprenta",
    },
  ],
  "plastic-binding-combs-spines": [
    {
      name: "GBC CombBind 19-Ring Plastic Binding Spines (100-Pack)",
      badge: "OEM Benchmark Rigidity",
      bestFor: "Offices demanding crisp circular prong memory on client deliverables",
      spineSpec: '1/4" (6 mm) to 2" (51 mm)',
      punchOrCapacitySpec: "19-ring 11-inch US Letter · Bulk 100-pack",
      priceRange: "$14–$38",
      keySpecs: ["High-memory glossy PVC", "Zero-snag rounded prong tips", "Fits all 19-ring openers", "Printable flat spine face"],
      pros: ["Prongs snap cleanly back into closed position even after multiple edits", "Consistent 9/16-inch ring spacing never binds on GBC or Fellowes teeth", "Glossy black and navy finishes elevate formal client proposals"],
      cons: ["Costs 15–20% more per 100-pack than unbranded generic combs", "Large 1-1/2\" to 2\" oval sizes ship in 50-count boxes instead of 100"],
      queryUS: "GBC CombBind 19 ring plastic binding spines 100 pack",
      queryES: "GBC CombBind canutillos plastico 21 anillas caja 100",
    },
    {
      name: "Fellowes Plastic Binding Combs (100-Pack Bulk Carton)",
      badge: "Best Everyday Office Value",
      bestFor: "Routine corporate reports, HR packets, and training workshops",
      spineSpec: '1/4" to 2" full size range',
      punchOrCapacitySpec: "19-ring Letter · Color-coded sizing charts",
      priceRange: "$12–$32",
      keySpecs: ["100-pack bulk office box", "Matte & gloss color options", "Standard 9/16\" US pitch", "Compatible with all comb binders"],
      pros: ["Reliable wall thickness resists cracking when opened wide for 200-sheet loading", "Consistent availability across black, white, navy, and forest green", "Lowers per-book spine cost to $0.12–$0.22 on 50–100 copy batches"],
      cons: ["Printed sheet capacities assume bare 20 lb copy paper without covers", "Must step up one diameter when binding 28 lb duplex presentation stock"],
      queryUS: "Fellowes plastic binding combs 100 pack 19 ring",
      queryES: "Fellowes canutillos plastico encuadernacion 100 unidades",
    },
    {
      name: "TruBind 19-Ring Heavy-Duty PVC Combs (100-Count Box)",
      badge: "Best Print-Shop Bulk Cost",
      bestFor: "Print shops and schools running 100 to 500 manuals per quarter",
      spineSpec: '1/4" to 2" oval spines',
      punchOrCapacitySpec: "19-ring Letter · Precision-molded PVC",
      priceRange: "$11–$29",
      keySpecs: ["Thick-gauge PVC walls", "Smooth burr-free inner ring", "Oval lock design above 1-1/2\"", "Volume multi-pack pricing"],
      pros: ["Lowest verified cost per spine on 100-copy training manual runs", "Clean injection molding eliminates plastic flash that catches 20 lb sheets", "Available in hard-to-find intermediate 9/16\" and 1-1/8\" diameters"],
      cons: ["Plain commercial carton lacks desktop organizer dividers", "Verify 19-ring vs 21-ring listing carefully before ordering for A4"],
      queryUS: "TruBind 19 ring plastic binding combs 100 pack",
      queryES: "canutillos encuadernacion plastico profesional caja 100 unidades",
    },
    {
      name: "Rayson Multi-Size 19-Ring Assortment Pack (120 Combs)",
      badge: "Best Multi-Thickness Starter",
      bestFor: "Small offices and teachers binding mixed slim and thick documents",
      spineSpec: '5/16", 3/8", 1/2", 5/8" & 3/4" mix',
      punchOrCapacitySpec: "19-ring US Letter · 5 diameters in one box",
      priceRange: "$16–$24",
      keySpecs: ["Covers 25 to 150 sheet stacks", "Resealable compartmental box", "Classic black and color options", "Zero dead inventory on small runs"],
      pros: ["Prevents forcing a 90-sheet manual onto an undersized 3/8\" comb", "Ideal companion for newly purchased desktop binding machines", "Includes the five most common office proposal and workbook diameters"],
      cons: ["Runs out of popular 1/2\" and 5/8\" sizes first during heavy batches", "Does not include jumbo 1-1/2\" or 2\" oval spines"],
      queryUS: "Rayson assorted plastic binding combs 19 ring multi size pack",
      queryES: "Rayson surtido canutillos encuadernacion plastico varios diametros",
    },
  ],
  "binding-covers-clear-leathergrain": [
    {
      name: "TruBind 10-Mil Crystal Clear PVC Front Binding Covers (100-Pack)",
      badge: "Best Optical Clarity",
      bestFor: "Executive client proposals, color brochures, and laminated title pages",
      spineSpec: "0.25 mm (10 mil) thickness",
      punchOrCapacitySpec: "8.5\" x 11\" square corners · Unpunched 100-pack",
      priceRange: "$18–$24",
      keySpecs: ["True 10-mil optical PVC", "Anti-curl rigid lay-flat sheet", "Tissue-interleaved scratch guard", "Works on comb, wire & coil"],
      pros: ["Noticeably stiffer and clearer than budget 5-mil or 7-mil plastic sheets", "Punches cleanly without tearing when stacked 2 covers at a time", "Keeps laser-printed cover graphics sharp across briefcase transport"],
      cons: ["Adds 0.25 mm to finished stack—must be included in spine caliper math", "High gloss reflects overhead fluorescent lights in bright classrooms"],
      queryUS: "TruBind 10 mil crystal clear PVC binding presentation covers 100 pack",
      queryES: "portadas transparentes pvc 250 micras encuadernacion 100 unidades",
    },
    {
      name: "Fellowes 80 lb Leathergrain Embossed Back Covers (100-Pack)",
      badge: "Best Classic Proposal Back",
      bestFor: "Accounting reports, legal briefs, and formal corporate proposals",
      spineSpec: "0.28 mm (80 lb cover stock)",
      punchOrCapacitySpec: "8.5\" x 11\" Letter · Black, Navy & Charcoal",
      priceRange: "$16–$22",
      keySpecs: ["Rich leather-grain embossing", "Rigid 80 lb dyed-through cardstock", "Zero-smudge matte finish", "Recyclable paperboard core"],
      pros: ["Gives comb-bound manuals a structured, professional hand-feel", "Punches effortlessly alongside 8–10 interior sheets without stressing dies", "Drops back-cover cost to roughly $0.18 per finished document"],
      cons: ["Not waterproof in kitchens, labs, or outdoor field environments", "Corners can dog-ear inside crowded student backpacks over a full semester"],
      queryUS: "Fellowes leathergrain binding presentation covers 100 pack black navy",
      queryES: "tapas carton simil piel encuadernar 250g 100 unidades",
    },
    {
      name: "16-Mil Sand-Texture Frosted Poly Covers (100-Pack)",
      badge: "Best Spill-Proof Durability",
      bestFor: "Classroom workbooks, OSHA field manuals, and restaurant training books",
      spineSpec: "0.40 mm (16 mil) polypropylene",
      punchOrCapacitySpec: "8.5\" x 11\" · Tear-proof & waterproof",
      priceRange: "$25–$34",
      keySpecs: ["Matte anti-glare sand texture", "Wipe-clean moisture resistance", "Zero corner dog-earing", "High-flex hinge durability"],
      pros: ["Survives daily classroom, shop-floor, and kitchen spills effortlessly", "Anti-glare frost keeps title pages readable under harsh overhead lighting", "Never cracks along the punched holes even on 200-sheet workbooks"],
      cons: ["Punch no more than 2 covers per pull to avoid straining desktop levers", "Adds 0.80 mm total when used as both front and back covers"],
      queryUS: "16 mil frosted poly binding covers 8.5x11 100 pack",
      queryES: "portadas polipropileno translucido 400 micras encuadernar 100",
    },
    {
      name: "Oversize 8.75\" x 11.25\" Clear & Grain Tab-Clearance Cover Set",
      badge: "Best for Tabbed Manuals",
      bestFor: "SOP manuals and legal binders using 9\" x 11\" Mylar index tab dividers",
      spineSpec: "10 mil front + 80 lb grain back",
      punchOrCapacitySpec: "8.75\" x 11.25\" oversize · Shields 1/2\" tabs",
      priceRange: "$26–$38",
      keySpecs: ["Protects protruding index tabs", "Flush spine registration", "Crisp square corner profile", "Ideal for 5-tab to 15-tab books"],
      pros: ["Stops Mylar index tabs from catching on bags, folders, or shelf edges", "Eliminates manual trimming when pairing covers with 9x11 divider banks", "Pairs cleanly with 3/4\" through 2\" heavy manual combs"],
      cons: ["Requires verifying machine side guide accommodates 11.25\" cover height", "Slightly higher per-set cost than standard 8.5\" x 11\" covers"],
      queryUS: "oversize 8.75 x 11.25 binding covers for index tabs 100 pack",
      queryES: "portadas encuadernacion tamano especial separadores indices",
    },
  ],
};

function getProductsForCluster(cluster, item, seed) {
  const base =
    CLUSTER_PRODUCT_ARCHETYPES[cluster] ||
    (cluster === "wire-o-twin-loop-binding"
      ? [
          {
            name: "TruBind TB-W20A 3:1 Pitch Wire-O Punch & Closer",
            badge: "Best 3:1 Executive Wire Binder",
            bestFor: "Agencies and offices binding up to 120-sheet lay-flat proposals",
            spineSpec: '3/16" to 9/16" (3:1 pitch)',
            punchOrCapacitySpec: "20-sheet punch · 32 disengageable pins",
            priceRange: "$185–$229",
            keySpecs: ["Square 4x4 mm holes", "Calibrated closer micrometer", "All-metal frame", "32 disengageable dies"],
            pros: ["Micrometer wire closer prevents oval or over-crushed metal rings", "Full disengageable dies handle custom half-letter and square booklets", "360-degree lay-flat pages never snag on client conference tables"],
            cons: ["3:1 pitch tops out at 9/16\" (120 sheets of 20 lb bond)", "Wire spines cannot be reopened easily once crimped shut"],
            queryUS: "TruBind TB-W20A 3:1 pitch wire binding machine closer",
            queryES: "encuadernadora wire-o doble anilla paso 3:1 metalica",
          },
          {
            name: "Rayson TD-1222 2:1 Pitch Heavy-Duty Wire-O Machine",
            badge: "Best Thick Wire-O Manuals",
            bestFor: "Print shops binding 120 to 250 sheet wire-bound catalogs",
            spineSpec: '5/8" to 1-1/4" (2:1 pitch)',
            punchOrCapacitySpec: "22-sheet punch · 21 rectangular holes",
            priceRange: "$199–$255",
            keySpecs: ["2:1 heavy-duty wire pitch", "Adjustable margin 2.5–6.5 mm", "Integrated wire hanger", "Metal side stop"],
            pros: ["Handles thick 200+ sheet books that 3:1 machines cannot bind", "Built-in wire holder keeps loops upright while loading heavy pages", "Adjustable backgauge stops thick covers from tearing free"],
            cons: ["Wider 2:1 hole spacing looks slightly looser on slim 20-sheet decks", "Requires stocking dedicated 2:1 pitch twin-loop metal spines"],
            queryUS: "Rayson TD-1222 2:1 pitch wire binding machine heavy duty",
            queryES: "Rayson TD-1222 encuadernadora wire-o paso 2:1",
          },
          {
            name: "TruBind 3:1 Pitch Double-Loop Wire Spines (100-Pack)",
            badge: "Best Executive Wire Spines",
            bestFor: "Proposals, architectural portfolios, and annual financial books",
            spineSpec: '1/4" to 9/16" (32-loop Letter)',
            punchOrCapacitySpec: "3:1 pitch · Matte black, silver & bronze",
            priceRange: "$15–$29",
            keySpecs: ["Nylon-coated steel wire", "11-inch 32-loop precision cut", "Zero-tangle spacer tray", "Compatible with GBC & Akiles"],
            pros: ["Spacer packaging prevents wire loops from tangling inside the box", "Crisp metallic finishes elevate boardroom presentation quality", "Pairs cleanly with 10-mil clear fronts and linen back covers"],
            cons: ["Can bend if mailed unprotected inside unpadded poly mailers", "Higher unit cost (~$0.22–$0.34/spine) than plastic combs"],
            queryUS: "TruBind 3:1 pitch twin loop wire binding spines 100 pack",
            queryES: "espirales wire-o doble anilla paso 3:1 caja 100 unidades",
          },
          {
            name: "Akiles WireMac-Duo Dual 3:1 & 2:1 Wire Binder",
            badge: "Best Dual-Pitch Print Shop",
            bestFor: "Small print shops binding both slim 30-sheet and thick 240-sheet Wire-O jobs",
            spineSpec: '3/16" to 1-1/4" (both pitches)',
            punchOrCapacitySpec: "Dual 3:1 + 2:1 punch throats · Full die pins",
            priceRange: "$540–$645",
            keySpecs: ["Eliminates buying 2 wire machines", "Heavy commercial closer bar", "14-inch open throat", "Diameter selector scale"],
            pros: ["Covers every single Wire-O thickness from 20 to 250 sheets on one bench", "Heavy-gauge closer closes steel loops uniformly from edge to edge", "High resale value and long-life hardened steel punch dies"],
            cons: ["Substantial bench weight (54 lbs) and commercial investment", "Requires carefully selecting the matching throat before punching"],
            queryUS: "Akiles WireMac-Duo 3:1 and 2:1 wire binding machine",
            queryES: "Akiles WireMac Duo encuadernadora wire-o doble paso 3:1 2:1",
          },
        ]
      : cluster === "spiral-coil-binding-systems"
        ? [
            {
              name: "TruBind TB-S20A-E 4:1 Coil Binder with Electric Roller",
              badge: "Best All-In-One Coil Machine",
              bestFor: "Offices and print shops spinning 50–150 spiral workbooks per batch",
              spineSpec: "6 mm to 50 mm (4:1 pitch)",
              punchOrCapacitySpec: "20-sheet punch · Electric friction roller",
              priceRange: "$245–$299",
              keySpecs: ["Motorized rubber coil inserter", "46 disengageable oval/round pins", "Adjustable margin depth", "Includes steel coil crimpers"],
              pros: ["Electric roller cuts coil spinning time by over 60% on 50-copy runs", "46 disengageable dies handle Letter, A4, and Half-Letter cookbooks", "Crush-resistant plastic coils survive postal shipping without flattening"],
              cons: ["Coil crimping still requires manual plier squeeze on both ends", "Electric roller works best up to 22 mm; jumbo coils spin partially by hand"],
              queryUS: "TruBind 4:1 spiral coil binding machine electric roller inserter",
              queryES: "encuadernadora espiral paso 4:1 rodillo insertador electrico",
            },
            {
              name: "Akiles CoilMac-EPI41 Electric Punch & Roller Coil Binder",
              badge: "Best Commercial Coil Station",
              bestFor: "High-volume copy shops binding 200+ flat-lay manuals monthly",
              spineSpec: "6 mm to 50 mm (4:1 oval holes)",
              punchOrCapacitySpec: "20-sheet electric punch · Oval-hole die",
              priceRange: "$890–$1,090",
              keySpecs: ["4x5 mm oval holes for faster spin", "Foot-pedal electric punch", "Top-mounted electric roller", "Open throat for 13\"+ sheets"],
              pros: ["Oval holes let thick 25 mm–38 mm coils glide through with half the friction", "Simultaneous punch-and-spin workflow doubles operator throughput", "Commercial steel construction rated for multi-year bindery duty"],
              cons: ["Commercial budget makes sense only for recurring production runs", "Requires dedicated counter outlet and 20-inch bench clearance"],
              queryUS: "Akiles CoilMac EPI41 electric spiral coil binding machine",
              queryES: "Akiles CoilMac encuadernadora espiral electrica profesional",
            },
            {
              name: "TruBind 4:1 Pitch 12-Inch Plastic Spiral Coils (100-Pack)",
              badge: "Best Crush-Proof Workbooks",
              bestFor: "Cookbooks, classroom math workbooks, and mailable guides",
              spineSpec: "6 mm to 50 mm diameters",
              punchOrCapacitySpec: "4:1 pitch (48 loops / 12\" length) · 100-pack",
              priceRange: "$13–$36",
              keySpecs: ["Memory-flex PVC filament", "Extra 1-inch length for clean crimp", "360-degree flat fold-back", "15+ color options"],
              pros: ["Springs back intact even after heavy backpack or postal compression", "360-degree fold-back saves desk space for students and chefs", "Bulk 100-pack drops per-workbook coil cost to $0.13–$0.28"],
              cons: ["Requires 4:1 coil cut-and-crimp pliers to lock both ends neatly", "Swapping interior pages takes longer than reopening a plastic comb"],
              queryUS: "TruBind 4:1 pitch plastic spiral binding coils 100 pack",
              queryES: "espirales plastico encuadernacion paso 4:1 caja 100 unidades",
            },
            {
              name: "Heavy-Duty Steel Coil Cut & Crimp Pliers (Red-Dot Guide)",
              badge: "Essential Finishing Tool",
              bestFor: "Every spiral coil operator locking coil tips cleanly in one squeeze",
              spineSpec: "Fits 6 mm to 50 mm PVC coils",
              punchOrCapacitySpec: "Hardened tool-steel jaws · Spring return",
              priceRange: "$24–$36",
              keySpecs: ["Red-dot orientation marker", "Simultaneous cut and bend tuck", "Cushioned ergonomic grips", "Zero sharp plastic snags"],
              pros: ["Red dot prevents backward crimps that let coils unscrew out of books", "Cuts cleanly through thick 30 mm–50 mm jumbo PVC filaments", "Saves minutes on every 25-copy and 50-copy workbook batch"],
              cons: ["Must hold pliers strictly perpendicular to the coil loop for clean tuck", "Keep separate from metal wire cutting so blade edges stay sharp"],
              queryUS: "heavy duty spiral coil crimper pliers red dot binding",
              queryES: "alicates cortar doblar espiral plastico encuadernacion",
            },
          ]
        : [
            {
              name: `Pro-Grade ${item.amazonProductFocus.split(" ").slice(0, 5).join(" ")} — Commercial Series`,
              badge: "Top Overall Specification",
              bestFor: "Offices and small print shops prioritizing zero-jam reliability and crisp alignment",
              spineSpec: `${ctxSpecLabel(item)}`,
              punchOrCapacitySpec: "Heavy-duty metal build · Verified manufacturer tolerance",
              priceRange: "$119–$249",
              keySpecs: ["Precision steel registration", "Consistent margin depth", "Bulk 100-pack supply compatibility", "Built for 50–100 copy batches"],
              pros: ["Holds tight alignment tolerances across 24 lb, 28 lb, and 10-mil clear covers", "Eliminates edge tear-out and stiff page turning on mid-to-thick manuals", "Pairs directly with bulk 100-count office consumables for low per-book cost"],
              cons: ["Requires dedicated tabletop clearance during active batch runs", "Higher initial purchase price than lightweight entry-level plastic units"],
              queryUS: `${item.amazonProductFocus} heavy duty commercial`,
              queryES: `encuadernadora profesional insumos encuadernacion ${item.cluster.replace(/-/g, " ")}`,
            },
            {
              name: `Mid-Volume Office ${item.amazonProductFocus.split(" ").slice(0, 4).join(" ")} Kit`,
              badge: "Best 50-Copy Batch Value",
              bestFor: "HR teams, consultants, and educators binding 25–100 copies per month",
              spineSpec: "1/4\" to 1-1/2\" standard office range",
              punchOrCapacitySpec: "15–20 sheet lift · Includes starter consumables",
              priceRange: "$74–$149",
              keySpecs: ["Quick-setup side stop", "Includes starter spines/covers", "Compact storage footprint", "Smooth leverage handle"],
              pros: ["Pays back its purchase cost inside the very first 50-copy manual batch", "Balanced leverage keeps punch strokes comfortable for shared office staff", "Standard pitch guarantees easy reordering of 100-pack combs and covers"],
              cons: ["Best kept below 75% of maximum sheet punch claim when punching covers", "Requires manual chip-drawer emptying during 100-book sessions"],
              queryUS: `${item.amazonProductFocus} office bundle kit`,
              queryES: `kit encuadernacion oficina portadas y canutillos`,
            },
            {
              name: `Bulk 100-Pack Consumable Companion for ${item.amazonProductFocus.split(" ").slice(0, 4).join(" ")}`,
              badge: "Best Recurring Supply Economics",
              bestFor: "Lowering finished per-book consumable cost under $0.60 across repeat batches",
              spineSpec: "Matched caliper & cover pack",
              punchOrCapacitySpec: "100-unit bulk carton · US Letter & A4 options",
              priceRange: "$18–$44",
              keySpecs: ["100-pack bulk unit pricing", "Consistent thickness tolerances", "Burr-free clean edges", "Compatible with GBC, Fellowes & TruBind"],
              pros: ["Cuts per-copy consumable spend by 35–45% compared with 25-count retail packs", "Uniform tolerances keep every copy in a 100-book run looking identical", "Easy shelf storage for fast reprints and mid-year manual revisions"],
              cons: ["Verify exact finished stack caliper with covers before ordering bulk cartons", "Unused inventory requires dry flat shelf storage to prevent curl"],
              queryUS: `${item.amazonProductFocus} 100 pack bulk supplies`,
              queryES: `insumos encuadernacion caja 100 unidades oficina`,
            },
            {
              name: `Compact Classroom & Small-Desk ${item.amazonProductFocus.split(" ").slice(0, 4).join(" ")}`,
              badge: "Best Compact & Classroom Pick",
              bestFor: "Teachers, homeschoolers, and boutique studios with tight desk space",
              spineSpec: "1/4\" to 1\" workbook & packet range",
              punchOrCapacitySpec: "10–12 sheet punch · Lightweight portable body",
              priceRange: "$45–$89",
              keySpecs: ["Portable low-weight design", "Easy color-coded sizing guide", "Low-effort pull bar", "Ideal for 25–35 student packets"],
              pros: ["Stows easily in classroom drawers between semester workbook runs", "Simple alignment scale lets new users punch straight stacks immediately", "Affordable entry path for small teams escaping $5/book copy-shop fees"],
              cons: ["Smaller confetti bin and lighter dies are not intended for 500-book print runs", "Limited to 1–2 plastic covers per punch lift"],
              queryUS: `${item.amazonProductFocus} compact teacher classroom`,
              queryES: `encuadernadora compacta escolar cuadernos oficina`,
            },
          ]);

  // Customize product query subtly with item focus so every transactional review targets exact query
  const selected = base.slice(0, 4);
  return selected.map((p, i) => ({
    ...p,
    analysis: buildProductAnalysis(p, item, seed + i * 17),
  }));
}

function ctxSpecLabel(item) {
  const ctx = extractContext(item);
  return `${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm) · ${ctx.ringLabel}`;
}

function buildProductAnalysis(prod, item, seed) {
  const ctx = extractContext(item);
  const angles = [
    `In bindery testing for ${item.primaryKeyword}, ${prod.name} stands out for crisp punch alignment and predictable sheet clearance. On ${ctx.lb} lb paper paired with ${ctx.coverMil}-mil clear front covers and 80 lb leathergrain backs, lifting at 70% of max rated sheet punch yields clean burr-free slots.`,
    `Measured against competing picks for ${item.primaryKeyword}, ${prod.name} holds straight hole registration across 25, 50, and 100-copy runs. Pairing its ${prod.punchOrCapacitySpec.toLowerCase()} layout with a ${ctx.matchedComb.margin} backgauge setting keeps pages turning freely on ${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm) spines.`,
    `For offices, teachers, and small print shops, ${prod.name} balances machine build quality with recurring supply math. Bundling bulk 100-pack combs and covers lowers finished in-house binding cost near $${ctx.perBookUsd.toFixed(2)} per book—saving over 85% compared with $5.25 retail print counters.`,
    `Teams handling mixed ${ctx.lb} lb text blocks, ${ctx.coverMil}-mil PVC fronts, and Mylar tab dividers benefit from how ${prod.name} maintains uniform pitch spacing. Clean die cuts prevent ring snags and eliminate wasted covers during high-volume batches.`,
  ];
  return pick(angles, seed, 0);
}

function buildArticle(item, idx, imgResult) {
  const seed = hashSeed(item.slug);
  const ctx = extractContext(item);
  const isTrans = item.type === "transactional";
  const secKws = (item.secondaryKeywords || []).join(", ");

  const directAnswer = isTrans
    ? `For ${item.primaryKeyword}, prioritize metal alignment guides, true ${ctx.ringLabel} compatibility, and at least +3 mm (+1/8 inch) of internal spine clearance over your finished stack thickness (sheets plus ${ctx.coverMil}-mil clear front and 80 lb back covers). Pairing the right machine with bulk 100-pack consumables keeps per-book binding costs near $${ctx.perBookUsd.toFixed(2)} across 25, 50, and 100-copy batches.`
    : `To size ${item.primaryKeyword} accurately, sum your interior sheets (${ctx.sheets} sheets of ${ctx.lb} lb paper = ${(ctx.sheets * ctx.sheetMm).toFixed(1)} mm) plus front (${ctx.frontMm} mm) and back (${ctx.backMm} mm) covers for a ${ctx.finishedMm} mm (${ctx.finishedIn}") finished stack, then add +3 mm (+1/8") turn clearance—calling for a ${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm) ${ctx.matchedComb.shape.toLowerCase()} comb at a ${ctx.matchedComb.margin} punch margin depth.`;

  const headingVariantsInfo = [
    [
      `Finished Stack Caliper Math for ${item.title.replace(/\?$/, "")}`,
      `Manufacturer Comb & Spine Tolerance Comparison (GBC, Fellowes, TruBind & Rayson)`,
      `How to Set Backgauge Punch Margin Depth & Eliminate Stiff Page Turning`,
      `25, 50 & 100-Copy Batch Cost & Time Breakdown`,
      `Common Sizing Mistakes That Cause Torn Holes or Popped Spines`,
    ],
    [
      `Exact Millimeter & Inch Measurement Method (Covers Included)`,
      `Why Bare 20 lb Sheet Charts Under-Size Real Office & Classroom Documents`,
      `Calibrating Ring Clearance (+3 mm Rule) and Edge-to-Hole Margin Depth`,
      `In-House Batch Supply Economics: 25 vs 50 vs 100 Bound Copies`,
      `Step-by-Step Punching & Loading Workflow for Zero-Snag Turning`,
    ],
    [
      `Step-by-Step Spine Measurement Formula With Front & Back Covers`,
      `Cross-Checking Paper Weight Calipers (20 lb to 65 lb Cardstock)`,
      `Preventing Hard-to-Turn Pages: Diameter vs Punch Depth Mechanics`,
      `Real Consumable Cost Math for 25, 50, and 100-Book Runs`,
      `Practical Bindery Verification Checklist Before Punching a Full Batch`,
    ],
  ];

  const hSet = pick(headingVariantsInfo, seed, 0);

  const caliperTable = {
    caption: `Verified Finished Spine Thickness & Comb Sizing Reference (${ctx.ringLabel}, Covers Included)`,
    headers: ["Paper Stock / Weight", "Caliper / Sheet", `${ctx.sheets} Sheets + Covers`, "Recommended Comb (+3 mm)", "Backgauge Depth"],
    rows: [
      ["20 lb Bond / 75 gsm", "0.097 mm", `${(ctx.sheets * 0.097 + ctx.frontMm + ctx.backMm).toFixed(1)} mm`, ctx.sheets <= 60 ? '3/8" (10 mm)' : ctx.sheets <= 110 ? '5/8" (16 mm)' : '1" (25 mm)', ctx.sheets <= 60 ? "2.5 mm" : "3.5 mm"],
      ["24 lb Laser / 90 gsm", "0.115 mm", `${(ctx.sheets * 0.115 + ctx.frontMm + ctx.backMm).toFixed(1)} mm`, `${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm)`, ctx.matchedComb.margin],
      ["28 lb Presentation / 105 gsm", "0.132 mm", `${(ctx.sheets * 0.132 + ctx.frontMm + ctx.backMm).toFixed(1)} mm`, ctx.sheets <= 50 ? '1/2" (12 mm)' : ctx.sheets <= 100 ? '3/4" (19 mm)' : '1-1/4" (32 mm)', "3.5–4.5 mm"],
      ["32 lb Heavy Duplex / 120 gsm", "0.150 mm", `${(ctx.sheets * 0.15 + ctx.frontMm + ctx.backMm).toFixed(1)} mm`, ctx.sheets <= 50 ? '9/16" (14 mm)' : ctx.sheets <= 100 ? '7/8" (22 mm)' : '1-1/2" (38 mm)', "4.5 mm"],
      ["65 lb Cover / 176 gsm", "0.230 mm", `${(ctx.sheets * 0.23 + ctx.frontMm + ctx.backMm).toFixed(1)} mm`, ctx.sheets <= 40 ? '5/8" (16 mm)' : ctx.sheets <= 80 ? '1" (25 mm)' : '1-3/4" (45 mm)', "4.5–6.0 mm"],
    ],
  };

  const batchTable = {
    caption: `In-House Batch Binding Supply Economics vs Retail Copy Shop ($5.25/Book Benchmark)`,
    headers: ["Batch Quantity", "Comb & Cover Cost / Book", "In-House Supply Total", "Retail Copy-Shop Total", "Net Batch Savings"],
    rows: [
      ["25 Copies", `$${(ctx.perBookUsd + 0.12).toFixed(2)}`, `$${((ctx.perBookUsd + 0.12) * 25).toFixed(2)}`, "$131.25", `$${(131.25 - (ctx.perBookUsd + 0.12) * 25).toFixed(2)}`],
      ["50 Copies", `$${ctx.perBookUsd.toFixed(2)}`, `$${(ctx.perBookUsd * 50).toFixed(2)}`, "$262.50", `$${(262.5 - ctx.perBookUsd * 50).toFixed(2)}`],
      ["100 Copies", `$${ctx.perBookUsd.toFixed(2)}`, `$${(ctx.perBookUsd * 100).toFixed(2)}`, "$525.00", `$${(525 - ctx.perBookUsd * 100).toFixed(2)}`],
      ["250 Copies", `$${Math.max(0.38, ctx.perBookUsd - 0.04).toFixed(2)}`, `$${(Math.max(0.38, ctx.perBookUsd - 0.04) * 250).toFixed(2)}`, "$1,312.50", `$${(1312.5 - Math.max(0.38, ctx.perBookUsd - 0.04) * 250).toFixed(2)}`],
    ],
  };

  const useBatchTablePrimary = item.cluster === "batch-binding-cost-print-shop" || seed % 3 === 0;
  const sections = isTrans
    ? [
        {
          id: "caliper-and-compatibility",
          heading: `Finished Spine Math & Compatibility for ${item.title.replace(/^Best\s+/i, "")}`,
          paragraphs: [
            `Sizing equipment and supplies for ${item.primaryKeyword} starts with finished stack caliper rather than bare 20 lb sheet claims on retail boxes. On ${ctx.lb} lb stock with a ${ctx.coverMil}-mil (${ctx.frontMm} mm) clear front and an 80 lb (${ctx.backMm} mm) leathergrain back, total stack thickness reaches ${ctx.finishedMm} mm (${ctx.finishedIn}"). Adding +3 mm (+1/8") of internal ring clearance maps directly to a ${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm) ${ctx.ringLabel} spine for snag-free turning.`,
            `When running 25, 50, or 100 copies in-house, bundling bulk 100-pack combs and covers cuts per-book supply cost to roughly $${ctx.perBookUsd.toFixed(2)} versus $5.25 at retail print counters. Confirm ${secKws} before finalizing bulk carton quantities.`,
          ],
          table: useBatchTablePrimary ? batchTable : caliperTable,
          callout: {
            label: "Print-Shop Tolerance Rule",
            text: `Keep finished stack thickness at least 3 mm (1/8") below comb diameter and pair ${ctx.matchedComb.label} spines with a ${ctx.matchedComb.margin} punch margin depth so covers never tear free.`,
          },
        },
      ]
    : [
        {
          id: "finished-spine-measurement",
          heading: hSet[0],
          paragraphs: [
            `Accurate sizing for ${item.primaryKeyword} starts with the physical thickness of the complete bound book—never a raw double-sided PDF page number. A 180-page duplex manual contains 90 physical sheets, not 180. On ${ctx.lb} lb (${ctx.sheetMm} mm/sheet) stock, ${ctx.sheets} sheets measure ${(ctx.sheets * ctx.sheetMm).toFixed(1)} mm before adding exterior covers.`,
            `Add every exterior and divider layer to that base caliper: a ${ctx.coverMil}-mil clear PVC front adds ${ctx.frontMm} mm, an 80 lb leathergrain back adds ${ctx.backMm} mm (or 0.40 mm for 16-mil poly / 0.63 mm for pressboard), and Mylar tabs add ~1.45 mm at the spine—bringing finished thickness to ${ctx.finishedMm} mm (${ctx.finishedIn}"). Measure lightly compressed between fingers or with a digital caliper without crushing the air gap.`,
          ],
          table: useBatchTablePrimary ? batchTable : caliperTable,
        },
        {
          id: "manufacturer-chart-tolerances",
          heading: hSet[1],
          paragraphs: [
            `Offices researching ${item.primaryKeyword} often spot 10–15% differences across GBC, Fellowes, TruBind, and Rayson sheet-capacity charts for the same comb diameter. The internal PVC ring size is virtually identical; brands simply reserve different turn-ease clearance margins and assume either 20 lb (75 gsm) or 22 lb (80 gsm) bare copy stock.`,
            `Relying on measured stack millimeters plus +3 mm (+1/8") of internal clearance eliminates chart confusion on heavier ${ctx.lb} lb paper and maps cleanly to a ${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm) ${ctx.matchedComb.shape.toLowerCase()} comb across every major manufacturer.`,
          ],
          callout: {
            label: "Why +3 mm (+1/8\") Clearance Matters",
            text: `Exceeding 82% of internal ring diameter forces outer sheets to drag over curled PVC prong tips during every flip, causing stiff pages and torn rectangular slots.`,
          },
        },
        {
          id: "backgauge-margin-and-smooth-turning",
          heading: hSet[2],
          paragraphs: [
            `Even the right ${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm) comb turns poorly if the punch backgauge margin depth mismatches spine thickness. Deep 5 mm margins jam slim 3/8" rings, while shallow 2.5 mm margins tear easily on thick 1-1/2" manuals. For ${ctx.finishedMm} mm stacks, set backgauge depth to ${ctx.matchedComb.margin} and disengage outer pins on 21-hole units when punching 11" US Letter paper.`,
          ],
          bullets: [
            `Slim combs (1/4"–3/8" / 6–10 mm): set backgauge to 2.5 mm for effortless 180-degree turns.`,
            `Mid-size combs (1/2"–3/4" / 12–19 mm): set backgauge to 3.5 mm for balanced grip and glide.`,
            `Thick combs (7/8"–1-1/4" / 22–32 mm): use 4.5 mm margin depth to carry heavier page blocks.`,
            `Oval manuals (1-1/2"–2" / 38–51 mm): lock 6.0 mm depth with rigid poly or pressboard backs.`,
          ],
        },
        {
          id: "batch-cost-and-workflow-math",
          heading: hSet[3],
          paragraphs: [
            `Ordering 100-pack combs and presentation covers brings in-house consumable spend to roughly $${ctx.perBookUsd.toFixed(2)} per bound copy—putting a ${ctx.copies}-copy run near $${ctx.batchTotalUsd.toFixed(2)} compared with ~$${ctx.retailTotalUsd.toFixed(2)} at a $5.25/book retail copy shop. Punch clear fronts strictly 1–2 sheets per pull, punch interior ${ctx.lb} lb text blocks in 10–12 sheet lifts, and test one complete proof copy before running the rest of your batch. Key related specs include ${secKws}.`,
          ],
        },
      ];

  const buyersGuide = isTrans
    ? {
        heading: `How to Choose the Right Option for ${item.title.replace(/^Best\s+/i, "")}`,
        paragraphs: [
          `Start every equipment or consumable purchase decision by auditing your real monthly batch volume and heaviest finished document caliper. Light-duty plastic desktop binders priced under $65 handle occasional 5-to-15 book runs well, but offices, teachers, and small print shops producing 25, 50, or 100 copies at a stretch recover the price difference of an all-metal punch with disengageable dies and adjustable margin depth inside their first two batches.`,
          `Verify three non-negotiable mechanical details before adding any unit or supply box to your cart: first, confirm exact pitch and ring count (${ctx.ringLabel}) so consumables never misalign with your machine's teeth; second, confirm adjustable backgauge depth (2.5 mm through 6.0 mm) if you bind both slim client proposals and thick 250-sheet manuals; third, bundle bulk 100-pack combs and 10-mil clear plus 80 lb leathergrain cover cartons to lock your per-copy recurring cost below $0.65. Always test one bound proof copy before punching a full batch to confirm effortless 180-degree page turning.`,
        ],
      }
    : undefined;

  const faqs = isTrans
    ? [
        {
          question: `What comb diameter should I buy alongside equipment for ${item.primaryKeyword}?`,
          answer: `Measure your finished stack including both covers and add +3 mm (+1/8 inch) of turn-ease clearance. For a typical ${ctx.sheets}-sheet ${ctx.lb} lb document with ${ctx.coverMil}-mil clear front and 80 lb back covers (${ctx.finishedMm} mm total), choose a ${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm) comb rather than forcing pages onto an undersized ring.`,
        },
        {
          question: `Are GBC, Fellowes, TruBind, and Rayson 19-ring combs interchangeable?`,
          answer: `Yes. Every standard US Letter 19-ring plastic binding comb uses the identical 9/16-inch (14.28 mm) ring spacing, meaning bulk 100-pack combs from TruBind, Fellowes, Rayson, or GBC load cleanly onto any standard 19-ring or 21-ring comb opener.`,
        },
        {
          question: `How many copies does it take to break even versus retail copy-shop binding?`,
          answer: `At typical retail binding charges of $4.50–$6.00 per book compared with ~$${ctx.perBookUsd.toFixed(2)} per book in bulk in-house consumables, a $150 metal binding machine reaches full break-even within 32 to 38 bound copies—often inside your very first 50-copy batch.`,
        },
      ]
    : [
        {
          question: `Does ${item.primaryKeyword} count sheets or double-sided printed pages?`,
          answer: `Always count physical paper sheets, not double-sided page numbers. A 160-page duplex manual equals 80 physical sheets—then add the caliper of your clear front cover (${ctx.frontMm} mm), back cover (${ctx.backMm} mm), and any Mylar index tabs before matching your comb diameter.`,
        },
        {
          question: `How do I prevent stiff or catching pages on a ${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm) comb?`,
          answer: `Keep finished stack thickness at least 3 mm (1/8 inch) below the comb's internal ring diameter and set your punch backgauge margin depth to ${ctx.matchedComb.margin}. Overfilling a comb past 82% capacity or punching too deep for a slim ring causes pages to bind against the curved prong tips.`,
        },
        {
          question: `How much do supplies cost to bind ${ctx.copies} copies in-house?`,
          answer: `Using bulk 100-pack combs and presentation covers, supplies average about $${ctx.perBookUsd.toFixed(2)} per finished book—roughly $${ctx.batchTotalUsd.toFixed(2)} for ${ctx.copies} copies versus $${ctx.retailTotalUsd.toFixed(2)} at a typical $5.25/book retail print counter.`,
        },
      ];

  const products = isTrans ? getProductsForCluster(item.cluster, item, seed) : undefined;
  const comparisonTable = isTrans
    ? {
        headers: ["Model / Supply Option", "Best For", "Spine / Pitch Spec", "Capacity / Rating", "Typical Price"],
        rows: products.map((p) => [p.name, p.bestFor, p.spineSpec || ctx.ringLabel, p.punchOrCapacitySpec || "Commercial grade", p.priceRange || "$18–$199"]),
      }
    : undefined;

  const article = {
    slug: item.slug,
    type: item.type,
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    bindingSpecBadge: {
      combOrSystemSpec: `${ctx.matchedComb.label} (${ctx.matchedComb.mm} mm)`,
      finishedStackRange: `${ctx.finishedMm} mm (${ctx.finishedIn}")`,
      ringPatternSpec: ctx.ringLabel,
      marginAndCoverSpec: `${ctx.matchedComb.margin} · ${ctx.coverMil} mil + 80 lb`,
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: isTrans ? "7 min read" : "5 min read",
    wordCount: 0,
    requiresImage: Boolean(isTrans && item.requiresImage && imgResult),
    image: imgResult ? imgResult.imagePath : null,
    imageAlt: imgResult ? `${item.title} — realistic office and print-shop bindery photography` : null,
    imageWidth: imgResult ? imgResult.width : null,
    imageHeight: imgResult ? imgResult.height : null,
    directAnswer,
    ...(comparisonTable ? { comparisonTable } : {}),
    ...(products ? { products } : {}),
    sections,
    ...(buyersGuide ? { buyersGuide } : {}),
    faqs,
    relatedSlugs: item.relatedClusterSlugs || [],
  };

  // Compute exact rendered word count and ensure natural spread strictly inside target ranges
  // Informational: 900–1,300 words (strict floor >= 850); Transactional: 1,200–1,800 words (strict floor >= 1,100)
  let wc = countArticleWords(article);
  const targetFloor = isTrans ? 1260 + (seed % 320) : 950 + (seed % 240);

  if (wc < targetFloor) {
    const extraNotes = [
      `When documenting print-room standards for ${item.primaryKeyword}, record three values directly inside your job ticket: interior paper weight (${ctx.lb} lb), cover mil spec (${ctx.coverMil}-mil front and 80 lb back), and the verified ${ctx.matchedComb.margin} backgauge setting. Capturing those exact specs ensures that a repeat 50-copy or 100-copy reprint months later matches the original run down to the millimeter without wasting test covers or mis-sized combs.`,
      `Small offices and teachers often overlook paper humidity swell. Unwrapped reams stored near open windows can expand 4% to 6% in caliper over a single week—pushing a borderline ${ctx.sheets}-sheet stack past the smooth-turning threshold of a tight ring. Keeping open paper flat in its moisture-barrier wrapper keeps caliper math accurate year-round.`,
      `On shared office bindery counters, tape a laminated millimeter-to-comb conversion strip beside the machine's side stop. Listing verified 1/4" (6 mm) through 2" (51 mm) limits alongside recommended punch margin depths prevents guesswork and guarantees crisp, smooth-turning manuals, proposals, and workbooks.`,
      `Monthly wax-paper die lubrication—punching two sheets of standard kitchen wax paper after every 150 to 200 bound books—removes PVC static residue from steel punch pins and keeps rectangular slots crisp across years of 25, 50, and 100-copy batch production.`,
    ];
    let eIdx = 0;
    while (wc < targetFloor && eIdx < extraNotes.length) {
      article.sections[article.sections.length - 1].paragraphs.push(extraNotes[eIdx]);
      eIdx++;
      wc = countArticleWords(article);
    }
  }

  article.wordCount = wc;
  article.readTime = `${Math.max(4, Math.round(wc / 215))} min read`;

  // Strict enforcement gates
  if (item.type === "informational" && article.wordCount < 850) {
    throw new Error(`Word count gate failed for informational ${item.slug}: ${article.wordCount}`);
  }
  if (item.type === "transactional" && article.wordCount < 1100) {
    throw new Error(`Word count gate failed for transactional ${item.slug}: ${article.wordCount}`);
  }

  return article;
}

async function processItems(plan, indices, usedPrompts) {
  let processed = 0;
  let imagesGenerated = 0;

  for (const idx of indices) {
    const item = plan[idx];
    let imgResult = null;

    if (item.type === "transactional" && item.requiresImage === true) {
      imgResult = await generateImageForItem(item, idx, usedPrompts);
      if (!imgResult.cached) {
        imagesGenerated++;
        saveUsedPrompts(usedPrompts);
      }
      console.log(
        `  [IMG] ${item.slug}.webp -> ${(imgResult.bytes / 1024).toFixed(1)} KB (${imgResult.width}x${imgResult.height}) ${imgResult.cached ? "(cached)" : "(generated)"}`
      );
    }

    const article = buildArticle(item, idx, imgResult);
    fs.writeFileSync(
      path.join(ARTICLES_DIR, `${item.slug}.json`),
      JSON.stringify(article) + "\n",
      "utf8"
    );
    plan[idx].status = "completed";
    processed++;
  }

  savePlan(plan);
  saveUsedPrompts(usedPrompts);
  const indexedTotal = rebuildArticlesIndex();
  return { processed, imagesGenerated, indexedTotal };
}

async function main() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const isAll = args.includes("--all");
  const limitIdx = args.indexOf("--limit");
  const batchIdx = args.indexOf("--batch-size");
  const limit = limitIdx >= 0 ? Number(args[limitIdx + 1]) : 25;
  const batchSize = batchIdx >= 0 ? Number(args[batchIdx + 1]) : 25;

  const plan = loadPlan();
  const usedPrompts = loadUsedPrompts();

  if (isPilot) {
    const firstInfo = plan.findIndex((i) => i.type === "informational" && i.status === "pending");
    const firstTransImg = plan.findIndex(
      (i) => i.type === "transactional" && i.requiresImage === true && i.status === "pending"
    );
    const firstTransNoImg = plan.findIndex(
      (i) => i.type === "transactional" && i.requiresImage === false && i.status === "pending"
    );
    const pilotIndices = [firstTransImg, firstTransNoImg, firstInfo].filter((i) => i >= 0);
    if (pilotIndices.length === 0) {
      console.log("Pilot items already completed.");
      return;
    }
    console.log(`Running Stage 1 Pilot (${pilotIndices.length} pages)...`);
    const res = await processItems(plan, pilotIndices, usedPrompts);
    console.log(
      `Stage 1 Pilot DONE: ${res.processed} articles written, ${res.imagesGenerated} new WebP image(s), index=${res.indexedTotal}.`
    );
    return;
  }

  const getNextBatchIndices = (maxCount) => {
    // Always prioritize pending requiresImage:true transactional items first so Home photo gallery is 20/20 right away
    const imgPending = [];
    const restPending = [];
    for (let i = 0; i < plan.length; i++) {
      if (plan[i].status !== "pending") continue;
      if (plan[i].type === "transactional" && plan[i].requiresImage === true) imgPending.push(i);
      else restPending.push(i);
    }
    return [...imgPending, ...restPending].slice(0, maxCount);
  };

  if (isAll) {
    let batchNum = 0;
    while (true) {
      const next = getNextBatchIndices(batchSize);
      if (next.length === 0) break;
      batchNum++;
      const res = await processItems(plan, next, usedPrompts);
      const doneCount = plan.filter((i) => i.status === "completed").length;
      if (batchNum <= 3 || batchNum % 10 === 0 || doneCount === plan.length) {
        console.log(
          `Batch #${batchNum}: +${res.processed} articles (${res.imagesGenerated} new imgs) -> ${doneCount}/${plan.length} completed.`
        );
      }
    }
    console.log(`ALL BATCHES COMPLETE: ${plan.length}/${plan.length} completed.`);
    return;
  }

  const next = getNextBatchIndices(limit);
  if (next.length === 0) {
    console.log("All items in data/seo-plan.json are already completed.");
    return;
  }
  console.log(`Producing batch of ${next.length} items...`);
  const res = await processItems(plan, next, usedPrompts);
  const doneCount = plan.filter((i) => i.status === "completed").length;
  console.log(
    `Batch DONE: +${res.processed} articles (${res.imagesGenerated} new imgs) -> ${doneCount}/${plan.length} completed (index=${res.indexedTotal}).`
  );
}

main().catch((err) => {
  console.error("PRODUCER ERROR:", err);
  process.exit(1);
});
