import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership notice and direct contact details for ${SITE_DOMAIN} (${LEGAL_OWNER.name}, ${LEGAL_OWNER.location}).`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="wrap max-w-4xl py-16">
      <span className="eyebrow">Legal Notice &amp; Contact</span>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#0b1820] sm:text-4xl">
        Contact &amp; Legal Ownership Notice
      </h1>

      <div className="mt-6 space-y-5 rounded-2xl border border-[#e2ddd2] bg-white p-6 text-sm leading-relaxed text-[#334155] sm:p-8">
        <p>
          <strong>Website Domain:</strong> {SITE_DOMAIN}
          <br />
          <strong>Legal Owner &amp; Publisher:</strong> {LEGAL_OWNER.name}
          <br />
          <strong>Domicile:</strong> {LEGAL_OWNER.location}
          <br />
          <strong>Official Email:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
        </p>
        <p>
          For manufacturer specification updates, paper caliper inquiries, commercial bindery
          corrections, privacy requests, or legal notices regarding {SITE_DOMAIN}, please write
          directly to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          . We respond to legitimate editorial and compliance messages within 2 business days.
        </p>
      </div>
    </div>
  );
}
