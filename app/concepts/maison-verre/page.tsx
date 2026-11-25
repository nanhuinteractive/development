"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, ChevronRight, Compass, Moon, Sparkles, Sun, Users, UtensilsCrossed, Wind } from "lucide-react";

export default function MaisonVerrePage() {
  // Time of day lighting filter
  const [timeOfDay, setTimeOfDay] = useState<"dawn" | "golden" | "twilight">("golden");

  // Suite showcase state
  const [activeSuite, setActiveSuite] = useState(0);

  // Reservation drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);
  const [addHelicopter, setAddHelicopter] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const suites = [
    {
      name: "The Glass Pavilion",
      sqm: "145 m²",
      view: "360° Alpine Valley Ridge",
      rate: 1850,
      description: "A cantilevered glass sanctuary suspended over the pine valley. Features a private heated cedar onsen, wood-burning hearth, and floor-to-ceiling stargazing ceiling.",
      features: ["Private Thermal Bath", "Fireplace Lounge", "Private Sommelier Service", "Ski-in / Ski-out Access"],
    },
    {
      name: "Alpine Panorama Suite",
      sqm: "95 m²",
      view: "South Valley & Glacier",
      rate: 1250,
      description: "Organic raw linen furnishings paired with Swiss stone pine timber. Minimalist architectural framing designed to draw the natural Alpine landscape directly inside.",
      features: ["Rainforest Shower", "Private Sun Terrace", "Nordic Sauna", "Artisan Breakfast Basket"],
    },
    {
      name: "The Solitude Penthouse",
      sqm: "220 m²",
      view: "Glacier Summit & Starlit Peaks",
      rate: 2900,
      description: "The crown of Maison Verre. Dual-level glass residence featuring private plunge pool, private tasting kitchen, and dedicated alpine mountain guide.",
      features: ["Private Heated Plunge Pool", "Dedicated Mountain Concierge", "Grand Piano", "Bespoke Wine Cellar"],
    },
  ];

  const currentSuite = suites[activeSuite];
  const suiteTotal = currentSuite.rate * nights;
  const heliCost = addHelicopter ? 1400 : 0;
  const grandTotal = suiteTotal + heliCost;

  // Background style based on time of day
  const timeStyles = {
    dawn: "bg-[#f5f2eb] text-[#1c1d21]",
    golden: "bg-[#f7f3ea] text-[#1a1b1f]",
    twilight: "bg-[#14161d] text-[#e8ebf2]",
  };

  return (
    <div className={`n-demo-page min-h-screen font-sans antialiased transition-colors duration-700 ${timeStyles[timeOfDay]}`}>
      <ConceptBanner conceptName="Maison Verre" industry="Luxury Hospitality Concept" />

      {/* Header */}
      <header className={`sticky top-10 z-40 backdrop-blur-md border-b pt-4 pb-4 px-6 md:px-12 transition-colors ${
        timeOfDay === "twilight" ? "bg-[#14161d]/90 border-white/10" : "bg-[#f7f3ea]/90 border-[#1c1d21]/10"
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-serif text-sm font-bold ${
              timeOfDay === "twilight" ? "bg-white text-black" : "bg-[#1c1d21] text-white"
            }`}>
              MV
            </div>
            <div>
              <span className="font-serif tracking-widest text-lg font-bold block leading-none">MAISON VERRE</span>
              <span className="text-[9px] font-mono tracking-widest uppercase block opacity-60">Conceptual Alpine Estate · 2,200m</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest uppercase opacity-70">
            <a href="#sanctuaries" className="hover:opacity-100 transition-opacity">Sanctuaries</a>
            <a href="#gastronomy" className="hover:opacity-100 transition-opacity">The Table</a>
            <a href="#thermal" className="hover:opacity-100 transition-opacity">Thermal Spa</a>
            
          </nav>

          {/* Time of day toggle + Reserve CTA */}
          <div className="flex items-center gap-3">
            <div className={`flex items-center p-1 rounded-full border text-xs font-mono ${
              timeOfDay === "twilight" ? "bg-white/5 border-white/15" : "bg-black/5 border-black/10"
            }`}>
              <button
                onClick={() => setTimeOfDay("dawn")}
                title="Alpine Dawn"
                className={`p-1.5 rounded-full transition-all ${timeOfDay === "dawn" ? "bg-white text-black shadow-sm" : "opacity-60 hover:opacity-100"}`}
              >
                <Wind className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setTimeOfDay("golden")}
                title="Golden Hour"
                className={`p-1.5 rounded-full transition-all ${timeOfDay === "golden" ? "bg-white text-black shadow-sm" : "opacity-60 hover:opacity-100"}`}
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setTimeOfDay("twilight")}
                title="Twilight"
                className={`p-1.5 rounded-full transition-all ${timeOfDay === "twilight" ? "bg-white text-black shadow-sm" : "opacity-60 hover:opacity-100"}`}
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={() => setIsDrawerOpen(true)}
              className={`px-5 py-2 rounded-full font-mono text-xs font-bold transition-all shadow-md ${
                timeOfDay === "twilight" ? "bg-white text-black hover:bg-[#e6e8eb]" : "bg-[#1c1d21] text-white hover:bg-[#343843]"
              }`}
            >
              Reserve Sanctuary
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="n-hospitality-hero pt-28 pb-24 px-6 md:px-12 text-center relative overflow-hidden">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase border opacity-75">
              <Compass className="w-3.5 h-3.5" />
              <span>CONCEPT PROJECT · FICTIONAL HOTEL · ILLUSTRATIVE CONTENT</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-[1.06]">
              Where crystalline architecture meets <br />
              <em className="italic font-normal">Alpine silence.</em>
            </h1>

            <p className="text-sm md:text-base opacity-75 max-w-xl mx-auto leading-relaxed">
              Twelve bespoke glasshouse residences perched at 2,200 meters. Designed for unhurried presence, private thermal waters, and seasonal foraged gastronomy.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4 text-xs font-mono">
              <button
                onClick={() => setIsDrawerOpen(true)}
                className={`px-7 py-3.5 rounded-full font-bold transition-all shadow-lg ${
                  timeOfDay === "twilight" ? "bg-white text-black hover:bg-[#e4e6ea]" : "bg-[#1c1d21] text-white hover:bg-[#343843]"
                }`}
              >
                Inquire for Stay · Illustrative Rate CHF 1,250 / Night
              </button>
              <a
                href="#sanctuaries"
                className="px-7 py-3.5 rounded-full border border-current opacity-70 hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
              >
                <span>Explore The Residences</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Suite Showcase Section */}
        <section id="sanctuaries" className="py-24 px-6 md:px-12 border-t border-current/10">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono tracking-widest uppercase opacity-60">01 / PRIVATE RESIDENCES</span>
                <h2 className="text-3xl md:text-5xl font-serif">The Sanctuaries</h2>
              </div>

              {/* Suite Tabs */}
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                {suites.map((s, idx) => (
                  <button
                    key={s.name}
                    onClick={() => setActiveSuite(idx)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      activeSuite === idx
                        ? timeOfDay === "twilight" ? "bg-white text-black border-white" : "bg-[#1c1d21] text-white border-[#1c1d21]"
                        : "opacity-60 hover:opacity-100 border-current"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Suite Feature Card */}
            <div className={`p-8 md:p-12 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl ${
              timeOfDay === "twilight" ? "bg-[#1c202a] border-white/10" : "bg-white border-[#1c1d21]/10"
            }`}>
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-4 text-xs font-mono opacity-70">
                  <span>📐 {currentSuite.sqm}</span>
                  <span>•</span>
                  <span>🏔️ {currentSuite.view}</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-serif">{currentSuite.name}</h3>

                <p className="text-xs md:text-sm leading-relaxed opacity-75">
                  {currentSuite.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-current/10">
                  <span className="text-[10px] font-mono tracking-widest uppercase opacity-60 block">INCLUDED EXPERIENCES</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {currentSuite.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-baseline justify-between border-t border-current/10">
                  <div>
                    <span className="text-[10px] font-mono uppercase opacity-60 block">ILLUSTRATIVE NIGHTLY RATE</span>
                    <strong className="text-2xl md:text-3xl font-serif">CHF {currentSuite.rate.toLocaleString()}</strong>
                  </div>
                  <button
                    onClick={() => setIsDrawerOpen(true)}
                    className={`px-6 py-2.5 rounded-full font-mono text-xs font-bold ${
                      timeOfDay === "twilight" ? "bg-white text-black hover:bg-[#e4e6ea]" : "bg-[#1c1d21] text-white hover:bg-[#343843]"
                    }`}
                  >
                    Select Suite
                  </button>
                </div>
              </div>

              {/* Architectural Preview Frame */}
              <div className={`lg:col-span-6 aspect-[4/3] rounded-2xl border p-8 flex flex-col justify-between relative overflow-hidden ${
                timeOfDay === "twilight" ? "bg-gradient-to-br from-[#242938] to-[#12151e] border-white/10 text-white" : "bg-gradient-to-br from-[#eae4d5] to-[#f4f0e8] border-[#1c1d21]/10 text-[#1c1d21]"
              }`}>
                <div className="flex justify-between text-xs font-mono opacity-60">
                  <span>CANVAS PREVIEW</span>
                  <span>ELEVATION: 2,200M</span>
                </div>
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 rounded-full border border-current/20 mx-auto flex items-center justify-center font-serif text-2xl">
                    MV
                  </div>
                  <span className="font-serif italic text-lg block">{currentSuite.name}</span>
                  <span className="text-[10px] font-mono tracking-widest uppercase opacity-60 block">Private Panoramic Perspective</span>
                </div>
                <div className="text-right text-[10px] font-mono opacity-60">
                  Alpine Orientation · 46.0207° N, 7.7491° E
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gastronomy & Thermal Water */}
        <section id="gastronomy" className="py-24 px-6 md:px-12 border-t border-current/10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase opacity-60">
                <UtensilsCrossed className="w-3.5 h-3.5" />
                <span>02 / CHEF-LED ALPINE GASTRONOMY</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif">The Mountain Table</h2>
              <p className="text-xs md:text-sm leading-relaxed opacity-75">
                Our culinary philosophy celebrates high-altitude forage and wood-fire distillation. Every evening presents an unwritten seven-course narrative driven by alpine herbs, wild game, and dry-aged Valais heirloom dairy.
              </p>
              <div className="p-4 rounded-xl border border-current/10 text-xs font-mono space-y-1">
                <div>🍷 <strong>Cellar:</strong> 1,400 Biodynamic European vintages</div>
                <div>🌿 <strong>Forage:</strong> Daily botanical harvests from the mountain ridge</div>
              </div>
            </div>

            <div className="space-y-6" id="thermal">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase opacity-60">
                <Sparkles className="w-3.5 h-3.5" />
                <span>03 / THE THERMAL BATHS</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif">Mineral Thermal Baths</h2>
              <p className="text-xs md:text-sm leading-relaxed opacity-75">
                Glacial springs heated by geothermal bedrock. Open-air mineral baths surrounded by virgin powder snow, maintained at an unwavering 39°C.
              </p>
              <div className="p-4 rounded-xl border border-current/10 text-xs font-mono space-y-1">
                <div>♨️ <strong>Temperature:</strong> 39.2°C Constant Mineral Spring</div>
                <div>🌲 <strong>Aromatherapy:</strong> Distilled Swiss stone pine & juniper steam</div>
              </div>
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className={`py-20 px-6 md:px-12 border-t border-current/10 text-center ${
          timeOfDay === "twilight" ? "bg-[#10121a]" : "bg-[#ece7dc]"
        }`}>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-current/20 text-xs font-mono opacity-80">
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif">
              Creating a destination worth choosing directly?
            </h2>
            <p className="text-xs md:text-sm opacity-75 leading-relaxed max-w-xl mx-auto">
              We design luxury hospitality and resort experiences around sensory storytelling, guest confidence, and frictionless direct booking.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-mono text-xs">
              <Link
                href="/#contact"
                className={`px-6 py-3.5 rounded-full font-bold transition-all shadow-md flex items-center justify-center gap-2 ${
                  timeOfDay === "twilight" ? "bg-white text-black hover:bg-[#e4e6ea]" : "bg-[#1c1d21] text-white hover:bg-[#343843]"
                }`}
              >
                <span>Discuss a Hospitality Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#pricing"
                className="px-6 py-3.5 rounded-full border border-current opacity-75 hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
              >
                <span>View Studio Pricing</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-current/10 flex flex-wrap items-center justify-between text-xs font-mono opacity-70">
              <Link href="/concepts/aurelius" className="hover:opacity-100 flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Aurelius Capital
              </Link>
              <Link href="/concepts/strata" className="hover:opacity-100 flex items-center gap-1">
                Next: Strata Engine <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Reservation Drawer / Modal */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className={`w-full max-w-lg h-full p-8 md:p-10 overflow-y-auto space-y-6 shadow-2xl flex flex-col justify-between ${
            timeOfDay === "twilight" ? "bg-[#181b24] text-white" : "bg-[#f8f5ee] text-[#1c1d21]"
          }`}>
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-current/10 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase opacity-60 block">MAISON VERRE CONCIERGE (DEMO)</span>
                  <h3 className="text-2xl font-serif font-bold">Reserve Sanctuary</h3>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-8 h-8 rounded-full border border-current/20 flex items-center justify-center text-xs opacity-60 hover:opacity-100"
                >
                  ✕
                </button>
              </div>

              {isBooked ? (
                <div className="p-8 text-center space-y-4 font-mono text-xs">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-[#2ea56f]" />
                  <h4 className="text-2xl font-serif">Sanctuary Reserved</h4>
                  <p className="opacity-75 leading-relaxed">
                    Demo Confirmation #{Math.floor(100000 + Math.random() * 900000)} issued. Simulated reservation complete.
                  </p>
                </div>
              ) : (
                <div className="space-y-6 font-mono text-xs">
                  {/* Suite Selector */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase opacity-60 block">SELECTED RESIDENCE</label>
                    <select
                      value={activeSuite}
                      onChange={(e) => setActiveSuite(Number(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border border-current/20 bg-transparent focus:outline-none"
                    >
                      {suites.map((s, idx) => (
                        <option key={s.name} value={idx} className="text-black">
                          {s.name} (CHF {s.rate}/night - Illustrative)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Nights & Guests */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase opacity-60 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> DURATION (NIGHTS)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={14}
                        value={nights}
                        onChange={(e) => setNights(Math.max(1, Number(e.target.value)))}
                        className="w-full px-4 py-2.5 rounded-xl border border-current/20 bg-transparent focus:outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase opacity-60 flex items-center gap-1">
                        <Users className="w-3 h-3" /> GUESTS
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={4}
                        value={guests}
                        onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                        className="w-full px-4 py-2.5 rounded-xl border border-current/20 bg-transparent focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Add-on */}
                  <div className="p-4 rounded-xl border border-current/15 flex items-center justify-between">
                    <div className="space-y-0.5">
                      <strong className="block">Helicopter Transfer (Geneva / Zurich)</strong>
                      <span className="text-[10px] opacity-60">+CHF 1,400 Private Direct Transit (Demo)</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={addHelicopter}
                      onChange={(e) => setAddHelicopter(e.target.checked)}
                      className="w-4 h-4 accent-black cursor-pointer"
                    />
                  </div>

                  {/* Summary */}
                  <div className="p-5 rounded-2xl bg-current/5 border border-current/10 space-y-2">
                    <div className="flex justify-between">
                      <span>{currentSuite.name} × {nights} nights</span>
                      <span>CHF {suiteTotal.toLocaleString()}</span>
                    </div>
                    {addHelicopter && (
                      <div className="flex justify-between text-[#2ea56f]">
                        <span>Private Alpine Heliport Transfer</span>
                        <span>+CHF 1,400</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-current/10 text-sm font-bold">
                      <span>Total Stay Investment</span>
                      <span>CHF {grandTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!isBooked && (
              <div className="space-y-3 pt-6 border-t border-current/10">
                <button
                  onClick={() => setIsBooked(true)}
                  className={`w-full py-4 rounded-full font-mono text-xs font-bold transition-all shadow-lg ${
                    timeOfDay === "twilight" ? "bg-white text-black hover:bg-[#e4e6ea]" : "bg-[#1c1d21] text-white hover:bg-[#343843]"
                  }`}
                >
                  Pay with Apple Pay (Demo) · CHF {grandTotal.toLocaleString()}
                </button>
                <p className="text-center text-[10px] opacity-50 font-mono">
                  Illustrative rates and simulated reservation demo.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 border-t border-current/10 text-[11px] font-mono opacity-60">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="font-serif tracking-widest block font-bold opacity-100">MAISON VERRE RESIDENCES</span>
              <span>Fictional Hospitality Concept · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="underline hover:opacity-100">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-current/10 text-[10px] opacity-75 leading-relaxed">
            <strong>Concept Disclaimer:</strong> Maison Verre is a fictional hospitality concept created by Nanhu Interactive. Property information, rates, availability, location details, awards, and guest content are illustrative and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
