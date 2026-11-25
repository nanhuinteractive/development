import { pageMetadata } from "@/lib/agency";
import Link from "next/link";
import { studioWhatsApp } from "@/lib/studio-data";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import RevealObserver from "@/components/site/RevealObserver";
import { ShieldCheck, Scale, FileText, RefreshCw, AlertCircle, Phone, MapPin, Mail } from "lucide-react";

export const metadata = pageMetadata(
  "/terms",
  "Terms of service",
  "Read the Nanhu Interactive terms for project scope, payments, intellectual property, cancellation and governing law.",
);

export default function TermsPage() {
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
              <span></span> Legal Terms & Commercial Conditions
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Terms of Service & <em className="font-serif italic text-[#ddffc0] font-normal">Client Agreement.</em>
            </h1>
            <p className="text-base md:text-xl text-[#aeb6c6] max-w-3xl leading-relaxed">
              These terms outline the contractual obligations, milestone payment schedules, intellectual property transfers, cancellation guidelines, and refund terms governing all engagements with Nanhu Interactive.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 container max-w-4xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#e6e8eb] pb-4 text-xs text-[#7a818e] font-mono gap-2">
            <span>LAST REVISED: {lastUpdated}</span>
            <span>GOVERNING JURISDICTION: INDIA</span>
          </div>

          {/* Section 1: Overview */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2ea56f]">
              <FileText className="w-4 h-4" />
              <span>SECTION 01</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">1. Acceptance of Terms & Service Scope</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              By commissioning services, approving a project proposal or Statement of Work (SOW), or paying an invoice to <strong>Nanhu Interactive</strong> (&quot;Studio&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), the client (&quot;Client&quot;, &quot;you&quot;) agrees to be bound by these Terms of Service.
            </p>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Nanhu Interactive provides bespoke digital services, including UI/UX design architecture, custom website development (Next.js, React, Tailwind CSS), mobile application engineering, conversion optimization, and technical advisory.
            </p>
          </article>

          {/* Section 2: Engagement & Milestones */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5f72ff]">
              <Scale className="w-4 h-4" />
              <span>SECTION 02</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">2. Project Milestones & Approvals</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Engagements follow a structured, phased delivery schedule (e.g., Discovery & Strategy, High-Fidelity Design, Frontend Engineering, Quality Assurance & Deployment).
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>Phased Approvals:</strong> Each project phase requires formal client review and written approval before work commences on subsequent phases.</li>
              <li><strong>Scope Changes:</strong> Any feature requests, architectural changes, or structural revisions outside the agreed Statement of Work will be quoted separately under a change order.</li>
              <li><strong>Client Assets & Feedback:</strong> Timely delivery depends on client-supplied copy, brand assets, credentials, and stage feedback within agreed turnaround windows.</li>
            </ul>
          </article>

          {/* Section 3: Billing & Payments */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ff9f55]">
              <ShieldCheck className="w-4 h-4" />
              <span>SECTION 03</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">3. Invoicing, Payments & Applicable Taxes</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Invoices are issued digitally and must be settled via supported payment gateways, bank wire (NEFT/RTGS/IMPS), UPI, or authorized international merchant channels.
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>Advance Booking Deposit:</strong> A deposit (typically 30% to 50% as specified in the SOW) is required to secure calendar scheduling and initiate sprint discovery.</li>
              <li><strong>Milestone Payments:</strong> Remaining payments are tied to tangible deliverables as outlined in the project quotation.</li>
              <li><strong>Taxes:</strong> All applicable Goods and Services Tax (GST) in India or statutory levies are clearly itemized on invoices.</li>
            </ul>
          </article>

          {/* Section 4: Cancellation Policy (MANDATORY DISTINCT SECTION) */}
          <article className="p-8 bg-white rounded-3xl border-2 border-[#ff9f55]/40 shadow-md space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ff9f55]">
              <AlertCircle className="w-4 h-4" />
              <span>SECTION 04 · MANDATORY POLICY</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">4. Cancellation Policy</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              We understand that commercial priorities can shift. In compliance with the Consumer Protection Act, 2019 and Indian commercial laws, project cancellations are governed by the following clear provisions:
            </p>
            <div className="space-y-3 text-xs text-[#555e6c] pt-2">
              <div className="p-4 bg-[#fff9f5] rounded-xl border border-[#ffe3d1] space-y-1">
                <strong className="text-[#0a1020] block font-bold">Cancellation Prior to Project Kickoff:</strong>
                <span>If a cancellation notice is submitted in writing within 24 hours of signing the SOW and prior to the commencement of design discovery, the engagement will be cancelled with a full refund of the deposit.</span>
              </div>

              <div className="p-4 bg-[#fff9f5] rounded-xl border border-[#ffe3d1] space-y-1">
                <strong className="text-[#0a1020] block font-bold">Cancellation During Active Project Sprints:</strong>
                <span>Either party may terminate an engagement with written notice. The Client is only liable for completed and approved milestones plus prorated labor for work-in-progress up to the notice date. Uncommenced future milestones are fully cancelled.</span>
              </div>

              <div className="p-4 bg-[#fff9f5] rounded-xl border border-[#ffe3d1] space-y-1">
                <strong className="text-[#0a1020] block font-bold">How to Request Cancellation:</strong>
                <span>To initiate a cancellation, submit written notice including your invoice/agreement ID to <strong className="text-[#0a1020] font-mono">hello@nanhuinteractive.dev</strong> or message our help desk at <a href={studioWhatsApp.href} className="text-[#0a1020] font-mono underline">{studioWhatsApp.label}</a>.</span>
              </div>
            </div>
          </article>

          {/* Section 5: Refund Policy (MANDATORY DISTINCT SECTION) */}
          <article className="p-8 bg-white rounded-3xl border-2 border-[#2ea56f]/40 shadow-md space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2ea56f]">
              <RefreshCw className="w-4 h-4" />
              <span>SECTION 05 · MANDATORY POLICY</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">5. Refund Policy & Processing Timelines</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Nanhu Interactive operates on transparent, fair-billing principles abiding by Indian commercial and consumer protection regulations:
            </p>
            <div className="space-y-3 text-xs text-[#555e6c] pt-2">
              <div className="p-4 bg-[#f0fdf4] rounded-xl border border-[#bbf7d0] space-y-1">
                <strong className="text-[#0a1020] block font-bold">Refund Eligibility:</strong>
                <span>Eligible refunds include unspent milestone advances, duplicate transactions, or mutually agreed contract terminations for uncommenced project phases.</span>
              </div>

              <div className="p-4 bg-[#f0fdf4] rounded-xl border border-[#bbf7d0] space-y-1">
                <strong className="text-[#0a1020] block font-bold">Non-Refundable Items:</strong>
                <span>Fees for successfully completed and approved milestone deliverables, third-party domain registrations, dedicated server hosting, and font software licensing are non-refundable once acquired on the Client&apos;s behalf.</span>
              </div>

              <div className="p-4 bg-[#f0fdf4] rounded-xl border border-[#bbf7d0] space-y-1">
                <strong className="text-[#0a1020] block font-bold">Refund Processing Timeline (5–7 Business Days):</strong>
                <span>Once an eligible refund is verified and approved, it will be initiated immediately and processed within <strong>5 to 7 business days</strong> back to the original payment method (Bank Account, UPI, Debit/Credit Card).</span>
              </div>
            </div>
            <p className="text-xs text-[#555e6c]">
              For detailed terms, see our dedicated <Link href="/refund-policy" className="text-[#0a1020] underline font-semibold">Cancellation & Refund Policy</Link> page.
            </p>
          </article>

          {/* Section 6: Intellectual Property */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2ea56f]">
              <FileText className="w-4 h-4" />
              <span>SECTION 06</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">6. Intellectual Property & 100% Code Ownership</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Upon receipt of final milestone payment, Nanhu Interactive assigns <strong>100% exclusive ownership</strong> of all custom source code, repositories, graphic layouts, and bespoke digital assets created for the Client.
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>Zero Vendor Lock-In:</strong> You receive complete clean repository access, deployment scripts, and Figma source files.</li>
              <li><strong>Client Pre-Existing Materials:</strong> All pre-existing trademarks, branding, copy, and materials provided by the Client remain the Client&apos;s sole property.</li>
              <li><strong>Studio Portfolio Rights:</strong> Unless subject to a specific NDA restriction, the Studio reserves the right to showcase approved publicly launched deliverables in its client portfolio.</li>
            </ul>
          </article>

          {/* Section 7: Warranties & Post-Launch Support */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5f72ff]">
              <ShieldCheck className="w-4 h-4" />
              <span>SECTION 07</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">7. Warranties & 30-Day Bug-Fix Support</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              All production websites delivered by Nanhu Interactive include a standard <strong>30-day post-launch warranty</strong> covering critical defect rectification, layout alignment adjustments, and responsive bug fixes at zero additional cost.
            </p>
          </article>

          {/* Section 8: Governing Law & Jurisdiction */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#0a1020]">
              <Scale className="w-4 h-4" />
              <span>SECTION 08 · GOVERNING JURISDICTION</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">8. Governing Law & Dispute Resolution</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              These Terms of Service and all related agreements shall be governed by, construed, and enforced in accordance with the <strong>laws of the Republic of India</strong>, without regard to its conflict of law principles.
            </p>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              In the event of any controversy, claim, or dispute arising out of or relating to these terms, the parties agree to first seek amicable resolution through good-faith executive discussion. If unresolved, the dispute shall be subject to the exclusive jurisdiction of the competent courts located in <strong>Gurugram / New Delhi, India</strong>.
            </p>
          </article>

          {/* Section 9: Contact & Grievance */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7a818e]">
              <Phone className="w-4 h-4" />
              <span>SECTION 09</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">9. Registered Contact & Inquiries</h2>
            <div className="text-xs font-mono text-[#555e6c] pt-2">
              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1">
                <strong className="text-sm text-[#0a1020] block font-bold font-sans">Communication Channels:</strong>
                <p>Support: <a href={studioWhatsApp.href} className="text-[#0a1020] font-bold">{studioWhatsApp.label}</a></p>
                <p>Email: <a href="mailto:hello@nanhuinteractive.dev" className="text-[#0a1020] underline">hello@nanhuinteractive.dev</a></p>
                <p>Support: <a href="mailto:support@nanhuinteractive.dev" className="text-[#0a1020] underline">support@nanhuinteractive.dev</a></p>
              </div>
            </div>
          </article>
        </section>

        {/* CTA */}
        <section className="py-20 container max-w-4xl text-center">
          <div className="bg-[#0a1020] text-white p-10 md:p-14 rounded-3xl relative overflow-hidden shadow-xl space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Ready to discuss your project scope?
            </h2>
            <p className="text-[#aeb6c6] text-sm md:text-base max-w-lg mx-auto">
              We provide fixed-price milestone agreements with clear deliverables and total transparency.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link href="/#contact" className="btn btn-light">
                Start a Project <span>↗</span>
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Contact Support Desk <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
