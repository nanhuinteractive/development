"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Send, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface Props {
  clientName: string;
}

export default function ClientFeedbackForm({ clientName }: Props) {
  const [state, handleSubmit] = useForm("xjywlaez");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");

  if (state.succeeded) {
    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch (_) {}

    return (
      <div className="py-8 text-center animate-in fade-in duration-300">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#729b22]/20 text-[#a4d632] mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h4 className="text-lg font-medium text-white mb-1">Feedback Delivered to Nitin!</h4>
        <p className="text-xs text-neutral-400 max-w-sm mx-auto">
          Thanks for your notes on the {clientName} preview. Nitin will review them and follow up via email/WhatsApp shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="client-notes" className="block text-xs font-mono text-neutral-300 mb-1.5">
          Notes or Requested Tweaks for {clientName}
        </label>
        <textarea
          id="client-notes"
          name="message"
          required
          rows={4}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="e.g. Love the typography, can we try our brand navy blue? Also interested in the pricing slider..."
          className="w-full rounded-2xl border border-white/10 bg-[#0e120f] p-3 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#729b22] focus:border-transparent transition-all"
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="text-xs text-red-400 mt-1" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="client-name" className="block text-xs font-mono text-neutral-400 mb-1">
            Your Name
          </label>
          <input
            id="client-name"
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex"
            className="w-full h-10 rounded-xl border border-white/10 bg-[#0e120f] px-3 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#729b22] focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label htmlFor="client-email" className="block text-xs font-mono text-neutral-400 mb-1">
            Your Email
          </label>
          <input
            id="client-email"
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full h-10 rounded-xl border border-white/10 bg-[#0e120f] px-3 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#729b22] focus:border-transparent transition-all"
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} className="text-xs text-red-400 mt-1" />
        </div>
      </div>

      <input type="hidden" name="client_preview" value={clientName} />

      <button
        type="submit"
        disabled={state.submitting}
        className="w-full h-11 rounded-xl bg-[#729b22] hover:bg-[#85b528] disabled:opacity-50 text-[#0e120f] text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md mt-2"
      >
        {state.submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Delivering to Nitin...</span>
          </>
        ) : (
          <>
            <span>Send Feedback to Nitin</span>
            <Send className="w-3.5 h-3.5" />
          </>
        )}
      </button>
    </form>
  );
}
