"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, BookOpen, Briefcase, Building2, CheckCircle2, ChevronRight, FileText, Globe, Landmark, LineChart, Mail, Shield, Sparkles, User } from "lucide-react";

export default function HarringtonAdvisoryPage() {
  // Consultation modal state
  const [mandate, setMandate] = useState("Financial Restructuring & Turnaround");
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  // Article reading drawer state
  const [activeArticle, setActiveArticle] = useState<number | null>(null);

  const practices = [
    {
      name: "Financial Restructuring & Turnaround",
      lead: "Arthur Harrington, Senior Managing Director",
      description: "Stabilizing liquidity, renegotiating multi-tier debt covenants, and executing operational restructuring programs during enterprise distress.",
    },
    {
      name: "Transaction Due Diligence & M&A Support",
      lead: "Margaret Vance, Managing Director",
      description: "Rigorous quality of earnings (QoE) analyses, working capital baseline assessments, and post-merger integration planning for private equity sponsors.",
    },
    {
      name: "Performance Improvement & Supply Chain",
      lead: "David Sterling, Managing Director",
      description: "Cost-structure realignment, procurement renegotiation, and zero-based budgeting for middle-market manufacturing and distribution firms.",
    },
    {
      name: "Board Advisory & Interim Leadership",
      lead: "Charles Thorne, Director",
      description: "Independent board evaluation, interim CFO deployment, and fiduciary stakeholder consensus building during complex capital transitions.",
    },
  ];

  const partners = [
    {
      name: "Arthur Harrington",
      role: "Senior Managing Director · Restructuring",
      exp: "30 Years Fictional Practice",
      bio: "Former restructuring partner at top-tier global accounting firm. Has led over 60 complex financial workouts and debt restructurings.",
    },
    {
      name: "Margaret Vance",
      role: "Managing Director · Transaction Advisory",
      exp: "22 Years Fictional Practice",
      bio: "Advises mid-market private equity funds on buy-side due diligence, cash conversion cycles, and carve-out transition service agreements (TSAs).",
    },
    {
      name: "David Sterling",
      role: "Managing Director · Operational Strategy",
      exp: "19 Years Fictional Practice",
      bio: "Specializes in supply chain resilience, inventory working capital release, and manufacturing footprint optimization across North America and Europe.",
    },
  ];

  const publications = [
    {
      id: 0,
      title: "Liquidity Preservation Strategies in Higher-for-Longer Interest Rate Environments",
      category: "EXECUTIVE BRIEFING",
      date: "Q3 2026",
      summary: "A practical framework for CFOs managing debt rollover risks and working capital compression across middle-market enterprises.",
    },
    {
      id: 1,
      title: "Carve-Out Execution: Managing Transition Service Agreements without Value Leakage",
      category: "M&A ADVISORY",
      date: "Q2 2026",
      summary: "Analyzing common failure points in enterprise divestitures and establishing ring-fenced operational boundaries.",
    },
    {
      id: 2,
      title: "Zero-Based Cost Structuring: Practical Implementation Beyond Headcount Reductions",
      category: "OPERATIONAL STRATEGY",
      date: "Q1 2026",
      summary: "How leadership teams can restructure overhead costs while protecting core technical and customer-facing capabilities.",
    },
  ];

  return (
    <div className="n-demo-page min-h-screen bg-[#faf9f5] text-[#111111] font-sans antialiased selection:bg-[#111111]/10 selection:text-[#111111]">
      <ConceptBanner conceptName="Harrington Advisory" industry="Corporate Consulting & Advisory" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#faf9f5]/95 backdrop-blur-md border-b border-[#e5e3dc] pt-5 pb-5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-none bg-[#111111] flex items-center justify-center text-white font-serif font-bold text-sm">
              H
            </div>
            <div>
              <span className="font-serif tracking-widest text-lg font-bold text-[#111111] block leading-none">HARRINGTON</span>
              <span className="text-[9px] font-mono tracking-widest text-[#777777] uppercase block">Advisory & Consulting</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-serif text-[#555555] tracking-wide">
            <a href="#practices" className="hover:text-[#111111] transition-colors">PRACTICES</a>
            <a href="#people" className="hover:text-[#111111] transition-colors">LEADERSHIP</a>
            <a href="#publications" className="hover:text-[#111111] transition-colors">PUBLICATIONS</a>
            
          </nav>

          <button
            onClick={() => setIsConsultOpen(true)}
            className="px-4 py-2 rounded-none bg-[#111111] text-white font-serif text-xs hover:bg-[#333333] transition-all flex items-center gap-1.5"
          >
            <span>Request Discussion</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-28 pb-24 px-6 md:px-12 border-b border-[#e5e3dc] bg-[#f4f2ec]">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-[#e8e5dc] border border-[#d6d2c7] text-xs font-mono text-[#555555]">
              <Landmark className="w-3.5 h-3.5" />
              <span>SELF-INITIATED CONCEPT · STRATEGIC CORPORATE CONSULTING</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-[1.08] text-[#111111]">
              Strategic clarity for <br className="hidden sm:inline" />
              <em className="italic font-normal">enterprise inflection points.</em>
            </h1>

            <p className="text-base md:text-lg text-[#555555] max-w-2xl mx-auto leading-relaxed font-serif">
              Advising boards and executive leadership on financial restructuring, operational turnaround, and capital allocation across complex corporate transitions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 text-xs font-serif">
              <button
                onClick={() => setIsConsultOpen(true)}
                className="w-full sm:w-auto px-7 py-3.5 rounded-none bg-[#111111] text-white hover:bg-[#333333] transition-all flex items-center justify-center gap-2 font-semibold tracking-wide"
              >
                <span>Initiate Confidential Discussion</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href="#practices"
                className="w-full sm:w-auto px-7 py-3.5 rounded-none bg-transparent border border-[#111111]/40 text-[#111111] hover:bg-[#e8e5dc] transition-all flex items-center justify-center gap-2 tracking-wide"
              >
                <span>Explore Advisory Practices</span>
              </a>
            </div>

            {/* Credibility Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-[#d6d2c7] text-left text-xs font-serif">
              <div className="p-4 bg-[#faf9f5] rounded-none border border-[#e5e3dc]">
                <span className="text-[10px] text-[#777777] font-mono block uppercase">ADVISORY MANDATE</span>
                <strong className="text-lg text-[#111111] block font-bold">Board & C-Suite</strong>
                <span className="text-[10px] text-[#777777] block mt-0.5">Middle-Market & Large Cap</span>
              </div>
              <div className="p-4 bg-[#faf9f5] rounded-none border border-[#e5e3dc]">
                <span className="text-[10px] text-[#777777] font-mono block uppercase">ENGAGEMENT MODEL</span>
                <strong className="text-lg text-[#111111] block font-bold">Senior Partner-Led</strong>
                <span className="text-[10px] text-[#777777] block mt-0.5">Zero Junior Delegation</span>
              </div>
              <div className="p-4 bg-[#faf9f5] rounded-none border border-[#e5e3dc]">
                <span className="text-[10px] text-[#777777] font-mono block uppercase">SECTOR FOCUS</span>
                <strong className="text-lg text-[#111111] block font-bold">Industrial & B2B</strong>
                <span className="text-[10px] text-[#777777] block mt-0.5">Manufacturing, Tech, Retail</span>
              </div>
              <div className="p-4 bg-[#faf9f5] rounded-none border border-[#e5e3dc]">
                <span className="text-[10px] text-[#777777] font-mono block uppercase">REGIONAL SCOPE</span>
                <strong className="text-lg text-[#111111] block font-bold">North America & UK</strong>
                <span className="text-[10px] text-[#777777] block mt-0.5">New York, Chicago, London</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#777777] pt-1">
              *Fictional management consulting practice created for design demonstration.
            </p>
          </div>
        </section>

        {/* Practices Section */}
        <section id="practices" className="py-24 px-6 md:px-12 border-b border-[#e5e3dc]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#777777] tracking-widest uppercase block font-bold">01 / ADVISORY DISCIPLINES</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#111111]">Practice Areas</h2>
              <p className="text-xs md:text-sm text-[#555555] max-w-xl mx-auto font-serif">
                Delivering unvarnished commercial and financial advice during high-consequence enterprise milestones.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {practices.map((p, idx) => (
                <div
                  key={p.name}
                  className="p-8 bg-white rounded-none border border-[#e5e3dc] space-y-4 hover:border-[#111111]/40 transition-colors shadow-sm"
                >
                  <div className="flex justify-between items-center text-xs font-mono text-[#777777]">
                    <span>DISCIPLINE 0{idx + 1}</span>
                    <span>{p.lead.split(",")[0]}</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#111111]">{p.name}</h3>
                  <p className="text-sm text-[#555555] font-serif leading-relaxed">{p.description}</p>
                  <button type="button" className="underline underline-offset-4" onClick={() => {setMandate(p.name); setIsConsultOpen(true);}}>Discuss this practice</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section id="people" className="py-24 px-6 md:px-12 bg-[#f4f2ec] border-b border-[#e5e3dc]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#777777] tracking-widest uppercase block font-bold">02 / MANAGING DIRECTORS</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#111111]">Advisory Leadership</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-serif">
              {partners.map((pt) => (
                <div key={pt.name} className="p-6 bg-white rounded-none border border-[#e5e3dc] space-y-3">
                  <div className="w-10 h-10 rounded-none bg-[#111111] text-white flex items-center justify-center font-serif text-sm">
                    {pt.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <strong className="text-base text-[#111111] block font-bold">{pt.name}</strong>
                    <span className="text-xs text-[#777777] block font-mono">{pt.role}</span>
                  </div>
                  <p className="text-xs text-[#555555] leading-relaxed">
                    {pt.bio}
                  </p>
                  <div className="pt-2 border-t border-[#e5e3dc] text-[10px] font-mono text-[#777777]">
                    <span>{pt.exp}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] font-mono text-[#777777] text-center">
              *Fictional partner biographies created for concept demonstration.
            </p>
          </div>
        </section>

        {/* Publications Section */}
        <section id="publications" className="py-24 px-6 md:px-12 border-b border-[#e5e3dc]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#777777] tracking-widest uppercase block font-bold">03 / PUBLICATIONS</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#111111]">Executive Insights</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-serif">
              {publications.map((pub) => (
                <div
                  key={pub.id}
                  className="p-6 bg-white rounded-none border border-[#e5e3dc] space-y-4 flex flex-col justify-between shadow-sm"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-[#777777] uppercase font-bold">{pub.category} · {pub.date}</span>
                    <h4 className="text-lg font-bold text-[#111111] leading-snug">{pub.title}</h4>
                    <p className="text-xs text-[#555555] leading-relaxed">{pub.summary}</p>
                  </div>
                  <button
                    onClick={() => setActiveArticle(pub.id)}
                    className="text-xs font-bold text-[#111111] underline hover:no-underline text-left pt-2 border-t border-[#e5e3dc]"
                  >
                    Read Executive Briefing →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#111111] text-[#faf9f5] border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-white/5 border border-white/10 text-xs font-mono text-[#ddffc0]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white">
              Presenting complex corporate advisory with gravitas?
            </h2>
            <p className="text-xs md:text-sm text-[#aeb6c6] leading-relaxed max-w-xl mx-auto font-serif">
              We design editorial, restrained, and typography-first digital platforms for boutique consultancies, restructuring practices, and executive advisory partnerships.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 text-xs font-serif">
              <Link
                href="/#contact"
                className="px-7 py-3.5 rounded-none bg-white text-[#111111] hover:bg-[#e8e5dc] transition-all flex items-center justify-center gap-2 font-semibold"
              >
                <span>Discuss an Advisory Presence</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/harrington"
                className="px-7 py-3.5 rounded-none bg-transparent border border-white/20 text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Harrington Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#777777]">
              <Link href="/concepts/forme45" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Forme 45
              </Link>
              <Link href="/concepts/aurelius" className="text-[#ddffc0] hover:underline flex items-center gap-1">
                Next: Aurelius Capital <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Consultation Modal */}
      {isConsultOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#faf9f5] rounded-none p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-[#d6d2c7] text-xs font-serif">
            <button
              onClick={() => {
                setIsConsultOpen(false);
                setConsultSubmitted(false);
              }}
              className="absolute top-4 right-4 text-[#777777] hover:text-[#111111] font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#777777] uppercase tracking-widest block font-bold">EXECUTIVE INTAKE</span>
              <h3 className="text-2xl font-bold text-[#111111]">Initiate Discussion</h3>
            </div>

            {consultSubmitted ? (
              <div className="p-6 bg-[#f4f2ec] border border-[#d6d2c7] rounded-none text-center space-y-3 text-[#111111]">
                <CheckCircle2 className="w-8 h-8 mx-auto text-[#111111]" />
                <strong className="block text-sm">Briefing Transmitted (Demo)</strong>
                <p className="text-[#555555] text-[11px]">
                  Ref #{Math.floor(100000 + Math.random() * 900000)}. A Managing Director will reach out confidentially.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConsultSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-[#777777] uppercase block">RELEVANT MANDATE</label>
                  <select value={mandate} onChange={e => setMandate(e.target.value)} className="w-full px-3.5 py-2.5 rounded-none border border-[#d6d2c7] bg-white text-[#111111] focus:outline-none">
                    {practices.map(item => <option key={item.name}>{item.name}</option>)}
                  </select>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-[#777777] uppercase block">EXECUTIVE EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="csuite@enterprise.com"
                    className="w-full px-3.5 py-2.5 rounded-none border border-[#d6d2c7] bg-white text-[#111111] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-none bg-[#111111] text-white font-semibold hover:bg-[#333333] transition-all shadow-sm"
                >
                  SUBMIT CONFIDENTIAL INQUIRY (DEMO)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle !== null && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#faf9f5] rounded-none p-8 md:p-10 max-w-xl w-full relative space-y-6 shadow-2xl border border-[#d6d2c7] font-serif text-xs">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 text-[#777777] hover:text-[#111111] font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-2 border-b border-[#e5e3dc] pb-4">
              <span className="text-[10px] font-mono text-[#777777] uppercase font-bold">
                {publications[activeArticle].category} · {publications[activeArticle].date}
              </span>
              <h3 className="text-2xl font-bold text-[#111111] leading-snug">
                {publications[activeArticle].title}
              </h3>
            </div>

            <div className="space-y-4 text-[#444444] text-xs leading-relaxed">
              <p>
                <strong>Executive Summary:</strong> {publications[activeArticle].summary}
              </p>
              <p>
                When macroeconomic conditions compress operational margins, leadership teams must execute structured cost containment without disrupting core revenue generation.
              </p>
              <div className="p-4 bg-[#f4f2ec] border border-[#e5e3dc] space-y-1">
                <strong className="block text-[#111111]">Key Recommendation:</strong>
                <span>Establish 13-week rolling cash flow forecasts with direct board oversight prior to covenant renegotiations.</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#e5e3dc] flex justify-end">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 bg-[#111111] text-white text-xs"
              >
                Close Briefing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#0c0c0c] text-[#777777] text-[11px] font-serif border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-widest block font-bold">HARRINGTON ADVISORY GROUP</span>
              <span>New York · Chicago · London · Fictional Corporate Practice · Conceptual Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-white hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#444444] font-mono leading-relaxed">
            <strong className="text-[#777777]">Concept Disclaimer:</strong> Harrington Advisory is a fictional management consulting and restructuring firm created as a self-initiated design and engineering concept by Nanhu Interactive. All advisory disciplines, partner biographies, case summaries, and whitepapers are illustrative and do not constitute professional advisory.
          </div>
        </div>
      </footer>
    </div>
  );
}
