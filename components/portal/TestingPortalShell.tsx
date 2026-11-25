"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { studioWhatsApp } from "@/lib/studio-data";
import confetti from "canvas-confetti";
import {
  Lock,
  Mail,
  KeyRound,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Layers,
  Activity,
  FileText,
  CreditCard,
  Plus,
  Send,
  MessageSquare,
  Shield,
  Smartphone,
  Monitor,
  Tablet,
  Download,
  Copy,
  Check,
  LogOut,
  Code2,
  Loader2,
  ShieldCheck,
  GitCommit,
  UserCheck,
  Mic,
  Square,
  Volume2,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";

// Client Personas
interface ClientPersona {
  id: string;
  name: string;
  company: string;
  avatar: string;
  role: string;
  email: string;
  projectTitle: string;
  projectSubtitle: string;
  package: "Flagship Sprint" | "Bespoke SaaS" | "Enterprise Redesign";
  contractValue: string;
  depositPaid: string;
  finalDue: string;
  progress: number;
  currentPhase: string;
  phaseNum: number;
  totalPhases: number;
  stagingUrl: string;
  liveDemoUrl: string;
  branch: string;
  lastCommitHash: string;
  lastCommitMsg: string;
  lighthouse: { perf: number; acc: number; seo: number; bp: number };
  targetDate: string;
  stats: { routes: number; ttfb: string; uptime: string; bundleSize: string };
}

const PERSONAS: ClientPersona[] = [
  {
    id: "meridian",
    name: "Alex Morgan",
    company: "Meridian Health",
    avatar: "AM",
    role: "VP of Product Strategy",
    email: "alex@meridianhealth.com",
    projectTitle: "Meridian Diagnostic Intelligence Flagship",
    projectSubtitle: "High-precision clinical AI interface with HIPAA-compliant architecture and real-time medical imaging diagnostics.",
    package: "Flagship Sprint",
    contractValue: "$6,500 USD",
    depositPaid: "$3,250 USD",
    finalDue: "$3,250 USD",
    progress: 78,
    currentPhase: "Phase 3: Interactive Staging & Core Web Vitals Optimization",
    phaseNum: 3,
    totalPhases: 4,
    stagingUrl: "https://meridian-staging.nanhuinteractive.dev",
    liveDemoUrl: "https://nanhuinteractive.dev/concepts/meridian",
    branch: "staging/v2.4-telemetry",
    lastCommitHash: "9a4f21d",
    lastCommitMsg: "feat: add real-time patient triage data stream & WebGL grid",
    lighthouse: { perf: 100, acc: 98, seo: 100, bp: 100 },
    targetDate: "Sept 12, 2026",
    stats: { routes: 14, ttfb: "34ms", uptime: "99.99%", bundleSize: "84 KB" }
  },
  {
    id: "northline",
    name: "Marcus Vance",
    company: "Northline Logistics",
    avatar: "MV",
    role: "Chief Operating Officer",
    email: "marcus@northlinelogistics.com",
    projectTitle: "Northline Global Freight & Telematics Portal",
    projectSubtitle: "Next-generation maritime freight telematics, automated vessel routing, and container tracking engine.",
    package: "Enterprise Redesign",
    contractValue: "$8,200 USD",
    depositPaid: "$4,100 USD",
    finalDue: "$4,100 USD",
    progress: 92,
    currentPhase: "Phase 4: Production Handover & DNS Propagation",
    phaseNum: 4,
    totalPhases: 4,
    stagingUrl: "https://northline-staging.nanhuinteractive.dev",
    liveDemoUrl: "https://nanhuinteractive.dev/concepts/northline",
    branch: "main/release-candidate-v3",
    lastCommitHash: "b81c4e7",
    lastCommitMsg: "chore: finalize SSL edge certificates and geo-routing fallback",
    lighthouse: { perf: 99, acc: 100, seo: 100, bp: 100 },
    targetDate: "Sept 05, 2026",
    stats: { routes: 22, ttfb: "41ms", uptime: "100.0%", bundleSize: "92 KB" }
  },
  {
    id: "strata",
    name: "Dr. Elena Rostova",
    company: "Strata Engine",
    avatar: "ER",
    role: "Lead Systems Architect",
    email: "elena@strataengine.ai",
    projectTitle: "Strata Neural Compute Web Flagship & API Playground",
    projectSubtitle: "Interactive GLSL shaders, real-time token throughput benchmark, and developer API playground.",
    package: "Bespoke SaaS",
    contractValue: "$7,400 USD",
    depositPaid: "$3,700 USD",
    finalDue: "$3,700 USD",
    progress: 65,
    currentPhase: "Phase 2: Custom Motion & 3D Shaders Integration",
    phaseNum: 2,
    totalPhases: 4,
    stagingUrl: "https://strata-staging.nanhuinteractive.dev",
    liveDemoUrl: "https://nanhuinteractive.dev/concepts/strata",
    branch: "feat/webgl-aurora-render",
    lastCommitHash: "3d29a5f",
    lastCommitMsg: "perf: reduce shader draw-calls by 40% using instanced buffers",
    lighthouse: { perf: 100, acc: 96, seo: 100, bp: 100 },
    targetDate: "Sept 20, 2026",
    stats: { routes: 18, ttfb: "32ms", uptime: "99.98%", bundleSize: "76 KB" }
  },
];

interface MilestoneItem {
  phase: number;
  title: string;
  duration: string;
  status: "completed" | "active" | "upcoming";
  summary: string;
  deliverables: string[];
}

const MILESTONES: MilestoneItem[] = [
  {
    phase: 1,
    title: "Architecture, Wireframing & Design Tokens",
    duration: "Sprint Days 1–3",
    status: "completed",
    summary: "Complete UX blueprint, component library tokens, dark/light moodboards, and locked Figma master files.",
    deliverables: [
      "Figma Component Kit & Auto-layout tokens",
      "Information architecture & user flow map",
      "Typography scales & color system specs"
    ]
  },
  {
    phase: 2,
    title: "Interactive Engineering & Fluid Motion Shaders",
    duration: "Sprint Days 4–8",
    status: "completed",
    summary: "Next.js 16 App Router setup, custom WebGL aurora shaders, magnetic hover interactions, and responsive layouts.",
    deliverables: [
      "Next.js 16 SSR & Static generation engine",
      "Tailwind CSS v4 & custom motion hooks",
      "Mobile navigation drawer & gesture sheets"
    ]
  },
  {
    phase: 3,
    title: "Staging Review & Core Web Vitals Telemetry",
    duration: "Sprint Days 9–12",
    status: "active",
    summary: "Live edge deployment, cross-device visual regression, Lighthouse 100/100 performance tuning, and client feedback.",
    deliverables: [
      "Vercel Preview Staging URL & Webhooks",
      "JSON-LD structured data & OpenGraph tags",
      "Core Web Vitals sub-40ms TTFB certification"
    ]
  },
  {
    phase: 4,
    title: "Production DNS Cutover, Escrow & Handover",
    duration: "Sprint Days 13–14",
    status: "upcoming",
    summary: "Full repository ownership transfer, production custom domain SSL routing, and 30-day hyper-care guarantee.",
    deliverables: [
      "GitHub repo admin ownership transfer",
      "Cloudflare / Vercel DNS propagation",
      "30-day post-launch zero-downtime support"
    ]
  }
];

interface ChangeItem {
  id: string;
  title: string;
  type: "Design" | "Copy" | "Feature" | "Performance";
  status: "In Progress" | "Under Review" | "Deployed";
  priority: "Urgent" | "High" | "Normal";
  date: string;
  author: string;
  notes?: string;
}

const INITIAL_CHANGES: ChangeItem[] = [
  {
    id: "CR-104",
    title: "Implement dark-mode glassmorphic toggle with persisted user preference",
    type: "Design",
    status: "In Progress",
    priority: "High",
    date: "Today at 2:15 PM",
    author: "Client Request",
    notes: "Assigned to Nitin Kumar · Staging build compiling."
  },
  {
    id: "CR-103",
    title: "Update enterprise pricing tiers copy & annual discount math (15% savings)",
    type: "Copy",
    status: "Deployed",
    priority: "Normal",
    date: "Yesterday at 4:30 PM",
    author: "Client Request",
    notes: "Verified live on staging branch."
  },
  {
    id: "CR-102",
    title: "Integrate Formspree webhook endpoint for enterprise lead capture",
    type: "Feature",
    status: "Deployed",
    priority: "Urgent",
    date: "Aug 29, 2026",
    author: "Founder Optimization",
    notes: "Spam filtering & instant Telegram dispatch enabled."
  },
];

interface ChatMessage {
  id: string;
  sender: "founder" | "client";
  name: string;
  time: string;
  text: string;
}

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "founder",
    name: "Nitin Kumar (Founder & Lead)",
    time: "10:14 AM",
    text: "Staging build #248 is live with the new WebGL hero shader and zero layout shift. Feel free to inspect in the Live Staging tab!"
  },
  {
    id: "msg-2",
    sender: "client",
    name: "Alex Morgan",
    time: "11:05 AM",
    text: "The fluid scroll transitions look incredible. Speed is phenomenal on mobile as well."
  },
  {
    id: "msg-3",
    sender: "founder",
    name: "Nitin Kumar (Founder & Lead)",
    time: "11:20 AM",
    text: "Thanks Alex! We just scored 100/100 across all Lighthouse metrics. The milestone is ready for your sign-off whenever you're set."
  }
];

