"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, Calendar, Check, CheckCircle2, ChevronRight, Clock, Filter, Heart, MapPin, QrCode, Sparkles, User, Users, Wind, Zap } from "lucide-react";

export default function Forme45Page() {
  // Filter state for schedule
  const [selectedClassType, setSelectedClassType] = useState("ALL");
  const [selectedLocation, setSelectedLocation] = useState("MARYLEBONE");

  // Quiz state
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(1);
  const [quizGoal, setQuizGoal] = useState("Balanced Strength & Posture");
  const [quizDays, setQuizDays] = useState("3 Days / Week");
  const [quizResult, setQuizResult] = useState<string | null>(null);

  // Digital pass state
  const [bookedClass, setBookedClass] = useState("");
  const [showWalletPass, setShowWalletPass] = useState(false);

  const classes = [
    {
      time: "07:15 AM",
      name: "Forme Reformer Athletic",
      type: "REFORMER",
      instructor: "Sienna Blake",
      duration: "45 Min",
      intensity: "Medium-High",
      spots: 3,
      location: "MARYLEBONE",
    },
    {
      time: "08:30 AM",
      name: "Functional Strength & Core",
      type: "STRENGTH",
      instructor: "Leo Davies",
      duration: "45 Min",
      intensity: "High",
      spots: 1,
      location: "MARYLEBONE",
    },
    {
      time: "12:30 PM",
      name: "Reformer Precision Alignment",
      type: "REFORMER",
      instructor: "Chloe Moreau",
      duration: "45 Min",
      intensity: "Low-Medium",
      spots: 5,
      location: "MARYLEBONE",
    },
    {
      time: "05:45 PM",
      name: "Sculpt & Controlled Flow",
      type: "SCULPT",
      instructor: "Sienna Blake",
      duration: "45 Min",
      intensity: "Medium",
      spots: 2,
      location: "NOTTING HILL",
    },
    {
      time: "06:45 PM",
      name: "Decompress & Mobility Reset",
      type: "MOBILITY",
      instructor: "Chloe Moreau",
      duration: "45 Min",
      intensity: "Low",
      spots: 4,
      location: "NOTTING HILL",
    },
  ];

  const filteredClasses = classes.filter((c) => {
    const typeMatch = selectedClassType === "ALL" || c.type === selectedClassType;
    const locMatch = c.location === selectedLocation;
    return typeMatch && locMatch;
  });

  const handleFinishQuiz = () => {
    if (quizGoal === "Balanced Strength & Posture") {
      setQuizResult("The Forme Hybrid Track (2x Reformer + 1x Functional Strength)");
    } else {
      setQuizResult("The Dynamic Sculpt Track (2x Sculpt Flow + 1x Mobility Reset)");
    }
  };

  return (
    <div className="n-demo-page min-h-screen bg-[#faf8f4] text-[#1d1e1c] font-sans antialiased selection:bg-[#d6cec0] selection:text-[#1d1e1c]">
      <ConceptBanner conceptName="Forme 45" industry="Boutique Fitness & Reformer Pilates" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#faf8f4]/95 backdrop-blur-md border-b border-[#e8e2d5] pt-5 pb-5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1d1e1c] flex items-center justify-center text-white font-serif text-sm">
              F
            </div>
            <div>
              <span className="font-serif tracking-widest text-lg font-bold text-[#1d1e1c] block leading-none">FORME 45</span>
              <span className="text-[9px] font-mono tracking-widest text-[#7c776e] uppercase block">Movement · Reformer · Strength</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-serif tracking-wide text-[#59554e]">
            <a href="#schedule" className="hover:text-[#1d1e1c] transition-colors">CLASS SCHEDULE</a>
            <button type="button" onClick={() => setIsQuizOpen(true)} className="hover:text-[#1d1e1c] transition-colors">PROGRAMME QUIZ</button>
            <a href="#memberships" className="hover:text-[#1d1e1c] transition-colors">MEMBERSHIPS</a>
            
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowWalletPass(!showWalletPass)}
              className="px-3.5 py-1.5 rounded-full border border-[#1d1e1c]/20 text-xs font-serif hover:bg-[#e8e2d5] transition-all flex items-center gap-1.5"
            >
              <QrCode className="w-3.5 h-3.5 text-[#1d1e1c]" />
              <span className="hidden sm:inline">Member Pass</span>
            </button>

            <a
              href="#schedule"
              className="px-5 py-2 rounded-full bg-[#1d1e1c] text-white text-xs font-serif font-bold hover:bg-[#383a36] transition-all shadow-sm"
            >
              Book First Class
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-28 pb-24 px-6 md:px-12 text-center bg-[#f4f0e8] border-b border-[#e8e2d5]">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#e8e2d5] text-xs font-serif text-[#59554e]">
              <Sparkles className="w-3.5 h-3.5 text-[#a89255]" />
              <span>SELF-INITIATED CONCEPT · BOUTIQUE MOVEMENT & PILATES</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight leading-[1.06] text-[#1d1e1c]">
              Strength that <em className="italic font-normal">fits your life.</em>
            </h1>

            <p className="text-base md:text-lg text-[#59554e] max-w-xl mx-auto leading-relaxed font-serif">
              Thoughtful strength, Reformer Pilates, and functional studio training designed around consistency rather than intensity for its own sake.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4 text-xs font-serif">
              <a
                href="#schedule"
                className="px-7 py-3.5 rounded-full bg-[#1d1e1c] text-white font-bold hover:bg-[#383a36] transition-all shadow-md"
              >
                Book Your First Class · £18 Intro
              </a>
              <button
                onClick={() => {
                  setIsQuizOpen(true);
                  setQuizStep(1);
                  setQuizResult(null);
                }}
                className="px-7 py-3.5 rounded-full border border-[#1d1e1c]/30 text-[#1d1e1c] hover:bg-white transition-all flex items-center justify-center gap-2"
              >
                <span>Find Your Programme Quiz</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-[#e8e2d5] text-left text-xs font-serif">
              <div className="p-4 bg-[#faf8f4] rounded-2xl border border-[#e8e2d5]">
                <span className="text-[10px] text-[#7c776e] font-mono block uppercase">SESSION LENGTH</span>
                <strong className="text-lg text-[#1d1e1c] block font-bold">45 Minutes</strong>
                <span className="text-[10px] text-[#7c776e] block mt-0.5">High-Yield Format</span>
              </div>
              <div className="p-4 bg-[#faf8f4] rounded-2xl border border-[#e8e2d5]">
                <span className="text-[10px] text-[#7c776e] font-mono block uppercase">CLASS CAPACITY</span>
                <strong className="text-lg text-[#1d1e1c] block font-bold">12 Reformers Max</strong>
                <span className="text-[10px] text-[#7c776e] block mt-0.5">Individual Form Focus</span>
              </div>
              <div className="p-4 bg-[#faf8f4] rounded-2xl border border-[#e8e2d5]">
                <span className="text-[10px] text-[#7c776e] font-mono block uppercase">STUDIO AMENITIES</span>
                <strong className="text-lg text-[#1d1e1c] block font-bold">Rain Showers & Sauna</strong>
                <span className="text-[10px] text-[#7c776e] block mt-0.5">Organic Herbal Infusions</span>
              </div>
              <div className="p-4 bg-[#faf8f4] rounded-2xl border border-[#e8e2d5]">
                <span className="text-[10px] text-[#7c776e] font-mono block uppercase">FLEXIBILITY</span>
                <strong className="text-lg text-[#1d1e1c] block font-bold">Zero Lock-In</strong>
                <span className="text-[10px] text-[#7c776e] block mt-0.5">Monthly Rolling Credits</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#7c776e] pt-1">
              *Fictional boutique fitness studio created for interface demonstration.
            </p>
          </div>
        </section>

        {/* Interactive Schedule Section */}
        <section id="schedule" className="py-24 px-6 md:px-12 border-b border-[#e8e2d5]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#7c776e] tracking-widest uppercase block font-bold">01 / LIVE TIMETABLE</span>
                <h2 className="text-3xl md:text-5xl font-serif text-[#1d1e1c]">Today&apos;s Schedule</h2>
              </div>

              {/* Location Switcher */}
              <div className="flex bg-[#e8e2d5] p-1 rounded-full text-xs font-serif">
                {(["MARYLEBONE", "NOTTING HILL"] as const).map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setSelectedLocation(loc)}
                    className={`px-5 py-1.5 rounded-full transition-all capitalize ${
                      selectedLocation === loc ? "bg-white text-[#1d1e1c] font-bold shadow-sm" : "text-[#59554e]"
                    }`}
                  >
                    {loc === "MARYLEBONE" ? "Marylebone Studio" : "Notting Hill Studio"}
                  </button>
                ))}
              </div>
            </div>

            {/* Class Type Filter Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-serif">
              {(["ALL", "REFORMER", "STRENGTH", "SCULPT", "MOBILITY"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedClassType(t)}
                  className={`px-4 py-2 rounded-full border transition-all ${
                    selectedClassType === t
                      ? "bg-[#1d1e1c] text-white border-[#1d1e1c]"
                      : "bg-white text-[#59554e] border-[#e8e2d5] hover:border-[#1d1e1c]"
                  }`}
                >
                  {t === "ALL" ? "All Formats" : t}
                </button>
              ))}
            </div>

            {/* Classes List */}
            <div className="space-y-4">
              {filteredClasses.length === 0 ? (
                <div className="p-8 text-center bg-white rounded-2xl border border-[#e8e2d5] text-xs font-serif text-[#7c776e]">
                  No classes matching this category at the selected studio today.
                </div>
              ) : (
                filteredClasses.map((c) => (
                  <div
                    key={c.time + c.name}
                    className="p-6 bg-white rounded-2xl border border-[#e8e2d5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm hover:border-[#1d1e1c]/40 transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-6">
                      <div className="text-lg font-serif font-bold text-[#1d1e1c] w-20 shrink-0">{c.time}</div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <strong className="text-base font-serif text-[#1d1e1c]">{c.name}</strong>
                          <span className="px-2 py-0.5 bg-[#f4f0e8] text-[10px] font-mono rounded text-[#7c776e]">
                            {c.type}
                          </span>
                        </div>
                        <span className="text-xs text-[#7c776e] font-serif block">
                          Instructor: {c.instructor} · {c.duration} · Intensity: {c.intensity}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <span className="text-xs text-[#2ea56f] font-mono">
                        {c.spots} {c.spots === 1 ? "Spot" : "Spots"} Open
                      </span>
                      <button
                        onClick={() => { setBookedClass(c.name + " · " + c.time + " · " + selectedLocation); setShowWalletPass(true); }}
                        className="px-5 py-2 rounded-full bg-[#1d1e1c] text-white text-xs font-serif hover:bg-[#383a36] transition-all"
                      >
                        Reserve Spot
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Membership Tier Section */}
        <section id="memberships" className="py-24 px-6 md:px-12 bg-[#f4f0e8] border-b border-[#e8e2d5]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#7c776e] tracking-widest uppercase block font-bold">02 / MEMBERSHIPS</span>
              <h2 className="text-3xl md:text-5xl font-serif text-[#1d1e1c]">Transparent Subscriptions</h2>
              <p className="text-xs md:text-sm text-[#59554e] max-w-xl mx-auto font-serif">
                Zero sign-up fees. Pause or cancel online anytime with 14 days notice.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-serif">
              <div className="p-8 bg-white rounded-3xl border border-[#e8e2d5] space-y-6 flex flex-col justify-between shadow-sm">
                <div className="space-y-3">
                  <span className="text-xs font-mono text-[#7c776e] uppercase block font-bold">FLEXIBLE</span>
                  <h3 className="text-2xl font-serif font-bold text-[#1d1e1c]">4 Classes / Month</h3>
                  <div className="text-3xl font-serif font-bold text-[#1d1e1c]">£88 <span className="text-xs text-[#7c776e] font-sans font-normal">/ month</span></div>
                  <p className="text-xs text-[#59554e] leading-relaxed">
                    Ideal for pairing with running or home training. £22/class equivalent.
                  </p>
                </div>
                <button className="w-full py-3 rounded-full border border-[#1d1e1c] text-xs font-bold text-[#1d1e1c] hover:bg-[#faf8f4] transition-all">
                  Join 4-Class Track
                </button>
              </div>

              <div className="p-8 bg-[#1d1e1c] text-white rounded-3xl space-y-6 flex flex-col justify-between shadow-xl">
                <div className="space-y-3">
                  <span className="text-xs font-mono text-[#ddffc0] uppercase block font-bold">MOST POPULAR</span>
                  <h3 className="text-2xl font-serif font-bold">8 Classes / Month</h3>
                  <div className="text-3xl font-serif font-bold text-[#ddffc0]">£156 <span className="text-xs text-[#aeb6c6] font-sans font-normal">/ month</span></div>
                  <p className="text-xs text-[#aeb6c6] leading-relaxed">
                    2 sessions per week. Priority 7-day booking window and guest pass inclusion.
                  </p>
                </div>
                <button className="w-full py-3 rounded-full bg-white text-[#1d1e1c] text-xs font-bold hover:bg-[#eae6dd] transition-all">
                  Join 8-Class Track
                </button>
              </div>

              <div className="p-8 bg-white rounded-3xl border border-[#e8e2d5] space-y-6 flex flex-col justify-between shadow-sm">
                <div className="space-y-3">
                  <span className="text-xs font-mono text-[#7c776e] uppercase block font-bold">DEDICATED</span>
                  <h3 className="text-2xl font-serif font-bold text-[#1d1e1c]">Unlimited Studio</h3>
                  <div className="text-3xl font-serif font-bold text-[#1d1e1c]">£245 <span className="text-xs text-[#7c776e] font-sans font-normal">/ month</span></div>
                  <p className="text-xs text-[#59554e] leading-relaxed">
                    Unlimited reformer & strength classes across all London locations. Includes sauna access.
                  </p>
                </div>
                <button className="w-full py-3 rounded-full border border-[#1d1e1c] text-xs font-bold text-[#1d1e1c] hover:bg-[#faf8f4] transition-all">
                  Join Unlimited
                </button>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#7c776e] text-center">
              *Illustrative rates for concept demonstration only.
            </p>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#1d1e1c] text-white border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-serif text-[#ddffc0]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif">
              Opening or scaling a boutique studio?
            </h2>
            <p className="text-xs md:text-sm text-[#aeb6c6] leading-relaxed max-w-xl mx-auto font-serif">
              We design warm, welcoming, and mobile-first studio experiences that eliminate intimidation, streamline class booking, and build dedicated member communities.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-serif text-xs">
              <Link
                href="/#contact"
                className="px-7 py-3.5 rounded-full bg-white text-[#1d1e1c] hover:bg-[#eae6dd] transition-all flex items-center justify-center gap-2 font-bold shadow-md"
              >
                <span>Discuss a Studio Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/forme45"
                className="px-7 py-3.5 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Forme 45 Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#7a776e]">
              <Link href="/concepts/northstar" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Northstar Security
              </Link>
              <Link href="/concepts/harrington" className="text-[#ddffc0] hover:underline flex items-center gap-1">
                Next: Harrington Advisory <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Quiz Modal */}
      {isQuizOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#faf8f4] rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-[#e8e2d5] font-serif text-xs">
            <button
              onClick={() => setIsQuizOpen(false)}
              className="absolute top-4 right-4 text-[#7c776e] hover:text-[#1d1e1c] font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#7c776e] uppercase tracking-widest block font-bold">PROGRAMME FINDER</span>
              <h3 className="text-2xl font-serif font-bold text-[#1d1e1c]">Find Your Forme Track</h3>
            </div>

            {quizResult ? (
              <div className="p-6 bg-white rounded-2xl border border-[#e8e2d5] text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 mx-auto text-[#2ea56f]" />
                <span className="text-[10px] font-mono text-[#7c776e] uppercase block">RECOMMENDED TRACK</span>
                <strong className="block text-base font-serif text-[#1d1e1c]">{quizResult}</strong>
                <p className="text-xs text-[#59554e]">
                  Designed for sustainable progression without joint strain.
                </p>
                <button
                  onClick={() => setIsQuizOpen(false)}
                  className="w-full py-3 rounded-full bg-[#1d1e1c] text-white font-bold mt-2"
                >
                  View Suitable Classes
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {quizStep === 1 && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-mono text-[#7c776e] uppercase block font-bold">WHAT IS YOUR PRIMARY GOAL?</label>
                    {["Balanced Strength & Posture", "Cardio Conditioning & Sweat", "Mobility, Core & Stress Relief"].map((g) => (
                      <button
                        key={g}
                        onClick={() => setQuizGoal(g)}
                        className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                          quizGoal === g ? "bg-[#1d1e1c] text-white border-[#1d1e1c]" : "bg-white border-[#e8e2d5] text-[#59554e]"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                    <button
                      onClick={() => setQuizStep(2)}
                      className="w-full py-3 mt-4 rounded-full bg-[#1d1e1c] text-white font-bold"
                    >
                      Next Step →
                    </button>
                  </div>
                )}

                {quizStep === 2 && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-mono text-[#7c776e] uppercase block font-bold">HOW MANY DAYS PER WEEK?</label>
                    {["2 Days / Week", "3 Days / Week", "4+ Days / Week"].map((d) => (
                      <button
                        key={d}
                        onClick={() => setQuizDays(d)}
                        className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                          quizDays === d ? "bg-[#1d1e1c] text-white border-[#1d1e1c]" : "bg-white border-[#e8e2d5] text-[#59554e]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                    <button
                      onClick={handleFinishQuiz}
                      className="w-full py-3 mt-4 rounded-full bg-[#1d1e1c] text-white font-bold"
                    >
                      Generate Recommended Track
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Digital Mobile Wallet Pass Drawer */}
      {showWalletPass && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1d1e1c] text-white rounded-3xl p-8 max-w-xs w-full relative space-y-6 shadow-2xl border border-white/20 font-mono text-xs">
            <button
              onClick={() => setShowWalletPass(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white"
            >
              ✕
            </button>

            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] text-[#ddffc0] block font-bold uppercase">DIGITAL STUDIO PASS</span>
                <strong className="text-base font-serif">FORME 45</strong>
              </div>
              <span className="px-2 py-0.5 bg-white/10 text-[9px] rounded">STUDIO 8</span>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] text-white/60">MEMBER NAME</div>
              <div className="text-sm font-bold font-serif">Alexandra Wright</div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] border-t border-white/10 pt-3">
              <div>
                <span className="text-white/60 block">CREDITS LEFT</span>
                <strong className="text-white text-xs">6 of 8 Classes</strong>
              </div>
              <div>
                <span className="text-white/60 block">NEXT BOOKING</span>
                <strong className="text-white text-xs">{bookedClass || "No upcoming class"}</strong>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl flex flex-col items-center justify-center gap-2 text-black text-center">
              <QrCode className="w-24 h-24 text-black" />
              <span className="text-[9px] font-mono text-black/60">SCAN AT CHECK-IN TURNSTILE</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#171816] text-[#8e8d89] text-[11px] font-serif border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-widest block font-bold">FORME 45 STUDIOS LONDON</span>
              <span>Marylebone · Notting Hill · Shoreditch · Fictional Concept Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#ddffc0] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#5e5c57] font-mono leading-relaxed">
            <strong className="text-[#8e8d89]">Concept Disclaimer:</strong> Forme 45 is a fictional movement and Pilates studio created as a self-initiated design and engineering concept by Nanhu Interactive. All timetables, memberships, locations, and wallet passes are illustrative and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
