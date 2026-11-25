"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { AlertTriangle, ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, Code2, Copy, Cpu, Database, Eye, Globe, Lock, Play, Server, Shield, ShieldAlert, ShieldCheck, Sparkles, Terminal, Zap } from "lucide-react";

export default function NorthstarSecurityPage() {
  // Threat dashboard interactive state
  const [selectedIncident, setSelectedIncident] = useState(0);
  const [isRemediating, setIsRemediating] = useState(false);
  const [remediated, setRemediated] = useState(false);

  // API docs tab state
  const [apiTab, setApiTab] = useState<"curl" | "ts" | "py">("ts");
  const [copied, setCopied] = useState(false);

  const incidents = [
    {
      id: "INC-8902",
      title: "Anomalous IAM Privilege Escalation",
      severity: "CRITICAL",
      service: "AWS IAM / Production Kubernetes",
      time: "2m ago",
      blastRadius: "4 Microservices / 1 S3 Bucket",
      context: "Service account token assumed AdministratorAccess from unrecognized IP (194.26.29.x). Attempting egress to external bucket.",
    },
    {
      id: "INC-8901",
      title: "Unencrypted Cloud Storage Bucket Exposed",
      severity: "HIGH",
      service: "GCP Cloud Storage",
      time: "14m ago",
      blastRadius: "1 Public Bucket / Sensitive Assets",
      context: "Public allUsers read permission attached via modified IAM policy. Auto-quarantine policy ready to trigger.",
    },
    {
      id: "INC-8898",
      title: "Suspicious Outbound Port Scan",
      severity: "MEDIUM",
      service: "Azure VM Cluster (East US)",
      time: "1h ago",
      blastRadius: "2 Worker Nodes",
      context: "Node egress traffic Spike detected across TCP port 445/139. Security group isolation recommended.",
    },
  ];

  const currentInc = incidents[selectedIncident];

  const handleRemediate = () => {
    setIsRemediating(true);
    setTimeout(() => {
      setIsRemediating(false);
      setRemediated(true);
    }, 1200);
  };

  const codeSnippets = {
    ts: `import { NorthstarClient } from "@northstar/security-sdk";

const northstar = new NorthstarClient({ apiKey: "nstar_live_concept" });

// Stream real-time cloud workload telemetry & policy violations
const stream = await northstar.incidents.subscribe({
  environment: "production",
  minSeverity: "HIGH",
  autoQuarantine: true,
});

stream.on("incident", async (incident) => {
  console.log(\`[ALERT \${incident.id}] \${incident.title} (Blast: \${incident.blastRadius})\`);
  await incident.isolateNode({ revokeCredentials: true });
});`,

    py: `from northstar_security import NorthstarClient

client = NorthstarClient(api_key="nstar_live_concept")

# Inspect active cloud security blast radius
incident = client.incidents.get("INC-8902")
print(f"Incident: {incident.title} - Severity: {incident.severity}")

# Trigger automated credential revocation
response = incident.isolate(revoke_iam_tokens=True)
print(f"Status: {response.status}")`,

    curl: `curl -X POST https://api.northstar-security.io/v1/incidents/INC-8902/quarantine \\
  -H "Authorization: Bearer nstar_live_concept" \\
  -H "Content-Type: application/json" \\
  -d '{
    "revokeActiveSessions": true,
    "applySecurityGroup": "sg-isolated-containment"
  }'`,
  };

  return (
    <div className="n-demo-page min-h-screen bg-[#060911] text-[#e2e8f0] font-sans antialiased selection:bg-[#2563eb]/30 selection:text-[#fff]">
      <ConceptBanner conceptName="Northstar Security" industry="Enterprise Cloud Detection & Response" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#060911]/90 backdrop-blur-md border-b border-white/10 pt-4 pb-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] flex items-center justify-center text-white font-mono font-bold text-sm shadow-lg shadow-[#2563eb]/20">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-mono tracking-wider text-base font-bold text-white block leading-none">NORTHSTAR</span>
              <span className="text-[9px] font-mono tracking-widest text-[#38bdf8] uppercase block">Security Platform</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono text-[#8b95a8]">
            <a href="#dashboard" className="hover:text-white transition-colors">THREAT DASHBOARD</a>
            
            <a href="#developers" className="hover:text-white transition-colors">API & SDK</a>
            <a href="#compliance" className="hover:text-white transition-colors">COMPLIANCE</a>
          </nav>

          <a
            href="#dashboard"
            className="px-4 py-2 rounded-lg bg-[#2563eb] text-white font-mono font-bold text-xs hover:bg-[#1d4ed8] transition-all flex items-center gap-1.5 shadow-md shadow-[#2563eb]/25"
          >
            <span>EXPLORE PLATFORM</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-20 px-6 md:px-12 relative overflow-hidden border-b border-white/5">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#2563eb]/15 blur-[140px] pointer-events-none rounded-full"></div>

          <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SELF-INITIATED CONCEPT · ENTERPRISE CYBERSECURITY SAAS</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] text-white">
              See threats earlier. <br />
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#2563eb] to-[#10b981] bg-clip-text text-transparent">
                Respond with context.
              </span>
            </h1>

            <p className="text-sm md:text-base text-[#919bb0] max-w-2xl mx-auto leading-relaxed">
              Unified cloud detection, graph-based blast radius mapping, and automated containment across multi-cloud workloads, Kubernetes clusters, and IAM perimeters.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 font-mono text-xs">
              <a
                href="#dashboard"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white text-black font-bold hover:bg-[#e4e6ea] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Terminal className="w-4 h-4" />
                <span>Launch Threat Console Demo</span>
              </a>
              <a
                href="#developers"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>Inspect SDK & API</span>
                <ChevronRight className="w-4 h-4 text-[#38bdf8]" />
              </a>
            </div>

            {/* Architecture Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-white/10 font-mono text-left">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">DETECTION ENGINE</span>
                <strong className="text-xl md:text-2xl text-white font-bold">&lt;15 Sec</strong>
                <span className="text-[10px] text-[#10b981] block mt-1">● Real-Time Graph Ingestion</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">CONTAINMENT SPEED</span>
                <strong className="text-xl md:text-2xl text-[#38bdf8] font-bold">1-Click</strong>
                <span className="text-[10px] text-[#7f899b] block mt-1">Automated Playbooks</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">CLOUD AGENTS</span>
                <strong className="text-xl md:text-2xl text-white font-bold">Agentless</strong>
                <span className="text-[10px] text-[#7f899b] block mt-1">API & eBPF Telemetry</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#7f899b] block uppercase">COMPLIANCE ENGINE</span>
                <strong className="text-xl md:text-2xl text-white font-bold">Continuous</strong>
                <span className="text-[10px] text-[#10b981] block mt-1">Audit-Ready Telemetry</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#7f899b] pt-1">
              *Fictional cybersecurity product interface. Metrics and incident descriptions are illustrative simulations.
            </p>
          </div>
        </section>

        {/* Live Threat & Incident Dashboard Demo */}
        <section id="dashboard" className="py-24 px-6 md:px-12 bg-[#090d18] border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#38bdf8] tracking-widest uppercase block font-bold">01 / INCIDENT RESPONSE CONSOLE</span>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">Interactive Threat Dashboard</h2>
              <p className="text-xs md:text-sm text-[#8b95a8] max-w-xl mx-auto">
                Demonstrating graph-based attack path analysis, blast radius containment, and simulated 1-click remediation.
              </p>
            </div>

            <div className="p-6 md:p-8 bg-[#0c101c] border border-white/10 rounded-2xl space-y-6 shadow-2xl font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444] animate-pulse"></span>
                  <strong className="text-sm text-white">LIVE SECURITY INCIDENTS (SIMULATION)</strong>
                </div>
                <span className="text-[10px] text-[#8b95a8]">Source: AWS GuardDuty & eBPF Telemetry</span>
              </div>

              {/* Incidents Row & Details Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Incidents List */}
                <div className="lg:col-span-5 space-y-2">
                  {incidents.map((inc, idx) => (
                    <button
                      key={inc.id}
                      onClick={() => {
                        setSelectedIncident(idx);
                        setRemediated(false);
                      }}
                      className={`w-full p-4 rounded-xl border text-left transition-all space-y-1 ${
                        selectedIncident === idx
                          ? "bg-[#2563eb]/20 border-[#2563eb] text-white"
                          : "bg-white/5 border-white/5 text-[#8b95a8] hover:border-white/15"
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-bold text-white">{inc.id}</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          inc.severity === "CRITICAL" ? "bg-[#ef4444]/20 text-[#ef4444]" : "bg-[#f59e0b]/20 text-[#f59e0b]"
                        }`}>{inc.severity}</span>
                      </div>
                      <strong className="text-xs text-white block">{inc.title}</strong>
                      <span className="text-[10px] text-[#7f899b] block">{inc.service} · {inc.time}</span>
                    </button>
                  ))}
                </div>

                {/* Selected Incident Detail Card */}
                <div className="lg:col-span-7 p-6 bg-[#070a12] rounded-xl border border-white/10 space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] text-[#7f899b]">
                      <span>INCIDENT CONTEXT</span>
                      <span>STATUS: {remediated ? "QUARANTINED" : "ACTIVE INVESTIGATION"}</span>
                    </div>
                    <h3 className="text-base font-bold text-white">{currentInc.title}</h3>
                    <p className="text-xs text-[#919bb0] font-sans leading-relaxed">{currentInc.context}</p>
                  </div>

                  <div className="p-3 bg-white/5 rounded-xl space-y-1.5 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-[#7f899b]">Estimated Blast Radius:</span>
                      <strong className="text-[#38bdf8]">{currentInc.blastRadius}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#7f899b]">Affected Environment:</span>
                      <strong className="text-white">{currentInc.service}</strong>
                    </div>
                  </div>

                  {remediated ? (
                    <div className="p-4 bg-[#10b981]/10 border border-[#10b981]/30 rounded-xl text-center space-y-1 text-[#10b981]">
                      <CheckCircle2 className="w-6 h-6 mx-auto" />
                      <strong className="block text-white">Containment Executed (Demo)</strong>
                      <p className="text-[10px] text-[#919bb0]">
                        IAM session revoked and security group egress isolated in 420ms.
                      </p>
                    </div>
                  ) : (
                    <button
                      onClick={handleRemediate}
                      disabled={isRemediating}
                      className="w-full py-3 rounded-xl bg-[#2563eb] text-white font-bold hover:bg-[#1d4ed8] transition-all flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>{isRemediating ? "Executing Containment..." : "Trigger Automated Quarantine (Demo)"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Developer API & Webhook Explorer */}
        <section id="developers" className="py-24 px-6 md:px-12 bg-[#060911] border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#38bdf8] tracking-widest uppercase block font-bold">02 / DEVELOPER INTEGRATION</span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Programmable Security Workflows</h2>
              </div>

              {/* Language Switcher */}
              <div className="flex bg-[#0c101c] p-1 rounded-xl border border-white/10 text-xs font-mono">
                {(["ts", "py", "curl"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setApiTab(l)}
                    className={`px-3 py-1.5 rounded-lg transition-all uppercase ${
                      apiTab === l ? "bg-[#2563eb] text-white font-bold" : "text-[#8b95a8] hover:text-white"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Snippet Box */}
            <div className="rounded-2xl border border-white/10 bg-[#070a12] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 bg-[#0c101c] border-b border-white/5 text-xs font-mono text-[#7a8599]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
                  <span className="text-white/60">northstar-telemetry.{apiTab === "curl" ? "sh" : apiTab}</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(codeSnippets[apiTab]);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#10b981]" />
                      <span className="text-[#10b981]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy SDK Snippet</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-6 text-xs md:text-sm font-mono overflow-x-auto text-[#cbd5e1] leading-relaxed">
                <code>{codeSnippets[apiTab]}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Compliance Workflow Section */}
        <section id="compliance" className="py-24 px-6 md:px-12 bg-[#090d18] border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#38bdf8] tracking-widest uppercase block font-bold">03 / CONTINUOUS GOVERNANCE</span>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">Designed for Compliance Workflows</h2>
              <p className="text-xs md:text-sm text-[#8b95a8] max-w-xl mx-auto">
                Continuous evidence gathering and control verification to accelerate enterprise SOC 2, ISO 27001, and HIPAA audit cycles.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-6 bg-[#0c101c] rounded-2xl border border-white/10 space-y-3">
                <ShieldCheck className="w-6 h-6 text-[#10b981]" />
                <strong className="text-sm text-white block">SOC 2 Type II Support</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Automated IAM access reviews, MFA enforcement validation, and continuous posture reporting.
                </p>
              </div>
              <div className="p-6 bg-[#0c101c] rounded-2xl border border-white/10 space-y-3">
                <Lock className="w-6 h-6 text-[#38bdf8]" />
                <strong className="text-sm text-white block">HIPAA / Data Privacy</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Real-time detection of unencrypted ePHI storage and misconfigured S3/Blob access controls.
                </p>
              </div>
              <div className="p-6 bg-[#0c101c] rounded-2xl border border-white/10 space-y-3">
                <Server className="w-6 h-6 text-[#2563eb]" />
                <strong className="text-sm text-white block">ISO 27001 Controls</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Immutable audit log retention and cryptographically verifiable system telemetry exports.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-gradient-to-b from-[#0c101c] to-[#060911] border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/20 text-xs font-mono text-[#38bdf8]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold uppercase text-white">
              Communicating enterprise cloud security?
            </h2>
            <p className="text-xs md:text-sm text-[#919bb0] leading-relaxed max-w-xl mx-auto">
              We design technical, high-assurance web platforms for cybersecurity vendors and developer tools that build immediate trust with CISOs and engineers.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-mono text-xs">
              <Link
                href="/#contact"
                className="px-6 py-3.5 rounded-xl bg-[#2563eb] text-white font-bold hover:bg-[#1d4ed8] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss a Security SaaS Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/northstar"
                className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Northstar Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#7f899b]">
              <Link href="/concepts/calder-rowe" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Calder & Rowe
              </Link>
              <Link href="/concepts/forme45" className="text-[#ddffc0] hover:underline flex items-center gap-1">
                Next: Forme 45 (Wellness) <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#04060b] border-t border-white/5 text-[11px] font-mono text-[#555e6c]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-wider block font-bold">NORTHSTAR SECURITY INC.</span>
              <span>Fictional Cybersecurity SaaS · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#38bdf8] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 text-[10px] text-[#484f5e] leading-relaxed">
            <strong className="text-[#7f899b]">Concept Disclaimer:</strong> Northstar Security is a fictional enterprise cybersecurity company created as a self-initiated design and engineering concept by Nanhu Interactive. All attack simulations, containment graphs, SDK APIs, and telemetry data are simulated and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
