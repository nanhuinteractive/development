import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Lock, Cloud, Sparkles } from "lucide-react";
import "@/components/apps/nanhunights/nanhunights.css";
import NightSkyCanvas from "@/components/apps/nanhunights/NightSkyCanvas";
import NanhuNightsSubNav from "@/components/apps/nanhunights/NanhuNightsSubNav";

const canonicalUrl = "https://apps.nanhuinteractive.dev/nanhunights/privacy";

export const metadata: Metadata = {
  title: { absolute: "Nanhu Nights Privacy Policy | Nanhu Apps" },
  description:
    "Official privacy policy for Nanhu Nights on iPhone and iPad. Zero ads, zero third-party trackers, on-device stories, and private Apple iCloud sync.",
  alternates: {
    canonical: canonicalUrl,
  },
};

const SECTIONS = [
  {
    icon: ShieldCheck,
    title: "1. Built for Children & Families (Zero Ads, Zero Tracking)",
    body: "Nanhu Nights contains no third-party advertising networks, no behavioral tracking SDKs, and no external analytics harvesting. Children ages 3–8 can read and listen without accounts, logins, or profiles shared with any server.",
  },
  {
    icon: Sparkles,
    title: "2. 100% On-Device Stories & Narration",
    body: "All 100 illustrated bedtime stories, both built-in narrator voices, and all sleep soundscapes are bundled locally inside the app on your iPhone or iPad. Audio playback and reading progress stay completely on your device.",
  },
  {
    icon: Cloud,
    title: "3. Optional Private iCloud Sync",
    body: "Parents can choose to sync reader shelves, saved favorites, and reading progress across family devices using Apple’s private iCloud container. Data synced through CloudKit is tied solely to your private Apple ID and is never accessible to Nanhu Interactive.",
  },
  {
    icon: Lock,
    title: "4. Parent Gate & StoreKit One-Time Unlock",
    body: "The single Full Bookshelf purchase and family settings are protected behind a parent gate. All App Store transactions are handled securely by Apple StoreKit 2; we never receive or store payment cards or billing details.",
  },
];

export default function NanhuNightsPrivacyPage() {
  return (
    <div className="nn-shell min-h-screen pb-24 text-left">
      <NightSkyCanvas />
      <NanhuNightsSubNav active="privacy" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-12 space-y-8">
        <div className="nn-card-surface rounded-3xl p-6 sm:p-9 flex items-center gap-4">
          <Image
            src="/apps/nanhunights/icon.webp"
            alt="Nanhu Nights App Icon"
            width={64}
            height={64}
            className="rounded-2xl border border-white/20 shrink-0"
          />
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#f6d277] block">
              NANHU NIGHTS · KID-SAFE PRIVACY
            </span>
            <h1 className="nn-serif text-3xl sm:text-4xl text-[#faf4e4]">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#a6b3d1] mt-1">
              Simple, transparent privacy designed around children’s safety and
              on-device family reading.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <section
                key={sec.title}
                className="nn-card-surface rounded-2xl p-6 space-y-2"
              >
                <h2 className="nn-serif text-2xl text-[#faf4e4] flex items-center gap-2.5">
                  <Icon className="w-5 h-5 text-[#f6d277] shrink-0" />
                  <span>{sec.title}</span>
                </h2>
                <p className="text-sm text-[#b7c2df] leading-relaxed">{sec.body}</p>
              </section>
            );
          })}

          <section className="nn-card-surface rounded-2xl p-6 space-y-2">
            <h2 className="nn-serif text-2xl text-[#faf4e4]">
              5. Questions &amp; Contact
            </h2>
            <p className="text-sm text-[#b7c2df] leading-relaxed">
              For any privacy questions, reach us through the{" "}
              <Link
                href="/apps-site/app/nanhunights/support"
                className="text-[#f6d277] hover:underline font-medium"
              >
                Nanhu Nights Help Center
              </Link>{" "}
              or email{" "}
              <a
                href="mailto:hello@nanhuinteractive.dev"
                className="text-[#faf4e4] hover:underline font-medium"
              >
                hello@nanhuinteractive.dev
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
