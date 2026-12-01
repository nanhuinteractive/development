"use client";

import { useState } from "react";
import { ResidencePlan } from "./ResidencePlan";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, Bath, Bed, Building2, Calendar, CheckCircle2, ChevronRight, Eye, Home, Layers, MapPin, Maximize2, Phone, Shield, Sparkles, User } from "lucide-react";

export default function VeyraResidencesPage() {
  // Selected residence unit state
  const [selectedUnit, setSelectedUnit] = useState<"garden" | "terrace" | "penthouse">("penthouse");

  // Metric unit toggle (sq ft vs sq m)
  const [metricUnit, setMetricUnit] = useState<"sqft" | "sqm">("sqft");

  // Private viewing modal state
  const [isViewingOpen, setIsViewingOpen] = useState(false);
  const [viewingSubmitted, setViewingSubmitted] = useState(false);

  const units = {
    garden: {
      name: "The Garden Residence (Unit 02)",
      level: "Ground & Lower Ground",
      beds: 2,
      baths: 2.5,
      sqft: 2150,
      sqm: 200,
      price: "£4,250,000",
      status: "AVAILABLE",
      description: "Private landscaped courtyard garden with seamless floor-to-ceiling glass sliding partitions, bespoke Italian kitchen, and subterranean wine cellar.",
    },
    terrace: {
      name: "The Parkview Suite (Unit 05)",
      level: "Floor 04",
      beds: 3,
      baths: 3.5,
      sqft: 3420,
      sqm: 318,
      price: "£7,800,000",
      status: "AVAILABLE",
      description: "Dual-aspect living salon with wrap-around terrace overlooking Hyde Park greenery. Direct key-accessed private elevator.",
    },
    penthouse: {
      name: "The Crown Penthouse (Unit PH)",
      level: "Floors 07 & 08 (Duplex)",
      beds: 4,
      baths: 4.5,
      sqft: 5200,
      sqm: 483,
      price: "£14,500,000",
      status: "AVAILABLE (OFF-MARKET)",
      description: "Crown duplex penthouse featuring a 360-degree skyline terrace, private rooftop plunge pool, sculptural bronze staircase, and 24-hour dedicated butler concierge.",
    },
  };

  const currentUnit = units[selectedUnit];

  return (
    <div className="n-demo-page min-h-screen bg-[#0d1017] text-[#e8e6e1] font-sans antialiased selection:bg-[#d4af37]/30 selection:text-[#fff]">
      <ConceptBanner conceptName="Veyra Residences" industry="Luxury Residential Real Estate Development" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#0d1017]/90 backdrop-blur-md border-b border-white/10 pt-5 pb-5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#d4af37] to-[#997b24] flex items-center justify-center text-black font-serif font-bold text-sm shadow-md">
              V
            </div>
            <div>
              <span className="font-serif tracking-widest text-lg font-bold text-white block leading-none">VEYRA</span>
              <span className="text-[9px] font-mono tracking-widest text-[#d4af37] uppercase block">Knightsbridge · London</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-serif tracking-widest text-[#9ca3af]">
            <a href="#residences" className="hover:text-white transition-colors">THE RESIDENCES</a>
            
            
            
          </nav>

          <button
            onClick={() => setIsViewingOpen(true)}
            className="px-4 py-2 rounded-sm bg-[#d4af37] text-black font-serif font-bold text-xs hover:bg-[#bfa035] transition-all flex items-center gap-1.5 shadow-md"
          >
            <span>Request Private Viewing</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="n-hospitality-hero property-veyra pt-28 pb-24 px-6 md:px-12 text-center relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#141824] to-[#0d1017]">
          <div className="max-w-4xl mx-auto space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-white/5 border border-[#d4af37]/30 text-xs font-serif text-[#d4af37]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SELF-INITIATED CONCEPT · LUXURY RESIDENTIAL PROPERTY</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-[1.08] text-white">
              Designed for the way you <br className="hidden sm:inline" />
              <em className="italic font-normal text-[#d4af37]">want to live.</em>
            </h1>

            <p className="text-base md:text-lg text-[#9ca3af] max-w-xl mx-auto leading-relaxed font-serif">
              An exclusive collection of eight bespoke parkside residences in Knightsbridge, uniting timeless limestone facades with peerless contemporary craftsmanship.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4 text-xs font-serif">
              <button
                onClick={() => setIsViewingOpen(true)}
                className="px-8 py-3.5 rounded-sm bg-[#d4af37] text-black font-bold hover:bg-[#bfa035] transition-all shadow-lg"
              >
                Schedule Confidential Viewing
              </button>
              <a
                href="#residences"
                className="px-8 py-3.5 rounded-sm border border-white/20 text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2 tracking-wide"
              >
                <span>Explore Availability & Floorplans</span>
              </a>
            </div>

            {/* Credibility Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-white/10 text-left text-xs font-serif">
              <div className="p-4 bg-white/5 rounded-sm border border-white/5">
                <span className="text-[10px] text-[#9ca3af] font-mono block uppercase">COLLECTION</span>
                <strong className="text-lg text-white block font-bold">8 Private Homes</strong>
                <span className="text-[10px] text-[#d4af37] block mt-0.5">Low-Density Boutique</span>
              </div>
              <div className="p-4 bg-white/5 rounded-sm border border-white/5">
                <span className="text-[10px] text-[#9ca3af] font-mono block uppercase">CONCIERGE</span>
                <strong className="text-lg text-white block font-bold">24-Hour Valet</strong>
                <span className="text-[10px] text-[#9ca3af] block mt-0.5">Subterranean Car Lift</span>
              </div>
              <div className="p-4 bg-white/5 rounded-sm border border-white/5">
                <span className="text-[10px] text-[#9ca3af] font-mono block uppercase">WELLNESS</span>
                <strong className="text-lg text-white block font-bold">Private Spa & Pool</strong>
                <span className="text-[10px] text-[#9ca3af] block mt-0.5">Hydrotherapy Vitality</span>
              </div>
              <div className="p-4 bg-white/5 rounded-sm border border-white/5">
                <span className="text-[10px] text-[#9ca3af] font-mono block uppercase">COMPLETION</span>
                <strong className="text-lg text-white block font-bold">Q4 2026</strong>
                <span className="text-[10px] text-[#10b981] block mt-0.5">On Schedule</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#6b7280] pt-1">
              *Fictional luxury residential property developer interface for design demonstration.
            </p>
          </div>
        </section>

        {/* Interactive Residences & Floorplans Section */}
        <section id="residences" className="py-24 px-6 md:px-12 bg-[#0a0c12] border-b border-white/10">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#d4af37] tracking-widest uppercase block font-bold">01 / AVAILABILITY MATRIX</span>
                <h2 className="text-3xl md:text-5xl font-serif text-white">Residence Explorer</h2>
              </div>

              {/* Metric Switcher */}
              <div className="flex items-center gap-2 bg-white/5 p-1 rounded-sm border border-white/10 text-xs font-mono">
                <span className="text-[#9ca3af] px-2 text-[10px]">UNIT:</span>
                <button
                  onClick={() => setMetricUnit("sqft")}
                  className={`px-3 py-1 rounded-sm transition-all ${
                    metricUnit === "sqft" ? "bg-[#d4af37] text-black font-bold" : "text-[#9ca3af] hover:text-white"
                  }`}
                >
                  SQ FT
                </button>
                <button
                  onClick={() => setMetricUnit("sqm")}
                  className={`px-3 py-1 rounded-sm transition-all ${
                    metricUnit === "sqm" ? "bg-[#d4af37] text-black font-bold" : "text-[#9ca3af] hover:text-white"
                  }`}
                >
                  SQ M
                </button>
              </div>
            </div>

            {/* Residence Selector Tabs */}
            <div className="flex flex-wrap gap-2 text-xs font-serif">
              {(["garden", "terrace", "penthouse"] as const).map((u) => (
                <button
                  key={u}
                  onClick={() => setSelectedUnit(u)}
                  className={`px-6 py-3 rounded-sm border transition-all ${
                    selectedUnit === u
                      ? "bg-[#d4af37] text-black border-[#d4af37] font-bold"
                      : "bg-white/5 text-[#9ca3af] border-white/10 hover:border-white/30"
                  }`}
                >
                  {units[u].name}
                </button>
              ))}
            </div>

            {/* Residence Detail & Floorplan Specs */}
            <div className="bg-[#121620] rounded-sm p-8 md:p-12 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-[#d4af37] uppercase">{currentUnit.level}</span>
                    <span className="px-2 py-0.5 bg-[#10b981]/20 text-[#10b981] text-[10px] font-mono rounded">
                      {currentUnit.status}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif text-white mt-1">{currentUnit.name}</h3>
                  <p className="text-xs md:text-sm text-[#9ca3af] font-serif leading-relaxed mt-2">
                    {currentUnit.description}
                  </p>
                </div>

                <ResidencePlan unit={selectedUnit}/>
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 text-center font-serif">
                  <div className="p-4 bg-white/5 rounded-sm">
                    <Bed className="w-4 h-4 mx-auto text-[#d4af37] mb-1" />
                    <span className="text-[10px] text-[#9ca3af] block font-mono">BEDROOMS</span>
                    <strong className="text-base text-white">{currentUnit.beds} Suites</strong>
                  </div>
                  <div className="p-4 bg-white/5 rounded-sm">
                    <Bath className="w-4 h-4 mx-auto text-[#d4af37] mb-1" />
                    <span className="text-[10px] text-[#9ca3af] block font-mono">BATHROOMS</span>
                    <strong className="text-base text-white">{currentUnit.baths} Marble Baths</strong>
                  </div>
                  <div className="p-4 bg-white/5 rounded-sm">
                    <Maximize2 className="w-4 h-4 mx-auto text-[#d4af37] mb-1" />
                    <span className="text-[10px] text-[#9ca3af] block font-mono">INTERNAL AREA</span>
                    <strong className="text-base text-white">
                      {metricUnit === "sqft" ? `${currentUnit.sqft} sq ft` : `${currentUnit.sqm} sq m`}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 bg-[#0a0c12] rounded-sm border border-white/10 space-y-6 text-center">
                <span className="text-[10px] font-mono text-[#9ca3af] uppercase block">OFFERING PRICE</span>
                <div className="text-3xl font-serif font-bold text-[#d4af37]">{currentUnit.price}</div>
                <span className="text-[10px] text-[#9ca3af] block font-serif">999-Year Leasehold + Share of Freehold</span>
                <button
                  onClick={() => setIsViewingOpen(true)}
                  className="w-full py-3.5 rounded-sm bg-[#d4af37] text-black font-bold text-xs font-serif hover:bg-[#bfa035] transition-all shadow-md"
                >
                  Request Private Floorplan Pack
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#0d1017] text-white border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/5 border border-white/10 text-xs font-mono text-[#d4af37]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white">
              Launching a residential property development?
            </h2>
            <p className="text-xs md:text-sm text-[#9ca3af] leading-relaxed max-w-xl mx-auto font-serif">
              We craft high-AOV, cinematic digital flagships for prime architectural developments, private residences, and landmark estates.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-serif text-xs">
              <Link
                href="/#contact"
                className="px-8 py-3.5 rounded-sm bg-[#d4af37] text-black font-bold hover:bg-[#bfa035] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss a Property Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/veyra"
                className="px-8 py-3.5 rounded-sm border border-white/20 text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Veyra Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#6b7280]">
              <Link href="/concepts/northline" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Northline Logistics
              </Link>
              <Link href="/concepts/rove" className="text-[#d4af37] hover:underline flex items-center gap-1">
                Next: RØVE (E-Commerce) <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Viewing Modal */}
      {isViewingOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141824] text-white rounded-sm p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-white/20 font-serif text-xs">
            <button
              onClick={() => {
                setIsViewingOpen(false);
                setViewingSubmitted(false);
              }}
              className="absolute top-4 right-4 text-[#9ca3af] hover:text-white font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-widest block font-bold">CONFIDENTIAL ENQUIRY</span>
              <h3 className="text-2xl font-bold text-white">Schedule Viewing</h3>
            </div>

            {viewingSubmitted ? (
              <div className="p-6 bg-white/5 border border-white/10 rounded-sm text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 mx-auto text-[#d4af37]" />
                <strong className="block text-sm text-white">Viewing Requested (Demo)</strong>
                <p className="text-[#9ca3af] text-[11px]">
                  Your simulated viewing request is for {currentUnit.name}.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setViewingSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-[#9ca3af] uppercase block">SELECTED RESIDENCE</label>
                  <select aria-label="Selected residence" value={selectedUnit} onChange={e => setSelectedUnit(e.target.value as keyof typeof units)} className="w-full px-3.5 py-2.5 rounded-sm border border-white/10 bg-[#0a0c12] text-white focus:outline-none">
                    <option value="penthouse">The Crown Penthouse (Unit PH) - £14.5M</option>
                    <option value="terrace">The Parkview Suite (Unit 05) - £7.8M</option>
                    <option value="garden">The Garden Residence (Unit 02) - £4.25M</option>
                  </select>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-[#9ca3af] uppercase block">CONTACT EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="representative@familyoffice.com"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-white/10 bg-[#0a0c12] text-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-sm bg-[#d4af37] text-black font-bold hover:bg-[#bfa035] transition-all shadow-md"
                >
                  Transmit Confidential Request (Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#06080c] text-[#6b7280] text-[11px] font-serif border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-widest block font-bold">VEYRA KNIGHTSBRIDGE LTD</span>
              <span>Fictional Property Development · Conceptual Showcase Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#d4af37] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#4b5563] font-mono leading-relaxed">
            <strong className="text-[#6b7280]">Concept Disclaimer:</strong> Veyra Residences is a fictional luxury residential development created as a self-initiated design and engineering concept by Nanhu Interactive. All residence dimensions, specifications, pricing, floorplans, and viewing schedules are illustrative and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
