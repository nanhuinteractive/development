"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  Mail,
  ArrowRight,
  ShieldCheck,
  Loader2,
  KeyRound,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

export interface AuthenticatedUser {
  name: string;
  email: string;
  avatar: string;
  company: string;
  provider: "google" | "email";
  role?: "admin" | "client";
}

interface PortalLoginProps {
  onLogin: (user: AuthenticatedUser) => void;
}

export default function PortalLogin({ onLogin }: PortalLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loadingProvider, setLoadingProvider] = useState<"google" | "email" | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [magicLinkSent, setMagicLinkSent] = useState(false);

  const supabase = createClient();
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  // Handle Google Login
  const handleGoogleLogin = async () => {
    if (!configured) { setErrorMessage("Sign-in is not connected in this preview. Please explore the sample workspace below."); return; }
    setLoadingProvider("google");
    setErrorMessage(null);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/api/auth/callback?next=/portal`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      console.error("[Google Auth Error]", err);
      setErrorMessage(err.message || "Failed to initiate Google authentication. Please try again.");
      setLoadingProvider(null);
    }
  };

  // Handle Email Login (Password or OTP Magic Link)
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) { setErrorMessage("Sign-in is not connected in this preview. Please explore the sample workspace below."); return; }
    if (!email) {
      setErrorMessage("Please enter your registered workspace email.");
      return;
    }

    setLoadingProvider("email");
    setErrorMessage(null);

    try {
      if (password) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        if (data?.user) {
          const { data: profile } = await (supabase as any)
            .from("profiles")
            .select("role, full_name")
            .eq("id", data.user.id)
            .single();

          const role = profile?.role || "client";
          const displayName = profile?.full_name || data.user.user_metadata?.full_name || email.split("@")[0];

          onLogin({
            name: displayName,
            email: data.user.email || email,
            avatar: displayName.slice(0, 2).toUpperCase(),
            company: role === "admin" ? "Nanhu Interactive" : "Client Workspace",
            provider: "email",
            role: role as any,
          });
          setLoadingProvider(null);
          return;
        }
      } else {
        // Send Magic Link OTP
        const { error } = await supabase.auth.signInWithOtp({
          email: email.trim(),
          options: {
            emailRedirectTo: `${window.location.origin}/api/auth/callback?next=/portal`,
          },
        });

        if (error) throw error;

        setMagicLinkSent(true);
        setLoadingProvider(null);
        return;
      }
    } catch (err: any) {
      console.error("[Email Auth Error]", err);
      setErrorMessage(
        err.message ||
          "Unable to authenticate workspace email. Please verify your credentials or request a magic link."
      );
      setLoadingProvider(null);
    }
  };

  const year = new Date().getFullYear();

  return (
    <div
      className="n-portal-login min-h-screen text-[#0a1020] flex flex-col justify-between relative selection:bg-[#0a1020] selection:text-white"
      style={{
        backgroundColor: "#fffdf8",
        fontFamily: "var(--sans)",
      }}
    >
      {/* Minimal Top Header - Brand & Back to Studio */}
      <header className="relative z-10 px-6 sm:px-10 py-5 flex items-center justify-between border-b border-[#0a1020]/8 bg-[#fffdf8]/80 backdrop-blur-md">
        <a href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo.png"
            alt="Nanhu Interactive"
            width={32}
            height={32}
            className="rounded-xl shadow-xs border border-[#0a1020]/10 group-hover:scale-105 transition-transform"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold tracking-tight text-[#0a1020]">
              Nanhu Interactive
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0a1020]/5 text-[#0a1020] font-semibold tracking-wider uppercase border border-[#0a1020]/10">
              PORTAL
            </span>
          </div>
        </a>

        <a
          href="/"
          className="text-xs text-[#0a1020] hover:text-black transition-all flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#f7f4ee] border border-[#0a1020]/10 cursor-pointer font-semibold shadow-xs"
        >
          <span>Back to Studio</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#0a1020]" />
        </a>
      </header>

      {/* Main Login Layout Container - Centered */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-6 sm:p-12 my-auto">
        <div className="w-full max-w-[460px] space-y-6">
          {/* Main Card */}
          <div className="bg-white border border-[#0a1020]/10 rounded-3xl p-8 sm:p-10 shadow-[0_24px_60px_rgba(10,16,32,0.06)] space-y-7 text-left">
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0a1020]/5 border border-[#0a1020]/10 text-xs text-[#0a1020] mb-1 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="tracking-wide uppercase text-[10px] font-mono font-semibold">YOUR PRIVATE PROJECT SPACE</span>
              </div>
              {!configured && <div className="n-form-status"><p>Client sign-in is not connected in this preview.</p><Link className="n-text-link" href="/testing-portal">Explore the sample workspace</Link></div>}
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a1020] leading-tight font-sans">
                Sign in to your <em style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 400 }} className="text-[#0a1020]">workspace.</em>
              </h1>
              <p className="text-xs sm:text-sm text-[#555f71] leading-relaxed">
                Review milestone deliverables, inspect staging code, submit change requests, and track invoices.
              </p>
            </div>

            {/* Magic Link Confirmation */}
            {magicLinkSent && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs space-y-1 text-center">
                <div className="flex items-center justify-center gap-1.5 font-bold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Magic Link Dispatched!</span>
                </div>
                <p>Check <strong>{email}</strong> for your one-click secure login link.</p>
              </div>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium">
                {errorMessage}
              </div>
            )}

            {/* 1. Login with Google Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loadingProvider !== null}
              className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-[#faf8f4] text-[#1f2937] border border-[#0a1020]/12 text-sm font-semibold flex items-center justify-center gap-3 transition-all shadow-xs active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loadingProvider === "google" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#1f2937]" />
                  <span>Connecting to Google Account...</span>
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
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-[1px] bg-[#0a1020]/10" />
              <span className="text-[11px] uppercase text-[#7a818e] tracking-wider font-semibold font-mono">
                Or sign in with email
              </span>
              <div className="flex-1 h-[1px] bg-[#0a1020]/10" />
            </div>

            {/* 2. Email & Password Form */}
            <form onSubmit={handleEmailLogin} className="space-y-4">
              {/* Work Email Field */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="portal-email"
                    className="text-xs font-semibold text-[#0a1020] tracking-wide"
                  >
                    Work Email
                  </label>
                  <span className="text-[11px] text-[#7a818e]">
                    registered workspace
                  </span>
                </div>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#7a818e] flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="portal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    style={{
                      backgroundColor: "#faf8f4",
                      color: "#0a1020",
                      borderColor: "rgba(10, 16, 32, 0.12)",
                      paddingLeft: "2.75rem",
                      paddingRight: "1rem",
                      paddingTop: "0.85rem",
                      paddingBottom: "0.85rem",
                      borderRadius: "0.85rem",
                      fontSize: "0.875rem",
                      width: "100%",
                      outline: "none",
                    }}
                    className="placeholder:text-[#8b919e] focus:border-[#0a1020] focus:bg-white focus:ring-1 focus:ring-[#0a1020]/20 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Access Key / Password Field */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="portal-password"
                    className="text-xs font-semibold text-[#0a1020] tracking-wide"
                  >
                    Access Key / Password
                  </label>
                  <span className="text-[11px] text-[#7a818e]">
                    leave blank for magic link
                  </span>
                </div>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#7a818e] flex items-center justify-center">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <input
                    id="portal-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Optional (sends magic link if blank)"
                    style={{
                      backgroundColor: "#faf8f4",
                      color: "#0a1020",
                      borderColor: "rgba(10, 16, 32, 0.12)",
                      paddingLeft: "2.75rem",
                      paddingRight: "1rem",
                      paddingTop: "0.85rem",
                      paddingBottom: "0.85rem",
                      borderRadius: "0.85rem",
                      fontSize: "0.875rem",
                      width: "100%",
                      outline: "none",
                    }}
                    className="placeholder:text-[#8b919e] focus:border-[#0a1020] focus:bg-white focus:ring-1 focus:ring-[#0a1020]/20 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs text-[#555f71] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-[#0a1020]/20 text-[#0a1020] focus:ring-0 w-3.5 h-3.5 accent-[#0a1020]"
                  />
                  <span>Remember this device</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loadingProvider !== null}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#0a1020] text-white hover:bg-[#1a253a] font-bold text-sm tracking-tight flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loadingProvider === "email" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Authenticating Workspace...</span>
                  </>
                ) : (
                  <>
                    <span>{password ? "Enter Workspace" : "Send One-Click Magic Link"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Security & Infrastructure Trust Badge */}
          <div className="flex items-center justify-center gap-4 text-xs text-[#687183] font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              TLS 1.3 256-bit Encrypted
            </span>
            <span>•</span>
            <span>SOC 2 Type II Edge</span>
            <span>•</span>
            <span>Role-Based Access</span>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 px-6 sm:px-10 py-5 border-t border-[#0a1020]/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#687183]">
        <span>© {year} Nanhu Interactive · Client Portal</span>
        <a
          href="/"
          className="text-[#0a1020] hover:underline font-semibold inline-flex items-center gap-1"
        >
          <span>Back to Studio</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </footer>
    </div>
  );
}
