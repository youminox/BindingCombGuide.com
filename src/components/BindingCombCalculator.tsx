"use client";

import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";

interface CombSpec {
  label: string;
  mm: number;
  maxStackMmGBC: number;
  maxStackMmFellowes: number;
  maxStackMmTruBind: number;
  maxStackMmRayson: number;
  marginDepthMm: string;
  shape: "Round" | "Oval";
  box100Usd: number;
  box25Usd: number;
  wireEquiv: string;
  coilEquiv: string;
}

const COMB_SPECS: CombSpec[] = [
  { label: '1/4"', mm: 6, maxStackMmGBC: 2.6, maxStackMmFellowes: 2.3, maxStackMmTruBind: 2.5, maxStackMmRayson: 2.4, marginDepthMm: "2.5 mm", shape: "Round", box100Usd: 10.5, box25Usd: 5.5, wireEquiv: '1/4" (3:1)', coilEquiv: "6 mm (4:1)" },
  { label: '5/16"', mm: 8, maxStackMmGBC: 4.5, maxStackMmFellowes: 4.1, maxStackMmTruBind: 4.4, maxStackMmRayson: 4.2, marginDepthMm: "2.5 mm", shape: "Round", box100Usd: 11.5, box25Usd: 6.0, wireEquiv: '5/16" (3:1)', coilEquiv: "8 mm (4:1)" },
  { label: '3/8"', mm: 10, maxStackMmGBC: 6.2, maxStackMmFellowes: 5.8, maxStackMmTruBind: 6.0, maxStackMmRayson: 5.9, marginDepthMm: "2.5 mm", shape: "Round", box100Usd: 12.5, box25Usd: 6.5, wireEquiv: '3/8" (3:1)', coilEquiv: "10 mm (4:1)" },
  { label: '1/2"', mm: 12, maxStackMmGBC: 9.2, maxStackMmFellowes: 8.8, maxStackMmTruBind: 9.0, maxStackMmRayson: 8.9, marginDepthMm: "3.5 mm", shape: "Round", box100Usd: 14.5, box25Usd: 7.5, wireEquiv: '1/2" (3:1)', coilEquiv: "12 mm (4:1)" },
  { label: '9/16"', mm: 14, maxStackMmGBC: 11.2, maxStackMmFellowes: 10.8, maxStackMmTruBind: 11.0, maxStackMmRayson: 10.9, marginDepthMm: "3.5 mm", shape: "Round", box100Usd: 16.0, box25Usd: 8.2, wireEquiv: '9/16" (3:1)', coilEquiv: "14 mm (4:1)" },
  { label: '5/8"', mm: 16, maxStackMmGBC: 12.8, maxStackMmFellowes: 12.2, maxStackMmTruBind: 12.5, maxStackMmRayson: 12.4, marginDepthMm: "3.5 mm", shape: "Round", box100Usd: 17.5, box25Usd: 8.8, wireEquiv: '5/8" (2:1)', coilEquiv: "16 mm (4:1)" },
  { label: '3/4"', mm: 19, maxStackMmGBC: 15.6, maxStackMmFellowes: 15.0, maxStackMmTruBind: 15.3, maxStackMmRayson: 15.1, marginDepthMm: "3.5 mm", shape: "Round", box100Usd: 19.5, box25Usd: 9.8, wireEquiv: '3/4" (2:1)', coilEquiv: "19 mm (4:1)" },
  { label: '7/8"', mm: 22, maxStackMmGBC: 18.8, maxStackMmFellowes: 18.0, maxStackMmTruBind: 18.4, maxStackMmRayson: 18.2, marginDepthMm: "4.5 mm", shape: "Round", box100Usd: 22.0, box25Usd: 11.0, wireEquiv: '7/8" (2:1)', coilEquiv: "22 mm (4:1)" },
  { label: '1"', mm: 25, maxStackMmGBC: 21.6, maxStackMmFellowes: 20.6, maxStackMmTruBind: 21.1, maxStackMmRayson: 20.8, marginDepthMm: "4.5 mm", shape: "Round", box100Usd: 25.0, box25Usd: 12.5, wireEquiv: '1" (2:1)', coilEquiv: "25 mm (4:1)" },
  { label: '1-1/8"', mm: 28, maxStackMmGBC: 24.4, maxStackMmFellowes: 23.4, maxStackMmTruBind: 24.0, maxStackMmRayson: 23.6, marginDepthMm: "4.5 mm", shape: "Round", box100Usd: 29.0, box25Usd: 14.0, wireEquiv: '1-1/8" (2:1)', coilEquiv: "28 mm (4:1)" },
  { label: '1-1/4"', mm: 32, maxStackMmGBC: 27.5, maxStackMmFellowes: 26.5, maxStackMmTruBind: 27.0, maxStackMmRayson: 26.8, marginDepthMm: "4.5 mm", shape: "Round", box100Usd: 34.0, box25Usd: 16.0, wireEquiv: '1-1/4" (2:1)', coilEquiv: "32 mm (4:1)" },
  { label: '1-1/2"', mm: 38, maxStackMmGBC: 33.8, maxStackMmFellowes: 32.5, maxStackMmTruBind: 33.2, maxStackMmRayson: 32.8, marginDepthMm: "6.0 mm", shape: "Oval", box100Usd: 44.0, box25Usd: 19.5, wireEquiv: "Comb / Coil Only", coilEquiv: "38 mm (4:1)" },
  { label: '1-3/4"', mm: 45, maxStackMmGBC: 40.5, maxStackMmFellowes: 39.0, maxStackMmTruBind: 39.8, maxStackMmRayson: 39.4, marginDepthMm: "6.0 mm", shape: "Oval", box100Usd: 52.0, box25Usd: 22.5, wireEquiv: "Comb / Coil Only", coilEquiv: "45 mm (4:1)" },
  { label: '2"', mm: 51, maxStackMmGBC: 46.5, maxStackMmFellowes: 44.5, maxStackMmTruBind: 45.5, maxStackMmRayson: 45.0, marginDepthMm: "6.0 mm", shape: "Oval", box100Usd: 58.0, box25Usd: 24.5, wireEquiv: "Comb / Coil Only", coilEquiv: "50 mm (4:1)" },
];

