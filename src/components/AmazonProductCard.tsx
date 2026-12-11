"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(product, region);

  return (
    <aside
      className={`card spot border border-[#e2ddd2] bg-white shadow-xs ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
          {product.badge}
        </span>
        {product.priceRange ? (
          <span className="font-mono text-xs font-bold text-[#475569]">{product.priceRange}</span>
        ) : null}
      </div>

      <h3
        className={`mt-3 font-display font-extrabold text-[#0b1820] ${
          compact ? "text-base" : "text-lg sm:text-xl"
        }`}
      >
        {product.title}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
        {product.subtitle}
      </p>

      {!compact && product.features.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-xs text-[#1e293b]">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-0.5 font-bold text-[#10b981]">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ede9df] pt-4">
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored"
          data-magnetic
          className="btn btn-primary shine text-xs"
        >
          <span>{product.ctaLabel}</span>
          <span aria-hidden="true">→</span>
        </a>
        <span className="font-mono text-[10px] font-semibold text-[#64748b]">
          {region === "ES" ? "Amazon Spain (ES)" : "Amazon US"} · Affiliate Link
        </span>
      </div>
    </aside>
  );
}
