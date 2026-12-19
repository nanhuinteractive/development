import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ChevronRight, ArrowRight, ShieldCheck, Cpu, ArrowUpRight } from "lucide-react";
import { APPS_DATA } from "@/lib/apps-data";
import { Metadata } from "next";
import { SoftwareApplicationJsonLd } from "@/components/json-ld";
import fs from "fs";
import path from "path";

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
  if (!app) return { title: "App Not Found" };

  const appUrl = `https://apps.nanhuinteractive.dev/${app.slug}`;
  const appIcon = `https://nanhuinteractive.dev/apps/${app.slug}/icon.jpg`;

  return {
    title: { absolute: `${app.name} — Native iOS App | Nanhu Apps` },
    description: `${app.description.slice(0, 155)}... Native Swift/SwiftUI application.`,
    alternates: {
      canonical: appUrl,
    },
    openGraph: {
      title: `${app.name} — Native iOS App | Nanhu Apps`,
      description: app.tagline,
      url: appUrl,
      siteName: "Nanhu Apps",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: appIcon,
          width: 512,
          height: 512,
          alt: `${app.name} Icon`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${app.name} — Native iOS App | Nanhu Apps`,
      description: app.tagline,
      images: [appIcon],
    },
  };
}

export default async function AppDetailPage({ params }: Props) {
  const { slug } = await params;
  const app = APPS_DATA.find((a) => a.slug === slug);

  if (!app) {
    notFound();
  }

  // Safely read screenshots from the public folder
  let screenshotFiles: string[] = [];
  try {
    const appsDir = path.join(process.cwd(), "public/apps", app.slug);
    const files = fs.readdirSync(appsDir);
    screenshotFiles = files
      .filter((f) => f.startsWith("screen") && (f.endsWith(".png") || f.endsWith(".jpg")))
      .sort();
  } catch {
    screenshotFiles = [];
  }

  const getCategoryAndOS = (appSlug: string) => {
    switch (appSlug) {
      case "fit60":
        return { category: "FitnessApplication", os: "iOS" };
      case "nanhufx":
        return { category: "MultimediaApplication", os: "iOS" };
      case "qr-maker":
        return { category: "UtilitiesApplication", os: "iOS" };
      case "runlit":
        return { category: "FitnessApplication", os: "iOS, watchOS" };
      default:
        return { category: "SoftwareApplication", os: "iOS" };
    }
  };

  const schemaInfo = getCategoryAndOS(app.slug);
  const isLive = app.buildStatus.includes("Live");

  return (
    <div className="relative min-h-screen pb-24 text-left">
      <SoftwareApplicationJsonLd
        name={app.name}
        description={app.description}
        image={`https://nanhuinteractive.dev/apps/${app.slug}/icon.jpg`}
        operatingSystem={schemaInfo.os}
        applicationCategory={schemaInfo.category}
      />

      {/* Sticky Product Sub-Navbar */}
      <div className="sticky top-16 left-0 right-0 z-40 bg-white/85 backdrop-blur-md border-b border-black/[0.06] h-11">
        <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
          <span className="font-semibold text-xs text-slate-900 font-sans">{app.name}</span>
          <div className="flex items-center gap-4 text-xs">
            <Link
              href={`/apps-site/app/${app.slug}/support`}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Support
            </Link>
            <Link
              href={`/apps-site/app/${app.slug}/privacy`}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Privacy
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

      <div className="max-w-6xl mx-auto px-6 space-y-12 mt-8">
        {/* Back Link */}
        <Link
          href="/apps-site"
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium"
        >
          <ChevronRight className="w-3.5 h-3.5 rotate-180" />
          Apps Catalog
        </Link>

        {/* Hero Section */}
        <section className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-9 space-y-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
            <div className="flex gap-4 sm:gap-5 items-start">
              <img
                src={app.icon || `/apps/${app.slug}/icon.jpg`}
                alt={`${app.name} Icon`}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl object-cover border border-black/[0.08] shadow-sm bg-slate-100 shrink-0"
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700">
                    {app.buildStatus}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {app.acquisitionStatus}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 font-sans">
                  {app.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 font-sans">{app.tagline}</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto shrink-0">
              {isLive && app.appStoreUrl && (
                <a
                  href={app.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>View on App Store</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <Link
                href={`/apps-site/acquisitions?app=${app.slug}`}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200/80 text-slate-800 text-xs font-medium transition-all flex items-center justify-center gap-1.5"
              >
                <span>Inquire Acquisition</span>
                <ArrowRight className="w-3 h-3 text-slate-500" />
              </Link>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl font-sans">
            {app.longDescription || app.description}
          </p>

          {/* Tech Badges */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              Core Technologies:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {app.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200/80 text-[11px] font-mono text-slate-600"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Screenshots Section */}
        {screenshotFiles.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-lg font-bold text-slate-900 font-sans">App Interface</h2>
              <span className="text-xs font-mono text-slate-500">{screenshotFiles.length} Displays</span>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
              {screenshotFiles.map((file, i) => (
                <div
                  key={i}
                  className="relative shrink-0 w-[220px] sm:w-[260px] aspect-[9/19.5] rounded-2xl sm:rounded-3xl overflow-hidden border border-black/[0.08] shadow-md bg-slate-100 snap-center"
                >
                  <img
                    src={`/apps/${app.slug}/${file}`}
                    alt={`${app.name} interface capture ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Architecture & Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-7 space-y-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
            <h3 className="text-base font-bold text-slate-900 font-sans flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-600" />
              Technical Architecture
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {app.technicalOverview}
            </p>
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                Feature Set:
              </span>
              <ul className="space-y-2">
                {app.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 font-sans flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Acquisition Handover
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Structured for zero-friction ownership transfer to your developer organization.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Escrow.com protected transaction with inspection window</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>App Store Connect direct organization transfer</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Full Xcode repository and design asset handover</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>30 days direct support from Nitin Kumar</span>
                </li>
              </ul>
            </div>

            <Link
              href={`/apps-site/acquisitions?app=${app.slug}`}
              className="w-full py-3 rounded-2xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 shadow-sm mt-4"
            >
              <span>Inquire to Acquire {app.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