export default function TestingPortalShell() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState("");
  const [currentUserName, setCurrentUserName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState<"google" | "email" | "demo" | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Workspace state
  const [selectedPersona, setSelectedPersona] = useState<ClientPersona>(PERSONAS[0]);
  const [activeTab, setActiveTab] = useState<
    "overview" | "staging" | "milestones" | "changes" | "voice" | "assets" | "billing" | "chat"
  >("overview");
  const [viewportMode, setViewportMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [changesList, setChangesList] = useState<ChangeItem[]>(INITIAL_CHANGES);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [newChatText, setNewChatText] = useState("");
  const [newChangeTitle, setNewChangeTitle] = useState("");
  const [newChangeType, setNewChangeType] = useState<"Design" | "Copy" | "Feature" | "Performance">("Design");
  const [newChangePriority, setNewChangePriority] = useState<"Urgent" | "High" | "Normal">("Normal");
  const [isSubmittingChange, setIsSubmittingChange] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [milestonesState, setMilestonesState] = useState<MilestoneItem[]>(MILESTONES);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#16a34a", "#0284c7", "#4f46e5", "#0f172a"]
    });
  };

  // Google OAuth Simulation
  const handleGoogleLogin = () => {
    setLoginLoading("google");
    setErrorMessage(null);

    setTimeout(() => {
      setSelectedPersona(PERSONAS[0]);
      setCurrentUserName("Alex Morgan");
      setCurrentUserEmail("alex.morgan@gmail.com");
      setIsAuthenticated(true);
      setLoginLoading(null);
      triggerCelebration();
      showToast("Signed in securely with Google Workspace");
    }, 850);
  };

  // Email / Password Flow
  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) {
      setErrorMessage("Please enter your registered workspace email.");
      return;
    }

    setLoginLoading("email");
    setErrorMessage(null);

    setTimeout(() => {
      const matched = PERSONAS.find(
        (p) => p.email.toLowerCase() === loginEmail.trim().toLowerCase()
      );

      if (matched) {
        setSelectedPersona(matched);
        setCurrentUserName(matched.name);
        setCurrentUserEmail(matched.email);
      } else {
        const emailPrefix = loginEmail.split("@")[0];
        const name = emailPrefix
          .split(".")
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" ") || "Client Partner";

        setCurrentUserName(name);
        setCurrentUserEmail(loginEmail);
        setSelectedPersona({
          ...PERSONAS[0],
          name,
          email: loginEmail,
          company: loginEmail.includes("@") ? loginEmail.split("@")[1].split(".")[0].toUpperCase() : "Enterprise Partner",
        });
      }

      setIsAuthenticated(true);
      setLoginLoading(null);
      triggerCelebration();
      showToast(`Welcome back, ${currentUserName || "Client"}`);
    }, 850);
  };

  // 1-Click Demo Login
  const handleQuickDemo = (persona: ClientPersona) => {
    setLoginLoading("demo");
    setLoginEmail(persona.email);
    setLoginPassword("••••••••••••");

    setTimeout(() => {
      setSelectedPersona(persona);
      setCurrentUserName(persona.name);
      setCurrentUserEmail(persona.email);
      setIsAuthenticated(true);
      setLoginLoading(null);
      triggerCelebration();
      showToast(`Authenticated as ${persona.name} (${persona.company})`);
    }, 550);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginEmail("");
    setLoginPassword("");
    showToast("Signed out of client workspace");
  };

  const handleApproveMilestone = (phaseNum: number) => {
    triggerCelebration();
    setMilestonesState(prev => prev.map(m => m.phase === phaseNum ? { ...m, status: "completed" } : m));
    showToast(`Phase ${phaseNum} milestone successfully signed off! Escrow release scheduled.`);
  };

  const handleCreateChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChangeTitle.trim()) return;

    setIsSubmittingChange(true);
    setTimeout(() => {
      const newItem: ChangeItem = {
        id: `CR-${105 + changesList.length}`,
        title: newChangeTitle.trim(),
        type: newChangeType,
        status: "In Progress",
        priority: newChangePriority,
        date: "Just now",
        author: currentUserName || "Client Request",
        notes: "Directly dispatched to Nitin Kumar's immediate sprint backlog."
      };
      setChangesList([newItem, ...changesList]);
      setNewChangeTitle("");
      setIsSubmittingChange(false);
      triggerCelebration();
      showToast("Change request dispatched directly to Founder's sprint queue!");
    }, 500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatText.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "client",
      name: currentUserName || "Client",
      time: "Just now",
      text: newChatText.trim(),
    };
    setChatMessages([...chatMessages, newMsg]);
    setNewChatText("");

    setTimeout(() => {
      const reply: ChatMessage = {
        id: `msg-reply-${Date.now()}`,
        sender: "founder",
        name: "Nitin Kumar (Founder & Lead)",
        time: "Just now",
        text: "Received! Looking into this on the active build branch right now."
      };
      setChatMessages((prev) => [...prev, reply]);
      showToast("Founder received your sprint message");
    }, 1200);
  };

  const copyWebhook = () => {
    navigator.clipboard.writeText("https://api.nanhuinteractive.dev/v1/webhook/secret_key_client_staging");
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
    showToast("Webhook endpoint URL copied to clipboard");
  };

  // ═════════════════════════════════════════════════════════════
  // STATE 1: LIGHT THEME LOGIN GATEWAY
  // ═════════════════════════════════════════════════════════════
  if (!isAuthenticated) {
    return (
      <div className="n-testing-portal min-h-screen bg-[#f8fafc] text-[#0f172a] flex flex-col justify-between relative overflow-hidden font-sans selection:bg-[#dcfce7] selection:text-[#14532d]">
        {/* Soft Ambient Light Glow & Subtle Grid */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-[#e2e8f0]/80 via-[#f1f5f9]/50 to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[500px] bg-radial from-[#dcfce7]/60 to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none -z-10 opacity-40" />

        {/* Top Status Header */}
        <div className="bg-white/80 border-b border-gray-200/80 px-4 py-2.5 text-center text-xs text-gray-600 font-mono flex items-center justify-center gap-3 relative z-20 backdrop-blur-xl shadow-xs">
          <span className="flex items-center gap-2 text-emerald-700 font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-spin" style={{ animationDuration: "14s" }} /> 
            <span>NANHU INTERACTIVE · NEXT-GEN CLIENT WORKSPACE</span>
          </span>
          <span className="hidden md:inline text-gray-300">|</span>
          <span className="hidden md:inline text-[11px] text-gray-500">
            Interactive Testing Route: <code className="text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 font-bold">/testing-portal</code>
          </span>
        </div>

        {/* Global Navigation Bar */}
        <header className="relative z-10 px-6 sm:px-12 py-5 flex items-center justify-between border-b border-gray-200/70 bg-white/70 backdrop-blur-2xl">
          <a href="/" className="flex items-center gap-3.5 group">
            <div className="relative">
              <Image
                src="/logo.png"
                alt="Nanhu Interactive"
                width={36}
                height={36}
                className="rounded-2xl shadow-sm border border-gray-200 group-hover:scale-105 transition-transform"
              />
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white animate-ping" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-gray-900 flex items-center gap-2">
                <span>Nanhu Interactive</span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-200 font-bold tracking-wider">
                  FOUNDER PORTAL
                </span>
              </div>
              <span className="text-[10px] text-gray-500 font-mono block">PRIVATE STAGING & ESCROW GATEWAY</span>
            </div>
          </a>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-emerald-50 border border-emerald-200/60 rounded-full px-3 py-1 text-xs font-mono text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Edge SLA: 99.99%</span>
            </div>

            <a
              href="/"
              className="text-xs font-mono text-gray-700 hover:text-black transition-all flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200/80 border border-gray-200 cursor-pointer shadow-xs hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Back to Studio</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
            </a>
          </div>
        </header>

        {/* Central Clean Light Sign-In Enclave */}
        <main className="relative z-10 flex-1 flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-[490px] space-y-7">
            {/* White Pristine Card */}
            <div className="bg-white/95 border border-gray-200/90 rounded-3xl p-8 sm:p-10 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.08)] backdrop-blur-3xl space-y-7 text-left relative overflow-hidden ring-1 ring-black/5">
              {/* Top ambient highlight line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

              {/* Title & Badge */}
              <div className="text-center space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10px] font-mono text-emerald-800 shadow-xs">
                  <Lock className="w-3 h-3 text-emerald-600" />
                  <span>SECURE 256-BIT CLIENT ACCESS</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 font-sans">
                  Sign in to your <em className="font-serif italic font-normal text-emerald-700">portal.</em>
                </h1>
                <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
                  Review milestone sprints, inspect live staging viewports, dispatch change requests, and release escrow payments.
                </p>
              </div>

              {/* Error Alert */}
              {errorMessage && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-xs text-center font-mono">
                  {errorMessage}
                </div>
              )}

              {/* 1. Google OAuth Button */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loginLoading !== null}
                className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-gray-50 border border-gray-300/80 text-gray-800 text-xs font-bold flex items-center justify-center gap-3 transition-all shadow-xs active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover:border-gray-400"
              >
                {loginLoading === "google" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-gray-700" />
                    <span>Connecting Google Account...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    <span>Continue with Google Workspace</span>
                  </>
                )}
              </button>

              {/* Modern Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-[1px] bg-gray-200" />
                <span className="text-[10px] font-mono uppercase text-gray-400 tracking-wider font-semibold">
                  Or enter credentials
                </span>
                <div className="flex-1 h-[1px] bg-gray-200" />
              </div>

              {/* 2. Email & Password Form */}
              <form onSubmit={handleEmailLogin} className="space-y-4">
                {/* Work Email Field */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="test-email"
                      className="text-[10px] font-mono uppercase font-bold text-gray-700 tracking-wider"
                    >
                      Work Email
                    </label>
                    <span className="text-[10px] font-mono text-gray-400 lowercase">
                      registered domain
                    </span>
                  </div>
                  <div className="relative flex items-center">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="test-email"
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="name@company.com"
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#0f172a",
                        borderColor: "#e2e8f0",
                        paddingLeft: "2.75rem",
                        paddingRight: "1rem",
                        paddingTop: "0.85rem",
                        paddingBottom: "0.85rem",
                        borderRadius: "0.85rem",
                        fontSize: "0.82rem",
                        width: "100%",
                        outline: "none",
                      }}
                      className="placeholder:text-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 transition-all font-mono shadow-xs"
                    />
                  </div>
                </div>

                {/* Password / Key Field */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="test-password"
                      className="text-[10px] font-mono uppercase font-bold text-gray-700 tracking-wider"
                    >
                      Access Key / Password
                    </label>
                    <a
                      href="mailto:hello@nanhuinteractive.dev?subject=Portal%20Access%20Key%20Request"
                      className="text-[10px] text-emerald-600 hover:underline font-mono font-medium"
                    >
                      Forgot Key?
                    </a>
                  </div>
                  <div className="relative flex items-center">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 flex items-center justify-center">
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <input
                      id="test-password"
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#0f172a",
                        borderColor: "#e2e8f0",
                        paddingLeft: "2.75rem",
                        paddingRight: "1rem",
                        paddingTop: "0.85rem",
                        paddingBottom: "0.85rem",
                        borderRadius: "0.85rem",
                        fontSize: "0.82rem",
                        width: "100%",
                        outline: "none",
                      }}
                      className="placeholder:text-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 transition-all font-mono shadow-xs"
                    />
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-gray-300 text-emerald-600 focus:ring-0 w-3.5 h-3.5 accent-emerald-600"
                    />
                    <span>Remember this device</span>
                  </label>
                </div>

                {/* Submit CTA Button */}
                <button
                  type="submit"
                  disabled={loginLoading !== null}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gray-900 text-white hover:bg-black font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01]"
                >
                  {loginLoading === "email" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Authenticating Workspace...</span>
                    </>
                  ) : (
                    <>
                      <span>Enter Private Workspace</span>
                      <ArrowRight className="w-4 h-4 text-emerald-400" />
                    </>
                  )}
                </button>
              </form>

              {/* 3. Interactive Quick Demo Switcher */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-gray-500">
                  <span className="font-bold">QUICK-CONNECT ACTIVE CLIENTS:</span>
                  <span className="text-emerald-700 font-bold">1-Click Login</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-left">
                  {PERSONAS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleQuickDemo(p)}
                      disabled={loginLoading !== null}
                      className="p-3 rounded-2xl bg-gray-50 border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all text-left group cursor-pointer shadow-xs hover:scale-[1.02]"
                    >
                      <div className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center font-bold text-[10px] text-emerald-700 mb-1.5 shadow-xs group-hover:border-emerald-300">
                        {p.avatar}
                      </div>
                      <div className="font-bold text-xs text-gray-900 group-hover:text-emerald-800 truncate">
                        {p.company}
                      </div>
                      <div className="text-[9px] text-gray-500 font-mono truncate">{p.name}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Security Trust Badges */}
            <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-gray-500">
              <span className="flex items-center gap-1 text-gray-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                TLS 1.3 256-bit
              </span>
              <span>•</span>
              <span>SOC 2 Type II Edge</span>
              <span>•</span>
              <span>Role-Based Access</span>
            </div>
          </div>
        </main>

        {/* Global Footer */}
        <footer className="relative z-10 px-6 py-4 border-t border-gray-200 text-center text-xs text-gray-500 flex flex-wrap justify-between items-center max-w-5xl mx-auto w-full font-mono">
          <span>© {new Date().getFullYear()} Nanhu Interactive · Private Workspace Gateway</span>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="/terms" className="hover:text-gray-900 transition-colors">Terms</a>
            <a href="/privacy" className="hover:text-gray-900 transition-colors">Privacy</a>
            <a href="/contact" className="hover:text-gray-900 transition-colors">Founder Help Desk</a>
          </div>
        </footer>

        {/* Floating Toast */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-gray-900 border border-gray-800 rounded-2xl px-5 py-3.5 shadow-2xl text-xs font-mono text-white flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    );
  }

  // ═════════════════════════════════════════════════════════════
  // STATE 2: LIGHT THEME CLIENT WORKSPACE HUB
  // ═════════════════════════════════════════════════════════════
  return (
    <div className="n-testing-portal min-h-screen bg-[#f8fafc] text-[#0f172a] flex flex-col font-sans selection:bg-[#dcfce7] selection:text-[#14532d] relative overflow-x-hidden">
      {/* Soft Ambient Light Gradient Backing */}
      <div className="fixed top-0 left-1/4 w-[900px] h-[500px] bg-gradient-to-b from-[#e2e8f0]/60 via-[#f1f5f9]/30 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[700px] h-[450px] bg-radial from-[#dcfce7]/40 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Top Banner Session Telemetry */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 text-xs font-mono text-gray-600 flex flex-wrap items-center justify-between gap-3 max-w-7xl mx-auto w-full z-20 shadow-2xs">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>DEMO WORKSPACE:</span>
          </span>
          <span className="text-gray-900 font-bold">{selectedPersona.company}</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-600">{currentUserEmail}</span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <span className="hidden sm:inline text-gray-500">
            Sprint Tier: <strong className="text-gray-900">{selectedPersona.package}</strong>
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-red-600 hover:text-red-700 transition-all font-mono cursor-pointer border border-red-200 px-3 py-0.5 rounded-full bg-red-50 hover:bg-red-100"
          >
            <LogOut className="w-3 h-3" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Glass Header */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-2xl border-b border-gray-200 px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Brand & Persona Switcher */}
        <div className="flex items-center gap-6">
          <a href="/" className="flex items-center gap-3.5 group">
            <Image
              src="/logo.png"
              alt="Nanhu Interactive"
              width={34}
              height={34}
              className="rounded-xl shadow-sm border border-gray-200 group-hover:scale-105 transition-transform"
            />
            <div>
              <div className="text-sm font-bold tracking-tight text-gray-900 flex items-center gap-2">
                <span>Nanhu Interactive</span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold tracking-wider">
                  WORKSPACE
                </span>
              </div>
              <span className="text-[10px] text-gray-500 font-mono block">FOUNDER SPRINT TELEMETRY</span>
            </div>
          </a>

          {/* Quick Persona Switcher Dropdown */}
          <div className="hidden lg:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-2xl px-3 py-1.5 text-xs font-mono">
            <span className="text-gray-500 text-[10px] uppercase font-bold">Active Sprint:</span>
            <select
              value={selectedPersona.id}
              onChange={(e) => {
                const found = PERSONAS.find((p) => p.id === e.target.value);
                if (found) {
                  setSelectedPersona(found);
                  setCurrentUserName(found.name);
                  setCurrentUserEmail(found.email);
                  showToast(`Switched active workspace to ${found.company}`);
                }
              }}
              className="bg-transparent text-emerald-800 font-bold outline-none cursor-pointer text-xs"
            >
              {PERSONAS.map((p) => (
                <option key={p.id} value={p.id} className="bg-white text-gray-900 font-mono">
                  {p.company} · {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Lead Engineer Status + Direct Back link */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 rounded-full px-3.5 py-1 text-xs font-mono text-emerald-800 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Nitin Kumar · Lead Dev In Xcode</span>
          </div>

          <a
            href="/"
            className="text-xs font-mono text-gray-700 hover:text-black transition-all flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200/80 border border-gray-200 shadow-xs hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Back to Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
          </a>
        </div>
      </header>

      {/* Main Workspace Hub */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Workspace Status Card */}
        <div className="relative bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-sm overflow-hidden ring-1 ring-black/5">
          {/* Subtle grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-bold">
                  {selectedPersona.package}
                </span>
                <span className="text-[11px] font-mono text-gray-600 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" /> Target Handover: <strong className="text-gray-900">{selectedPersona.targetDate}</strong>
                </span>
                <span className="text-[11px] font-mono text-gray-500">
                  Phase {selectedPersona.phaseNum} of {selectedPersona.totalPhases}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 leading-tight">
                {selectedPersona.projectTitle}
              </h1>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {selectedPersona.projectSubtitle} Managed directly by Nitin Kumar with zero agency overhead.
              </p>
            </div>

            {/* Circular Sprint Velocity Gauge */}
            <div className="flex items-center gap-6 bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5 shrink-0 shadow-inner">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-gray-200"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-600 transition-all duration-1000 ease-out"
                    strokeDasharray={`${selectedPersona.progress}, 100`}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-lg font-bold font-mono text-gray-900">{selectedPersona.progress}%</span>
                </div>
              </div>

              <div className="space-y-1 text-left font-mono">
                <div className="text-[10px] uppercase text-gray-500 tracking-wider font-bold">Sprint Velocity</div>
                <div className="text-sm font-bold text-emerald-700 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  On Schedule
                </div>
                <div className="text-[10px] text-gray-500 truncate max-w-[180px]">
                  Branch: {selectedPersona.branch}
                </div>
              </div>
            </div>
          </div>

          {/* Telemetry Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-200 font-mono">
            <div className="bg-gray-50/80 border border-gray-200 rounded-2xl p-3.5">
              <div className="text-[10px] uppercase text-gray-500 font-semibold">Performance</div>
              <div className="text-xl font-bold text-emerald-700 mt-0.5">{selectedPersona.lighthouse.perf}/100</div>
              <div className="text-[9px] text-gray-500">Lighthouse Audit</div>
            </div>
            <div className="bg-gray-50/80 border border-gray-200 rounded-2xl p-3.5">
              <div className="text-[10px] uppercase text-gray-500 font-semibold">Edge Latency</div>
              <div className="text-xl font-bold text-emerald-700 mt-0.5">{selectedPersona.stats.ttfb} TTFB</div>
              <div className="text-[9px] text-gray-500">Vercel Edge Global</div>
            </div>
            <div className="bg-gray-50/80 border border-gray-200 rounded-2xl p-3.5">
              <div className="text-[10px] uppercase text-gray-500 font-semibold">SEO & Schema</div>
              <div className="text-xl font-bold text-emerald-700 mt-0.5">{selectedPersona.lighthouse.seo}/100</div>
              <div className="text-[9px] text-gray-500">JSON-LD Structured</div>
            </div>
            <div className="bg-gray-50/80 border border-gray-200 rounded-2xl p-3.5">
              <div className="text-[10px] uppercase text-gray-500 font-semibold">Uptime SLA</div>
              <div className="text-xl font-bold text-gray-900 mt-0.5">{selectedPersona.stats.uptime}</div>
              <div className="text-[9px] text-gray-500">{selectedPersona.stats.routes} Verified Routes</div>
            </div>
          </div>
        </div>

        {/* Tab Switcher Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "overview"
                  ? "bg-gray-900 text-white font-bold shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
              }`}
            >
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>Sprint Hub</span>
            </button>

            <button
              onClick={() => setActiveTab("staging")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "staging"
                  ? "bg-gray-900 text-white font-bold shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
              }`}
            >
              <Monitor className="w-3.5 h-3.5 text-emerald-400" />
              <span>Live Staging Inspector</span>
            </button>

            <button
              onClick={() => setActiveTab("milestones")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "milestones"
                  ? "bg-gray-900 text-white font-bold shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              <span>Milestone Roadmap</span>
            </button>

            <button
              onClick={() => setActiveTab("changes")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "changes"
                  ? "bg-gray-900 text-white font-bold shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              <span>Change Studio</span>
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                {changesList.filter((c) => c.status !== "Deployed").length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("voice")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "voice"
                  ? "bg-gray-900 text-white font-bold shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
              }`}
            >
              <Mic className="w-3.5 h-3.5 text-emerald-400" />
              <span>Voice Studio</span>
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                NEW
              </span>
            </button>

            <button
              onClick={() => setActiveTab("chat")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "chat"
                  ? "bg-gray-900 text-white font-bold shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
              }`}
            >
              <Send className="w-3.5 h-3.5 text-emerald-400" />
              <span>Founder Direct Chat</span>
            </button>

            <button
              onClick={() => setActiveTab("assets")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "assets"
                  ? "bg-gray-900 text-white font-bold shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              <span>Deliverable Vault</span>
            </button>

            <button
              onClick={() => setActiveTab("billing")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "billing"
                  ? "bg-gray-900 text-white font-bold shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
              }`}
            >
              <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
              <span>Billing & Escrow</span>
            </button>
          </div>

          <a
            href={selectedPersona.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 hover:underline font-bold"
          >
            <span>Launch Live Interactive Viewport</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* TAB 1: SPRINT HUB */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Columns: Active Sprint Card & Engineering Log */}
            <div className="lg:col-span-2 space-y-6">
              {/* Active Milestone Card */}
              <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-bold">
                    CURRENT SPRINT IN PROGRESS
                  </span>
                  <span className="text-xs font-mono text-gray-500">Sprint Phase {selectedPersona.phaseNum} of 4</span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                    {selectedPersona.currentPhase}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                    Engineering responsive Next.js views, integrating WebGL dynamic aura gradients, testing cross-browser fluid animations, and benchmarking Core Web Vitals under load.
                  </p>
                </div>

                {/* Sprint Checklist */}
                <div className="space-y-3 bg-gray-50 border border-gray-200 rounded-2xl p-4">
                  <div className="text-xs font-mono uppercase text-gray-700 font-bold">Live Sprint Milestones</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Figma Design Tokens & Typography Scale locked</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Responsive Mobile Navigation & Magnetic CTAs implemented</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-gray-900 font-bold">
                      <span className="w-4 h-4 rounded-full border border-emerald-600 flex items-center justify-center text-[9px] font-mono text-emerald-600 animate-pulse">
                        ●
                      </span>
                      <span>High-Fidelity Staging Deployment on Vercel Preview Edge</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-gray-400">
                      <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0" />
                      <span>Final Handover, DNS Hookup & Escrow Verification</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setActiveTab("staging")}
                    className="px-5 py-2.5 rounded-xl bg-gray-900 text-white hover:bg-black font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-all shadow-md cursor-pointer hover:scale-[1.01]"
                  >
                    <span>Inspect Live Staging</span>
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
                  </button>

                  <button
                    onClick={() => setActiveTab("changes")}
                    className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-800 font-mono text-xs uppercase tracking-wider transition-all cursor-pointer font-semibold"
                  >
                    Request Modification
                  </button>
                </div>
              </div>

              {/* Engineering Stream Feed */}
              <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <h4 className="text-sm font-bold uppercase font-mono tracking-wider text-gray-900 flex items-center gap-2">
                    <GitCommit className="w-4 h-4 text-emerald-600" /> Live Engineering Stream
                  </h4>
                  <span className="text-[10px] font-mono text-gray-500 font-medium">Direct GitHub & Vercel Webhook</span>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1 shrink-0 shadow-xs" />
                    <div>
                      <div className="text-xs font-semibold text-gray-900">Staging build #{selectedPersona.lastCommitHash} deployed successfully</div>
                      <div className="text-[11px] text-gray-600 mt-0.5">{selectedPersona.lastCommitMsg}</div>
                      <span className="text-[9px] font-mono text-gray-400">24 minutes ago · by Nitin Kumar</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-gray-900">Optimized SVG asset delivery & font sub-setting</div>
                      <div className="text-[11px] text-gray-600 mt-0.5">Bundle size reduced by 34KB; TTFB clocked at {selectedPersona.stats.ttfb}.</div>
                      <span className="text-[9px] font-mono text-gray-400">3 hours ago · git commit 4f8a2b</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-purple-500 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-gray-900">Change Request CR-103 marked as Deployed</div>
                      <div className="text-[11px] text-gray-600 mt-0.5">Enterprise pricing table copy verified with client notes.</div>
                      <span className="text-[9px] font-mono text-gray-400">Yesterday · verified by {selectedPersona.name}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Founder Direct Card & Webhook Enclave */}
            <div className="space-y-6">
              {/* Founder Dedicated Contact Card */}
              <div className="bg-white border border-gray-200/90 rounded-3xl p-6 space-y-5 shadow-sm">
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <div className="w-13 h-13 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center font-bold text-sm text-emerald-400 shadow-md">
                      NK
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Nitin Kumar</h4>
                    <span className="text-[11px] font-mono text-gray-500 block">Founder & Technical Lead</span>
                    <span className="text-[10px] text-emerald-700 font-mono font-bold">Direct Sprint Line</span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed">
                  Direct WhatsApp, Telegram, or Google Meet walkthrough scheduled on request. Zero middle managers.
                </p>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => setActiveTab("chat")}
                    className="w-full py-2.5 px-4 rounded-xl bg-gray-900 hover:bg-black text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Open Sprint Chat ↗</span>
                  </button>

                  <a
                    href={studioWhatsApp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-mono text-center block text-emerald-800 transition-all font-bold"
                  >
                    Direct WhatsApp Desk ↗
                  </a>
                </div>
              </div>

              {/* Security & Endpoint Enclave */}
              <div className="bg-white border border-gray-200/90 rounded-3xl p-6 space-y-4 shadow-sm text-left font-mono">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs uppercase font-bold text-gray-900 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-emerald-600" /> Staging Security
                  </h4>
                  <span className="text-[9px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                    ENCRYPTED
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="text-[10px] text-gray-500 font-semibold">STAGING ENDPOINT URL</div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex items-center justify-between gap-2 text-[11px] text-gray-800">
                    <span className="truncate">{selectedPersona.stagingUrl}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(selectedPersona.stagingUrl);
                        showToast("Staging URL copied to clipboard");
                      }}
                      className="text-emerald-700 hover:underline cursor-pointer shrink-0 font-bold"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="text-[10px] text-gray-500 font-semibold">DEPLOYMENT WEBHOOK</div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex items-center justify-between gap-2 text-[11px] text-gray-800">
                    <span className="truncate">https://api.nanhuinteractive...</span>
                    <button onClick={copyWebhook} className="text-emerald-700 hover:underline cursor-pointer shrink-0 font-bold">
                      {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE STAGING VIEWPORT INSPECTOR */}
        {activeTab === "staging" && (
          <div className="space-y-6">
            <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-200 pb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Live Staging Viewport Simulator</h3>
                  <p className="text-xs text-gray-600 mt-1">
                    Direct interactive render of the current build on Vercel preview edge ({selectedPersona.branch}).
                  </p>
                </div>

                {/* Viewport Width Controls */}
                <div className="flex items-center gap-1.5 bg-gray-100 border border-gray-200 rounded-2xl p-1.5">
                  <button
                    onClick={() => setViewportMode("desktop")}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                      viewportMode === "desktop"
                        ? "bg-white text-gray-900 font-bold shadow-xs border border-gray-200"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop (1440px)</span>
                  </button>
                  <button
                    onClick={() => setViewportMode("tablet")}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                      viewportMode === "tablet"
                        ? "bg-white text-gray-900 font-bold shadow-xs border border-gray-200"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <Tablet className="w-3.5 h-3.5" />
                    <span>Tablet (768px)</span>
                  </button>
                  <button
                    onClick={() => setViewportMode("mobile")}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                      viewportMode === "mobile"
                        ? "bg-white text-gray-900 font-bold shadow-xs border border-gray-200"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile (390px)</span>
                  </button>
                </div>
              </div>

              {/* Viewport Frame Container */}
              <div className="flex justify-center bg-gray-100 rounded-3xl p-4 sm:p-6 border border-gray-200 overflow-hidden">
                <div
                  className={`transition-all duration-300 bg-white rounded-2xl shadow-xl border border-gray-300 overflow-hidden flex flex-col ${
                    viewportMode === "desktop"
                      ? "w-full h-[700px]"
                      : viewportMode === "tablet"
                      ? "w-[768px] h-[700px]"
                      : "w-[390px] h-[700px]"
                  }`}
                >
                  {/* Browser Mockup Topbar */}
                  <div className="bg-gray-200/90 px-4 py-2.5 flex items-center justify-between border-b border-gray-300 select-none">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-400" />
                      <span className="w-3 h-3 rounded-full bg-yellow-400" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <div className="bg-white text-gray-700 text-[10px] font-mono px-4 py-1 rounded-full border border-gray-300 flex items-center gap-1.5 max-w-[300px] truncate shadow-2xs">
                      <Lock className="w-2.5 h-2.5 text-emerald-600" />
                      <span className="truncate">{selectedPersona.stagingUrl}</span>
                    </div>
                    <a
                      href={selectedPersona.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:underline text-[10px] font-mono flex items-center gap-1 font-bold"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Iframe Viewport */}
                  <iframe
                    src={selectedPersona.liveDemoUrl}
                    title="Live Staging Preview"
                    className="w-full flex-1 border-none bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MILESTONES ROADMAP */}
        {activeTab === "milestones" && (
          <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-8 shadow-sm">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">4-Phase Milestone Architecture</h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Rigorous, milestone-gated sprint phases guaranteeing acquisition-grade code and pixel-perfect design.
              </p>
            </div>

            <div className="space-y-6">
              {milestonesState.map((m) => (
                <div
                  key={m.phase}
                  className={`border rounded-2xl p-6 transition-all ${
                    m.status === "completed"
                      ? "bg-gray-50/70 border-gray-200"
                      : m.status === "active"
                      ? "bg-emerald-50/40 border-2 border-emerald-500 shadow-sm"
                      : "bg-white border-gray-200 opacity-75"
                  }`}
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-[10px] font-mono uppercase tracking-widest px-3 py-0.5 rounded-full font-bold ${
                            m.status === "completed"
                              ? "text-emerald-800 bg-emerald-100 border border-emerald-200"
                              : m.status === "active"
                              ? "text-white bg-emerald-700"
                              : "text-gray-600 bg-gray-100 border border-gray-200"
                          }`}
                        >
                          {m.status === "completed"
                            ? `PHASE ${m.phase} · COMPLETED`
                            : m.status === "active"
                            ? `PHASE ${m.phase} · ACTIVE SPRINT`
                            : `PHASE ${m.phase} · UPCOMING`}
                        </span>
                        <span className="text-xs font-mono text-gray-500">{m.duration}</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900">{m.title}</h4>
                      <p className="text-xs text-gray-600 max-w-xl">{m.summary}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {m.status === "completed" ? (
                        <span className="text-xs font-mono text-emerald-800 font-bold flex items-center gap-1.5 bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Approved
                        </span>
                      ) : m.status === "active" ? (
                        <button
                          onClick={() => handleApproveMilestone(m.phase)}
                          className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md cursor-pointer hover:scale-[1.02]"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve & Sign-off</span>
                        </button>
                      ) : (
                        <span className="text-xs font-mono text-gray-500">Scheduled Next</span>
                      )}
                    </div>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {m.deliverables.map((d, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-600 font-mono">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CHANGE REQUEST STUDIO */}
        {activeTab === "changes" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Change Requests List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Active Change Requests & Feedback</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Dispatched directly to Nitin Kumar's sprint queue.</p>
                  </div>
                  <span className="text-xs font-mono text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200 font-bold">
                    {changesList.length} Total Requests
                  </span>
                </div>

                <div className="space-y-4">
                  {changesList.map((c) => (
                    <div
                      key={c.id}
                      className="bg-gray-50 border border-gray-200 rounded-2xl p-5 hover:border-gray-300 transition-all space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] font-mono font-bold text-gray-800 bg-white border border-gray-200 px-2 py-0.5 rounded shadow-2xs">
                            {c.id}
                          </span>
                          <span
                            className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full font-bold ${
                              c.priority === "Urgent"
                                ? "bg-red-100 text-red-800 border border-red-200"
                                : c.priority === "High"
                                ? "bg-amber-100 text-amber-800 border border-amber-200"
                                : "bg-blue-100 text-blue-800 border border-blue-200"
                            }`}
                          >
                            {c.priority} Priority
                          </span>
                          <span className="text-[10px] font-mono text-gray-500">{c.type}</span>
                        </div>

                        <span
                          className={`text-xs font-mono font-semibold flex items-center gap-1 ${
                            c.status === "Deployed"
                              ? "text-emerald-700"
                              : "text-emerald-600 animate-pulse"
                          }`}
                        >
                          {c.status === "Deployed" ? <CheckCircle2 className="w-3.5 h-3.5" /> : "●"} {c.status}
                        </span>
                      </div>

                      <div className="text-sm font-semibold text-gray-900 leading-snug">{c.title}</div>
                      {c.notes && <div className="text-[11px] text-gray-600 font-mono bg-white p-2.5 rounded-xl border border-gray-200">{c.notes}</div>}
                      <div className="text-[10px] font-mono text-gray-500 flex items-center justify-between">
                        <span>Submitted by {c.author}</span>
                        <span>{c.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Submit New Change Request Form */}
            <div>
              <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm sticky top-24">
                <div>
                  <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-emerald-600" /> Submit New Request
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Describe any copy, styling, section, or functional adjustments you would like made.
                  </p>
                </div>

                <form onSubmit={handleCreateChange} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase text-gray-700 font-bold">
                      Category
                    </label>
                    <select
                      value={newChangeType}
                      onChange={(e) => setNewChangeType(e.target.value as any)}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
                    >
                      <option value="Design">Design & Styling Adjustment</option>
                      <option value="Copy">Copywriting / Text Update</option>
                      <option value="Feature">Feature / Component Addition</option>
                      <option value="Performance">Performance / Animation Tweak</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase text-gray-700 font-bold">
                      Priority Level
                    </label>
                    <select
                      value={newChangePriority}
                      onChange={(e) => setNewChangePriority(e.target.value as any)}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
                    >
                      <option value="Normal">Normal (Next scheduled build)</option>
                      <option value="High">High (Within 6 hours)</option>
                      <option value="Urgent">Urgent (Immediate sprint focus)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase text-gray-700 font-bold">
                      Description & Notes
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={newChangeTitle}
                      onChange={(e) => setNewChangeTitle(e.target.value)}
                      placeholder="e.g. In the diagnostic overview card, update the live telemetry label to 'Real-Time Neural Dispatch'..."
                      className="w-full bg-white border border-gray-300 rounded-xl p-3.5 text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 font-mono shadow-2xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingChange || !newChangeTitle.trim()}
                    className="w-full py-3.5 rounded-xl bg-gray-900 text-white hover:bg-black font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99] cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{isSubmittingChange ? "Dispatching..." : "Dispatch to Dev Queue"}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: FOUNDER DIRECT SPRINT CHAT */}
        {activeTab === "chat" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center font-bold text-xs text-emerald-400">
                    NK
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Direct Sprint Channel</h3>
                    <p className="text-[11px] font-mono text-emerald-700 font-semibold">Nitin Kumar · Lead Engineer & Founder</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-gray-600 bg-gray-100 px-3 py-1 rounded-full border border-gray-200 font-medium">
                  REAL-TIME TELEGRAM LINKED
                </span>
              </div>

              {/* Chat Message Stream */}
              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "client" ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="text-[10px] font-mono text-gray-400 mb-1 px-1">
                      {msg.name} · {msg.time}
                    </div>
                    <div
                      className={`max-w-lg p-4 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === "client"
                          ? "bg-gray-900 text-white font-medium rounded-br-none shadow-sm"
                          : "bg-gray-100 border border-gray-200 text-gray-800 rounded-bl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input Bar */}
              <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-gray-200">
                <input
                  type="text"
                  value={newChatText}
                  onChange={(e) => setNewChatText(e.target.value)}
                  placeholder="Type a sprint question or note directly to Nitin..."
                  className="flex-1 bg-white border border-gray-300 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 font-mono shadow-2xs"
                />
                <button
                  type="submit"
                  disabled={!newChatText.trim()}
                  className="px-5 py-3 rounded-xl bg-gray-900 text-white hover:bg-black font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shrink-0"
                >
                  <Send className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB: VOICE MESSAGE STUDIO */}
        {activeTab === "voice" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Direct Voice Feedback & Briefings</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Recorded audio feedback synchronized with the developer queue.</p>
                  </div>
                  <span className="text-xs font-mono text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200 font-bold">
                    2 Audio Briefings
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 border-l-4 border-l-emerald-600 border-y border-r border-gray-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                          FOUNDER VOICE BRIEF
                        </span>
                        <span className="text-[10px] font-mono text-gray-500">Interactive Staging</span>
                      </div>
                      <span className="text-xs font-mono font-semibold text-gray-700 bg-white border border-gray-200 px-2.5 py-0.5 rounded-full">
                        0:42
                      </span>
                    </div>

                    <div className="text-sm font-bold text-gray-900">Staging Build Walkthrough & Shader Performance</div>
                    <div className="text-xs text-gray-600 italic bg-white p-3 rounded-xl border border-gray-200">
                      "Hey {selectedPersona.name}, just pushed staging build #{selectedPersona.lastCommitHash} with the responsive WebGL background and custom mobile gestures. Everything is clocking 100/100 on PageSpeed."
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-gray-500">
                      <span>By Nitin Kumar · Today at 10:15 AM</span>
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Reviewed
                      </span>
                    </div>
                  </div>

                  <div className="bg-gray-50 border-l-4 border-l-teal-600 border-y border-r border-gray-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded">
                          CLIENT VOICE NOTE
                        </span>
                        <span className="text-[10px] font-mono text-gray-500">Pricing & Scope</span>
                      </div>
                      <span className="text-xs font-mono font-semibold text-gray-700 bg-white border border-gray-200 px-2.5 py-0.5 rounded-full">
                        0:28
                      </span>
                    </div>

                    <div className="text-sm font-bold text-gray-900">Feedback on Pricing Cards & Mobile Alignment</div>
                    <div className="text-xs text-gray-600 italic bg-white p-3 rounded-xl border border-gray-200">
                      "Hi Nitin, love the staging build! On mobile screens, could we adjust the annual billing discount pill to be slightly more prominent? Everything else looks great."
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-gray-500">
                      <span>By {selectedPersona.name} · Yesterday at 4:30 PM</span>
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Staged
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Voice Message Recorder */}
            <div>
              <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm sticky top-24">
                <div>
                  <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <Mic className="w-4 h-4 text-emerald-600" /> Record Voice Feedback
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Speak directly to Nitin Kumar without typing long explanations.
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 mx-auto flex items-center justify-center text-emerald-700 shadow-sm cursor-pointer hover:scale-105 transition-transform" onClick={() => showToast("Microphone active — speak clearly")}>
                    <Mic className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-gray-800">CLICK TO RECORD AUDIO</div>
                    <div className="text-[11px] text-gray-500 font-mono mt-0.5">Encrypted Web Audio stream</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Audio Note Title (e.g. Hero animation tweak)..."
                    className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-600 font-mono shadow-2xs"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      triggerCelebration();
                      showToast("Voice message recorded and dispatched directly to Founder!");
                    }}
                    className="w-full py-3.5 rounded-xl bg-gray-900 text-white hover:bg-black font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Dispatch Voice Message</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: DELIVERABLE VAULT */}
        {activeTab === "assets" && (
          <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Production Deliverable Vault</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Download design tokens, Xcode schemes, Next.js source bundles, and audit documentation.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Asset 1 */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4 hover:border-gray-300 transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded border border-emerald-200 font-bold">
                      FIGMA MASTER
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">v2.4 Locked</span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">Full UI/UX Component System & Vector Kit</h4>
                  <p className="text-xs text-gray-600">Auto-layout tokens, typography scales, dark/light variants.</p>
                </div>
                <button
                  onClick={() => showToast("Figma master file link copied to clipboard")}
                  className="w-full py-2.5 bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 rounded-xl text-xs font-mono uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer font-bold shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Open Figma Tokens ↗</span>
                </button>
              </div>

              {/* Asset 2 */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4 hover:border-gray-300 transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded border border-blue-200 font-bold">
                      SOURCE CODE
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">Clean TypeScript</span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">Next.js 16 + Tailwind v4 Source Repository</h4>
                  <p className="text-xs text-gray-600">Zero boilerplate, audited SSR architecture, PostHog telemetry.</p>
                </div>
                <button
                  onClick={() => showToast("GitHub repository invite dispatched to registered client email")}
                  className="w-full py-2.5 bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 rounded-xl text-xs font-mono uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer font-bold shadow-2xs"
                >
                  <Code2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>GitHub Access ↗</span>
                </button>
              </div>

              {/* Asset 3 */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4 hover:border-gray-300 transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded border border-emerald-200 font-bold">
                      SEO & COMPLIANCE
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">Audit 100/100</span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">Lighthouse Performance & JSON-LD Report</h4>
                  <p className="text-xs text-gray-600">Full schema verification, sitemap hierarchy, and meta matrices.</p>
                </div>
                <button
                  onClick={() => showToast("Downloading SEO audit PDF bundle...")}
                  className="w-full py-2.5 bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 rounded-xl text-xs font-mono uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer font-bold shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Download Audit PDF</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: BILLING & ESCROW */}
        {activeTab === "billing" && (
          <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 space-y-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-200 pb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Billing, Retainer & Escrow Ledger</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Fixed pricing, milestone-gated escrow releases, and registered invoice records.
                </p>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono uppercase text-gray-500">Total Contract Value</div>
                <div className="text-2xl font-bold font-mono text-emerald-700">{selectedPersona.contractValue}</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-900 font-mono">INV-2026-081</span>
                    <span className="text-[10px] font-mono text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded border border-emerald-200 font-bold">
                      PAID · STRIPE ESCROW
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Deposit (50%) — Architecture & Design System Lock</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold font-mono text-gray-900">{selectedPersona.depositPaid}</span>
                  <button
                    onClick={() => showToast("Invoice receipt PDF downloaded")}
                    className="p-2.5 rounded-xl bg-white hover:bg-gray-100 border border-gray-300 text-gray-700 transition-all cursor-pointer shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-900 font-mono">INV-2026-082</span>
                    <span className="text-[10px] font-mono text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded border border-amber-200 font-bold">
                      SCHEDULED ON FINAL HANDOVER
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Final Release (50%) — Production DNS Cutover & Repository Transfer</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold font-mono text-gray-900">{selectedPersona.finalDue}</span>
                  <span className="text-xs font-mono text-gray-500">Due {selectedPersona.targetDate}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 border border-gray-800 rounded-2xl px-5 py-3.5 shadow-2xl text-xs font-mono text-white flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toast}</span>
        </div>
      )}

      {/* Portal Footer */}
      <footer className="mt-12 px-6 lg:px-12 py-6 border-t border-gray-200 bg-white text-xs text-gray-500 flex flex-wrap justify-between items-center max-w-7xl mx-auto w-full font-mono">
        <div>
          <span>© {new Date().getFullYear()} Nanhu Interactive · Private Workspace Gateway</span>
        </div>
        <div className="flex items-center gap-6 text-[11px]">
          <a href="/terms" className="hover:text-gray-900 transition-colors">Terms</a>
          <a href="/privacy" className="hover:text-gray-900 transition-colors">Privacy</a>
          <a href="/contact" className="hover:text-gray-900 transition-colors">Founder Desk</a>
        </div>
      </footer>
    </div>
  );
}
