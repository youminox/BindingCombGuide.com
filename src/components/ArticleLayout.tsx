import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getContextualProductForCluster } from "@/lib/amazon";
import { slugifyHeading, type ArticleData, type ArticleIndexEntry } from "@/lib/articles";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export default function ArticleLayout({
  article,
  relatedArticles,
}: {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || article.cluster;
  const isTransactional = article.type === "transactional";
  const hasVerifiedImage = Boolean(
    isTransactional && article.requiresImage && article.image
  );

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const contextualProduct = getContextualProductForCluster(
    article.cluster,
    article.amazonProductFocus
  );

  const tocItems: Array<{ id: string; label: string }> = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Comparison Table" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "top-picks", label: "Equipment & Supply Analysis" });
  }
  for (const sec of article.sections || []) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Clean, spam-free JSON-LD (STRICTLY NO fake AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "en-US",
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Bindery Specs Lab`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasVerifiedImage && article.image
      ? {
          image: {
            "@type": "ImageObject",
            url: `${SITE_URL}${article.image}`,
            width: article.imageWidth || 840,
            height: article.imageHeight || 560,
          },
        }
      : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          numberOfItems: article.products.length,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
      {itemListJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      ) : null}

      <article className="pb-16">
        {/* Two Perfected Aesthetic Header Templates: With Verified <100KB WebP Photo vs Clean Typographic No-Image */}
        <header className="relative overflow-hidden border-b border-[#e2ddd2] bg-[#0b1820] py-12 text-white sm:py-16">
          <div className="hero-grid opacity-55" aria-hidden="true" />
          <div className="wrap relative">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <Link href="/" className="hover:text-amber-300">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={`/category/${article.cluster}/`} className="hover:text-amber-300">
                {cluster?.shortName || clusterName}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-amber-300/95">{article.primaryKeyword}</span>
            </nav>

            <div
              className={
                hasVerifiedImage
                  ? "grid items-center gap-8 lg:grid-cols-[1.2fr_0.95fr]"
                  : "max-w-4xl"
              }
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                    {isTransactional ? "Binding Buyer's Comparison" : "Technical Spine & Bindery Guide"}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-slate-200">
                    {cluster?.shortName || clusterName}
                  </span>
                  <span className="font-mono text-[11px] text-slate-300">
                    {article.readTime} · {article.wordCount.toLocaleString()} words · Updated{" "}
                    {article.updatedAt}
                  </span>
                </div>

                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                  {article.title}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                  {article.metaDescription}
                </p>

                {/* 4-Metric Binding Technical Ribbon (Gives imageless guides crisp visual authority) */}
                {article.bindingSpecBadge && (
                  <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    <div className="rounded-xl border border-white/12 bg-white/6 p-3">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        Comb / System
                      </span>
                      <span className="mt-0.5 block font-mono text-xs font-bold text-white">
                        {article.bindingSpecBadge.combOrSystemSpec}
                      </span>
                    </div>
                    <div className="rounded-xl border border-white/12 bg-white/6 p-3">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#34d399]">
                        Finished Stack
                      </span>
                      <span className="mt-0.5 block font-mono text-xs font-bold text-white">
                        {article.bindingSpecBadge.finishedStackRange}
                      </span>
                    </div>
                    <div className="rounded-xl border border-white/12 bg-white/6 p-3">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-sky-300">
                        Ring / Pitch
                      </span>
                      <span className="mt-0.5 block font-mono text-xs font-bold text-white">
                        {article.bindingSpecBadge.ringPatternSpec}
                      </span>
                    </div>
                    <div className="rounded-xl border border-white/12 bg-white/6 p-3">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-300">
                        Margin &amp; Cover
                      </span>
                      <span className="mt-0.5 block font-mono text-xs font-bold text-white">
                        {article.bindingSpecBadge.marginAndCoverSpec}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Strictly rendered ONLY for the 20 transactional articles with verified local .webp < 100 KB */}
              {hasVerifiedImage && article.image ? (
                <figure className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="h-auto w-full object-cover"
                    fetchPriority="high"
                  />
                </figure>
              ) : null}
            </div>
          </div>
        </header>

        {/* Visible Affiliate Disclosure Bar near top */}
        <div className="border-b border-[#e2ddd2] bg-[#f2efe7]">
          <div className="wrap flex flex-wrap items-center justify-between gap-2 py-2.5 text-[11px] text-[#475569]">
            <p>
              <strong>Affiliate Disclosure:</strong> {SITE_DOMAIN} is reader-supported. When you
              purchase binding machines, plastic combs, or report covers through our Amazon links,
              we may earn a commission at no extra cost to you.{" "}
              <Link href="/affiliate-disclosure/" className="font-semibold text-[#b45309] underline">
                Read full disclosure
              </Link>
              .
            </p>
            <Link href="/#calculator" className="font-bold text-[#0b1820] hover:text-[#b45309]">
              Calculate exact comb size &amp; 50-copy batch cost →
            </Link>
          </div>
        </div>

        <div className="wrap mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_310px]">
          <div className="min-w-0 space-y-10">
            {/* Direct Answer / Quick Buying Verdict (First 50–60 words optimized for Featured Snippets & AI Overviews) */}
            <section
              data-reveal
              className="rounded-2xl border-l-4 border-[#d97706] bg-white p-6 shadow-xs ring-1 ring-[#e2ddd2]"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#b45309]">
                {isTransactional ? "Quick Buying Verdict" : "Direct Technical Answer"}
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#0b1820]">
                {article.directAnswer}
              </p>
            </section>

            {/* Above-the-Fold Quick Comparison Table (Transactional) */}
            {isTransactional && article.comparisonTable && (
              <section id="quick-comparison" className="scroll-mt-24 space-y-3" data-reveal>
                <h2 className="font-display text-2xl font-extrabold text-[#0b1820]">
                  Quick Comparison: Verified Equipment &amp; Supply Specs
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-[#e2ddd2] bg-white shadow-xs">
                  <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-[#0b1820] text-xs uppercase tracking-wider text-white">
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ede9df]">
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#f8f7f3]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0 ? "font-bold text-[#0b1820]" : "text-[#334155]"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Detailed Product Evaluations (Transactional) */}
            {isTransactional && article.products && article.products.length > 0 && (
              <section id="top-picks" className="scroll-mt-24 space-y-6">
                <h2 className="font-display text-2xl font-extrabold text-[#0b1820]">
                  Hands-On Equipment &amp; Consumable Reviews
                </h2>
                <div className="space-y-6">
                  {article.products.map((prod, idx) => (
                    <div
                      key={prod.name}
                      data-reveal
                      className="card spot rounded-2xl border border-[#e2ddd2] bg-white p-6 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                          #{idx + 1} · {prod.badge || "Verified Bindery Pick"}
                        </span>
                        {prod.priceRange ? (
                          <span className="font-mono text-xs font-bold text-[#475569]">
                            {prod.priceRange}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-3 font-display text-xl font-extrabold text-[#0b1820]">
                        {prod.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#b45309]">
                        Ideal For: {prod.bestFor}
                      </p>

                      {(prod.spineSpec || prod.punchOrCapacitySpec) && (
                        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
                          {prod.spineSpec ? (
                            <span className="rounded-lg bg-[#f2efe7] px-2.5 py-1 font-bold text-[#0b1820]">
                              Spine Spec: {prod.spineSpec}
                            </span>
                          ) : null}
                          {prod.punchOrCapacitySpec ? (
                            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-bold text-emerald-900">
                              Capacity / Rating: {prod.punchOrCapacitySpec}
                            </span>
                          ) : null}
                        </div>
                      )}

                      <p className="mt-4 text-sm leading-relaxed text-[#1e293b]">{prod.analysis}</p>

                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl bg-emerald-50/70 p-4">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                            Strengths
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#1e293b]">
                            {prod.pros.map((pro) => (
                              <li key={pro} className="flex items-start gap-2">
                                <span className="font-bold text-emerald-700">+</span>
                                <span>{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl bg-rose-50/70 p-4">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-rose-900">
                            Trade-Offs
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#1e293b]">
                            {prod.cons.map((con) => (
                              <li key={con} className="flex items-start gap-2">
                                <span className="font-bold text-rose-700">−</span>
                                <span>{con}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {prod.keySpecs && prod.keySpecs.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {prod.keySpecs.map((spec) => (
                            <span
                              key={spec}
                              className="rounded-md border border-[#e2ddd2] bg-[#f8f7f3] px-2.5 py-1 text-[11px] font-medium text-[#334155]"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 border-t border-[#ede9df] pt-4">
                        <AmazonButton
                          queryUS={prod.queryUS}
                          queryES={prod.queryES}
                          asinUS={prod.asinUS}
                          asinES={prod.asinES}
                          label={`Check ${prod.name.split("—")[0].trim()} on Amazon`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Educational & Technical Sections */}
            {(article.sections || []).map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  <h2 className="font-display text-2xl font-extrabold text-[#0b1820]">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-[15.5px] leading-relaxed text-[#1e293b]">
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2 rounded-2xl border border-[#e2ddd2] bg-white p-5 text-sm text-[#1e293b]">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#d97706]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50/75 p-5">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-2xl border border-[#e2ddd2] bg-white shadow-xs">
                      <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                        {sec.table.caption ? (
                          <caption className="border-b border-[#ede9df] bg-[#f8f7f3] px-4 py-2.5 text-left text-xs font-bold text-[#475569]">
                            {sec.table.caption}
                          </caption>
                        ) : null}
                        <thead>
                          <tr className="bg-[#0b1820] text-xs uppercase tracking-wider text-white">
                            {sec.table.headers.map((h) => (
                              <th key={h} className="px-4 py-3 font-bold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#ede9df]">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#f8f7f3]">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-2.5 ${
                                    cIdx === 0 ? "font-mono font-bold text-[#0b1820]" : "text-[#334155]"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Contextual Amazon Product Card inside every Informational Article after Section 2 */}
                  {!isTransactional && idx === 1 && (
                    <div className="pt-2">
                      <AmazonProductCard product={contextualProduct} />
                    </div>
                  )}
                </section>
              );
            })}

            {!isTransactional && (article.sections || []).length < 2 && (
              <AmazonProductCard product={contextualProduct} />
            )}

            {/* Buyer's Guide Section (Transactional) */}
            {isTransactional && article.buyersGuide && (
              <section
                id="buyers-guide"
                className="scroll-mt-24 rounded-2xl border border-[#e2ddd2] bg-white p-6 sm:p-7"
              >
                <span className="eyebrow">Bindery Buying Criteria</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0b1820]">
                  {article.buyersGuide.heading}
                </h2>
                <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#1e293b]">
                  {article.buyersGuide.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="faqs" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-[#0b1820]">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="card card-static group rounded-2xl border border-[#e2ddd2] bg-white p-5"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0b1820]">
                        <span>{faq.question}</span>
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f2efe7] font-bold text-[#b45309] transition group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Editorial Methodology Box */}
            <section className="rounded-2xl border border-[#e2ddd2] bg-[#f2efe7] p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#b45309]">
                How We Research &amp; Verify Binding Specs
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                Every finished spine thickness table, comb capacity chart, and 25/50/100-copy unit
                cost benchmark on {SITE_DOMAIN} is verified against manufacturer punch tolerances
                (GBC, Fellowes, TruBind, Rayson, and Akiles), real paper calipers (20 lb to 65 lb
                cover), and the +3 mm (+1/8-inch) page-turn clearance rule. Published by{" "}
                {LEGAL_OWNER.name}.{" "}
                <Link href="/about/" className="font-bold text-[#0b1820] underline">
                  Read our full editorial methodology
                </Link>
                .
              </p>
            </section>

            {/* Related Cluster Guides (0 Orphan Reciprocal Mesh) */}
            {relatedArticles.length > 0 && (
              <section className="space-y-4 pt-2">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
                    Related Guides in {cluster?.shortName || clusterName}
                  </h2>
                  <Link
                    href={`/category/${article.cluster}/`}
                    className="text-xs font-bold text-[#b45309] hover:underline"
                  >
                    Browse entire cluster →
                  </Link>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/${rel.slug}/`}
                      className="card spot flex flex-col justify-between p-5"
                    >
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#b45309]">
                          {rel.type === "transactional" ? "Buyer's Comparison" : "Technical Guide"}
                        </span>
                        <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#0b1820]">
                          {rel.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs text-[#475569]">
                          {rel.metaDescription}
                        </p>
                      </div>
                      <span className="mt-3 text-xs font-bold text-[#0b1820]">Read guide →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar Rail: TOC + Calculator CTA + Contextual Amazon Card */}
          <aside className="space-y-6 lg:sticky lg:top-20">
            {tocItems.length > 0 && (
              <nav
                aria-label="Table of Contents"
                className="rounded-2xl border border-[#e2ddd2] bg-white p-5 shadow-xs"
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#0b1820]">
                  On This Page
                </p>
                <ul className="mt-3 space-y-2 text-xs text-[#475569]">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-lg px-2 py-1 transition-colors hover:bg-[#f8f7f3] hover:text-[#b45309]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="rounded-2xl bg-[#0b1820] p-5 text-white shadow-lg">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                Live Engineering Tool
              </span>
              <h3 className="mt-1.5 font-display text-lg font-extrabold">
                Size Your Comb &amp; Price Your Batch
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Sum interior sheets, clear fronts, and back covers to get exact comb diameter,
                backgauge margin depth, and 25/50/100-copy costs.
              </p>
              <Link
                href="/#calculator"
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#d97706] to-[#b45309] px-4 py-2.5 font-display text-xs font-extrabold text-white shadow-md hover:brightness-110"
              >
                Launch Spine Calculator →
              </Link>
            </div>

            <AmazonProductCard product={contextualProduct} compact />
          </aside>
        </div>
      </article>
    </>
  );
}
