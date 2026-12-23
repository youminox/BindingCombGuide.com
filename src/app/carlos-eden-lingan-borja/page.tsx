import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner & Publisher",
  description:
    "Official site owner, editorial director, and legal accountability profile for BindingCombGuide.com, owned by Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description:
      "Ownership disclosure, bindery publishing mission, business track record, and direct contact for BindingCombGuide.com.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `Carlos Eden Lingan Borja — Owner of ${SITE_DOMAIN}`,
  url: CANONICAL_URL,
  description: `Official publisher identification and editorial governance page for ${SITE_DOMAIN}, founded and directed by Carlos Eden Lingan Borja (Charlie Lingan).`,
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Digital Entrepreneur & Editorial Director",
    worksFor: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  },
};

export default function OwnerProfilePage() {
  return (
    <div className="wrap max-w-4xl py-14 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Layout Variant 1: Classic Technical Editorial Header & Stacked Spec Sections */}
      <header className="rounded-3xl border border-[#e2ddd2] bg-white p-8 sm:p-10 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow">Official Site Ownership &amp; E-E-A-T</span>
          <span className="rounded-full border border-[#e2ddd2] bg-[#f2efe7] px-3 py-1 font-mono text-[11px] font-semibold text-[#0b1820]">
            {SITE_DOMAIN}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0b1820] sm:text-5xl">
          CARLOS EDEN LINGAN BORJA
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#b45309]">
          Founder · Legal Owner · Editorial Director
        </p>

        <p className="mt-5 text-base leading-relaxed text-[#334155]">
          <strong>{SITE_DOMAIN}</strong> is legally owned and editorially directed by{" "}
          <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>. Every spine
          caliper chart, punch-margin guide, and batch-cost comparison published across this site is
          governed under clear publisher accountability in alignment with{" "}
          <strong>Google E-E-A-T</strong> standards, <strong>Google AdSense</strong> publisher
          policies, and the <strong>Amazon Associates Operating Agreement</strong>.
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold">
          <span className="rounded-lg border border-[#e2ddd2] bg-[#f8f7f3] px-3 py-1.5 text-[#0b1820]">
            Google E-E-A-T Transparency
          </span>
          <span className="rounded-lg border border-[#e2ddd2] bg-[#f8f7f3] px-3 py-1.5 text-[#0b1820]">
            Google AdSense Compliant
          </span>
          <span className="rounded-lg border border-[#e2ddd2] bg-[#f8f7f3] px-3 py-1.5 text-[#0b1820]">
            Amazon Associates Disclosed
          </span>
        </div>
      </header>

      {/* Section 2: Specific Niche Purpose */}
      <section className="rounded-3xl border border-[#e2ddd2] bg-white p-8 sm:p-10 space-y-5">
        <span className="eyebrow">Why This Resource Exists</span>
        <h2 className="font-display text-2xl font-extrabold text-[#0b1820] sm:text-3xl">
          Practical Bindery Math for Offices, Teachers &amp; Small Print Shops
        </h2>

        <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
          <p>
            Buying the wrong plastic binding comb diameter is one of the most common—and most
            wasteful—mistakes in small-batch document production. Standard manufacturer capacity
            tables typically count bare 20 lb sheets without accounting for clear 7–15 mil PVC
            covers, textured leathergrain backs, index tabs, or the ring clearance required for
            pages to turn cleanly without snagging.
          </p>
          <p>
            {SITE_NAME} was built to solve that exact problem with practical measurement rather than
            rough guesswork. Readers can match finished document thickness—covers included—to exact
            19-ring US Letter or 21-ring A4 comb diameters while comparing GBC, Fellowes, TruBind,
            and Rayson hardware specs. Beyond sizing, our calculators model 25-, 50-, and 100-copy
            batch binding costs so office managers, classroom educators, and in-house print teams
            can budget consumables accurately and avoid overpaying for mismatched machines or bulk
            cartons.
          </p>
          <p>
            Editorial recommendations prioritize verified sheet punch capacities, backgauge margin
            adjustments, and real total cost per bound book. Advertising and affiliate partnerships
            never override technical accuracy or honest discussion of machine limitations.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
          <Link href="/about/" className="text-[#0369a1] underline underline-offset-2 hover:text-[#b45309]">
            Read Our Bindery Testing Methodology →
          </Link>
          <Link href="/affiliate-disclosure/" className="text-[#0b1820] underline underline-offset-2 hover:text-[#b45309]">
            View Amazon Affiliate Disclosure →
          </Link>
        </div>
      </section>

      {/* Section 3: Business Trajectory Credential Card (ZERO external links to brands) */}
      <section className="rounded-3xl border border-[#e2ddd2] bg-[#0b1820] p-8 sm:p-10 text-slate-200 space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
            Entrepreneurial Credentials
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Business Trajectory &amp; Brand Leadership
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 max-w-2xl">
            Carlos Eden Lingan Borja is a digital entrepreneur and operator behind multiple
            established commercial initiatives. His background combines technical web publishing with
            hands-on brand creation and real-world operational discipline.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-2">
            <span className="font-mono text-xs font-bold text-amber-300">01 / DIGITAL</span>
            <h3 className="font-display text-lg font-extrabold text-white">You Minox</h3>
            <p className="text-xs leading-relaxed text-slate-300">
              Digital media ventures, specialized online calculators, and decision-oriented web
              properties built for long-term utility.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-2">
            <span className="font-mono text-xs font-bold text-amber-300">02 / BRAND</span>
            <h3 className="font-display text-lg font-extrabold text-white">Venzzio</h3>
            <p className="text-xs leading-relaxed text-slate-300">
              Commercial brand building, product positioning, and structured customer acquisition
              across competitive markets.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-2">
            <span className="font-mono text-xs font-bold text-amber-300">03 / OPERATIONS</span>
            <h3 className="font-display text-lg font-extrabold text-white">Proflimsa</h3>
            <p className="text-xs leading-relaxed text-slate-300">
              Operational management and commercial service delivery grounded in measurable client
              standards.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Direct Official Contact + SINGLE External Dofollow Link */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#e2ddd2] bg-[#f2efe7] p-7 space-y-3">
          <span className="eyebrow">Direct Official Contact</span>
          <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
            Write to the Publisher Directly
          </h2>
          <p className="text-sm leading-relaxed text-[#334155]">
            Have a question about a binding comb chart, spotted a manufacturer spec update, or need
            to send an editorial correction or commercial inquiry? Contact{" "}
            <strong>{LEGAL_OWNER.name}</strong> directly by email:
          </p>
          <p className="pt-1">
            <a
              href="mailto:info@charlielingan.com"
              className="inline-flex items-center rounded-xl border border-[#b45309]/30 bg-white px-4 py-2.5 font-mono text-sm font-bold text-[#b45309] shadow-xs hover:bg-[#0b1820] hover:text-white transition-colors"
            >
              info@charlielingan.com
            </a>
          </p>
          <p className="text-xs text-[#475569]">
            Domicile: {LEGAL_OWNER.location} ·{" "}
            <Link href="/contact/" className="underline hover:text-[#0b1820]">
              Full Legal Notice
            </Link>
          </p>
        </div>

        <div className="rounded-3xl border border-[#e2ddd2] bg-white p-7 space-y-3 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="eyebrow">Official Personal Hub</span>
            <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
              Explore Additional Projects
            </h2>
            <p className="text-sm leading-relaxed text-[#334155]">
              {SITE_DOMAIN} is one of several specialized reference tools overseen by Charlie
              Lingan. Readers and partners looking for his broader portfolio, digital publishing
              notes, and official personal presence can visit{" "}
              <a
                href="https://charlielingan.com"
                target="_blank"
                rel="noopener"
                className="font-bold text-[#0369a1] underline decoration-[#0369a1]/40 underline-offset-2 hover:text-[#b45309] transition-colors"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>
          <p className="text-xs text-[#64748b]">
            Every guide on {SITE_DOMAIN} remains freely accessible with clear publisher attribution.
          </p>
        </div>
      </section>
    </div>
  );
}
