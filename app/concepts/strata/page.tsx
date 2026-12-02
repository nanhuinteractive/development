"use client";

import { useState } from "react";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Copy, Cpu, Database, Gauge, Layers, Play, Sparkles, Terminal, Zap } from "lucide-react";

export default function StrataEnginePage() {
  // Code switcher state
  const [lang, setLang] = useState<"ts" | "py" | "go" | "rust" | "curl">("ts");
  const [copied, setCopied] = useState(false);

  // Latency benchmark interactive state
  const [isRunningBench, setIsRunningBench] = useState(false);
  const [benchCompleted, setBenchCompleted] = useState(false);

  // Pricing calculator state
  const [queries, setQueries] = useState(10); // in millions

  const [jurisdiction, setJurisdiction] = useState("EU");
  const [matches, setMatches] = useState<string[] | null>(null);
  const codeSnippets = {
    ts: `import { StrataClient } from "@strata-ai/sdk";

const strata = new StrataClient({ apiKey: "strata_concept_live" });

// Real-time sub-5ms hybrid vector query demonstration
const results = await strata.query({
  collection: "legal_corpus_v3",
  vector: [0.042, -0.198, 0.812, ...embedding],
  topK: 5,
  filter: { jurisdiction: "EU", status: "active" },
  hybridAlpha: 0.75, // 75% dense vector, 25% sparse BM25
});

console.log(\`Retrieved \${results.matches.length} matches in \${results.latencyMs}ms\`);`,

    py: `from strata_engine import StrataClient

strata = StrataClient(api_key="strata_concept_live")

# Real-time sub-5ms hybrid vector query demonstration
results = strata.query(
    collection="legal_corpus_v3",
    vector=embedding_tensor,
    top_k=5,
    filter={"jurisdiction": "EU", "status": "active"},
    hybrid_alpha=0.75
)

print(f"Retrieved {len(results.matches)} matches in {results.latency_ms}ms")`,

    go: `package main

import (
    "context"
    "fmt"
    "github.com/strata-ai/strata-go"
)

func main() {
    client := strata.NewClient("strata_concept_live")
    res, _ := client.Query(context.Background(), &strata.QueryParams{
        Collection: "legal_corpus_v3",
        Vector:     embeddingSlice,
        TopK:       5,
    })
    fmt.Printf("Matches: %d in %.2fms\\n", len(res.Matches), res.LatencyMs)
}`,

    rust: `use strata_sdk::Client;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new("strata_concept_live")?;
    let results = client.query("legal_corpus_v3")
        .vector(&embedding_vec)
        .top_k(5)
        .execute()
        .await?;
    println!("Retrieved {} matches in {:?}", results.len(), results.latency());
    Ok(())
}`,

    curl: `curl -X POST https://api.strata-engine.io/v1/collections/legal_corpus_v3/query \\
  -H "Authorization: Bearer strata_concept_live" \\
  -H "Content-Type: application/json" \\
  -d '{
    "vector": [0.042, -0.198, 0.812],
    "topK": 5,
    "filter": { "jurisdiction": "EU" }
  }'`,
  };

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippets[lang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runBenchmark = () => {
    setIsRunningBench(true);
    setBenchCompleted(false);
    setTimeout(() => {
      setIsRunningBench(false);
      setBenchCompleted(true);
    }, 1200);
  };

  // Pricing calculations
  const strataCost = Math.round(queries * 4.5 + 49);
  const awsCost = Math.round(queries * 18.2 + 280);
  const savings = awsCost - strataCost;

  return (
    <div className="n-demo-page min-h-screen bg-[#06080e] text-[#e3e8f4] font-sans antialiased selection:bg-[#5f72ff]/30 selection:text-[#fff]">
      <ConceptBanner conceptName="Strata Engine" industry="B2B AI Infrastructure Concept" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#06080e]/90 backdrop-blur-md border-b border-white/10 pt-4 pb-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#5f72ff] to-[#00f2fe] flex items-center justify-center text-black font-mono font-bold text-sm shadow-lg shadow-[#5f72ff]/20">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <div>
              <span className="font-mono tracking-wider text-base font-bold text-white block leading-none">STRATA.IO</span>
              <span className="text-[9px] font-mono tracking-widest text-[#5f72ff] uppercase block">Vector Concept Platform</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono text-[#8b95a8]">
            <a href="#quickstart" className="hover:text-white transition-colors">SDK QUICKSTART</a>
            <a href="#benchmarks" className="hover:text-white transition-colors">SIMULATED BENCHMARKS</a>
            <a href="#architecture" className="hover:text-white transition-colors">GPU PIPELINE</a>
            <a href="#pricing" className="hover:text-white transition-colors">CALCULATOR</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#quickstart"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white font-mono text-xs font-medium transition-all"
            >
              Docs ↗
            </a>
            <a
              href="#pricing"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#5f72ff] to-[#00f2fe] text-black font-mono font-bold text-xs hover:opacity-95 transition-all shadow-md shadow-[#5f72ff]/25"
            >
              Simulate API Key
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-20 px-6 md:px-12 relative overflow-hidden border-b border-white/5">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#5f72ff]/15 blur-[140px] pointer-events-none rounded-full"></div>

          <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00f2fe]">
              <Gauge className="w-3.5 h-3.5" />
              <span>Strata Engine Concept · Designed for Lower-Latency AI Retrieval</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] text-white">
              The real-time vector database <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#5f72ff] via-[#00f2fe] to-[#b8ff72] bg-clip-text text-transparent">
                built for high-throughput AI.
              </span>
            </h1>

            <p className="text-sm md:text-base text-[#919bb0] max-w-2xl mx-auto leading-relaxed">
              Designed around lower-latency, infrastructure-efficient AI retrieval. Explores instant hybrid dense-sparse vector search, shard rebalancing, and distributed SIMD GPU indexing.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 font-mono text-xs">
              <a
                href="#quickstart"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white text-black font-bold hover:bg-[#e4e6ea] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Terminal className="w-4 h-4" />
                <span>Explore Interactive Terminal</span>
              </a>
              <a
                href="#benchmarks"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>View Performance Demo</span>
                <ChevronRight className="w-4 h-4 text-[#00f2fe]" />
              </a>
            </div>

            {/* Quick Install Strip */}
            <div className="pt-8 max-w-md mx-auto">
              <div className="p-3 rounded-xl bg-[#0b0f19] border border-white/10 flex items-center justify-between text-xs font-mono text-[#8b95a8]">
                <div className="flex items-center gap-2">
                  <span className="text-[#00f2fe]">$</span>
                  <span>npm install @strata-ai/sdk</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText("npm install @strata-ai/sdk");
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                  className="p-1 hover:text-white transition-colors"
                  title="Copy command"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#2ea56f]" /> : <Copy className="w-3.5 h-3.5 text-[#8b95a8]" />}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Multi-Language Code Section */}
        <section id="quickstart" className="py-24 px-6 md:px-12 bg-[#0a0d17] border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#00f2fe] tracking-widest uppercase block">01 / DEVELOPER EXPERIENCE</span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Three Lines to Production</h2>
              </div>

              {/* Language Switcher */}
              <div className="flex bg-[#06080e] p-1 rounded-xl border border-white/10 text-xs font-mono">
                {(["ts", "py", "go", "rust", "curl"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-3 py-1.5 rounded-lg transition-all uppercase ${
                      lang === l ? "bg-[#5f72ff] text-white font-bold" : "text-[#8b95a8] hover:text-white"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Frame */}
            <div className="rounded-2xl border border-white/10 bg-[#05070d] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 bg-[#0a0e1a] border-b border-white/5 text-xs font-mono text-[#7a8599]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56]/80"></span>
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e]/80"></span>
                    <span className="w-3 h-3 rounded-full bg-[#27c93f]/80"></span>
                  </div>
                  <span className="ml-2 text-white/60">strata-query-example.{lang === "curl" ? "sh" : lang}</span>
                </div>

                <button
                  onClick={copyCode}
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2ea56f]" />
                      <span className="text-[#2ea56f]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Snippet</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-6 md:p-8 text-xs md:text-sm font-mono overflow-x-auto text-[#cbd5e1] leading-relaxed">
                <code>{codeSnippets[lang]}</code>
              </pre>
              <form className="p-5 space-y-3" onSubmit={event => {
                event.preventDefault();
                const collection = [{id:"clause-104",region:"EU"},{id:"clause-207",region:"US"},{id:"clause-312",region:"EU"}];
                setMatches(collection.filter(doc => doc.region === jurisdiction).slice(0,2).map(doc => doc.id));
              }}>
                <label className="block">Local collection sample · Jurisdiction <select className="bg-slate-900 p-2" value={jurisdiction} onChange={event => {setJurisdiction(event.target.value);setMatches(null);}}><option>EU</option><option>US</option></select></label>
                <button className="border rounded px-3 py-2">Run sample query</button>
                <p aria-live="polite">{matches && "Matching document IDs · " + matches.join(", ")}</p>
              </form>
            </div>
          </div>
        </section>

        {/* Live Interactive Benchmark Visualizer */}
        <section id="benchmarks" className="py-24 px-6 md:px-12 border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#5f72ff] tracking-widest uppercase block">02 / INTERFACE DEMONSTRATION</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Illustrative Performance Visualization</h2>
              <p className="text-xs md:text-sm text-[#8b95a8] max-w-xl mx-auto">
                Simulated values shown for interface demonstration. Not production benchmark results.
              </p>
            </div>

            <div className="p-8 bg-[#0a0d17] border border-white/10 rounded-2xl space-y-8 shadow-xl">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <strong className="text-sm font-mono text-white block">Interactive Query Latency Model</strong>
                  <span className="text-xs text-[#7a8599] font-mono">Simulated comparison on 1024-dim cosine embeddings</span>
                </div>
                <button
                  onClick={runBenchmark}
                  disabled={isRunningBench}
                  className="px-5 py-2.5 rounded-xl bg-white text-black font-mono font-bold text-xs hover:bg-[#e4e6ea] disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>{isRunningBench ? "Simulating Latency Runs..." : "Run Interface Latency Test"}</span>
                </button>
              </div>

              {/* Benchmark Bars */}
              <div className="space-y-6 font-mono text-xs">
                {/* Strata Engine */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#00f2fe]"></span> Concept Engine (GPU-Quantized)
                    </span>
                    <strong className="text-[#00f2fe] text-sm font-bold">3.8 ms (Simulated p99)</strong>
                  </div>
                  <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r from-[#5f72ff] to-[#00f2fe] transition-all duration-1000 ${
                        isRunningBench ? "w-0" : "w-[12%]"
                      }`}
                    ></div>
                  </div>
                </div>

                {/* Managed Vector Service */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[#8b95a8]">Typical Managed Vector Service</span>
                    <strong className="text-[#8b95a8]">42.5 ms (Simulated p99)</strong>
                  </div>
                  <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-[#8b95a8]/40 transition-all duration-1000 ${
                        isRunningBench ? "w-0" : "w-[62%]"
                      }`}
                    ></div>
                  </div>
                </div>

                {/* General Purpose Implementation */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[#8b95a8]">General-Purpose Vector Implementation</span>
                    <strong className="text-[#8b95a8]">68.0 ms (Simulated p99)</strong>
                  </div>
                  <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-[#8b95a8]/25 transition-all duration-1000 ${
                        isRunningBench ? "w-0" : "w-[94%]"
                      }`}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="text-[11px] font-mono text-[#7a8599] text-center pt-2">
                *Simulated values shown for interface demonstration. Not production benchmark results.
              </div>
            </div>
          </div>
        </section>

        {/* Distributed Architecture Pipeline */}
        <section id="architecture" className="py-24 px-6 md:px-12 bg-[#080b12] border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#00f2fe] tracking-widest uppercase block">03 / ARCHITECTURE CONCEPT</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">How High-Throughput Retrieval is Structured</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
              <div className="p-6 bg-[#0c101c] rounded-2xl border border-white/10 space-y-3">
                <Database className="w-6 h-6 text-[#5f72ff]" />
                <strong className="text-sm text-white block">1. Zero-Copy Ingest</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Memory-mapped ring buffers allow high write throughput without locking active read index branches.
                </p>
              </div>

              <div className="p-6 bg-[#0c101c] rounded-2xl border border-white/10 space-y-3">
                <Cpu className="w-6 h-6 text-[#00f2fe]" />
                <strong className="text-sm text-white block">2. SIMD Vector Math</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  AVX-512 and Apple Metal accelerated kernels calculate cosine and dot-product similarity in bare metal.
                </p>
              </div>

              <div className="p-6 bg-[#0c101c] rounded-2xl border border-white/10 space-y-3">
                <Layers className="w-6 h-6 text-[#b8ff72]" />
                <strong className="text-sm text-white block">3. Hybrid Sparse-Dense</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Combine exact keyword BM25 filtering with semantic embeddings in a single unified index scan.
                </p>
              </div>

              <div className="p-6 bg-[#0c101c] rounded-2xl border border-white/10 space-y-3">
                <Gauge className="w-6 h-6 text-[#d4af37]" />
                <strong className="text-sm text-white block">4. Multi-Region Anycast</strong>
                <p className="text-[#8b95a8] text-xs font-sans leading-relaxed">
                  Read replicas auto-scale across global edge regions for low-latency worldwide user experiences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Calculator Section */}
        <section id="pricing" className="py-24 px-6 md:px-12 border-b border-white/5">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-[#5f72ff] tracking-widest uppercase block">04 / PRICING CALCULATOR DEMO</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Illustrative Infrastructure Cost Comparison</h2>
              <p className="text-xs md:text-sm text-[#8b95a8] max-w-xl mx-auto">
                Concept positioning explores how infrastructure efficiency and usage-based compute tiers could be communicated to technical buyers.
              </p>
            </div>

            <div className="p-8 md:p-10 bg-gradient-to-br from-[#0e1220] to-[#06080e] rounded-3xl border border-[#5f72ff]/30 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-[#8b95a8]">SIMULATED MONTHLY VECTOR QUERIES</span>
                    <strong className="text-lg text-white font-bold">{queries} Million Queries</strong>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    step={1}
                    value={queries}
                    onChange={(e) => setQueries(Number(e.target.value))}
                    className="w-full accent-[#00f2fe] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#555e6c] font-mono">
                    <span>1M Queries</span>
                    <span>50M</span>
                    <span>100M Queries</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 font-mono text-xs pt-4 border-t border-white/10">
                  <div className="p-3 bg-white/5 rounded-xl">
                    <span className="text-[10px] text-[#8b95a8] block">BASE CLUSTER FEE</span>
                    <strong className="text-white">$49/mo (Simulated)</strong>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl">
                    <span className="text-[10px] text-[#8b95a8] block">RATE PER 1M QUERIES</span>
                    <strong className="text-[#00f2fe]">$4.50 / Million</strong>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 bg-black/40 rounded-2xl border border-white/10 space-y-6 text-center">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-[#7a8599] uppercase block">SIMULATED STRATA COST</span>
                  <div className="text-4xl md:text-5xl font-mono font-bold text-white">
                    ${strataCost} <span className="text-xs text-[#8b95a8] font-normal">/ month</span>
                  </div>
                  <span className="text-xs font-mono text-[#2ea56f] block pt-1">
                    Simulated model: Illustrative cost comparison
                  </span>
                </div>

                <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#5f72ff] to-[#00f2fe] text-black font-mono font-bold text-xs hover:opacity-90 transition-all shadow-lg">
                  SIMULATE CLUSTER DEPLOYMENT (DEMO) ↗
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-gradient-to-b from-[#0a0d17] to-[#06080e] border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5f72ff]/10 border border-[#5f72ff]/20 text-xs font-mono text-[#00f2fe]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Positioning developer infrastructure for engineering teams?
            </h2>
            <p className="text-xs md:text-sm text-[#8b95a8] leading-relaxed max-w-xl mx-auto">
              We design high-credibility technical websites, interactive code playgrounds, and developer platforms that technical buyers and software engineers actually respect.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-mono text-xs">
              <Link
                href="/#contact"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#5f72ff] to-[#00f2fe] text-black font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss a Technical SaaS Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#pricing"
                className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>View Studio Pricing</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#7a8599]">
              <Link href="/concepts/maison-verre" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Maison Verre
              </Link>
              <Link href="/concepts/aurelius" className="text-[#00f2fe] hover:underline flex items-center gap-1">
                Next: Aurelius Capital <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 border-t border-white/5 text-[11px] font-mono text-[#555e6c]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-wider block font-bold">STRATA ENGINE SYSTEMS</span>
              <span>Fictional Developer AI Platform · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-[#00f2fe] hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#484f5e] leading-relaxed">
            <strong className="text-[#7a8599]">Concept Disclaimer:</strong> Strata Engine is a fictional company created as a self-initiated design and engineering concept by Nanhu Interactive. All benchmarks, query latency models, architectural diagrams, pricing structures, and product data are simulated unless specifically identified as measured Nanhu build metrics.
          </div>
        </div>
      </footer>
    </div>
  );
}
