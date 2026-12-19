"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Sparkles,
  Volume2,
  Cloud,
  Lock,
  Moon,
  WifiOff,
  Check,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Timer,
  CloudRain,
  Waves,
  Wind,
  Trees,
  Flame,
  Music,
  ShieldCheck,
  Tablet,
  Smartphone,
  HelpCircle,
} from "lucide-react";
import NightSkyCanvas from "./NightSkyCanvas";
import NanhuNightsSubNav from "./NanhuNightsSubNav";
import {
  STORY_SHOWCASE,
  SLEEP_SOUNDS,
  DEVICE_SLIDES,
  type StoryCategory,
} from "./nanhunights-data";

const READ_ALONG_WORDS = [
  "High",
  "above",
  "the",
  "whispering",
  "pines,",
  "a",
  "sleepy",
  "fox",
  "curled",
  "his",
  "tail",
  "and",
  "watched",
  "the",
  "silver",
  "moon",
  "drift",
  "slowly",
  "across",
  "the",
  "quiet",
  "sky.",
];

const CATEGORIES: StoryCategory[] = [
  "All",
  "Animal Adventures",
  "Fairy Tales",
  "Magical Worlds",
  "Friendship & Kindness",
];

function SoundIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case "rain":
      return <CloudRain className={className} />;
    case "waves":
      return <Waves className={className} />;
    case "wind":
      return <Wind className={className} />;
    case "crickets":
      return <Moon className={className} />;
    case "forest":
      return <Trees className={className} />;
    case "fireside":
      return <Flame className={className} />;
    case "dream":
      return <Sparkles className={className} />;
    case "lullaby":
    default:
      return <Music className={className} />;
  }
}

