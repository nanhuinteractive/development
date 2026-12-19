"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";

interface NanhuNightsSubNavProps {
  active: "overview" | "support" | "privacy";
}

export default function NanhuNightsSubNav({ active }: NanhuNightsSubNavProps) {
  return (
    <div className="sticky top-[76px] md:top-[88px] left-0 right-0 z-40 border-b border-white/10 bg-[#080d1c]/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-13 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/apps-site"
            className="inline-flex items-center gap-1 text-xs text-[#9ca8c7] hover:text-[#faf4e4] transition-colors shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">All Apps</span>
          </Link>
          <span className="h-4 w-px bg-white/15 hidden sm:inline-block" />
          <Link
            href="/apps-site/app/nanhunights"
            className="flex items-center gap-2.5 min-w-0 group"
          >
            <Image
              src="/apps/nanhunights/icon.webp"
              alt="Nanhu Nights"
              width={26}
              height={26}
              className="rounded-lg border border-white/15 shadow-sm shrink-0"
            />
            <span className="nn-serif text-lg sm:text-xl text-[#faf4e4] group-hover:text-[#f6d277] transition-colors truncate">
              nanhu nights
            </span>
          </Link>
        </div>

        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs" aria-label="Nanhu Nights navigation">
          <Link
            href="/apps-site/app/nanhunights"
            className={`px-3 py-1.5 rounded-full transition-colors ${
              active === "overview"
                ? "bg-[#f6d277] text-[#090f20] font-semibold"
                : "text-[#c3cde5] hover:text-[#faf4e4] hover:bg-white/[0.06]"
            }`}
          >
            Overview
          </Link>
          <Link
            href="/apps-site/app/nanhunights/support"
            className={`px-3 py-1.5 rounded-full transition-colors ${
              active === "support"
                ? "bg-[#f6d277] text-[#090f20] font-semibold"
                : "text-[#c3cde5] hover:text-[#faf4e4] hover:bg-white/[0.06]"
            }`}
          >
            Support
          </Link>
          <Link
            href="/apps-site/app/nanhunights/privacy"
            className={`px-3 py-1.5 rounded-full transition-colors ${
              active === "privacy"
                ? "bg-[#f6d277] text-[#090f20] font-semibold"
                : "text-[#c3cde5] hover:text-[#faf4e4] hover:bg-white/[0.06]"
            }`}
          >
            Privacy
          </Link>
        </nav>
      </div>
    </div>
  );
}
