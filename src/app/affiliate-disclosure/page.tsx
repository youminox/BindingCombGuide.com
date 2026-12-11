import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description:
    "Official Amazon Associates affiliate disclosure for BindingCombGuide.com covering Amazon.com (US) and Amazon.es (Spain/Europe).",
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap max-w-4xl py-16">
      <span className="eyebrow">Commercial Transparency</span>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#0b1820] sm:text-4xl">
        Amazon Affiliate Disclosure
      </h1>

      <div className="mt-6 space-y-5 rounded-2xl border border-[#e2ddd2] bg-white p-6 text-sm leading-relaxed text-[#334155] sm:p-8">
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 font-semibold text-[#0b1820]">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </p>
        <p>
          {SITE_DOMAIN}, owned and operated by <strong>{LEGAL_OWNER.name}</strong> (domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          ), participates in the Amazon Services LLC Associates Program and Amazon EU Associates
          Programme, affiliate advertising programs designed to provide a means for sites to earn
          advertising fees by advertising and linking to Amazon.com (United States &amp; Global) and
          Amazon.es (Spain &amp; Europe).
        </p>
        <p>
          When you click a product comparison button or contextual recommendation card on{" "}
          {SITE_DOMAIN} and complete an eligible purchase on Amazon, we may receive a small
          commission at strictly zero additional cost to you. Every outbound commercial Amazon link
          is marked with <code>rel=&quot;nofollow sponsored&quot;</code> in full compliance with
          Google Search Essentials and FTC endorsement guidelines.
        </p>
        <p>
          Affiliate commissions never influence our spine caliper formulas, comb diameter clearances,
          or equipment pros and cons. Prices, box counts, and availability on Amazon are subject to
          change at any time; always verify final pack sizes on Amazon before checkout.
        </p>
      </div>
    </div>
  );
}
