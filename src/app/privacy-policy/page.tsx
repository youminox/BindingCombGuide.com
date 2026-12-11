import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name} (${LEGAL_OWNER.location}).`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap max-w-4xl py-16">
      <span className="eyebrow">Legal Documentation</span>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#0b1820] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 font-mono text-xs text-[#64748b]">Effective Date: December 10, 2026</p>

      <div className="mt-6 space-y-5 rounded-2xl border border-[#e2ddd2] bg-white p-6 text-sm leading-relaxed text-[#334155] sm:p-8">
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>{" "}
          (contact email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and safeguards information when you visit our website.
        </p>
        <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
          1. Information Collected Automatically
        </h2>
        <p>
          Our Binding Comb &amp; Batch Cost Calculator runs entirely in your browser and does not
          transmit your document counts to third parties. Standard hosting logs may record technical
          metadata such as IP address, browser type, and referring URLs for security and
          performance monitoring.
        </p>
        <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
          2. Online Binding Advisor Chat
        </h2>
        <p>
          If you voluntarily submit questions through our Binding Spine Advisor chat widget, your
          conversation messages and a pseudonymous browser session identifier are stored securely in
          our database so we can generate accurate binding answers and review user inquiries. Do not
          submit sensitive personal, financial, or confidential document contents into the chat.
        </p>
        <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
          3. Google AdSense &amp; Amazon Affiliate Cookies
        </h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense Auto Ads and participates in the Amazon Associates
          Program. Third-party vendors, including Google, use cookies to serve ads based on your
          prior visits to this website or other websites. You may opt out of personalized
          advertising via Google Ads Settings. When you click an Amazon link, Amazon sets tracking
          cookies in accordance with Amazon&apos;s own Privacy Notice.
        </p>
        <h2 className="font-display text-xl font-extrabold text-[#0b1820]">
          4. Data Rights &amp; Contact
        </h2>
        <p>
          To request access, correction, or deletion of any chat inquiry data associated with your
          session, email <strong>{LEGAL_OWNER.name}</strong> at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
