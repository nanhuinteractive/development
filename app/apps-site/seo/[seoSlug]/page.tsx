import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { SEO_LANDINGS } from "@/lib/seo-landing-data";
import { marked } from "marked";
import { Metadata } from "next";

interface Props {
  params: Promise<{ seoSlug: string }>;
}

export async function generateStaticParams() {
  const slugs = Object.keys(SEO_LANDINGS);
  return slugs.map((slug) => ({
    seoSlug: slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seoSlug } = await params;
  const data = SEO_LANDINGS[seoSlug];
  if (!data) return { title: "Page Not Found" };

  return {
    title: { absolute: `${data.title} | Nanhu Apps` },
    description: data.description,
    keywords: data.keywords,
    alternates: {
      canonical: `https://apps.nanhuinteractive.dev/${seoSlug}`,
    },
    openGraph: {
      title: `${data.title} | Nanhu Apps`,
      description: data.description,
      url: `https://apps.nanhuinteractive.dev/${seoSlug}`,
      siteName: "Nanhu Apps",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "https://nanhuinteractive.dev/logo.png",
          width: 512,
          height: 512,
          alt: "Nanhu Apps Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.title} | Nanhu Apps`,
      description: data.description,
      images: ["https://nanhuinteractive.dev/logo.png"],
    },
  };
}

export default async function SEOLandingPage({ params }: Props) {
  const { seoSlug } = await params;
  const data = SEO_LANDINGS[seoSlug];

  if (!data) {
    notFound();
  }

  const htmlContent = await marked.parse(data.content);

  return (
    <div className="min-h-screen pb-24 text-left">
      {/* Hero Header */}
      <section className="border-b border-slate-200 text-slate-900 pt-12 pb-12 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 space-y-4">
          <Link
            href="/apps-site"
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium"
          >
            <ChevronRight className="w-3.5 h-3.5 rotate-180" />
            Apps Catalog
          </Link>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-mono text-emerald-700 shadow-xs">
            <span>ARCHITECTURAL RESEARCH</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight font-sans">
            {data.heroTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed font-sans">
            {data.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 max-w-4xl mx-auto px-6 space-y-10">
        <article className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-6 text-slate-700">
          <div
            dangerouslySetInnerHTML={{ __html: htmlContent }}
            className="space-y-6 text-xs sm:text-sm leading-relaxed [&>h3]:text-base [&>h3]:font-bold [&>h3]:text-slate-900 [&>h3]:mt-6 [&>h3]:border-b [&>h3]:border-slate-200 [&>h3]:pb-2 [&>h4]:text-xs [&>h4]:font-bold [&>h4]:text-emerald-700 [&>h4]:mt-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-1.5 [&>pre]:bg-slate-900 [&>pre]:text-emerald-400 [&>pre]:p-4 [&>pre]:rounded-xl [&>pre]:overflow-x-auto [&>pre]:text-xs [&>pre]:font-mono"
          />
        </article>

        {/* CTA Box */}
        <div className="bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1">
            <h3 className="text-base font-bold tracking-tight text-slate-900 font-sans">
              Acquire a vetted native iOS codebase
            </h3>
            <p className="text-slate-500 text-xs max-w-md font-sans">
              Explore our ready-to-transfer Swift and SwiftUI applications with Escrow.com protection and direct handover.
            </p>
          </div>
          <Link
            href="/apps-site/acquisitions"
            className="px-5 py-2.5 bg-slate-900 text-white hover:bg-slate-800 rounded-full text-xs font-semibold transition-all shrink-0 inline-flex items-center gap-1.5 shadow-sm"
          >
            <span>Acquisitions Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
