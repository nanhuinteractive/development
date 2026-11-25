"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, ChevronRight, Clock, Heart, HelpCircle, MapPin, ShieldCheck, Sparkles, Stethoscope, User, Users } from "lucide-react";

export default function SolisDermatologyPage() {
  // Treatment category filter state
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | "MEDICAL" | "COSMETIC" | "LASER">("ALL");

  // Booking modal state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Before & After illustrative slider state
  const [baIndex, setBaIndex] = useState(0);

  const treatments = [
    {
      name: "Acne Vulgaris & Scarring Remodeling",
      category: "MEDICAL",
      duration: "45 Min Consultation",
      price: "£280",
      description: "Medical-grade topical protocols combined with non-ablative fractional laser therapy for active cystic acne and deep textured scarring.",
    },
    {
      name: "Pico-Fractional Pigmentation & Melasma",
      category: "LASER",
      duration: "60 Min Protocol",
      price: "£450",
      description: "Targeted ultra-short picosecond acoustic pulses safely dispersing stubborn dermal pigment without thermal damage to surrounding tissue.",
    },
    {
      name: "Polynucleotide & Biostimulatory Collagen",
      category: "COSMETIC",
      duration: "45 Min Treatment",
      price: "£520",
      description: "Cellular-level bio-regeneration utilizing salmon DNA fractions to restore skin elasticity, periorbital volume, and cellular repair.",
    },
    {
      name: "Comprehensive Mole Mapping & Dermoscopy",
      category: "MEDICAL",
      duration: "60 Min Full-Body Scan",
      price: "£350",
      description: "High-magnification digital epiluminescence mapping of all cutaneous lesions to detect early pre-cancerous cellular changes.",
    },
  ];

  const filteredTreatments = treatments.filter(
    (t) => selectedCategory === "ALL" || t.category === selectedCategory
  );

  const beforeAfterCases = [
    {
      title: "Case A: Perioral Pigmentation & Barrier Repair (Illustrative)",
      duration: "12 Weeks Protocol",
      sessions: "3x Pico-Laser + Medical Topicals",
      protocol: "Targeted 1064nm acoustic dispersion paired with barrier-restoring ceramide compounding.",
    },
    {
      title: "Case B: Post-Inflammatory Erythema & Texture (Illustrative)",
      duration: "16 Weeks Protocol",
      sessions: "4x Sub-Ablative Fractional RF",
      protocol: "Controlled dermal coagulation stimulating native Type III collagen synthesis.",
    },
  ];

  const currentBA = beforeAfterCases[baIndex];

  return (
    <div className="n-demo-page min-h-screen bg-[#faf7f5] text-[#2c2927] font-sans antialiased selection:bg-[#c2847a]/20 selection:text-[#2c2927]">
      <ConceptBanner conceptName="Solis Dermatology" industry="Medical & Aesthetic Dermatology Clinic" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#faf7f5]/95 backdrop-blur-md border-b border-[#ece5df] pt-5 pb-5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#c2847a] flex items-center justify-center text-white font-serif font-bold text-sm shadow-sm">
              S
            </div>
            <div>
              <span className="font-serif tracking-widest text-lg font-bold text-[#2c2927] block leading-none">SOLIS</span>
              <span className="text-[9px] font-mono tracking-widest text-[#a8655b] uppercase block font-semibold">Dermatology & Skin Science</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-serif tracking-wide text-[#6b625d]">
            <a href="#treatments" className="hover:text-[#2c2927] transition-colors">TREATMENTS</a>
            <a href="#cases" className="hover:text-[#2c2927] transition-colors">CLINICAL CASES</a>
            
            
          </nav>

          <button
            onClick={() => setIsBookingOpen(true)}
            className="px-5 py-2 rounded-full bg-[#2c2927] text-white text-xs font-serif hover:bg-[#45413e] transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Book Consultation</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#e7d8c5]" />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-28 pb-24 px-6 md:px-12 text-center bg-[#f4eee9] border-b border-[#ece5df]">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#ece5df] text-xs font-serif text-[#6b625d]">
              <Sparkles className="w-3.5 h-3.5 text-[#c2847a]" />
              <span>SELF-INITIATED CONCEPT · DERMATOLOGY & AESTHETIC MEDICINE</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-[1.06] text-[#2c2927]">
              Expert skin care, <br className="hidden sm:inline" />
              <em className="italic font-normal text-[#a8655b]">clearly explained.</em>
            </h1>

            <p className="text-base md:text-lg text-[#6b625d] max-w-xl mx-auto leading-relaxed font-serif">
              Consultant dermatologist-led medical diagnosis and precision aesthetic laser protocols. Evidence-based care without exaggerated promises or commercial hype.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4 text-xs font-serif">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="px-8 py-3.5 rounded-full bg-[#2c2927] text-white font-bold hover:bg-[#45413e] transition-all shadow-md"
              >
                Schedule Skin Consultation
              </button>
              <a
                href="#treatments"
                className="px-8 py-3.5 rounded-full border border-[#2c2927]/30 text-[#2c2927] hover:bg-white transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Treatment Spectrum</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Credibility Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-[#ece5df] text-left text-xs font-serif">
              <div className="p-4 bg-[#faf7f5] rounded-2xl border border-[#ece5df]">
                <span className="text-[10px] text-[#8c827c] font-mono block uppercase">CLINICAL DIRECTION</span>
                <strong className="text-lg text-[#2c2927] block font-bold">Consultant-Led</strong>
                <span className="text-[10px] text-[#8c827c] block mt-0.5">Illustrative Credentials</span>
              </div>
              <div className="p-4 bg-[#faf7f5] rounded-2xl border border-[#ece5df]">
                <span className="text-[10px] text-[#8c827c] font-mono block uppercase">EQUIPMENT MODEL</span>
                <strong className="text-lg text-[#2c2927] block font-bold">Advanced Lasers</strong>
                <span className="text-[10px] text-[#8c827c] block mt-0.5">Picosecond & Fractional</span>
              </div>
              <div className="p-4 bg-[#faf7f5] rounded-2xl border border-[#ece5df]">
                <span className="text-[10px] text-[#8c827c] font-mono block uppercase">CONSULTATION</span>
                <strong className="text-lg text-[#2c2927] block font-bold">45 Minutes</strong>
                <span className="text-[10px] text-[#8c827c] block mt-0.5">Unhurried Skin Audit</span>
              </div>
              <div className="p-4 bg-[#faf7f5] rounded-2xl border border-[#ece5df]">
                <span className="text-[10px] text-[#8c827c] font-mono block uppercase">LOCATION</span>
                <strong className="text-lg text-[#2c2927] block font-bold">Harley Street</strong>
                <span className="text-[10px] text-[#a8655b] block mt-0.5">London W1G</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#8c827c] pt-1">
              *Fictional dermatology clinic interface created for design demonstration.
            </p>
          </div>
        </section>

        {/* Treatment Spectrum Section */}
        <section id="treatments" className="py-24 px-6 md:px-12 border-b border-[#ece5df]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#a8655b] tracking-widest uppercase block font-bold">01 / CLINICAL PROTOCOLS</span>
                <h2 className="text-3xl md:text-5xl font-serif text-[#2c2927]">Treatment Spectrum</h2>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2 text-xs font-serif">
                {(["ALL", "MEDICAL", "COSMETIC", "LASER"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-5 py-2 rounded-full border transition-all ${
                      selectedCategory === cat
                        ? "bg-[#2c2927] text-white border-[#2c2927] font-bold"
                        : "bg-white text-[#6b625d] border-[#ece5df] hover:border-[#2c2927]"
                    }`}
                  >
                    {cat === "ALL" ? "All Protocols" : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Treatments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredTreatments.map((t) => (
                <div
                  key={t.name}
                  className="p-8 bg-white rounded-3xl border border-[#ece5df] space-y-6 flex flex-col justify-between shadow-sm hover:border-[#2c2927]/40 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="px-2.5 py-0.5 bg-[#f4eee9] text-[#a8655b] rounded font-bold">{t.category}</span>
                      <span className="text-[#8c827c]">{t.duration}</span>
                    </div>

                    <h3 className="text-2xl font-serif font-bold text-[#2c2927]">{t.name}</h3>
                    <p className="text-xs md:text-sm text-[#6b625d] font-serif leading-relaxed">{t.description}</p>
                  </div>

                  <div className="pt-4 border-t border-[#ece5df] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#8c827c] block">CONSULTATION FEE</span>
                      <strong className="text-lg font-serif text-[#2c2927]">{t.price}</strong>
                    </div>
                    <button
                      onClick={() => setIsBookingOpen(true)}
                      className="px-5 py-2 rounded-full bg-[#2c2927] text-white text-xs font-serif hover:bg-[#45413e] transition-all"
                    >
                      Book Protocol
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clinical Cases & Illustrative Progressions */}
        <section id="cases" className="py-24 px-6 md:px-12 bg-[#f4eee9] border-b border-[#ece5df]">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#a8655b] tracking-widest uppercase block font-bold">02 / EVIDENCE-BASED CARE</span>
              <h2 className="text-3xl md:text-5xl font-serif text-[#2c2927]">Clinical Case Formats</h2>
              <p className="text-xs md:text-sm text-[#6b625d] max-w-xl mx-auto font-serif">
                How we explain realistic multi-month skin treatment trajectories without distorted before-and-after lighting gimmicks.
              </p>
            </div>

            <div className="p-8 bg-white rounded-3xl border border-[#ece5df] space-y-6 shadow-sm font-serif">
              <div className="flex justify-between items-center border-b border-[#ece5df] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#a8655b] uppercase font-bold tracking-widest block">CASE STUDY (ILLUSTRATIVE)</span>
                  <h3 className="text-xl font-bold text-[#2c2927]">{currentBA.title}</h3>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setBaIndex(0)}
                    className={`px-3 py-1 rounded-full text-xs font-mono ${baIndex === 0 ? "bg-[#2c2927] text-white" : "bg-[#f4eee9]"}`}
                  >
                    Case A
                  </button>
                  <button
                    onClick={() => setBaIndex(1)}
                    className={`px-3 py-1 rounded-full text-xs font-mono ${baIndex === 1 ? "bg-[#2c2927] text-white" : "bg-[#f4eee9]"}`}
                  >
                    Case B
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div className="p-4 bg-[#faf7f5] rounded-2xl border border-[#ece5df] space-y-1">
                  <span className="text-[10px] font-mono text-[#8c827c] uppercase block">TREATMENT DURATION</span>
                  <strong className="text-base text-[#2c2927] block">{currentBA.duration}</strong>
                  <span className="text-[11px] text-[#6b625d] block">{currentBA.sessions}</span>
                </div>
                <div className="p-4 bg-[#faf7f5] rounded-2xl border border-[#ece5df] space-y-1">
                  <span className="text-[10px] font-mono text-[#8c827c] uppercase block">CLINICAL RATIONALE</span>
                  <p className="text-[11px] text-[#6b625d] leading-relaxed">{currentBA.protocol}</p>
                </div>
              </div>

              <p className="text-[10px] font-mono text-[#8c827c] pt-2 text-center">
                *Illustrative case trajectory created to demonstrate medical content architecture.
              </p>
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#2c2927] text-white border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-serif text-[#e7d8c5]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white">
              Modernizing a medical or aesthetic practice?
            </h2>
            <p className="text-xs md:text-sm text-[#cbd5e1] leading-relaxed max-w-xl mx-auto font-serif">
              We build high-trust, medically credible, and beautifully paced digital platforms for private clinical and aesthetic practices that inspire patient confidence.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-serif text-xs">
              <Link
                href="/#contact"
                className="px-8 py-3.5 rounded-full bg-white text-[#2c2927] font-bold hover:bg-[#eae4df] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss a Clinical Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/solis"
                className="px-8 py-3.5 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Solis Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#9ca3af]">
              <Link href="/concepts/casa-aurea" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Casa Aurea
              </Link>
              <Link href="/concepts" className="text-[#e7d8c5] hover:underline flex items-center gap-1">
                View Full Concepts Suite <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#faf7f5] rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-[#ece5df] font-serif text-xs">
            <button
              onClick={() => {
                setIsBookingOpen(false);
                setBookingConfirmed(false);
              }}
              className="absolute top-4 right-4 text-[#8c827c] hover:text-[#2c2927] font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#a8655b] uppercase tracking-widest block font-bold">SOLIS CLINICAL INTAKE</span>
              <h3 className="text-2xl font-bold text-[#2c2927]">Book Skin Consultation</h3>
            </div>

            {bookingConfirmed ? (
              <div className="p-6 bg-white rounded-2xl border border-[#ece5df] text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 mx-auto text-[#a8655b]" />
                <strong className="block text-sm text-[#2c2927]">Consultation Requested (Demo)</strong>
                <p className="text-[#6b625d] text-[11px]">
                  Ref #{Math.floor(100000 + Math.random() * 900000)}. Our Harley Street patient desk will contact you to confirm medical history intake.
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
                  <label className="text-[10px] font-mono text-[#8c827c] uppercase block">PRIMARY SKIN CONCERN</label>
                  <select className="w-full px-3.5 py-2.5 rounded-xl border border-[#ece5df] bg-white text-[#2c2927] focus:outline-none">
                    <option>Acne, Rosacea & Redness</option>
                    <option>Pigmentation, Melasma & Sun Damage</option>
                    <option>Collagen Loss & Skin Laxity</option>
                    <option>Mole Check & Dermoscopy</option>
                  </select>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-[#8c827c] uppercase block">PATIENT EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="patient@consultation.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#ece5df] bg-white text-[#2c2927] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#2c2927] text-white font-bold hover:bg-[#45413e] transition-all shadow-md"
                >
                  Submit Consultation Request (Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#1c1a18] text-[#8c827c] text-[11px] font-serif border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-widest block font-bold">SOLIS DERMATOLOGY CLINIC LTD</span>
              <span>Harley Street, London · Fictional Medical Practice · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#e7d8c5] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#5e5753] font-mono leading-relaxed">
            <strong className="text-[#8c827c]">Concept Disclaimer:</strong> Solis Dermatology is a fictional clinical practice created as a self-initiated design and engineering concept by Nanhu Interactive. All medical information, laser protocols, clinician descriptions, and case trajectories are illustrative and do not constitute clinical medical advice.
          </div>
        </div>
      </footer>
    </div>
  );
}
