"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Pause, Volume2, VolumeX, MessageSquare, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

interface FounderVoiceNoteProps {
  className?: string;
  variant?: "card" | "embedded";
}

const BAR_HEIGHTS = [
  28, 42, 65, 30, 85, 95, 60, 45, 78, 90, 100, 68, 42, 82, 92, 70, 
  35, 60, 78, 88, 52, 38, 84, 65, 45, 72, 88, 55, 32, 68, 42, 25, 
  38, 55, 32, 18
];

export default function FounderVoiceNote({ className = "", variant = "card" }: FounderVoiceNoteProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(38);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25 | 1.5 | 2>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn("Audio playback interrupted or file not loaded yet:", err);
        setIsPlaying(false);
      });
    }
  };

  const cyclePlaybackRate = () => {
    const rates: (1 | 1.25 | 1.5 | 2)[] = [1, 1.25, 1.5, 2];
    const nextIndex = (rates.indexOf(playbackRate) + 1) % rates.length;
    const nextRate = rates[nextIndex];
    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (index: number) => {
    if (!audioRef.current || duration === 0) return;
    const targetTime = (index / BAR_HEIGHTS.length) * duration;
    audioRef.current.currentTime = targetTime;
    setCurrentTime(targetTime);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-[#20241f1a] bg-[#fbfcf9] text-[#20241f] shadow-sm transition-all hover:shadow-md ${
        variant === "card" ? "p-6 sm:p-8" : "p-4 sm:p-6"
      } ${className}`}
      style={{
        boxShadow: "0 10px 30px -10px rgba(32, 36, 31, 0.08)",
      }}
    >
      {/* Hidden audio element with fallback paths */}
      <audio ref={audioRef} preload="metadata">
        <source src="/founder-voice-note.mp3?v=2" type="audio/mpeg" />
        <source src="/founder-voice-note.m4a?v=2" type="audio/mp4" />
        <source src="/founder-voice-note.wav?v=2" type="audio/wav" />
      </audio>

      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#20241f12]">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-[#729b22]/30">
              <Image
                src="/founder_v2.jpg"
                alt="Nitin Kumar"
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Live Indicator */}
            <span className="absolute bottom-0 right-0 flex h-3.5 w-3.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#729b22] opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#5d8315] ring-2 ring-white"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base font-semibold tracking-tight text-[#20241f]">Nitin Kumar</h4>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#729b22]/15 px-2 py-0.5 text-[10px] font-mono font-medium text-[#466311] tracking-wider uppercase">
                Founder Note
              </span>
            </div>
            <p className="text-xs text-[#63685f]">
              Direct Founder & Lead Engineer · 38s Audio Memo
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#5d8315] font-medium bg-[#729b22]/10 px-3 py-1.5 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Available for 3 client sprints</span>
        </div>
      </div>

      {/* Audio Waveform Player Controls */}
      <div className="pt-6 pb-4">
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Big Play/Pause Button */}
          <button
            onClick={togglePlay}
            type="button"
            aria-label={isPlaying ? "Pause voice note" : "Play voice note"}
            className="group relative flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-[#20241f] text-[#f7f8f4] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#729b22]/40"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6 fill-current transition-transform group-hover:scale-110" />
            ) : (
              <Play className="h-6 w-6 fill-current translate-x-0.5 transition-transform group-hover:scale-110" />
            )}
          </button>

          {/* Interactive Waveform */}
          <div className="flex-1">
            <div
              className="flex h-12 items-center gap-[3px] sm:gap-[4px] cursor-pointer py-1"
              title="Click anywhere to jump"
            >
              {BAR_HEIGHTS.map((height, i) => {
                const barProgress = (i / BAR_HEIGHTS.length) * 100;
                const isPlayed = barProgress <= progressPercent;
                // Animate bars slightly when playing
                const animationStyle = isPlaying
                  ? {
                      animation: `waveBounce 1.2s ease-in-out infinite alternate`,
                      animationDelay: `${(i % 5) * 0.15}s`,
                    }
                  : {};

                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSeek(i)}
                    className="flex-1 h-full flex items-center justify-center focus:outline-none group/bar"
                    aria-label={`Jump to ${Math.round((i / BAR_HEIGHTS.length) * 100)}%`}
                  >
                    <span
                      className={`w-full rounded-full transition-colors duration-150 ${
                        isPlayed
                          ? "bg-[#729b22] group-hover/bar:bg-[#5d8315]"
                          : "bg-[#20241f]/20 group-hover/bar:bg-[#20241f]/40"
                      }`}
                      style={{
                        height: `${height}%`,
                        minWidth: "2px",
                        ...animationStyle,
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Time & Micro Controls */}
            <div className="flex items-center justify-between text-xs font-mono text-[#63685f] mt-1">
              <span>{formatTime(currentTime)}</span>
              <div className="flex items-center gap-3">
                {/* Speed toggle */}
                <button
                  type="button"
                  onClick={cyclePlaybackRate}
                  className="rounded px-1.5 py-0.5 text-[11px] font-mono font-medium hover:bg-[#20241f]/10 text-[#20241f] transition-colors"
                  title="Change playback speed"
                >
                  {playbackRate}x
                </button>
                {/* Mute toggle */}
                <button
                  type="button"
                  onClick={toggleMute}
                  className="hover:text-[#20241f] transition-colors"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transcript Collapsible */}
      <div className="mt-2 pt-3 border-t border-[#20241f10]">
        <button
          type="button"
          onClick={() => setShowTranscript(!showTranscript)}
          className="flex items-center justify-between w-full text-xs font-medium text-[#444a40] hover:text-[#20241f] transition-colors py-1"
        >
          <span className="flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#729b22]" />
            {showTranscript ? "Hide voice transcript" : "Read voice transcript (38s)"}
          </span>
          <span className="font-mono text-sm">{showTranscript ? "−" : "+"}</span>
        </button>

        {showTranscript && (
          <div className="mt-3 rounded-2xl bg-[#f2f4ec] p-4 text-xs leading-relaxed text-[#363a32] border border-[#20241f0a] animate-in fade-in slide-in-from-top-1 duration-200">
            <p className="italic">
              &ldquo;Hey there, thanks for checking out Nanhu Interactive. I&apos;m Nitin, the founder and lead developer here. 
              I wanted to leave this quick voice note because I believe the web needs a lot less agency bureaucracy, and a lot more genuine craft. 
              When you work with us, you don&apos;t get passed off to an account manager who doesn&apos;t write code. 
              You and I collaborate directly on your Next.js website, product landing page, or UI sprint — from the first wireframe right through to launch. 
              Whether you need a 48-hour performance sprint or a full product redesign, just tap the WhatsApp button or drop me an email. 
              I&apos;d love to build something great with you.&rdquo;
            </p>
            <div className="mt-2.5 flex items-center gap-2 text-[11px] text-[#5d8315] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Full source code ownership · Zero agency bloat · Direct Slack / WhatsApp</span>
            </div>
          </div>
        )}
      </div>

      {/* Direct Contact CTAs */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#20241f10]">
        <a
          href="https://wa.me/19176958977?text=Hi%20Nitin!%20I%20just%20listened%20to%20your%20voice%20note%20on%20nanhuinteractive.dev%20and%20wanted%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#20241f] px-4 py-2 text-xs font-medium text-white transition-all hover:bg-[#3c4730] hover:shadow-sm"
        >
          <span>Send Nitin a WhatsApp Note</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>

        <Link
          href="/contact?package=Founding%20Sprint"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#444a40] hover:text-[#20241f] underline underline-offset-4 decoration-[#729b22]"
        >
          <span>Book a 48-Hour Sprint Spot</span>
        </Link>
      </div>

      {/* Wave animation style */}
      <style jsx>{`
        @keyframes waveBounce {
          0% {
            transform: scaleY(0.7);
          }
          100% {
            transform: scaleY(1.2);
          }
        }
      `}</style>
    </div>
  );
}
