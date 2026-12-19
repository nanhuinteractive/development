import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink, 
  Flame, 
  Layers, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles, 
  Zap,
  Gauge,
  Sliders,
  Check
} from "lucide-react";
import ClientInteractiveDemo from "./ClientInteractiveDemo";
import ClientFeedbackForm from "./ClientFeedbackForm";
import FounderVoiceNote from "@/components/studio/FounderVoiceNote";

interface Props {
  params: Promise<{ client: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { client } = await params;
  const clientName = formatClientName(client);
  return {
    title: `${clientName} — Early Staging Prototype | Nanhu Interactive`,
    description: `Private staging preview and 48-hour sprint concept prepared for ${clientName} by Nitin Kumar at Nanhu Interactive.`,
  };
}

function formatClientName(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default async function ClientPreviewPage({ params }: Props) {
  const { client } = await params;
  const clientName = formatClientName(client);
  const whatsappUrl = `https://wa.me/19176958977?text=${encodeURIComponent(
    `Hi Nitin! I just reviewed the staging preview for ${clientName} on preview.nanhuinteractive.dev/${client} and would like to discuss moving forward.`
  )}`;

  return (
    <div className="min-h-screen bg-[#0e120f] text-[#f7f8f4] selection:bg-[#729b22] selection:text-white">
      {/* Sticky Top Client Staging Bar */}
      <div className="sticky top-0 z-50 border-b border-white/10 bg-[#161b17]/90 backdrop-blur-md px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link 
              href="/preview"
              className="flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Hub</span>
            </Link>

            <div className="h-4 w-px bg-white/20 hidden sm:block"></div>

            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#729b22] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#729b22]"></span>
              </span>
              <span className="text-xs font-mono font-medium text-white tracking-wide">
                STAGING PREVIEW: <span className="text-[#a4d632]">{clientName}</span>
              </span>
              <span className="hidden md:inline-flex text-[10px] font-mono text-neutral-400 bg-white/10 px-2 py-0.5 rounded">
                Prepared by Nitin Kumar
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#54eb8c] px-3.5 py-1.5 text-xs font-medium hover:bg-[#25D366]/30 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Send a WhatsApp note</span>
            </a>

            <Link
              href={`/contact?package=Founding%20Sprint&client=${encodeURIComponent(clientName)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#729b22] text-[#0e120f] px-4 py-1.5 text-xs font-semibold hover:bg-[#85b528] transition-all shadow-sm"
            >
              <span>Approve &amp; Start Sprint</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Notification for the Client */}
      <section className="relative overflow-hidden border-b border-white/10 py-12 px-4 sm:px-6 bg-gradient-to-b from-[#161b17] to-[#0e120f]">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#729b22]/15 border border-[#729b22]/30 px-3.5 py-1 text-xs font-mono text-[#a4d632] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CONFIDENTIAL 48-HOUR SPRINT PROTOTYPE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-white mb-4">
            An early look at what we could build for <span className="underline decoration-[#729b22] underline-offset-8">{clientName}</span>.
          </h1>

          <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed mb-8">
            Rather than sending static pitch decks or talking in abstracts, this interactive preview was assembled to demonstrate our high-performance Next.js 16 architecture, micro-interactions, and conversion-focused polish.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
            <div>
              <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block">Target Speed</span>
              <span className="text-xl font-mono font-medium text-[#a4d632] flex items-center gap-1 mt-1">
                <Gauge className="w-4 h-4" />
                100/100
              </span>
            </div>
            <div>
              <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block">Turnaround</span>
              <span className="text-xl font-mono font-medium text-white mt-1 block">48 Hours</span>
            </div>
            <div>
              <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block">Tech Stack</span>
              <span className="text-xl font-mono font-medium text-white mt-1 block">Next.js 16</span>
            </div>
            <div>
              <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block">Delivery</span>
              <span className="text-xl font-mono font-medium text-[#a4d632] mt-1 block">Full Source</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Demo Component */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-[#a4d632] uppercase tracking-wider block mb-1">
              Live Staging Canvas
            </span>
            <h2 className="text-2xl font-medium text-white">Interactive Component Playground</h2>
          </div>
          <span className="text-xs font-mono text-neutral-400 hidden sm:inline">
            Try clicking the controls below
          </span>
        </div>

        <ClientInteractiveDemo clientName={clientName} />

        {/* Founder Voice Note Card */}
        <section className="mt-16 pt-12 border-t border-white/10">
          <div className="rounded-3xl border border-white/10 bg-[#161b17] p-6 sm:p-8">
            <div className="max-w-2xl mb-6">
              <span className="text-xs font-mono text-[#a4d632] uppercase tracking-wider block mb-1">
                Direct Communication
              </span>
              <h3 className="text-xl font-medium text-white mb-2">
                A 38-second voice note from Nitin, founder &amp; lead engineer
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Hear directly why we skip agency bureaucracy and build high-performance software with direct founder collaboration.
              </p>
            </div>
            <FounderVoiceNote />
          </div>
        </section>

        {/* Feedback / Tweak Request Section */}
        <section className="mt-16 pt-12 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <span className="text-xs font-mono text-[#a4d632] uppercase tracking-wider block mb-1">
                Feedback &amp; Iteration
              </span>
              <h3 className="text-2xl font-medium text-white mb-3">
                Want to tweak this concept?
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                Send your notes or specific section requests directly to Nitin. We can adjust the copy, swap layout directions, or follow up via email or a quick WhatsApp voice note.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-[#a4d632] flex-shrink-0" />
                  <span>48-hour execution sprint with daily async video/voice updates</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-[#a4d632] flex-shrink-0" />
                  <span>100% full source-code ownership pushed directly to your GitHub</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-[#a4d632] flex-shrink-0" />
                  <span>30-day post-launch warranty and bug-fix coverage included</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#161b17] p-6">
              <ClientFeedbackForm clientName={clientName} />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0a0d0a] py-8 text-xs text-neutral-400">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span>Nanhu Interactive</span>
            <span>·</span>
            <span>Private Staging for {clientName}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://nanhuinteractive.dev/portfolio" className="hover:text-white transition-colors">
              Explore 20-App Portfolio
            </a>
            <a href="https://nanhuinteractive.dev" className="hover:text-white transition-colors">
              nanhuinteractive.dev
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
