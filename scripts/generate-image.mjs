#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for BindingCombGuide.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `bindingcombguide-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/bindingcombguide-images";
const TOKEN = process.env.BCG_IMG_TOKEN || "bcg-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level perspective across a bright print-shop bindery counter",
  "50mm shallow depth-of-field close-up highlighting crisp 19-ring plastic comb prongs and punched sheets",
  "three-quarter editorial angle across an organized corporate office reprographics desk",
  "clean 45-degree tabletop perspective showing neatly stacked manuals and binding covers",
  "40mm diagonal interior shot capturing a classroom prep bench beside bound student workbooks",
  "85mm crisp macro detail focusing on glossy 10-mil clear cover sheen and textured leathergrain spine",
  "low-angle industrial workshop shot highlighting solid cast-metal punch levers and steel die throats",
  "side-profile studio framing showing a bound workbook opening completely flat at 360 degrees",
  "overhead flat-lay arrangement on a warm birch worktable with stainless caliper and sorted combs",
  "three-quarter close perspective capturing precision twin-loop wire rings and crisp tab dividers",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through tall north-facing office windows",
  "crisp neutral 5000K architectural studio daylight with soft realistic contact shadows",
  "warm late-afternoon natural side-light angled gently across matte wood benches",
  "bright overcast daylight illuminating glossy PVC covers and brushed aluminum trim",
  "balanced modern print-studio overhead task illumination reflecting cleanly off steel levers",
  "clean Scandinavian natural window light emphasizing crisp white 24 lb laser paper edges",
  "warm school classroom daylight mixed with soft natural skylight reflection",
  "directional editorial studio softbox lighting highlighting deep embossed leathergrain texture",
];

const SETTINGS = [
  "contemporary boutique print-shop bindery with heavy maple butcher-block work counter",
  "modern corporate office copy room with pale oak cabinets and brushed steel shelf",
  "sunlit elementary teacher prep room with clean laminated desk and colorful storage bins",
  "architectural design studio counter beside drafting tools and neatly aligned proposal decks",
  "minimalist home office study desk with matte dark blotter and organized supply trays",
  "clean university curriculum department workroom with crisp white shelving",
  "legal and consulting firm conference prep area with warm walnut tabletop",
  "bright engineering office finishing station beside neat stacks of specification binders",
  "airy craft and bookbinding studio bench with green self-healing cutting mat",
  "executive administrative desk with warm stone surface and minimalist aluminum lamp",
];

const PALETTES = [
  "matte charcoal black, crisp snow-white paper, warm birch wood, subtle brass accent",
  "deep navy blue, optical clear sheen, brushed steel silver, warm limestone beige",
  "industrial slate gray, crimson and cobalt accent combs, natural oak, clean ivory",
  "burgundy leathergrain, crisp white bond paper, dark espresso table, muted brass",
  "anodized brushed silver, matte black wire rings, cool concrete gray, soft daylight white",
  "pastel translucent frosted poly, soft teal and amber spines, pale maple wood",
  "deep forest charcoal, metallic bronze twin-loop wire, warm cream cotton sheets",
  "classic monochrome black and white office paper, warm honey walnut counter, steel gray",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 64; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 63) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const actionByCluster = {
    "plastic-comb-binding-machines": "solid metal comb binding equipment arranged beside neatly punched white paper stacks and black plastic combs",
    "plastic-binding-combs-spines": "clean rows of 19-ring and oval plastic binding combs sorted by diameter alongside neatly bound manuals",
    "binding-covers-clear-leathergrain": "fanned crystal-clear PVC front sheets and embossed leathergrain report back covers resting cleanly on a prep table",
    "spine-sizing-page-turn-math": "digital caliper measuring finished stack thickness with covers beside cleanly aligned comb spines",
    "batch-binding-cost-print-shop": "production batch of neatly bound corporate manuals flanked by bulk boxes of combs and presentation covers",
    "wire-o-twin-loop-binding": "twin-loop wire binding punch and metallic double-loop spines beside a flat-open executive proposal",
    "spiral-coil-binding-systems": "4:1 pitch spiral coil machine with roller inserter and flexible plastic coils beside a 360-degree open workbook",
    "thermal-cinch-multi-system-binders": "versatile multi-system binding station with sample comb, wire, and editable zip-bound reports",
    "manuals-proposals-teacher-workbooks": "neatly bound training manuals and color-coded classroom workbooks arranged cleanly for distribution",
    "paper-punches-trimmers-accessories": "heavy steel guillotine stack paper trimmer and reinforced laminated Mylar tab dividers on a bindery counter",
  };
  const action =
    actionByCluster[item.cluster] ||
    "document binding machines, plastic combs, and bound manuals arranged cleanly on a bright worktable";
  const prompt = `${subject}, ${action}, ${chosen.angle}, set in a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 28) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 28, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation is strictly prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      return {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
    }
  }

  // HARD PROJECT-WIDE IMAGE CAP GUARD (MAX_TOTAL_IMAGES = 20)
  const existingDiskCount = countExistingImagesOnDisk();
  const existingLoggedSlugs = new Set(usedPrompts.map((u) => u.slug));
  if (
    existingDiskCount >= MAX_TOTAL_IMAGES ||
    (!existingLoggedSlugs.has(item.slug) && existingLoggedSlugs.size >= MAX_TOTAL_IMAGES)
  ) {
    throw new Error(
      `STRICT IMAGE CAP REACHED (${existingDiskCount}/${MAX_TOTAL_IMAGES} on disk, ${existingLoggedSlugs.size}/${MAX_TOTAL_IMAGES} logged): Blocking API call for ${item.slug}`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000, 40000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-bcg-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(String(err))) throw err;
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Optimized image still >= 100 KB (${opt.bytes} bytes) for ${item.slug}`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const record = {
    slug: item.slug,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    prompt: parts.prompt,
    model: data.model || "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = record;
  else usedPrompts.push(record);

  return {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    cached: false,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const idx = plan.findIndex((i) => i.slug === slug);
  if (idx < 0) {
    console.error(`Slug not found in data/seo-plan.json: ${slug}`);
    process.exit(1);
  }
  const used = loadUsedPrompts();
  const result = await generateImageForItem(plan[idx], idx, used);
  saveUsedPrompts(used);
  console.log(JSON.stringify(result, null, 2));
}
