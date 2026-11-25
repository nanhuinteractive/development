"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Compass,
  Database,
  Dumbbell,
  HeartPulse,
  Scale,
  Shield,
  Sparkles,
  Landmark,
  Workflow,
  Truck,
  Building2,
  ShoppingBag,
  Sun,
  Stethoscope,
  LucideIcon,
  Check,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  aurelius: ShieldCheck,
  "maison-verre": Compass,
  strata: Database,
  apex: Dumbbell,
  meridian: HeartPulse,
  "calder-rowe": Scale,
  northstar: Shield,
  forme45: Sparkles,
  harrington: Landmark,
  relayops: Workflow,
  northline: Truck,
  veyra: Building2,
  rove: ShoppingBag,
  "casa-aurea": Sun,
  solis: Stethoscope,
};

export interface ConceptItem {
  id: string;
  number: string;
  industry: string;
  category: "AI / SaaS" | "Professional Services" | "Healthcare" | "Commerce" | "Hospitality" | "Fitness" | "Property" | "Redesign";
  title: string;
  positioning: string;
  explores: string[];
  capabilities: string[];
  badge: string;
  demoUrl: string;
  caseStudyUrl: string;
  color: string;
}

interface ConceptsDirectoryProps {
  concepts: ConceptItem[];
}

export default function ConceptsDirectory({ concepts }: ConceptsDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = [
    "All",
    "SaaS",
    "Healthcare",
    "Professional Services",
    "Commerce",
    "Hospitality",
    "Fitness",
    "Property",
    "Redesign",
  ];

  const matchesCategory = (c: ConceptItem, cat: string) => {
    if (cat === "All") return true;
    if (cat === "SaaS") return c.category === "AI / SaaS";
    return c.category === cat;
  };

  const filteredConcepts = concepts.filter((c) => matchesCategory(c, activeFilter));

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Concept industry filters">
        {categories.map((cat) => {
          const isActive = activeFilter === cat;
          const count = cat === "All" ? concepts.length : concepts.filter((c) => matchesCategory(c, cat)).length;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#0a1020] text-[#b8ff72] shadow-md border border-[#0a1020] scale-[1.02]"
                  : "bg-white text-[#555e6c] border border-[#e6e8eb] hover:border-[#0a1020] hover:text-[#0a1020] hover:bg-[#fafaf9]"
              }`}
            >
              <span>{cat}</span>
              <span className={`ml-1.5 text-[10px] ${isActive ? "text-[#b8ff72]" : "text-[#8b95a8]"}`}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Concepts 15-Item Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredConcepts.map((c) => {
          const Icon = iconMap[c.id] || Sparkles;
          return (
            <div
              key={c.id}
              className="p-7 bg-white rounded-3xl border border-[#e6e8eb] space-y-5 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-[#0a1020]/20 hover:-translate-y-1 transition-all group duration-300"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="px-2.5 py-1 bg-[#0a1020] text-[#b8ff72] rounded-md font-bold">
                    {c.number}
                  </span>
                  <span className="text-[#7a818e] uppercase font-bold tracking-wider">
                    {c.industry}
                  </span>
                </div>

                {/* Title & Icon */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-[#0a1020] text-white flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110 duration-300"
                  >
                    <Icon className="w-5 h-5" style={{ color: c.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0a1020] tracking-tight group-hover:text-[#0a1020] transition-colors">
                      {c.title}
                    </h3>
                    <span className="text-[10px] font-mono text-[#8b95a8]">
                      {c.category}
                    </span>
                  </div>
                </div>

                {/* Positioning */}
                <p className="text-xs text-[#555e6c] leading-relaxed line-clamp-3">
                  {c.positioning}
                </p>

                {/* Key Capability Badges */}
                <div className="space-y-1.5 pt-2">
                  {c.capabilities.slice(0, 2).map((cap) => (
                    <div key={cap} className="flex items-start gap-1.5 text-[11px] text-[#334155] font-medium">
                      <Check className="w-3.5 h-3.5 text-[#2ea56f] mt-0.5 shrink-0" />
                      <span className="line-clamp-1">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="space-y-3 pt-4 border-t border-[#f0f2f4]">
                <div className="flex items-center justify-between gap-3">
                  <Link
                    href={c.demoUrl}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#0a1020] text-white text-xs font-mono font-bold hover:bg-[#232b39] transition-all flex items-center justify-center gap-1.5 shadow-sm group/btn"
                  >
                    <span>Launch Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#b8ff72] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </Link>

                  <Link
                    href={c.caseStudyUrl}
                    className="py-2.5 px-3 rounded-xl border border-[#e6e8eb] text-xs font-semibold text-[#555e6c] hover:text-[#0a1020] hover:border-[#0a1020] transition-all text-center"
                  >
                    Case Study
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
