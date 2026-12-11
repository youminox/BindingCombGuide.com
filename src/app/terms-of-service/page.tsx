import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing access to ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name} (${LEGAL_OWNER.location}).`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="wrap max-w-4xl py-16">
      <span className="eyebrow">Legal Documentation</span>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#0b1820] sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 font-mono text-xs text-[#64748b]">Last Updated: December 10, 2026</p>

      <div className="mt-6 space-y-5 rounded-2xl border border-[#e2ddd2] bg-white p-6 text-sm leading-relaxed text-[#334155] sm:p-8">
        <p>
          By accessing or using <strong>{SITE_DOMAIN}</strong>, owned by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>{" "}
          (email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          ), you agree to be bound by these Terms of Service.
        </p>
        <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
          1. Informational &amp; Engineering Estimates
        </h2>
        <p>
          All spine caliper formulas, binding comb diameter charts, backgauge margin depths, and
          25/50/100-copy batch cost estimates on {SITE_DOMAIN} are provided for informational and
          planning purposes. Paper caliper varies slightly by mill humidity and coating; always bind
          one proof copy before punching an entire commercial print run.
        </p>
        <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
          2. Intellectual Property
        </h2>
        <p>
          All original text, interactive calculators, tables, and visual assets published on{" "}
          {SITE_DOMAIN} are the intellectual property of {LEGAL_OWNER.name}. Manufacturer brand
          names (such as GBC, Swingline, Fellowes, TruBind, Rayson, and Akiles) remain the
          trademarks of their respective owners and are cited purely for compatibility and technical
          comparison.
        </p>
        <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
          3. Third-Party Links &amp; Purchases
        </h2>
        <p>
          {SITE_DOMAIN} links to third-party merchants including Amazon.com and Amazon.es. We do not
          manufacture, ship, or warrant binding equipment or consumables sold by third-party
          retailers.
        </p>
      </div>
    </div>
  );
}
