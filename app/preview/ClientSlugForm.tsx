"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";

export default function ClientSlugForm() {
  const [slug, setSlug] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = slug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "-");
    if (clean === "latasteboutique") {
      // The boutique has its own Next.js runtime and needs a document navigation.
      window.location.assign("https://preview.nanhuinteractive.dev/latasteboutique");
      return;
    }
    if (clean) {
      router.push(`/preview/${clean}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch gap-2.5 max-w-xl">
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#63685f]" />
        <input
          type="text"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          placeholder="Enter company or project name (e.g. acme, stripe, linear)…"
          className="w-full h-12 pl-11 pr-4 rounded-full border border-[#20241f20] bg-white text-sm text-[#20241f] placeholder:text-[#888e84] focus:outline-none focus:ring-2 focus:ring-[#729b22] focus:border-transparent transition-all shadow-sm"
        />
      </div>
      <button
        type="submit"
        className="h-12 px-6 rounded-full bg-[#20241f] text-white text-xs font-medium hover:bg-[#3c4730] transition-all flex items-center justify-center gap-2 flex-shrink-0 shadow-sm"
      >
        <span>Open Staging Preview</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </form>
  );
}
