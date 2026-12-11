import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About BindingCombGuide.com & Our Bindery Testing Methodology",
  description:
    "How BindingCombGuide.com verifies finished document stack calipers, manufacturer comb capacity ratings, backgauge punch margins, and 25/50/100 batch binding costs.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="wrap max-w-4xl py-16">
      <span className="eyebrow">About Us &amp; E-E-A-T Methodology</span>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#0b1820] sm:text-4xl">
        About {SITE_DOMAIN} &amp; How We Evaluate Binding Equipment
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#334155]">
        {SITE_DOMAIN} is an independent technical reference and buying guide engineered for office
        administrators, classroom teachers, curriculum coordinators, and small print-shop operators
        who bind manuals, client proposals, and workbooks in-house.
      </p>

      <section className="mt-10 space-y-4 rounded-2xl border border-[#e2ddd2] bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold text-[#0b1820]">
          How We Research &amp; Evaluate Products
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          Manufacturer comb charts frequently advertise maximum sheet counts using bare 20 lb (75
          gsm) copy paper with zero covers, zero index tabs, and zero extra ring clearance. In real
          offices and classrooms, filling a plastic comb to 95% capacity creates stiff pages that
          snag on the curled prongs or pop loose along the punched margin.
        </p>
        <ul className="space-y-2.5 text-sm text-[#1e293b]">
          <li>
            <strong>1. Finished Stack Caliper Verification:</strong> We sum real micrometer paper
            calipers (20 lb through 65 lb cover), clear PVC/PET front covers (7 mil to 15 mil),
            leathergrain/poly/pressboard back covers, and Mylar tab divider allowances before
            recommending a comb diameter.
          </li>
          <li>
            <strong>2. The +3 mm (+1/8&quot;) Turn-Ease Rule:</strong> Every spine recommendation
            enforces turn-ease clearance so bound manuals open flat and pages arc cleanly without
            binding against the inner ring wall.
          </li>
          <li>
            <strong>3. Equipment + Consumable Economics:</strong> Our commercial reviews compare
            punch-die rigidity, disengageable pins, adjustable backgauge margin depth (2.5 mm to 6.0
            mm), and real 25, 50, and 100-copy consumable unit costs.
          </li>
        </ul>
      </section>

      <section className="mt-8 rounded-2xl border border-[#e2ddd2] bg-[#f2efe7] p-6 text-sm text-[#334155]">
        <h2 className="font-display text-lg font-extrabold text-[#0b1820]">
          Ownership &amp; Editorial Independence
        </h2>
        <p className="mt-2">
          {SITE_DOMAIN} is owned and published by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>. For editorial corrections, manufacturer spec
          sheet updates, or inquiries, contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/affiliate-disclosure/" className="text-xs font-bold text-[#0b1820] underline">
            Read Amazon Affiliate Disclosure
          </Link>
          <Link href="/#calculator" className="text-xs font-bold text-[#b45309] underline">
            Open Spine &amp; Batch Calculator →
          </Link>
        </div>
      </section>
    </div>
  );
}
