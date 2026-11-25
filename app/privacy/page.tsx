import { pageMetadata } from "@/lib/agency";
import Link from "next/link";
import { studioWhatsApp } from "@/lib/studio-data";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import RevealObserver from "@/components/site/RevealObserver";
import { ShieldCheck, Lock, Eye, Database, Server, UserCheck, Phone, MapPin, Mail, FileText } from "lucide-react";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy policy",
  "Learn how Nanhu Interactive handles information from website visitors and project inquiries, and where to send a privacy request.",
);

export default function PrivacyPage() {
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
              <span></span> Privacy Standards & Data Protection
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Privacy Policy & <em className="font-serif italic text-[#ddffc0] font-normal">Data Security.</em>
            </h1>
            <p className="text-base md:text-xl text-[#aeb6c6] max-w-3xl leading-relaxed">
              This Privacy Policy explains how Nanhu Interactive collects, utilizes, processes, discloses, and safeguards personal data, project materials, and technical information in full compliance with applicable Indian data protection laws.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 container max-w-4xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#e6e8eb] pb-4 text-xs text-[#7a818e] font-mono gap-2">
            <span>LAST REVISED: {lastUpdated}</span>
            <span>DATA CONTROLLER: NANHU INTERACTIVE (INDIA)</span>
          </div>

          {/* Section 1: Information Collected */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2ea56f]">
              <Database className="w-4 h-4" />
              <span>SECTION 01</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">1. Information We Collect</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              We collect information that is strictly necessary to provide high-quality web design, engineering, and digital consulting services. The categories of information collected include:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#555e6c] pt-2">
              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1.5">
                <strong className="block text-[#0a1020] font-bold text-sm">Personal & Contact Details</strong>
                <span>Full name, business email address, domestic/international telephone number, company/organization name, and physical billing address submitted via contact forms or project discovery calls.</span>
              </div>
              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1.5">
                <strong className="block text-[#0a1020] font-bold text-sm">Project & Technical Assets</strong>
                <span>Brand collateral, design specifications, copywriting, API endpoints, wireframes, and project briefs shared for project estimation and milestone execution.</span>
              </div>
              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1.5">
                <strong className="block text-[#0a1020] font-bold text-sm">Transaction & Billing Data</strong>
                <span>Invoice reference numbers, payment timestamps, transaction amounts, and tax identifier numbers (e.g., GSTIN / VAT). Note: Sensitive payment instrument details (credit card numbers, CVVs, net-banking PINs) are processed directly by certified PCI-DSS Level 1 compliant payment gateways and are never stored on our servers.</span>
              </div>
              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1.5">
                <strong className="block text-[#0a1020] font-bold text-sm">Automated Technical Diagnostics</strong>
                <span>Non-sensitive browser user-agent, operating system, IP address, referral headers, and page latency telemetry collected to ensure website uptime and security integrity.</span>
              </div>
            </div>
          </article>

          {/* Section 2: Method of Collection */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5f72ff]">
              <Eye className="w-4 h-4" />
              <span>SECTION 02</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">2. Method of Information Collection</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              We collect information through transparent, voluntary, and automated methods:
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>Direct User Submissions:</strong> When you complete our contact or consultation intake forms, send emails to our support desk, or engage in project discovery calls.</li>
              <li><strong>Contractual Execution:</strong> When entering into Statements of Work (SOW), Non-Disclosure Agreements (NDAs), or milestone service contracts.</li>
              <li><strong>Automated Secure Logs:</strong> Standard web server requests and edge network diagnostics recorded when interacting with our digital interfaces.</li>
            </ul>
          </article>

          {/* Section 3: Purpose and Use of Information */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ff9f55]">
              <FileText className="w-4 h-4" />
              <span>SECTION 03</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">3. Purpose and Use of Collected Information</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Your information is processed for explicit, legitimate business purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>Service Delivery:</strong> To design, engineer, test, and deploy customized web applications, mobile software, and digital systems as contracted.</li>
              <li><strong>Client Communication:</strong> To provide sprint updates, coordinate milestone reviews, schedule video conferences, and deliver technical support.</li>
              <li><strong>Financial & Statutory Compliance:</strong> To issue GST-compliant invoices, verify transaction settlements, prevent fraud, and fulfill statutory tax obligations under Indian law.</li>
              <li><strong>Infrastructure Security:</strong> To protect our servers against malicious DDoS attacks, spam submissions, and unauthorized system access.</li>
            </ul>
          </article>

          {/* Section 4: Third-Party Disclosures & Methods */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#0a1020]">
              <Server className="w-4 h-4" />
              <span>SECTION 04</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">4. Parties to Whom Information is Disclosed & Methods of Disclosure</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Nanhu Interactive does not sell, rent, or monetize client personal data to third-party data brokers, advertising aggregators, or marketing networks. Information is disclosed solely to trusted partners under strict confidentiality agreements via encrypted API channels:
            </p>
            <div className="space-y-3 text-xs text-[#555e6c] pt-2">
              <div className="p-4 bg-[#fafbfc] rounded-xl border border-[#eef0f2] space-y-1">
                <div className="flex justify-between font-bold text-[#0a1020]">
                  <span>Payment Processors & Banking Partners</span>
                  <span className="text-[10px] font-mono text-[#5f72ff]">PCI-DSS Level 1</span>
                </div>
                <p>Disclosed securely via TLS 1.3 encrypted endpoints to process debit/credit cards, UPI, and bank transfers for invoice fulfillment.</p>
              </div>

              <div className="p-4 bg-[#fafbfc] rounded-xl border border-[#eef0f2] space-y-1">
                <div className="flex justify-between font-bold text-[#0a1020]">
                  <span>Cloud Hosting & Edge Infrastructure (Vercel Inc.)</span>
                  <span className="text-[10px] font-mono text-[#2ea56f]">SOC 2 Type II</span>
                </div>
                <p>Disclosed to manage edge application hosting, automated build deployment, and high-availability global content delivery.</p>
              </div>

              <div className="p-4 bg-[#fafbfc] rounded-xl border border-[#eef0f2] space-y-1">
                <div className="flex justify-between font-bold text-[#0a1020]">
                  <span>Statutory & Law Enforcement Authorities</span>
                  <span className="text-[10px] font-mono text-[#ff9f55]">Legal Requirement</span>
                </div>
                <p>Disclosed only when strictly mandated by applicable laws, formal court orders, or government regulations in India.</p>
              </div>
            </div>
          </article>

          {/* Section 5: Security Practices & Safeguards */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2ea56f]">
              <Lock className="w-4 h-4" />
              <span>SECTION 05</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">5. Security Practices & Safeguards</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              In accordance with Section 43A of the Information Technology Act, 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (SPDI Rules), we maintain comprehensive technical, organizational, and physical safeguards:
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>End-to-End Encryption in Transit:</strong> All data transmissions across our platform are secured using modern TLS 1.3 cryptographic protocols with forced HTTPS and HSTS headers.</li>
              <li><strong>Access Control & Least Privilege:</strong> Source code repositories, client staging environments, and database credentials are restricted to authorized personnel via multi-factor authentication (MFA).</li>
              <li><strong>Isolated Staging Environments:</strong> Client builds are previewed on authenticated, private deployment preview URLs before production cutover.</li>
              <li><strong>Continuous Vulnerability Auditing:</strong> Regular automated security scanning of npm dependencies and codebases to eliminate supply-chain vulnerabilities.</li>
            </ul>
          </article>

          {/* Section 6: User Data Rights */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5f72ff]">
              <UserCheck className="w-4 h-4" />
              <span>SECTION 06</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">6. User Data Rights & Redressal</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              Under the Digital Personal Data Protection Act, 2023 (DPDPA) and international privacy frameworks, you hold the following rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs text-[#555e6c] leading-relaxed pl-1">
              <li><strong>Right to Access & Review:</strong> You may request a copy of the personal data we hold about you.</li>
              <li><strong>Right to Rectification:</strong> You may request the correction of inaccurate or incomplete data.</li>
              <li><strong>Right to Erasure:</strong> You may request the deletion of your personal data, subject to statutory tax and legal record-keeping retention requirements.</li>
            </ul>
          </article>

          {/* Section 7: Grievance Officer Details */}
          <article className="p-8 bg-white rounded-3xl border border-[#e6e8eb] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7a818e]">
              <ShieldCheck className="w-4 h-4" />
              <span>SECTION 07 · GRIEVANCE REDRESSAL</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0a1020] tracking-tight">7. Grievance Officer & Contact Information</h2>
            <p className="text-[#555e6c] text-sm leading-relaxed">
              In accordance with the Information Technology Act, 2000 and rules made thereunder, the details of the designated Grievance Officer for Nanhu Interactive are provided below:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono text-[#555e6c] pt-2">
              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1">
                <strong className="text-sm text-[#0a1020] block font-bold font-sans">Grievance Officer:</strong>
                <p><strong>Name:</strong> Nitin Kumar</p>
                <p><strong>Designation:</strong> Founder & Data Protection Officer</p>
                <p><strong>Email:</strong> <a href="mailto:grievance@nanhuinteractive.dev" className="text-[#0a1020] underline">grievance@nanhuinteractive.dev</a></p>
              </div>

              <div className="p-4 bg-[#f8f5ee] rounded-2xl border border-[#ece7dc] space-y-1">
                <strong className="text-sm text-[#0a1020] block font-bold font-sans">Support & Inquiries:</strong>
                <p>Studio: Nanhu Interactive</p>
                <p>Email: <a href="mailto:hello@nanhuinteractive.dev" className="text-[#0a1020] underline">hello@nanhuinteractive.dev</a></p>
                <p>Support: <a href={studioWhatsApp.href} className="text-[#0a1020] font-bold">{studioWhatsApp.label}</a></p>
              </div>
            </div>
          </article>
        </section>

        {/* CTA */}
        <section className="py-20 container max-w-4xl text-center">
          <div className="bg-[#0a1020] text-white p-10 md:p-14 rounded-3xl relative overflow-hidden shadow-xl space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Questions regarding privacy or data handling?
            </h2>
            <p className="text-[#aeb6c6] text-sm md:text-base max-w-lg mx-auto">
              We execute mutual confidentiality agreements (NDAs) before technical discovery begins.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link href="/contact" className="btn btn-light">
                Contact Privacy Desk <span>↗</span>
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
