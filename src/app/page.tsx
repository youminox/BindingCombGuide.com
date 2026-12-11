import Link from "next/link";
import BindingCombCalculator from "@/components/BindingCombCalculator";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { BINDING_CATALOG } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const TICKER_ROW_1 = [
  '19-Ring US Letter (11") & 21-Ring A4 Comb Specs',
  'Finished Stack + Covers + 3 mm Turn Clearance Rule',
  '25, 50 & 100 Copy Batch Cost Calculator ($0.42–$0.85/Book)',
  'GBC, Fellowes, TruBind & Rayson Capacity Charts',
  'Backgauge Margin Depth (2.5 mm to 6.0 mm) Calibration',
  '7 mil / 10 mil Clear PVC + 80 lb Leathergrain Covers',
  '3:1 & 2:1 Wire-O Twin-Loop vs 4:1 Spiral Coil Specs',
  'Zero-Jam Manual & Electric Punch Buying Guides',
];

const TICKER_ROW_2 = [
  "Manuals, Client Proposals & Classroom Workbooks",
  "Prevent Stiff & Catching Bound Pages",
  "20 lb, 24 lb, 28 lb & 32 lb Paper Caliper Tables",
  "Oval 1-1/2\" to 2\" Heavy-Manual Spines",
  "In-House Batch ROI vs Retail Copy Shop",
  "Pre-Punched 19-Hole Mylar Index Tab Dividers",
  "Amazon US & EU Verified Machines + Consumables",
];

