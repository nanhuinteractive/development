"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, BookOpen, Briefcase, Building, CheckCircle2, ChevronRight, FileText, Globe, Mail, Scale, Shield, Sparkles, User } from "lucide-react";

export default function CalderRowePage() {
  // Consultation modal state
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [practiceField, setPracticeField] = useState("Corporate & Cross-Border M&A");
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  // Selected practice area state
  const [selectedPractice, setSelectedPractice] = useState(0);

  const practices = [
    {
      name: "Cross-Border M&A & Private Equity",
      lead: "Eleanor Vance, Partner",
      description: "Advising multinational acquirers, private equity sponsors, and growth funds on multi-jurisdictional acquisitions, carve-outs, and joint ventures.",
      matters: ["Advised European infrastructure fund on £420M cross-border divestiture (Illustrative)", "Structured multi-tier PE equity rollover for SaaS enterprise acquisition (Illustrative)"],
    },
    {
      name: "Financial Regulation & Compliance",
      lead: "Alistair Calder, Senior Partner",
      description: "Navigating cross-border financial services regulation, market abuse compliance, and institutional supervisory investigations across the UK and EU.",
      matters: ["Counselled quantitative trading fund on multi-regulator authorization restructuring (Illustrative)", "Designed cross-border custody compliance architecture for digital asset custodian (Illustrative)"],
    },
    {
      name: "Complex Commercial Litigation",
      lead: "Sir Henry Rowe, Partner",
      description: "High-stakes shareholder disputes, cross-border commercial arbitration, and contentious regulatory proceedings in the High Court and international tribunals.",
      matters: ["Secured comprehensive dismissal of multi-party international contract dispute (Illustrative)", "Represented minority sovereign stakeholder in £180M governance deadlock (Illustrative)"],
    },
    {
      name: "Intellectual Property & Technology",
      lead: "Victoria Sterling, Partner",
      description: "Strategic IP portfolio structuring, high-value patent licensing, cross-border technology transfers, and AI algorithmic governance.",
      matters: ["Structured multi-territory IP licensing framework for aerospace semiconductor manufacturer (Illustrative)"],
    },
  ];

  const partners = [
    {
      name: "Alistair Calder",
      role: "Senior Partner · Financial Regulation",
      exp: "24 Years Fictional Practice",
      bio: "Advises sovereign funds, global investment banks, and institutional boards on contentious regulatory governance and cross-border oversight.",
    },
    {
      name: "Sir Henry Rowe",
      role: "Managing Partner · Commercial Litigation",
      exp: "28 Years Fictional Practice",
      bio: "Specializes in High Court commercial litigation, international arbitration (LCIA/ICC), and multi-jurisdictional contractual disputes.",
    },
    {
      name: "Eleanor Vance",
      role: "Partner · Mergers & Acquisitions",
      exp: "18 Years Fictional Practice",
      bio: "Leads cross-border private equity transactions, corporate carve-outs, and joint ventures across London, Zurich, and New York.",
    },
  ];

  const articles = [
    {
      category: "REGULATORY BRIEFING",
      title: "Cross-Border Fund Distribution in a Fragmented Regulatory Landscape",
      date: "August 2026",
      readTime: "6 Min Read",
    },
    {
      category: "CORPORATE GOVERNANCE",
      title: "Boardroom Fiduciary Duties in Algorithmic and AI-Assisted Decision Making",
      date: "July 2026",
      readTime: "8 Min Read",
    },
    {
      category: "M&A TRENDS",
      title: "Structuring Warranty & Indemnity Insurance in Distressed Tech Carve-Outs",
      date: "June 2026",
      readTime: "5 Min Read",
    },
  ];

  return (
    <div className="n-demo-page min-h-screen bg-[#faf8f5] text-[#1c2230] font-sans antialiased selection:bg-[#80182a]/20 selection:text-[#1c2230]">
      <ConceptBanner conceptName="Calder & Rowe" industry="Commercial Law & Corporate Advisory" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#faf8f5]/95 backdrop-blur-md border-b border-[#e2ded6] pt-5 pb-5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-[#0c1524] flex items-center justify-center text-[#faf8f5] font-serif font-bold text-sm shadow-sm">
              CR
            </div>
            <div>
              <span className="font-serif tracking-widest text-lg font-bold text-[#0c1524] block leading-none">CALDER & ROWE</span>
              <span className="text-[9px] font-mono tracking-widest text-[#7a746a] uppercase block">Attorneys & Counselors at Law</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-serif text-[#524d45] tracking-wide">
            <a href="#practices" className="hover:text-[#0c1524] transition-colors">PRACTICE AREAS</a>
            <a href="#partners" className="hover:text-[#0c1524] transition-colors">PARTNERS</a>
            <a href="#insights" className="hover:text-[#0c1524] transition-colors">LEGAL INSIGHTS</a>
            
          </nav>

          <button
            onClick={() => setIsConsultOpen(true)}
            className="px-4 py-2 rounded-sm bg-[#0c1524] text-white font-serif text-xs hover:bg-[#202d42] transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Request Consultation</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#d4af37]" />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-28 pb-24 px-6 md:px-12 border-b border-[#e2ded6] bg-[#f4f0e8]">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#e8e2d5] border border-[#d6cec0] text-xs font-mono text-[#524d45]">
              <Scale className="w-3.5 h-3.5" />
              <span>SELF-INITIATED CONCEPT · COMMERCIAL LAW & CORPORATE COUNSEL</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-[1.08] text-[#0c1524]">
              Clear counsel for <br className="hidden sm:inline" />
              <em className="italic font-normal">complex decisions.</em>
            </h1>

            <p className="text-base md:text-lg text-[#524d45] max-w-2xl mx-auto leading-relaxed font-serif">
              Advising institutional boards, private capital sponsors, and multinational enterprises on cross-border transactions, regulatory scrutiny, and high-stakes commercial disputes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 text-xs font-serif">
              <button
                onClick={() => setIsConsultOpen(true)}
                className="w-full sm:w-auto px-7 py-3.5 rounded-sm bg-[#0c1524] text-white hover:bg-[#202d42] transition-all flex items-center justify-center gap-2 shadow-sm font-semibold tracking-wide"
              >
                <span>Schedule Confidential Briefing</span>
                <ChevronRight className="w-4 h-4 text-[#d4af37]" />
              </button>
              <a
                href="#practices"
                className="w-full sm:w-auto px-7 py-3.5 rounded-sm bg-transparent border border-[#0c1524]/30 text-[#0c1524] hover:bg-[#e8e2d5] transition-all flex items-center justify-center gap-2 tracking-wide"
              >
                <span>Explore Practice Disciplines</span>
              </a>
            </div>

            {/* Institutional Credentials Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-[#d6cec0] text-left text-xs font-serif">
              <div className="p-4 bg-[#faf8f5] rounded-sm border border-[#e2ded6]">
                <span className="text-[10px] text-[#7a746a] font-mono block uppercase">TRANSACTION ADVISORY</span>
                <strong className="text-lg text-[#0c1524] block font-bold">Cross-Border M&A</strong>
                <span className="text-[10px] text-[#7a746a] block mt-0.5">UK, EU & US Jurisdictions</span>
              </div>
              <div className="p-4 bg-[#faf8f5] rounded-sm border border-[#e2ded6]">
                <span className="text-[10px] text-[#7a746a] font-mono block uppercase">DISPUTE RESOLUTION</span>
                <strong className="text-lg text-[#0c1524] block font-bold">High Court & Arbitration</strong>
                <span className="text-[10px] text-[#7a746a] block mt-0.5">LCIA, ICC & SIAC</span>
              </div>
              <div className="p-4 bg-[#faf8f5] rounded-sm border border-[#e2ded6]">
                <span className="text-[10px] text-[#7a746a] font-mono block uppercase">REGULATORY SCOPE</span>
                <strong className="text-lg text-[#0c1524] block font-bold">Financial Oversight</strong>
                <span className="text-[10px] text-[#7a746a] block mt-0.5">Prudential Compliance</span>
              </div>
              <div className="p-4 bg-[#faf8f5] rounded-sm border border-[#e2ded6]">
                <span className="text-[10px] text-[#7a746a] font-mono block uppercase">PARTNER INVOLVEMENT</span>
                <strong className="text-lg text-[#0c1524] block font-bold">Senior Partner-Led</strong>
                <span className="text-[10px] text-[#7a746a] block mt-0.5">Direct Board Access</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#7a746a] pt-1">
              *Fictional law firm identity and illustrative matter descriptions created for design demonstration.
            </p>
          </div>
        </section>

        {/* Practice Areas Section */}
        <section id="practices" className="py-24 px-6 md:px-12 border-b border-[#e2ded6]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#7a746a] tracking-widest uppercase block font-bold">01 / PRACTICE DISCIPLINES</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#0c1524]">Strategic Legal Capabilities</h2>
              <p className="text-xs md:text-sm text-[#524d45] max-w-xl mx-auto font-serif">
                Delivering senior-level counsel across transactional, regulatory, and contentious matters where commercial stakes are highest.
              </p>
            </div>

            {/* Practice Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {practices.map((p, idx) => (
                <div
                  key={p.name}
                  className="p-8 bg-white rounded-sm border border-[#e2ded6] space-y-4 hover:border-[#0c1524]/40 transition-colors shadow-sm"
                >
                  <div className="flex justify-between items-center text-xs font-mono text-[#7a746a]">
                    <span>DISCIPLINE 0{idx + 1}</span>
                    <span>{p.lead}</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#0c1524]">{p.name}</h3>
                  <p className="text-sm text-[#524d45] font-serif leading-relaxed">{p.description}</p>
                  <div className="pt-3 border-t border-[#e2ded6] space-y-1 text-xs font-serif text-[#7a746a]">
                    <span className="text-[10px] font-mono uppercase block text-[#0c1524]">REPRESENTATIVE MATTERS (ILLUSTRATIVE)</span>
                    {p.matters.map((m) => (
                      <div key={m} className="flex items-start gap-2">
                        <span className="text-[#0c1524]">§</span>
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section id="partners" className="py-24 px-6 md:px-12 bg-[#f4f0e8] border-b border-[#e2ded6]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#7a746a] tracking-widest uppercase block font-bold">02 / PARTNERSHIP</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#0c1524]">Senior Legal Leadership</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {partners.map((pt) => (
                <div key={pt.name} className="p-6 bg-white rounded-sm border border-[#e2ded6] space-y-3 font-serif">
                  <div className="w-10 h-10 rounded-sm bg-[#0c1524] text-[#faf8f5] flex items-center justify-center font-serif text-sm">
                    {pt.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <strong className="text-base text-[#0c1524] block font-bold">{pt.name}</strong>
                    <span className="text-xs text-[#7a746a] block font-mono">{pt.role}</span>
                  </div>
                  <p className="text-xs text-[#524d45] leading-relaxed">
                    {pt.bio}
                  </p>
                  <div className="pt-2 border-t border-[#e2ded6] text-[10px] font-mono text-[#7a746a]">
                    <span>{pt.exp}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] font-mono text-[#7a746a] text-center">
              *Fictional partner biographies created for concept demonstration.
            </p>
          </div>
        </section>

        {/* Legal Insights Section */}
        <section id="insights" className="py-24 px-6 md:px-12 border-b border-[#e2ded6]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#7a746a] tracking-widest uppercase block font-bold">03 / PUBLICATIONS</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#0c1524]">Legal Insights & Commentary</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {articles.map((art) => (
                <article key={art.title} className="p-6 bg-white rounded-sm border border-[#e2ded6] space-y-4 flex flex-col justify-between shadow-sm">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-[#80182a] uppercase font-bold tracking-wider">{art.category}</span>
                    <h4 className="text-lg font-serif font-bold text-[#0c1524] leading-snug">{art.title}</h4>
                  </div>
                  <div className="pt-3 border-t border-[#e2ded6] flex justify-between items-center text-[10px] font-mono text-[#7a746a]">
                    <span>{art.date}</span>
                    <span>{art.readTime}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#0c1524] text-[#faf8f5] border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/5 border border-white/10 text-xs font-mono text-[#d4af37]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white">
              Your expertise deserves an authoritative digital presence.
            </h2>
            <p className="text-xs md:text-sm text-[#aeb6c6] leading-relaxed max-w-xl mx-auto font-serif">
              We design restrained, editorial, and commanding web presences for legal partnerships, boutique law firms, and specialized corporate practices.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 text-xs font-serif">
              <Link
                href="/#contact"
                className="px-7 py-3.5 rounded-sm bg-[#faf8f5] text-[#0c1524] hover:bg-[#e8e2d5] transition-all flex items-center justify-center gap-2 shadow-sm font-semibold"
              >
                <span>Discuss Your Firm</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/calder-rowe"
                className="px-7 py-3.5 rounded-sm bg-transparent border border-white/20 text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Calder & Rowe Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#7a818e]">
              <Link href="/concepts/meridian" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Meridian Health
              </Link>
              <Link href="/concepts/northstar" className="text-[#ddffc0] hover:underline flex items-center gap-1">
                Next: Northstar Security <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Consultation Modal */}
      {isConsultOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#faf8f5] rounded-sm p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-[#d6cec0] text-xs font-serif">
            <button
              onClick={() => {
                setIsConsultOpen(false);
                setConsultSubmitted(false);
              }}
              className="absolute top-4 right-4 text-[#7a746a] hover:text-[#0c1524] font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#80182a] uppercase font-bold tracking-widest">CONFIDENTIAL INTAKE</span>
              <h3 className="text-2xl font-bold text-[#0c1524]">Request Legal Consultation</h3>
            </div>

            {consultSubmitted ? (
              <div className="p-6 bg-[#f4f0e8] border border-[#d6cec0] rounded-sm text-center space-y-3 text-[#0c1524]">
                <CheckCircle2 className="w-8 h-8 mx-auto text-[#0c1524]" />
                <strong className="block text-sm">Inquiry Transmitted (Demo)</strong>
                <p className="text-[#524d45] text-[11px]">
                  Reference #{Math.floor(100000 + Math.random() * 900000)}. A partner in our practice will conduct a conflict check.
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
                  <label className="text-[10px] font-mono text-[#7a746a] uppercase block">RELEVANT PRACTICE AREA</label>
                  <select
                    value={practiceField}
                    onChange={(e) => setPracticeField(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-[#d6cec0] bg-white text-[#0c1524] focus:outline-none"
                  >
                    <option>Corporate & Cross-Border M&A</option>
                    <option>Financial Regulation & Compliance</option>
                    <option>Complex Commercial Litigation</option>
                    <option>Intellectual Property & Technology</option>
                  </select>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-[#7a746a] uppercase block">CORPORATE EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="counsel@corporation.com"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-[#d6cec0] bg-white text-[#0c1524] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-sm bg-[#0c1524] text-white font-semibold hover:bg-[#202d42] transition-all shadow-sm"
                >
                  SUBMIT CONFIDENTIAL INQUIRY (DEMO)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#080d17] text-[#8e98ab] text-[11px] font-serif border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-widest block font-bold">CALDER & ROWE LLP</span>
              <span>Mayfair, London · Fictional Legal Practice · Conceptual Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#d4af37] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#555e6c] font-mono leading-relaxed">
            <strong className="text-[#8e98ab]">Concept Disclaimer:</strong> Calder & Rowe is a fictional corporate law practice created as a self-initiated design and engineering concept by Nanhu Interactive. All practice areas, representative matters, lawyer biographies, and legal briefings are illustrative and do not constitute legal advice.
          </div>
        </div>
      </footer>
    </div>
  );
}
