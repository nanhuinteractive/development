"use client";
/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, ChevronRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { APPS_DATA } from "@/lib/apps-data";
import { motion } from "framer-motion";

export default function ShowcasePage() {
  const [search, setSearch] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const allTech = Array.from(new Set(APPS_DATA.flatMap((app) => app.techStack)));

  const filteredApps = APPS_DATA.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.tagline.toLowerCase().includes(search.toLowerCase()) ||
      app.description.toLowerCase().includes(search.toLowerCase());

    const matchesTech = selectedTech ? app.techStack.includes(selectedTech) : true;

    return matchesSearch && matchesTech;
  });

  const safeActiveIndex = Math.min(
    Math.max(0, activeIndex),
    Math.max(0, filteredApps.length - 1)
  );

  useEffect(() => {
    if (activeIndex >= filteredApps.length) {
      setActiveIndex(0);
    }
  }, [filteredApps.length, activeIndex]);

  const activeApp = filteredApps[safeActiveIndex];

  return (
    <div className="relative min-h-screen py-16 text-left">
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        {/* Header */}
        <div className="space-y-3 max-w-3xl">
          <Link
            href="/apps-site"
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium"
          >
            <ChevronRight className="w-3.5 h-3.5 rotate-180" />
            Apps Catalog
          </Link>
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 font-semibold block">
              3D Interactive Showcase
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-sans">
              CoverFlow App Browser
            </h1>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Browse high-fidelity device screens and technical specifications for the Nanhu Apps software lineup.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center bg-slate-50 border border-slate-200 p-3.5 rounded-2xl shadow-xs">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search apps..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="flex items-center gap-1 text-[11px] text-slate-500 mr-1.5 font-mono">
              <SlidersHorizontal className="w-3 h-3" />
              <span>Filter:</span>
            </div>
            <button
              onClick={() => setSelectedTech(null)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                selectedTech === null
                  ? "bg-slate-900 text-white font-semibold"
                  : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              All
            </button>
            {allTech.slice(0, 6).map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                  selectedTech === tech
                    ? "bg-slate-900 text-white font-semibold"
                    : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Cover Flow Selector */}
        {filteredApps.length > 0 ? (
          <div className="flex flex-col items-center gap-10 w-full">
            {/* Cover Flow Slider */}
            <div className="relative h-[190px] sm:h-[230px] w-full flex items-center justify-center overflow-visible preserve-3d">
              {filteredApps.map((app, i) => {
                const offset = i - safeActiveIndex;
                const isCenter = offset === 0;
                return (
                  <motion.div
                    key={app.slug}
                    style={{
                      transformStyle: "preserve-3d",
                      perspective: 1000,
                    }}
                    animate={{
                      x: offset * 115,
                      scale: 1 - Math.abs(offset) * 0.18,
                      rotateY: offset * -35,
                      z: -Math.abs(offset) * 150,
                      zIndex: 10 - Math.abs(offset),
                      opacity: 1 - Math.abs(offset) * 0.35,
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                    onClick={() => setActiveIndex(i)}
                    className="absolute w-[95px] sm:w-[130px] aspect-square flex flex-col items-center justify-start overflow-visible cursor-pointer"
                  >
                    <div className="relative w-full h-full rounded-3xl overflow-hidden bg-white shadow-xl border border-black/[0.08]">
                      <img
                        src={app.icon || `/apps/${app.slug}/icon.jpg`}
                        alt={`${app.name} Icon`}
                        className="w-full h-full object-cover select-none pointer-events-none"
                      />
                    </div>
                    <div
                      className="absolute -bottom-5 w-[80%] h-3 rounded-[50%] bg-black/20 blur-md pointer-events-none"
                      style={isCenter ? {} : { transform: "rotateX(75deg)" }}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + filteredApps.length) % filteredApps.length)
                }
                className="w-7 h-7 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shadow-xs"
                aria-label="Previous app"
              >
                <ChevronRight className="w-3.5 h-3.5 rotate-180" />
              </button>
              <div className="flex gap-1.5">
                {filteredApps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      i === safeActiveIndex ? "bg-slate-900 w-5" : "bg-slate-300 w-1.5"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setActiveIndex((prev) => (prev + 1) % filteredApps.length)}
                className="w-7 h-7 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shadow-xs"
                aria-label="Next app"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Active App Details Panel */}
            {activeApp && (
              <div className="w-full max-w-2xl bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700">
                        {activeApp.buildStatus}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {activeApp.acquisitionStatus}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans pt-1">
                      {activeApp.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">{activeApp.tagline}</p>
                  </div>

                  {activeApp.appStoreUrl && (
                    <a
                      href={activeApp.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-[11px] font-medium text-slate-800 transition-all inline-flex items-center gap-1 shrink-0"
                    >
                      <span>App Store</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeApp.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activeApp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] bg-slate-100 border border-slate-200/80 px-2.5 py-0.5 rounded-md text-slate-600 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <Link
                    href={`/${activeApp.slug}`}
                    className="w-full py-2.5 bg-slate-900 text-white hover:bg-slate-800 rounded-full font-semibold text-xs transition-colors shadow-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View Product Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-300" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 border border-slate-200 rounded-2xl bg-slate-50">
            <p className="text-slate-500 text-xs">No applications found matching your filters.</p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedTech(null);
              }}
              className="text-xs text-emerald-600 font-medium mt-2 hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
