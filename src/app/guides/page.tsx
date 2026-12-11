import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All 2,500 Document Binding Guides & Machine Comparisons",
  description:
    "Browse all 10 specialized bindery clusters on BindingCombGuide.com: 1,000 equipment and supply comparisons plus 1,500 spine measurement and batch cost guides.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  const all = getAllArticleIndex();
  const counts = new Map<string, { trans: number; info: number }>();
  for (const a of all) {
    const cur = counts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    counts.set(a.cluster, cur);
  }

  return (
    <div className="pb-20">
      <header className="relative overflow-hidden border-b border-[#e2ddd2] bg-[#0b1820] py-14 text-white">
        <div className="hero-grid opacity-50" aria-hidden="true" />
        <div className="wrap relative">
          <span className="inline-block rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
            Complete Bindery Knowledge Index
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            All 10 Binding Equipment, Comb &amp; Spine Math Hubs
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Every machine comparison, comb diameter reference, cover specification, and 25/50/100
            batch cost guide on {SITE_DOMAIN} is organized into 10 non-overlapping topic hubs with
            zero orphan pages.
          </p>
        </div>
      </header>

      <div className="wrap mt-12 grid gap-6 md:grid-cols-2">
        {CLUSTERS.map((c) => {
          const stat = counts.get(c.id) || {
            trans: c.transactionalTarget,
            info: c.informationalTarget,
          };
          return (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="card spot group flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#f2efe7] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#b45309]">
                    {c.eyebrow}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#475569]">
                    {stat.trans + stat.info} URLs
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-extrabold text-[#0b1820] group-hover:text-[#b45309]">
                  {c.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{c.description}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#ede9df] pt-4 text-xs font-bold text-[#0b1820]">
                <span>
                  {stat.trans} Buyer&apos;s Guides · {stat.info} Technical Guides
                </span>
                <span className="text-[#b45309]">Open Hub →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
