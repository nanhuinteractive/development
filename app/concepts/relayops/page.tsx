"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, Bot, Check, CheckCircle2, ChevronRight, Clock, Cpu, Database, Layers, Play, Settings, Sparkles, Workflow, Zap } from "lucide-react";

export default function RelayOpsPage() {
  // Workflow builder simulation state
  const [activeTrigger, setActiveTrigger] = useState<"lead" | "invoice" | "ticket">("lead");
  const [aiDecision, setAiDecision] = useState(true);

  // ROI Calculator state
  const [teamSize, setTeamSize] = useState(25);
  const [hoursPerWeek, setHoursPerWeek] = useState(8);

  // Demo modal state
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const workflows = {
    lead: {
      trigger: "New Enterprise Inbound Lead",
      source: "HubSpot / Webhook",
      aiStep: "AI scores lead intent & aggregates firmographic company characteristics (Simulated)",
      action: "Assign to AE in Slack + generate personalized executive briefing doc",
      savings: "4.5 hours / lead cycle",
    },
    invoice: {
      trigger: "Vendor Invoice PDF Received",
      source: "finance@relayops.com",
      aiStep: "AI matches PO number, verifies line-item tax compliance, detects duplicate billing",
      action: "Auto-approve & route to NetSuite for batch ACH release",
      savings: "12 hours / week",
    },
    ticket: {
      trigger: "Priority P1 Support Ticket Created",
      source: "Zendesk / Jira Service",
      aiStep: "AI summarizes customer error logs and clusters known engineering incidents",
      action: "Page on-call squad lead in Opsgenie with drafted root-cause summary",
      savings: "18m MTTR reduction",
    },
  };

  const currentWf = workflows[activeTrigger];

  // Estimated ROI formula
  const estimatedAnnualSavings = Math.round(teamSize * hoursPerWeek * 50 * 65); // $65/hr fully burdened rate

  return (
    <div className="n-demo-page min-h-screen bg-[#faf9f6] text-[#181d27] font-sans antialiased selection:bg-[#3b82f6]/20 selection:text-[#181d27]">
      <ConceptBanner conceptName="RelayOps" industry="AI Operations & Workflow Automation SaaS" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#faf9f6]/95 backdrop-blur-md border-b border-[#e9e7e1] pt-4 pb-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#3b82f6] to-[#60a5fa] flex items-center justify-center text-white font-bold text-sm shadow-md shadow-[#3b82f6]/20">
              <Workflow className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-base text-[#181d27] block leading-none">RelayOps</span>
              <span className="text-[9px] font-mono tracking-wider text-[#3b82f6] uppercase block font-semibold">Autonomous Operations</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-[#535862]">
            <a href="#workflows" className="hover:text-[#181d27] transition-colors">WORKFLOW ENGINE</a>
            
            <a href="#roi" className="hover:text-[#181d27] transition-colors">ROI CALCULATOR</a>
            
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDemoOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#181d27] text-white text-xs font-semibold hover:bg-[#333b49] transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>Book a Demo</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#60a5fa]" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-20 px-6 md:px-12 bg-white border-b border-[#e9e7e1]">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eff6ff] border border-[#dbeafe] text-xs font-semibold text-[#2563eb]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SELF-INITIATED CONCEPT · AI OPERATIONS SAAS</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] text-[#181d27]">
              Put routine work on <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] bg-clip-text text-transparent">
                autopilot.
              </span>
            </h1>

            <p className="text-base md:text-lg text-[#535862] max-w-2xl mx-auto leading-relaxed">
              Connect your teams, data silos, approvals, and AI agents into reliable autonomous workflows. Eliminate manual copy-paste bottlenecks without writing complex backend glue code.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 text-xs font-semibold">
              <button
                onClick={() => setIsDemoOpen(true)}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#2563eb]/20"
              >
                <span>Book a Guided 15-Min Demo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href="#workflows"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#faf9f6] border border-[#d5d7da] text-[#414651] hover:bg-[#f2efe9] transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Live Automation Engine</span>
              </a>
            </div>

            {/* Quick Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-[#e9e7e1] text-left text-xs font-mono">
              <div className="p-4 bg-[#faf9f6] rounded-xl border border-[#e9e7e1]">
                <span className="text-[10px] text-[#717680] block uppercase">EXECUTION SPEED</span>
                <strong className="text-xl text-[#181d27] block font-bold">&lt;180ms</strong>
                <span className="text-[10px] text-[#10b981] block mt-0.5">● Sub-second Event Pipeline</span>
              </div>
              <div className="p-4 bg-[#faf9f6] rounded-xl border border-[#e9e7e1]">
                <span className="text-[10px] text-[#717680] block uppercase">NATIVE APIS</span>
                <strong className="text-xl text-[#181d27] block font-bold">140+ Apps</strong>
                <span className="text-[10px] text-[#717680] block mt-0.5">Two-way Webhooks</span>
              </div>
              <div className="p-4 bg-[#faf9f6] rounded-xl border border-[#e9e7e1]">
                <span className="text-[10px] text-[#717680] block uppercase">HUMAN-IN-LOOP</span>
                <strong className="text-xl text-[#181d27] block font-bold">1-Click Slack</strong>
                <span className="text-[10px] text-[#2563eb] block mt-0.5">Interactive Approvals</span>
              </div>
              <div className="p-4 bg-[#faf9f6] rounded-xl border border-[#e9e7e1]">
                <span className="text-[10px] text-[#717680] block uppercase">SECURITY POSTURE</span>
                <strong className="text-xl text-[#181d27] block font-bold">SOC 2 Ready</strong>
                <span className="text-[10px] text-[#10b981] block mt-0.5">Audit-Log Immutability</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#717680] pt-1">
              *Fictional AI operations SaaS product interface. All figures and performance metrics are illustrative simulations.
            </p>
          </div>
        </section>

        {/* Interactive Workflow Builder Demo */}
        <section id="workflows" className="py-24 px-6 md:px-12 bg-[#faf9f6] border-b border-[#e9e7e1]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#2563eb] tracking-widest uppercase block font-bold">01 / AUTONOMOUS WORKFLOW CANVAS</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#181d27]">Visual Automation Engine</h2>
              <p className="text-xs md:text-sm text-[#535862] max-w-xl mx-auto">
                Select a business trigger to simulate how RelayOps coordinates multi-step data enrichment, AI classification, and team approval routing.
              </p>
            </div>

            {/* Workflow Trigger Tabs */}
            <div className="flex justify-center">
              <div className="inline-flex p-1.5 rounded-2xl bg-white border border-[#d5d7da] text-xs font-semibold shadow-sm">
                {(["lead", "invoice", "ticket"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTrigger(t)}
                    className={`px-5 py-2.5 rounded-xl transition-all capitalize ${
                      activeTrigger === t
                        ? "bg-[#2563eb] text-white shadow-sm"
                        : "text-[#535862] hover:text-[#181d27]"
                    }`}
                  >
                    {t === "lead" ? "Revenue Inbound" : t === "invoice" ? "Finance Invoice" : "Customer Support P1"}
                  </button>
                ))}
              </div>
            </div>

            {/* Workflow Node Graph */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#d5d7da] shadow-sm space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                {/* Node 1: Trigger */}
                <div className="p-6 bg-[#faf9f6] rounded-2xl border border-[#e9e7e1] space-y-3 relative">
                  <span className="px-2.5 py-1 rounded bg-[#eff6ff] text-[#2563eb] text-[10px] font-mono font-bold uppercase">
                    STEP 01: TRIGGER
                  </span>
                  <strong className="text-sm text-[#181d27] block font-bold">{currentWf.trigger}</strong>
                  <span className="text-xs text-[#717680] block font-mono">Source: {currentWf.source}</span>
                </div>

                {/* Node 2: AI Reasoning */}
                <div className="p-6 bg-[#eff6ff] rounded-2xl border border-[#bfdbfe] space-y-3 relative shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-[#2563eb] text-white text-[10px] font-mono font-bold uppercase">
                      STEP 02: AI INFERENCE
                    </span>
                    <Bot className="w-4 h-4 text-[#2563eb]" />
                  </div>
                  <strong className="text-xs text-[#181d27] block leading-relaxed">{currentWf.aiStep}</strong>
                  <span className="text-[10px] text-[#2563eb] block font-mono font-semibold">Deterministic Policy Engine</span>
                </div>

                {/* Node 3: Automated Action */}
                <div className="p-6 bg-[#f0fdf4] rounded-2xl border border-[#bbf7d0] space-y-3 relative">
                  <span className="px-2.5 py-1 rounded bg-[#10b981] text-white text-[10px] font-mono font-bold uppercase">
                    STEP 03: OUTCOME
                  </span>
                  <strong className="text-xs text-[#181d27] block leading-relaxed">{currentWf.action}</strong>
                  <span className="text-[10px] text-[#15803d] block font-mono font-semibold">⚡ {currentWf.savings}</span>
                </div>
              </div>

              {/* Execution Feedback Strip */}
              <div className="p-4 bg-[#faf9f6] rounded-xl border border-[#e9e7e1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
                <div className="flex items-center gap-2 text-[#10b981]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Workflow verified: 0 human intervention required</span>
                </div>
                <button
                  onClick={() => setIsDemoOpen(true)}
                  className="text-[#2563eb] font-bold hover:underline flex items-center gap-1"
                >
                  Test This Workflow in Sandbox →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic ROI Calculator */}
        <section id="roi" className="py-24 px-6 md:px-12 bg-white border-b border-[#e9e7e1]">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#2563eb] tracking-widest uppercase block font-bold">02 / BUSINESS IMPACT</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#181d27]">Quantify Your Operations ROI</h2>
              <p className="text-xs md:text-sm text-[#535862] max-w-xl mx-auto">
                Estimate how much manual team overhead your company can eliminate by deploying autonomous approval workflows.
              </p>
            </div>

            <div className="p-8 md:p-12 bg-[#faf9f6] rounded-3xl border border-[#d5d7da] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-6 text-xs">
                <div className="space-y-2">
                  <div className="flex justify-between font-semibold">
                    <label className="text-[#414651]">Knowledge Workers on Team:</label>
                    <span className="font-mono font-bold text-[#2563eb] text-sm">{teamSize} People</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="200"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-[#2563eb]"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between font-semibold">
                    <label className="text-[#414651]">Manual Admin Hours / Person / Week:</label>
                    <span className="font-mono font-bold text-[#2563eb] text-sm">{hoursPerWeek} Hours</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="20"
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="w-full accent-[#2563eb]"
                  />
                </div>

                <p className="text-[11px] text-[#717680] leading-relaxed">
                  *Calculation assumes standard \$65/hr fully burdened knowledge-worker rate across 50 annual business weeks.
                </p>
              </div>

              <div className="md:col-span-5 p-6 bg-white rounded-2xl border border-[#d5d7da] space-y-4 text-center shadow-sm">
                <span className="text-[10px] font-mono text-[#717680] uppercase block">ESTIMATED ANNUAL SAVINGS</span>
                <div className="text-3xl sm:text-4xl font-bold font-mono text-[#181d27]">
                  ${estimatedAnnualSavings.toLocaleString()}
                </div>
                <span className="text-xs text-[#10b981] font-semibold block">
                  ~{(teamSize * hoursPerWeek * 50).toLocaleString()} Hours Reclaimed / Year
                </span>
                <button
                  onClick={() => setIsDemoOpen(true)}
                  className="w-full py-3 rounded-xl bg-[#2563eb] text-white font-bold text-xs hover:bg-[#1d4ed8] transition-all shadow-md"
                >
                  Claim Your ROI in Demo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#181d27] text-white border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#60a5fa]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Automating operations for your growing team?
            </h2>
            <p className="text-xs md:text-sm text-[#aeb6c6] leading-relaxed max-w-xl mx-auto">
              We design and engineer high-credibility, conversion-optimized platforms for B2B SaaS and AI orchestration tools that make complex capabilities immediately understandable.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 text-xs font-semibold">
              <Link
                href="/#contact"
                className="px-7 py-3.5 rounded-xl bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss an Operations Platform</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/relayops"
                className="px-7 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>Read RelayOps Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#8b95a8]">
              <Link href="/concepts/strata" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Strata Engine
              </Link>
              <Link href="/concepts/northline" className="text-[#60a5fa] hover:underline flex items-center gap-1">
                Next: Northline Logistics <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Demo Modal */}
      {isDemoOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl border border-[#d5d7da] text-xs">
            <button
              onClick={() => {
                setIsDemoOpen(false);
                setDemoSubmitted(false);
              }}
              className="absolute top-4 right-4 text-[#717680] hover:text-[#181d27] font-mono text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#2563eb] uppercase font-bold tracking-wider">GUIDED WALKTHROUGH</span>
              <h3 className="text-2xl font-bold text-[#181d27]">Book 15-Min RelayOps Demo</h3>
            </div>

            {demoSubmitted ? (
              <div className="p-6 bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl text-center space-y-3 text-[#15803d]">
                <CheckCircle2 className="w-8 h-8 mx-auto" />
                <strong className="block text-sm text-[#181d27]">Demo Sandbox Reserved</strong>
                <p className="text-[#535862] text-[11px]">
                  Calendar confirmation sent for your team. You will be paired with a Solutions Architect.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setDemoSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-semibold text-[#414651] uppercase block">WORK EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#d5d7da] bg-[#faf9f6] text-[#181d27] focus:outline-none focus:border-[#2563eb]"
                  />
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-semibold text-[#414651] uppercase block">PRIMARY USE CASE</label>
                  <select className="w-full px-3.5 py-2.5 rounded-xl border border-[#d5d7da] bg-[#faf9f6] text-[#181d27] focus:outline-none">
                    <option>Sales & RevOps Automation</option>
                    <option>Finance & Invoice Reconciliation</option>
                    <option>Customer Support & Escalation Routing</option>
                    <option>HR & Employee Onboarding Workflows</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#2563eb] text-white font-bold hover:bg-[#1d4ed8] transition-all shadow-md"
                >
                  Schedule Live Interactive Demo (Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#0e121b] text-[#8b95a8] text-[11px] font-mono border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-wider block font-bold font-sans">RELAYOPS CLOUD INC.</span>
              <span>Fictional AI Operations Platform · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#60a5fa] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#555e6c] leading-relaxed">
            <strong className="text-[#8b95a8]">Concept Disclaimer:</strong> RelayOps is a fictional B2B SaaS company created as a self-initiated design and engineering concept by Nanhu Interactive. All workflow nodes, integration capabilities, ROI calculations, and product data are simulated and for demonstration purposes only. Integration names and logos, where shown, are used only to illustrate a hypothetical workflow and do not imply affiliation or official partnership.
          </div>
        </div>
      </footer>
    </div>
  );
}
