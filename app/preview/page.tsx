import Link from "next/link";
import Image from "next/image";
import { 
  Sparkles, 
  ArrowRight, 
  ExternalLink, 
  Zap, 
  ShieldCheck, 
  Layers, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Laptop
} from "lucide-react";
import ClientSlugForm from "./ClientSlugForm";
import FounderVoiceNote from "@/components/studio/FounderVoiceNote";

export const metadata = {
  title: "Client Preview & Staging Hub | Nanhu Interactive",
  description: "Private staging environment and early interactive prototypes for upcoming Nanhu Interactive client sprints.",
};

const SAMPLE_DEMOS = [
  {
    slug: "saas-rebuild",
    title: "Next.js B2B SaaS Overhaul",
    sector: "Enterprise Software",
    timeline: "48-Hour Sprint",
    score: "99/100 Lighthouse",
    description: "High-converting hero architecture, interactive product feature tour, and sub-second page transitions.",
    tags: ["React 19", "Turbopack", "Micro-Interactions"],
  },
  {
    slug: "fintech-flow",
    title: "Fintech Dashboard & Pricing",
    sector: "Financial Tech",
    timeline: "72-Hour Build",
    score: "Zero Layout Shift",
    description: "Dynamic multi-tier currency pricing switcher, interactive fee slider, and accessible dark-mode UI.",
    tags: ["Real-time Math", "Tailwind CSS", "High-Contrast"],
  },
  {
    slug: "studio-portfolio",
    title: "Independent Studio Concept",
    sector: "Creative Services",
    timeline: "Sprint Concept",
    score: "100% Performance",
    description: "Fluid editorial typography, interactive room configurator, and documented design system.",
    tags: ["Custom Shaders", "Motion", "Clean Source"],
  },
  {
    slug: "speed-audit",
    title: "Speed Sprint & Core Web Vitals",
    sector: "Conversion Optimization",
    timeline: "48-Hour Sprint",
    score: "< 0.4s LCP",
    description: "Hydration bottleneck elimination, responsive image pipeline, and edge-cached static distribution.",
    tags: ["Web Vitals", "Edge CDN", "Bundle Reduction"],
  },
];

export default function PreviewHubPage() {
  return (
    <div className="min-h-screen bg-[#f7f8f4] text-[#20241f] selection:bg-[#729b22] selection:text-white">
      {/* Top Banner */}
      <div className="border-b border-[#20241f15] bg-[#20241f] text-[#f7f8f4] py-2 px-4 text-xs font-mono text-center">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#729b22] animate-pulse"></span>
          <span>NANHU STAGING ENVIRONMENT · PREVIEW.NANHUINTERACTIVE.DEV</span>
        </span>
      </div>

      {/* Navigation Header */}
      <header className="border-b border-[#20241f12] bg-[#fbfcf9]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-bold text-xl tracking-tight text-[#20241f] flex items-center gap-2">
              <span>nanhu</span>
              <span className="text-[10px] font-mono uppercase bg-[#20241f]/10 px-2 py-0.5 rounded text-[#20241f]">
                Preview Hub
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a 
              href="https://nanhuinteractive.dev/portfolio" 
              className="text-[#63685f] hover:text-[#20241f] transition-colors hidden sm:inline"
            >
              Main Portfolio (20 Apps)
            </a>
            <a
              href="https://wa.me/19176958977?text=Hi%20Nitin!%20I%20am%20exploring%20the%20preview%20staging%20hub%20and%20wanted%20to%20ask%20about%20a%20concept."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#20241f] text-white px-3.5 py-1.5 font-medium hover:bg-[#3c4730] transition-all"
            >
              <span>Send a WhatsApp note</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#5d8315] bg-[#729b22]/15 px-3 py-1 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CONFIDENTIAL CLIENT STAGING & COLD SPRINT DEMOS</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-medium tracking-tight text-[#20241f] leading-[1.08] mb-6">
            Real code.<br />
            <em>Before</em> the contract.
          </h1>

          <p className="text-lg text-[#555a51] leading-relaxed mb-8">
            This is the dedicated staging environment for upcoming client projects and early cold outreach concepts. 
            We build live, tangible Next.js prototypes so you can touch, test, and experience your future product before committing.
          </p>

          {/* Client Slug Quick Jump Form */}
          <ClientSlugForm />
        </div>

        {/* Live Staging Demos Grid */}
        <section className="mt-16 pt-12 border-t border-[#20241f15]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#63685f] uppercase block mb-1">
                Active Prototypes
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#20241f]">
                Featured Client Staging Demos
              </h2>
            </div>
            <p className="text-xs font-mono text-[#63685f]">
              Click any demo to test the live preview environment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SAMPLE_DEMOS.map((demo) => (
              <Link
                key={demo.slug}
                href={`/preview/${demo.slug}`}
                className="group relative flex flex-col justify-between rounded-3xl border border-[#20241f15] bg-[#fbfcf9] p-6 sm:p-8 transition-all duration-300 hover:border-[#729b22] hover:shadow-lg hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono text-[#5d8315] bg-[#729b22]/15 px-2.5 py-0.5 rounded-full font-medium">
                      {demo.timeline}
                    </span>
                    <span className="text-xs font-mono text-[#63685f] flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-[#729b22]" />
                      {demo.score}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium text-[#20241f] group-hover:text-[#5d8315] transition-colors mb-2">
                    {demo.title}
                  </h3>
                  <p className="text-sm text-[#63685f] leading-relaxed mb-6">
                    {demo.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {demo.tags.map((tag) => (
                      <span key={tag} className="text-[11px] font-mono text-[#444a40] bg-[#20241f]/5 px-2.5 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#20241f10] text-xs font-medium text-[#20241f]">
                    <span className="flex items-center gap-1.5 group-hover:text-[#5d8315] transition-colors">
                      <span>Launch live prototype</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="font-mono text-[11px] text-[#63685f]">
                      /preview/{demo.slug}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Founder Voice Note Section */}
        <section className="mt-16 pt-12 border-t border-[#20241f15]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-1">
              <span className="text-xs font-mono text-[#5d8315] uppercase tracking-wider block mb-2">
                Personal Engineering
              </span>
              <h3 className="text-2xl font-medium text-[#20241f] mb-3">
                Direct with Nitin.
              </h3>
              <p className="text-sm text-[#63685f] leading-relaxed">
                Every preview here is built directly by me. No project managers, no outsourced junior benches. 
                Listen to the voice memo to understand how we collaborate on 48-hour sprints.
              </p>
            </div>
            <div className="lg:col-span-2">
              <FounderVoiceNote />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#20241f15] bg-[#fbfcf9] py-8 text-xs text-[#63685f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-medium text-[#20241f]">Nanhu Interactive · Client Staging Hub</p>
            <p className="mt-1">Dedicated to US and EU startups, software teams, and agency overflow.</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://nanhuinteractive.dev" className="hover:text-[#20241f] underline underline-offset-4">
              nanhuinteractive.dev
            </a>
            <a href="https://nanhuinteractive.dev/contact" className="hover:text-[#20241f] underline underline-offset-4">
              Claim a sprint spot
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
