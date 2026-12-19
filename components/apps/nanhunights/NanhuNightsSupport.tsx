"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  HelpCircle,
  Mail,
  Lock,
  Cloud,
  WifiOff,
  Volume2,
  ChevronDown,
  Check,
  Loader2,
  ArrowRight,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import NightSkyCanvas from "./NightSkyCanvas";
import NanhuNightsSubNav from "./NanhuNightsSubNav";
import { NANHU_NIGHTS_FAQS } from "./nanhunights-data";

const FAQ_CATEGORIES = [
  "All",
  "Getting Started",
  "Purchases & Parent Gate",
  "iCloud & Profiles",
  "Reading & Sleep Sounds",
  "Offline & Voices",
  "Privacy & Safety",
];

const QUICK_GUIDES = [
  {
    icon: Lock,
    title: "Restore Full Bookshelf",
    body: "Open Parent Dashboard (iPad) or Parent Area (iPhone), pass the parent gate, and tap Restore Purchases using the Apple ID you purchased with.",
    accent: "text-[#f6d277]",
  },
  {
    icon: Cloud,
    title: "Sync Shelves via iCloud",
    body: "Turn on private iCloud sync inside Parent settings to mirror reader profiles, saved favorites, and page progress across your devices.",
    accent: "text-[#9b8cf5]",
  },
  {
    icon: WifiOff,
    title: "Offline Books & Voices",
    body: "All 100 illustrated books and both narrator voices are bundled on-device—ideal for flights, road trips, and Wi-Fi-free bedtimes.",
    accent: "text-[#f6d277]",
  },
  {
    icon: Volume2,
    title: "Narration & Sleep Timer",
    body: "Adjust narration speed, toggle word highlighting or auto page turns inside any story, and set a gentle fade-out timer in Sleep Sounds.",
    accent: "text-[#9b8cf5]",
  },
];

