"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1820]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#d97706] to-[#b45309] text-sm font-black text-white shadow-sm">
            BC
          </span>
          <span>
            BindingComb<span className="text-amber-300">Guide</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 text-xs font-semibold text-slate-200 lg:flex">
          <Link href="/#calculator" className="transition hover:text-amber-300">
            Spine &amp; Batch Calculator
          </Link>
          <Link href="/category/plastic-comb-binding-machines/" className="transition hover:text-amber-300">
            Comb Machines
          </Link>
          <Link href="/category/plastic-binding-combs-spines/" className="transition hover:text-amber-300">
            Combs &amp; Spines
          </Link>
          <Link href="/category/binding-covers-clear-leathergrain/" className="transition hover:text-amber-300">
            Covers
          </Link>
          <Link href="/category/batch-binding-cost-print-shop/" className="transition hover:text-amber-300">
            Batch Cost
          </Link>
          <Link href="/guides/" className="transition hover:text-amber-300">
            All 2,500 Guides
          </Link>
          <Link
            href="/#calculator"
            className="rounded-full bg-[#d97706] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#b45309]"
          >
            Size My Spine →
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-white lg:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0b1820] px-5 py-4 lg:hidden">
          <div className="grid gap-2 text-sm">
            <Link href="/#calculator" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 font-bold text-amber-300 hover:bg-white/5">
              Spine &amp; Batch Cost Calculator
            </Link>
            <Link href="/guides/" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 font-semibold text-white hover:bg-white/5">
              All 2,500 Binding Guides
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {c.shortName}
              </Link>
            ))}
            <div className="mt-2 border-t border-white/10 pt-2 text-xs text-slate-400">
              {SITE_DOMAIN} · Independent Document Binding Engineering
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
