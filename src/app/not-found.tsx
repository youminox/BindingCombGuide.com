import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <span className="eyebrow">404 — Page Not Found</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0b1820]">
        We Could Not Find That Binding Guide
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-sm text-[#475569]">
        Return to our interactive Binding Comb &amp; Batch Cost Calculator or browse all 10 bindery
        hubs to find your exact spine diameter and machine specifications.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/#calculator" className="btn btn-primary">
          Open Spine Calculator
        </Link>
        <Link href="/guides/" className="btn btn-ghost">
          Browse All 2,500 Guides
        </Link>
      </div>
    </div>
  );
}