export default function NanhuNightsSupport() {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Support ticket form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [device, setDevice] = useState("iPhone / iPad (iOS / iPadOS)");
  const [subject, setSubject] = useState("Full Bookshelf Purchase / Restore");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const visibleFaqs =
    selectedTopic === "All"
      ? NANHU_NIGHTS_FAQS
      : NANHU_NIGHTS_FAQS.filter((item) => item.category === selectedTopic);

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
          device,
          message,
          appName: "Nanhu Nights",
          _subject: `Support Ticket: Nanhu Nights - ${subject} (${name})`,
        }),
      });

      if (!res.ok) {
        throw new Error(
          "Unable to send your message right now. Please email hello@nanhuinteractive.dev directly."
        );
      }

      setSuccess(true);
      confetti({
        particleCount: 55,
        spread: 55,
        origin: { y: 0.75 },
        colors: ["#f6d277", "#9b8cf5", "#faf4e4"],
      });
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email hello@nanhuinteractive.dev."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="nn-shell min-h-screen pb-24 text-left">
      <NightSkyCanvas />
      <NanhuNightsSubNav active="support" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-12 space-y-12">
        {/* Support Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="nn-card-surface rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4 sm:gap-5">
            <Image
              src="/apps/nanhunights/icon.webp"
              alt="Nanhu Nights App Icon"
              width={72}
              height={72}
              className="rounded-2xl border border-white/20 nn-gold-glow shrink-0"
            />
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f6d277] block">
                NANHU NIGHTS · PARENT &amp; FAMILY SUPPORT
              </span>
              <h1 className="nn-serif text-3xl sm:text-5xl text-[#faf4e4]">
                Nanhu Nights Help Center
              </h1>
              <p className="text-sm sm:text-base text-[#b3bdd8] max-w-2xl leading-relaxed">
                Answers for restoring your Full Bookshelf purchase, syncing reader
                shelves with private iCloud, offline narration, and sleep sounds on
                iPhone and iPad.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/apps-site/app/nanhunights"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#faf4e4] hover:bg-white/[0.12] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#f6d277]" />
              <span>App Overview</span>
            </Link>
            <a
              href="#contact-support"
              className="inline-flex items-center gap-2 rounded-full bg-[#f6d277] px-4 py-2 text-xs font-semibold text-[#0a1022] hover:bg-[#ffe195] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact Support</span>
            </a>
          </div>
        </motion.section>

        {/* Quick Guides Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_GUIDES.map((guide, idx) => {
            const Icon = guide.icon;
            return (
              <motion.div
                key={guide.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="nn-card-surface rounded-2xl p-5 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                  <Icon className={`w-4 h-4 ${guide.accent}`} />
                </div>
                <h2 className="nn-serif text-xl text-[#faf4e4]">{guide.title}</h2>
                <p className="text-xs text-[#b3bdd8] leading-relaxed">{guide.body}</p>
              </motion.div>
            );
          })}
        </section>

        {/* Main Support Content: FAQs + Contact Ticket */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* FAQs Column */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="space-y-3">
              <h2 className="nn-serif text-3xl text-[#faf4e4] flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-[#f6d277]" />
                <span>Frequently Asked Questions</span>
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {FAQ_CATEGORIES.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => {
                      setSelectedTopic(topic);
                      setOpenIndex(0);
                    }}
                    className={`rounded-full px-3 py-1 text-xs transition-all ${
                      selectedTopic === topic
                        ? "bg-[#f6d277] text-[#090f20] font-semibold"
                        : "border border-white/15 bg-white/[0.04] text-[#c2cce6] hover:bg-white/[0.09]"
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {visibleFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-[#f6d277]/40 bg-[#141f3d]/95"
                        : "border-white/12 bg-[#0d152a]/85 hover:border-white/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9b8cf5] block">
                          {faq.category}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-[#faf4e4]">
                          {faq.q}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#f6d277] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#c1cbe4] leading-relaxed border-t border-white/10">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* Direct Support Ticket Form */}
          <motion.section
            id="contact-support"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 scroll-mt-36"
          >
            <div className="nn-card-surface rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#f6d277] block">
                  DIRECT HELP DESK
                </span>
                <h2 className="nn-serif text-2xl sm:text-3xl text-[#faf4e4] flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#f6d277]" />
                  <span>Send a Support Note</span>
                </h2>
                <p className="text-xs text-[#a6b3d1] leading-relaxed">
                  Reach the developer directly. We respond to every family inquiry
                  within 24 hours.
                </p>
              </div>

              {success ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#f6d277]/15 border border-[#f6d277]/40 flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5 text-[#f6d277]" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="nn-serif text-2xl text-[#faf4e4]">
                      Support Note Received
                    </h3>
                    <p className="text-xs text-[#b3bdd8] leading-relaxed max-w-xs mx-auto">
                      Thank you, {name}. Your Nanhu Nights message has been logged and
                      we’ll reply to {email} within 24 hours.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSuccess(false);
                      setErrorMessage("");
                      setMessage("");
                    }}
                    className="text-xs font-medium text-[#f6d277] hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#a6b3d1] block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Parent or guardian name"
                      className="w-full rounded-xl border border-white/15 bg-[#080d1c]/80 px-3.5 py-2.5 text-sm text-[#faf4e4] placeholder:text-[#6f7c9e] focus:outline-none focus:border-[#f6d277] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#a6b3d1] block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@icloud.com"
                      className="w-full rounded-xl border border-white/15 bg-[#080d1c]/80 px-3.5 py-2.5 text-sm text-[#faf4e4] placeholder:text-[#6f7c9e] focus:outline-none focus:border-[#f6d277] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#a6b3d1] block">
                      Device
                    </label>
                    <select
                      value={device}
                      onChange={(e) => setDevice(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080d1c]/80 px-3.5 py-2.5 text-sm text-[#faf4e4] focus:outline-none focus:border-[#f6d277] transition-colors appearance-none"
                    >
                      <option value="iPhone (iOS)">iPhone (iOS)</option>
                      <option value="iPad (iPadOS)">iPad (iPadOS)</option>
                      <option value="iPhone / iPad (iOS / iPadOS)">
                        Both iPhone &amp; iPad
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#a6b3d1] block">
                      Topic
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080d1c]/80 px-3.5 py-2.5 text-sm text-[#faf4e4] focus:outline-none focus:border-[#f6d277] transition-colors appearance-none"
                    >
                      <option value="Full Bookshelf Purchase / Restore">
                        Full Bookshelf Purchase / Restore
                      </option>
                      <option value="iCloud Reader Sync">
                        iCloud Reader Shelf Sync
                      </option>
                      <option value="Narration & Word Highlighting">
                        Narration, Speed &amp; Word Highlighting
                      </option>
                      <option value="Sleep Sounds & Timer">
                        Sleep Sounds &amp; Bedtime Timer
                      </option>
                      <option value="Bug Report / Other">
                        Bug Report or Story Feedback
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#a6b3d1] block">
                      How can we help?
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your device model, iOS/iPadOS version, and what happened..."
                      className="w-full rounded-xl border border-white/15 bg-[#080d1c]/80 px-3.5 py-2.5 text-sm text-[#faf4e4] placeholder:text-[#6f7c9e] focus:outline-none focus:border-[#f6d277] transition-colors resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 p-3 text-xs text-rose-200">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || !name || !email || !message}
                    className="w-full rounded-full bg-[#f6d277] py-3 text-sm font-semibold text-[#0a1022] hover:bg-[#ffe195] transition-all disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(246,210,119,0.2)]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Note...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Support Note</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-[#a6b3d1]">
                <div className="flex items-center gap-2 text-[#d9e0f2]">
                  <ShieldCheck className="w-4 h-4 text-[#9b8cf5] shrink-0" />
                  <span>Direct Email Support</span>
                </div>
                <p>
                  Prefer email? Write anytime to{" "}
                  <a
                    href="mailto:hello@nanhuinteractive.dev?subject=Nanhu%20Nights%20Support"
                    className="text-[#f6d277] hover:underline font-medium"
                  >
                    hello@nanhuinteractive.dev
                  </a>
                  .
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
