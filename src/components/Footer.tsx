import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#e2ddd2] bg-[#0b1820] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-lg font-extrabold text-white">
              BindingComb<span className="text-amber-300">Guide.com</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Precision spine thickness measurement, manufacturer binding comb charts (GBC, Fellowes,
              TruBind, Rayson), and 25/50/100-copy batch cost planning for offices, teachers, and
              small print shops.
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              Domiciled in {LEGAL_OWNER.location}. Contact:{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="text-amber-300 underline">
                {LEGAL_OWNER.email}
              </a>
              .
            </p>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Comb, Spine &amp; Cover Hubs
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Wire-O, Coil &amp; Finishing
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(5).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Editorial &amp; Legal
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/guides/" className="hover:text-white">
                  Complete Directory (2,500 Guides)
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-white">
                  About Us &amp; Testing Methodology
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-white">
                  Site Owner (Charlie Lingan)
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-[11px] leading-relaxed text-slate-400">
          <p>
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases on Amazon.com and
            Amazon.es at no extra cost to you. Product specifications, sheet capacities, and ring
            standards are verified against manufacturer technical documentation.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-amber-300/60 underline-offset-2 hover:text-amber-300 transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
