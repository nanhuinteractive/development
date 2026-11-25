import Link from "next/link";
import { ArrowRight, ArrowUpRight, Database, HeartPulse, ShoppingBag, Truck } from "lucide-react";

export default function FeaturedConcepts() {
  const topConcepts = [
    {
      id: "northline",
      industry: "LOGISTICS REDESIGN",
      title: "Northline Logistics",
      desc: "A full Before vs After redesign study transforming a legacy freight carrier into a modern trade corridor flagship.",
      icon: Truck,
      color: "#f59e0b",
      demoUrl: "/concepts/northline",
      caseStudyUrl: "/case-studies/northline",
      metric: "100/100 Mobile Perf",
    },
    {
      id: "meridian",
      industry: "HEALTHCARE / DIAGNOSTICS",
      title: "Meridian Health",
      desc: "A calm, high-trust private healthcare experience prioritizing diagnostic panel clarity and patient booking.",
      icon: HeartPulse,
      color: "#0f766e",
      demoUrl: "/concepts/meridian",
      caseStudyUrl: "/case-studies/meridian",
      metric: "100 Lighthouse A11y",
    },
    {
      id: "rove",
      industry: "TECHNICAL E-COMMERCE",
      title: "RØVE Technical Apparel",
      desc: "A headless direct-to-consumer performance apparel brand built for instant product discovery and zero cart latency.",
      icon: ShoppingBag,
      color: "#ffffff",
      demoUrl: "/concepts/rove",
      caseStudyUrl: "/case-studies/rove",
      metric: "0.6s LCP Speed",
    },
    {
      id: "strata",
      industry: "AI / DEVELOPER TOOLING",
      title: "Strata Engine",
      desc: "A high-precision developer infrastructure platform with real-time code terminals and simulated latency benchmarks.",
      icon: Database,
      color: "#5f72ff",
      demoUrl: "/concepts/strata",
      caseStudyUrl: "/case-studies/strata",
      metric: "Sub-5ms UI Simulator",
    },
  ];

  return (
    <section className="section bg-[#080b12] text-white border-y border-white/5 py-24" id="concepts">
      <div className="container space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="section-label">02 / DEMONSTRATED CRAFT</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-[1.08]">
              Interactive Concept Flagships
            </h2>
            <p className="text-sm md:text-base text-[#aeb6c6] leading-relaxed">
              Self-initiated digital flagships engineered to demonstrate how Nanhu Interactive designs, structures, and builds across diverse commercial industries.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <Link
              href="/concepts"
              className="btn btn-light"
            >
              <span>Explore All 15 Concepts</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>

        {/* Featured 4 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topConcepts.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.id}
                className="p-8 bg-[#0e131f] rounded-3xl border border-white/10 space-y-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#8b95a8] uppercase font-bold tracking-wider">{c.industry}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#ddffc0] text-[10px]">
                      {c.metric}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <Icon className="w-5 h-5" style={{ color: c.color }} />
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{c.title}</h3>
                  </div>

                  <p className="text-xs md:text-sm text-[#94a3b8] leading-relaxed">
                    {c.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <Link
                    href={c.demoUrl}
                    className="text-white hover:text-[#b8ff72] font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <span>Launch Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={c.caseStudyUrl}
                    className="text-[#8b95a8] hover:text-white transition-colors"
                  >
                    Read Case Study →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Studio Disclaimer Banner */}
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#8b95a8]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#b8ff72]"></span>
            <span>Fictional business data · Real bespoke design & production Next.js code · Measured performance</span>
          </div>
          <Link href="/concepts" className="text-[#ddffc0] hover:underline font-bold whitespace-nowrap">
            View Complete Concept Suite →
          </Link>
        </div>
      </div>
    </section>
  );
}
