"use client";
/* eslint-disable react-hooks/set-state-in-effect */

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ShieldCheck, Award, HelpCircle, Loader2, ArrowRight, Check } from "lucide-react";
import { APPS_DATA } from "@/lib/apps-data";
import confetti from "canvas-confetti";
import { useForm, ValidationError } from "@formspree/react";
import { FAQJsonLd } from "@/components/json-ld";

function AcquireForm() {
  const searchParams = useSearchParams();
  const initialApp = searchParams.get("app") || "";
  const rawRequest = searchParams.get("request") || "";
  let initialRequest = "";
  const reqLower = rawRequest.toLowerCase();
  if (reqLower === "testflight" || reqLower === "testflight access") {
    initialRequest = "testflight";
  } else if (reqLower === "demo" || reqLower === "product demo") {
    initialRequest = "demo";
  } else if (reqLower === "buyerpack" || reqLower === "buyer pack" || reqLower === "buyer_pack") {
    initialRequest = "buyerpack";
  } else if (reqLower === "audit" || reqLower === "source-code audit" || reqLower === "code audit") {
    initialRequest = "audit";
  } else if (reqLower === "purchase" || reqLower === "ready to purchase") {
    initialRequest = "purchase";
  }

  const [selectedApp, setSelectedApp] = useState(initialApp);
  const [requestType, setRequestType] = useState(initialRequest);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [state, handleSubmit] = useForm("mpqgeyqb");

  useEffect(() => {
    if (initialApp) {
      setSelectedApp(initialApp);
    }
  }, [initialApp]);

  useEffect(() => {
    if (initialRequest) {
      setRequestType(initialRequest);
    }
  }, [initialRequest]);

  useEffect(() => {
    if (state.succeeded) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#10b981", "#0f172a", "#64748b"],
      });
      setName("");
      setEmail("");
      setSelectedApp("");
      setRequestType("");
      setNotes("");
    }
  }, [state.succeeded]);

  return (
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
      {/* Left Side: Information & Trust */}
      <div className="md:col-span-5 space-y-7 text-left">
        <div className="space-y-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 font-semibold block">
            Acquisitions Desk
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-sans leading-[1.15]">
            Codebase Acquisitions & Transfer
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Request TestFlight demo access, architecture documentation, or coordinate direct ownership transfer. We respond within 12 hours.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 shadow-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-slate-900 font-sans">Escrow.com Protection</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Standard software assignment agreements with an inspection window before funds release.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 shadow-xs">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-slate-900 font-sans">Direct Developer Handover</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Direct transfer with founder Nitin Kumar. Includes 30 days of technical support.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 shadow-xs">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-slate-500" />
              <h3 className="text-xs font-bold text-slate-900 font-sans">Zero-Friction Due Diligence</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              TestFlight builds and product demos require no NDA. Mutual digital NDA required for repository audits.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side: Clean Form */}
      <div className="md:col-span-7">
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          {state.succeeded ? (
            <div className="py-12 text-center space-y-5">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold text-slate-900 font-sans">Inquiry Received</h2>
                <p className="text-slate-600 text-xs max-w-md mx-auto leading-relaxed">
                  Thank you. We have received your inquiry. Nitin Kumar will contact you directly via email within 12 hours.
                </p>
              </div>
              <button
                onClick={() => window.location.reload()}
                className="text-xs text-emerald-600 font-semibold hover:underline cursor-pointer pt-2 inline-block"
              >
                Submit another inquiry →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-900 font-sans">Inquire About an App</h2>
                <p className="text-xs text-slate-500">
                  Select an asset to request TestFlight access, source audit, or acquisition details.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-[10px]" />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-[10px]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
                    Target Application
                  </label>
                  <select
                    value={selectedApp}
                    required
                    name="selectedApp"
                    onChange={(e) => setSelectedApp(e.target.value)}
                    className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
                  >
                    <option value="">Select an app...</option>
                    {APPS_DATA.map((app) => (
                      <option key={app.slug} value={app.slug}>
                        {app.name}
                      </option>
                    ))}
                  </select>
                  <ValidationError prefix="Target Application" field="selectedApp" errors={state.errors} className="text-red-500 text-[10px]" />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
                    Request Type
                  </label>
                  <select
                    value={requestType}
                    required
                    name="requestType"
                    onChange={(e) => setRequestType(e.target.value)}
                    className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
                  >
                    <option value="">Select request type...</option>
                    <option value="testflight">TestFlight Access</option>
                    <option value="demo">Product Demo</option>
                    <option value="buyerpack">Technical Documentation</option>
                    <option value="audit">Source-Code Audit</option>
                    <option value="purchase">Ready to Acquire</option>
                  </select>
                  <ValidationError prefix="Request Type" field="requestType" errors={state.errors} className="text-red-500 text-[10px]" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
                  Message / Details (Optional)
                </label>
                <textarea
                  rows={3}
                  name="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Questions about the tech stack, timeline, or asset inclusions..."
                  className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors resize-none"
                />
                <ValidationError prefix="Message" field="notes" errors={state.errors} className="text-red-500 text-[10px]" />
              </div>

              <button
                type="submit"
                disabled={state.submitting || !name || !email || !selectedApp || !requestType}
                className="w-full py-3 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                {state.submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const faqs = [
  {
    q: "Can I rebrand the application?",
    a: "Yes. Once the codebase handover is complete, you own 100% of the intellectual property. You can rename the app, update icons, change color systems, and publish under your own organization.",
  },
  {
    q: "Is the App Store Connect listing transferred?",
    a: "For live apps (such as Fit60 and QR Maker), direct App Store Connect organization transfer is included. Ratings and reviews remain intact according to standard Apple transfer procedures.",
  },
  {
    q: "How does the handover process work?",
    a: "Handovers begin within 24 hours of agreement signing and escrow deposit. GitHub repositories are transferred directly, and App Store Connect transfers are initiated in-dashboard.",
  },
  {
    q: "Can I inspect the source code before purchase?",
    a: "Yes. After signing a standard digital mutual NDA, we grant read-only access to the private repository and add your Apple ID to active TestFlight builds.",
  },
  {
    q: "How does Escrow.com protection work?",
    a: "All transactions are secured through Escrow.com. Funds remain in escrow until you verify the repository, builds, and account transfers during a dedicated inspection window.",
  },
  {
    q: "What is included after purchase?",
    a: "You receive the full Xcode repository, Figma UI/UX source files, TestFlight channels, metadata documents, and 30 days of direct technical support from Nitin Kumar.",
  },
];

function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqSchemaData = faqs.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  }));

  return (
    <div className="border-t border-slate-200 mt-16 pt-16 max-w-4xl mx-auto w-full text-left px-6 space-y-8">
      <FAQJsonLd mainEntity={faqSchemaData} />
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 font-semibold block">
          Frequently Asked Questions
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">
          Buyer & Due Diligence FAQs
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 transition-colors shadow-xs"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between text-left text-sm font-semibold text-slate-900 hover:text-emerald-700 focus:outline-none transition-colors cursor-pointer"
              >
                <span className="font-sans">{faq.q}</span>
                <span className={`text-slate-400 text-lg transition-transform ${isOpen ? "rotate-45 text-emerald-600" : ""}`}>
                  +
                </span>
              </button>
              {isOpen && (
                <p className="mt-2.5 text-xs text-slate-600 leading-relaxed font-sans pt-1 border-t border-slate-200">
                  {faq.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AcquisitionsPage() {
  return (
    <div className="min-h-screen pt-8 pb-20">
      <Suspense
        fallback={
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-2 text-muted-foreground text-xs font-mono">
            <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
            Loading acquisition portal...
          </div>
        }
      >
        <div className="space-y-12">
          <AcquireForm />
          <FAQSection />
        </div>
      </Suspense>
    </div>
  );
}
