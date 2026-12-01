"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, ChevronRight, Clock, FileText, Heart, Lock, MapPin, Shield, ShieldCheck, Sparkles, Stethoscope, User, Users } from "lucide-react";

export default function MeridianHealthPage() {
  // Booking modal state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState("Comprehensive Assessment");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingLocation, setBookingLocation] = useState("Harley Street Medical Centre, London W1");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const dialog = useRef<HTMLDialogElement>(null);
  const weekend = bookingDate && [0, 6].includes(new Date(bookingDate + "T12:00:00").getDay());
  useEffect(() => {
    if (isBookingOpen) dialog.current?.showModal();
  }, [isBookingOpen]);
  // Active package comparison state
  const [activeTier, setActiveTier] = useState<"foundation" | "comprehensive" | "elite">("comprehensive");

  const packages = {
    foundation: {
      name: "Essential Diagnostic",
      duration: "90 Minutes",
      price: "£650",
      description: "Baseline biomarker analysis, resting ECG, metabolic panel, and full clinical consultation.",
      tests: ["45 Biomarker Blood Panel", "12-Lead Resting ECG", "Body Composition & Visceral Fat", "Physician Consultation (45m)"],
    },
    comprehensive: {
      name: "Comprehensive Assessment",
      duration: "3.5 Hours",
      price: "£1,450",
      description: "Advanced cardiac stress test, full abdominal ultrasound, deep cardiovascular lipidomics, and personalized preventive strategy.",
      tests: ["85 Biomarker Extended Panel", "Exercise Treadmill ECG Stress Test", "Abdominal & Pelvic Ultrasound", "Carotid Intima-Media Thickness Scan", "Comprehensive Health Report & Action Plan"],
    },
    elite: {
      name: "Executive Precision Assessment",
      duration: "5.0 Hours",
      price: "£2,900",
      description: "Total-body MRI screening, genetic predisposition screening, advanced hormone profiling, and continuous 12-month physician advisory.",
      tests: ["Full-Body Preventive MRI Scan", "Cardiopulmonary VO2 Exercise Test", "Comprehensive Genetic Risk Profile", "Continuous Glucose Monitor (14-day)", "Dedicated Lead Physician Access (12 Months)"],
    },
  };

  const currentPkg = packages[activeTier];

  const clinicians = [
    {
      name: "Dr. Alistair Sterling, MD",
      specialty: "Preventive Cardiology & Internal Medicine",
      experience: "16 Years Fictional Practice",
      bio: "Focuses on early vascular plaque detection, advanced lipid management, and longitudinal cardiovascular risk mitigation.",
    },
    {
      name: "Dr. Sophia Chen, MBBS",
      specialty: "Metabolic Health & Endocrine Screening",
      experience: "12 Years Fictional Practice",
      bio: "Specializes in metabolic risk assessment and management, thyroid profiling, and personalized preventive health strategies.",
    },
    {
      name: "Dr. Julian Rhodes, FRCR",
      specialty: "Diagnostic Radiology & Preventive Imaging",
      experience: "14 Years Fictional Practice",
      bio: "Leads non-invasive MRI and ultrasound protocols designed to detect sub-clinical anatomical changes before symptoms arise.",
    },
  ];

  return (
    <div className="n-demo-page min-h-screen bg-[#f8fafc] text-[#0f172a] font-sans antialiased selection:bg-[#0f766e]/20 selection:text-[#0f172a]">
      <ConceptBanner conceptName="Meridian Health" industry="Private Diagnostics & Preventive Healthcare" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-white/90 backdrop-blur-md border-b border-[#e2e8f0] pt-4 pb-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0f766e] flex items-center justify-center text-white font-serif font-bold text-sm shadow-sm">
              M
            </div>
            <div>
              <span className="font-serif tracking-wide text-base font-bold text-[#0d2238] block leading-none">MERIDIAN HEALTH</span>
              <span className="text-[9px] font-mono tracking-wider text-[#0f766e] uppercase block">Preventive Diagnostics</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-[#475569]">
            <a href="#assessments" className="hover:text-[#0f766e] transition-colors">HEALTH ASSESSMENTS</a>
            
            <a href="#clinicians" className="hover:text-[#0f766e] transition-colors">CLINICAL TEAM</a>
            
          </nav>

          <button
            onClick={() => setIsBookingOpen(true)}
            className="px-4 py-2 rounded-lg bg-[#0d2238] text-white text-xs font-semibold hover:bg-[#1e293b] transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Book Appointment</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#2dd4bf]" />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-20 px-6 md:px-12 bg-white border-b border-[#e2e8f0]">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f0fdfa] border border-[#ccfbf1] text-xs font-medium text-[#0f766e]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SELF-INITIATED CONCEPT · PRIVATE PREVENTIVE HEALTHCARE</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight leading-[1.1] text-[#0d2238]">
              Clarity about your health starts with <br className="hidden sm:inline" />
              <em className="italic text-[#0f766e]">better information.</em>
            </h1>

            <p className="text-base md:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed">
              Comprehensive diagnostic assessments, physician-led preventive consultations, and advanced biomarker profiling designed to help identify potential health risk factors before symptoms develop.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 text-xs font-semibold">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0f766e] text-white hover:bg-[#115e59] transition-all flex items-center justify-center gap-2 shadow-md shadow-[#0f766e]/15"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Health Assessment</span>
              </button>
              <a
                href="#assessments"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#f8fafc] border border-[#cbd5e1] text-[#334155] hover:bg-[#f1f5f9] transition-all flex items-center justify-center gap-2"
              >
                <span>Compare Diagnostic Packages</span>
                <ChevronRight className="w-4 h-4 text-[#0f766e]" />
              </a>
            </div>

            {/* Credibility Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-[#e2e8f0] text-left text-xs">
              <div className="p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0]">
                <span className="text-[10px] text-[#64748b] block uppercase">DIAGNOSTIC TIME</span>
                <strong className="text-lg text-[#0d2238] block font-bold">Same-Day Results</strong>
                <span className="text-[10px] text-[#0f766e] block mt-0.5">Comprehensive Report</span>
              </div>
              <div className="p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0]">
                <span className="text-[10px] text-[#64748b] block uppercase">CONSULTATION</span>
                <strong className="text-lg text-[#0d2238] block font-bold">1-on-1 Lead Physician</strong>
                <span className="text-[10px] text-[#64748b] block mt-0.5">Unhurried 60m Review</span>
              </div>
              <div className="p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0]">
                <span className="text-[10px] text-[#64748b] block uppercase">BIOMARKERS</span>
                <strong className="text-lg text-[#0d2238] block font-bold">85+ Verified Biomarkers</strong>
                <span className="text-[10px] text-[#64748b] block mt-0.5">Precision Lipidomics</span>
              </div>
              <div className="p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0]">
                <span className="text-[10px] text-[#64748b] block uppercase">DATA CONFIDENTIALITY</span>
                <strong className="text-lg text-[#0d2238] block font-bold">Zero Third-Party Sharing</strong>
                <span className="text-[10px] text-[#0f766e] block mt-0.5">End-to-End Encryption</span>
              </div>
            </div>

            <p className="text-[10px] text-[#64748b] pt-1">
              *Illustrative assessment packages and clinical descriptions for interface demonstration. Fictional healthcare concept.
            </p>
          </div>
        </section>

        {/* Assessment Comparison Section */}
        <section id="assessments" className="py-24 px-6 md:px-12 bg-[#f1f5f9] border-b border-[#e2e8f0]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#0f766e] tracking-widest uppercase block font-bold">01 / HEALTH ASSESSMENTS</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#0d2238]">Tailored Diagnostic Protocols</h2>
              <p className="text-xs md:text-sm text-[#475569] max-w-xl mx-auto">
                Select an assessment level designed around your life stage, cardiovascular risk profile, and preventive goals.
              </p>
            </div>

            {/* Package Tabs */}
            <div className="flex justify-center">
              <div className="inline-flex p-1 rounded-xl bg-white border border-[#cbd5e1] text-xs font-semibold">
                {(["foundation", "comprehensive", "elite"] as const).map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setActiveTier(tier)}
                    className={`px-5 py-2 rounded-lg transition-all capitalize ${
                      activeTier === tier
                        ? "bg-[#0f766e] text-white shadow-sm"
                        : "text-[#64748b] hover:text-[#0d2238]"
                    }`}
                  >
                    {packages[tier].name}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Package Details Card */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#cbd5e1] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-mono text-[#0f766e] uppercase font-bold">ASSESSMENT PROTOCOL</span>
                  <h3 className="text-2xl md:text-3xl font-serif text-[#0d2238] mt-1">{currentPkg.name}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed mt-2">{currentPkg.description}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#e2e8f0]">
                  <span className="text-[10px] font-mono tracking-widest text-[#64748b] uppercase block font-bold">
                    INCLUDED DIAGNOSTIC PANELS
                  </span>
                  <ul className="space-y-2 text-xs text-[#334155]">
                    {currentPkg.tests.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0f766e] mt-0.5 shrink-0" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] space-y-6 text-center">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#64748b] block">APPOINTMENT DURATION</span>
                  <div className="text-base font-semibold text-[#0d2238]">{currentPkg.duration} Clinic Visit</div>
                </div>

                <div className="space-y-1 border-t border-[#e2e8f0] pt-4">
                  <span className="text-[10px] font-mono uppercase text-[#64748b] block">ILLUSTRATIVE FEE</span>
                  <div className="text-3xl md:text-4xl font-serif font-bold text-[#0d2238]">{currentPkg.price}</div>
                  <span className="text-[10px] text-[#64748b] block">Inclusive of all laboratory & imaging fees</span>
                </div>

                <button
                  onClick={() => {
                    setSelectedAssessment(currentPkg.name);
                    setIsBookingOpen(true);
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#0d2238] text-white font-semibold text-xs hover:bg-[#1e293b] transition-all shadow-sm"
                >
                  Select & Book Assessment
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Clinicians Section */}
        <section id="clinicians" className="py-24 px-6 md:px-12 bg-white border-b border-[#e2e8f0]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#0f766e] tracking-widest uppercase block font-bold">02 / CLINICAL DIRECTORS</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#0d2238]">Consultant Physician Registry</h2>
              <p className="text-xs md:text-sm text-[#475569] max-w-xl mx-auto">
                Every assessment is reviewed directly by senior consultant specialists with protected 60-minute diagnostic discussions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {clinicians.map((c) => (
                <div key={c.name} className="p-6 bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] space-y-3 text-xs">
                  <div className="w-10 h-10 rounded-full bg-[#f0fdfa] border border-[#ccfbf1] flex items-center justify-center text-[#0f766e]">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-sm font-serif text-[#0d2238] block">{c.name}</strong>
                    <span className="text-[11px] text-[#0f766e] block font-medium">{c.specialty}</span>
                  </div>
                  <p className="text-[#475569] leading-relaxed text-[11px]">
                    {c.bio}
                  </p>
                  <div className="pt-2 border-t border-[#e2e8f0] text-[10px] text-[#64748b]">
                    <span>{c.experience}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-[#64748b] text-center">
              *Fictional clinician profiles created for concept demonstration.
            </p>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#f8fafc] border-b border-[#e2e8f0] text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0fdfa] border border-[#ccfbf1] text-xs text-[#0f766e] font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-[#0d2238]">
              Modernizing a healthcare experience?
            </h2>
            <p className="text-xs md:text-sm text-[#475569] leading-relaxed max-w-xl mx-auto">
              Clear information, accessibility, and trust should be designed into the experience from the beginning. We design calm, accessible, and high-trust platforms for private clinics and medical practices.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 text-xs font-semibold">
              <Link
                href="/#contact"
                className="px-6 py-3.5 rounded-xl bg-[#0d2238] text-white hover:bg-[#1e293b] transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Discuss a Healthcare Project</span>
                <ArrowRight className="w-4 h-4 text-[#2dd4bf]" />
              </Link>
              <Link
                href="/case-studies/meridian"
                className="px-6 py-3.5 rounded-xl bg-white border border-[#cbd5e1] text-[#334155] hover:bg-[#f1f5f9] transition-all flex items-center justify-center gap-2"
              >
                <span>Read Meridian Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-[#e2e8f0] flex flex-wrap items-center justify-between text-xs text-[#64748b]">
              <Link href="/concepts/apex" className="hover:text-[#0d2238] flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Apex Performance
              </Link>
              <Link href="/concepts/calder-rowe" className="text-[#0f766e] font-semibold hover:underline flex items-center gap-1">
                Next: Calder & Rowe (Legal) <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      {isBookingOpen && (
        <dialog ref={dialog} aria-label="Schedule assessment" onClose={() => {setIsBookingOpen(false); setBookingConfirmed(false);}} className="m-auto max-h-[90dvh] w-[min(94vw,28rem)] rounded-2xl backdrop:bg-black/60">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-[#cbd5e1] text-xs">
            <button aria-label="Close appointment desk"
              onClick={() => {
                setIsBookingOpen(false);
                setBookingConfirmed(false);
              }}
              className="absolute top-4 right-4 text-[#64748b] hover:text-[#0d2238] text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#0f766e] uppercase font-bold">MERIDIAN APPOINTMENT DESK</span>
              <h3 className="text-2xl font-serif font-bold text-[#0d2238]">Schedule Assessment</h3>
            </div>

            {bookingConfirmed ? (
              <div className="p-6 bg-[#f0fdfa] border border-[#ccfbf1] rounded-2xl text-center space-y-3 text-[#0f766e]">
                <CheckCircle2 className="w-8 h-8 mx-auto" />
                <strong className="block text-sm text-[#0d2238]">Appointment Requested (Demo)</strong>
                <p className="text-[#475569] text-[11px]">
                  {selectedAssessment} · {bookingLocation} · {bookingDate}
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!weekend) setBookingConfirmed(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <label htmlFor="assessment" className="text-[10px] text-[#64748b] uppercase block font-bold">SELECTED ASSESSMENT</label>
                  <select id="assessment"
                    value={selectedAssessment}
                    onChange={(e) => setSelectedAssessment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#cbd5e1] bg-[#f8fafc] text-[#0d2238] focus:outline-none focus:border-[#0f766e]"
                  >
                    <option value="Essential Diagnostic">Essential Diagnostic (£650)</option>
                    <option value="Comprehensive Assessment">Comprehensive Assessment (£1,450)</option>
                    <option value="Executive Precision Assessment">Executive Precision Assessment (£2,900)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="clinic" className="text-[10px] text-[#64748b] uppercase block font-bold">CLINIC LOCATION</label>
                  <select id="clinic"
                    value={bookingLocation}
                    onChange={(e) => setBookingLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#cbd5e1] bg-[#f8fafc] text-[#0d2238] focus:outline-none focus:border-[#0f766e]"
                  >
                    <option>Harley Street Medical Centre, London W1</option>
                    <option>Canary Wharf Diagnostic Clinic, London E14</option>
                    <option>Oxford Science Park Facility, Oxford</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="visit-date" className="text-[10px] text-[#64748b] uppercase block font-bold">PREFERRED DATE</label>
                  <input
                    id="visit-date"
                    min={new Date().toLocaleDateString("en-CA")}
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#cbd5e1] bg-[#f8fafc] text-[#0d2238] focus:outline-none focus:border-[#0f766e]"
                  />
                </div>

                {weekend && <p role="status">This clinic offers weekday assessments. Choose a Monday through Friday.</p>}
                <button
                  disabled={Boolean(weekend)}
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0f766e] text-white font-semibold hover:bg-[#115e59] transition-all shadow-sm"
                >
                  Confirm Appointment Request (Demo)
                </button>
              </form>
            )}
          </div>
        </dialog>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#0d2238] text-[#94a3b8] text-[11px] font-sans border-t border-[#1e293b]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white font-serif tracking-wide block font-bold">MERIDIAN PREVENTIVE HEALTHCARE</span>
              <span>Fictional Private Clinic · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#2dd4bf] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#64748b] leading-relaxed">
            <strong className="text-[#94a3b8]">Concept Disclaimer:</strong> Meridian Health is a fictional private clinic created as a self-initiated design and engineering concept by Nanhu Interactive. All medical information, diagnostic packages, clinician profiles, and clinical protocols are illustrative and do not constitute medical advice.
          </div>
        </div>
      </footer>
    </div>
  );
}