export default function NanhuNightsMarketing() {
  const [heroDevice, setHeroDevice] = useState<"ipad" | "iphone">("ipad");
  const [selectedCategory, setSelectedCategory] = useState<StoryCategory>("All");
  const [slideIdx, setSlideIdx] = useState(0);

  // Interactive Read-Along Simulator state
  const [isPlayingRead, setIsPlayingRead] = useState(true);
  const [narrator, setNarrator] = useState<1 | 2>(1);
  const [speed, setSpeed] = useState<0.8 | 1.0 | 1.2>(1.0);
  const [wordHighlight, setWordHighlight] = useState(true);
  const [autoTurn, setAutoTurn] = useState(true);
  const [activeWord, setActiveWord] = useState(0);

  // Interactive Sleep Sounds state
  const [activeSound, setActiveSound] = useState<string>("rain");
  const [timerMinutes, setTimerMinutes] = useState<15 | 30 | 45>(30);

  useEffect(() => {
    if (!isPlayingRead) return;
    const intervalMs = Math.round(440 / speed);
    const timer = window.setInterval(() => {
      setActiveWord((prev) => (prev + 1) % READ_ALONG_WORDS.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlayingRead, speed]);

  const filteredStories =
    selectedCategory === "All"
      ? STORY_SHOWCASE.slice(0, 8)
      : STORY_SHOWCASE.filter((s) => s.category === selectedCategory);

  const currentSlide = DEVICE_SLIDES[slideIdx];

  return (
    <div className="nn-shell min-h-screen pb-24 text-left">
      <NightSkyCanvas />
      <NanhuNightsSubNav active="overview" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-12 sm:pt-18 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: -4, scale: 1.04 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="relative shrink-0"
              >
                <div className="absolute -inset-2 rounded-3xl bg-[#f6d277]/20 blur-xl" />
                <Image
                  src="/apps/nanhunights/icon.webp"
                  alt="Nanhu Nights App Icon"
                  width={84}
                  height={84}
                  priority
                  className="relative rounded-[22px] border border-white/20 nn-gold-glow"
                />
              </motion.div>
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f6d277]/30 bg-[#f6d277]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f6d277]">
                  <Moon className="w-3 h-3" />
                  iOS &amp; iPadOS · Ages 3–8
                </span>
                <p className="text-xs text-[#9ca8c7] font-mono">
                  100 illustrated bedtime stories · Offline-ready
                </p>
              </div>
            </div>

            <h1 className="nn-serif text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.06] text-[#faf4e4]">
              A sleepy fox watches the moon.{" "}
              <span className="text-[#f6d277] italic">
                A little star can’t fall asleep.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#e2e7f4] font-medium leading-snug">
              Which story will your family choose tonight?
            </p>

            <p className="text-sm sm:text-base text-[#b3bdd8] leading-relaxed max-w-xl">
              Nanhu Nights brings 100 illustrated bedtime stories to iPhone and iPad for
              children ages 3–8. Curl up and read a picture book aloud, or let one of two
              narrators tell the story while you follow the words together. All 100 books
              and both voices are included on your device, so the stories you’ve unlocked
              are ready even when you’re offline.
            </p>

            {/* Quick Trust Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { icon: WifiOff, text: "100% Offline Stories & Voices" },
                { icon: ShieldCheck, text: "No Ads or Subscriptions" },
                { icon: Lock, text: "Parent Gate Protected" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-xs text-[#d9e0f2]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#f6d277]" />
                  {text}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#stories"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f6d277] px-6 py-3 text-sm font-semibold text-[#0a1022] shadow-[0_10px_28px_rgba(246,210,119,0.28)] hover:bg-[#ffe195] transition-all hover:-translate-y-0.5"
              >
                <BookOpen className="w-4 h-4" />
                <span>Explore the 100 Stories</span>
              </a>
              <Link
                href="/apps-site/app/nanhunights/support"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-medium text-[#faf4e4] hover:bg-white/[0.12] transition-all"
              >
                <HelpCircle className="w-4 h-4 text-[#9b8cf5]" />
                <span>App Support &amp; FAQs</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Interactive Device Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9ca8c7]">
                App Preview
              </span>
              <div className="inline-flex rounded-full border border-white/15 bg-[#0c1429]/90 p-1">
                <button
                  type="button"
                  onClick={() => setHeroDevice("ipad")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${
                    heroDevice === "ipad"
                      ? "bg-[#f6d277] text-[#090f20]"
                      : "text-[#b6c2df] hover:text-white"
                  }`}
                >
                  <Tablet className="w-3.5 h-3.5" />
                  iPadOS
                </button>
                <button
                  type="button"
                  onClick={() => setHeroDevice("iphone")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${
                    heroDevice === "iphone"
                      ? "bg-[#f6d277] text-[#090f20]"
                      : "text-[#b6c2df] hover:text-white"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  iOS
                </button>
              </div>
            </div>

            <div className="nn-card-surface rounded-3xl p-3 sm:p-4 relative overflow-hidden">
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-[#f6d277]/15 via-transparent to-[#9b8cf5]/15 pointer-events-none" />
              <AnimatePresence mode="wait">
                {heroDevice === "ipad" ? (
                  <motion.div
                    key="ipad"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35 }}
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080d1c]"
                  >
                    <Image
                      src="/apps/nanhunights/ipad-screen1.jpg"
                      alt="Nanhu Nights on iPad — Tonight, meet a sleepy fox"
                      width={1024}
                      height={768}
                      priority
                      className="w-full h-auto object-cover"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="iphone"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35 }}
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080d1c] max-w-[420px] mx-auto"
                  >
                    <Image
                      src="/apps/nanhunights/screen1.jpg"
                      alt="Nanhu Nights on iPhone — Tonight, meet a sleepy fox"
                      width={998}
                      height={1024}
                      className="w-full h-auto object-cover"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Four Key Pillars — Interactive Bedtime Experience */}
      <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 py-10 space-y-12">
        {/* Pillar 1: Find a story for tonight's mood */}
        <motion.div
          id="stories"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="nn-card-surface rounded-3xl p-6 sm:p-10 space-y-7 scroll-mt-36"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f6d277] block">
                01 · CURATED FOR EVERY EVENING
              </span>
              <h2 className="nn-serif text-3xl sm:text-4xl text-[#faf4e4]">
                Find a story for tonight’s mood.
              </h2>
              <p className="text-sm sm:text-base text-[#b3bdd8] leading-relaxed">
                Browse animal adventures, fairy tales, magical worlds, and stories about
                friendship and kindness. Start with four free books, including{" "}
                <span className="text-[#faf4e4] font-medium">
                  The Sleepy Fox and the Moon
                </span>{" "}
                and{" "}
                <span className="text-[#faf4e4] font-medium">
                  The Whispering Ocean
                </span>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-[#f6d277] text-[#090f20] shadow-sm"
                      : "border border-white/15 bg-white/[0.04] text-[#c7d1ea] hover:bg-white/[0.1]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredStories.map((story) => (
                <motion.article
                  layout
                  key={story.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl border border-white/12 bg-gradient-to-br ${story.accent} p-4 flex flex-col justify-between gap-4`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-[#d8e0f5]/80">
                        {story.category}
                      </span>
                      {story.free ? (
                        <span className="rounded-full bg-[#f6d277]/20 border border-[#f6d277]/40 px-2 py-0.5 text-[10px] font-mono font-semibold text-[#f6d277]">
                          FREE
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-mono text-[#cbd5ee]">
                          <Lock className="w-2.5 h-2.5" />
                          Bookshelf
                        </span>
                      )}
                    </div>
                    <h3 className="nn-serif text-xl text-[#faf4e4] leading-snug">
                      {story.title}
                    </h3>
                    <p className="text-xs text-[#c6d0e8] leading-relaxed">
                      {story.blurb}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono text-[#9ca8c7]">
                    <span>{story.duration}</span>
                    <span>{story.ages}</span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Pillar 2: Read at your child's pace (Interactive Word-Highlighting Demo) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center nn-card-surface rounded-3xl p-6 sm:p-10"
        >
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f6d277] block">
              02 · DUAL NARRATION &amp; READ-ALONG
            </span>
            <h2 className="nn-serif text-3xl sm:text-4xl text-[#faf4e4]">
              Read at your child’s pace.
            </h2>
            <p className="text-sm sm:text-base text-[#b3bdd8] leading-relaxed">
              Turn the pages together, or let them turn automatically as the narrator
              reads. Choose either of two warm built-in voices, adjust the narration
              speed, and turn on word highlighting to follow along—even completely offline.
            </p>
            <ul className="space-y-2.5 text-sm text-[#dce3f5]">
              {[
                "Two distinct on-device narrators included",
                "Manual page turns or automatic story progression",
                "Adjustable narration pace for early readers",
                "Optional live word-by-word highlighting",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#f6d277] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Read-Along Card */}
          <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-[#080e20]/90 p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#f6d277] block">
                  INTERACTIVE READING PREVIEW
                </span>
                <p className="nn-serif text-xl text-[#faf4e4]">
                  The Sleepy Fox and the Moon
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlayingRead((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f6d277] px-4 py-1.5 text-xs font-semibold text-[#0a1022] hover:bg-[#ffe195] transition-colors"
              >
                {isPlayingRead ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause Preview</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play Preview</span>
                  </>
                )}
              </button>
            </div>

            {/* Highlighted Sentence */}
            <div className="py-3 min-h-[112px] flex items-center">
              <p className="nn-serif text-2xl sm:text-[1.75rem] leading-[1.45] text-[#cbd5ed]">
                {READ_ALONG_WORDS.map((word, idx) => {
                  const isActive = wordHighlight && idx === activeWord;
                  const isPast = wordHighlight && idx < activeWord;
                  return (
                    <span
                      key={idx}
                      className={`inline-block mr-1.5 px-1 rounded-md transition-all duration-200 ${
                        isActive
                          ? "bg-[#f6d277]/25 text-[#f6d277] scale-[1.03]"
                          : isPast
                          ? "text-[#faf4e4]"
                          : "text-[#8e9bb9]"
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
              </p>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setNarrator((n) => (n === 1 ? 2 : 1))}
                className="rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-left hover:bg-white/[0.08] transition-colors"
              >
                <span className="block font-mono text-[10px] text-[#9ca8c7]">
                  NARRATOR
                </span>
                <span className="text-xs font-semibold text-[#faf4e4]">
                  Voice {narrator} of 2
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setSpeed((s) => (s === 0.8 ? 1.0 : s === 1.0 ? 1.2 : 0.8))
                }
                className="rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-left hover:bg-white/[0.08] transition-colors"
              >
                <span className="block font-mono text-[10px] text-[#9ca8c7]">
                  SPEED
                </span>
                <span className="text-xs font-semibold text-[#faf4e4]">
                  {speed.toFixed(1)}× {speed === 0.8 ? "Calm" : speed === 1.0 ? "Cozy" : "Lively"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setWordHighlight((w) => !w)}
                className="rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-left hover:bg-white/[0.08] transition-colors"
              >
                <span className="block font-mono text-[10px] text-[#9ca8c7]">
                  HIGHLIGHTING
                </span>
                <span
                  className={`text-xs font-semibold ${
                    wordHighlight ? "text-[#f6d277]" : "text-[#9ca8c7]"
                  }`}
                >
                  {wordHighlight ? "Words On" : "Off"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAutoTurn((a) => !a)}
                className="rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-left hover:bg-white/[0.08] transition-colors"
              >
                <span className="block font-mono text-[10px] text-[#9ca8c7]">
                  PAGE TURN
                </span>
                <span
                  className={`text-xs font-semibold ${
                    autoTurn ? "text-[#9b8cf5]" : "text-[#faf4e4]"
                  }`}
                >
                  {autoTurn ? "Auto-turn" : "Manual"}
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Pillar 3 & Pillar 4 Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Pillar 3: Reader Shelf & iCloud Sync */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 nn-card-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f6d277] block">
                03 · PERSONAL SHELVES &amp; ICLOUD
              </span>
              <h2 className="nn-serif text-3xl text-[#faf4e4]">
                Give each reader their own place on the shelf.
              </h2>
              <p className="text-sm text-[#b3bdd8] leading-relaxed">
                Save favorites and pick up right where you left off. Parents can also
                sync a reader’s progress across iPhone and iPad using their private
                iCloud.
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-white/12 bg-[#080e20]/80 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f6d277]/15 border border-[#f6d277]/30 flex items-center justify-center text-[#f6d277]">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#faf4e4]">
                      The Book That Wouldn’t Shut
                    </p>
                    <p className="text-xs text-[#9ca8c7]">
                      Continue reading · Page 4 of 8
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-mono text-[#faf4e4]">
                  Saved
                </span>
              </div>

              <div className="rounded-2xl border border-[#9b8cf5]/25 bg-[#9b8cf5]/10 p-4 flex items-start gap-3">
                <Cloud className="w-5 h-5 text-[#9b8cf5] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#faf4e4]">
                    Private Family iCloud Sync
                  </p>
                  <p className="text-xs text-[#b7c2df] leading-relaxed">
                    Encrypted with your own Apple ID. Switch seamlessly from living-room
                    iPad to bedside iPhone.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Pillar 4: Interactive Sleep Sounds & Timer */}
          <motion.div
            id="sleep-sounds"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 nn-card-surface rounded-3xl p-6 sm:p-8 space-y-6 scroll-mt-36"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9b8cf5] block">
                  04 · SLEEP SOUNDS &amp; BEDTIME TIMER
                </span>
                <h2 className="nn-serif text-3xl text-[#faf4e4]">
                  Wind down after the last page.
                </h2>
                <p className="text-sm text-[#b3bdd8]">
                  Listen to rainfall, ocean waves, wind, or crickets, and set a sleep
                  timer to gently fade the sound.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#9b8cf5]/35 bg-[#9b8cf5]/15 px-3.5 py-2 shrink-0 self-start">
                <Timer className="w-3.5 h-3.5 text-[#c7bdfc]" />
                {([15, 30, 45] as const).map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setTimerMinutes(mins)}
                    className={`rounded-full px-2 py-0.5 text-[11px] font-mono transition-colors ${
                      timerMinutes === mins
                        ? "bg-[#9b8cf5] text-[#090f20] font-semibold"
                        : "text-[#d5d0f8] hover:text-white"
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SLEEP_SOUNDS.map((sound) => {
                const isSelected = activeSound === sound.id;
                return (
                  <motion.button
                    key={sound.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveSound(sound.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? "border-[#9b8cf5]/65 bg-[#1b274b] shadow-[0_0_24px_rgba(155,140,245,0.22)]"
                        : "border-white/10 bg-[#0d1630]/80 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <SoundIcon
                        id={sound.id}
                        className={`w-4 h-4 ${
                          isSelected ? "text-[#b6a9ff]" : "text-[#8e99c2]"
                        }`}
                      />
                      {sound.includedFree ? (
                        <Volume2
                          className={`w-3.5 h-3.5 ${
                            isSelected ? "text-[#f6d277]" : "text-[#6e7ca2]"
                          }`}
                        />
                      ) : (
                        <Lock className="w-3 h-3 text-[#7a87ad]" />
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[#faf4e4] leading-snug">
                      {sound.name}
                    </p>
                    <p className="text-[10px] text-[#94a2c5] mt-1 leading-snug">
                      {sound.includedFree ? "Included free" : "Full Bookshelf"}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            <div className="rounded-xl border border-white/10 bg-[#080e20]/80 px-4 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-end gap-1 h-4" aria-hidden="true">
                  {[0.55, 0.9, 0.65, 1.0, 0.7].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ scaleY: [0.4, h, 0.45] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        delay: i * 0.16,
                        ease: "easeInOut",
                      }}
                      className="w-1 h-4 rounded-full bg-[#9b8cf5] origin-bottom"
                    />
                  ))}
                </div>
                <p className="text-xs text-[#d6def2] truncate">
                  Playing{" "}
                  <span className="font-semibold text-[#faf4e4]">
                    {SLEEP_SOUNDS.find((s) => s.id === activeSound)?.name}
                  </span>{" "}
                  — gentle fade out after {timerMinutes} minutes
                </p>
              </div>
              <span className="hidden sm:inline font-mono text-[10px] text-[#9b8cf5] shrink-0">
                TIMER READY
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive App Store Screen Gallery (iPadOS & iOS) */}
      <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="nn-card-surface rounded-3xl p-6 sm:p-10 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f6d277] block">
                INSIDE THE APP · IPHONE &amp; IPAD
              </span>
              <h2 className="nn-serif text-3xl sm:text-4xl text-[#faf4e4]">
                Crafted for quiet nights on every Apple screen.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={() =>
                  setSlideIdx((i) => (i - 1 + DEVICE_SLIDES.length) % DEVICE_SLIDES.length)
                }
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.05] flex items-center justify-center text-[#faf4e4] hover:bg-white/[0.12] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs text-[#a6b3d1] px-2">
                {slideIdx + 1} / {DEVICE_SLIDES.length}
              </span>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={() => setSlideIdx((i) => (i + 1) % DEVICE_SLIDES.length)}
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.05] flex items-center justify-center text-[#faf4e4] hover:bg-white/[0.12] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl overflow-hidden border border-white/12 bg-[#080d1c] flex items-center justify-center max-h-[460px]"
                >
                  <Image
                    src={currentSlide.image}
                    alt={`${currentSlide.device} preview: ${currentSlide.headline}`}
                    width={currentSlide.width}
                    height={currentSlide.height}
                    className={
                      currentSlide.device === "iPad"
                        ? "w-full h-auto object-cover"
                        : "h-[420px] sm:h-[450px] w-auto object-contain"
                    }
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f6d277]/15 border border-[#f6d277]/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#f6d277]">
                {currentSlide.eyebrow}
              </span>
              <h3 className="nn-serif text-3xl text-[#faf4e4]">
                {currentSlide.headline}
              </h3>
              <p className="text-sm text-[#b3bdd8] leading-relaxed">
                {currentSlide.caption}
              </p>

              {/* Thumbnail selector pills */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                {DEVICE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`rounded-xl border px-3 py-2 text-left transition-all ${
                      idx === slideIdx
                        ? "border-[#f6d277]/60 bg-[#f6d277]/10 text-[#faf4e4]"
                        : "border-white/10 bg-white/[0.03] text-[#9ca8c7] hover:bg-white/[0.07]"
                    }`}
                  >
                    <span className="block font-mono text-[10px] opacity-75">
                      {slide.device}
                    </span>
                    <span className="text-xs font-medium line-clamp-1">
                      {slide.headline}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Honest Pricing & Family Safety */}
      <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="nn-card-surface rounded-3xl p-7 sm:p-9 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9ca8c7] block">
              BEGIN TONIGHT · FREE TO START
            </span>
            <h2 className="nn-serif text-3xl text-[#faf4e4]">
              Start with four free books.
            </h2>
            <p className="text-sm text-[#b3bdd8] leading-relaxed">
              Try Nanhu Nights with your family right away—complete with both narrators,
              word highlighting, reader shelves, and starter sleep sounds.
            </p>
            <ul className="space-y-2.5 text-sm text-[#dce3f5] pt-1">
              {[
                "4 full illustrated stories, including The Sleepy Fox and the Moon & The Whispering Ocean",
                "Both built-in voice narrators & read-along highlighting",
                "Gentle rainfall, Ocean waves, Light wind & Evening crickets",
                "Offline playback with zero ads",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#9b8cf5] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#f6d277]/35 bg-gradient-to-br from-[#192344] via-[#121a35] to-[#0c1227] p-7 sm:p-9 space-y-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f6d277]">
                ONE-TIME UNLOCK · NO SUBSCRIPTION
              </span>
              <span className="rounded-full bg-[#f6d277]/20 border border-[#f6d277]/40 px-3 py-1 text-[11px] font-mono text-[#f6d277]">
                Parent Gate Protected
              </span>
            </div>
            <h2 className="nn-serif text-3xl text-[#faf4e4]">
              Full Bookshelf Purchase
            </h2>
            <p className="text-sm text-[#c7d1eb] leading-relaxed">
              A single Full Bookshelf purchase unlocks the other 96 stories and
              additional sleep sounds for every reader profile on the device.
            </p>
            <ul className="space-y-2.5 text-sm text-[#faf4e4] pt-1">
              {[
                "All 100 illustrated bedtime stories unlocked offline",
                "Additional sleep sounds: Night forest, Fireside, Dream music & Moonlit lullaby",
                "Unlocked for every child's reader shelf on the device",
                "Purchases & family settings stay behind a parent gate",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#f6d277] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* Closing Sign-off */}
      <section className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-12 pb-6 text-center space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <Sparkles className="w-6 h-6 text-[#f6d277] mx-auto" />
          <h2 className="nn-serif text-4xl sm:text-5xl text-[#faf4e4]">
            Little stories. <span className="text-[#f6d277] italic">Sweet dreams.</span>
          </h2>
          <p className="text-sm text-[#a6b3d1] max-w-lg mx-auto leading-relaxed">
            Built for iPhone and iPad by Nanhu Interactive. Have a question about
            restoring a purchase, iCloud sync, or bedtime reading features?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/apps-site/app/nanhunights/support"
              className="inline-flex items-center gap-2 rounded-full bg-[#f6d277] px-6 py-2.5 text-sm font-semibold text-[#0a1022] hover:bg-[#ffe195] transition-all"
            >
              Visit Nanhu Nights Support
            </Link>
            <Link
              href="/apps-site/app/nanhunights/privacy"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-sm font-medium text-[#faf4e4] hover:bg-white/[0.1] transition-all"
            >
              Privacy Policy
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
