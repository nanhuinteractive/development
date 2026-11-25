"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { Activity, ArrowLeft, ArrowRight, Calendar, CheckCircle2, ChevronRight, Clock, Dumbbell, Flame, Gauge, HeartPulse, Sparkles, Target, Trophy, User, Zap } from "lucide-react";

export default function ApexPerformancePage() {
  // Assessment intake modal state
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [assessmentStep, setAssessmentStep] = useState(1);
  const [assessmentData, setAssessmentData] = useState({
    focus: "Strength & Power",
    experience: "3-5 Years",
    trainingDays: "4-5 Days/week",
    email: "",
  });
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);

  // Performance dashboard state
  const [metricTab, setMetricTab] = useState<"strength" | "vo2" | "power" | "recovery">("strength");
  const [clientWeight, setClientWeight] = useState(82);

  const coaches = [
    {
      name: "Marcus Vance",
      role: "Head of Strength & Biomechanics",
      exp: "12 Years Fictional Practice",
      focus: "Barbell Kinetics, Velocity-Based Training",
      bio: "Focuses on neurological rate of force development and multi-planar movement efficiency for competitive and executive athletes.",
    },
    {
      name: "Dr. Elena Rostova",
      role: "Physiology & Metabolic Testing",
      exp: "9 Years Fictional Research",
      focus: "Lactate Threshold Profiling, Zone 2 Base Building",
      bio: "Designs targeted aerobic infrastructure systems based on direct gas exchange analysis and heart rate variability metrics.",
    },
    {
      name: "Darius Thorne",
      role: "Speed & Multi-Directional Agility",
      exp: "11 Years Fictional Practice",
      focus: "Elastic Energy Recoil, Sprint Mechanics",
      bio: "Develops ground reaction force mechanics, deceleration braking capacity, and connective tissue resilience.",
    },
  ];

  return (
    <div className="n-demo-page min-h-screen bg-[#0a0d12] text-[#f0f4fc] font-sans antialiased selection:bg-[#ff334b]/30 selection:text-[#fff]">
      <ConceptBanner conceptName="Apex Performance Lab" industry="Sports Performance & Athlete Testing" />

      {/* Apex Header */}
      <header className="sticky top-10 z-40 bg-[#0a0d12]/90 backdrop-blur-md border-b border-white/10 pt-4 pb-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#ff334b] flex items-center justify-center font-mono font-bold text-black text-sm shadow-lg shadow-[#ff334b]/20">
              ▲
            </div>
            <div>
              <span className="font-mono tracking-widest text-base font-bold text-white block leading-none">APEX // LAB</span>
              <span className="text-[9px] font-mono tracking-widest text-[#ff334b] uppercase block">Sports Performance</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono text-[#8b95a8]">
            <button type="button" onClick={() => setIsAssessmentOpen(true)} className="hover:text-white transition-colors">DIAGNOSTICS</button>
            <a href="#services" className="hover:text-white transition-colors">PILLARS</a>
            <a href="#dashboard" className="hover:text-white transition-colors">CLIENT METRICS</a>
            <a href="#coaches" className="hover:text-white transition-colors">FACULTY</a>
            <a href="#pricing" className="hover:text-white transition-colors">MEMBERSHIP</a>
          </nav>

          <button
            onClick={() => setIsAssessmentOpen(true)}
            className="px-4 py-2 rounded-lg bg-[#ff334b] text-white font-mono font-bold text-xs hover:bg-[#e0253c] transition-all flex items-center gap-1.5 shadow-md shadow-[#ff334b]/25"
          >
            <span>BOOK ASSESSMENT</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-20 px-6 md:px-12 relative overflow-hidden border-b border-white/5">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#ff334b]/10 blur-[130px] pointer-events-none rounded-full"></div>

          <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#ff334b]">
              <Target className="w-3.5 h-3.5" />
              <span>SELF-INITIATED CONCEPT · FITNESS & PERFORMANCE LAB</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] text-white uppercase">
              Train with data. <br />
              <span className="text-[#ff334b]">Perform with intent.</span>
            </h1>

            <p className="text-sm md:text-base text-[#919bb0] max-w-2xl mx-auto leading-relaxed">
              Individualized coaching, objective performance testing, and structured programming designed around measurable progress for competitive athletes and dedicated lifters.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 font-mono text-xs">
              <button
                onClick={() => setIsAssessmentOpen(true)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#ff334b] text-white font-bold hover:bg-[#e0253c] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#ff334b]/20"
              >
                <Activity className="w-4 h-4" />
                <span>Book a Performance Assessment</span>
              </button>
              <a
                href="#services"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Coaching Pillars</span>
                <ChevronRight className="w-4 h-4 text-[#ff334b]" />
              </a>
            </div>

            {/* Diagnostic Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-white/10 font-mono text-left">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">DIAGNOSTIC PROTOCOL</span>
                <strong className="text-xl md:text-2xl text-white font-bold">120 Min</strong>
                <span className="text-[10px] text-[#2ea56f] block mt-1">● Force Plate & VO2 Test</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">COACH-TO-ATHLETE RATIO</span>
                <strong className="text-xl md:text-2xl text-[#ff334b] font-bold">1 : 4 Max</strong>
                <span className="text-[10px] text-[#7f899b] block mt-1">Semi-Private Pods</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">TESTING CADENCE</span>
                <strong className="text-xl md:text-2xl text-white font-bold">6 Weeks</strong>
                <span className="text-[10px] text-[#7f899b] block mt-1">Re-Testing Period</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">DATA INFRASTRUCTURE</span>
                <strong className="text-xl md:text-2xl text-white font-bold">Live Portal</strong>
                <span className="text-[10px] text-[#7f899b] block mt-1">Telemetry Tracking</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#7f899b] pt-1">
              *Illustrative performance metrics shown for interface demonstration. Fictional sports performance concept.
            </p>
          </div>
        </section>

        {/* Interactive Performance Dashboard Section */}
        <section id="dashboard" className="py-24 px-6 md:px-12 bg-[#080a0f] border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#ff334b] tracking-widest uppercase block">01 / ATHLETE TELEMETRY UI</span>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">Client Progress Dashboard</h2>
              <p className="text-xs md:text-sm text-[#8b95a8] max-w-xl mx-auto">
                Demonstrating how Apex clients track objective adaptation across neuromuscular power, metabolic threshold, and training load.
              </p>
            </div>

            <div className="p-8 bg-[#0e121a] border border-white/10 rounded-2xl space-y-8 shadow-xl">
              {/* Metric Selector Tabs */}
              <div className="flex flex-wrap gap-2 text-xs font-mono border-b border-white/10 pb-4">
                {[
                  { id: "strength", label: "RELATIVE SQUAT STRENGTH", icon: Dumbbell },
                  { id: "vo2", label: "VO2 MAX / METABOLIC BASE", icon: HeartPulse },
                  { id: "power", label: "RATE OF FORCE (FORCE PLATE)", icon: Zap },
                  { id: "recovery", label: "WEEKLY LOAD & HRV BALANCE", icon: Gauge },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setMetricTab(tab.id as any)}
                      className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
                        metricTab === tab.id
                          ? "bg-[#ff334b] text-white font-bold"
                          : "bg-white/5 text-[#8b95a8] hover:text-white"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Metric Display */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center font-mono">
                <div className="lg:col-span-6 space-y-6">
                  {metricTab === "strength" && (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#7f899b] uppercase">ESTIMATED 1-REP MAXIMUM (RELATIVE)</span>
                        <div className="text-4xl font-bold text-white">
                          {(clientWeight * 2.15).toFixed(1)} kg <span className="text-xs text-[#2ea56f]">(2.15x Bodyweight)</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#8b95a8] font-sans leading-relaxed">
                        Calculated via linear transducer bar velocity (0.32 m/s cutoff). Progression tracked across 12-week undulating block.
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Adjust Athlete Bodyweight:</span>
                          <strong className="text-white">{clientWeight} kg</strong>
                        </div>
                        <input
                          type="range"
                          min={60}
                          max={110}
                          value={clientWeight}
                          onChange={(e) => setClientWeight(Number(e.target.value))}
                          className="w-full accent-[#ff334b] cursor-pointer"
                        />
                      </div>
                    </div>
                  )}

                  {metricTab === "vo2" && (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#7f899b] uppercase">MEASURED AEROBIC CAPACITY</span>
                        <div className="text-4xl font-bold text-[#2ea56f]">
                          56.4 mL/kg/min <span className="text-xs text-[#f0f4fc]">(Top 95th Percentile)</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#8b95a8] font-sans leading-relaxed">
                        Direct metabolic cart test on Wahoo Kickr ergometer. Zone 2 ventilatory threshold established at 144 bpm.
                      </p>
                      <div className="p-3 bg-white/5 rounded-xl text-xs space-y-1">
                        <div>🔥 <strong>FatMax Threshold:</strong> 185 Watts (0.72 g/min oxidation)</div>
                        <div>⚡ <strong>Lactate Turnpoint 2:</strong> 310 Watts @ 172 bpm</div>
                      </div>
                    </div>
                  )}

                  {metricTab === "power" && (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#7f899b] uppercase">FORCE PLATE PEAK IMPULSE</span>
                        <div className="text-4xl font-bold text-[#ff334b]">
                          48.2 cm <span className="text-xs text-white">Countermovement Jump</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#8b95a8] font-sans leading-relaxed">
                        Dual dual-axis force plates measuring eccentric braking impulse, reactive strength index (RSI = 2.45), and left/right symmetry balance (50.2% / 49.8%).
                      </p>
                    </div>
                  )}

                  {metricTab === "recovery" && (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#7f899b] uppercase">AUTONOMIC NERVOUS BALANCE (HRV)</span>
                        <div className="text-4xl font-bold text-[#2ea56f]">
                          78 ms rMSSD <span className="text-xs text-white">(Optimal Readiness)</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#8b95a8] font-sans leading-relaxed">
                        7-day rolling baseline indicates full central recovery. High-velocity CNS demanding session cleared for execution today.
                      </p>
                    </div>
                  )}
                </div>

                {/* Visual Chart Simulation */}
                <div className="lg:col-span-6 p-6 bg-[#07090e] rounded-2xl border border-white/10 space-y-4 text-xs">
                  <div className="flex justify-between items-center text-[#7f899b] text-[10px]">
                    <span>12-WEEK PROGRESSION GRAPH</span>
                    <span>STATUS: ADAPTATION PHASE</span>
                  </div>
                  <div className="h-36 flex items-end gap-2 pt-4">
                    {[45, 52, 58, 62, 60, 68, 74, 78, 76, 84, 89, 95].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          style={{ height: `${val}%` }}
                          className="w-full bg-gradient-to-t from-[#ff334b]/30 to-[#ff334b] rounded-t-sm"
                        ></div>
                        <span className="text-[9px] text-[#555e6c]">W{idx + 1}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-[#7f899b] text-center pt-2 border-t border-white/10">
                    *Simulated telemetry visualization for interface demonstration only.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Performance Pillars Section */}
        <section id="services" className="py-24 px-6 md:px-12 border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#ff334b] tracking-widest uppercase block">02 / TRAINING PILLARS</span>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">Objective Coaching Tracks</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                <Dumbbell className="w-6 h-6 text-[#ff334b]" />
                <strong className="text-sm text-white block">1. Strength & Hypertrophy</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Structured progressive overload using velocity tracking, RPE autoregulation, and periodized volume blocks.
                </p>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                <HeartPulse className="w-6 h-6 text-[#2ea56f]" />
                <strong className="text-sm text-white block">2. Metabolic Conditioning</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Zone 2 mitochondrial base building and high-intensity lactate tolerance intervals programmed from direct gas analysis.
                </p>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                <Flame className="w-6 h-6 text-[#ff9f55]" />
                <strong className="text-sm text-white block">3. Executive Performance</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Time-dense 45-minute high-yield protocols designed for high-stress corporate schedules without nervous burnout.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Coach Faculty Section */}
        <section id="coaches" className="py-24 px-6 md:px-12 bg-[#080a0f] border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#ff334b] tracking-widest uppercase block">03 / FACULTY</span>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">Performance Directors</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {coaches.map((c) => (
                <div key={c.name} className="p-6 bg-[#0e121a] rounded-2xl border border-white/10 space-y-3 font-mono text-xs">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    <User className="w-4 h-4 text-[#ff334b]" />
                  </div>
                  <div>
                    <strong className="text-sm text-white block">{c.name}</strong>
                    <span className="text-[10px] text-[#ff334b] block">{c.role}</span>
                  </div>
                  <p className="text-[#8b95a8] text-xs font-sans leading-relaxed pt-1">
                    {c.bio}
                  </p>
                  <div className="pt-3 border-t border-white/5 text-[10px] text-[#7f899b]">
                    <span>Specialty: {c.focus}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] font-mono text-[#7f899b] text-center">
              *Fictional coach profiles created for concept demonstration.
            </p>
          </div>
        </section>

        {/* Membership & Pricing Section */}
        <section id="pricing" className="py-24 px-6 md:px-12 border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#ff334b] tracking-widest uppercase block">04 / MEMBERSHIP ARCHITECTURE</span>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">Coaching Programs</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[10px] text-[#7f899b] uppercase block">DIAGNOSTIC INTAKE</span>
                  <strong className="text-lg text-white block">Comprehensive Assessment</strong>
                  <div className="text-3xl font-bold text-white">$350 <span className="text-xs text-[#7f899b] font-normal">one-time</span></div>
                  <p className="text-[#8b95a8] font-sans text-xs leading-relaxed">
                    120-minute movement screen, force plate jump assessment, lactate threshold test, and 12-week roadmap.
                  </p>
                </div>
                <button
                  onClick={() => setIsAssessmentOpen(true)}
                  className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold transition-all"
                >
                  Book Assessment
                </button>
              </div>

              <div className="p-6 bg-gradient-to-b from-[#1c1417] to-[#0e121a] rounded-2xl border border-[#ff334b]/40 space-y-6 flex flex-col justify-between shadow-xl">
                <div className="space-y-3">
                  <span className="text-[10px] text-[#ff334b] font-bold uppercase block">FLAGSHIP PROGRAM</span>
                  <strong className="text-lg text-white block">Semi-Private Pod Coaching</strong>
                  <div className="text-3xl font-bold text-[#ff334b]">$680 <span className="text-xs text-[#7f899b] font-normal">/ month</span></div>
                  <p className="text-[#8b95a8] font-sans text-xs leading-relaxed">
                    Max 4 athletes per pod. 3 scheduled sessions/week, individualized velocity-based programming, and 6-week re-tests.
                  </p>
                </div>
                <button
                  onClick={() => setIsAssessmentOpen(true)}
                  className="w-full py-3 rounded-xl bg-[#ff334b] text-white font-bold hover:bg-[#e0253c] transition-all shadow-md"
                >
                  Apply for Membership
                </button>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[10px] text-[#7f899b] uppercase block">DEDICATED 1-ON-1</span>
                  <strong className="text-lg text-white block">Private Athlete Coaching</strong>
                  <div className="text-3xl font-bold text-white">$1,450 <span className="text-xs text-[#7f899b] font-normal">/ month</span></div>
                  <p className="text-[#8b95a8] font-sans text-xs leading-relaxed">
                    Exclusive 1-on-1 performance coaching, full telemetry monitoring, nutrition strategy, and competition taper planning.
                  </p>
                </div>
                <button
                  onClick={() => setIsAssessmentOpen(true)}
                  className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold transition-all"
                >
                  Inquire for 1-on-1
                </button>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#7f899b] text-center">
              *Illustrative rates for concept demonstration only.
            </p>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-gradient-to-b from-[#0e121a] to-[#07090e] border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff334b]/10 border border-[#ff334b]/20 text-xs font-mono text-[#ff334b]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold uppercase text-white">
              Building something for athletes?
            </h2>
            <p className="text-xs md:text-sm text-[#919bb0] leading-relaxed max-w-xl mx-auto">
              We design digital experiences for training studios, performance brands, and fitness businesses that need more than a generic gym template.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-mono text-xs">
              <Link
                href="/#contact"
                className="px-6 py-3.5 rounded-xl bg-[#ff334b] text-white font-bold hover:bg-[#e0253c] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss a Fitness Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/apex"
                className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Apex Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#7f899b]">
              <Link href="/concepts" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Concepts
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/concepts/forme45" className="text-[#ddffc0] hover:underline flex items-center gap-1">
                  Next: Forme 45 (Boutique Fitness) <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Assessment Booking Modal */}
      {isAssessmentOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0e121a] border border-[#ff334b]/40 rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl font-mono text-xs">
            <button
              onClick={() => {
                setIsAssessmentOpen(false);
                setAssessmentSubmitted(false);
                setAssessmentStep(1);
              }}
              className="absolute top-4 right-4 text-[#8b95a8] hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#ff334b] text-black font-bold flex items-center justify-center">▲</div>
              <h3 className="text-2xl font-bold uppercase text-white tracking-tight">Performance Diagnostic</h3>
              <p className="text-[11px] text-[#8b95a8]">
                Select your primary performance objective and schedule your diagnostic baseline.
              </p>
            </div>

            {assessmentSubmitted ? (
              <div className="p-6 bg-[#2ea56f]/10 border border-[#2ea56f]/30 rounded-xl text-center space-y-3 text-[#2ea56f]">
                <CheckCircle2 className="w-8 h-8 mx-auto" />
                <strong className="block text-white text-sm">Diagnostic Scheduled (Demo)</strong>
                <p className="text-[#8b95a8] text-[11px] font-sans">
                  Confirmation #{Math.floor(100000 + Math.random() * 900000)} generated. Simulated intake complete.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {assessmentStep === 1 && (
                  <div className="space-y-3">
                    <label className="text-[10px] text-[#7f899b] block uppercase">PRIMARY FOCUS AREA</label>
                    <div className="space-y-2">
                      {["Strength & Power Output", "Aerobic Base & Metabolic Conditioning", "Executive High-Yield Training"].map((f) => (
                        <button
                          key={f}
                          onClick={() => setAssessmentData({ ...assessmentData, focus: f })}
                          className={`w-full p-3 rounded-xl border text-left transition-all ${
                            assessmentData.focus === f
                              ? "bg-[#ff334b]/20 border-[#ff334b] text-white"
                              : "bg-white/5 border-white/10 text-[#8b95a8]"
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setAssessmentStep(2)}
                      className="w-full py-3 mt-4 rounded-xl bg-[#ff334b] text-white font-bold hover:bg-[#e0253c] transition-all"
                    >
                      Next Step →
                    </button>
                  </div>
                )}

                {assessmentStep === 2 && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setAssessmentSubmitted(true);
                    }}
                    className="space-y-3"
                  >
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#7f899b] block uppercase">EMAIL ADDRESS</label>
                      <input
                        type="email"
                        required
                        placeholder="athlete@domain.com"
                        value={assessmentData.email}
                        onChange={(e) => setAssessmentData({ ...assessmentData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#ff334b]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#ff334b] text-white font-bold hover:bg-[#e0253c] transition-all shadow-md"
                    >
                      CONFIRM INTAKE (DEMO)
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Apex Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#06080b] border-t border-white/5 text-[11px] font-mono text-[#555e6c]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-widest block font-bold">APEX PERFORMANCE LAB</span>
              <span>Fictional Athletic Facility · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#ff334b] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 text-[10px] text-[#484f5e] leading-relaxed">
            <strong className="text-[#7f899b]">Concept Disclaimer:</strong> Apex Performance Lab is a fictional sports performance facility created as a self-initiated design and engineering concept by Nanhu Interactive. All telemetry, diagnostic tests, membership pricing, and athlete data are illustrative and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
