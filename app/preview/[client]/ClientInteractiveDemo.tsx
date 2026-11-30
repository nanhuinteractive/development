"use client";

import { useState } from "react";
import { 
  Sparkles, 
  Zap, 
  Gauge, 
  Sliders, 
  Code2, 
  Eye, 
  Check, 
  ArrowRight,
  TrendingUp,
  Cpu,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

interface Props {
  clientName: string;
}

export default function ClientInteractiveDemo({ clientName }: Props) {
  const [activeTab, setActiveTab] = useState<"hero" | "pricing" | "speed">("hero");
  const [accentColor, setAccentColor] = useState<"#a4d632" | "#5f72ff" | "#ff9f43">("#a4d632");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [userCount, setUserCount] = useState<number>(25);
  const [showCode, setShowCode] = useState<boolean>(false);

  // Dynamic pricing calculation
  const basePrice = billingCycle === "annual" ? 19 : 24;
  const totalPrice = userCount * basePrice;

  return (
    <div className="rounded-3xl border border-white/10 bg-[#161b17] overflow-hidden shadow-2xl">
      {/* Top Demo Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1c231e] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("hero")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
              activeTab === "hero"
                ? "bg-[#729b22] text-[#0e120f] shadow-sm font-semibold"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            1. Hero Prototype
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("pricing")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
              activeTab === "pricing"
                ? "bg-[#729b22] text-[#0e120f] shadow-sm font-semibold"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            2. Interactive Pricing
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("speed")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
              activeTab === "speed"
                ? "bg-[#729b22] text-[#0e120f] shadow-sm font-semibold"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            3. Speed Benchmark
          </button>
        </div>

        {/* Customization controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-neutral-400 hidden sm:inline">Theme Accent:</span>
            <div className="flex items-center gap-1">
              {[
                { color: "#a4d632", label: "Lime" },
                { color: "#5f72ff", label: "Electric Blue" },
                { color: "#ff9f43", label: "Warm Gold" },
              ].map(({ color, label }) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setAccentColor(color as any)}
                  className={`h-4 w-4 rounded-full transition-transform ${
                    accentColor === color ? "scale-125 ring-2 ring-white" : "opacity-60 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: color }}
                  title={label}
                />
              ))}
            </div>
          </div>

          <div className="h-4 w-px bg-white/20 hidden sm:block"></div>

          <button
            type="button"
            onClick={() => setShowCode(!showCode)}
            className="flex items-center gap-1 text-[11px] font-mono text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded transition-colors"
          >
            <Code2 className="w-3 h-3" />
            <span>{showCode ? "Hide Code" : "Inspect Code"}</span>
          </button>
        </div>
      </div>

      {/* Code Inspector Drawer */}
      {showCode && (
        <div className="border-b border-white/10 bg-[#0b0e0c] p-4 text-xs font-mono text-neutral-300 overflow-x-auto">
          <div className="text-[11px] text-neutral-400 mb-2">
            // High-performance React 19 server-side ready component for {clientName}
          </div>
          <pre className="text-[11px] leading-relaxed text-[#cbed72]">
{`export default function ${clientName.replace(/\\s+/g, "")}Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16">
      <h1 className="text-6xl font-medium tracking-tight">
        Next-generation workflows for ${clientName}.
      </h1>
      <p className="mt-4 text-lg text-neutral-400 max-w-xl">
        Built with sub-second page transitions, full source ownership, and Lighthouse 100/100 metrics.
      </p>
    </section>
  );
}`}
          </pre>
        </div>
      )}

      {/* Main Interactive Canvas Area */}
      <div className="p-6 sm:p-10 min-h-[420px] flex items-center justify-center">
        {activeTab === "hero" && (
          <div className="w-full max-w-3xl text-center py-6 animate-in fade-in duration-300">
            <div 
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-mono mb-6"
              style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Redesigned for conversion &amp; speed</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white leading-tight mb-4">
              Modern digital presence for{" "}
              <span style={{ color: accentColor }}>{clientName}</span>.
            </h2>

            <p className="text-base text-neutral-300 max-w-xl mx-auto mb-8 leading-relaxed">
              Replacing bloated templates with a bespoke, ultra-fast Next.js architecture. 
              Zero layout shift, instant page loads, and intuitive UX that converts visitors into customers.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                className="h-11 px-6 rounded-full font-medium text-xs flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-lg"
                style={{ backgroundColor: accentColor, color: "#0e120f" }}
              >
                <span>Explore Feature Suite</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                className="h-11 px-6 rounded-full border border-white/20 text-white text-xs font-medium hover:bg-white/10 transition-colors"
              >
                Schedule Interactive Demo
              </button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 pt-8 border-t border-white/10 text-left">
              <div>
                <span className="text-2xl font-mono font-medium text-white">0.28s</span>
                <p className="text-[11px] font-mono text-neutral-400 mt-1">Average Page Load</p>
              </div>
              <div>
                <span className="text-2xl font-mono font-medium text-white">48h</span>
                <p className="text-[11px] font-mono text-neutral-400 mt-1">Sprint Handover</p>
              </div>
              <div>
                <span className="text-2xl font-mono font-medium" style={{ color: accentColor }}>
                  100%
                </span>
                <p className="text-[11px] font-mono text-neutral-400 mt-1">Source Ownership</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "pricing" && (
          <div className="w-full max-w-2xl py-4 animate-in fade-in duration-300">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-medium text-white mb-2">
                Interactive Pricing Calculator
              </h3>
              <p className="text-xs text-neutral-400">
                Test the dynamic interactive state of this prospective component for {clientName}.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0e120f] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono text-neutral-400">Team Size:</span>
                  <div className="text-2xl font-mono font-medium text-white">
                    {userCount} <span className="text-xs text-neutral-400">seats</span>
                  </div>
                </div>

                <div className="inline-flex rounded-full bg-white/10 p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setBillingCycle("monthly")}
                    className={`px-3 py-1 rounded-full font-mono transition-all ${
                      billingCycle === "monthly" ? "bg-white text-black font-medium" : "text-neutral-400"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle("annual")}
                    className={`px-3 py-1 rounded-full font-mono transition-all ${
                      billingCycle === "annual" ? "bg-[#729b22] text-black font-semibold" : "text-neutral-400"
                    }`}
                  >
                    Annual (-20%)
                  </button>
                </div>
              </div>

              {/* Range Slider */}
              <div className="mb-8">
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={userCount}
                  onChange={(e) => setUserCount(Number(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#729b22]"
                />
                <div className="flex justify-between text-[10px] font-mono text-neutral-400 mt-2">
                  <span>5 seats</span>
                  <span>50 seats</span>
                  <span>100 seats</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono text-neutral-400">Estimated Total Investment:</span>
                  <div className="text-3xl font-mono font-bold text-white mt-1">
                    ${totalPrice}
                    <span className="text-xs text-neutral-400 font-normal"> / month</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="h-10 px-5 rounded-full text-xs font-semibold transition-all hover:scale-105"
                  style={{ backgroundColor: accentColor, color: "#0e120f" }}
                >
                  Start Plan
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "speed" && (
          <div className="w-full max-w-2xl py-4 animate-in fade-in duration-300">
            <div className="text-center mb-8">
              <span className="text-xs font-mono text-[#a4d632] uppercase tracking-wider block mb-1">
                Core Web Vitals Guarantee
              </span>
              <h3 className="text-2xl font-medium text-white mb-2">
                Engineered for 100/100 Lighthouse
              </h3>
              <p className="text-xs text-neutral-400">
                Speed isn't just a number — it directly determines Google rankings and ad conversions.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { label: "Performance", score: "100" },
                { label: "Accessibility", score: "100" },
                { label: "Best Practices", score: "100" },
                { label: "SEO Score", score: "100" },
              ].map(({ label, score }) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-[#0e120f] p-4 text-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#729b22] text-[#a4d632] font-mono text-lg font-bold mb-2">
                    {score}
                  </div>
                  <span className="text-[11px] font-mono text-neutral-300 block">{label}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0e120f] p-5 space-y-2.5 text-xs text-neutral-300">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#a4d632]" />
                  <span>First Contentful Paint (FCP)</span>
                </span>
                <span className="font-mono text-[#a4d632]">0.3s (Fast)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#a4d632]" />
                  <span>Largest Contentful Paint (LCP)</span>
                </span>
                <span className="font-mono text-[#a4d632]">0.5s (Fast)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#a4d632]" />
                  <span>Cumulative Layout Shift (CLS)</span>
                </span>
                <span className="font-mono text-[#a4d632]">0.00 (Zero Shift)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