const HOME_FAQS = [
  {
    q: "How do I choose the right binding comb size for a finished manual with covers?",
    a: "Measure the finished stack thickness including your interior pages, clear front cover, back cover, and any index tab dividers, then add 3 mm (1/8 inch) of turn-ease clearance. For example, 85 sheets of 24 lb laser paper (9.8 mm) plus a 10 mil clear front (0.25 mm) and 80 lb leathergrain back (0.28 mm) equals 10.3 mm—requiring a 9/16-inch (14 mm) or 5/8-inch (16 mm) plastic comb so pages turn smoothly without catching.",
  },
  {
    q: "Why are pages hard to turn in my comb-bound document?",
    a: "Stiff page turning happens for two reasons: either the comb diameter is sized too tightly to the compressed stack without +3 mm of ring clearance, or the machine's backgauge punch margin depth is set too deep (for example punching at 5 mm depth for a slim 3/8-inch comb). Stepping up one comb diameter and matching margin depth to spine size fixes page binding immediately.",
  },
  {
    q: "How much does it cost to bind a batch of 25, 50, or 100 copies in-house?",
    a: "When buying 100-pack plastic combs ($12–$25), 100-pack 10 mil clear front covers (~$19), and 100-pack leathergrain backs (~$17.50), your finished consumable cost is roughly $0.48 to $0.68 per bound manual—about $24–$34 for 50 copies or $48–$68 for 100 copies, compared with $250 to $650 at a retail print counter.",
  },
  {
    q: "What is the difference between 19-ring and 21-ring plastic binding combs?",
    a: "Both use the identical 9/16-inch (14.28 mm) hole spacing pitch. Standard 19-ring combs measure 11 inches long for US Letter documents, while 21-ring combs measure 297 mm for ISO A4 paper. On any 21-hole comb machine with disengageable punch pins, simply pull out pins 20 and 21 to punch clean US Letter sheets with zero half-punched edge notches.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  // STRICT RULE: ONLY the 20 transactional articles with verified local < 100 KB .webp images
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, { trans: number; info: number }>();
  for (const a of allArticles) {
    const cur = clusterCounts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    clusterCounts.set(a.cluster, cur);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Interactive binding comb diameter calculator and 25/50/100-copy batch binding cost estimator for offices, teachers, and small print shops.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO AURORA + INTERACTIVE SPINE & BATCH COST CALCULATOR (prunex1.com 60fps Engine) */}
      <section className="hero pb-16 pt-12 sm:pt-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              Finished Stack + Covers Math · Manufacturer Comb Charts · 25 / 50 / 100 Batch Cost
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Choose the Exact Binding Comb.{" "}
              <span className="text-gradient">Price Any 25, 50, or 100-Copy Batch.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Built for offices, teachers, and small print shops. Calculate exact comb diameter from
              your finished document thickness (covers and tabs included), set the right punch
              margin depth, and compare binding machines paired with bulk consumables.
            </p>
          </div>

          <div className="mt-10">
            <BindingCombCalculator />
          </div>

          {/* Precision Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { stat: "+3 mm Rule", label: "Jam-Free Page-Turn Clearance" },
              { stat: "1,000 Reviews", label: "Machines, Combs & Covers" },
              { stat: "1,500 Guides", label: "Spine Math & Batch Costs" },
              { stat: "25 / 50 / 100", label: "Real Bulk Copy Economics" },
            ].map((m) => (
              <div
                key={m.label}
                data-reveal
                className="rounded-2xl border border-white/12 bg-white/8 p-4 text-center backdrop-blur-md"
              >
                <div className="font-display text-2xl font-extrabold text-white">{m.stat}</div>
                <div className="mt-1 text-xs font-medium text-slate-300">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DUAL MARQUEE TICKER (prunex1.com 60fps Engine) */}
      <div className="border-b border-[#e2ddd2] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#0b1820]/85"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#d97706] to-[#0369a1]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-semibold uppercase tracking-[0.14em] text-[#b45309]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. OBLIGATORY HOME VISUAL GALLERY — STRICTLY ONLY THE 20 TRANSACTIONAL ARTICLES WITH VERIFIED < 100 KB .WEBP IMAGES */}
      {photoComparisons.length > 0 && (
        <section id="featured-comparisons" className="wrap py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow" data-reveal>
                Illustrated Buyer&apos;s Comparisons · Verified Studio Photography
              </span>
              <SplitHeading
                text="Top-Tested Binding Machines,"
                accent={{ text: "Combs & Cover Packs", className: "text-[#b45309]" }}
                className="section-title mt-2"
              />
              <p className="mt-3 text-base text-[#475569]" data-reveal>
                Explore our {photoComparisons.length} flagship photo-illustrated commercial reviews
                pairing office, classroom, and print-shop binding machines with recurring combs,
                clear PVC covers, Wire-O spines, spiral coils, and stack cutters.
              </p>
            </div>
            <Link href="/guides/" className="btn btn-ghost text-sm" data-magnetic>
              Browse All 1,000 Comparisons →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art, idx) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                data-reveal
                data-reveal-delay={String(idx % 4)}
                className="card spot group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#0b1820]">
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading={idx < 4 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0b1820]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                    Buyer&apos;s Guide
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-extrabold leading-snug text-[#0b1820] group-hover:text-[#b45309]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-[#0b1820]">
                    <span>Compare Specs</span>
                    <span className="text-[#b45309] transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. ANATOMY OF A JAM-FREE BOUND DOCUMENT (Dark High-Contrast Section from prunex1.com) */}
      <section className="relative isolate overflow-hidden bg-[#0b1820] py-20 text-white">
        <div className="hero-grid opacity-45" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow !text-amber-300" data-reveal>
              Why Bound Pages Snag or Turn Effortlessly
            </span>
            <SplitHeading
              text="Four Bindery Specs That Keep"
              accent={{ text: "Manuals Laying Flat & Turning Clean", className: "text-gradient" }}
              className="section-title mt-3 !text-white"
            />
            <p className="mt-4 text-base leading-relaxed text-slate-300" data-reveal>
              Sheet counts printed on comb boxes assume bare 20 lb copy paper. Once you step up to
              24 lb laser stock, add 10 mil clear fronts, leathergrain backs, and Mylar section
              tabs, finished thickness grows by 25–45%—requiring real caliper math.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                {
                  step: "01",
                  title: "Finished Stack Caliper",
                  desc: "Sum interior sheet caliper + front clear cover (0.18–0.38 mm) + rigid back cover (0.28–0.63 mm) before sizing.",
                },
                {
                  step: "02",
                  title: "+3 mm (+1/8\") Turn Clearance",
                  desc: "Keep finished stack below 80% of internal ring diameter so outer sheets arc freely across the comb spine.",
                },
                {
                  step: "03",
                  title: "Backgauge Margin Depth",
                  desc: "Use 2.5 mm punch depth for 1/4\"–3/8\" combs, 3.5 mm for mid-sizes, and 4.5–6.0 mm on thick 1\"–2\" manuals.",
                },
                {
                  step: "04",
                  title: "Bulk Carton Unit Math",
                  desc: "Pair a metal punch machine with 100-pack combs and covers to bind 50–100 copies for ~$0.52 per finished book.",
                },
              ].map((layer) => (
                <div key={layer.step} className="glass p-4" data-reveal>
                  <span className="font-mono text-xs font-extrabold text-amber-300">
                    SPEC {layer.step}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-white">{layer.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{layer.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <AmazonProductCard product={BINDING_CATALOG.HEAVY_DUTY_COMB_MACHINE} />
            <AmazonProductCard product={BINDING_CATALOG.PLASTIC_COMB_ASSORTMENT_100PK} compact />
          </div>
        </div>
      </section>

      {/* 5. BENTO GRID OF ALL 10 BINDING SILOS (<= 3 Clicks Crawl Architecture) */}
      <section className="wrap py-20">
        <div className="mb-10 max-w-2xl">
          <span className="eyebrow" data-reveal>
            10 Specialized Bindery Hubs · 0 Orphan Pages
          </span>
          <SplitHeading
            text="Every Machine, Comb Diameter,"
            accent={{ text: "Cover Spec & Batch Cost Indexed", className: "text-[#b45309]" }}
            className="section-title mt-2"
          />
        </div>

        <div className="grid auto-rows-[minmax(190px,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c, idx) => {
            const counts = clusterCounts.get(c.id) || {
              trans: c.transactionalTarget,
              info: c.informationalTarget,
            };
            const isHeroTile = idx === 0;
            const isWide = idx === 1 || idx === 4 || idx === 5;
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                data-reveal
                data-reveal-delay={String(idx % 4)}
                className={`card spot group flex flex-col p-6 ${
                  isHeroTile
                    ? "spot-dark border-transparent bg-gradient-to-br from-[#0b1820] via-[#132c3d] to-[#7c370d] text-white md:col-span-2 lg:row-span-2"
                    : ""
                } ${isWide ? "lg:col-span-2" : ""}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                      isHeroTile
                        ? "bg-white/15 text-amber-300"
                        : "bg-[#f2efe7] text-[#b45309]"
                    }`}
                  >
                    {c.eyebrow}
                  </span>
                  <span
                    className={`font-mono text-xs font-bold ${
                      isHeroTile ? "text-[#34d399]" : "text-[#475569]"
                    }`}
                  >
                    {counts.trans + counts.info} guides
                  </span>
                </div>
                <h3
                  className={`mt-4 font-display font-extrabold ${
                    isHeroTile ? "text-2xl sm:text-3xl text-white" : "text-xl text-[#0b1820]"
                  }`}
                >
                  {c.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isHeroTile ? "text-slate-200" : "text-[#475569]"
                  }`}
                >
                  {c.description}
                </p>
                <div
                  className={`mt-auto flex items-center justify-between pt-5 text-xs font-bold ${
                    isHeroTile ? "text-amber-300" : "text-[#b45309]"
                  }`}
                >
                  <span>
                    {counts.trans} Reviews · {counts.info} Technical Guides
                  </span>
                  <span className="transition-transform group-hover:translate-x-1">Explore →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. FEATURED INFORMATIONAL GUIDES (Clean Typographic Cards, 0 Images) */}
      {featuredInfo.length > 0 && (
        <section className="border-y border-[#e2ddd2] bg-white py-20">
          <div className="wrap">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow" data-reveal>
                  Spine Measurement &amp; Batch Formulas
                </span>
                <SplitHeading
                  text="Popular Bindery &"
                  accent={{ text: "Sizing Guides", className: "text-[#b45309]" }}
                  className="section-title mt-2"
                />
              </div>
              <Link href="/guides/" className="btn btn-ghost text-sm">
                View All 1,500 Guides →
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredInfo.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal
                  className="card spot flex flex-col justify-between p-6"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#f2efe7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#b45309]">
                      Technical Guide · {art.readTime}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#0b1820]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475569]">
                      {art.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#b45309]">
                    Read exact sizing guide →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FAQ ACCORDION */}
      <section className="wrap py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.4fr]">
          <div>
            <span className="eyebrow" data-reveal>
              Quick Bindery Answers
            </span>
            <SplitHeading
              text="Common Comb Sizing &"
              accent={{ text: "Batch Cost Questions", className: "text-[#b45309]" }}
              className="section-title mt-2"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#475569]" data-reveal>
              Unsure whether a 110-sheet 24 lb training manual needs a 5/8&quot; or 3/4&quot; comb,
              or calculating supply quantities for a 100-book seminar? Ask our Binding AI advisor in
              the bottom corner.
            </p>
          </div>
          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="card card-static group rounded-2xl border border-[#e2ddd2] bg-white p-5"
                data-reveal
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0b1820]">
                  <span>{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f2efe7] text-[#b45309] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="wrap pb-4">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0b1820] via-[#132c3d] to-[#7c370d] px-6 py-14 text-white sm:px-14">
          <div className="hero-grid opacity-50" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Zero Wrong Comb Boxes · Zero Stiff Pages
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                Verify Your Finished Spine &amp; Batch Budget in Seconds
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                Match exact comb diameters, backgauge punch margins, and bulk 100-pack covers before
                binding your next batch of office manuals, client proposals, or classroom workbooks.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/#calculator" className="btn btn-primary shine" data-magnetic>
                Open Live Calculator
              </Link>
              <Link href="/guides/" className="btn btn-glass" data-magnetic>
                Browse 2,500 Guides
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
