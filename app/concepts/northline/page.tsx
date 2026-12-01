"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { Anchor, ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Clock, Container, FileText, Globe, MapPin, Navigation, Phone, RefreshCcw, Shield, Sparkles, Truck, Users } from "lucide-react";

export default function NorthlineLogisticsPage() {
  // Mode switcher: Modern Redesign vs Legacy 2014
  const [viewMode, setViewMode] = useState<"modern" | "legacy">("modern");

  // Freight quote modal state
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Selected corridor state
  const [selectedCorridor, setSelectedCorridor] = useState<"transatlantic" | "pacific" | "europe">("transatlantic");

  const corridors = {
    transatlantic: {
      name: "Transatlantic Gateway (UK/EU ↔ North America)",
      transit: "7–10 Days Maritime / 24h Air",
      hubs: "Southampton · Rotterdam · New York / New Jersey · Savannah",
      capacity: "Heavy Machinery, Cold-Chain Pharma, Automotive Tier-1",
    },
    pacific: {
      name: "Asia-Pacific Supply Chain Corridor",
      transit: "12–16 Days Maritime / 36h Air",
      hubs: "Shanghai · Singapore · Long Beach · Vancouver",
      capacity: "Consumer Electronics, Renewable Energy Components, Dry Bulk",
    },
    europe: {
      name: "Pan-European Intermodal Rail & Road",
      transit: "24–48h Dedicated Haulage",
      hubs: "Duisburg · Milan · Warsaw · Antwerp",
      capacity: "Just-In-Time Industrial Supply, Temperature Controlled",
    },
  };

  const currentCorridor = corridors[selectedCorridor];

  return (
    <div className="n-demo-page min-h-screen font-sans antialiased">
      <ConceptBanner conceptName="Northline Logistics" industry="B2B Freight & Supply Chain Redesign" />

      {/* Redesign Toggle Banner */}
      <div className="bg-[#0f172a] text-white px-6 py-2.5 text-xs font-mono flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-pulse"></span>
          <span className="text-[#cbd5e1]">REDESIGN CASE COMPARISON:</span>
        </div>
        <div className="flex bg-white/10 p-0.5 rounded-lg border border-white/10 text-[11px]">
          <button
            onClick={() => setViewMode("modern")}
            className={`px-3 py-1 rounded-md transition-all ${
              viewMode === "modern" ? "bg-[#f59e0b] text-black font-bold" : "text-[#94a3b8] hover:text-white"
            }`}
          >
            ✓ Nanhu Redesign (2026)
          </button>
          <button
            onClick={() => setViewMode("legacy")}
            className={`px-3 py-1 rounded-md transition-all ${
              viewMode === "legacy" ? "bg-[#dc2626] text-white font-bold" : "text-[#94a3b8] hover:text-white"
            }`}
          >
            ✕ Legacy Website (2014)
          </button>
        </div>
      </div>

      {viewMode === "legacy" ? (
        /* ================== SIMULATED LEGACY 2014 WEBSITE ================== */
        <div className="bg-[#dcdcdc] text-[#222222] font-serif min-h-[90vh] p-4 text-xs">
          <div className="max-w-4xl mx-auto bg-white border-2 border-[#999] shadow-lg">
            {/* 2014 Header */}
            <div className="bg-gradient-to-b from-[#003366] to-[#001f3f] text-white p-4 flex justify-between items-center border-b-4 border-[#cc9900]">
              <div>
                <h1 className="text-2xl font-bold tracking-wider italic">NORTHLINE LOGISTICS CORP.</h1>
                <p className="text-[10px] text-[#ccc]">ESTABLISHED 1988 · GLOBAL FREIGHT FORWARDING & WAREHOUSING</p>
              </div>
              <div className="text-right text-[10px] font-mono">
                <div>CALL TOLL FREE: 1-800-555-FRT</div>
                <div>FAX: 1-800-555-FAXX</div>
              </div>
            </div>

            {/* 2014 Cluttered Navigation */}
            <div className="bg-[#e6e6e6] p-2 border-b border-[#999] flex flex-wrap gap-3 text-[11px] font-bold text-[#003366]">
              <span className="hover:underline">HOME</span> |
              <span className="hover:underline">ABOUT US</span> |
              <span className="hover:underline">OCEAN FREIGHT SERVICES</span> |
              <span className="hover:underline">AIR CARGO SOLUTIONS</span> |
              <span className="hover:underline">TRUCKING & LTL</span> |
              <span className="hover:underline">CUSTOMS BROKERAGE</span> |
              <span className="hover:underline">TRACK SHIPMENT</span> |
              <span className="hover:underline">CONTACT US</span>
            </div>

            {/* 2014 Body Content */}
            <div className="p-6 space-y-4">
              <div className="p-4 bg-[#ffffcc] border border-[#ddbb00] text-center">
                <strong className="text-sm text-[#990000] block">WELCOME TO OUR VALUED CLIENTS AND PARTNERS</strong>
                <p className="text-[11px] mt-1">
                  Northline Logistics is a full-service provider of international multimodal freight solutions. We provide containerized shipping, breakbulk services, refrigerated cargo, and bonded warehousing across 40 countries.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 text-[11px]">
                <div className="p-3 border border-[#ccc] bg-[#f9f9f9]">
                  <strong className="block text-[#003366] mb-1">Ocean Transportation</strong>
                  <p>FCL and LCL container bookings with major global ocean carriers. Weekly departures guaranteed.</p>
                </div>
                <div className="p-3 border border-[#ccc] bg-[#f9f9f9]">
                  <strong className="block text-[#003366] mb-1">Air Cargo Priority</strong>
                  <p>Next-flight-out expedited air forwarding for time-sensitive parts, documents, and samples.</p>
                </div>
                <div className="p-3 border border-[#ccc] bg-[#f9f9f9]">
                  <strong className="block text-[#003366] mb-1">Customs Clearance</strong>
                  <p>Licensed in-house customs brokers ensuring compliance with local import/export tariffs.</p>
                </div>
              </div>

              <div className="p-4 bg-[#f0f0f0] border border-[#ccc] text-center space-y-2">
                <span className="text-xs font-bold text-[#003366]">NEED A RATE QUOTE? FILL OUT OUR 14-FIELD FORM OR FAX YOUR BILL OF LADING</span>
                <div>
                  <button
                    onClick={() => setViewMode("modern")}
                    className="px-4 py-2 bg-[#003366] text-white font-bold rounded shadow hover:bg-[#002244]"
                  >
                    Switch back to Modern 2026 Redesign →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================== MODERN 2026 REDESIGN WEBSITE ================== */
        <div className="bg-[#f8fafc] text-[#0f172a] selection:bg-[#f59e0b]/20 selection:text-[#0f172a]">
          {/* Header */}
          <header className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-[#e2e8f0] pt-4 pb-4 px-6 md:px-12">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0f172a] flex items-center justify-center text-[#f59e0b] font-bold text-sm shadow-sm">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold tracking-tight text-base text-[#0f172a] block leading-none">NORTHLINE</span>
                  <span className="text-[9px] font-mono tracking-wider text-[#64748b] uppercase block font-semibold">Global Freight & Logistics</span>
                </div>
              </div>

              <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-[#475569]">
                
                <a href="#corridors" className="hover:text-[#0f172a] transition-colors">NETWORK CORRIDORS</a>
                
                <button type="button" onClick={() => setIsQuoteOpen(true)} className="hover:text-[#0f172a] transition-colors">CONSULTATION</button>
              </nav>

              <button
                onClick={() => setIsQuoteOpen(true)}
                className="px-4 py-2 rounded-lg bg-[#0f172a] text-white text-xs font-semibold hover:bg-[#1e293b] transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span>Request Freight Quote</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#f59e0b]" />
              </button>
            </div>
          </header>

          {/* Hero Section */}
          <section className="pt-24 pb-20 px-6 md:px-12 bg-[#0f172a] text-white relative overflow-hidden">
            <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-[#f59e0b]">
                <Shield className="w-3.5 h-3.5" />
                <span>SELF-INITIATED REDESIGN CASE STUDY · B2B FREIGHT & SUPPLY CHAIN</span>
              </div>

              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] text-white">
                Predictable freight across <br className="hidden sm:inline" />
                <span className="text-[#f59e0b]">global corridors.</span>
              </h1>

              <p className="text-base md:text-lg text-[#94a3b8] max-w-2xl mx-auto leading-relaxed">
                Modern multi-modal freight forwarding, real-time customs brokerage, and cold-chain supply execution for industrial manufacturers and global distributors.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 text-xs font-semibold">
                <button
                  onClick={() => setIsQuoteOpen(true)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#f59e0b] text-black font-bold hover:bg-[#d97706] transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Request Freight Consultation</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <a
                  href="#corridors"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2 font-mono"
                >
                  <span>Explore Trade Corridors</span>
                </a>
              </div>

              {/* Redesign Performance Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-white/10 text-left text-xs font-mono">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-[#94a3b8] block uppercase">ON-TIME PERFORMANCE</span>
                  <strong className="text-xl text-white block font-bold">99.4%</strong>
                  <span className="text-[10px] text-[#10b981] block mt-0.5">● Guaranteed Capacity SLA</span>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-[#94a3b8] block uppercase">CUSTOMS CLEARANCE</span>
                  <strong className="text-xl text-white block font-bold">&lt;4 Hours</strong>
                  <span className="text-[10px] text-[#94a3b8] block mt-0.5">Automated EDI Brokerage</span>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-[#94a3b8] block uppercase">PORT NETWORKS</span>
                  <strong className="text-xl text-white block font-bold">42 Hubs</strong>
                  <span className="text-[10px] text-[#f59e0b] block mt-0.5">Dedicated Corridors</span>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-[#94a3b8] block uppercase">CARBON TRACKING</span>
                  <strong className="text-xl text-white block font-bold">GLEC-Aligned</strong>
                  <span className="text-[10px] text-[#10b981] block mt-0.5">Emissions Reporting</span>
                </div>
              </div>
            </div>
          </section>

          {/* Network Corridors Explorer */}
          <section id="corridors" className="py-24 px-6 md:px-12 bg-white border-b border-[#e2e8f0]">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-xs font-mono text-[#f59e0b] tracking-widest uppercase block font-bold">01 / GLOBAL SUPPLY CORRIDORS</span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#0f172a]">Dedicated Trade Routes</h2>
                <p className="text-xs md:text-sm text-[#64748b] max-w-xl mx-auto">
                  Select a strategic trade corridor to view dedicated maritime sailings, customs hubs, and specialized cargo handling capacity.
                </p>
              </div>

              {/* Corridor Switcher */}
              <div className="flex justify-center">
                <div className="inline-flex p-1.5 rounded-2xl bg-[#f1f5f9] border border-[#cbd5e1] text-xs font-semibold">
                  {(["transatlantic", "pacific", "europe"] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedCorridor(c)}
                      className={`px-5 py-2.5 rounded-xl transition-all capitalize ${
                        selectedCorridor === c
                          ? "bg-[#0f172a] text-white shadow-sm"
                          : "text-[#64748b] hover:text-[#0f172a]"
                      }`}
                    >
                      {c === "transatlantic" ? "Transatlantic (UK/US)" : c === "pacific" ? "Asia-Pacific" : "Pan-European"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Corridor Details Card */}
              <div className="bg-[#f8fafc] rounded-3xl p-8 md:p-12 border border-[#e2e8f0] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-xs font-mono text-[#f59e0b] uppercase font-bold">STRATEGIC CORRIDOR</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#0f172a] mt-1">{currentCorridor.name}</h3>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-[#64748b] font-mono uppercase block text-[10px]">DIRECT GATEWAY HUBS</span>
                      <strong className="text-sm text-[#0f172a]">{currentCorridor.hubs}</strong>
                    </div>
                    <div>
                      <span className="text-[#64748b] font-mono uppercase block text-[10px]">CARGO SPECIALIZATION</span>
                      <p className="text-[#475569]">{currentCorridor.capacity}</p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 bg-white rounded-2xl border border-[#e2e8f0] space-y-4 text-center">
                  <span className="text-[10px] font-mono text-[#64748b] uppercase block">AVERAGE TRANSIT TIME</span>
                  <div className="text-2xl font-bold font-mono text-[#0f172a]">{currentCorridor.transit}</div>
                  <button
                    onClick={() => setIsQuoteOpen(true)}
                    className="w-full py-3 rounded-xl bg-[#0f172a] text-white font-bold text-xs hover:bg-[#1e293b] transition-all shadow-sm"
                  >
                    Request Route Capacity
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Conversion Bridge to Studio */}
          {/* Conversion Bridge to Studio */}
          <section className="py-20 px-6 md:px-12 bg-[#0f172a] text-white border-b border-white/5 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-[#f59e0b]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Studio Commission Bridge</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Still running a website built for another decade?
              </h2>
              <p className="text-xs md:text-sm text-[#94a3b8] leading-relaxed max-w-xl mx-auto">
                We redesign established businesses and industrial brands without discarding the credibility they have already earned—turning outdated brochures into high-converting digital flagships.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 text-xs font-semibold">
                <Link
                  href="/#contact"
                  className="px-7 py-3.5 rounded-xl bg-[#f59e0b] text-black font-bold hover:bg-[#d97706] transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Discuss a Redesign</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/case-studies/northline"
                  className="px-7 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <span>Read Northline Case Study</span>
                </Link>
              </div>

              {/* Cross-Navigation */}
              <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#94a3b8]">
                <Link href="/concepts/relayops" className="hover:text-white flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous: RelayOps
                </Link>
                <Link href="/concepts/veyra" className="text-[#f59e0b] hover:underline flex items-center gap-1">
                  Next: Veyra Residences (Real Estate) <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Quote Modal */}
      {isQuoteOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-[#cbd5e1] text-xs">
            <button
              onClick={() => {
                setIsQuoteOpen(false);
                setQuoteSubmitted(false);
              }}
              className="absolute top-4 right-4 text-[#64748b] hover:text-[#0f172a] font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#f59e0b] uppercase font-bold tracking-wider">FREIGHT CONSULTATION</span>
              <h3 className="text-2xl font-bold text-[#0f172a]">Request Route Capacity</h3>
            </div>

            {quoteSubmitted ? (
              <div className="p-6 bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl text-center space-y-3 text-[#15803d]">
                <CheckCircle2 className="w-8 h-8 mx-auto" />
                <strong className="block text-sm text-[#0f172a]">Inquiry Transmitted (Demo)</strong>
                <p className="text-[#475569] text-[11px]">
                  Ref #{Math.floor(100000 + Math.random() * 900000)}. Our freight forwarding team will review your trade lane requirements.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setQuoteSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-semibold text-[#475569] uppercase block">ORIGIN & DESTINATION CORRIDOR</label>
                  <select aria-label="Shipping corridor" value={selectedCorridor} onChange={event => setSelectedCorridor(event.target.value as keyof typeof corridors)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#cbd5e1] bg-[#f8fafc] text-[#0f172a] focus:outline-none">
                    <option value="transatlantic">Transatlantic (UK/EU ↔ North America)</option>
                    <option value="pacific">Asia-Pacific Supply Chain Corridor</option>
                    <option value="europe">Pan-European Rail & Road</option>
                  </select>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-semibold text-[#475569] uppercase block">COMPANY EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="logistics@enterprise.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#cbd5e1] bg-[#f8fafc] text-[#0f172a] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0f172a] text-white font-bold hover:bg-[#1e293b] transition-all shadow-sm"
                >
                  Submit Rate Consultation Request (Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#090d16] text-[#64748b] text-[11px] font-mono border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-wider block font-bold font-sans">NORTHLINE LOGISTICS GROUP</span>
              <span>Fictional B2B Freight Carrier · Conceptual Website Redesign Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#f59e0b] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#475569] leading-relaxed">
            <strong className="text-[#64748b]">Concept Disclaimer:</strong> Northline Logistics is a fictional freight company created as a self-initiated design and engineering redesign study by Nanhu Interactive. All routes, transit times, rates, and fleet data are illustrative and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
