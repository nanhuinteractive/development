/* eslint-disable react/no-unescaped-entities */
import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Lock } from "lucide-react";
import { APPS_DATA } from "@/lib/apps-data";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return APPS_DATA.filter((app) => app.slug !== "nanhunights").map((app) => ({
    slug: app.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = APPS_DATA.find((a) => a.slug === slug);
  if (!app) return { title: "Privacy Policy Not Found" };

  return {
    title: { absolute: `${app.name} Privacy Policy | Nanhu Apps` },
    description: `Official App Store Privacy Policy for the ${app.name} native iOS application. Serverless architecture and on-device privacy.`,
    alternates: {
      canonical: `https://apps.nanhuinteractive.dev/${app.slug}/privacy`,
    },
    openGraph: {
      title: `${app.name} Privacy Policy | Nanhu Apps`,
      description: `Official App Store Privacy Policy for the ${app.name} native iOS application.`,
      url: `https://apps.nanhuinteractive.dev/${app.slug}/privacy`,
      siteName: "Nanhu Apps",
    },
  };
}

export default async function AppPrivacyPage({ params }: Props) {
  const { slug } = await params;
  const app = APPS_DATA.find((a) => a.slug === slug);

  if (!app) {
    notFound();
  }

  return (
    <div className="relative min-h-screen pb-24 text-left">
      {/* Sticky Secondary Sub-Navbar */}
      <div className="sticky top-16 left-0 right-0 z-40 bg-white/85 backdrop-blur-md border-b border-black/[0.06] h-11">
        <div className="max-w-4xl mx-auto px-6 h-full flex items-center justify-between">
          <span className="font-semibold text-xs text-slate-900 font-sans">{app.name} Privacy</span>
          <div className="flex items-center gap-4 text-xs">
            <Link
              href={`/apps-site/app/${app.slug}`}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Overview
            </Link>
            <Link
              href={`/apps-site/app/${app.slug}/support`}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Support
            </Link>
            <Link
              href={`/apps-site/acquisitions?app=${app.slug}`}
              className="rounded-full bg-slate-900 text-white px-3 py-1 text-[11px] font-semibold transition-all hover:bg-slate-800"
            >
              Acquire
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 space-y-10 mt-8">
        {/* Back Link */}
        <Link
          href={`/apps-site/app/${app.slug}`}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium"
        >
          <ChevronRight className="w-3.5 h-3.5 rotate-180" />
          Back to {app.name} Overview
        </Link>

        {/* Heading */}
        <div className="flex gap-4 items-center border-b border-slate-200 pb-6">
          <img
            src={app.icon || `/apps/${app.slug}/icon.jpg`}
            alt={`${app.name} Icon`}
            className="w-14 h-14 rounded-2xl object-cover border border-black/[0.08] shadow-sm bg-slate-100"
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-sans">
              {app.name} Privacy Policy
            </h1>
            <p className="text-slate-500 text-xs leading-relaxed mt-0.5">
              Official privacy compliance documentation and on-device data handling policies.
            </p>
          </div>
        </div>

        {/* Privacy Content */}
        <div className="space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 font-sans">
              <Lock className="w-4 h-4 text-emerald-600" />
              1. Zero Account Registration & Serverless Design
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {app.name} is engineered with an on-device, serverless architecture. We do not require you to create an account, register your email, or provide personal identification details to use the application. We do not operate external tracking databases.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 font-sans">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              2. On-Device Local Storage & iCloud Backup
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              All records, preferences, and configurations are stored directly on your iOS device via Apple SwiftData or CoreData. If enabled, synchronization utilizes your private Apple iCloud container encrypted with your Apple ID credentials.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 font-sans">
              3. In-App Purchases & Apple StoreKit 2
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              All transactions and subscriptions are processed exclusively through Apple StoreKit 2. Nanhu Interactive never receives, collects, or stores your credit card numbers, billing addresses, or banking details.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 font-sans">
              4. Third-Party Analytics & Tracking
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We do not embed third-party advertising SDKs or tracking networks into our iOS binaries. We respect your Privacy Nutrition Labels on the App Store.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 font-sans">
              5. Contact & Privacy Inquiries
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              If you have any questions regarding our data protection practices, you can submit a support ticket via our{" "}
              <Link href={`/apps-site/app/${app.slug}/support`} className="text-emerald-600 hover:underline font-medium">
                {app.name} Help Center
              </Link>{" "}
              or email us directly at{" "}
              <a href="mailto:hello@nanhuinteractive.dev" className="text-slate-900 hover:underline font-medium">
                hello@nanhuinteractive.dev
              </a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
