"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Sparkles, RefreshCw, ShoppingBag, Calendar, ShieldCheck, Sun, Code2 } from "lucide-react";

export default function FeaturedExhibition() {
  // Northline interactive state (Before / After)
  const [northlineMode, setNorthlineMode] = useState<"after" | "before">("after");

  // Meridian interactive state (Package selection)
  const [meridianTier, setMeridianTier] = useState<"comprehensive" | "essential">("comprehensive");

  // RØVE interactive state (Size selector & mini cart preview)
  const [roveSize, setRoveSize] = useState<string>("M");
  const [roveAdded, setRoveAdded] = useState<boolean>(false);

  // Maison Verre interactive state (Time of day ambient lighting)
  const [maisonMode, setMaisonMode] = useState<"golden" | "dawn" | "twilight">("golden");

  // Strata interactive state (Code language tab)
  const [strataLang, setStrataLang] = useState<"ts" | "py" | "curl">("ts");

  // Calder & Rowe interactive state (Discipline selection)
  const [calderDiscipline, setCalderDiscipline] = useState<"ma" | "arbitration" | "tax">("ma");

  return (
    <div className="space-y-12">
      {/* 1. NORTHLINE LOGISTICS - FULL WIDTH FEATURED CARD */}
      <article className="bg-white rounded-3xl p-8 md:p-12 border border-[#e6e8eb] shadow-sm hover:shadow-xl hover:border-[#0a1020]/20 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="px-3 py-1 bg-[#0a1020] text-[#b8ff72] rounded-full text-[10px] font-mono font-bold tracking-wider uppercase">
              B2B Website Redesign
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#0a1020]">
              Northline Logistics
            </h2>
          </div>

          <p className="text-[#333c4d] text-base md:text-lg leading-relaxed font-medium">
            Transforming an outdated logistics website into a modern lead-generation experience that builds trust with enterprise shippers.
          </p>

          <div className="space-y-2 pt-2 border-t border-[#f0f2f4]">
            <span className="text-[10px] font-mono tracking-widest text-[#7a818e] uppercase block font-bold">
              RELEVANT TO
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-medium text-[#0a1020]">
              <span className="px-3 py-1 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Logistics & Freight</span>
              <span className="px-3 py-1 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Manufacturing</span>
              <span className="px-3 py-1 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Industrial B2B</span>
              <span className="px-3 py-1 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Supply Chain</span>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-4">
            <Link
              href="/concepts/northline"
              className="px-6 py-3.5 rounded-full bg-[#0a1020] text-white hover:bg-[#232b39] transition-all text-xs font-mono font-bold flex items-center gap-2 shadow-md group"
            >
              <span>View Concept</span>
              <ArrowRight className="w-4 h-4 text-[#b8ff72] group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/case-studies/northline"
              className="text-xs font-semibold text-[#555e6c] hover:text-[#0a1020] transition-colors"
            >
              Read Case Study →
            </Link>
          </div>
        </div>

        {/* Northline Live Before/After Interactive Mock */}
        <div className="lg:col-span-6 bg-[#0a1020] text-white p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 font-mono shadow-2xl relative overflow-hidden">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[#8b95a8] text-[10px]">INTERACTIVE REDESIGN PREVIEW</span>
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setNorthlineMode("before")}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  northlineMode === "before"
                    ? "bg-[#ef4444] text-white shadow-sm"
                    : "text-[#8b95a8] hover:text-white"
                }`}
              >
                2014 Legacy
              </button>
              <button
                type="button"
                onClick={() => setNorthlineMode("after")}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  northlineMode === "after"
                    ? "bg-[#b8ff72] text-[#0a1020] shadow-sm"
                    : "text-[#8b95a8] hover:text-white"
                }`}
              >
                2026 Redesign
              </button>
            </div>
          </div>

          {northlineMode === "after" ? (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-4 rounded-xl bg-white/5 border border-[#b8ff72]/30 space-y-2">
                <div className="flex justify-between text-[11px] text-[#b8ff72]">
                  <span className="font-bold">ACTIVE TRADE CORRIDOR</span>
                  <span>ROTTERDAM → SINGAPORE</span>
                </div>
                <p className="text-white text-sm font-sans font-bold">
                  22 Days Direct Transit · Sub-2h Freight Rate Inquiries
                </p>
                <div className="flex items-center justify-between text-[10px] text-[#aeb6c6] pt-1">
                  <span>GLEC-Aligned Emissions</span>
                  <span className="text-[#b8ff72] font-bold">42.8 tCO2e (-18%)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="p-3 bg-white/5 rounded-lg border border-white/10 space-y-1">
                  <span className="text-[#7f899b] block">FIRST IMPRESSION</span>
                  <span className="text-white font-bold">Enterprise Authority</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/10 space-y-1">
                  <span className="text-[#7f899b] block">INQUIRY FUNNEL</span>
                  <span className="text-[#b8ff72] font-bold">2-Step Direct Intake</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 p-4 rounded-xl bg-[#1e293b] border border-red-500/30 text-[#94a3b8] animate-fadeIn">
              <div className="text-[11px] text-red-400 font-bold">⚠️ LEGACY ISSUES IDENTIFIED</div>
              <p className="text-xs font-sans">
                Dense 14-field unformatted fax forms, unoptimized stock clip-art, confusing regional phone trees, and high bounce rates among modern procurement officers.
              </p>
              <div className="text-[10px] text-[#64748b]">
                Click &quot;2026 Redesign&quot; above to view the transformed modern interface.
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[10px] text-[#7f899b]">
            <span>Lead Gen Architecture</span>
            <Link href="/concepts/northline" className="text-[#ddffc0] hover:underline font-bold">
              Test Live Redesign Switcher ↗
            </Link>
          </div>
        </div>
      </article>

      {/* 2. TWO-COLUMN ROW: MERIDIAN HEALTH + RØVE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* MERIDIAN HEALTH */}
        <article className="bg-white rounded-3xl p-8 md:p-10 border border-[#e6e8eb] shadow-sm hover:shadow-xl hover:border-[#0a1020]/20 transition-all duration-300 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-[#0f766e]/10 text-[#0f766e] rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border border-[#0f766e]/20">
                Healthcare & Diagnostics
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0a1020]">
                Meridian Health
              </h2>
            </div>

            <p className="text-[#333c4d] text-sm md:text-base leading-relaxed font-medium">
              A calm, accessible digital presence designed to build clinical trust and streamline private patient appointment bookings.
            </p>

            {/* Interactive Package Selector */}
            <div className="p-5 bg-[#0a1020] text-white rounded-2xl border border-white/10 space-y-4 font-mono shadow-inner">
              <div className="flex justify-between items-center text-[10px] text-[#7f899b]">
                <span>SELECT ASSESSMENT TIER</span>
                <span className="text-[#2dd4bf] font-bold">100/100 LIGHTHOUSE A11Y</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMeridianTier("essential")}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    meridianTier === "essential"
                      ? "bg-white/15 border-[#2dd4bf] text-white"
                      : "bg-white/5 border-white/10 text-[#aeb6c6] hover:bg-white/10"
                  }`}
                >
                  <span className="text-[10px] block text-[#2dd4bf]">TIER 01</span>
                  <strong className="text-xs block font-sans">Essential · £650</strong>
                </button>

                <button
                  type="button"
                  onClick={() => setMeridianTier("comprehensive")}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    meridianTier === "comprehensive"
                      ? "bg-white/15 border-[#2dd4bf] text-white"
                      : "bg-white/5 border-white/10 text-[#aeb6c6] hover:bg-white/10"
                  }`}
                >
                  <span className="text-[10px] block text-[#2dd4bf]">TIER 02</span>
                  <strong className="text-xs block font-sans">Comprehensive · £1,450</strong>
                </button>
              </div>

              <div className="text-[11px] text-[#cbd5e1] font-sans flex items-center justify-between pt-1">
                <span>{meridianTier === "comprehensive" ? "85 Biomarkers + MRI + Lead Physician Review" : "35 Biomarkers + Resting ECG + GP Strategy"}</span>
                <span className="text-[#2dd4bf] font-mono text-[10px] font-bold">Step 1 of 3</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#f0f2f4]">
              <span className="text-[10px] font-mono tracking-widest text-[#7a818e] uppercase block font-bold">
                RELEVANT TO
              </span>
              <div className="flex flex-wrap gap-1.5 text-xs font-medium text-[#0a1020]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Private Clinics</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Diagnostics</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Dentistry</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Healthcare</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#f0f2f4] flex items-center justify-between gap-3">
            <Link
              href="/concepts/meridian"
              className="px-5 py-3 rounded-full bg-[#0a1020] text-white hover:bg-[#232b39] transition-all text-xs font-mono font-bold flex items-center gap-1.5 shadow-md"
            >
              <span>View Concept</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#b8ff72]" />
            </Link>
            <Link
              href="/case-studies/meridian"
              className="text-xs font-semibold text-[#555e6c] hover:text-[#0a1020] transition-colors"
            >
              Case Study →
            </Link>
          </div>
        </article>

        {/* RØVE TECHNICAL APPAREL */}
        <article className="bg-white rounded-3xl p-8 md:p-10 border border-[#e6e8eb] shadow-sm hover:shadow-xl hover:border-[#0a1020]/20 transition-all duration-300 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-[#0a1020] text-white rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border border-white/20">
                Headless E-Commerce
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0a1020]">
                RØVE Technical Apparel
              </h2>
            </div>

            <p className="text-[#333c4d] text-sm md:text-base leading-relaxed font-medium">
              Direct-to-consumer technical outerwear built for instant product discovery and zero-friction mobile checkout.
            </p>

            {/* Interactive Size & Bag Demo */}
            <div className="p-5 bg-[#0a1020] text-white rounded-2xl border border-white/10 space-y-4 font-mono shadow-inner">
              <div className="flex justify-between items-center text-[10px] text-[#7f899b]">
                <span>AEGIS 3L HARD SHELL</span>
                <span className="text-[#b8ff72] font-bold">£340 · 28K MM HYDROSTATIC</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {["S", "M", "L", "XL"].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setRoveSize(sz)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        roveSize === sz
                          ? "bg-[#b8ff72] text-[#0a1020] shadow-sm"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setRoveAdded(!roveAdded)}
                  className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-sans font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#b8ff72]" />
                  <span>{roveAdded ? "In Bag (1)" : "Add to Bag"}</span>
                </button>
              </div>

              <div className="text-[10px] text-[#aeb6c6] pt-1 flex justify-between">
                <span>Selected: Size {roveSize} (Regular Fit)</span>
                <span className="text-[#b8ff72]">Zero-CLS Mini-Cart</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#f0f2f4]">
              <span className="text-[10px] font-mono tracking-widest text-[#7a818e] uppercase block font-bold">
                RELEVANT TO
              </span>
              <div className="flex flex-wrap gap-1.5 text-xs font-medium text-[#0a1020]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">DTC Brands</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Fashion & Apparel</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Activewear</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Premium Retail</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#f0f2f4] flex items-center justify-between gap-3">
            <Link
              href="/concepts/rove"
              className="px-5 py-3 rounded-full bg-[#0a1020] text-white hover:bg-[#232b39] transition-all text-xs font-mono font-bold flex items-center gap-1.5 shadow-md"
            >
              <span>View Concept</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#b8ff72]" />
            </Link>
            <Link
              href="/case-studies/rove"
              className="text-xs font-semibold text-[#555e6c] hover:text-[#0a1020] transition-colors"
            >
              Case Study →
            </Link>
          </div>
        </article>
      </div>

      {/* 3. MAISON VERRE - FULL WIDTH LUXURY HOSPITALITY CARD */}
      <article className="bg-white rounded-3xl p-8 md:p-12 border border-[#e6e8eb] shadow-sm hover:shadow-xl hover:border-[#0a1020]/20 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="px-3 py-1 bg-[#2ea56f]/10 text-[#2ea56f] rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border border-[#2ea56f]/20">
              Luxury Hospitality & Resorts
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#0a1020]">
              Maison Verre
            </h2>
          </div>

          <p className="text-[#333c4d] text-base md:text-lg leading-relaxed font-medium">
            An atmospheric architectural sanctuary combining spatial storytelling with frictionless reservation UX for high-AOV bookings.
          </p>

          <div className="space-y-2 pt-2 border-t border-[#f0f2f4]">
            <span className="text-[10px] font-mono tracking-widest text-[#7a818e] uppercase block font-bold">
              RELEVANT TO
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-medium text-[#0a1020]">
              <span className="px-3 py-1 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Boutique Hotels</span>
              <span className="px-3 py-1 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Luxury Resorts</span>
              <span className="px-3 py-1 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Private Villas</span>
              <span className="px-3 py-1 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Fine Dining</span>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-4">
            <Link
              href="/concepts/maison-verre"
              className="px-6 py-3.5 rounded-full bg-[#0a1020] text-white hover:bg-[#232b39] transition-all text-xs font-mono font-bold flex items-center gap-2 shadow-md group"
            >
              <span>View Concept</span>
              <ArrowRight className="w-4 h-4 text-[#b8ff72] group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/case-studies/maison-verre"
              className="text-xs font-semibold text-[#555e6c] hover:text-[#0a1020] transition-colors"
            >
              Read Case Study →
            </Link>
          </div>
        </div>

        {/* Maison Verre Interactive Ambient Lighting Mock */}
        <div
          className={`lg:col-span-6 text-white p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 font-mono shadow-2xl transition-colors duration-700 relative overflow-hidden ${
            maisonMode === "dawn"
              ? "bg-gradient-to-br from-[#1e293b] to-[#0f172a]"
              : maisonMode === "golden"
              ? "bg-gradient-to-br from-[#3b2210] to-[#0a1020]"
              : "bg-gradient-to-br from-[#090d16] to-[#020408]"
          }`}
        >
          <div className="flex justify-between items-center text-xs">
            <span className="text-[#aeb6c6] text-[10px]">TIME-OF-DAY AMBIENT LIGHTING</span>
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10">
              <button
                type="button"
                onClick={() => setMaisonMode("dawn")}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  maisonMode === "dawn" ? "bg-[#38bdf8] text-[#0a1020]" : "text-[#8b95a8] hover:text-white"
                }`}
              >
                Dawn
              </button>
              <button
                type="button"
                onClick={() => setMaisonMode("golden")}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  maisonMode === "golden" ? "bg-[#f59e0b] text-[#0a1020]" : "text-[#8b95a8] hover:text-white"
                }`}
              >
                Golden
              </button>
              <button
                type="button"
                onClick={() => setMaisonMode("twilight")}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  maisonMode === "twilight" ? "bg-[#818cf8] text-[#0a1020]" : "text-[#8b95a8] hover:text-white"
                }`}
              >
                Twilight
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-3">
            <div className="flex justify-between text-[11px] text-[#ddffc0]">
              <span>SANCTUARY PAVILION SUITE</span>
              <span>FROM €820 / NIGHT</span>
            </div>
            <p className="text-white text-sm font-serif italic">
              Floor-to-ceiling alpine glass walls with integrated thermal privacy tinting.
            </p>
            <div className="flex items-center justify-between text-[10px] text-[#cbd5e1] pt-1">
              <span>Dynamic Concierge Intake</span>
              <span className="text-[#b8ff72] font-bold">Apple Pay Simulated Drawer</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[10px] text-[#aeb6c6]">
            <span>Engadin, Switzerland</span>
            <Link href="/concepts/maison-verre" className="text-[#ddffc0] hover:underline font-bold">
              Explore Live Sanctuary ↗
            </Link>
          </div>
        </div>
      </article>

      {/* 4. TWO-COLUMN ROW: STRATA ENGINE + CALDER & ROWE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* STRATA ENGINE */}
        <article className="bg-white rounded-3xl p-8 md:p-10 border border-[#e6e8eb] shadow-sm hover:shadow-xl hover:border-[#0a1020]/20 transition-all duration-300 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-[#5f72ff]/10 text-[#5f72ff] rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border border-[#5f72ff]/20">
                AI & B2B SaaS
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0a1020]">
                Strata Engine
              </h2>
            </div>

            <p className="text-[#333c4d] text-sm md:text-base leading-relaxed font-medium">
              Translating complex vector search infrastructure into intuitive technical trust and developer adoption.
            </p>

            {/* Interactive Code Terminal */}
            <div className="p-5 bg-[#0a1020] text-white rounded-2xl border border-white/10 space-y-3 font-mono shadow-inner text-xs">
              <div className="flex justify-between items-center text-[10px] text-[#7f899b]">
                <div className="flex items-center gap-1">
                  {(["ts", "py", "curl"] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setStrataLang(l)}
                      className={`px-2 py-0.5 rounded uppercase text-[9px] font-bold cursor-pointer ${
                        strataLang === l ? "bg-[#5f72ff] text-white" : "text-[#7f899b] hover:text-white"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <span className="text-[#67e8f9] font-bold">p99: 3.8ms</span>
              </div>

              <div className="p-3 bg-black/50 rounded-lg text-[11px] leading-relaxed text-[#93c5fd] font-mono overflow-x-auto">
                {strataLang === "ts" && `const { matches } = await strata.search({\n  vector: [0.24, -0.81, 0.55],\n  topK: 10\n});`}
                {strataLang === "py" && `results = strata.search(\n    vector=[0.24, -0.81, 0.55],\n    top_k=10\n)`}
                {strataLang === "curl" && `curl -X POST https://api.strata.io/v1/search \\\n  -H "Authorization: Bearer $KEY"`}
              </div>

              <div className="text-[10px] text-[#7f899b] flex justify-between">
                <span>SIMD Pipeline Architecture</span>
                <span className="text-[#b8ff72]">Live Comparison Engine</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#f0f2f4]">
              <span className="text-[10px] font-mono tracking-widest text-[#7a818e] uppercase block font-bold">
                RELEVANT TO
              </span>
              <div className="flex flex-wrap gap-1.5 text-xs font-medium text-[#0a1020]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Developer Tools</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Infrastructure</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">AI Startups</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">B2B SaaS</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#f0f2f4] flex items-center justify-between gap-3">
            <Link
              href="/concepts/strata"
              className="px-5 py-3 rounded-full bg-[#0a1020] text-white hover:bg-[#232b39] transition-all text-xs font-mono font-bold flex items-center gap-1.5 shadow-md"
            >
              <span>View Concept</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#b8ff72]" />
            </Link>
            <Link
              href="/case-studies/strata"
              className="text-xs font-semibold text-[#555e6c] hover:text-[#0a1020] transition-colors"
            >
              Case Study →
            </Link>
          </div>
        </article>

        {/* CALDER & ROWE */}
        <article className="bg-white rounded-3xl p-8 md:p-10 border border-[#e6e8eb] shadow-sm hover:shadow-xl hover:border-[#0a1020]/20 transition-all duration-300 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-[#80182a]/10 text-[#80182a] rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border border-[#80182a]/20">
                Corporate Law & Advisory
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0a1020]">
                Calder & Rowe
              </h2>
            </div>

            <p className="text-[#333c4d] text-sm md:text-base leading-relaxed font-medium">
              A restrained, typography-first corporate advisory experience projecting institutional authority and partner expertise.
            </p>

            {/* Interactive Discipline Explorer */}
            <div className="p-5 bg-[#0a1020] text-white rounded-2xl border border-white/10 space-y-3 font-mono shadow-inner text-xs">
              <div className="flex justify-between items-center text-[10px] text-[#7f899b]">
                <span>PRACTICE DISCIPLINES</span>
                <span className="text-[#fca5a5] font-bold">CHANCERY LANE, LONDON</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setCalderDiscipline("ma")}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                    calderDiscipline === "ma" ? "bg-[#80182a] text-white" : "bg-white/10 text-[#cbd5e1] hover:bg-white/20"
                  }`}
                >
                  Cross-Border M&A
                </button>
                <button
                  type="button"
                  onClick={() => setCalderDiscipline("arbitration")}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                    calderDiscipline === "arbitration" ? "bg-[#80182a] text-white" : "bg-white/10 text-[#cbd5e1] hover:bg-white/20"
                  }`}
                >
                  Commercial Arbitration
                </button>
              </div>

              <div className="p-3 bg-black/40 rounded-lg text-[11px] font-serif italic text-[#e2e8f0]">
                {calderDiscipline === "ma"
                  ? "Advising European corporates and private equity houses on multi-jurisdiction cross-border transactions."
                  : "Representing sovereign and commercial entities before the LCIA and ICC international tribunals."}
              </div>

              <div className="text-[10px] text-[#7f899b] flex justify-between">
                <span>Conflict Check Desk</span>
                <span className="text-[#fca5a5]">Senior Partner Registry</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#f0f2f4]">
              <span className="text-[10px] font-mono tracking-widest text-[#7a818e] uppercase block font-bold">
                RELEVANT TO
              </span>
              <div className="flex flex-wrap gap-1.5 text-xs font-medium text-[#0a1020]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Law Firms</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Consultants</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Accountants</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f0e8] border border-[#e6e8eb]">Advisory</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#f0f2f4] flex items-center justify-between gap-3">
            <Link
              href="/concepts/calder-rowe"
              className="px-5 py-3 rounded-full bg-[#0a1020] text-white hover:bg-[#232b39] transition-all text-xs font-mono font-bold flex items-center gap-1.5 shadow-md"
            >
              <span>View Concept</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#b8ff72]" />
            </Link>
            <Link
              href="/case-studies/calder-rowe"
              className="text-xs font-semibold text-[#555e6c] hover:text-[#0a1020] transition-colors"
            >
              Case Study →
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