const PAPER_STOCKS = [
  { id: "20lb", label: "20 lb Bond / 75 gsm (Standard Copy)", caliperMm: 0.097 },
  { id: "24lb", label: "24 lb Laser / 90 gsm (Crisp Office Proposals)", caliperMm: 0.115 },
  { id: "28lb", label: "28 lb Presentation / 105 gsm (Color Manuals)", caliperMm: 0.132 },
  { id: "32lb", label: "32 lb Heavy / 120 gsm (Duplex Gloss/Matte)", caliperMm: 0.15 },
  { id: "65lb", label: "65 lb Cover / 176 gsm (Flashcards / Heavy Stock)", caliperMm: 0.23 },
];

const FRONT_COVERS = [
  { id: "none", label: "No Front Cover (0 mm)", mm: 0, box100Usd: 0 },
  { id: "pvc7", label: "7 mil Clear PVC (0.18 mm)", mm: 0.18, box100Usd: 15.5 },
  { id: "pvc10", label: "10 mil Clear PVC / PET (0.25 mm)", mm: 0.25, box100Usd: 19.5 },
  { id: "poly15", label: "15 mil Frosted Poly (0.38 mm)", mm: 0.38, box100Usd: 26.0 },
  { id: "linen80", label: "80 lb Linen Cardstock (0.28 mm)", mm: 0.28, box100Usd: 18.0 },
];

const BACK_COVERS = [
  { id: "none", label: "No Back Cover (0 mm)", mm: 0, box100Usd: 0 },
  { id: "grain80", label: "80 lb Leathergrain Cover (0.28 mm)", mm: 0.28, box100Usd: 17.5 },
  { id: "poly16", label: "16 mil Heavy Poly Back (0.40 mm)", mm: 0.4, box100Usd: 27.0 },
  { id: "press25", label: "25 mil Rigid Pressboard (0.63 mm)", mm: 0.63, box100Usd: 34.0 },
];

