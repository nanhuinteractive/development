import { pageMetadata } from "@/lib/agency";
import Link from "next/link";
import { studioWhatsApp } from "@/lib/studio-data";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import RevealObserver from "@/components/site/RevealObserver";
import { RefreshCw, Clock, ShieldCheck, AlertCircle, Phone, MapPin, Mail, CheckCircle2, FileText } from "lucide-react";

export const metadata = pageMetadata(
  "/refund-policy",
  "Cancellation and refund policy",
  "Read how Nanhu Interactive handles project cancellations, milestone payments, refund requests and support inquiries.",
);

export default function RefundPolicyPage() {
  const lastUpdated = "August 2026";

  return (
    <div className="n-legacy">
      <RevealObserver />
      <Header />
      <main id="main-content" className="min-h-screen bg-[#f4f0e8] text-[#0a1020]">
        {/* Header Hero */}
        <section className="bg-[#0a1020] text-white pt-28 pb-20 relative overflow-hidden">
          <div className="hero-aurora" aria-hidden="true"></div>
          <div className="container relative z-10 max-w-5xl space-y-6">
            <div className="availability mb-2">
              <span></span> Commercial Safeguards & Consumer Standards
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Cancellation & <em className="font-serif italic text-[#ddffc0] font-normal">Refund Policy.</em>
            </h1>
            <p className="text-base md:text-xl text-[#aeb6c6] max-w-3xl leading-relaxed">
              We operate on structured milestone commitments and transparent billing. This policy outlines our cancellation terms, refund eligibility criteria, and domestic processing timelines abiding by Indian laws.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 container max-w-4xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#e6e8eb] pb-4 text-xs text-[#7a818e] font-mono gap-2">
            <span>EFFECTIVE DATE: {lastUpdated}</span>
            <span>JURISDICTION: REPUBLIC OF INDIA</span>
          </div>

          {/* Section 1: Overview */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2ea56f]">
              <FileText className="w-4 h-4" />
              <span>SECTION 01</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">1. Overview & Policy Scope</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              At <strong>Nanhu Interactive</strong>, all digital design, web development, and software engineering engagements are governed by clear Statements of Work (SOW) with defined milestone deliverables.
            </p>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              This Cancellation and Refund Policy applies to all services contracted through our website (<a href="https://nanhuinteractive.dev" className="text-[#0a1020] underline">nanhuinteractive.dev</a>), digital invoices, or direct commercial contracts, abiding by the <strong>Consumer Protection Act, 2019</strong>, <strong>Consumer Protection (E-Commerce) Rules, 2020</strong>, and <strong>Indian Contract Act, 1872</strong>.
            </p>
          </article>

          {/* Section 2: Cancellation Terms */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ff9f55]">
              <AlertCircle className="w-4 h-4" />
              <span>SECTION 02</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">2. Project Cancellation Guidelines</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Clients may request the cancellation of an ongoing engagement subject to the following project stage rules:
            </p>
            <div className="space-y-3 text-xs text-[#555e6c] pt-2">
              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1">
                <strong className="text-[#0a1020] block font-bold text-sm">A. Cancellation Prior to Discovery / Kickoff:</strong>
                <p>If you submit a cancellation request in writing within <strong>24 hours</strong> of agreement execution and prior to the commencement of design discovery or sprint kickoff, the engagement is cancelled with a <strong>100% full refund</strong> of any advance booking deposit paid.</p>
              </div>

              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1">
                <strong className="text-[#0a1020] block font-bold text-sm">B. Cancellation During Active Development:</strong>
                <p>If a project is cancelled mid-lifecycle, work ceases immediately upon receipt of written notice. The Client is only responsible for completed and approved milestones plus prorated work-in-progress up to the notice date. Any unspent advance retainer for future uncommenced milestones is refunded in full.</p>
              </div>

              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1">
                <strong className="text-[#0a1020] block font-bold text-sm">C. Cancellation Initiated by Studio:</strong>
                <p>In the rare event that Nanhu Interactive cannot complete an agreed project due to unforeseen technical constraints or conflicts, written notice will be provided immediately, and all unearned fees will be refunded in full.</p>
              </div>
            </div>
          </article>

          {/* Section 3: Refund Eligibility */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5f72ff]">
              <CheckCircle2 className="w-4 h-4" />
              <span>SECTION 03</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">3. Refund Eligibility Criteria</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Refunds are issued under the following validated circumstances:
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>Excess or Duplicate Transactions:</strong> Any accidental duplicate billing or payment gateway charge errors are verified and refunded immediately.</li>
              <li><strong>Uncommenced Project Milestones:</strong> Milestone advance retainers where work has not yet started upon formal cancellation notice.</li>
              <li><strong>Pre-Kickoff Cancellation:</strong> Valid cancellations submitted within the 24-hour initial notice window.</li>
            </ul>
          </article>

          {/* Section 4: Non-Refundable Deliverables */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7a818e]">
              <AlertCircle className="w-4 h-4" />
              <span>SECTION 04</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">4. Non-Refundable Items & Services</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              To maintain fair commercial practices, the following cannot be refunded once delivered:
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>Approved Deliverables:</strong> Completed project milestones that have been reviewed, approved in writing by the Client, and for which source code/assets have been transferred.</li>
              <li><strong>Third-Party Out-of-Pocket Expenses:</strong> Direct pass-through costs incurred on the Client&apos;s explicit behalf (such as domain registrations, external API subscriptions, dedicated server provisioning, or proprietary font licenses).</li>
            </ul>
          </article>

          {/* Section 5: Processing Timelines (5 to 7 Business Days) */}
          <article className="p-8 bg-white rounded-3xl border-2 border-[#2ea56f]/40 shadow-md space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2ea56f]">
              <Clock className="w-4 h-4" />
              <span>SECTION 05 · MANDATORY TIMELINE</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">5. Refund Processing Timeline (5–7 Business Days)</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Once a refund request is reviewed and approved by our billing department:
            </p>
            <div className="p-5 bg-[#f0fdf4] rounded-2xl border border-[#bbf7d0] space-y-2 text-xs text-[#15803d]">
              <div className="flex items-center gap-2 text-sm font-bold">
                <RefreshCw className="w-4 h-4" />
                <span>Standard Processing Time: 5 to 7 Business Days</span>
              </div>
              <p className="leading-relaxed text-[#166534]">
                All approved refunds will be credited back exclusively to the <strong>original payment source/mode</strong> used during the transaction (such as original Debit Card, Credit Card, Net Banking Account, or UPI VPA) in accordance with Reserve Bank of India (RBI) payment settlement guidelines.
              </p>
            </div>
          </article>

          {/* Section 6: How to Request a Refund */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ff9f55]">
              <Mail className="w-4 h-4" />
              <span>SECTION 06</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">6. How to Request Cancellation or Refund</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              To request a cancellation or refund, please submit your request to our support desk with your invoice number, project name, and reason for cancellation:
            </p>
            <div className="text-xs font-mono text-[#555e6c] pt-2">
              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1">
                <strong className="text-sm text-[#0a1020] block font-bold font-sans">Billing & Support Desk:</strong>
                <p>Email: <a href="mailto:hello@nanhuinteractive.dev" className="text-[#0a1020] underline">hello@nanhuinteractive.dev</a></p>
                <p>Support: <a href="mailto:support@nanhuinteractive.dev" className="text-[#0a1020] underline">support@nanhuinteractive.dev</a></p>
                <p>Support: <a href={studioWhatsApp.href} className="text-[#0a1020] font-bold">{studioWhatsApp.label}</a></p>
              </div>
            </div>
          </article>
        </section>

        {/* CTA */}
        <section className="py-20 container max-w-4xl text-center">
          <div className="bg-[#0a1020] text-white p-10 md:p-14 rounded-3xl relative overflow-hidden shadow-xl space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Have questions regarding our billing terms?
            </h2>
            <p className="text-[#aeb6c6] text-sm md:text-base max-w-lg mx-auto">
              Our support team is available during standard IST business hours to assist with any billing or invoice queries.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link href="/contact" className="btn btn-light">
                Contact Billing Support <span>↗</span>
              </Link>
              <Link href="/terms" className="btn btn-ghost">
                View Terms of Service <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
