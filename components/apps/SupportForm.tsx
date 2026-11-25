"use client";

import { useState } from "react";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";

interface SupportFormProps {
  appName: string;
}

export default function SupportForm({ appName }: SupportFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Technical Help");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("https://formspree.io/f/xjywlaez", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          appName,
          _subject: `Support Ticket: ${appName} - ${subject} (${name})`,
        }),
      });

      if (!res.ok) {
        throw new Error("Unable to submit support ticket. Please try again or email support@nanhuinteractive.dev");
      }

      setSuccess(true);
      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.75 },
        colors: ["#10b981", "#0f172a", "#64748b"],
      });
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="py-8 text-center space-y-4">
        <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
          <Check className="w-5 h-5 text-emerald-600" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-900 font-sans">Support Ticket Created</h3>
          <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
            Your request for {appName} has been logged. An engineer will follow up at {email} within 24 hours.
          </p>
        </div>
        <button
          onClick={() => { setSuccess(false); setErrorMessage(""); }}
          className="text-xs text-emerald-600 font-medium hover:underline cursor-pointer pt-1"
        >
          Submit another ticket
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="space-y-1">
        <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
          Full Name
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
        />
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
          Apple ID / Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@icloud.com"
          className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
        />
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
          Issue Category
        </label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
        >
          <option value="Technical Help">Technical Help / Bug Report</option>
          <option value="Subscription Issue">StoreKit Subscription / Billing</option>
          <option value="Feature Request">Feature Suggestion</option>
          <option value="Other">General Inquiry</option>
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider">
          Describe your issue
        </label>
        <textarea
          required
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Include iOS version, device model, and any error steps..."
          className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors resize-none"
        />
      </div>

      {errorMessage && (
        <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting || !name || !email || !message}
        className="w-full py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Submitting Ticket...</span>
          </>
        ) : (
          <>
            <span>Submit Ticket</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </>
        )}
      </button>
    </form>
  );
}
