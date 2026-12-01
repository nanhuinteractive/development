"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { Anchor, ArrowLeft, ArrowRight, Calendar, CheckCircle2, ChevronRight, Compass, Heart, MapPin, Sparkles, Sun, Sunset, Users, Utensils, Waves } from "lucide-react";

export default function CasaAureaPage() {
  // Active villa selection state
  const [selectedVilla, setSelectedVilla] = useState<"cliff" | "grove" | "palazzo">("cliff");

  // Booking modal state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Nights calculator
  const [nights, setNights] = useState(5);

  const villas = {
    cliff: {
      name: "Villa Tramonto (Cliffside Sanctuary)",
      capacity: "Up to 6 Guests · 3 Master Suites",
      rate: 1850,
      description: "Carved directly into the limestone bluffs above the Tyrrhenian Sea. Infinity freshwater pool, private sea-access ladder, and sunset dining terrace.",
      amenities: ["Private Sea Access", "Heated Infinity Pool", "Dedicated Butler & Private Chef", "Daily Sunset Aperitivo"],
    },
    grove: {
      name: "Villa Ulivo (Century Olive Estate)",
      capacity: "Up to 4 Guests · 2 Master Suites",
      rate: 1350,
      description: "Surrounded by ancient olive trees and fragrant wild rosemary. Features an outdoor stone kitchen, shaded pergola, and secluded plunge pool.",
      amenities: ["Private Olive Orchard", "Outdoor Wood-Fired Oven", "En-suite Open-Air Stone Baths", "Daily Organic Breakfast Basket"],
    },
    palazzo: {
      name: "Palazzo del Mare (Grand Coastal Estate)",
      capacity: "Up to 12 Guests · 6 Master Suites",
      rate: 4200,
      description: "The crown estate of Casa Aurea with private pebble beach frontage, private 45ft Riva boat mooring, private spa pavilion, and full service staff.",
      amenities: ["Private Beach Frontage", "Riva Mooring & Captain", "Private Wellness Spa & Sauna", "24/7 Concierge & Chauffeur"],
    },
  };

  const currentVilla = villas[selectedVilla];
  const totalStay = currentVilla.rate * nights;

  return (
    <div className="n-demo-page min-h-screen bg-[#fbf8f2] text-[#292524] font-sans antialiased selection:bg-[#c86446]/20 selection:text-[#292524]">
      <ConceptBanner conceptName="Casa Aurea" industry="Mediterranean Luxury Resort & Private Villas" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#fbf8f2]/95 backdrop-blur-md border-b border-[#e7e1d5] pt-5 pb-5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#c86446] flex items-center justify-center text-white font-serif font-bold text-sm shadow-sm">
              C
            </div>
            <div>
              <span className="font-serif tracking-widest text-lg font-bold text-[#1e3a5f] block leading-none">CASA AUREA</span>
              <span className="text-[9px] font-mono tracking-widest text-[#c86446] uppercase block font-semibold">Amalfi Coast · Italy</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-serif tracking-wide text-[#57534e]">
            <a href="#villas" className="hover:text-[#1e3a5f] transition-colors">THE VILLAS</a>
            
            
            
          </nav>

          <button
            onClick={() => setIsBookingOpen(true)}
            className="px-5 py-2 rounded-full bg-[#1e3a5f] text-white text-xs font-serif hover:bg-[#142842] transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Reserve Stay</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#e7d8c5]" />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="n-hospitality-hero property-casa-aurea pt-28 pb-24 px-6 md:px-12 text-center bg-[#f3eee4] border-b border-[#e7e1d5]">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#e7e1d5] text-xs font-serif text-[#57534e]">
              <Sun className="w-3.5 h-3.5 text-[#c86446]" />
              <span>SELF-INITIATED CONCEPT · MEDITERRANEAN COASTAL RESORT</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-[1.06] text-[#1e3a5f]">
              A slower way <em className="italic font-normal text-[#c86446]">to stay.</em>
            </h1>

            <p className="text-base md:text-lg text-[#57534e] max-w-xl mx-auto leading-relaxed font-serif">
              Private cliffside sanctuaries and century-old olive groves perched above the Mediterranean Sea. Unhurried coastal luxury, farm-to-terrace dining, and private sea access.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4 text-xs font-serif">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="px-8 py-3.5 rounded-full bg-[#c86446] text-white font-bold hover:bg-[#b05237] transition-all shadow-md"
              >
                Inquire for 2026 Season
              </button>
              <a
                href="#villas"
                className="px-8 py-3.5 rounded-full border border-[#1e3a5f]/30 text-[#1e3a5f] hover:bg-white transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Private Villas</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Credibility Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-[#e7e1d5] text-left text-xs font-serif">
              <div className="p-4 bg-[#fbf8f2] rounded-2xl border border-[#e7e1d5]">
                <span className="text-[10px] text-[#78716c] font-mono block uppercase">ESTATE SIZE</span>
                <strong className="text-lg text-[#1e3a5f] block font-bold">14 Hectares</strong>
                <span className="text-[10px] text-[#78716c] block mt-0.5">Private Coastal Reserve</span>
              </div>
              <div className="p-4 bg-[#fbf8f2] rounded-2xl border border-[#e7e1d5]">
                <span className="text-[10px] text-[#78716c] font-mono block uppercase">VILLA INVENTORY</span>
                <strong className="text-lg text-[#1e3a5f] block font-bold">7 Standalone Villas</strong>
                <span className="text-[10px] text-[#78716c] block mt-0.5">Total Seclusion</span>
              </div>
              <div className="p-4 bg-[#fbf8f2] rounded-2xl border border-[#e7e1d5]">
                <span className="text-[10px] text-[#78716c] font-mono block uppercase">SEA ACCESS</span>
                <strong className="text-lg text-[#1e3a5f] block font-bold">Private Moorings</strong>
                <span className="text-[10px] text-[#78716c] block mt-0.5">Direct Yacht Tender</span>
              </div>
              <div className="p-4 bg-[#fbf8f2] rounded-2xl border border-[#e7e1d5]">
                <span className="text-[10px] text-[#78716c] font-mono block uppercase">SEASON</span>
                <strong className="text-lg text-[#1e3a5f] block font-bold">April — November</strong>
                <span className="text-[10px] text-[#c86446] block mt-0.5">Reservations Open</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#78716c] pt-1">
              *Fictional luxury Mediterranean resort interface created for design demonstration.
            </p>
          </div>
        </section>

        {/* Villa Switcher & Reservation Section */}
        <section id="villas" className="py-24 px-6 md:px-12 border-b border-[#e7e1d5]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#c86446] tracking-widest uppercase block font-bold">01 / PRIVATE SANCTUARIES</span>
                <h2 className="text-3xl md:text-5xl font-serif text-[#1e3a5f]">The Villa Collection</h2>
              </div>

              {/* Villa Selector Tabs */}
              <div className="flex bg-[#f3eee4] p-1 rounded-full text-xs font-serif">
                {(["cliff", "grove", "palazzo"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setSelectedVilla(v)}
                    className={`px-5 py-2 rounded-full transition-all capitalize ${
                      selectedVilla === v ? "bg-[#1e3a5f] text-white font-bold shadow-sm" : "text-[#57534e]"
                    }`}
                  >
                    {v === "cliff" ? "Cliffside" : v === "grove" ? "Olive Grove" : "Grand Palazzo"}
                  </button>
                ))}
              </div>
            </div>

            {/* Villa Card */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#e7e1d5] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-mono text-[#c86446] uppercase font-bold">{currentVilla.capacity}</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-[#1e3a5f] mt-1">{currentVilla.name}</h3>
                  <p className="text-sm text-[#57534e] font-serif leading-relaxed mt-2">{currentVilla.description}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#e7e1d5]">
                  <span className="text-[10px] font-mono tracking-widest text-[#78716c] uppercase block font-bold">
                    EXCLUSIVE INCLUSIONS
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#292524] font-serif">
                    {currentVilla.amenities.map((am) => (
                      <li key={am} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#c86446]" />
                        <span>{am}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 bg-[#fbf8f2] rounded-2xl border border-[#e7e1d5] space-y-6 text-center">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#78716c] block">NIGHTLY TARIFF</span>
                  <div className="text-3xl font-serif font-bold text-[#1e3a5f]">€{currentVilla.rate} <span className="text-xs text-[#78716c] font-sans font-normal">/ night</span></div>
                </div>

                <div className="space-y-2 border-t border-[#e7e1d5] pt-4 text-xs font-serif">
                  <div className="flex justify-between items-center">
                    <label className="text-[#57534e]">Planned Length of Stay:</label>
                    <span className="font-mono font-bold text-[#1e3a5f]">{nights} Nights</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="14"
                    value={nights}
                    onChange={(e) => setNights(Number(e.target.value))}
                    className="w-full accent-[#c86446]"
                  />
                  <div className="flex justify-between font-bold text-sm text-[#1e3a5f] pt-2">
                    <span>Estimated Total:</span>
                    <span>€{totalStay.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="w-full py-3.5 rounded-full bg-[#1e3a5f] text-white font-serif font-bold text-xs hover:bg-[#142842] transition-all shadow-md"
                >
                  Reserve {currentVilla.name.split(" ")[1]}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#1e3a5f] text-white border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-serif text-[#e7d8c5]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white">
              Creating an unforgettable coastal retreat?
            </h2>
            <p className="text-xs md:text-sm text-[#cbd5e1] leading-relaxed max-w-xl mx-auto font-serif">
              We create warm, tactile, and conversion-optimized digital flagships for luxury boutique resorts, private villas, and travel companies.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-serif text-xs">
              <Link
                href="/#contact"
                className="px-8 py-3.5 rounded-full bg-[#c86446] text-white font-bold hover:bg-[#b05237] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss a Hospitality Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/casa-aurea"
                className="px-8 py-3.5 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Casa Aurea Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#94a3b8]">
              <Link href="/concepts/rove" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: RØVE
              </Link>
              <Link href="/concepts/solis" className="text-[#e7d8c5] hover:underline flex items-center gap-1">
                Next: Solis Dermatology <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#fbf8f2] rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-[#e7e1d5] font-serif text-xs">
            <button
              onClick={() => {
                setIsBookingOpen(false);
                setBookingConfirmed(false);
              }}
              className="absolute top-4 right-4 text-[#78716c] hover:text-[#1e3a5f] font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#c86446] uppercase tracking-widest block font-bold">VILLA RESERVATION DESK</span>
              <h3 className="text-2xl font-bold text-[#1e3a5f]">Request Season Booking</h3>
            </div>

            {bookingConfirmed ? (
              <div className="p-6 bg-white rounded-2xl border border-[#e7e1d5] text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 mx-auto text-[#c86446]" />
                <strong className="block text-sm text-[#1e3a5f]">Reservation Request Received (Demo)</strong>
                <p className="text-[#57534e] text-[11px]">
                  Ref #{Math.floor(100000 + Math.random() * 900000)}. Our concierge team will review arrival dates and yacht transfer logistics.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookingConfirmed(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-[#78716c] uppercase block">CHOSEN SANCTUARY</label>
                  <select aria-label="Villa" value={selectedVilla} onChange={event => setSelectedVilla(event.target.value as keyof typeof villas)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#e7e1d5] bg-white text-[#1e3a5f] focus:outline-none">
                    <option value="cliff">Villa Tramonto (Cliffside Sanctuary)</option>
                    <option value="grove">Villa Ulivo (Century Olive Estate)</option>
                    <option value="palazzo">Palazzo del Mare (Grand Coastal Estate)</option>
                  </select>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-[#78716c] uppercase block">CONTACT EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="guest@voyage.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#e7e1d5] bg-white text-[#1e3a5f] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#c86446] text-white font-bold hover:bg-[#b05237] transition-all shadow-md"
                >
                  Transmit Reservation Request (Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#142842] text-[#94a3b8] text-[11px] font-serif border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-widest block font-bold">CASA AUREA SANCTUARY S.R.L.</span>
              <span>Amalfi Coast, Italy · Fictional Luxury Resort · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#e7d8c5] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#64748b] font-mono leading-relaxed">
            <strong className="text-[#94a3b8]">Concept Disclaimer:</strong> Casa Aurea is a fictional luxury coastal resort created as a self-initiated design and engineering concept by Nanhu Interactive. All villas, nightly tariffs, seasonal calendars, and concierge services are illustrative and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
