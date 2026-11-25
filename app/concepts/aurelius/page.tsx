"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Lock, ShieldCheck, Sliders, Sparkles, TrendingUp } from "lucide-react";

export default function AureliusCapitalPage() {
  // Simulator state
  const [capital, setCapital] = useState(1000000);
  const [horizon, setHorizon] = useState(5);
  const [riskTier, setRiskTier] = useState<"conservative" | "balanced" | "alpha">("balanced");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const rates = {
    conservative: { apy: 0.094, drawdown: "1.8%", label: "Capital Preservation", fixed: 60, quant: 25, macro: 15 },
    balanced: { apy: 0.148, drawdown: "3.2%", label: "Multi-Strategy Alpha", fixed: 30, quant: 45, macro: 25 },
    alpha: { apy: 0.214, drawdown: "5.9%", label: "Unconstrained Quant", fixed: 10, quant: 65, macro: 25 },
  };

  const currentTier = rates[riskTier];
  const totalValue = Math.round(capital * Math.pow(1 + currentTier.apy, horizon));
  const netGain = totalValue - capital;

  return (
    <div className="n-demo-page min-h-screen bg-[#07090e] text-[#f2f4f8] font-sans antialiased selection:bg-[#d4af37]/30 selection:text-[#fff]">
      <ConceptBanner conceptName="Aurelius Capital" industry="Fintech & Wealth Platform" />

      {/* Aurelius Nav */}
      <header className="sticky top-10 z-40 bg-[#07090e]/90 backdrop-blur-md border-b border-white/10 pt-4 pb-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#d4af37] to-[#8a7122] flex items-center justify-center font-serif text-black font-bold text-lg shadow-lg">
              A
            </div>
            <div>
              <span className="font-serif tracking-widest text-lg font-bold text-white block leading-none">AURELIUS</span>
              <span className="text-[9px] font-mono tracking-widest text-[#a89255] uppercase block">Capital Management</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono text-[#8e98ab]">
            <a href="#simulator" className="hover:text-[#d4af37] transition-colors">YIELD SIMULATOR</a>
            
            
            <a href="#security" className="hover:text-[#d4af37] transition-colors">CUSTODY & AUDIT</a>
          </nav>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-lg bg-[#d4af37] text-black font-mono font-bold text-xs hover:bg-[#ebd06a] transition-colors flex items-center gap-1.5 shadow-md"
          >
            <span>LP PORTAL</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-20 px-6 md:px-12 relative overflow-hidden border-b border-white/5">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#d4af37]/10 blur-[120px] pointer-events-none rounded-full"></div>

          <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#d4af37]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>CONCEPT PROJECT · FICTIONAL COMPANY · ILLUSTRATIVE FINANCIAL DATA</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-[1.08] text-white">
              Algorithmic precision for <br className="hidden sm:inline" />
              <em className="italic font-normal text-[#d4af37]">generational capital.</em>
            </h1>

            <p className="text-sm md:text-base text-[#9fa7b7] max-w-2xl mx-auto leading-relaxed">
              Aurelius Capital deploys quantitative cross-asset volatility arbitrage and macro statistical models to generate non-correlated absolute returns across all market cycles.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 font-mono text-xs">
              <a
                href="#simulator"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white text-black font-bold hover:bg-[#e4e6ea] transition-all flex items-center justify-center gap-2"
              >
                <Sliders className="w-4 h-4" />
                <span>Simulate Portfolio Allocation</span>
              </a>
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>Request LP Fact Sheet</span>
                <ChevronRight className="w-4 h-4 text-[#d4af37]" />
              </button>
            </div>

            {/* Quick Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-white/10 font-mono text-left">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">ILLUSTRATIVE AUM</span>
                <strong className="text-xl md:text-2xl text-white font-bold">$240M+</strong>
                <span className="text-[10px] text-[#2ea56f] block mt-1">● Concept Portfolio Metric</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">ILLUSTRATIVE NET APY</span>
                <strong className="text-xl md:text-2xl text-[#d4af37] font-bold">16.4%</strong>
                <span className="text-[10px] text-[#7f899b] block mt-1">Simulated Strategy Return</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">SHARPE RATIO</span>
                <strong className="text-xl md:text-2xl text-white font-bold">2.41</strong>
                <span className="text-[10px] text-[#7f899b] block mt-1">Risk-Adjusted Target</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">MAX DRAWDOWN TARGET</span>
                <strong className="text-xl md:text-2xl text-[#2ea56f] font-bold">3.2%</strong>
                <span className="text-[10px] text-[#7f899b] block mt-1">Model Stress-Test</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#7f899b] pt-2">
              *Illustrative data for design demonstration only. Fictional asset management concept.
            </p>
          </div>
        </section>

        {/* Interactive Yield Simulator Section */}
        <section id="simulator" className="py-24 px-6 md:px-12 bg-[#0c0e15] border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#d4af37] tracking-widest uppercase block">01 / INTERACTIVE SIMULATION</span>
              <h2 className="text-3xl md:text-4xl font-serif text-white">Dynamic Portfolio Growth Simulator</h2>
              <p className="text-xs md:text-sm text-[#8e98ab] max-w-xl mx-auto">
                Model the compounding effect of our quantitative strategies based on your intended capital commitment and risk tolerance.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Controls Column */}
              <div className="lg:col-span-6 bg-[#07090e] p-6 md:p-8 rounded-2xl border border-white/10 space-y-8">
                {/* Capital Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-[#8e98ab]">INITIAL COMMITMENT</span>
                    <strong className="text-base text-white font-bold">${capital.toLocaleString()} USD</strong>
                  </div>
                  <input
                    type="range"
                    min={250000}
                    max={10000000}
                    step={250000}
                    value={capital}
                    onChange={(e) => setCapital(Number(e.target.value))}
                    className="w-full accent-[#d4af37] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#555e6c] font-mono">
                    <span>$250K (Min)</span>
                    <span>$5M</span>
                    <span>$10M (Cap)</span>
                  </div>
                </div>

                {/* Horizon Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-[#8e98ab]">HOLDING PERIOD</span>
                    <strong className="text-base text-white font-bold">{horizon} {horizon === 1 ? "Year" : "Years"}</strong>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={horizon}
                    onChange={(e) => setHorizon(Number(e.target.value))}
                    className="w-full accent-[#d4af37] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#555e6c] font-mono">
                    <span>1 Year</span>
                    <span>5 Years</span>
                    <span>10 Years</span>
                  </div>
                </div>

                {/* Risk Tier Selector */}
                <div className="space-y-3">
                  <span className="text-xs font-mono text-[#8e98ab] block">QUANTITATIVE MANDATE</span>
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                    {(["conservative", "balanced", "alpha"] as const).map((tier) => (
                      <button
                        key={tier}
                        onClick={() => setRiskTier(tier)}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          riskTier === tier
                            ? "bg-[#d4af37]/15 border-[#d4af37] text-white"
                            : "bg-white/5 border-white/10 text-[#8e98ab] hover:border-white/20"
                        }`}
                      >
                        <span className="block capitalize font-bold">{tier}</span>
                        <span className="text-[10px] text-[#d4af37]">{(rates[tier].apy * 100).toFixed(1)}% APY</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulated Asset Split */}
                <div className="space-y-2 pt-4 border-t border-white/10 text-xs font-mono">
                  <span className="text-[#7f899b] block">SIMULATED ALLOCATION PROFILE</span>
                  <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden flex">
                    <div style={{ width: `${currentTier.fixed}%` }} className="bg-[#5f72ff]" title="Short Duration Fixed Income"></div>
                    <div style={{ width: `${currentTier.quant}%` }} className="bg-[#d4af37]" title="Statistical Vol Arbitrage"></div>
                    <div style={{ width: `${currentTier.macro}%` }} className="bg-[#2ea56f]" title="Global Macro Overlay"></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-[#8e98ab] pt-1">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#5f72ff]"></span> Fixed Income ({currentTier.fixed}%)</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#d4af37]"></span> Quant Arb ({currentTier.quant}%)</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#2ea56f]"></span> Macro ({currentTier.macro}%)</span>
                  </div>
                </div>
              </div>

              {/* Output Results Column */}
              <div className="lg:col-span-6 bg-gradient-to-br from-[#121622] to-[#07090e] p-6 md:p-8 rounded-2xl border border-[#d4af37]/30 space-y-8 shadow-2xl">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#d4af37] tracking-widest uppercase block">SIMULATED MATURITY VALUE</span>
                  <div className="text-4xl md:text-5xl font-serif font-bold text-white">
                    ${totalValue.toLocaleString()} <span className="text-sm font-sans font-normal text-[#8e98ab]">USD</span>
                  </div>
                  <p className="text-xs text-[#2ea56f] font-mono flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    +${netGain.toLocaleString()} Total Estimated Net Gain ({((netGain / capital) * 100).toFixed(1)}% ROI)
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10 font-mono text-xs">
                  <div className="p-3 bg-white/5 rounded-xl">
                    <span className="text-[10px] text-[#8e98ab] block">TARGET ANNUAL YIELD</span>
                    <strong className="text-lg text-[#d4af37]">{(currentTier.apy * 100).toFixed(1)}% Net</strong>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl">
                    <span className="text-[10px] text-[#8e98ab] block">MAX TARGET DRAWDOWN</span>
                    <strong className="text-lg text-white">{currentTier.drawdown}</strong>
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-xs text-[#9fa7b7] space-y-2">
                  <div className="flex items-center gap-2 text-white font-medium">
                    <Lock className="w-4 h-4 text-[#d4af37]" />
                    <span>Quarterly Liquidity Windows</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    All Aurelius mandates feature 90-day liquidity redemptions with zero lock-in penalties after the initial 12-month incubation period.
                  </p>
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#ebd06a] text-black font-mono font-bold text-xs hover:brightness-110 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <span>REQUEST CONFIDENTIAL PROSPECTUS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Safeguards & Custody */}
        <section id="security" className="py-20 px-6 md:px-12 border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#d4af37] tracking-widest uppercase block">02 / INSTITUTIONAL FIDUCIARY STANDARDS</span>
              <h2 className="text-3xl md:text-4xl font-serif text-white">Custody & Governance Architecture</h2>
              <p className="text-xs text-[#8e98ab] max-w-lg mx-auto">
                Illustrative fiduciary infrastructure model for concept demonstration.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                <span className="text-[#d4af37] text-lg block">🏛️</span>
                <strong className="text-sm text-white block">Independent Qualified Custodian</strong>
                <p className="text-[#8e98ab] text-xs leading-relaxed font-sans">
                  Assets are maintained in segregated institutional sub-accounts. The management firm holds discretionary trade authorization only.
                </p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                <span className="text-[#d4af37] text-lg block">📑</span>
                <strong className="text-sm text-white block">Independent Annual Review</strong>
                <p className="text-[#8e98ab] text-xs leading-relaxed font-sans">
                  Annual financial reviews with independent third-party fund administrators calculating daily NAV balances.
                </p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                <span className="text-[#d4af37] text-lg block">🛡️</span>
                <strong className="text-sm text-white block">Real-Time Risk Engine</strong>
                <p className="text-[#8e98ab] text-xs leading-relaxed font-sans">
                  Automated circuit breakers that de-leverage positions instantaneously if cross-asset correlation exceeds 0.45.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-gradient-to-b from-[#0c0e15] to-[#07090e] border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-xs font-mono text-[#d4af37]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white">
              Establishing digital authority in wealth management?
            </h2>
            <p className="text-xs md:text-sm text-[#9fa7b7] leading-relaxed max-w-xl mx-auto">
              We help investment managers, multi-family offices, and financial institutions turn complex quantitative strategies into clear, credible, and trustworthy digital platforms.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-mono text-xs">
              <Link
                href="/#contact"
                className="px-6 py-3.5 rounded-xl bg-[#d4af37] text-black font-bold hover:bg-[#ebd06a] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss a Wealth Platform</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#pricing"
                className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>View Studio Pricing</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#7f899b]">
              <Link href="/concepts" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Concepts
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/concepts/maison-verre" className="text-[#ddffc0] hover:underline flex items-center gap-1">
                  Next: Maison Verre <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/concepts/strata" className="text-[#aeb6c6] hover:underline">
                  Strata Engine →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* LP Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0c0e15] border border-[#d4af37]/40 rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-[#8e98ab] hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#d4af37] text-black font-serif font-bold flex items-center justify-center">A</div>
              <h3 className="text-2xl font-serif text-white">Request LP Memorandum</h3>
              <p className="text-xs text-[#8e98ab]">
                Access illustrative strategy models, sample legal prospectus, and qualification terms.
              </p>
            </div>

            {emailSubmitted ? (
              <div className="p-6 bg-[#2ea56f]/10 border border-[#2ea56f]/30 rounded-xl text-center space-y-2 font-mono text-xs text-[#2ea56f]">
                <CheckCircle2 className="w-6 h-6 mx-auto text-[#2ea56f]" />
                <strong className="block text-white">Sample Memorandum Dispatched</strong>
                <p className="text-[#8e98ab] text-[11px]">
                  Check your inbox for sample LP credentials and concept fund verification docs.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setEmailSubmitted(true);
                }}
                className="space-y-4 font-mono text-xs"
              >
                <div className="space-y-1 text-left">
                  <label className="text-[#8e98ab] block text-[10px]">BUSINESS EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="partner@familyoffice.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-[#8e98ab] block text-[10px]">TARGET COMMITMENT (ILLUSTRATIVE)</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-[#121622] border border-white/10 text-white focus:outline-none focus:border-[#d4af37]">
                    <option>$500,000 – $1,000,000</option>
                    <option>$1,000,000 – $5,000,000</option>
                    <option>$5,000,000+</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#d4af37] text-black font-bold hover:bg-[#ebd06a] transition-all"
                >
                  SUBMIT ACCREDITED INQUIRY (DEMO)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Aurelius Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#05060a] border-t border-white/5 text-[11px] font-mono text-[#555e6c]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white font-serif tracking-widest block font-bold">AURELIUS CAPITAL MANAGEMENT</span>
              <span>Fictional Wealth Platform · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#d4af37] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#484f5e] leading-relaxed">
            <strong className="text-[#7f899b]">Concept Disclaimer:</strong> Aurelius Capital is a fictional company created as a self-initiated design and engineering concept by Nanhu Interactive. All investment figures, strategy data, company information, affiliations, and financial content are illustrative and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