const DOC_FORMATS = [
  { id: "letter", label: 'US Letter 11" (19-Ring)', rings: "19-Ring Standard" },
  { id: "a4", label: "A4 297 mm (21-Ring)", rings: "21-Ring ISO A4" },
  { id: "half", label: 'Half-Letter 8.5" (15-Ring)', rings: "15-Ring Cut Comb" },
  { id: "legal", label: 'Legal 14" (24-Ring)', rings: "24-Ring Legal" },
];

const BRAND_SPECS = [
  { id: "gbc", label: "GBC / Swingline Spec" },
  { id: "fellowes", label: "Fellowes Spec" },
  { id: "trubind", label: "TruBind / MyBinding Spec" },
  { id: "rayson", label: "Rayson / Akiles Print-Shop" },
] as const;

type BrandSpecId = (typeof BRAND_SPECS)[number]["id"];

export default function BindingCombCalculator() {
  const [activeTab, setActiveTab] = useState<"spine" | "batch">("spine");
  const [inputMethod, setInputMethod] = useState<"sheets" | "caliper">("sheets");
  const [sheetCount, setSheetCount] = useState<number>(85);
  const [paperStockId, setPaperStockId] = useState<string>("24lb");
  const [directThicknessMm, setDirectThicknessMm] = useState<number>(11.5);
  const [frontCoverId, setFrontCoverId] = useState<string>("pvc10");
  const [backCoverId, setBackCoverId] = useState<string>("grain80");
  const [tabDividers, setTabDividers] = useState<number>(5);
  const [docFormatId, setDocFormatId] = useState<string>("letter");
  const [brandSpec, setBrandSpec] = useState<BrandSpecId>("gbc");
  const [batchCopies, setBatchCopies] = useState<number>(50);
  const [retailShopRate, setRetailShopRate] = useState<number>(5.25);

  const calc = useMemo(() => {
    const paper = PAPER_STOCKS.find((p) => p.id === paperStockId) || PAPER_STOCKS[1];
    const front = FRONT_COVERS.find((f) => f.id === frontCoverId) || FRONT_COVERS[2];
    const back = BACK_COVERS.find((b) => b.id === backCoverId) || BACK_COVERS[1];
    const format = DOC_FORMATS.find((d) => d.id === docFormatId) || DOC_FORMATS[0];

    const interiorMm =
      inputMethod === "sheets"
        ? Math.max(1, sheetCount) * paper.caliperMm
        : Math.max(1, directThicknessMm);
    const tabsMm = tabDividers > 0 ? tabDividers * 0.22 + 0.35 : 0;
    const finishedStackMm =
      inputMethod === "sheets" ? interiorMm + front.mm + back.mm + tabsMm : directThicknessMm;
    const finishedStackIn = finishedStackMm / 25.4;

    const getBrandMax = (spec: CombSpec) => {
      if (brandSpec === "fellowes") return spec.maxStackMmFellowes;
      if (brandSpec === "trubind") return spec.maxStackMmTruBind;
      if (brandSpec === "rayson") return spec.maxStackMmRayson;
      return spec.maxStackMmGBC;
    };

    const matched =
      COMB_SPECS.find((s) => finishedStackMm <= getBrandMax(s)) || COMB_SPECS[COMB_SPECS.length - 1];
    const brandMax = getBrandMax(matched);
    const fillRatioPct = Math.min(100, Math.round((finishedStackMm / matched.mm) * 100));
    const clearanceMm = Math.max(0, matched.mm - finishedStackMm);
    const turnEaseLabel =
      finishedStackMm > brandMax
        ? "Exceeds 2\" Comb — Split Into Two Volumes"
        : fillRatioPct <= 78
          ? "Effortless 180° Page Turn (Optimal Clearance)"
          : "Snug Executive Fit (Within Brand Tolerance)";

    // Batch Economics for 25, 50, 100, or custom run
    const copies = Math.max(1, Math.min(500, batchCopies));
    const use25Pack = copies <= 25;
    const combPacksNeeded = use25Pack ? Math.ceil(copies / 25) : Math.ceil(copies / 100);
    const combBoxPrice = use25Pack ? matched.box25Usd : matched.box100Usd;
    const combsBought = combPacksNeeded * (use25Pack ? 25 : 100);
    const combUnitCost = combBoxPrice / (use25Pack ? 25 : 100);

    const coverPacksNeeded = Math.ceil(copies / 100);
    const frontUnitCost = front.box100Usd / 100;
    const backUnitCost = back.box100Usd / 100;

    const perBookConsumableUsd = combUnitCost + frontUnitCost + backUnitCost;
    const exactBatchUsedUsd = perBookConsumableUsd * copies;
    const upfrontCartonOrderUsd =
      combPacksNeeded * combBoxPrice +
      (front.box100Usd > 0 ? coverPacksNeeded * front.box100Usd : 0) +
      (back.box100Usd > 0 ? coverPacksNeeded * back.box100Usd : 0);

    const retailTotalUsd = copies * retailShopRate;
    const netSavingsUsd = Math.max(0, retailTotalUsd - exactBatchUsedUsd);
    const manualMinutes = Math.round(copies * (1.2 + finishedStackMm / 18));
    const electricMinutes = Math.round(copies * (0.55 + finishedStackMm / 34));

    return {
      paper,
      front,
      back,
      format,
      finishedStackMm,
      finishedStackIn,
      matched,
      fillRatioPct,
      clearanceMm,
      turnEaseLabel,
      copies,
      use25Pack,
      combPacksNeeded,
      combsBought,
      combUnitCost,
      frontUnitCost,
      backUnitCost,
      perBookConsumableUsd,
      exactBatchUsedUsd,
      upfrontCartonOrderUsd,
      retailTotalUsd,
      netSavingsUsd,
      manualMinutes,
      electricMinutes,
    };
  }, [
    inputMethod,
    sheetCount,
    paperStockId,
    directThicknessMm,
    frontCoverId,
    backCoverId,
    tabDividers,
    docFormatId,
    brandSpec,
    batchCopies,
    retailShopRate,
  ]);

  // SVG proportion math for spine ring cross-section preview
  const ringRadiusPx = Math.max(22, Math.min(54, 16 + calc.matched.mm * 0.72));
  const stackHeightPx = Math.max(6, Math.min(ringRadiusPx * 1.55, (calc.finishedStackMm / calc.matched.mm) * ringRadiusPx * 1.7));

  return (
    <section
      id="calculator"
      aria-label="Interactive Binding Comb Size and Batch Cost Calculator"
      className="scroll-mt-24 overflow-hidden rounded-[28px] border border-white/15 bg-white text-[#0b1820] shadow-[0_32px_80px_-28px_rgba(0,0,0,0.65)]"
    >
      {/* Top Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2ddd2] bg-[#f8f7f3] px-5 py-3.5 sm:px-7">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("spine")}
            className={`rounded-full px-4 py-2 font-display text-xs font-extrabold transition sm:text-sm ${
              activeTab === "spine"
                ? "bg-[#0b1820] text-white shadow-sm"
                : "border border-[#d6cfc2] bg-white text-[#334155] hover:border-[#b45309]"
            }`}
          >
            1. Comb Diameter &amp; Spine Matcher
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("batch")}
            className={`rounded-full px-4 py-2 font-display text-xs font-extrabold transition sm:text-sm ${
              activeTab === "batch"
                ? "bg-[#b45309] text-white shadow-sm"
                : "border border-[#d6cfc2] bg-white text-[#334155] hover:border-[#b45309]"
            }`}
          >
            2. Batch Cost Planner (25 / 50 / 100 Copies)
          </button>
        </div>
        <span className="font-mono text-[11px] font-bold text-[#0369a1]">
          +3 mm Turn-Ease Clearance · 4 Brand Spec Charts
        </span>
      </div>

      {activeTab === "spine" ? (
        <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.95fr]">
          {/* Inputs Column */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0b1820]">
                Document Stack Inputs
              </p>
              <div className="inline-flex rounded-xl border border-[#d6cfc2] bg-[#f8f7f3] p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setInputMethod("sheets")}
                  className={`rounded-lg px-3 py-1 transition ${
                    inputMethod === "sheets" ? "bg-[#0b1820] text-white" : "text-[#475569]"
                  }`}
                >
                  By Sheet Count
                </button>
                <button
                  type="button"
                  onClick={() => setInputMethod("caliper")}
                  className={`rounded-lg px-3 py-1 transition ${
                    inputMethod === "caliper" ? "bg-[#0b1820] text-white" : "text-[#475569]"
                  }`}
                >
                  Measured Caliper (mm)
                </button>
              </div>
            </div>

            {inputMethod === "sheets" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="flex items-center justify-between text-xs font-bold text-[#334155]">
                    <span>Interior Sheets (Not Pages)</span>
                    <span className="font-mono text-sm font-extrabold text-[#b45309]">
                      {sheetCount} sheets
                    </span>
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={425}
                    step={5}
                    value={sheetCount}
                    onChange={(e) => setSheetCount(Number(e.target.value))}
                    className="mt-2 w-full accent-[#d97706]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#64748b]">
                    <span>10</span>
                    <span>100</span>
                    <span>250</span>
                    <span>425</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#334155]">
                    Interior Paper Stock Weight
                  </label>
                  <select
                    value={paperStockId}
                    onChange={(e) => setPaperStockId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#f8f7f3] px-3 py-2.5 text-xs font-semibold text-[#0b1820] outline-none focus:border-[#b45309]"
                  >
                    {PAPER_STOCKS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div>
                <label className="flex items-center justify-between text-xs font-bold text-[#334155]">
                  <span>Measured Finished Stack Thickness (Including Both Covers)</span>
                  <span className="font-mono text-sm font-extrabold text-[#b45309]">
                    {directThicknessMm.toFixed(1)} mm ({(directThicknessMm / 25.4).toFixed(2)}&quot;)
                  </span>
                </label>
                <input
                  type="range"
                  min={2}
                  max={46}
                  step={0.5}
                  value={directThicknessMm}
                  onChange={(e) => setDirectThicknessMm(Number(e.target.value))}
                  className="mt-2 w-full accent-[#d97706]"
                />
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#334155]">Front Cover Spec</label>
                <select
                  value={frontCoverId}
                  onChange={(e) => setFrontCoverId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#f8f7f3] px-3 py-2.5 text-xs font-semibold text-[#0b1820] outline-none focus:border-[#b45309]"
                >
                  {FRONT_COVERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155]">Back Cover Spec</label>
                <select
                  value={backCoverId}
                  onChange={(e) => setBackCoverId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#f8f7f3] px-3 py-2.5 text-xs font-semibold text-[#0b1820] outline-none focus:border-[#b45309]"
                >
                  {BACK_COVERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-bold text-[#334155]">Index Tab Dividers</label>
                <select
                  value={tabDividers}
                  onChange={(e) => setTabDividers(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#f8f7f3] px-3 py-2.5 text-xs font-semibold text-[#0b1820] outline-none focus:border-[#b45309]"
                >
                  {[0, 5, 8, 10, 12, 15].map((n) => (
                    <option key={n} value={n}>
                      {n === 0 ? "None (0 tabs)" : `${n} Mylar Tabs`}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155]">Document Format</label>
                <select
                  value={docFormatId}
                  onChange={(e) => setDocFormatId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#f8f7f3] px-3 py-2.5 text-xs font-semibold text-[#0b1820] outline-none focus:border-[#b45309]"
                >
                  {DOC_FORMATS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155]">Manufacturer Chart</label>
                <select
                  value={brandSpec}
                  onChange={(e) => setBrandSpec(e.target.value as BrandSpecId)}
                  className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#f8f7f3] px-3 py-2.5 text-xs font-semibold text-[#0b1820] outline-none focus:border-[#b45309]"
                >
                  {BRAND_SPECS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Document Presets */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                Quick Presets:
              </span>
              {[
                { label: "Client Proposal (35 sh · 24 lb)", sh: 35, st: "24lb", fr: "pvc10", bk: "grain80", tb: 0 },
                { label: "Training Manual (110 sh · 20 lb)", sh: 110, st: "20lb", fr: "pvc10", bk: "poly16", tb: 5 },
                { label: "Teacher Workbook (65 sh · 20 lb)", sh: 65, st: "20lb", fr: "poly15", bk: "poly16", tb: 0 },
                { label: "SOP Binder (240 sh · 24 lb)", sh: 240, st: "24lb", fr: "pvc10", bk: "press25", tb: 10 },
              ].map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => {
                    setInputMethod("sheets");
                    setSheetCount(pr.sh);
                    setPaperStockId(pr.st);
                    setFrontCoverId(pr.fr);
                    setBackCoverId(pr.bk);
                    setTabDividers(pr.tb);
                  }}
                  className="rounded-full border border-[#d6cfc2] bg-[#f8f7f3] px-3 py-1 text-[11px] font-semibold text-[#0b1820] transition hover:border-[#b45309] hover:text-[#b45309]"
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Output & Cross-Section SVG Column */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#0b1820] p-5 text-white sm:p-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                    Recommended Plastic Comb
                  </span>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span className="font-display text-4xl font-extrabold text-white">
                      {calc.matched.label}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#34d399]">
                      ({calc.matched.mm} mm · {calc.matched.shape})
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    {calc.format.rings} · {calc.turnEaseLabel}
                  </p>
                </div>

                {/* Live Scaled Spine Ring Cross-Section SVG */}
                <svg
                  width="126"
                  height="112"
                  viewBox="0 0 126 112"
                  className="shrink-0 rounded-xl border border-white/10 bg-white/5 p-1"
                  aria-label="Live spine ring cross-section diagram"
                >
                  {/* Ring circle / oval */}
                  <ellipse
                    cx="50"
                    cy="56"
                    rx={calc.matched.shape === "Oval" ? ringRadiusPx * 0.84 : ringRadiusPx * 0.72}
                    ry={ringRadiusPx * 0.72}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="5"
                  />
                  {/* Paper block + covers exiting right */}
                  <rect
                    x="56"
                    y={56 - stackHeightPx / 2}
                    width="62"
                    height={stackHeightPx}
                    rx="2"
                    fill="#f8f7f3"
                  />
                  <line
                    x1="56"
                    y1={56 - stackHeightPx / 2}
                    x2="118"
                    y2={56 - stackHeightPx / 2}
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                  />
                  <line
                    x1="56"
                    y1={56 + stackHeightPx / 2}
                    x2="118"
                    y2={56 + stackHeightPx / 2}
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <text x="8" y="106" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                    Clearance +{calc.clearanceMm.toFixed(1)}mm
                  </text>
                </svg>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-white/10 bg-white/6 p-3">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    Finished Stack (w/ Covers)
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-extrabold text-white">
                    {calc.finishedStackMm.toFixed(1)} mm / {calc.finishedStackIn.toFixed(2)}&quot;
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/6 p-3">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Punch Margin Backgauge
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-extrabold text-white">
                    {calc.matched.marginDepthMm} depth
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/6 p-3">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-sky-300">
                    Wire-O Equivalent
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-bold text-white">
                    {calc.matched.wireEquiv}
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/6 p-3">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#34d399]">
                    4:1 Spiral Coil Equiv.
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-bold text-white">
                    {calc.matched.coilEquiv}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <AmazonButton
                queryUS={`${calc.matched.label} ${calc.matched.mm}mm 19 ring plastic binding combs 100 pack`}
                queryES={`canutillos encuadernacion ${calc.matched.mm}mm plastico caja 100`}
                label={`Shop ${calc.matched.label} (${calc.matched.mm} mm) Combs`}
              />
              <button
                type="button"
                onClick={() => setActiveTab("batch")}
                className="text-xs font-bold text-amber-300 underline hover:text-white"
              >
                Price 25 / 50 / 100 Copies →
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[1.1fr_1fr]">
          {/* Batch Inputs */}
          <div className="space-y-5">
            <div>
              <p className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0b1820]">
                Batch Size (Manuals, Proposals, or Workbooks)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {[25, 50, 100, 250].map((qty) => (
                  <button
                    key={qty}
                    type="button"
                    onClick={() => setBatchCopies(qty)}
                    className={`rounded-xl px-4 py-2 font-mono text-xs font-extrabold transition ${
                      batchCopies === qty
                        ? "bg-[#0b1820] text-white shadow-sm"
                        : "border border-[#d6cfc2] bg-[#f8f7f3] text-[#0b1820] hover:border-[#b45309]"
                    }`}
                  >
                    {qty} Copies
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center justify-between text-xs font-bold text-[#334155]">
                <span>Custom Run Quantity</span>
                <span className="font-mono text-sm font-extrabold text-[#b45309]">
                  {batchCopies} bound copies
                </span>
              </label>
              <input
                type="range"
                min={10}
                max={500}
                step={5}
                value={batchCopies}
                onChange={(e) => setBatchCopies(Number(e.target.value))}
                className="mt-2 w-full accent-[#d97706]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#334155]">
                  Active Comb Spec (From Tab 1)
                </label>
                <div className="mt-1.5 rounded-xl border border-[#d6cfc2] bg-[#f8f7f3] px-3.5 py-2.5 font-mono text-xs font-bold text-[#0b1820]">
                  {calc.matched.label} ({calc.matched.mm} mm) · {calc.format.rings}
                </div>
              </div>
              <div>
                <label className="flex items-center justify-between text-xs font-bold text-[#334155]">
                  <span>Copy-Shop Benchmark</span>
                  <span className="font-mono font-extrabold text-[#0369a1]">
                    ${retailShopRate.toFixed(2)}/book
                  </span>
                </label>
                <input
                  type="range"
                  min={3.5}
                  max={8.5}
                  step={0.25}
                  value={retailShopRate}
                  onChange={(e) => setRetailShopRate(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#0369a1]"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#e2ddd2] bg-[#f8f7f3] p-4 text-xs text-[#334155]">
              <p className="font-display font-extrabold text-[#0b1820]">
                Consumable Cost Breakdown Per Bound Copy
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2 font-mono">
                <div className="rounded-lg bg-white p-2.5">
                  <span className="block text-[10px] text-[#64748b]">Comb Spine</span>
                  <strong className="text-[#0b1820]">${calc.combUnitCost.toFixed(2)}</strong>
                </div>
                <div className="rounded-lg bg-white p-2.5">
                  <span className="block text-[10px] text-[#64748b]">Front Cover</span>
                  <strong className="text-[#0b1820]">${calc.frontUnitCost.toFixed(2)}</strong>
                </div>
                <div className="rounded-lg bg-white p-2.5">
                  <span className="block text-[10px] text-[#64748b]">Back Cover</span>
                  <strong className="text-[#0b1820]">${calc.backUnitCost.toFixed(2)}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Batch Output Column */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#0b1820] p-5 text-white sm:p-6">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#34d399]">
                In-House Batch Cost ({calc.copies} Copies)
              </span>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-display text-4xl font-extrabold text-white">
                  ${calc.exactBatchUsedUsd.toFixed(2)}
                </span>
                <span className="font-mono text-sm font-bold text-amber-300">
                  (${calc.perBookConsumableUsd.toFixed(2)} / book)
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-300">
                Upfront carton order ({calc.combPacksNeeded}× {calc.use25Pack ? "25-pk" : "100-pk"} combs + cover boxes):{" "}
                <strong className="text-white">${calc.upfrontCartonOrderUsd.toFixed(2)}</strong>{" "}
                ({calc.combsBought - calc.copies} spare combs left for reprints)
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/12 p-3">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#34d399]">
                    Savings vs Copy Shop
                  </span>
                  <span className="mt-0.5 block font-mono text-lg font-extrabold text-white">
                    ${calc.netSavingsUsd.toFixed(0)} saved
                  </span>
                  <span className="text-[10px] text-slate-300">
                    vs ${calc.retailTotalUsd.toFixed(0)} retail
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/6 p-3">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Est. Bindery Time
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-extrabold text-white">
                    {calc.manualMinutes}m manual
                  </span>
                  <span className="text-[10px] text-slate-300">
                    ~{calc.electricMinutes}m electric punch
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <AmazonButton
                queryUS={`comb binding machine bundle with 100 ${calc.matched.label} binding combs and clear covers`}
                queryES={`kit encuadernadora canutillo plastico ${calc.matched.mm}mm y portadas 100`}
                label={`Shop ${calc.copies}-Copy Machine & Supply Kit`}
              />
              <button
                type="button"
                onClick={() => setActiveTab("spine")}
                className="text-xs font-bold text-sky-300 underline hover:text-white"
              >
                ← Edit Spine Thickness
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
